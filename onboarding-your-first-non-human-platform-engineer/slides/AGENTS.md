# Slides: onboarding-your-first-non-human-platform-engineer

Slidev deck for "Onboarding your first non-human platform engineer". 60 minutes, presented by Engin Diri (Principal Solutions Architect, Pulumi) and Lizzie Siegle (Staff Developer Advocate, Entire) on 2026-12-08. 30 slides. Engin presents the Pulumi parts. Lizzie fills in the Entire placeholder slides herself.

Event page: [pulumi.com/events/onboarding-your-first-non-human-platform-engineer](https://www.pulumi.com/events/onboarding-your-first-non-human-platform-engineer/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops)

## Abstract (verbatim from the event page)

> Your next platform engineer doesn't need a laptop, a desk, or a welcome lunch. It does need what every new hire needs: scoped access, the house rules, a first task, a code review, and room to make a mistake without taking down prod.
> In this session we onboard an AI coding agent onto a real infrastructure repo in one week. Pulumi IaC gives it a plan for every change, and Pulumi ESC gives it credentials that can look but not touch. Entire gives it memory, a record of why it did what it did, and a review process built for agent-written code. You'll leave with an onboarding checklist you can run on your own team.

What you'll learn:

1. How to give an AI agent cloud access with Pulumi ESC so it can preview changes to production but never apply them.
2. How to teach an agent your team's infrastructure rules once with Entire's Continuous Memory, so every future session starts with them.
3. How to review agent-written infrastructure on an Entire Trail, where the intent, the agent session, the review findings, and the Pulumi preview check sit with the diff.
4. Why a one-line change can pass code review and still delete your database, and how a preview gate stops it before merge.
5. A five-step onboarding checklist for bringing coding agents onto your own infrastructure repos.

Each outcome has at least one slide. Those slides carry a small "What you'll learn · N" tag bottom left (`.outcome` in `style.css`).

## Story

One onboarding week for a new hire who happens to be an agent. The thread through the hour: the agent can see everything and change nothing on its own. Timing is in the presenter notes.

Every day has the same shape:

1. A divider (`divider: true`).
2. A Why + building blocks slide (`.wb` in `style.css`): on the left, why an agent needs this (two sentences and a punch line in `.wb__punch`); on the right, the building blocks that give it (`.wb__block`, one per click).
3. Detail slides for the blocks that need more than one line.
4. One short "Demo: ..." slide (`.watch` rows plus `DemoBadge`). It lists only what to watch for; the live demo and the notes carry the detail. Do not add terminal schematics or step-by-step demo slides.

The days:

1. Intro (5 min): cover, Engin's and Lizzie's speaker slides, the agenda with the big `StageMap`, "Your next platform engineer is an agent" (each need from the abstract mapped to its building block and day, then the thread), and the repo it joins: acme-commerce on AWS (ALB, ECS Fargate, ECR; orders on 8080, inventory on 8081; DynamoDB `acme-orders-ledger`; one Pulumi IaC program in TypeScript).
2. Day 1, scoped access (10 min, outcome 1): why the agent can't have your credentials (blocks: ESC `agent-readonly`, OIDC + `ReadOnlyAccess`, `pulumi preview`, the deploy identity `pulumi-idp/auth`). The agent previews with `--config-file Pulumi.dev.agent.yaml` and its Pulumi token can't open `pulumi-idp/auth`; keep this in sync with the workshop README, the `agent-readonly` environment, then "Demo: preview yes, up no".
3. Day 2, house rules (10 min, outcome 2): why the rules have to be written down (blocks: `AGENTS.md`, Continuous Memory, shared by every agent), the repo `AGENTS.md`, the "Entire" divider, then the Continuous Memory placeholder. Mostly Lizzie.
4. Day 3, first task (8 min): why the first task is small (blocks: the agent loop: read the rules, change the program, preview under `agent-readonly`, open an Entire Trail; any agent runs the same loop), then "Demo: the first task" (Claude Code, and the same ticket in Pulumi Agents).
5. Day 4, code review (15 min, outcome 3): why review needs more than the diff (blocks: intent, agent session, review agents and findings, preview check and review stack, merge gate), the Mermaid flow (five steps), "Demo: what Pulumi adds to the trail", the Trails placeholder, the agent-written code review placeholder, and the merge gate (no required checks listed, so any failing Pulumi check blocks).
6. Day 5, the safe mistake (10 min, outcome 4): why mistakes must be safe, not impossible (blocks: the house rule, a guard in the program, the preview check, the merge gate), then "Demo: a rename that reads as tidy-up" (the `acme-orders-ledger` hash key diff, replace, failed check, blocked merge). Then the checklist (outcome 5) and Questions with the repo QR code.

## Lizzie placeholder convention

- A placeholder slide starts with `<!-- LIZZIE: replace -->` as its first body line. `grep -n "LIZZIE: replace" slides.md` lists every open placeholder.
- It shows a dashed frame (`.ph__box`) with cues from Entire's public docs, and the muted caption "Placeholder for Lizzie Siegle (Entire)" (`.ph__cap` with `!text-[var(--p-fg-muted)]`).
- Three slides: Continuous Memory (Day 2), Entire Trails (Day 4), Reviewing agent-written code (Day 4: review agents Code review, Security review, Slop; and Gates).
- Lizzie's photo (`public/img/lizzie-siegle.jpg`) comes from the event page (`/images/people/lizzie-siegle.jpg` on pulumi.com). Her handles are still open on her speaker slide and the Questions slide.
- Notes on placeholders cite only Entire's public docs and the Pulumi Entire integration page. Do not add Entire features that are not in those sources.
- When Lizzie fills a slide, remove the marker comment and the caption, keep the presenter notes block at the end.

## Navigation

- `routeAlias: stage-<name>` on the first slide of each section: `intro`, `day1` to `day5`, `wrap`. `components/StageMap.vue` holds the order and the labels ("Day 1 · access", "Day 2 · rules", "Day 3 · first task", "Day 4 · review", "Day 5 · safe mistake").
- The agenda slide has `routeAlias: stage-map` and the day dividers have `divider: true`. Both render `<StageMap size="lg" />`, and `global-top.vue` hides the corner strip on them. The Entire divider also sets `divider: true`.
- `components/DemoBadge.vue` marks the five live demo slides, one per day (Day 2's demo is inside Lizzie's Continuous Memory slide). Their titles start with "Demo:".
- `components/QRCode.vue` (copied from `neo-in-a-docker-sandbox/slides/`): the repo QR code on the Questions slide.
- State is carried by a glyph and a word (✓, ✕), never by colour alone. `pre.term` (a terminal schematic) is still in `style.css` if a slide needs one.

## Rules

- Every slide ends with a `<!-- ... -->` presenter notes block.
- Product names: Pulumi IaC, Pulumi ESC, Pulumi Cloud, Pulumi Deployments, Pulumi Agents, Entire, Entire Trail, Continuous Memory.
- Names must match the workshop folder: the ESC environments `agent-readonly` and `pulumi-idp/auth`, the table `acme-orders-ledger`, the services orders (8080) and inventory (8081). The demo program does not set `protect` on the table; the guard that fails the Day 5 check is chosen and explained in `../TUTORIAL.md`. Keep the Day 5 diff in sync with that file.
- Every markdown link to `pulumi.com` carries `utm_source=GitHub&utm_medium=referral&utm_campaign=workshops`. Run `make lint` from the repo root.
- Style and layout follow `bedrock-per-team-token-metering/slides/`: brand colours through `var(--p-*)` tokens, the cover is the only theme layout.
- Do not commit `dist/`, `node_modules/` or an exported PDF (`.gitignore` covers them).
- Build: `npm ci && npm run build`. Dev: `npm run dev`. If `npm ci` fails while installing `playwright-chromium` browsers, set `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1`; the browser is needed only for `npm run export`.

## Sources (checked 2026-12-04)

- Event page: https://www.pulumi.com/events/onboarding-your-first-non-human-platform-engineer/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops
- Pulumi Entire integration: https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops (checks, merge gates and required checks, deployments, trail previews, push-to-deploy, review stacks, credentials, Pulumi Agents).
- Entire public docs: https://docs.entire.com/guides/trails/overview (Trails), https://docs.entire.com/guides/trails/agents (review agents: Code review, Security review, Slop), https://docs.entire.com/guides/trails/gates (Gates), https://docs.entire.com/guides/brain/overview (entire-brain, the shared project memory), and https://entire.com (lists Continuous Memory as "Turn your repo into a multi-agent brain").
