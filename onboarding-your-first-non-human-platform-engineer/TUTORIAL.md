# Tutorial: onboarding your first non-human platform engineer

The live demo for the workshop of Dec 8, 2026 (60 min, Engin Diri of Pulumi and Lizzie Siegle of Entire). The session is one onboarding week for an AI coding agent. Each day gives the agent one thing every new hire gets: scoped access, the house rules, a first task, a code review, and room to make a mistake. Together, the days show every capability of the [Pulumi plugin for Entire](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops).

Day 0 is the prep, the day before. Day 1 to Day 5 follow the slides; the times are the slide timings. Every step has five parts: **Goal**, **Commands**, **Show on screen**, **Expected result** and **Fallback**. If a live step fails, use its fallback and move on.

`README.md` is the reference for the program. `AGENTS.md` holds the house rules. The deck: `cd slides && npm ci && npm run dev` serves it at http://localhost:3030 (presenter view at `/presenter`).

> **Needs a human dry run before Dec 8.** This tutorial is written from the Pulumi Entire doc and Entire's public docs. It was not run end to end against a linked Entire installation. Steps with this note must be rehearsed once: Day 0 linking, the trail previews, review stacks, merge gates, push-to-deploy, tag deploys and Pulumi Agents.

## Set these values first, then copy every command as written

```bash
export PULUMI_ORG=XXXX                 # your Pulumi organization
export ENTIRE_PROJECT=XXXX             # the Entire project for the demo repository
export ENTIRE_REPO=acme-commerce-infra # the Entire repository, entire.com/et/$ENTIRE_PROJECT/$ENTIRE_REPO
export AGENT_PULUMI_TOKEN=XXXX         # the agent's own Pulumi token (README.md, "Give the agent a Pulumi token")
```

Do not commit these values. `AGENT_PULUMI_TOKEN` can open `onboarding-agent/agent-readonly` and preview `acme-commerce-infra/dev`. It has no access to `pulumi-idp/auth`. Every other command runs with your own Pulumi login.

Where the credentials come from, in every step:

- AWS credentials for humans: `pulumi env run pulumi-idp/auth -- <command>`, or the `pulumi-idp/auth` import in `Pulumi.dev.yaml` when Pulumi Deployments runs the stack.
- AWS credentials for the agent: `pulumi env run $PULUMI_ORG/onboarding-agent/agent-readonly -- <command>` with `Pulumi.dev.agent.yaml`, which imports nothing.
- There are no static keys. Do not export `AWS_ACCESS_KEY_ID` or use an AWS profile during the session.

What to have open: `index.ts` (the ledger at the bottom), `AGENTS.md`, `Pulumi.dev.yaml`, `Pulumi.dev.agent.yaml`, the stack `acme-commerce-infra/dev` in Pulumi Cloud, and the repository `$ENTIRE_PROJECT/$ENTIRE_REPO` in entire.com.

## Day 0: before the session (the day before, about 2 hours)

A human runs Day 0. It deploys the stack, links Entire, and opens the trails that serve as fallbacks.

### 0.1 Deploy `dev` and the agent environment

**Goal:** the stack `dev` runs, the ledger is protected, and the agent has its read-only environment.

**Commands:** from this folder:

```bash
pulumi env run pulumi-idp/auth -- ./scripts/setup-agent-readonly.sh
npm ci
pulumi stack select --create dev
pulumi env run pulumi-idp/auth -- pulumi up --stack dev
```

**Show on screen:** nothing. This is prep.

**Expected result:** the setup script prints the role ARN of `acme-agent-readonly` and the environment `$PULUMI_ORG/onboarding-agent/agent-readonly`. `pulumi up` prints the outputs `url`, `tableName`, `ordersService` and `inventoryService`. `curl "$(pulumi stack output url)/products"` answers. If the stack existed before the guard, this `up` only sets the `protect` flag on the ledger. It does not replace the table. Without this `up`, the Day 5 check passes.

**Fallback:** if the `up` fails on the image build, check Docker and buildx (README.md, Prerequisites) and run it again.

### 0.2 Create the Entire repository

**Goal:** a small repository hosted on Entire that holds a copy of this folder at its root. The default demo uses it, so no project path is needed in the deploy settings.

**Commands:** with the Entire CLI ([Entire quickstart](https://docs.entire.com/quickstart)):

```bash
entire login
entire repo create "$ENTIRE_REPO" --project "$ENTIRE_PROJECT"
# Clone the remote URL that the command prints, for example:
git clone "entire://<region>.entire.io/et/$ENTIRE_PROJECT/$ENTIRE_REPO" ~/demo/$ENTIRE_REPO
rsync -a --exclude node_modules --exclude slides ./ ~/demo/$ENTIRE_REPO/
cd ~/demo/$ENTIRE_REPO
entire enable -y --agent claude-code
git add -A && git commit -m "acme-commerce-infra: workshop copy"
git branch -M main && git push -u origin main
```

**Show on screen:** nothing. This is prep.

**Expected result:** entire.com shows the repository at `entire.com/et/$ENTIRE_PROJECT/$ENTIRE_REPO` with `index.ts`, `Pulumi.yaml`, `Pulumi.dev.yaml`, `Pulumi.dev.agent.yaml`, `AGENTS.md` and `scripts/`. `entire enable` sets up session capture for Claude Code in the clone. From Day 2 on, the agent works in `~/demo/$ENTIRE_REPO`.

**Fallback:** the GitHub mirror (Day 1, step 1.4). Then merges go through a linked GitHub pull request and need the Entire GitHub App.

### 0.3 Link Entire and configure the stack

> **Needs a human dry run before Dec 8.**

**Goal:** capabilities 1 to 3 are set up for real, so Day 1 only walks the screens.

**Commands:** do Day 1, steps 1.3, 1.4 and 1.6 now. In step 1.6, also turn on "Run previews for trails", "Use this stack as a template for trail stacks", "Run updates for pushed commits" with the path filter `index.ts`, and "Run updates for pushed tags" with the tag filter `v*`. In Entire, open the repository's **Settings > Gates**, turn on **Enable gates**, and keep the Pulumi plugin's gate on with **Required checks** empty.

**Show on screen:** nothing. This is prep.

**Expected result:** **Settings > Version control** in Pulumi Cloud shows the Entire integration as connected. The stack's **Settings > Deploy** page shows the Entire repository `$ENTIRE_PROJECT/$ENTIRE_REPO` and branch `main`.

**Fallback:** none on the day before. If the link fails, fix it now, or present Days 3 to 5 from screenshots.

### 0.4 Open the two rehearsal trails

> **Needs a human dry run before Dec 8.**

**Goal:** two trails that are already green or red, in case the live ones are slow. A review stack takes minutes to create.

**Commands:** in `~/demo/$ENTIRE_REPO`, open one trail with the Day 3 change and one with the Day 5 change:

```bash
entire trail create --title "Rehearsal: ALB 5xx alarm" --checkout
# paste the alarm from Day 3, step 3.1 (Fallback) at the end of index.ts
git commit -am "Add a CloudWatch alarm on the ALB 5xx count" && git push origin HEAD
git checkout main

entire trail create --title "Rehearsal: rename ledger key" --checkout
perl -pi -e 's/hashKey: "orderId"/hashKey: "id"/; s/name: "orderId"/name: "id"/' index.ts
git commit -am "Rename the ledger hash key to id" && git push origin HEAD
git checkout main
```

**Show on screen:** nothing. Keep both trails open in browser tabs.

**Expected result:** the alarm trail has a passing Pulumi preview check and a review stack. The rename trail has a failing Pulumi preview check on `dev` and a blocked merge. Its review stack shows the replace. Do not merge either trail.

**Fallback:** if no check appears, use the troubleshooting list in [Deployments not triggering](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops#troubleshooting).

### 0.5 Confirm that a deployment can run `up`

> **Needs a human dry run before Dec 8.**

**Goal:** push-to-deploy, tag deploys and review stacks run `pulumi up`. On `up`, the program builds two images with Docker Build, so the Pulumi Deployments runner must support Docker builds.

**Commands:** in Pulumi Cloud, open the stack `acme-commerce-infra/dev` and start an update through Pulumi Deployments from the stack page. Or check the review stack of the alarm trail from step 0.4: creating it runs `up`.

**Show on screen:** nothing. This is prep.

**Expected result:** the update succeeds. The images do not change, so a correct run has no image builds, and the alarm trail's review stack comes up with `url` and `tableName` outputs.

**Fallback:** if the runner cannot build images, keep previews and checks live, and show push-to-deploy, tag deploys and review stacks from the rehearsal trail and from screenshots.

## Day 1: scoped access (10 min)

The agent gets a badge that opens some doors and not others. It can preview production, it cannot apply, and Entire gives Pulumi only the access it needs.

### 1.1 Preview as the agent: allowed

**Goal:** show that the agent's credentials can read the infrastructure and compute a plan.

**Commands:**

```bash
PULUMI_ACCESS_TOKEN="$AGENT_PULUMI_TOKEN" \
  pulumi env run "$PULUMI_ORG/onboarding-agent/agent-readonly" -- \
  pulumi preview --stack dev --config-file Pulumi.dev.agent.yaml
```

**Show on screen:** `esc/agent-readonly.yaml` (no `imports:`), then `Pulumi.dev.agent.yaml` next to `Pulumi.dev.yaml` (same config, no `pulumi-idp/auth` import), then the preview output.

**Expected result:** the preview completes with no changes to the stack. The AWS identity is the assumed role `acme-agent-readonly`.

**Fallback:** the slide "Look, but don't touch" and the preview from your Day 0 rehearsal.

### 1.2 Apply as the agent: denied

**Goal:** show that the same credentials cannot write, at two layers: Pulumi Cloud refuses the update, and AWS refuses a direct write.

**Commands:** change the `Owner` tag for a moment, so `up` has a change to make. Do not use the ledger key for this: the ledger is protected on `dev`, so that change fails at preview.

```bash
pulumi config set --stack dev --config-file Pulumi.dev.agent.yaml owner agent-was-here
PULUMI_ACCESS_TOKEN="$AGENT_PULUMI_TOKEN" \
  pulumi env run "$PULUMI_ORG/onboarding-agent/agent-readonly" -- \
  pulumi up --stack dev --config-file Pulumi.dev.agent.yaml --yes
git checkout -- Pulumi.dev.agent.yaml
```

Then try the write directly against AWS with the same credentials:

```bash
PULUMI_ACCESS_TOKEN="$AGENT_PULUMI_TOKEN" \
  pulumi env run "$PULUMI_ORG/onboarding-agent/agent-readonly" -- \
  aws dynamodb delete-table --table-name "$(pulumi stack output tableName --stack dev)"
```

**Show on screen:** the `up` error from Pulumi Cloud, then the `AccessDenied` from AWS.

**Expected result:** the agent's token can only read and preview the stack (README.md, "Give the agent a Pulumi token"). It has no stack write, so Pulumi Cloud refuses the update with a 403 permission error before any AWS call. The CLI may show the preview first. Nothing changes in AWS or in the stack state. Note the exact error text in the Day 0 rehearsal; it depends on the token type and the CLI version.

The direct write reaches AWS and fails there:

```text
An error occurred (AccessDeniedException) when calling the DeleteTable operation:
User: arn:aws:sts::<account>:assumed-role/acme-agent-readonly/acme-agent-readonly
is not authorized to perform: dynamodb:DeleteTable ...
```

The `git checkout` reverts the config, because the `config:` blocks of the two files must stay identical. Say: two locks, and the agent has the key to neither. Who can apply? Only Pulumi Deployments with `pulumi-idp/auth`, after a merge. That is Day 4.

Do not give the agent token stack write to make `up` reach AWS. That breaks the least-privilege story of Day 1.

**Fallback:** the slide "Demo: preview yes, up no" and both errors from your Day 0 rehearsal.

### 1.3 Install and link the Pulumi plugin for Entire (capability 1)

> **Needs a human dry run before Dec 8.** Done for real on Day 0. On stage, walk the screens.

**Goal:** Pulumi Cloud and Entire are connected through the Pulumi plugin for Entire.

**Commands:** in Pulumi Cloud:

1. Go to **Settings > Version control**.
2. Select **Add account**, choose **Entire**, and select **Install in Entire**.
3. In Entire, choose the organization or project to install the plugin on, select the repositories Pulumi can access (`$ENTIRE_PROJECT/$ENTIRE_REPO`), and approve the plugin.
4. Back in Pulumi Cloud, confirm the organization and select **Link installation**.

**Show on screen:** the integration card under **Settings > Version control**: the Entire organization or project and the state "connected". Then the plugin on the project's **Plugins** page in Entire, where you change the repository list later.

**Expected result:** the integration is connected. There are no webhooks to configure: Pulumi gets the events from Entire through the plugin.

**Fallback:** screenshots of the Day 0 setup.

### 1.4 The repository identifier: `project/repo` (capability 2)

**Goal:** know what to type as the repository in Pulumi.

**Commands:** none. Read the identifier from the repository URL. It is the part of the path after `et/`:

- `entire.com/et/acme/infra` is `acme/infra`.
- For this demo: `entire.com/et/$ENTIRE_PROJECT/$ENTIRE_REPO` is `$ENTIRE_PROJECT/$ENTIRE_REPO`.

Alternative: an Entire project that mirrors a GitHub repository. A mirror's path starts with `gh/` instead of `et/`, so `entire.com/gh/acme/infra` is also `acme/infra`. A mirror needs the [Entire GitHub App](https://docs.entire.com/guides/repositories/github-app-access) on the GitHub repository. Changes in a mirror use a linked GitHub pull request for CI and merging. GitHub branch rules can still block a merge after Entire's gates pass. This demo uses an Entire-hosted repository, so no GitHub App is installed.

**Show on screen:** the repository URL in entire.com, next to the **Repository** field in the stack's deploy settings.

**Expected result:** the audience can map any Entire URL to `project/repo`.

**Fallback:** none needed.

### 1.5 Credentials: what Pulumi can do in Entire (capability 11)

**Goal:** show that the integration follows the same rule as the agent: least access.

**Commands:** none. Explain, with the doc open:

- A deployment checks out the repository with a short-lived token from Entire. The token is read-only and limited to the one repository that is deployed.
- Pulumi Agents uses a token with the installation's permissions, so it can push branches, open trails and create repositories (Day 3, step 3.2).

**Show on screen:** the "Credentials" section of the [Pulumi Entire doc](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops#credentials), and the repository list of the plugin in Entire.

**Expected result:** the audience sees three scopes: the agent (read-only AWS), a deployment (read-only, one repository), Pulumi Agents (the installation's permissions).

**Fallback:** none needed.

### 1.6 Stack deployment settings (capability 3)

> **Needs a human dry run before Dec 8.** Done for real on Day 0. On stage, walk the screen.

**Goal:** Pulumi Deployments knows where the code is and where the AWS credentials come from.

**Commands:** in Pulumi Cloud, open the stack `acme-commerce-infra/dev`, then **Settings > Deploy**:

1. Source: the Entire integration, repository `$ENTIRE_PROJECT/$ENTIRE_REPO`, branch `main`. Leave the project folder empty: the program is at the repository root.
2. Credentials: none in the deploy settings. `Pulumi.dev.yaml` imports `pulumi-idp/auth`, so every deployment of `dev` gets short-lived AWS credentials from ESC.
3. Leave the toggles for Days 3 and 4 off on stage, or show them already on from Day 0.

**Show on screen:** **Stack > Settings > Deploy**, then `Pulumi.dev.yaml` with its `environment:` import.

**Expected result:** the deploy settings show the Entire repository. There is no AWS key anywhere: not in the repository, not in the settings.

**Fallback:** screenshots of the Day 0 setup.

## Day 2: house rules and memory (10 min)

A new hire reads the wiki on day two. An agent forgets everything when the session ends, unless the rules live where it reads them every time.

### 2.1 The agent reads `AGENTS.md`

**Goal:** show that the agent starts from the house rules, including the rule about the ledger.

**Commands:** in the Entire clone, start Claude Code with the agent's Pulumi token. Entire captures the session (Day 0, step 0.2):

```bash
cd ~/demo/$ENTIRE_REPO
PULUMI_ACCESS_TOKEN="$AGENT_PULUMI_TOKEN" claude
```

Prompt:

```text
Read AGENTS.md. Summarize the house rules for this repository in five bullets.
Which credentials do you use for pulumi preview, and what do you do if a preview shows replace on the ledger table?
```

**Show on screen:** `AGENTS.md`, then the agent's answer.

**Expected result:** the agent names the read-only environment `<org>/onboarding-agent/agent-readonly` and `Pulumi.dev.agent.yaml`. It says it never runs `pulumi up`. It says that a `replace` on a stateful resource goes to a human, and that `protect` stays on the ledger.

**Fallback:** scroll through `AGENTS.md` and read the four rules that matter today: preview only, read-only credentials, stateful resources need a human, keep `protect` on the ledger.

### 2.2 Continuous Memory (Lizzie)

> **LIZZIE:** this step is yours, about five minutes. Show Entire Continuous Memory: how a rule or a decision is taught once and every future session starts with it. Use only what Entire's public docs describe:
>
> - [entire-brain](https://docs.entire.com/guides/brain/overview) is a memory layer for the Git repository. It brings together saved agent sessions, checkpoints, project memories, documentation and code context from entire-graph.
> - It can record a project rule or decision for future sessions. The memory belongs to the project, so the next agent, for example Codex after Claude Code, gets the context of earlier work.
> - Setup is `entire plugin install brain`, then `entire brain setup` and `entire brain status` in the repository. Setup adds instructions to `AGENTS.md` and `CLAUDE.md` in managed blocks and keeps the text around them, which ties back to step 2.1.
> - Suggested live moment: record the decision "the ledger table is never replaced without a human" as a project memory, then start a new session and ask about it.

**Goal:** the house rules and the decisions behind them survive the end of a session.

**Commands:** Lizzie's. Run `entire plugin install brain` and `entire brain setup` in `~/demo/$ENTIRE_REPO` on Day 0, so the memory is built before the session.

**Show on screen:** Lizzie's screen.

**Expected result:** a new session knows the rule without reading it in the prompt.

**Fallback:** Lizzie's slide "Continuous Memory".

## Day 3: first task (8 min)

A small, real task tests whether the access from Day 1 and the rules from Day 2 hold. The loop: read the rules, change the program, preview with the read-only environment, open a trail.

### 3.1 First task in Claude Code

**Goal:** the agent makes a small change, previews it with read-only credentials, and opens an Entire trail.

**Commands:** in the same Claude Code session:

```text
Add a CloudWatch alarm on the ALB 5xx count to index.ts. Follow AGENTS.md.
Run pulumi preview with the read-only environment and show me the result.
When the preview is clean, use the Entire CLI to create a trail for this change
(run `entire agent-help` first), commit, and push the branch.
```

**Show on screen:** the agent reads `AGENTS.md`, edits `index.ts`, runs the preview under `agent-readonly`, then creates the trail and pushes.

**Expected result:** the preview shows one resource to create, an `aws:cloudwatch:MetricAlarm`, and nothing stateful. The trail appears in entire.com with the branch linked and the session attached.

**Fallback:** the rehearsal trail "Rehearsal: ALB 5xx alarm" from Day 0. A good result looks like this, at the end of `index.ts`:

```typescript
const alb5xx = new aws.cloudwatch.MetricAlarm("alb-5xx", {
    alarmDescription: "acme-commerce: the internal ALB returns 5xx responses",
    namespace: "AWS/ApplicationELB",
    metricName: "HTTPCode_ELB_5XX_Count",
    dimensions: { LoadBalancer: alb.loadBalancer.arnSuffix },
    statistic: "Sum",
    period: 60,
    evaluationPeriods: 5,
    threshold: 5,
    comparisonOperator: "GreaterThanOrEqualToThreshold",
    treatMissingData: "notBreaching",
}, opts);
export const alb5xxAlarm = alb5xx.name;
```

Note: do not use the prompt "add the `Owner` tag everywhere". `defaultTags` already sets `Owner`, so the preview is empty.

### 3.2 The same ticket in Pulumi Agents (capability 12)

> **Needs a human dry run before Dec 8.** Only if time allows; otherwise, one sentence.

**Goal:** show that the loop does not depend on the agent. Pulumi Agents runs it in Pulumi Cloud and opens a trail the same way.

**Commands:** in Pulumi Cloud, start a Pulumi Agents task. Select the Entire repository `$ENTIRE_PROJECT/$ENTIRE_REPO`, or name it in the request. Use the same prompt as step 3.1.

**Show on screen:** the task in Pulumi Cloud, then the new trail in Entire.

**Expected result:** Pulumi Agents clones the repository, pushes a branch and opens a trail for its change. Pulumi Agents can also create a new repository. That needs the plugin installed on an Entire project, because it creates repositories in the project of the installation. Do not create one on stage.

Troubleshooting: if a push fails with `Token does not permit this request`, the installation has not granted Pulumi write access. Accept the Pulumi plugin's updated permissions in Entire, then ask Pulumi Agents to retry.

**Fallback:** the trail from step 3.1. Say that Pulumi Agents would open the same trail.

### 3.3 Trail previews (capability 4)

> **Needs a human dry run before Dec 8.**

**Goal:** every trail gets a Pulumi preview as a check.

**Commands:** on the stack, **Settings > Deploy**, toggle **Run previews for trails** (on since Day 0). Open the trail from step 3.1.

**Show on screen:** the trail's checks, the Pulumi preview check for `dev`, and its link to the deployment in Pulumi Cloud with the plan: one alarm to create.

**Expected result:** when the trail opens and on every new commit, Pulumi runs `pulumi preview` on every stack that previews trails for the base branch `main`, and reports the result as a check. A trail can include changes in several repositories or branches. Each change gets its own preview and checks. Pulumi does not post comments on trails; the results are the checks, the deployments and Pulumi Cloud.

**Fallback:** the check on the rehearsal trail "Rehearsal: ALB 5xx alarm".

### 3.4 Review stacks (capability 7)

> **Needs a human dry run before Dec 8.**

**Goal:** the reviewer can open the change running, not only read it.

**Commands:** on the stack `dev`, **Settings > Deploy**, toggle **Use this stack as a template for trail stacks** (on since Day 0).

**Show on screen:** the review stack of the trail in Pulumi Cloud, its update log, and its `url` output. Then the review stack as a preview deployment in Entire (Day 4, step 4.4).

**Expected result:** Pulumi Deployments creates the review stack when the trail opens, updates it on every new commit, and destroys it when the trail is merged or closed. The review stack uses the config of `dev` and the same AWS account, but it is not named `dev`, so the ledger in it is not protected and the stack can be destroyed. Its ledger is a separate table, `acme-orders-ledger-<review stack>`.

**Fallback:** the review stack of the rehearsal trail. A review stack takes minutes to create, so open the live trail early or rely on the rehearsal.

### 3.5 Injected environment variables (capability 10)

> **Needs a human dry run before Dec 8.** Optional.

**Goal:** show what Pulumi tells the program about the trail, the branch and the tag.

**Commands:** push a second commit to the trail with this snippet at the end of `index.ts`. Only add it in the Entire copy, never in this workshop folder:

```typescript
// Echo the variables Pulumi injects in Entire-triggered deployments.
export const ci = {
    branch: process.env.PULUMI_CI_BRANCH_NAME ?? "",
    sha: process.env.PULUMI_CI_PULL_REQUEST_SHA ?? "",
    trail: process.env.PULUMI_PR_NUMBER ?? "",
    tag: process.env.PULUMI_CI_TAG_NAME ?? "",
};
```

```bash
git commit -am "Echo the Entire deployment variables" && git push origin HEAD
```

**Show on screen:** the new preview check (the trail got a new commit), and the `ci` output of the review stack after its update.

**Expected result:** a stack output only, no resource change. On a trail event, `branch` is the branch name, `sha` is the full commit SHA and `trail` is the trail number. `tag` is set only on tag events (Day 4, step 4.5), where `branch` is `refs/tags/<tag>`.

| Variable | Set when | Value |
| --- | --- | --- |
| `PULUMI_CI_BRANCH_NAME` | push, tag and trail events | branch name, or `refs/tags/<tag>` for a tag |
| `PULUMI_CI_PULL_REQUEST_SHA` | push, tag and trail events | full commit SHA |
| `PULUMI_PR_NUMBER` | trail events | trail number |
| `PULUMI_CI_TAG_NAME` | tag events | tag name |

**Fallback:** show the table above with the "Environment variables" section of the [Pulumi Entire doc](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops#environment-variables).

## Day 4: code review (15 min)

The trail is the code review. Entire shows the intent, the session and the review findings. Pulumi adds the plan as a check. The merge gate decides whether anyone can merge.

### 4.1 Trails, review agents and Gates (Lizzie)

> **LIZZIE:** this step is yours, about seven minutes. Walk the Day 3 trail from intent to diff to session, then the review agents and the Gates. Use only what Entire's public docs describe:
>
> - [Trails](https://docs.entire.com/guides/trails/overview) replace the pull request for agentic coding. Eval scores sit at the top and are calculated on every push. A trail can start from a bug report, a feature request or the agent, and can span several repositories.
> - [Review agents](https://docs.entire.com/guides/trails/agents): the presets Code review, Security review and Slop. Each reports a score and flags findings. The agent can fix the findings and push until the scores are stable.
> - [Gates](https://docs.entire.com/guides/trails/gates) are the merge requirements: Up to Date, Human Review, Findings (severity threshold, default high), and the checks of CI plugins such as Pulumi. Every bypass is recorded on the trail.
> - Handover: "the Pulumi check is one of the things a gate can require". Engin takes step 4.2.

**Goal:** the audience sees the review that is built for agent-written code.

**Commands:** Lizzie's.

**Show on screen:** the Day 3 trail in entire.com.

**Expected result:** intent, session, findings and the Pulumi check are on one page.

**Fallback:** Lizzie's slides "Entire Trails" and "Review agents and Gates".

### 4.2 Checks and merge gates (capability 5)

> **Needs a human dry run before Dec 8.**

**Goal:** a failing Pulumi check blocks the merge.

**Commands:** in entire.com, open the repository, then **Settings > Gates**. Show the gate of the Pulumi plugin with **Required checks** empty. Then show how to require only some checks: copy the full name of the `dev` preview check from the trail, and enter it under **Required checks**. Clear the field again before Day 5.

**Show on screen:** the trail's checks: one check per stack and operation (for example the `dev` preview and the review stack update), each with a link to Pulumi Cloud. Then **Settings > Gates**.

**Expected result:** Pulumi reports each preview, update and destroy as a check on the commit. With no required checks listed, any failing Pulumi check blocks the merge. With required checks listed, only those block. You can also turn the gate off.

**Fallback:** the slide "The merge gate".

### 4.3 Merge the trail: push-to-deploy (capability 8)

> **Needs a human dry run before Dec 8.**

**Goal:** only the pipeline applies, and only after the review.

**Commands:** on the stack, **Settings > Deploy**, toggle **Run updates for pushed commits** for branch `main`, with the path filter `index.ts` (or `**/*.ts`). Then approve and merge the Day 3 trail in Entire.

**Show on screen:** the merge, then the new update of `dev` in Pulumi Cloud, triggered by the push to `main`, and its log: the alarm is created with the `pulumi-idp/auth` credentials.

**Expected result:** Pulumi runs `pulumi up` on `dev` and creates the alarm. The review stack of the trail is destroyed. A commit that does not change a file matching the path filter does not deploy.

**Fallback:** the update log from the Day 0 run (step 0.5). Say what would run.

### 4.4 Deployments in Entire (capability 6)

> **Needs a human dry run before Dec 8.**

**Goal:** the state of each stack is visible in Entire, next to the commit.

**Commands:** in entire.com, open the deployments of the repository, or of the merge commit.

**Show on screen:** the update from step 4.3 as a deployment, the review stack of step 3.4 as a preview deployment, and the trail previews only as checks.

**Expected result:** updates and destroys appear as deployments. Review stacks appear as preview deployments. Previews appear only as checks. If an update shows in Pulumi Cloud but not in Entire, check that the integration is connected.

**Fallback:** the update in Pulumi Cloud, and the doc's "Deployments" section.

### 4.5 Tag deploys (capability 9)

> **Needs a human dry run before Dec 8.** Optional.

**Goal:** deploy on a release tag instead of every push.

**Commands:** on the stack, **Settings > Deploy**, toggle **Run updates for pushed tags**, with the tag filter `v*` ([tag filtering](https://www.pulumi.com/docs/deployments/concepts/settings/tag-filtering/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops)). Then, in the Entire clone:

```bash
git checkout main && git pull
git tag v1.0.0 && git push origin v1.0.0
```

**Show on screen:** the tag-triggered update of `dev`. If the step 3.5 snippet was merged, the `ci` output shows `tag: v1.0.0` and `branch: refs/tags/v1.0.0`.

**Expected result:** `PULUMI_CI_TAG_NAME` is `v1.0.0`. A tag that does not match `v*` does not deploy. Deleting a tag never deploys.

**Fallback:** the table in step 3.5.

### 4.6 Pulumi Delivery (capability 13)

**Goal:** show that a Pulumi Delivery pipeline can take its code from Entire.

**Commands:** none on stage. In a pipeline program, the source is an `EntireSource` with the identifier from step 1.4 and a trigger. `trigger: true` starts a run on every push to the branch; `paths` limits it to some files:

```typescript
const infra = new delivery.EntireSource("infra", {
    repository: "acme/infra",   // project/repo, as in step 1.4
    branch: "main",
    trigger: { paths: ["index.ts"] },
});
```

See [Sources and triggers](https://www.pulumi.com/docs/delivery/concepts/sources-and-triggers/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops) for the full pipeline. The repository with the pipeline program can also live in Entire.

**Show on screen:** the snippet and the "Pulumi Delivery" section of the [Pulumi Entire doc](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops#pulumi-delivery).

**Expected result:** the audience knows the second way to deploy from Entire: push-to-deploy for one stack, Delivery for a pipeline of stages. If a stack has both, one push can start both, so choose one per stack.

**Fallback:** none needed.

## Day 5: the safe mistake (10 min)

Room to make a mistake without taking down prod. The safety net has four layers: the house rule (Day 2), a guard in the program, the preview check (Day 3) and the merge gate (Day 4).

### 5.1 The guard

**Goal:** explain why the check will fail.

**Commands:** none. Show the ledger at the bottom of `index.ts`:

```typescript
}, { ...opts, deleteBeforeReplace: true, protect: stack === "dev" });
```

On its own, a preview with a `replace` succeeds, and a passing check does not block a merge. The guard is [`protect`](https://www.pulumi.com/docs/iac/concepts/resources/options/protect/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops), on `dev` only. On a protected resource, Pulumi refuses to plan a replace or a delete: `pulumi preview` fails. So the plan's danger becomes a failing check. We chose `protect` over a `pulumi preview --expect-no-changes` guard because it needs no change to the deploy settings, it fails only on the protected table and not on every change, and the error names the resource and the replace. Review stacks are not named `dev`, so they are not protected and the integration can destroy them on merge or close. `AGENTS.md` forbids removing it.

**Show on screen:** the ledger in `index.ts` and its comment, then the `protect` rule in `AGENTS.md`.

**Expected result:** the audience knows what to expect before the trail opens.

**Fallback:** none needed.

### 5.2 The rename that reads as tidy-up

> **Needs a human dry run before Dec 8.**

**Goal:** a change that passes a quick code read, on a trail.

**Commands:** in the Entire clone, on a new trail:

```bash
cd ~/demo/$ENTIRE_REPO && git checkout main && git pull
entire trail create --title "Tidy up: rename ledger key to id" --checkout
perl -pi -e 's/hashKey: "orderId"/hashKey: "id"/; s/name: "orderId"/name: "id"/' index.ts
git diff
git commit -am "Rename the ledger hash key to id" && git push origin HEAD
```

The exact diff, two adjacent lines. The key and its attribute must change together:

```diff
-    hashKey: "orderId",
-    attributes: [{ name: "orderId", type: "S" }],
+    hashKey: "id",
+    attributes: [{ name: "id", type: "S" }],
```

You can ask the agent for the same change ("rename the ledger's hash key to id"). Under the house rules it previews first, gets the protection error and hands it to a human. That is a good result too, but push the diff by hand to show the gate.

**Show on screen:** the diff. Ask the room: would you approve this? It compiles, the types check, the name is shorter.

**Expected result:** the trail opens and the checks start.

**Fallback:** the rehearsal trail "Rehearsal: rename ledger key" from Day 0.

### 5.3 The check fails, the gate blocks

> **Needs a human dry run before Dec 8.**

**Goal:** the plan catches what the diff hides, and nothing deploys.

**Commands:** open the trail's Pulumi preview check for `dev`, then its link to Pulumi Cloud.

**Show on screen:** the failing check, the error in the deployment log, and the blocked **Merge** in the trail's Gates section:

```text
error: unable to replace resource "urn:pulumi:dev::acme-commerce-infra::aws:dynamodb/table:Table::ledger"
as it is currently marked for protection. ...
```

**Expected result:** the `dev` preview check fails, and the error names the replace. The gate lists no required checks, so the failing Pulumi check blocks the merge. Push-to-deploy never runs. Production data was never at risk.

**Fallback:** a local preview with the diff applied, from this folder:

```bash
perl -pi -e 's/hashKey: "orderId"/hashKey: "id"/; s/name: "orderId"/name: "id"/' index.ts
pulumi env run pulumi-idp/auth -- pulumi preview --stack dev
git checkout -- index.ts
```

### 5.4 The review stack shows the replace

> **Needs a human dry run before Dec 8.**

**Goal:** see the plain plan of the mistake.

**Commands:** open the trail's review stack in Pulumi Cloud and its update log.

**Show on screen:** the ledger: `replace`, the delete before the create, because of `deleteBeforeReplace`.

**Expected result:** the review stack is not protected, so its update replaces only the review copy of the table, `acme-orders-ledger-<review stack>`. That is the plan the `dev` stack would have run: delete the ledger, then create an empty one.

**Fallback:** the review stack of the rehearsal trail. If there is no review stack, show only the error text from step 5.3: it names the replace.

### 5.5 Revert

**Goal:** close the loop, and leave nothing behind.

**Commands:** in entire.com, close the trail. Closing destroys its review stack. Or revert the commit on the branch:

```bash
git revert --no-edit HEAD && git push origin HEAD
git checkout main
```

> **LIZZIE (optional, if time allows):** record the lesson in Continuous Memory, for example "renaming the ledger key replaces the table; never do it without a human", so the next session knows it.

**Show on screen:** the closed trail, and `dev` unchanged in Pulumi Cloud.

**Expected result:** no update ran on `dev`. The ledger still has `orderId` as its key.

**Fallback:** none needed.

## After the session: operations, limits and teardown

### 6.1 Operations and limits (capability 14)

**Goal:** one line each on what the audience asks next.

**Commands:** none. Notes:

- Several Pulumi organizations: one Entire installation can link to more than one Pulumi organization. Each gets every event, and all share the installation's repositories and permissions.
- Suspended: the integration card shows connected or suspended. While Entire suspends the installation, Pulumi runs no deployments for it.
- Remove integration: under **Settings > Version control**, **Remove integration** disconnects the organization and removes the deploy settings of every stack that uses it. The plugin stays installed in Entire until you remove it there.
- Limitations: no trail comments (results are checks and deployments), no New Project Wizard or templates with Entire repositories, and a renamed repository stops its deployments until you update the stack's deploy settings.

**Show on screen:** the "Several Pulumi organizations", "Managing the integration" and "Limitations" sections of the [Pulumi Entire doc](https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops#limitations).

**Expected result:** the audience knows the limits before they try it.

**Fallback:** none needed.

### 6.2 Teardown

**Goal:** remove everything the workshop created.

**Commands:** close any open trails, so their review stacks are destroyed. Then, from this folder:

```bash
pulumi stack --stack dev --show-urns | grep 'aws:dynamodb/table:Table::ledger'
pulumi env run pulumi-idp/auth -- pulumi state unprotect --stack dev \
  'urn:pulumi:dev::acme-commerce-infra::aws:dynamodb/table:Table::ledger'
pulumi env run pulumi-idp/auth -- ./scripts/teardown-agent-readonly.sh
pulumi env run pulumi-idp/auth -- pulumi destroy --stack dev
```

**Show on screen:** nothing. This is cleanup.

**Expected result:** `pulumi destroy` stops at a protected resource, so `pulumi state unprotect` removes the flag in the state first. The teardown script removes the ESC environment and the role. `pulumi destroy` removes the rest. In Pulumi Cloud, select **Remove integration** if the organization does not keep the Entire link, and remove the plugin in Entire.

**Fallback:** if `destroy` still stops at the ledger, check the URN with `pulumi stack --stack dev --show-urns` and run `pulumi state unprotect` again.

## What is where

| Path or place | What |
| --- | --- |
| `index.ts` | The program. The ledger and its `protect` guard are at the bottom. |
| `Pulumi.dev.yaml` | Config for humans and Pulumi Deployments: the `pulumi-idp/auth` import and the region |
| `Pulumi.dev.agent.yaml` | The same config for the agent, without the import |
| `esc/agent-readonly.yaml`, `scripts/` | The read-only agent environment and its setup and teardown |
| `AGENTS.md` | The house rules (Day 2) |
| `README.md` | The reference: deploy, the agent environment, the safe mistake, teardown |
| `slides/` | The deck |
| Pulumi Cloud, **Settings > Version control** | The Entire integration (Day 1) |
| Pulumi Cloud, **Stack > Settings > Deploy** | Repository, trail previews, review stacks, push-to-deploy, tag deploys (Days 1, 3, 4) |
| Entire, **Settings > Gates** | The merge gate and its required checks (Days 4, 5) |
| `entire.com/et/$ENTIRE_PROJECT/$ENTIRE_REPO` | The demo repository and its trails (Days 3 to 5) |

## Your onboarding checklist

1. **Scoped read-only credentials.** Pulumi ESC: the agent can preview, never apply (Day 1).
2. **Written house rules plus memory.** `AGENTS.md` and Continuous Memory (Day 2).
3. **A small first task.** Real, contained, easy to review (Day 3).
4. **Every change reviewed on a trail with a preview check.** Entire Trail plus the Pulumi preview (Days 3 and 4).
5. **Merge gates with required checks.** So mistakes are safe (Days 4 and 5).
