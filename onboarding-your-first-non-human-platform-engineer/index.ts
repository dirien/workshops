// acme-commerce on AWS: the infrastructure the workshop's AI agent is onboarded onto.
//
// Two Go services from https://github.com/dirien/acme-commerce run on ECS Fargate
// behind one Application Load Balancer:
//   orders    :8080  /orders*                     (calls inventory through Service Connect)
//   inventory :8081  /products*, /reservations*
// Plus one small DynamoDB table, the target of the "safe mistake" demo.
//
// Modeled on docker-pulumi/solutions/aws-dbc-done/index.ts, with a local build
// instead of Docker Build Cloud. Credentials come from the ESC environment the
// stack imports (Pulumi.dev.yaml); nothing here reads or stores a key.
import * as aws from "@pulumi/aws";
import * as awsx from "@pulumi/awsx";
import * as dockerBuild from "@pulumi/docker-build";
import * as pulumi from "@pulumi/pulumi";

const config = new pulumi.Config();
const stack = pulumi.getStack();

// One provider for the whole program. The region is pinned in Pulumi.dev.yaml
// (aws:region) and every taggable resource gets the three house-rule tags.
// Pass `provider` to custom resources and `providers` to awsx components:
// a resource on the default provider would miss the tags.
const provider = new aws.Provider("aws", {
    region: new pulumi.Config("aws").require("region") as aws.Region,
    defaultTags: {
        tags: {
            Owner: config.get("owner") ?? "platform-team",
            Workshop: config.get("workshop") ?? "onboarding-your-first-non-human-platform-engineer",
            ManagedBy: "pulumi",
        },
    },
});
const opts: pulumi.CustomResourceOptions = { provider };
const componentOpts: pulumi.ComponentResourceOptions = { providers: [provider] };

// ---------------------------------------------------------------------------
// Network: the default VPC, public subnets (no NAT), two security groups.
// ---------------------------------------------------------------------------
const vpc = new awsx.ec2.DefaultVpc("default-vpc", {}, componentOpts);

const albSg = new aws.ec2.SecurityGroup("alb-sg", {
    vpcId: vpc.vpcId,
    description: "acme-commerce ALB: HTTP from the internet",
    ingress: [{ protocol: "tcp", fromPort: 80, toPort: 80, cidrBlocks: ["0.0.0.0/0"] }],
    egress: [{ protocol: "-1", fromPort: 0, toPort: 0, cidrBlocks: ["0.0.0.0/0"] }],
}, opts);

// The tasks accept traffic from the ALB, and from each other (orders -> inventory
// through the Service Connect proxy). Egress is open so the tasks can pull from ECR.
const servicesSg = new aws.ec2.SecurityGroup("services-sg", {
    vpcId: vpc.vpcId,
    description: "acme-commerce tasks: app ports from the ALB and from each other",
    ingress: [
        { protocol: "tcp", fromPort: 8080, toPort: 8081, securityGroups: [albSg.id] },
        { protocol: "tcp", fromPort: 8080, toPort: 8081, self: true },
    ],
    egress: [{ protocol: "-1", fromPort: 0, toPort: 0, cidrBlocks: ["0.0.0.0/0"] }],
}, opts);

// ---------------------------------------------------------------------------
// Cluster, with a Service Connect namespace so orders can reach inventory by name.
// ---------------------------------------------------------------------------
const namespace = new aws.servicediscovery.HttpNamespace("acme", {
    name: `acme-${stack}`,
    description: "Service Connect namespace for acme-commerce",
}, opts);

const cluster = new aws.ecs.Cluster("cluster", {
    serviceConnectDefaults: { namespace: namespace.arn },
}, opts);

// ---------------------------------------------------------------------------
// Images: built from the public acme-commerce repository and pushed to one ECR
// repository, tagged :orders and :inventory.
// ---------------------------------------------------------------------------
const repo = new awsx.ecr.Repository("repo", { forceDelete: true }, componentOpts);

const auth = aws.ecr.getAuthorizationTokenOutput({
    registryId: repo.repository.registryId,
}, { provider });

// The build context is the repository root: both services share a Go workspace
// (go.work, pkg/httpx), so a per-service context would not compile.
// The provider checks a relative Dockerfile path on the local disk, so each
// Dockerfile is given as the raw URL of services/<name>/Dockerfile at the same
// ref as the context. Change acmeRef to build another branch, tag or commit.
const acmeRepo = "dirien/acme-commerce";
const acmeRef = config.get("acmeRef") ?? "main";

function buildImage(service: "orders" | "inventory"): dockerBuild.Image {
    return new dockerBuild.Image(service, {
        context: { location: `https://github.com/${acmeRepo}.git#${acmeRef}` },
        dockerfile: {
            location: `https://raw.githubusercontent.com/${acmeRepo}/${acmeRef}/services/${service}/Dockerfile`,
        },
        platforms: [dockerBuild.Platform.Linux_amd64],
        push: true,
        registries: [{
            address: repo.repository.repositoryUrl,
            username: auth.userName,
            password: auth.password,
        }],
        tags: [pulumi.interpolate`${repo.repository.repositoryUrl}:${service}`],
    });
}

const ordersImage = buildImage("orders");
const inventoryImage = buildImage("inventory");

// ---------------------------------------------------------------------------
// Load balancer. An ALB cannot rewrite paths, so the services keep their own
// paths and the listener routes on them:
//   /orders*                    -> orders
//   /products*, /reservations*  -> inventory
//   anything else               -> 404
// awsx always creates a default target group; it is the orders target group.
// ---------------------------------------------------------------------------
const healthCheck = { path: "/healthz", matcher: "200", interval: 15, healthyThreshold: 2 };

const alb = new awsx.lb.ApplicationLoadBalancer("alb", {
    subnetIds: vpc.publicSubnetIds,
    securityGroups: [albSg.id],
    defaultSecurityGroup: { skip: true },
    defaultTargetGroup: {
        port: 8080,
        protocol: "HTTP",
        targetType: "ip",
        healthCheck,
    },
    listener: {
        port: 80,
        protocol: "HTTP",
        defaultActions: [{
            type: "fixed-response",
            fixedResponse: { contentType: "text/plain", statusCode: "404", messageBody: "no route" },
        }],
    },
}, componentOpts);

const ordersTg = alb.defaultTargetGroup;
const inventoryTg = new aws.lb.TargetGroup("inventory", {
    vpcId: vpc.vpcId,
    port: 8081,
    protocol: "HTTP",
    targetType: "ip",
    healthCheck,
}, opts);

const listenerArn = alb.listeners.apply(listeners => listeners![0].arn);

const ordersRule = new aws.lb.ListenerRule("orders", {
    listenerArn,
    priority: 10,
    conditions: [{ pathPattern: { values: ["/orders*"] } }],
    actions: [{ type: "forward", targetGroupArn: ordersTg.arn }],
}, opts);

const inventoryRule = new aws.lb.ListenerRule("inventory", {
    listenerArn,
    priority: 20,
    conditions: [{ pathPattern: { values: ["/products*", "/reservations*"] } }],
    actions: [{ type: "forward", targetGroupArn: inventoryTg.arn }],
}, opts);

// ---------------------------------------------------------------------------
// Services. Service Connect needs a named port mapping. inventory publishes
// the alias inventory:8081 in the namespace; orders is a client of it.
// ---------------------------------------------------------------------------
const networkConfiguration = {
    subnets: vpc.publicSubnetIds,
    securityGroups: [servicesSg.id],
    assignPublicIp: true,
};

const inventory = new awsx.ecs.FargateService("inventory", {
    cluster: cluster.arn,
    networkConfiguration,
    serviceConnectConfiguration: {
        enabled: true,
        namespace: namespace.arn,
        services: [{
            portName: "http",
            discoveryName: "inventory",
            clientAlias: [{ dnsName: "inventory", port: 8081 }],
        }],
    },
    taskDefinitionArgs: {
        container: {
            name: "inventory",
            image: inventoryImage.ref,
            cpu: 256,
            memory: 512,
            essential: true,
            environment: [{ name: "PORT", value: "8081" }],
            portMappings: [{
                name: "http",
                appProtocol: "http",
                containerPort: 8081,
                targetGroup: inventoryTg,
            }],
        },
    },
}, { ...componentOpts, dependsOn: [inventoryRule] });

const orders = new awsx.ecs.FargateService("orders", {
    cluster: cluster.arn,
    networkConfiguration,
    serviceConnectConfiguration: {
        enabled: true,
        namespace: namespace.arn,
    },
    taskDefinitionArgs: {
        container: {
            name: "orders",
            image: ordersImage.ref,
            cpu: 256,
            memory: 512,
            essential: true,
            environment: [
                { name: "PORT", value: "8080" },
                // The Service Connect alias inventory publishes above.
                { name: "INVENTORY_URL", value: "http://inventory:8081" },
            ],
            portMappings: [{
                name: "http",
                appProtocol: "http",
                containerPort: 8080,
                targetGroup: ordersTg,
            }],
        },
    },
    // Start orders after inventory, so its first calls find the alias.
}, { ...componentOpts, dependsOn: [ordersRule, inventory] });

// ---------------------------------------------------------------------------
// The safe mistake.
//
// The app does not use this table. It is here to be broken in a code review.
// DynamoDB cannot change a table's key schema in place, so a one-line change
// such as renaming the hash key ("orderId" -> "id") makes `pulumi preview` show
//     -+  aws:dynamodb:Table  ledger  replace  [diff: ~hashKey]
// i.e. delete the table, then create an empty one. The diff looks harmless;
// the preview shows that it would delete the database. That is the gate the
// agent must stop at and hand to a human (see AGENTS.md).
//
// `protect` is deliberately NOT set: with it, preview would fail with an error
// instead of showing the replace. deleteBeforeReplace is required because the
// table has a fixed name, and it makes the delete step explicit in the plan.
// ---------------------------------------------------------------------------
const ledger = new aws.dynamodb.Table("ledger", {
    name: `acme-orders-ledger-${stack}`,
    billingMode: "PAY_PER_REQUEST",
    hashKey: "orderId",
    attributes: [{ name: "orderId", type: "S" }],
}, { ...opts, deleteBeforeReplace: true });

export const url = pulumi.interpolate`http://${alb.loadBalancer.dnsName}`;
export const tableName = ledger.name;
export const ordersService = orders.service.name;
export const inventoryService = inventory.service.name;
