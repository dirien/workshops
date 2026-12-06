# Onboarding your first non-human platform engineer

Demo code for the workshop [Onboarding your first non-human platform engineer](https://www.pulumi.com/events/onboarding-your-first-non-human-platform-engineer/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) (Dec 8, 2026, 60 min).

Speakers:

- Engin Diri, Principal Solutions Architect, Pulumi
- Lizzie Siegle, Staff Developer Advocate, Entire

> Your next platform engineer doesn't need a laptop, a desk, or a welcome lunch. It does need what every new hire needs: scoped access, the house rules, a first task, a code review, and room to make a mistake without taking down prod.
>
> In this session we onboard an AI coding agent onto a real infrastructure repo in one week. Pulumi IaC gives it a plan for every change, and Pulumi ESC gives it credentials that can look but not touch. Entire gives it memory, a record of why it did what it did, and a review process built for agent-written code. You'll leave with an onboarding checklist you can run on your own team.

This folder is the "real infrastructure repo". One Pulumi TypeScript program deploys [acme-commerce](https://github.com/dirien/acme-commerce), two Go services, to AWS. The only public endpoint is an Amazon API Gateway HTTP API. It reaches the ECS services through a VPC link and an internal ALB, so no service exposes an endpoint of its own. A read-only Pulumi ESC environment gives the agent credentials that can run `pulumi preview` but never `pulumi up`. `AGENTS.md` holds the house rules the agent follows.

```mermaid
flowchart LR
  User --> APIGW[API Gateway HTTP API]
  APIGW -- "VPC link" --> ALB[internal ALB]
  ALB -- "/orders*" --> Orders[orders :8080]
  ALB -- "/products*, /reservations*" --> Inventory[inventory :8081]
  Orders -- "INVENTORY_URL via Service Connect" --> Inventory
  Agent -- "pulumi env run agent-readonly" --> ESC[ESC OIDC] --> Role[IAM role ReadOnlyAccess, no data reads]
  Role -- preview only --> AWS
```

## Tutorial

The presenter runs the session from [TUTORIAL.md](TUTORIAL.md). It follows the onboarding week of the slides: a prep step the day before (Day 0), then Day 1 to Day 5. Each step has a goal, the commands, what to show on screen, the expected result and a fallback. Every capability of the [Pulumi plugin for Entire](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) has its own step. The tutorial ends with the five-step onboarding checklist.

## What we expect from the Entire segment

Lizzie Siegle (Entire) presents the Entire side. Her part must cover:

- Continuous Memory: the house rules and decisions that every new agent session starts with, next to `AGENTS.md`.
- Trails: the trail as the unit of review for agent-written code, from intent to diff to agent session.
- Review agents: the Code review, Security review and Slop presets, their scores and their findings.
- Gates: the merge requirements of a trail, and how the Pulumi check is one of them.

Her steps in `TUTORIAL.md` are the `> LIZZIE:` callouts:

- Day 2, "Continuous Memory".
- Day 4, "Trails, review agents and Gates".
- Day 5, optional: record the lesson of the safe mistake in Continuous Memory.

## Prerequisites

- A [Pulumi Cloud](https://app.pulumi.com/signup?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) account and the Pulumi CLI. Set the organization with `export PULUMI_ORG=<org>` or `pulumi org set-default <org>`.
- AWS access through the ESC environment `pulumi-idp/auth`. It mints short-lived credentials with [OIDC](https://www.pulumi.com/docs/esc/integrations/dynamic-login-credentials/aws-login/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops). There are no static keys anywhere in this folder.
- Node.js 20 or later, and npm.
- Docker with buildx, for `pulumi up` only. `pulumi preview` does not build images.
- AWS CLI v2 and bash, for the agent setup scripts.

## Deploy

The stack `dev` imports `pulumi-idp/auth` in `Pulumi.dev.yaml` and pins `aws:region` to `us-east-2`.

```bash
npm ci
pulumi stack select --create dev
pulumi env run pulumi-idp/auth -- pulumi preview --stack dev
pulumi up --stack dev
```

Always read the preview before you run `up`. The first `up` builds both images from the acme-commerce repository and pushes them to ECR. Then try the services:

```bash
URL=$(pulumi stack output url)
curl "$URL/products"
curl "$URL/orders"
```

The outputs are `url` (the API Gateway endpoint) and `tableName` (the DynamoDB ledger).

API Gateway serves only the routes of the services' public API: `GET /orders`, `POST /orders`, `GET /products`, `GET /products/{sku}` and `POST /reservations`. Any other path, `/healthz` included, gets a 404 from API Gateway. The ALB is internal and accepts traffic only from the VPC link. The tasks accept traffic only from the ALB and from each other. They have a public IP only to pull images from ECR, because the default VPC has no NAT gateway.

The images are built from the git ref in `acmeRef` (default `main`). To build another branch, tag or commit, run `pulumi config set acmeRef <ref>`.

## Read-only agent environment

The agent gets its own ESC environment, `<org>/onboarding-agent/agent-readonly`. It assumes the IAM role `acme-agent-readonly` through OIDC. The role has the AWS managed policy `ReadOnlyAccess` plus an inline policy, `deny-data-plane-reads`. `ReadOnlyAccess` alone would also let the agent read data: S3 objects, DynamoDB items, SSM parameters, secrets and log events. Preview needs none of that, so the inline policy denies it. The agent can look at the infrastructure, not at the data in it. Its trust policy accepts only tokens for that one environment: audience `aws:<org>`, subject `pulumi:environments:org:<org>:env:onboarding-agent/agent-readonly`. The environment imports nothing, so it cannot reach `pulumi-idp/auth`.

### Set it up (once, by a human)

```bash
pulumi env run pulumi-idp/auth -- ./scripts/setup-agent-readonly.sh
```

The script makes sure the `api.pulumi.com/oidc` provider exists in the account. It creates or updates the role, attaches `ReadOnlyAccess` and puts the inline deny policy. Then it creates or updates the ESC environment from `esc/agent-readonly.yaml`. At the end it prints the role ARN and the environment name. You can run it again safely. To change the names, set `AGENT_ESC_PROJECT`, `AGENT_ESC_NAME` or `AGENT_ROLE_NAME`.

### Give the agent a Pulumi token

Give the agent its own `PULUMI_ACCESS_TOKEN`, for example a team token. The token must be able to:

- open `onboarding-agent/agent-readonly`
- read and preview the `acme-commerce-infra/dev` stack

It must not have access to `pulumi-idp/auth`.

### Preview as the agent

`Pulumi.dev.yaml` imports `pulumi-idp/auth`, so the agent uses `Pulumi.dev.agent.yaml` instead. This file has the same config but no import. The preview runs against the same `dev` stack and its state. The AWS credentials come only from the read-only environment:

```bash
export PULUMI_ACCESS_TOKEN=<agent token>
pulumi env run <org>/onboarding-agent/agent-readonly -- \
  pulumi preview --stack dev --config-file Pulumi.dev.agent.yaml
```

### Apply as the agent: denied

The agent is stopped at two layers. First, its Pulumi token can only read and preview the stack, so Pulumi Cloud refuses any update. Change the `Owner` tag in the agent's config for a moment, so `up` has a change to make. Do not use the ledger's hash key for this: the ledger is protected on `dev`, so that change fails at preview (see "The safe mistake").

```bash
pulumi config set --stack dev --config-file Pulumi.dev.agent.yaml owner agent-was-here
pulumi env run <org>/onboarding-agent/agent-readonly -- \
  pulumi up --stack dev --config-file Pulumi.dev.agent.yaml
```

The CLI may show the preview, but the update is refused by Pulumi Cloud with a 403 permission error, because the token has no write access to the stack. No AWS call is made and nothing changes. The exact text depends on the token type and the CLI version. Revert the config, because the `config:` blocks of `Pulumi.dev.yaml` and `Pulumi.dev.agent.yaml` must stay identical:

```bash
git checkout -- Pulumi.dev.agent.yaml
```

Second, the AWS credentials are read-only. A direct write with them reaches AWS and is refused there:

```bash
pulumi env run <org>/onboarding-agent/agent-readonly -- \
  aws dynamodb delete-table --table-name "$(pulumi stack output tableName)"
```

```text
An error occurred (AccessDeniedException) when calling the DeleteTable operation:
User: arn:aws:sts::<account>:assumed-role/acme-agent-readonly/acme-agent-readonly
is not authorized to perform: dynamodb:DeleteTable ...
```

Do not give the agent token stack write to make `up` reach AWS. Keep both layers.

### The safe mistake

The table `acme-orders-ledger-<stack>` is there to be broken. In `index.ts`, rename its `hashKey` and the matching attribute, for example from `orderId` to `id`. The change is two adjacent lines and looks harmless in code review. DynamoDB cannot change a key schema in place, so Pulumi must replace the table: delete it, then create an empty one. The database is lost.

On `dev`, the ledger has `protect` set. `pulumi preview` fails with an error that names the replace:

```text
error: unable to replace resource "urn:pulumi:dev::acme-commerce-infra::aws:dynamodb/table:Table::ledger"
as it is currently marked for protection. ...
```

On an Entire trail, that error fails the Pulumi preview check, and the merge gate blocks the merge. On any other stack, for example a review stack, `protect` is not set, so the preview shows the plain `replace`, delete then create. `TUTORIAL.md`, Day 5, runs this demo.

The protection takes effect after one `pulumi up` on `dev`. That update only sets the protect flag in the state. It does not replace the table.

## Teardown

The ledger is protected on `dev`, and `pulumi destroy` stops at a protected resource. Remove the protection in the state first. Find the URN of the ledger, then unprotect it:

```bash
pulumi stack --stack dev --show-urns | grep 'aws:dynamodb/table:Table::ledger'
pulumi env run pulumi-idp/auth -- pulumi state unprotect --stack dev \
  'urn:pulumi:dev::acme-commerce-infra::aws:dynamodb/table:Table::ledger'
```

Then remove the agent environment and the stack:

```bash
pulumi env run pulumi-idp/auth -- ./scripts/teardown-agent-readonly.sh
pulumi destroy --stack dev
```

The teardown script removes the ESC environment and the role. It leaves the shared `api.pulumi.com/oidc` provider in place. `pulumi destroy` removes everything the program created. The ECR repository is deleted with its images (`forceDelete`).

## Layout

- `index.ts`: the program. It has the provider with the default tags, the default VPC and security groups, the ECS cluster with a Service Connect namespace, ECR and the two image builds, the internal ALB with its path rules and `/healthz` target groups, the API Gateway HTTP API with its VPC link and routes, the two Fargate services, and the ledger table.
- `Pulumi.yaml`: the project, `acme-commerce-infra`.
- `Pulumi.dev.yaml`: the stack config for humans. It imports `pulumi-idp/auth` and pins the region.
- `Pulumi.dev.agent.yaml`: the same config for the agent, without the import.
- `esc/agent-readonly.yaml`: the read-only ESC environment template. The setup script fills it in.
- `scripts/`: `setup-agent-readonly.sh`, `teardown-agent-readonly.sh`, and `lib.sh` with the shared settings. They pass `shellcheck -x`.
- `AGENTS.md`: the house rules for the agent.
- `TUTORIAL.md`: the presenter's step-by-step demo for the workshop.
