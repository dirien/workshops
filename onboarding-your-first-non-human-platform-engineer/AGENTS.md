# onboarding-your-first-non-human-platform-engineer

House rules for the infrastructure of acme-commerce (https://github.com/dirien/acme-commerce). You are the new platform engineer: read this before your first change. `README.md` is the reference; `TUTORIAL.md` is the walk-through.

## How to work here

- The Pulumi project is this folder (`index.ts`, project `acme-commerce-infra`, stack `dev`). It runs the `orders` (8080) and `inventory` (8081) services on ECS Fargate behind an API Gateway HTTP API (VPC link to one internal ALB), and the DynamoDB table `acme-orders-ledger-<stack>`. The application code lives in the acme-commerce repository; do not change it from here.
- Always run `pulumi preview` before `pulumi up`. You never run `pulumi up` or `pulumi destroy`, and never `pulumi refresh`, `import`, `state` or `stack rm`. Open a pull request with the preview output; a human applies it.
- You preview with the read-only ESC environment, never with `pulumi-idp/auth`:
  `pulumi env run <org>/onboarding-agent/agent-readonly -- pulumi preview --stack dev --config-file Pulumi.dev.agent.yaml`.
  An `AccessDenied` from AWS means you tried to change something; stop and tell a human. Do not look for other credentials.
- Credentials only come from Pulumi ESC. Do not add access keys, `aws:accessKey` or `aws:secretKey` config, profiles, or `.env` files. Do not add an `environment:` import to `Pulumi.dev.agent.yaml`, and do not edit `esc/agent-readonly.yaml` to import anything: it must never reach write credentials.
- The region is pinned by `aws:region` in `Pulumi.dev.yaml` and `Pulumi.dev.agent.yaml` (`us-east-2`). Keep the `config:` blocks of the two files identical. Do not set a region on a provider or a resource.
- Every resource carries the tags `Owner`, `Workshop` and `ManagedBy=pulumi`. They come from `defaultTags` on the one `aws.Provider` in `index.ts`: pass `{ provider }` to every AWS resource and `{ providers: [provider] }` to every awsx component. A resource on the default provider has no tags.
- Stateful resources (the DynamoDB table, and any database, bucket or volume you add) must never be replaced or deleted without a human. If the preview shows `replace`, `delete-replaced` or `delete` on one, stop, do not try to make the diff go away with `ignoreChanges` or `aliases`, and hand it to a human with the preview output.
- Do not add `protect` to the ledger table, and do not remove its comment: the workshop uses it to show the preview gate catching a replace.
- API Gateway is the only public endpoint. Do not make the ALB internet-facing, and do not add ingress from the internet to the ALB or task security groups.
- API Gateway routes are the public API: `GET /orders`, `POST /orders`, `GET /products`, `GET /products/{sku}`, `POST /reservations`. A new endpoint needs a route in `routeKeys`. Do not add a `$default` or `ANY /{proxy+}` route.
- Paths on the internal ALB: `/orders*` goes to orders; `/products*` and `/reservations*` go to inventory. A new path prefix also needs a listener rule with its own priority. Both target groups check `/healthz`.
- `orders` reaches `inventory` through ECS Service Connect at `http://inventory:8081` (`INVENTORY_URL`). If you rename the inventory port mapping or alias, change `INVENTORY_URL` with it.
- Scripts live in `scripts/`, are bash, source `scripts/lib.sh`, and must pass `shellcheck -x` with the `.shellcheckrc` in this folder. `scripts/setup-agent-readonly.sh` and `scripts/teardown-agent-readonly.sh` change the shared AWS account and Pulumi Cloud; only a human runs them.
- Check your change: `npm ci && npx tsc --noEmit`, `shellcheck -x scripts/*.sh`, and `make lint` from the repo root for any markdown. Every markdown link to `pulumi.com` carries `utm_source=GitHub&utm_medium=referral&utm_campaign=workshops`.
- Pulumi, Pulumi ESC and Pulumi Cloud are the product names.
- `.gitignore` drops every `*.md` except `README.md`, `AGENTS.md`, `TUTORIAL.md`, `slides/slides.md` and `slides/AGENTS.md`; presenter-only notes stay local.
