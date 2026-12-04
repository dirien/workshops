# Slides: onboarding-your-first-non-human-platform-engineer

Slidev deck for "Onboarding your first non-human platform engineer". 60 minutes, presented by Engin Diri (Principal Solutions Architect, Pulumi) and Lizzie Siegle (Staff Developer Advocate, Entire) on 2026-12-08. 29 slides. Engin presents the Pulumi parts. Lizzie fills in the Entire placeholder slides herself.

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

One onboarding week for a new hire who happens to be an agent. Timing is in the presenter notes.

1. Intro (5 min): cover, Engin's and Lizzie's speaker slides, the agenda with the big `StageMap`, "Your next platform engineer is an agent" (the abstract's five needs), and the repo it joins: acme-commerce on AWS (ALB, ECS Fargate, ECR; orders on 8080, inventory on 8081; DynamoDB `acme-orders-ledger`; one Pulumi IaC program in TypeScript).
2. Day 1, scoped access (10 min, outcome 1): the ESC environment `agent-readonly` (OIDC through `fn::open::aws-login`, a role with `ReadOnlyAccess`, no imports), "Preview yes, up no" (live: `pulumi preview` succeeds, `pulumi up` fails with AccessDenied), and "Two identities, two jobs" (the agent vs the deploy identity `pulumi-idp/auth`, used by Pulumi Deployments).
3. Day 2, house rules (10 min, outcome 2): the repo `AGENTS.md` (rules shortened from the workshop folder's `AGENTS.md`), the "Entire" section divider, then the Continuous Memory placeholder. Mostly Lizzie.
4. Day 3, first task (10 min): Claude Code adds a CloudWatch alarm on the ALB 5xx count, previews under `agent-readonly` and opens an Entire Trail (live). Then the Pulumi Agents beat: a second non-human engineer that clones, pushes a branch and opens a trail.
5. Day 4, code review (15 min, outcome 3): everything on one Entire Trail (intent, session, findings, preview check), the Mermaid flow (five steps: agent preview with `agent-readonly`, Entire Trail, Pulumi preview check and review stack, merge runs push-to-deploy `pulumi up` with `pulumi-idp/auth`, ECS Fargate), what Pulumi adds to the trail (live), the Trails placeholder, the agent-written code review placeholder, and the merge gate (no required checks listed, so any failing Pulumi check blocks).
6. Day 5, the safe mistake (10 min, outcome 4): renaming the hash key of `acme-orders-ledger` reads as tidy-up (live); the preview shows a replace, a guard fails the check, the gate blocks the merge. Then the checklist (outcome 5) and Questions with the repo QR code.

## Lizzie placeholder convention

- A placeholder slide starts with `<!-- LIZZIE: replace -->` as its first body line. `grep -n "LIZZIE: replace" slides.md` lists every open placeholder.
- It shows a dashed frame (`.ph__box`) with cues from Entire's public docs, and the muted caption "Placeholder for Lizzie Siegle (Entire)" (`.ph__cap` with `!text-[var(--p-fg-muted)]`).
- Three slides: Continuous Memory (Day 2), Entire Trails (Day 4), Reviewing agent-written code (Day 4: review agents Code review, Security review, Slop; and Gates).
- Two smaller markers: `<!-- LIZZIE: replace photo -->` on her speaker slide (an initials block framed like a photo; drop a photo in `public/img/`), and the initials avatar on the Questions slide.
- Notes on placeholders cite only Entire's public docs and the Pulumi Entire integration page. Do not add Entire features that are not in those sources.
- When Lizzie fills a slide, remove the marker comment and the caption, keep the presenter notes block at the end.

## Navigation

- `routeAlias: stage-<name>` on the first slide of each section: `intro`, `day1` to `day5`, `wrap`. `components/StageMap.vue` holds the order and the labels ("Day 1 · access", "Day 2 · rules", "Day 3 · first task", "Day 4 · review", "Day 5 · safe mistake").
- The agenda slide has `routeAlias: stage-map` and the day dividers have `divider: true`. Both render `<StageMap size="lg" />`, and `global-top.vue` hides the corner strip on them. The Entire divider also sets `divider: true`.
- `components/DemoBadge.vue` marks the live demo slides (Day 1 preview/up, Day 3 first task, Pulumi Agents, Day 4 Pulumi on the trail, Day 5 rename).
- `components/QRCode.vue` (copied from `neo-in-a-docker-sandbox/slides/`): the repo QR code on the Questions slide.
- Terminal output on slides is a schematic (`pre.term`), shortened from the real CLI output. State is carried by a glyph and a word (✓, ✕), never by colour alone.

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
