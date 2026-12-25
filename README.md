<div align="center">

```
    _                    _   _      _____         _
   /_\  __ _ ___ _ _  __| |_(_)__  |_   _|__  ___| |___
  / _ \/ _` / -_) ' \/ _|  _| / _|   | |/ _ \/ _ \ (_-<
 /_/ \_\__, \___|_||_\__|\__|_\__|   |_|\___/\___/_/__/
       |___/
```

**Portable Agent Skills, workflows, and automation for AI-assisted development**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Skills](https://img.shields.io/badge/Skills-42-brightgreen)](#skills)
[![Agents](https://img.shields.io/badge/Agents-2-blue)](#agents)
[![Agent Skills](https://img.shields.io/badge/Agent%20Skills-SKILL.md-blue)](#agent-skills-standard)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Compatible-blueviolet)](https://claude.com/claude-code)
[![Community Project](https://img.shields.io/badge/Community-Maintained-success)](https://github.com/acedergren/agentic-tools)

</div>

> **Independent Community Project** — No official affiliation with Anthropic, OpenAI, Oracle, or any other mentioned product team. Skills are community-created and use the portable `SKILL.md` Agent Skills format.

## What This Is

`agentic-tools` is a curated library of 42 Agent Skills plus Claude Code agents, hooks, and workflow templates. It is built around the late-May 2026 Agent Skills model: each skill is a focused `SKILL.md` package with trigger-oriented metadata, progressive disclosure, optional scripts or references, and validation gates that keep install surfaces in sync.

The library has two jobs:

- Provide a practical development pipeline from requirements to review.
- Package repeatable domain expertise, including a distinct OCI and Oracle skill pack, in a portable format that can be reused by skills-compatible agents.

The core development pipeline:

```
/prd → /prd --to-plan → /orchestrate → agents use /implement → /review-all → /health-check → PR
```

## Agent Skills Standard

As of late May 2026, Agent Skills are a lightweight open format built around a directory containing a required `SKILL.md` file plus optional `scripts/`, `references/`, and `assets/`. Agents use progressive disclosure: they first see only the `name` and `description`, load the full `SKILL.md` when the task matches, and load bundled resources only when needed.

This repo follows that model with a few local quality gates:

- Every registered skill package under `skills/` is installable and must contain `SKILL.md`.
- `name` must match the package folder name; nested OCI skills use IDs like `oci/zpr-security`.
- Descriptions are trigger-oriented and include quoted user phrases for reliable discovery.
- Skill bodies include load boundaries, anti-patterns, and an `## Arguments` section.
- Large or high-drift material belongs in focused `references/` files, not in the always-loaded body.
- `scripts/ci/validate-skill-library.mjs` checks skills, registries, READMEs, referenced scripts, and the OCI manifest together.

References: [Agent Skills overview](https://agentskills.io/home), [Agent Skills specification](https://agentskills.io/specification), [Agent Skills best practices](https://agentskills.io/skill-creation/best-practices), [Claude custom Skills guide](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills), and [OpenAI Academy: Skills](https://academy.openai.com/public/resources/skills).

## Packages

| Package                             | What it includes                                             |
| ----------------------------------- | ------------------------------------------------------------ |
| **[agentic-tools](.)** (this repo)  | Everything — all skills, agents, hooks, configs              |
| **[team-pipeline](team-pipeline/)** | Pipeline skills + agents only — for agent team orchestration |

```bash
# Install everything
npx agentic-tools init

# Install just the pipeline
npx @acedergren/team-pipeline init
```

## Quick Start

### Via npx (recommended)

```bash
# Install into current project
npx agentic-tools init

# Install into a specific project
npx agentic-tools init ./my-project

# See what's included
npx agentic-tools list
```

### Via git clone

```bash
git clone https://github.com/acedergren/agentic-tools.git
cd agentic-tools
./install.sh /path/to/your/project
```

This copies skills to `.claude/skills/`, agents to `.claude/agents/`, and hook examples to `.claude/hooks/`.

### Install Individual Skills

```bash
# Copy a single skill from a cloned repo
cp -r skills/implement /path/to/project/.claude/skills/

# Or symlink for development
ln -s $(pwd)/skills/implement /path/to/project/.claude/skills/
```

### Validate the Library

```bash
# Validate all skills, installer coverage, docs coverage, scripts, and OCI manifest
npm run skills:validate

# Run the full local skill CI: validation, install smoke, and secret scan
npm run skills:ci
```

### Try It

```bash
# In your project with Claude Code:
/implement add validation to the user signup endpoint
/tdd add rate limiting to POST /api/search
/bugfix "TypeError: Cannot read property 'userId' of undefined"
/migrate "@old/pkg/utils → @new/pkg/core"
/health-check
/review-all
/prod-readiness
/oci route this OCI architecture review to the right specialist skills
```

---

## Skills

### Development Pipeline

These skills chain together into a full implementation workflow.

| Skill                                         | What It Does                    | Key Feature                                                            |
| --------------------------------------------- | ------------------------------- | ---------------------------------------------------------------------- |
| **[/implement](skills/implement/)**           | End-to-end feature pipeline     | Pre-flight → TDD → scope guard → commit                                |
| **[/tdd](skills/tdd/)**                       | Test-driven development cycle   | Mock bootstrap phase catches wiring issues early                       |
| **[/write-tests](skills/write-tests/)**       | Add tests to existing code      | Module-type-aware mock strategy selection                              |
| **[/quality-commit](skills/quality-commit/)** | Quality gates + commit          | Lint, typecheck, test, then commit                                     |
| **[/bugfix](skills/bugfix/)**                 | Autonomous bug fix pipeline     | Evidence → hypothesis → minimal fix → verify → commit, no hand-holding |
| **[/migrate](skills/migrate/)**               | Codebase migration orchestrator | Dedup check → scripted bulk `sed` → typecheck → residual scan → commit |

### Review & Quality

| Skill                                         | What It Does                        | Key Feature                                                                         |
| --------------------------------------------- | ----------------------------------- | ----------------------------------------------------------------------------------- |
| **[/review-all](skills/review-all/)**         | Parallel multi-reviewer pipeline    | Security + API audit + scope check agents                                           |
| **[/health-check](skills/health-check/)**     | Full codebase diagnostic            | 7+ gates: types, tests, lint, security, dead code                                   |
| **[/api-audit](skills/api-audit/)**           | Route-to-type contract validation   | Finds auth gaps, missing schemas, type drift                                        |
| **[/doc-sync](skills/doc-sync/)**             | Documentation drift detection       | Compares docs against actual codebase state                                         |
| **[/prod-readiness](skills/prod-readiness/)** | 5-agent production readiness review | Security + test coverage + perf + observability + code quality → prioritized report |

### Planning & Orchestration

| Skill                                       | What It Does                       | Key Feature                                    |
| ------------------------------------------- | ---------------------------------- | ---------------------------------------------- |
| **[/prd](skills/prd/)**                     | PRD creation with validation gates | 10-gate validation checklist, `--to-plan` mode |
| **[/kitchen](skills/kitchen/)** | Use when starting any build, verification or cleanup job in an acedergren repo, or when the user says "kitchen", "which station", "what gate applies" or "how do we ship this". The factory standard: maps a job to its station, gate and kitchen skill. |
| **[/kitchen-bin-it](skills/kitchen-bin-it/)** | Use when a PR has failed verification twice, or when the user says "bin it", "two strikes" or "this keeps failing". Stops a third fix and restarts the dish from the brief. |
| **[/kitchen-clean-as-you-go](skills/kitchen-clean-as-you-go/)** | Use when opening a PR, before the pass, or when finishing a job, and when the user says "clean up", "leftovers" or "one PR per station". Keeps one PR per station and lists anything left behind. |
| **[/kitchen-mise-en-place](skills/kitchen-mise-en-place/)** | Use when a job is about to start, before its first edit, or when the user says "mise en place", "preflight" or "is main green". Confirms the brief, the verify skill, a green main and the job type, and stops at the start when one is missing. |
| **[/kitchen-pass](skills/kitchen-pass/)** | Use when verifying a PR, choosing its verifier, or deciding whether a PR may auto-merge, and when the user says "the pass", "verify this PR", "who verifies" or "can this auto-merge". The tasting before a PR leaves the kitchen. |
| **[/kitchen-recipes](skills/kitchen-recipes/)** | Use when a reviewer, verifier or Alexander corrects the same mistake a second time, or when the user says "again", "same mistake" or "make this a check". Turns repeated faults into tests, types or lints. |
| **[/kitchen-retro](skills/kitchen-retro/)** | Use when a PR is about to be sent to service (marked ready and armed for auto-merge), or when the user says "retro", "what did we drop" or "is everything delivered". The final gate: proves every requirement and promise in the thread was delivered, nothing dropped, ambition not lowered. |
| **[/kitchen-stars](skills/kitchen-stars/)** | Use when asked for first-pass PASS rate, escapes after merge or time from brief to PASS, or when the user says "kitchen stars", "how are we doing" or "kitchen metrics". Computes the measures the same way every time from GitHub data. |
| **[/kitchen-stations](skills/kitchen-stations/)** | Use when choosing who builds or who verifies a job, and when a builder model is out of quota, or when the user says "which model", "who builds this" or "out of quota". Maps job type to builder model and verifier family. |
| **[/theo-prompt-skills](skills/theo-prompt-skills/)** | Index of the skills made from Theo's thread of codebase prompts, in his order, with which to run first. Use when asked to run Theo's prompts or to pick one of these skills. |
| **[/agent-history-retention](skills/agent-history-retention/)** | Make every coding agent config on every machine keep session history for at least 6 months. Use when asked to preserve, retain, or stop cleanup of agent history for Claude Code, Codex, Antigravity, or similar agents. |
| **[/compute-wins](skills/compute-wins/)** | Audit agent history for places where work was bottlenecked by CPU, RAM, or compute availability, then open and rank PRs that use less compute. Theo says to do this one first. Use for compute, CPU, RAM, or parallelism bottleneck audits. |
| **[/tool-call-wins](skills/tool-call-wins/)** | Audit agent history for slow tool calls, measure time spent waiting, find what can be sped up by 10x, and open ranked PRs. Use for slow tools, agent waiting time, or tool latency audits. |
| **[/ten-x-win-hunt](skills/ten-x-win-hunt/)** | Hunt for hidden 10x runtime performance wins by starting a separate Opus thread that believes a friend found one, measuring before proposing, and keeping it hunting with a nudge when it stalls. Use for runtime performance hunts and 10x win hunts. |
| **[/history-to-evals](skills/history-to-evals/)** | Turn recurring agent failure cases from fleet history into an eval, confirm the eval reproduces the real failures, then iterate on system prompts, skills, and tools to raise the score. Use for building agent evals from history. |
| **[/slop-audit](skills/slop-audit/)** | Read-only slop audit with many subagents: build a catalog of LLM junk, read every source and test file, have a second agent try to prove each finding is needed, dedupe, and report without changing code. Use for slop audits and dead or redundant code surveys. |
| **[/cost-and-perf-wins](skills/cost-and-perf-wins/)** | Find what costs money or makes users wait, have a separate agent try to prove each idea wrong, ship one small PR per surviving win with before and after numbers, and stop after two empty rounds. Use for cost savings, database trips, caching, payload, and latency wins. |
| **[/stale-pr-issue-cleanup](skills/stale-pr-issue-cleanup/)** | Review every open PR and issue with parallel agents, propose which to close as fixed, duplicate, stale, out of scope, or too small, and close only after approval. Use for cleaning up useless or stale PRs and issues. |
| **[/test-suite-purge](skills/test-suite-purge/)** | Baseline test and CI time and flakes, find tests that caught real failures in the last 30 days, swarm-mark the rest keep, trim, or delete, and deliver one PR with before and after numbers. Use for purging slow, flaky, or useless unit tests. |
| **[/ci-speed-wins](skills/ci-speed-wins/)** | Make CI at least 2x faster, aiming for 4x, by parallelizing and evaluating faster CI platforms, then open PRs labeled CI Win with improvement, 30-day savings, and risk, ranked by win and risk. Use for CI speed and CI cost work. |
| **[/orchestrate](skills/orchestrate/)**     | Multi-agent team coordination      | Wave-based execution, heartbeat monitoring     |
| **[/phase-kickoff](skills/phase-kickoff/)** | Phase scaffolding                  | Branch + test shells + roadmap entry           |

### Content & Utilities

| Skill                                             | What It Does                | Key Feature                               |
| ------------------------------------------------- | --------------------------- | ----------------------------------------- |
| **[/shadcn-svelte](skills/shadcn-svelte/)** | shadcn-svelte architecture  | Tailwind v4.1 patterns, library selection |
| **[/refactor-module](skills/refactor-module/)**   | Terraform module extraction | Decision framework for when to extract    |
| **[/write-natural-swedish](skills/write-natural-swedish/)** | Natural Swedish writing | Contemporary Swedish + tech-company presets |

### OCI and Oracle Skill Pack

The OCI skills stay individually installable while [skills/oci](skills/oci/) provides the visible ownership boundary for Oracle-related work. All OCI and Oracle-related specialists live under `skills/oci/<skill-name>/` and use skill IDs like `oci/zpr-security`. The [manifest](skills/oci/manifest.json) is validated in CI against skill metadata, the CLI, and the Bash installer.

See the [OCI Skill Catalog and Use Cases](skills/oci/USE_CASES.md) for concrete example prompts, routing guidance, and multi-skill workflows.

| Skill | What It Does | Key Feature |
| ----- | ------------ | ----------- |
| **[/oci](skills/oci/)** | OCI and Oracle skill-pack router | Canonical manifest for separation of duties |
| **[/oci/best-practices](skills/oci/best-practices/)** | OCI architecture review router | Cross-domain triage into specialist skills |
| **[/oci/compute-management](skills/oci/compute-management/)** | OCI Compute operations | Shapes, capacity, instance principals, boot volumes, and access posture |
| **[/oci/networking-management](skills/oci/networking-management/)** | OCI Networking operations | VCN, DRG, FastConnect, VPN, NSG, security lists, and private connectivity |
| **[/oci/iam-identity-management](skills/oci/iam-identity-management/)** | OCI IAM and identity | IAM policies, identity domains, IDCS compatibility, dynamic groups, and 403s |
| **[/oci/infrastructure-as-code](skills/oci/infrastructure-as-code/)** | OCI Terraform hub | Native OCI backend, auth, import, drift, modules, and realm guardrails |
| **[/oci/oci-resource-manager](skills/oci/oci-resource-manager/)** | OCI Resource Manager operations | Stacks, jobs, state, source providers, private endpoints, and IAM boundaries |
| **[/oci/oci-security-control-plane](skills/oci/oci-security-control-plane/)** | OCI security control router | Routes Cloud Guard, Security Zones, ZPR, Bastion, IAM, Vault, Audit, and Terraform security work |
| **[/oci/zpr-security](skills/oci/zpr-security/)** | Zero Trust Packet Routing | ZPR policy, security attributes, protected resources, and rollout safety |
| **[/oci/managed-bastion-access](skills/oci/managed-bastion-access/)** | OCI Bastion access | Managed SSH, port forwarding, dynamic SOCKS5, allowlists, and plugin troubleshooting |
| **[/oci/database-management](skills/oci/database-management/)** | Oracle database router | DB Systems/PDB work and ADB handoff to oracle-dba |
| **[/oci/oracle-dba](skills/oci/oracle-dba/)** | Autonomous AI Database control plane | ECPU/auto-scaling billing, wallets, mTLS/ACL, backups, clones; SQL work goes to Oracle's `oracle/skills` `db` pack |
| **[/oci/secrets-management](skills/oci/secrets-management/)** | OCI Vault and secret operations | Rotation, replication, instance principals, and retrieval guardrails |
| **[/oci/fastify-better-auth-bridge](skills/oci/fastify-better-auth-bridge/)** | Fastify Better Auth bridge | Web Request forwarding, decorators, and org-context patching |
| **[/oci/oracle-idcs-better-auth-setup](skills/oci/oracle-idcs-better-auth-setup/)** | Oracle + IDCS auth setup | Routes setup work across shared Better Auth foundations |
| **[/oci/oracle-idcs-org-provisioning](skills/oci/oracle-idcs-org-provisioning/)** | IDCS org provisioning | Group gating, tenant-org resolution, MERGE INTO upserts |
| **[/oci/sqlite-to-oracle-planner](skills/oci/sqlite-to-oracle-planner/)** | SQLite to Oracle migration | Schema, driver, and touch-point planning for Oracle moves |

---

## Complete Skill Directory

The install surfaces expose every registered skill package under `skills/`, including nested OCI skill IDs. CI validates this table, `bin/cli.js`, `install.sh`, and each skill directory together.

| Skill | Trigger Summary |
| ----- | --------------- |
| **[/api-audit](skills/api-audit/)** | Use when auditing API routes for schema drift, missing auth, or validation gaps. Scans routes against shared TypeScript  |
| **[/oci/best-practices](skills/oci/best-practices/)** | "review OCI architecture", "avoid OCI anti-patterns", "plan an Oracle Cloud migration", "evaluate OCI Well-Architected risks", or "choose which OCI skill applies" |
| **[/bugfix](skills/bugfix/)** | Use when given a bug report, failing test, stack trace, or CI failure that needs diagnosis and repair. Autonomously diag |
| **[/oci/compute-management](skills/oci/compute-management/)** | "launch OCI compute", "choose an OCI shape", "debug compute capacity", "configure instance principals", or "optimize OCI instance cost" |
| **[/oci/database-management](skills/oci/database-management/)** | "create an OCI database", "choose DB System vs ADB", "manage PDB lifecycle", "route ADB work", or "plan Oracle database provisioning" |
| **[/doc-sync](skills/doc-sync/)** | Use when auditing or fixing drift between project documentation and the actual codebase. Detects stale architecture diag |
| **[/oci/fastify-better-auth-bridge](skills/oci/fastify-better-auth-bridge/)** | "bridge Better Auth into Fastify", "fix Fastify session resolution", "forward auth cookies", "patch IDCS org context", or "decorate Fastify request auth" |
| **[/oci/finops-cost-optimization](skills/oci/finops-cost-optimization/)** | "optimize OCI cost", "investigate an OCI bill", "estimate egress cost", "right-size OCI resources", or "plan Resource Scheduler savings" |
| **[/health-check](skills/health-check/)** | Use when running codebase quality gates (typecheck, lint, tests, security, dead code, circular deps, audits). Reports pa |
| **[/oci/iam-identity-management](skills/oci/iam-identity-management/)** | "write OCI IAM policy", "debug OCI 403", "configure dynamic groups", "use identity domains", or "fix IDCS federation" |
| **[/implement](skills/implement/)** | Use when implementing a feature, adding an endpoint, or making a non-trivial code change that requires pre-flight valida |
| **[/oci/infrastructure-as-code](skills/oci/infrastructure-as-code/)** | "Terraform state on OCI", "native OCI backend", "Terraform import OCI", "Terraform apply 403", "Terraform ZPR", or "Terraform Bastion" |
| **[/oci/landing-zones](skills/oci/landing-zones/)** | "design an OCI landing zone", "plan compartments", "enable Security Zones", "build hub-spoke OCI", or "meet CIS OCI Foundations" |
| **[/migrate](skills/migrate/)** | Use when bulk-migrating import paths, renaming workspace packages, or reorganizing modules across many files in a monore |
| **[/oci/monitoring-operations](skills/oci/monitoring-operations/)** | "create OCI alarms", "debug missing metrics", "write MQL", "configure Service Connector", or "monitor OCI resources" |
| **[/oci/networking-management](skills/oci/networking-management/)** | "design OCI networking", "debug VCN connectivity", "configure Service Gateway", "choose NSG vs security list", or "plan FastConnect or VPN" |
| **[/oci](skills/oci/)** | "find OCI skills", "route Oracle Cloud work", "install the OCI skill pack", "review OCI skill ownership", or "separate Oracle skills" |
| **[/oci/oci-events](skills/oci/oci-events/)** | "create OCI Events rule", "trigger Functions from events", "route events to Streaming", "debug Events delivery", or "filter CloudEvents" |
| **[/oci/oci-pptx](skills/oci/oci-pptx/)** | "create Oracle slides", "edit an Oracle deck", "build a CloudWorld presentation", "review Oracle-branded PPTX", or "apply Oracle brand to slides" |
| **[/oci/managed-bastion-access](skills/oci/managed-bastion-access/)** | "use OCI Bastion", "create Managed SSH", "debug a port forwarding session", "configure dynamic port forwarding", or "update client CIDR allowlist" |
| **[/oci/oci-resource-manager](skills/oci/oci-resource-manager/)** | "configure OCI Resource Manager", "debug Resource Manager job", "create ORM stack", "use Resource Manager private endpoint", or "fix Resource Manager dynamic group" |
| **[/oci/oci-security-control-plane](skills/oci/oci-security-control-plane/)** | "choose OCI security control", "route OCI security issue", "compare Cloud Guard vs Security Zones", "decide ZPR vs NSG", or "use Bastion vs public SSH" |
| **[/oci/zpr-security](skills/oci/zpr-security/)** | "configure ZPR", "debug Zero Trust Packet Routing", "write ZPL policy", "apply security attributes", or "protect OCI resources with ZPR" |
| **[/oci/oracle-dba](skills/oci/oracle-dba/)** | "provision Autonomous AI Database", "estimate ADB ECPU cost", "configure ADB auto scaling", "fix ADB wallet or mTLS connection", or "manage ADB backups and clones" |
| **[/oci/oracle-idcs-better-auth-setup](skills/oci/oracle-idcs-better-auth-setup/)** | "connect Better Auth to OCI IAM", "configure identity domain OIDC", "fix IDCS callback URL", "set trusted origins", or "bootstrap Oracle auth provider" |
| **[/oci/oracle-idcs-org-provisioning](skills/oci/oracle-idcs-org-provisioning/)** | "map IDCS groups to orgs", "provision org_members from identity domains", "fix Better Auth active org", or "bootstrap first admin" |
| **[/orchestrate](skills/orchestrate/)** | Use when executing a multi-task implementation plan with parallel agents. Coordinates task assignment, wave sequencing,  |
| **[/phase-kickoff](skills/phase-kickoff/)** | Use when starting a new development phase or sprint that needs branch creation, TDD test shell, and roadmap entry done t |
| **[/prd](skills/prd/)** | Use when creating, updating, validating, or phasing a PRD. Drives interactive discovery, technical architecture, phasing |
| **[/prod-readiness](skills/prod-readiness/)** | Use when assessing release readiness or running a pre-launch review. Spawns 5 specialist agents in parallel (security, t |
| **[/publish-skill](skills/publish-skill/)** | Use when creating a new skill and publishing it to a GitHub repo for installation via npx skills add. Covers scaffold, s |
| **[/quality-commit](skills/quality-commit/)** | Use when committing code changes. Runs lint, typecheck, Semgrep security scan, optional CodeRabbit review, and related t |
| **[/refactor-module](skills/refactor-module/)** | Use when deciding whether to extract Terraform code into a reusable module, determining module boundaries, or migrating  |
| **[/review-all](skills/review-all/)** | Use when preparing a PR or completing a phase of work and needing a full-spectrum code review. Runs security, API audit, |
| **[/oci/secrets-management](skills/oci/secrets-management/)** | "store OCI secrets", "rotate Vault secrets", "debug secret retrieval 403", "use instance principals for Vault", or "replicate secrets" |
| **[/semgrep-coderabbit](skills/semgrep-coderabbit/)** | Use when reviewing code changes before commit or PR merge. Covers tool sequencing, finding severity priorities, fix orde |
| **[/shadcn-svelte](skills/shadcn-svelte/)** | Use when working with shadcn-svelte components, TanStack Table in Svelte 5, or Tailwind v4.1. Covers non-obvious reactiv |
| **[/oci/sqlite-to-oracle-planner](skills/oci/sqlite-to-oracle-planner/)** | "migrate SQLite to Oracle", "replace better-sqlite3", "plan Oracle migration", "convert SQLite schema", or "find SQLite touch points" |
| **[/tdd](skills/tdd/)** | Use when implementing features, fixing bugs, or adding deliberate test coverage. Enforces test-first (red-green-refactor |
| **[/thread-retro](skills/thread-retro/)** | Find dropped requests after steering, follow interrupted work and open an editable follow-up draft in T3 Code. |
| **[/write-natural-swedish](skills/write-natural-swedish/)** | Use when improving Swedish writing, Swedish translations, or Swedish product copy with natural contemporary phrasing |
| **[/write-tests](skills/write-tests/)** | Use when adding or improving test coverage for existing source code without changing production behavior. Selects mock s |


## Agents

Custom agents for specialized tasks. Use with Claude Code's Task tool.

| Agent                                                       | Model  | Purpose                                                          |
| ----------------------------------------------------------- | ------ | ---------------------------------------------------------------- |
| **[mock-debugger](claude/agents/mock-debugger.md)**         | Sonnet | Diagnoses Vitest mock wiring failures — 6 anti-pattern checklist |
| **[security-reviewer](claude/agents/security-reviewer.md)** | Opus   | OWASP Top 10 review with file:line references                    |

### Using Agents

Agents are automatically available when placed in `.claude/agents/`. Claude Code uses them via the Task tool:

```
# In Claude Code, the /review-all skill automatically spawns the security-reviewer agent
# Or reference directly: "Use the mock-debugger agent to diagnose why my tests fail"
```

---

## Hooks

Pre-built automation that runs on Claude Code tool events. See [`claude/hooks/README.md`](claude/hooks/README.md) for full documentation.

### Examples (5 production-ready)

| Hook                  | Trigger               | What It Does                  |
| --------------------- | --------------------- | ----------------------------- |
| `commit-preflight.sh` | Pre-Bash (git commit) | Lint + typecheck staged files |
| `security-scan.sh`    | Pre-Bash (git push)   | Semgrep security scan         |
| `cost-tracker.sh`     | Post-Bash             | Track cloud resource costs    |
| `session-summary.sh`  | Session end           | Log session activity          |
| `file-backup.sh`      | Pre-Edit              | Backup files before editing   |

### Templates (4 starters)

Quick-start templates for building your own hooks: `bash-pre.sh`, `edit-pre.sh`, `session-start.sh`, `user-prompt-submit.sh`.

---

## Configuration

### User-Level Permissions (`claude/settings/`)

Global permissions covering 400+ commands across 30+ categories:

- **Languages**: Node.js, Python, Go, Rust, Java, Ruby, PHP, C/C++, Swift
- **Cloud**: AWS, GCP, Azure, OCI, Cloudflare
- **DevOps**: Docker, Kubernetes, Terraform, Ansible
- **Testing**: Vitest, Jest, Playwright, Cypress
- **Security**: Semgrep, Snyk, Trivy

```bash
# Install global permissions
cp claude/settings/user-level/config.json ~/.config/claude/config.json
```

### Git Workflows (`git-workflow/`)

- 3 workflow strategies (Trunk-Based, GitHub Flow, GitFlow)
- 8 commit templates (Conventional Commits)
- 6 PR templates
- Branch naming conventions

---

## The Pipeline

How the skills work together for a complete feature lifecycle:

```
┌─────────────────────────────────────────────────────────────┐
│                    PLANNING PHASE                           │
│                                                             │
│  /prd ──────────► PRD.md ──────────► /prd --to-plan        │
│  (interactive      (validated         (generates            │
│   discovery)       requirements)       task plan)           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   EXECUTION PHASE                           │
│                                                             │
│  /orchestrate ──► spawn agent team ──► each agent runs:     │
│  (coordinates      (haiku/sonnet       /implement           │
│   waves)            per task)           (full TDD pipeline)  │
│                                                             │
│  /implement phases:                                         │
│    0. Pre-flight (git clean? types compile? tests green?)   │
│    1. Understand & Plan                                     │
│    2. Bootstrap Mock (1 test to validate wiring)            │
│    3. Red — write failing tests                             │
│    4. Green — minimum implementation                        │
│    5. Scope Guard (revert out-of-scope changes)             │
│    6. Full Suite + Quality Gates                            │
│    7. Commit                                                │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    REVIEW PHASE                             │
│                                                             │
│  /review-all ──► parallel agents:                           │
│                  • security-reviewer (OWASP Top 10)         │
│                  • API route auditor (schema coverage)      │
│                  • scope auditor (drift detection)          │
│                                                             │
│  /health-check ► types ✓ tests ✓ lint ✓ security ✓         │
│                  dead code ✓ circular deps ✓ audit ✓        │
│                                                             │
│  Verdict: READY TO MERGE / NEEDS FIXES / NEEDS DISCUSSION  │
└─────────────────────────────────────────────────────────────┘
```

---

## Customization

These skills are designed to be adapted to your project. Common customizations:

### Project-Specific Paths

Update file paths in skills to match your project structure:

```markdown
# In skills/health-check/SKILL.md, update workspace paths:

cd apps/api && npx tsc --noEmit → cd src && npx tsc --noEmit
```

### Additional Review Agents

Add project-specific reviewers to `/review-all`:

```markdown
# In skills/review-all/SKILL.md, add to the agent table:

| **DB Reviewer** | `oracle-query-reviewer` (custom) | Changed SQL files | Bind params, atomic ops |
```

### Custom Quality Gates

Extend `/health-check` with project-specific checks:

```markdown
# Add to skills/health-check/SKILL.md:

### 8. OpenAPI Lint

npx spectral lint openapi.json --ruleset .spectral.yaml
```

---

## Repository Structure

```
agentic-tools/
├── README.md
├── package.json                      # npm package + skill CI scripts
├── install.sh                        # Shell installer
├── LICENSE
│
├── bin/
│   └── cli.js                        # npx agentic-tools init/list/help
│
├── scripts/ci/                       # Skill library validation gates
│   ├── validate-skill-library.mjs
│   ├── install-smoke.mjs
│   ├── secret-scan.mjs
│   └── run-all.mjs
│
├── skills/                           # 42 Agent Skills, registered from top-level and OCI nested packages
│   ├── README.md                     # Skill catalog and standards
│   ├── oci/                          # OCI/Oracle ownership boundary
│   │   ├── SKILL.md                  # OCI skill-pack router
│   │   ├── README.md
│   │   ├── manifest.json             # Canonical OCI skill inventory
│   │   ├── best-practices/           # OCI architecture router
│   │   ├── infrastructure-as-code/    # OCI Terraform, state, import, and security automation
│   │   ├── oracle-dba/               # Autonomous AI Database operations
│   │   ├── oci-resource-manager/     # OCI Resource Manager operations
│   │   ├── oci-security-control-plane/
│   │   ├── managed-bastion-access/
│   │   ├── zpr-security/
│   │   └── ...                       # Remaining OCI and Oracle-related packages
│   ├── implement/                    # Full TDD feature pipeline
│   ├── review-all/                   # Parallel review pipeline
│   ├── health-check/                 # Codebase diagnostics
│   └── ...                           # Remaining skill packages
│
├── claude/
│   ├── agents/                       # Custom agent definitions
│   │   ├── mock-debugger.md
│   │   └── security-reviewer.md
│   ├── hooks/                        # Hook scripts + templates
│   │   ├── README.md
│   │   ├── examples/                 # 5 production-ready hooks
│   │   └── hook-templates/           # 4 starter templates
│   └── settings/                     # Permission configs
│       ├── user-level/config.json    # 400+ command permissions
│       └── templates/                # Platform-specific configs
│
└── git-workflow/                     # Git strategy guides
    ├── workflows/                    # 3 workflow strategies
    ├── commit-templates/             # 8 conventional commit templates
    ├── pr-templates/                 # 6 PR templates
    └── branch-naming/                # Naming conventions
```

---

## Contributing

Found a missing pattern or have a battle-tested skill? PRs welcome.

1. Put general skills at `skills/<skill-name>/SKILL.md`; put all OCI or Oracle-related skills under `skills/oci/<skill-name>/SKILL.md`. Keep the package folder name and frontmatter `name` identical.
2. Write a trigger-oriented `description` with concrete quoted user phrases.
3. Include `## When to Use`, `## Do NOT load this skill when`, anti-patterns, and `## Arguments`.
4. Keep the always-loaded body lean; move detailed docs, volatile facts, examples, and API notes into `references/`.
5. Add scripts only when they provide deterministic value, and make sure every referenced script exists.
6. Update `bin/cli.js`, `install.sh`, `README.md`, and `skills/README.md`; every Oracle-related skill also belongs in `skills/oci/manifest.json`.
7. Run `npm run skills:ci` before opening a PR.

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

---

## License

MIT License — see [LICENSE](LICENSE) for details.

**Legal Disclaimer**: This is an independent community project with no official affiliation, partnership, or endorsement from Anthropic or any other mentioned products or services. References indicate compatibility, not affiliation.

---

**Last Reviewed**: May 27, 2026

**Compatibility**: Agent Skills `SKILL.md` format; local installers target Claude Code `.claude/skills/` by default.
