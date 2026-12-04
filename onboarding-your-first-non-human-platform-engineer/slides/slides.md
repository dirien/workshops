---
theme: "@pulumi/slidev-theme"
title: "Onboarding your first non-human platform engineer"
info: |
  Onboarding your first non-human platform engineer.
  Engin Diri (Principal Solutions Architect, Pulumi) and Lizzie Siegle (Staff Developer Advocate, Entire).
  8 December 2026, 60 minutes.

  Repo: https://github.com/pulumi/workshops/tree/main/onboarding-your-first-non-human-platform-engineer
transition: slide-left
mdc: true
canvasWidth: 1920
aspectRatio: 16/9
highlighter: shiki
lineNumbers: false
layout: cover
defaults:
  layout: default
---


<div class="absolute inset-0 flex flex-col justify-center items-start px-20">
  <h1 class="!text-[5.4rem] !leading-[1.04] !font-semibold !tracking-tight !mb-6 !max-w-[95%]">
    Onboarding your first non-human platform engineer
  </h1>
  <p class="!mt-2 !text-[2.2rem] text-[var(--p-fg-muted)] !m-0 !leading-relaxed !max-w-[90%]">
    One week, one AI coding agent, one real infrastructure repo
  </p>
  <p class="!mt-8 !text-[1.6rem] text-[var(--p-fg-muted)] !m-0 !leading-relaxed">
    Engin Diri · Principal Solutions Architect, Pulumi<br/>
    Lizzie Siegle · Staff Developer Advocate, Entire
  </p>
</div>

<!--
- Welcome. Sixty minutes. Today we onboard a new platform engineer, and the new hire is an AI coding agent.
- Engin does the Pulumi parts, Lizzie does Entire. We hand over a few times; the slides say when.
- Questions any time in the Q&A tab. Code, slides and the recording come by email afterwards.
-->

---

<div class="absolute inset-0 flex items-center px-24 gap-20">
  <div class="flex-shrink-0">
    <img src="/img/engin-diri.jpg" class="w-[28rem] rounded-2xl shadow-xl border-4" style="border-color: rgba(126,107,255,0.45)" alt="Engin Diri" />
  </div>
  <div class="flex-1">
    <h1 class="!text-[7rem] !leading-[1.02] !font-semibold !tracking-tight !mb-4 !text-[var(--p-primary)]">Engin Diri</h1>
    <p class="!text-[2.2rem] !leading-relaxed !m-0 opacity-90">
      Principal Solutions Architect at <strong class="!text-[var(--p-primary)]">Pulumi</strong>
    </p>
    <div class="!mt-8 flex items-center gap-8 !text-[1.5rem] opacity-70">
      <span class="flex items-center gap-2"><carbon-logo-x /> @_ediri</span>
      <span class="flex items-center gap-2"><carbon-logo-linkedin /> engin-diri</span>
      <span class="flex items-center gap-2"><carbon-logo-github /> dirien</span>
    </div>
    <p class="!mt-10 !text-[1.75rem] !leading-relaxed opacity-70 !m-0">
      Building platform tooling and infrastructure-as-code.<br/>
      Helping teams ship cloud infrastructure faster. With and without agents.
    </p>
  </div>
</div>

<!--
- Engin: Principal Solutions Architect at Pulumi.
- Today: the access, the program, the preview and the deploy. Days 1, 3 and 5 are mostly mine.
-->

---

<div class="absolute inset-0 flex items-center px-24 gap-20">
  <div class="flex-shrink-0">
    <!-- LIZZIE: replace photo -->
    <div class="avatar-initials w-[28rem] h-[28rem] rounded-2xl shadow-xl border-4 !text-[10rem]" style="border-color: rgba(126,107,255,0.45)" role="img" aria-label="Lizzie Siegle">LS</div>
  </div>
  <div class="flex-1">
    <h1 class="!text-[7rem] !leading-[1.02] !font-semibold !tracking-tight !mb-4 !text-[var(--p-primary)]">Lizzie Siegle</h1>
    <p class="!text-[2.2rem] !leading-relaxed !m-0 opacity-90">
      Staff Developer Advocate at <strong class="!text-[var(--p-primary)]">Entire</strong>
    </p>
    <p class="!mt-10 !text-[1.75rem] !leading-relaxed opacity-70 !m-0">
      Memory, Trails and review for agent-written code.
    </p>
  </div>
</div>

<!--
- Lizzie: Staff Developer Advocate at Entire.
- Today: the house rules that stick (Day 2) and the review built for agent-written code (Day 4).
- LIZZIE: drop your photo in public/img/ and replace the initials block, add your handles in the same row style as Engin's slide.
-->

---
routeAlias: stage-map
---

# Agenda: one onboarding week

<div class="zoom-content">

<div class="grid grid-cols-5 gap-5 mt-2">
  <div class="gpu-card gpu-card--primary day">
    <div class="gpu-caption gpu-caption--accent">Day 1</div>
    <ph-key class="day__icon" />
    <p><strong>Scoped access</strong></p>
    <p class="day__who">Pulumi ESC</p>
  </div>
  <div class="gpu-card gpu-card--primary day">
    <div class="gpu-caption gpu-caption--accent">Day 2</div>
    <ph-book-open class="day__icon" />
    <p><strong>House rules</strong></p>
    <p class="day__who">AGENTS.md · Continuous Memory</p>
  </div>
  <div class="gpu-card gpu-card--primary day">
    <div class="gpu-caption gpu-caption--accent">Day 3</div>
    <ph-wrench class="day__icon" />
    <p><strong>First task</strong></p>
    <p class="day__who">Pulumi IaC · Pulumi Agents</p>
  </div>
  <div class="gpu-card gpu-card--primary day">
    <div class="gpu-caption gpu-caption--accent">Day 4</div>
    <ph-magnifying-glass class="day__icon" />
    <p><strong>Code review</strong></p>
    <p class="day__who">Entire Trail · preview check</p>
  </div>
  <div class="gpu-card gpu-card--primary day">
    <div class="gpu-caption gpu-caption--accent">Day 5</div>
    <ph-shield-check class="day__icon" />
    <p><strong>A safe mistake</strong></p>
    <p class="day__who">Merge gate</p>
  </div>
</div>

</div>

<StageMap size="lg" />

<style scoped>
.zoom-content { zoom: 1.35; }
.day { display: flex; flex-direction: column; gap: 0.6rem; padding: 1.2rem 1.2rem; }
.day p { margin: 0 !important; font-size: 1.15rem; line-height: 1.3; }
.day__icon { font-size: 2.2rem; color: var(--p-primary); }
.day__who { color: var(--p-fg-muted) !important; font-size: 0.95rem !important; }
</style>

<!--
- The hour is one onboarding week. Each day is one thing every new hire gets.
- Day 1, access. Day 2, the house rules. Day 3, a first task. Day 4, the code review. Day 5, a mistake that does not hurt anyone.
- We end with a five-step checklist you can run on your own team, then Q&A.
- The strip at the bottom stays in the corner on every slide, so you always know which day we are on.
-->

---
routeAlias: stage-intro
---

# Your next platform engineer is an agent

<div class="zoom-content">

<p class="lead">No laptop, no desk, no welcome lunch. It still needs what every new hire needs:</p>

<div class="needs">
  <div class="need" v-click="1"><ph-key class="need__icon" /><span>Scoped access</span></div>
  <div class="need" v-click="2"><ph-book-open class="need__icon" /><span>The house rules</span></div>
  <div class="need" v-click="3"><ph-wrench class="need__icon" /><span>A first task</span></div>
  <div class="need" v-click="4"><ph-magnifying-glass class="need__icon" /><span>A code review</span></div>
  <div class="need" v-click="5"><ph-shield-check class="need__icon" /><span>Room to make a mistake without taking down prod</span></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.4; }
.lead { font-size: 1.3rem !important; color: var(--p-fg-muted) !important; margin: 0 0 1.2rem !important; }
.needs { display: flex; flex-direction: column; gap: 0.75rem; }
.need { display: flex; align-items: center; gap: 0.9rem; font-size: 1.3rem; font-weight: 600; }
.need__icon { font-size: 1.7rem; color: var(--p-primary); flex-shrink: 0; }
</style>

<!--
- Intro, about five minutes for this and the next slide.
- Coding agents already open pull requests against infrastructure repos. Most teams gave them the same access a senior engineer has, on the first day, with no onboarding at all.
- We would never do that with a person. A new hire gets scoped access, reads the house rules, gets a small first task, has their first change reviewed, and makes their first mistake somewhere it is safe.
- That list is the agenda. Each item is one day of the week.
-->

---

# The repo it joins: acme-commerce on AWS

<div class="zoom-content">

<div class="arch">
  <div class="gpu-card arch__box">
    <ph-globe class="arch__icon" />
    <div class="gpu-caption gpu-caption--accent">Application Load Balancer</div>
    <p><code>/orders*</code> → orders</p>
    <p><code>/products*</code> <code>/reservations*</code> → inventory</p>
  </div>
  <div class="gpu-card gpu-card--primary arch__box">
    <ph-cube class="arch__icon" />
    <div class="gpu-caption gpu-caption--accent">ECS Fargate · two Go services</div>
    <p><strong>orders</strong> on port 8080</p>
    <p><strong>inventory</strong> on port 8081</p>
    <p class="arch__muted">health check <code>/healthz</code></p>
  </div>
  <div class="gpu-card arch__box">
    <ph-stack class="arch__icon" />
    <div class="gpu-caption gpu-caption--accent">Around it</div>
    <p>ECR for the images</p>
    <p>DynamoDB <code>acme-orders-ledger</code></p>
    <p class="arch__muted">one Pulumi IaC program, TypeScript</p>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.2; }
.arch code { white-space: nowrap; }
.arch { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.2rem; }
.arch__box { display: flex; flex-direction: column; gap: 0.55rem; }
.arch__box p { margin: 0 !important; font-size: 1.1rem; }
.arch__icon { font-size: 2.2rem; color: var(--p-primary); }
.arch__muted { color: var(--p-fg-muted) !important; }
</style>

<!--
- This is the repo the agent joins. acme-commerce: two Go services, orders on 8080 and inventory on 8081, on ECS Fargate behind one ALB, images in ECR.
- The ALB routes by path. Both services answer a health check on /healthz.
- One stateful resource: a DynamoDB table called acme-orders-ledger. Remember the name. It comes back on Friday.
- All of it is one Pulumi IaC program in TypeScript, in the workshop folder. The QR code at the end points there.
-->

---
routeAlias: stage-day1
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Day 1</p>
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Scoped access</h1>
    <p class="sec__sub">Credentials that can look but not touch</p>
  </div>
  <StageMap size="lg" />
</div>

<!--
- Day 1, about ten minutes. Every new hire gets a badge on day one. The badge opens some doors and not others.
- For the agent, the badge is a Pulumi ESC environment.
-->

---

# Look, but don't touch: <code>agent-readonly</code>

<div class="grid grid-cols-[1.25fr_1fr] gap-10 items-center">

<div class="big-code">

```yaml
# ESC environment: <org>/<project>/agent-readonly
# No imports. Nothing in here can write.
values:
  aws:
    login:
      fn::open::aws-login:
        oidc:
          roleArn: arn:aws:iam::<account>:role/agent-readonly
          sessionName: coding-agent
  environmentVariables:
    AWS_ACCESS_KEY_ID: ${aws.login.accessKeyId}
    AWS_SECRET_ACCESS_KEY: ${aws.login.secretAccessKey}
    AWS_SESSION_TOKEN: ${aws.login.sessionToken}
```

</div>

<div class="flex flex-col gap-5">
  <div class="gpu-card gpu-card--primary" v-click="1">
    <div class="gpu-caption gpu-caption--accent">OIDC, not keys</div>
    <p class="!mt-3 !mb-0">ESC trades its OIDC token for short-lived AWS credentials. No key to leak.</p>
  </div>
  <div class="gpu-card gpu-card--primary" v-click="2">
    <div class="gpu-caption gpu-caption--accent">ReadOnlyAccess</div>
    <p class="!mt-3 !mb-0">The role has the AWS managed policy <code>ReadOnlyAccess</code> and nothing else.</p>
  </div>
  <div class="gpu-card gpu-card--primary" v-click="3">
    <div class="gpu-caption gpu-caption--accent">No write imports</div>
    <p class="!mt-3 !mb-0">It does not import <code>pulumi-idp/auth</code> or anything that can deploy.</p>
  </div>
</div>

</div>

<div class="outcome">What you'll learn · 1</div>

<!--
- This is the whole environment. One provider: aws-login with OIDC. Pulumi ESC presents its OIDC token to AWS, AWS checks the trust policy, and hands back credentials that expire.
- The role it assumes has one policy attached: the AWS managed ReadOnlyAccess. It can describe and list everything the program touches. It cannot create, change or delete anything.
- The important line is the one that is missing: no imports. Our deploy identity lives in pulumi-idp/auth. This environment does not import it, so nothing with write access can leak in.
- The trust policy on the role is scoped to this one environment, so another environment cannot assume it.
- The environment file and the setup script are in the workshop folder.
-->

---

# Preview yes, up no

<div class="demo-row"><DemoBadge kind="live" /> the agent's terminal, under <code>agent-readonly</code></div>

<div class="grid grid-cols-2 gap-8">

<pre class="term"><div class="term__bar">pulumi env run …/agent-readonly -- pulumi preview</div>Previewing update (dev)

     Type                 Name
     pulumi:pulumi:Stack  acme-commerce-dev
 ~   └─ aws:ecs:Service   inventory   <span class="hl">update</span>

Resources:
    ~ 1 to update
    … unchanged

<span class="ok">✓ preview succeeded</span></pre>

<pre class="term" v-click="1"><div class="term__bar">pulumi env run …/agent-readonly -- pulumi up</div>Updating (dev)

 ~  aws:ecs:Service inventory updating

<span class="bad">✕ error:</span> operation error ECS: UpdateService,
  api error <span class="bad">AccessDeniedException</span>:
  User: …:assumed-role/agent-readonly/coding-agent
  is not authorized to perform:
  ecs:UpdateService

<span class="bad">✕ update failed</span></pre>

</div>

<div class="outcome">What you'll learn · 1</div>

<!--
- Live demo. Same terminal, same program, same stack. The only thing that changes is the command.
- pulumi preview reads the current state from AWS and computes the plan. Reading is all ReadOnlyAccess allows, and it is all a preview needs. It succeeds.
- pulumi up tries to call UpdateService. AWS says AccessDenied. Nothing changed.
- The output on the slide is shortened; the exact error text depends on the first resource AWS refuses.
- That is the whole point of Day 1: the agent can see what any change would do to production, and it can never make the change itself.
- Commands are in TUTORIAL.md, Day 1.
-->

---

# Two identities, two jobs

<div class="zoom-content">

<div class="grid grid-cols-2 gap-10">
  <div class="gpu-card gpu-card--primary ident">
    <ph-robot class="ident__icon" />
    <div class="gpu-caption gpu-caption--accent">The agent</div>
    <p class="ident__env"><code>agent-readonly</code></p>
    <ul>
      <li>ReadOnlyAccess through OIDC</li>
      <li>Runs <code>pulumi preview</code></li>
      <li><code>pulumi up</code> fails with AccessDenied</li>
    </ul>
  </div>
  <div class="gpu-card gpu-card--accent ident" v-click="1">
    <ph-rocket-launch class="ident__icon" />
    <div class="gpu-caption gpu-caption--accent">The deploy</div>
    <p class="ident__env"><code>pulumi-idp/auth</code></p>
    <ul>
      <li>Shared ESC environment, write access</li>
      <li>Used by Pulumi Deployments only</li>
      <li>Runs <code>pulumi up</code> after merge</li>
    </ul>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.35; }
.ident { display: flex; flex-direction: column; gap: 0.6rem; }
.ident ul { margin: 0.4rem 0 0 !important; }
.ident li { font-size: 1.1rem; }
.ident__icon { font-size: 2.4rem; color: var(--p-primary); }
.ident__env { margin: 0 !important; font-size: 1.3rem; }
</style>

<div class="outcome">What you'll learn · 1</div>

<!--
- So who does deploy? Not the agent, and not a person's laptop either.
- The stack imports the shared ESC environment pulumi-idp/auth. Pulumi Deployments uses it when a change is merged. That is the only identity that can write.
- The agent proposes, the pipeline applies. Between the two sits the review, which is Day 4.
- Takeaway one: give the agent an environment that can preview production and never apply it.
-->

---
routeAlias: stage-day2
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Day 2</p>
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">The house rules</h1>
    <p class="sec__sub">Teach it once, every session starts with them</p>
  </div>
  <StageMap size="lg" />
</div>

<!--
- Day 2, about ten minutes, mostly Lizzie.
- A new hire spends day two reading the wiki and asking where things are. An agent forgets all of it when the session ends. Unless the rules live somewhere it reads every time.
-->

---

# The rules you write down: <code>AGENTS.md</code>

<div class="grid grid-cols-[1.2fr_1fr] gap-10 items-center">

<div class="big-code">

```markdown
# AGENTS.md: acme-commerce infrastructure

## Rules
- Always run `pulumi preview` before proposing a change.
  Never run `pulumi up` or `pulumi destroy`.
- Credentials come only from Pulumi ESC.
- The region is pinned. Do not change it.
- Every resource carries the tags Owner, Workshop
  and ManagedBy=pulumi.
- Never replace a stateful resource without a human.
```

</div>

<div class="flex flex-col gap-5">
  <div class="gpu-card gpu-card--primary" v-click="1">
    <div class="gpu-caption gpu-caption--accent">In the repo</div>
    <p class="!mt-3 !mb-0">Versioned and reviewed like code. Every agent reads it at the start of a session.</p>
  </div>
  <div class="gpu-card gpu-card--muted" v-click="2">
    <div class="gpu-caption">What it cannot hold</div>
    <p class="!mt-3 !mb-0">Why a decision was made, what was tried last week, what the last session learned.</p>
  </div>
</div>

</div>

<div class="outcome">What you'll learn · 2</div>

<!--
- The first half of the house rules is a file. AGENTS.md at the root of the repo. Claude Code and most other coding agents read it at the start of every session.
- These are the real rules from the workshop folder, shortened. Notice the last one: never replace a stateful resource without a human. It matters on Friday.
- A file is good for rules you know up front. It is bad at memory: why we chose something, what failed last time, what the agent learned yesterday. That is where Entire comes in.
- Handover to Lizzie.
-->

---
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">with Lizzie Siegle</p>
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">Entire</h1>
    <p class="sec__sub">Memory, a record of why, and review for agent-written code</p>
  </div>
</div>

<!--
- Entire section. Lizzie takes over here for Continuous Memory, and again on Day 4 for Trails and review.
- One line to set it up: Pulumi gives the agent a plan for every change; Entire gives it memory, a record of why it did what it did, and a review process built for agent-written code.
-->

---

<!-- LIZZIE: replace -->

# Continuous Memory

<div class="ph">
  <div class="ph__box">
    <div class="gpu-caption gpu-caption--accent">Lizzie's deep dive: teach the rules once</div>
    <ul>
      <li>Shared memory of the project: decisions, rules and lessons learned</li>
      <li>Every new agent session starts with that context</li>
      <li>Memory belongs to the repo, so it moves between coding agents</li>
      <li>Live: record the acme-commerce house rules, start a fresh session</li>
    </ul>
  </div>
  <p class="ph__cap !text-[var(--p-fg-muted)]">Placeholder for Lizzie Siegle (Entire)</p>
</div>

<div class="outcome">What you'll learn · 2</div>

<!--
- LIZZIE: this slide is yours. Replace the dashed frame with your own content; keep the LIZZIE marker comment until you are done so we can find open placeholders with grep.
- Learning outcome 2: teach an agent your team's infrastructure rules once with Entire's Continuous Memory, so every future session starts with them.
- Cues from Entire's public docs only:
  - entire.com lists Continuous Memory as "Turn your repo into a multi-agent brain".
  - docs.entire.com/guides/brain/overview: entire-brain is a memory layer for the Git repository. It brings together saved agent sessions, checkpoints, project memories, documentation and code context. It can record a project rule or decision for future sessions. The memory belongs to the project, so you can move from Claude Code to Codex and give the next agent context from earlier work.
  - Setup (entire brain setup) updates managed blocks in AGENTS.md and CLAUDE.md and keeps the surrounding text, which ties back to the previous slide.
- Suggested beat: record "never replace a stateful resource without a human" as a project rule, start a new Claude Code session, and show that it already knows the rule.
-->

---
routeAlias: stage-day3
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Day 3</p>
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">The first task</h1>
    <p class="sec__sub">Small, real, and reviewable</p>
  </div>
  <StageMap size="lg" />
</div>

<!--
- Day 3, about ten minutes. Back to Engin.
- You do not give a new hire the database migration in week one. You give them something small that touches the real system and is easy to review.
-->

---

# First task: Claude Code changes the program

<div class="demo-row"><DemoBadge kind="live" /> Claude Code in the acme-commerce repo, Entire capturing the session</div>

<div class="zoom-content">

<div class="grid grid-cols-[1fr_1.1fr] gap-10 items-start">
  <div class="gpu-card gpu-card--primary">
    <div class="gpu-caption gpu-caption--accent">The ticket</div>
    <p class="ticket">"Add a CloudWatch alarm on the ALB 5xx count."</p>
  </div>
  <div class="steps">
    <div class="step" v-click="1"><span class="step__n">1</span>Reads <code>AGENTS.md</code> and the memory</div>
    <div class="step" v-click="2"><span class="step__n">2</span>Edits the Pulumi IaC program in TypeScript</div>
    <div class="step" v-click="3"><span class="step__n">3</span>Runs <code>pulumi preview</code> under <code>agent-readonly</code></div>
    <div class="step" v-click="4"><span class="step__n">4</span>Opens an Entire Trail for the change</div>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.ticket { font-size: 1.5rem !important; font-weight: 600; margin: 0.8rem 0 0 !important; line-height: 1.35 !important; }
.steps { display: flex; flex-direction: column; gap: 0.8rem; }
.step { display: flex; align-items: center; gap: 0.9rem; font-size: 1.2rem; }
.step code { white-space: nowrap; }
.step__n { flex-shrink: 0; width: 2.1rem; height: 2.1rem; border-radius: 999px; display: flex; align-items: center; justify-content: center; background: var(--p-primary); color: #fff; font-weight: 700; font-size: 1rem; }
</style>

<!--
- Live demo. The first task is a small one: add a CloudWatch alarm on the ALB 5xx count. One new resource, nothing stateful, easy to read.
- Claude Code starts in the repo. Entire is enabled locally, so the session is captured as we go.
- Watch it read AGENTS.md first. It runs pulumi preview, not up, because the rules say so and because the credentials would not let it anyway.
- The preview shows one resource to create. The agent pushes a branch and opens an Entire Trail. That trail is where Day 4 happens.
- Exact prompt and commands: TUTORIAL.md, Day 3.
-->

---

# A second non-human engineer: Pulumi Agents

<div class="demo-row"><DemoBadge kind="live" /> Pulumi Agents task on the Entire repository</div>

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6">
  <div class="gpu-card gpu-card--primary pa" v-click="1">
    <ph-git-fork class="pa__icon" />
    <div class="gpu-caption gpu-caption--accent">Clones</div>
    <p>Works in the Entire repositories the Pulumi plugin can access.</p>
  </div>
  <div class="gpu-card gpu-card--primary pa" v-click="2">
    <ph-git-branch class="pa__icon" />
    <div class="gpu-caption gpu-caption--accent">Pushes a branch</div>
    <p>Uses a token with the plugin installation's permissions.</p>
  </div>
  <div class="gpu-card gpu-card--primary pa" v-click="3">
    <ph-path class="pa__icon" />
    <div class="gpu-caption gpu-caption--accent">Opens a trail</div>
    <p>Same trail, same preview check, same gate as Claude Code.</p>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.35; }
.pa { display: flex; flex-direction: column; gap: 0.6rem; }
.pa p { margin: 0 !important; font-size: 1.1rem; }
.pa__icon { font-size: 2.2rem; color: var(--p-primary); }
</style>

<!--
- Short beat. The team just hired a second non-human engineer.
- Pulumi Agents works in Entire repositories the plugin can access. It clones them, pushes branches and opens trails for its changes. Select the Entire repository when you start the task, or name it in the request.
- Its token has the installation's permissions, so it can push and open trails. Deployments, by contrast, check out with a short-lived read-only token scoped to one repository.
- The point: it does not matter which agent wrote the change. Claude Code or Pulumi Agents, the change lands on a trail and goes through the same review and the same gate.
- Source: pulumi.com/docs/integrations/version-control/entire, "Pulumi Agents" and "Credentials".
-->

---
routeAlias: stage-day4
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Day 4</p>
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">The code review</h1>
    <p class="sec__sub">The intent, the session, the findings and the plan, next to the diff</p>
  </div>
  <StageMap size="lg" />
</div>

<!--
- Day 4, about fifteen minutes. The longest day: Engin on the Pulumi side of the review, then Lizzie's deep dive.
- A pull request shows you the diff. For agent-written infrastructure, the diff is the least interesting part.
-->

---

# Everything on one Entire Trail

<div class="zoom-content">

<div class="grid grid-cols-4 gap-5">
  <div class="gpu-card gpu-card--primary tr" v-click="1">
    <ph-target class="tr__icon" />
    <div class="gpu-caption gpu-caption--accent">Intent</div>
    <p>What the change is for</p>
  </div>
  <div class="gpu-card gpu-card--primary tr" v-click="2">
    <ph-chat-circle-text class="tr__icon" />
    <div class="gpu-caption gpu-caption--accent">Agent session</div>
    <p>How the agent got there</p>
  </div>
  <div class="gpu-card gpu-card--primary tr" v-click="3">
    <ph-list-checks class="tr__icon" />
    <div class="gpu-caption gpu-caption--accent">Review findings</div>
    <p>What the review agents flagged</p>
  </div>
  <div class="gpu-card gpu-card--accent tr" v-click="4">
    <ph-eye class="tr__icon" />
    <div class="gpu-caption gpu-caption--accent">Pulumi preview check</div>
    <p>What the change does to the cloud</p>
  </div>
</div>

<aside class="info-card" v-click="5">
  <p>A trail is Entire's equivalent of a pull request. All four sit with the diff.</p>
</aside>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.tr { display: flex; flex-direction: column; gap: 0.6rem; }
.tr p { margin: 0 !important; font-size: 1.1rem; }
.tr__icon { font-size: 2.2rem; color: var(--p-primary); }
</style>

<div class="outcome">What you'll learn · 3</div>

<!--
- Learning outcome 3: review agent-written infrastructure on an Entire Trail, where the intent, the agent session, the review findings and the Pulumi preview check sit with the diff.
- In Entire, a trail is the equivalent of a pull request.
- Three of those four come from Entire, and Lizzie shows them in a minute. The fourth comes from Pulumi: the preview check. That is the one I want to spend the next two slides on.
-->

---

# From agent to production

<div class="zoom-content">
<div class="wi-mermaid">

```mermaid {scale: 1}
flowchart LR
  A["<b>1 · Coding agent</b><br/>pulumi preview<br/>ESC agent-readonly"] --> B["<b>2 · Entire</b><br/>records the session<br/>as a Trail"]
  B --> C["<b>3 · Pulumi plugin</b><br/>preview check<br/>+ review stack"]
  C -->|merge| D["<b>4 · Pulumi Deployments</b><br/>push-to-deploy pulumi up<br/>ESC pulumi-idp/auth"]
  D --> E["<b>5 · AWS ECS Fargate</b><br/>orders :8080<br/>inventory :8081"]
```

</div>
</div>

<style scoped>
.zoom-content { zoom: 1.4; }
</style>

<div class="outcome">What you'll learn · 3</div>

<!--
- The whole flow on one line.
- One: the coding agent writes the change and previews it with the read-only ESC environment.
- Two: Entire records the session and the change lands on a Trail.
- Three: the Pulumi plugin for Entire runs pulumi preview on the trail and reports it as a check. It can also stand up a review stack, an ephemeral copy of the stack for this trail.
- Four: on merge, push-to-deploy runs pulumi up with the shared pulumi-idp/auth environment. That is the only step with write access.
- Five: the services run on ECS Fargate.
- The agent never touches step four. The review in steps two and three decides whether step four happens.
-->

---

# What Pulumi adds to the trail

<div class="demo-row"><DemoBadge kind="live" /> the trail from Day 3, in Entire and in Pulumi Cloud</div>

<div class="zoom-content">

<div class="grid grid-cols-3 gap-6">
  <div class="gpu-card gpu-card--primary pc" v-click="1">
    <ph-eye class="pc__icon" />
    <div class="gpu-caption gpu-caption--accent">Preview check</div>
    <p>Every push to the trail runs <code>pulumi preview</code>. One check per stack and operation, linked to Pulumi Cloud.</p>
  </div>
  <div class="gpu-card gpu-card--primary pc" v-click="2">
    <ph-flask class="pc__icon" />
    <div class="gpu-caption gpu-caption--accent">Review stack</div>
    <p>An ephemeral stack per trail. Created when it opens, updated on each commit, destroyed on merge or close.</p>
  </div>
  <div class="gpu-card gpu-card--accent pc" v-click="3">
    <ph-rocket-launch class="pc__icon" />
    <div class="gpu-caption gpu-caption--accent">Push-to-deploy</div>
    <p>The merge runs <code>pulumi up</code> through Pulumi Deployments, recorded in Entire as a deployment.</p>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.pc { display: flex; flex-direction: column; gap: 0.6rem; }
.pc p { margin: 0 !important; font-size: 1.05rem; line-height: 1.4; }
.pc__icon { font-size: 2.2rem; color: var(--p-primary); }
</style>

<div class="outcome">What you'll learn · 3</div>

<!--
- Live: open the trail Claude Code opened on Day 3.
- Preview check. Turned on per stack under Stack, Settings, Deploy, "Run previews for trails". Every time the trail opens or gets a new commit, Pulumi runs preview and reports the result as a check, with a link to the deployment in Pulumi Cloud. Pulumi does not post trail comments; the result is the check.
- Review stack. "Use this stack as a template for trail stacks". Pulumi Deployments creates a stack for the trail with the change applied, updates it on every commit, and destroys it when the trail merges or closes. The reviewer can click the real thing. It shows in Entire as a preview deployment.
- Push-to-deploy. "Run updates for pushed commits". The merge to main runs pulumi up with the stack's pulumi-idp/auth environment.
- No webhooks to set up: Pulumi gets the events through the plugin.
- Source: pulumi.com/docs/integrations/version-control/entire, "Capabilities".
-->

---

<!-- LIZZIE: replace -->

# Entire Trails

<div class="ph">
  <div class="ph__box">
    <div class="gpu-caption gpu-caption--accent">Lizzie's deep dive: the trail as the unit of review</div>
    <ul>
      <li>Start a trail from intent: an issue, a request, or straight from the agent</li>
      <li>Changes, commits, checkpoints and agent sessions grouped together</li>
      <li>One trail can span several repositories</li>
      <li>Live: walk the Day 3 trail from intent to diff to session</li>
    </ul>
  </div>
  <p class="ph__cap !text-[var(--p-fg-muted)]">Placeholder for Lizzie Siegle (Entire)</p>
</div>

<div class="outcome">What you'll learn · 3</div>

<!--
- LIZZIE: this slide is yours. Replace the dashed frame; keep the LIZZIE marker comment until it is done.
- Cues from Entire's public docs only (docs.entire.com/guides/trails/overview):
  - Trails are Entire's replacement for the pull request for agentic coding. Eval scores sit at the top and are calculated on every push.
  - A trail can begin with a bug report or a feature request, or straight from the agent, before or after implementation starts.
  - A trail can span several repositories, so changes that belong together are grouped together.
  - Link branches as changes and keep their commits, checkpoints and agent sessions together. Review each change's diff, findings, sessions and timeline next to the intended outcome.
  - The agent can create or update a trail through the Entire CLI (entire trail create, entire agent-help).
- Pulumi side, for the handover: a trail with changes in several repositories gets one preview and one set of checks per change (pulumi.com/docs/integrations/version-control/entire, "Trail previews").
-->

---

<!-- LIZZIE: replace -->

# Reviewing agent-written code

<div class="ph">
  <div class="ph__box">
    <div class="gpu-caption gpu-caption--accent">Lizzie's deep dive: review agents and Gates</div>
    <div class="grid grid-cols-3 gap-5 my-2">
      <div class="gpu-card"><div class="gpu-caption gpu-caption--accent">Code review</div><p class="!mt-2 !mb-0 !text-[1.05rem]">Reviews every push and flags what to fix</p></div>
      <div class="gpu-card"><div class="gpu-caption gpu-caption--accent">Security review</div><p class="!mt-2 !mb-0 !text-[1.05rem]">Checks every change for a possible breach</p></div>
      <div class="gpu-card"><div class="gpu-caption gpu-caption--accent">Slop</div><p class="!mt-2 !mb-0 !text-[1.05rem]">Catches sloppy patterns and drift before merge</p></div>
    </div>
    <ul>
      <li>Gates: branch up to date, human review, findings, checks</li>
      <li>Live: findings on the Day 3 trail, the agent pushes a fix, the score turns green</li>
    </ul>
  </div>
  <p class="ph__cap !text-[var(--p-fg-muted)]">Placeholder for Lizzie Siegle (Entire)</p>
</div>

<div class="outcome">What you'll learn · 3</div>

<!--
- LIZZIE: this slide is yours. Replace the dashed frame; keep the LIZZIE marker comment until it is done.
- Cues from Entire's public docs only:
  - docs.entire.com/guides/trails/agents: Agents are configurable AI jobs that review the changes on a trail, in isolated cloud sandboxes or on your own machine. Each reports a score and flags Findings. Presets: Code review (reviews every push and flags what needs to be fixed), Security review (checks every change for anything that could lead to a security breach), Slop (catches sloppy patterns and drift before merge). Custom agents are possible, for example a Migration Risk agent.
  - docs.entire.com/guides/trails/overview: each eval shows the current run next to the last five runs; the agent keeps correcting and pushing until the scores stabilize.
  - docs.entire.com/guides/trails/gates: Gates are merge requirements. Up to Date, Human Review, Findings (severity threshold, default high), Checks. Every bypass is recorded on the trail.
- Handover back to Engin on the next slide: the Pulumi check is one of the things a gate can require.
-->

---

# The merge gate

<div class="zoom-content">

<div class="grid grid-cols-[1fr_1.1fr] gap-10 items-center">
  <div class="gate">
    <div class="gpu-caption gpu-caption--muted">Entire · Settings › Gates</div>
    <div class="gate__row"><span>Pulumi plugin gate</span><span class="gate__on">on</span></div>
    <div class="gate__row"><span>Required checks</span><span class="gate__val">none listed</span></div>
    <div class="gate__row gate__row--dim"><span>→ any failing Pulumi check blocks the merge</span></div>
  </div>
  <div class="flex flex-col gap-5">
    <div class="gpu-card gpu-card--primary" v-click="1">
      <div class="gpu-caption gpu-caption--accent">Default: everything counts</div>
      <p class="!mt-3 !mb-0">With no required checks listed, any failing Pulumi check blocks the trail.</p>
    </div>
    <div class="gpu-card gpu-card--primary" v-click="2">
      <div class="gpu-caption gpu-caption--accent">Or pick</div>
      <p class="!mt-3 !mb-0">List only the stacks and operations that must pass, for example the <code>dev</code> preview.</p>
    </div>
  </div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.3; }
.gate { border: 1.5px solid var(--p-border); border-radius: 14px; padding: 1.1rem 1.3rem; background: var(--p-bg-elevated); }
.gate__row { display: flex; justify-content: space-between; align-items: baseline; font-size: 1.2rem; font-weight: 600; margin-top: 0.9rem; padding-bottom: 0.5rem; border-bottom: 1px dashed var(--p-border); }
.gate__row--dim { font-size: 1rem; font-weight: 400; color: var(--p-fg-muted); border-bottom: none; padding-bottom: 0; }
.gate__on { font-family: var(--slidev-font-mono); color: var(--p-primary); }
.gate__val { font-family: var(--slidev-font-mono); color: var(--p-fg-muted); }
</style>

<div class="outcome">What you'll learn · 3</div>

<!--
- Back to Engin. The review findings tell you what the review agents think. The gate decides whether anyone can merge.
- Pulumi reports each preview, update and destroy as a check on the commit. Each stack and operation gets its own check.
- Merge gates are set per repository in Entire under Settings, Gates. When the Pulumi plugin's gate lists no required checks, any failing Pulumi check blocks the merge. To block only on some stacks or operations, list them under Required checks, or turn the gate off.
- For the workshop we leave the list empty: if any preview fails, nobody merges. Hold on to that for tomorrow.
- Source: pulumi.com/docs/integrations/version-control/entire, "Checks".
-->

---
routeAlias: stage-day5
divider: true
---

<div class="sec">
  <img class="sec__lines sec__lines--tr" src="/lines/bg-top-right-1.svg" alt="" />
  <img class="sec__lines sec__lines--bl" src="/lines/bg-bottom-left-1.svg" alt="" />
  <div class="sec__inner">
    <p class="sec__kicker">Day 5</p>
    <h1 class="!text-[6rem] !leading-tight !font-semibold !tracking-tight !m-0 text-[var(--p-primary)] !max-w-[95%]">The safe mistake</h1>
    <p class="sec__sub">Room to get it wrong without taking down prod</p>
  </div>
  <StageMap size="lg" />
</div>

<!--
- Day 5, about ten minutes including the checklist.
- Every new hire breaks something in their first month. The question is whether it breaks in review or in production.
-->

---

# A rename that reads as tidy-up

<div class="demo-row"><DemoBadge kind="live" /> the agent opens a trail with this diff</div>

<div class="zoom-content">

<div class="big-code">

```diff
 const ledger = new aws.dynamodb.Table("acme-orders-ledger", {
     billingMode: "PAY_PER_REQUEST",
-    hashKey: "orderId",
+    hashKey: "ledgerId",
     attributes: [
-        { name: "orderId", type: "S" },
+        { name: "ledgerId", type: "S" },
     ],
 });
```

</div>

<p class="verdict" v-click="1">Code review: a clearer name. Approved?</p>

</div>

<style scoped>
.zoom-content { zoom: 1.4; }
.verdict { font-size: 1.3rem !important; font-weight: 600; margin: 1.2rem 0 0 !important; color: var(--p-fg-muted) !important; }
</style>

<div class="outcome">What you'll learn · 4</div>

<!--
- Live demo. The agent is asked to tidy up naming in the ledger. It renames the hash key of acme-orders-ledger from orderId to ledgerId. One key, renamed where it is declared and where it is used.
- Read it like a reviewer. It is a rename. It compiles, the types check, it is arguably clearer. A human approves this in ten seconds, and a review agent that only reads code can too.
- What the diff does not say: in DynamoDB the hash key cannot change in place. Changing it means a new table.
- The exact diff is in TUTORIAL.md, Day 5.
-->

---

# The preview tells the truth

<div class="grid grid-cols-[1.25fr_1fr] gap-8 items-start">

<pre class="term"><div class="term__bar">Pulumi check on the trail · pulumi preview (dev)</div>Previewing update (dev)

     Type                    Name                 Plan
     pulumi:pulumi:Stack     acme-commerce-dev
 <span class="bad">+-</span>  └─ aws:dynamodb:Table  acme-orders-ledger   <span class="bad">replace</span>
                             [diff: ~hashKey, attributes]

Resources:
    <span class="hl">+-1 to replace</span>
    … unchanged

<span class="dim">replace = create a new, empty table,
          then delete the old one with its data</span></pre>

<div class="flex flex-col gap-5">
  <div class="gpu-card gpu-card--primary" v-click="1">
    <div class="gpu-caption gpu-caption--accent">✕ Check failed</div>
    <p class="!mt-3 !mb-0">A guard turns the house rule into a failing preview: no stateful replace without a human.</p>
  </div>
  <div class="gpu-card gpu-card--primary" v-click="2">
    <div class="gpu-caption gpu-caption--accent">✕ Merge blocked</div>
    <p class="!mt-3 !mb-0">The gate lists no required checks, so the failing Pulumi check blocks the trail.</p>
  </div>
  <div class="gpu-card gpu-card--muted" v-click="3">
    <div class="gpu-caption">✓ Prod untouched</div>
    <p class="!mt-3 !mb-0">Nothing merged, nothing deployed. The agent reverts and learns the rule.</p>
  </div>
</div>

</div>

<div class="outcome">What you'll learn · 4</div>

<!--
- The Pulumi check on the trail ran pulumi preview. The plan says replace: a new table is created and the old one, with every ledger entry in it, is deleted. The diff never said that. The plan does.
- On its own a preview with a replace still succeeds. For the workshop we add a small guard so the house rule from Day 2 fails the preview; TUTORIAL.md, Day 5, shows the guard and explains the choice (for example protect: true on the table, which makes Pulumi refuse to plan a replace).
- The check fails. The gate from yesterday lists no required checks, so any failing Pulumi check blocks the merge. Nobody can press merge, and push-to-deploy never runs.
- Learning outcome 4: a one-line change can pass code review and still delete your database. The preview gate stops it before merge.
- Then revert the change. Lizzie: if time allows, record the lesson in Continuous Memory so the next session knows.
- State is shown by glyph and word, never colour alone.
-->

---
routeAlias: stage-wrap
---

# Your onboarding checklist

<div class="zoom-content">

<div class="check">
  <div class="check__row" v-click="1"><span class="check__n">1</span><div><strong>Scoped read-only credentials</strong><span>Pulumi ESC: the agent can preview, never apply</span></div></div>
  <div class="check__row" v-click="2"><span class="check__n">2</span><div><strong>Written house rules plus memory</strong><span><code>AGENTS.md</code> and Continuous Memory</span></div></div>
  <div class="check__row" v-click="3"><span class="check__n">3</span><div><strong>A small first task</strong><span>Real, contained, easy to review</span></div></div>
  <div class="check__row" v-click="4"><span class="check__n">4</span><div><strong>Every change reviewed on a trail with a preview check</strong><span>Entire Trail plus the Pulumi preview</span></div></div>
  <div class="check__row" v-click="5"><span class="check__n">5</span><div><strong>Merge gates with required checks</strong><span>So mistakes are safe</span></div></div>
</div>

</div>

<style scoped>
.zoom-content { zoom: 1.35; }
.check { display: flex; flex-direction: column; gap: 0.75rem; }
.check__row { display: flex; align-items: center; gap: 1rem; }
.check__row div { display: flex; flex-direction: column; gap: 0.1rem; }
.check__row strong { font-size: 1.3rem; }
.check__row span:not(.check__n) { font-size: 1rem; color: var(--p-fg-muted); }
.check__n { flex-shrink: 0; width: 2.3rem; height: 2.3rem; border-radius: 999px; display: flex; align-items: center; justify-content: center; background: var(--p-primary); color: #fff; font-weight: 700; font-size: 1.1rem; }
</style>

<div class="outcome">What you'll learn · 5</div>

<!--
- Learning outcome 5: a five-step onboarding checklist for bringing coding agents onto your own infrastructure repos.
- One: scoped read-only credentials. An ESC environment that can preview production and cannot apply.
- Two: written house rules plus memory. AGENTS.md for what you know up front, Continuous Memory for what the team learns.
- Three: a small first task. Something real that a reviewer can read in a few minutes.
- Four: every change reviewed on a trail with a preview check. The plan sits next to the diff.
- Five: merge gates with required checks, so the mistake on Friday is a failed check, not an outage.
- You can run all five this week. The workshop folder has the program, the read-only environment and the tutorial.
-->

---

<div class="absolute inset-0 flex flex-col justify-center items-center px-16">
  <div class="thanks__kicker">Thank you</div>
  <h1 class="!text-[4.5rem] !leading-[1.02] !font-semibold !tracking-tight !mt-3 !mb-12 text-center">Questions?</h1>
  <div class="thanks">
    <div class="thanks__person">
      <img class="thanks__avatar" src="/img/engin-diri.jpg" alt="Engin Diri" />
      <div class="thanks__name">Engin Diri</div>
      <div class="thanks__org">Principal Solutions Architect, Pulumi</div>
      <div class="thanks__handles">
        <span><carbon-logo-x />@_ediri</span>
        <span><carbon-logo-github />dirien</span>
      </div>
    </div>
    <div class="thanks__person">
      <div class="thanks__avatar thanks__avatar--initials">LS</div>
      <div class="thanks__name">Lizzie Siegle</div>
      <div class="thanks__org">Staff Developer Advocate, Entire</div>
      <div class="thanks__handles">
        <span>entire.com</span>
      </div>
    </div>
    <div class="thanks__person">
      <div class="thanks__qr"><QRCode data="https://github.com/pulumi/workshops/tree/main/onboarding-your-first-non-human-platform-engineer" dark="#000000" /></div>
      <div class="thanks__name">Workshop repo</div>
      <div class="thanks__org">program · tutorial · slides</div>
      <div class="thanks__qr-label"><carbon-logo-github />pulumi/workshops</div>
    </div>
  </div>
</div>

<style scoped>
.thanks__kicker { font-family: var(--slidev-font-mono); font-size: 1.15rem; font-weight: 700; letter-spacing: 0.6em; text-transform: uppercase; color: var(--p-fg-muted); }
.thanks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.5rem; justify-items: center; align-items: start; }
.thanks__person { display: flex; flex-direction: column; align-items: center; text-align: center; }
.thanks__avatar { width: 9rem; height: 9rem; border-radius: 9999px; object-fit: cover; border: 3px solid color-mix(in srgb, var(--p-primary) 45%, transparent); }
.thanks__avatar--initials { display: flex; align-items: center; justify-content: center; font-size: 3.2rem; font-weight: 700; color: var(--p-primary); background: var(--p-bg-elevated); }
.thanks__name { margin-top: 0.9rem; font-size: 1.45rem; font-weight: 700; color: var(--p-fg); }
.thanks__org { font-size: 1.1rem; color: var(--p-fg-muted); }
.thanks__handles { display: flex; flex-direction: column; align-items: center; gap: 0.15rem; margin-top: 0.5rem; font-size: 1rem; color: var(--p-fg-muted); }
.thanks__handles span { display: inline-flex; align-items: center; gap: 0.35rem; }
.thanks__qr { width: 9rem; height: 9rem; padding: 0.45rem; background: #ffffff; border-radius: 10px; box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18); }
.thanks__qr-label { display: inline-flex; align-items: center; gap: 0.35rem; margin-top: 0.55rem; font-family: var(--slidev-font-mono); font-size: 0.85rem; color: var(--p-fg-muted); }
</style>

<!--
- Thank you. Questions: Engin reads the queue from the Q&A tab, Lizzie takes the Entire ones.
- The QR code goes to the workshop folder: the Pulumi program for acme-commerce, the read-only ESC environment, the tutorial for the whole week, and these slides.
- Pulumi docs for the integration: https://www.pulumi.com/docs/integrations/version-control/entire/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops
- LIZZIE: replace the initials with your photo and add your handles.
-->
