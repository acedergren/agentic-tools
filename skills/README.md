# Agent Skills

Agent-agnostic skills compatible with Claude Code. Follow standard format (YAML frontmatter + markdown body).

## Development Pipeline Skills

These skills chain into a complete implementation workflow:

| Skill              | Description                   | Key Differentiator                                      |
| ------------------ | ----------------------------- | ------------------------------------------------------- |
| **implement**      | End-to-end feature pipeline   | Pre-flight → TDD → scope guard → commit in one flow     |
| **tdd**            | Test-driven development cycle | Mock bootstrap phase validates wiring before full suite |
| **write-tests**    | Add tests to existing code    | Module-type-aware mock strategy selection               |
| **quality-commit** | Quality gates + atomic commit | Lint, typecheck, test gates before every commit         |
| **bugfix**         | Autonomous bug fix pipeline   | Evidence → hypothesis → minimal fix → verify → commit |
| **migrate**        | Codebase migration orchestration | Scripted bulk changes with dedupe and residual scans |

## Review & Quality Skills

| Skill            | Description                       | Key Differentiator                                  |
| ---------------- | --------------------------------- | --------------------------------------------------- |
| **review-all**   | Parallel multi-reviewer pipeline  | Spawns security + API + scope agents simultaneously |
| **health-check** | Full codebase diagnostic          | 7+ gates with pass/fail/skip/warn status table      |
| **api-audit**    | Route-to-type contract validation | Detects auth gaps, missing schemas, type drift      |
| **doc-sync**     | Documentation drift detection     | Compares docs against actual codebase state         |

## Planning & Orchestration Skills

| Skill             | Description                   | Key Differentiator                                  |
| ----------------- | ----------------------------- | --------------------------------------------------- |
| **prd**           | PRD creation + validation     | 10-gate checklist, `--to-plan` generates task plans |
| **orchestrate**   | Multi-agent team coordination | Wave-based execution with heartbeat monitoring      |
| **phase-kickoff** | Phase scaffolding             | Creates branch, test shells, roadmap entry          |
| **thread-retro** | Recover dropped requests after steering | Checks original criteria and prepares an unsent T3 draft |
| **prod-readiness** | 5-agent release readiness review | Security + tests + perf + observability synthesis |

## Content & Framework Skills

| Skill                   | Description                   | Version |
| ----------------------- | ----------------------------- | ------- |
| **shadcn-svelte** | shadcn-svelte + Tailwind v4.1 | v3.0.0  |
| **refactor-module**     | Terraform module extraction   | v3.0.0  |
| **write-natural-swedish** | Natural Swedish writing with contemporary and tech-company presets | v1.0.0 |

## OCI and Oracle Skills

The `oci` skill pack is the visible repository boundary for OCI and Oracle-related work. All OCI and Oracle-related specialists live under `skills/oci/<skill-name>/` with IDs such as `oci/zpr-security`. `skills/oci/manifest.json` records the canonical ownership set and CI checks it against metadata, CLI, installer, and docs.

For concrete example prompts, routing guidance, and multi-skill workflows, see [`oci/USE_CASES.md`](oci/USE_CASES.md).

| Skill | Description | Version |
| ----- | ----------- | ------- |
| **oci** | OCI and Oracle skill-pack router | v1.0.0 |
| **oci/best-practices** | OCI architecture review router | v2.0.0 |
| **oci/compute-management** | OCI Compute operations | v2.0.0 |
| **oci/networking-management** | OCI Networking operations | v2.0.0 |
| **oci/iam-identity-management** | OCI IAM and identity | v2.0.0 |
| **oci/infrastructure-as-code** | OCI Terraform hub | v2.0.0 |
| **oci/oci-resource-manager** | OCI Resource Manager operations | v2.0.0 |
| **oci/oci-security-control-plane** | OCI security control router | v2.0.0 |
| **oci/zpr-security** | Zero Trust Packet Routing | v2.0.0 |
| **oci/managed-bastion-access** | OCI Bastion access | v2.0.0 |
| **oci/database-management** | Oracle database router | v2.0.0 |
| **oci/oracle-dba** | Autonomous AI Database control-plane operations | v3.0.0 |
| **oci/secrets-management** | OCI Vault and secret operations | v2.0.0 |
| **oci/fastify-better-auth-bridge** | Fastify Better Auth bridge | v1.0.0 |
| **oci/oracle-idcs-better-auth-setup** | Oracle + IDCS auth setup | v1.0.0 |
| **oci/oracle-idcs-org-provisioning** | IDCS org provisioning | v1.0.0 |
| **oci/sqlite-to-oracle-planner** | SQLite to Oracle migration | v1.0.0 |

## Full Library Coverage

The install surfaces (`bin/cli.js`, `install.sh`, and `npx skills add`) are expected to expose every registered skill package in `skills/`, including nested OCI skill IDs.
CI validates that registry coverage stays in sync with the filesystem and docs.

## Complete Skill Directory

| Skill | Trigger Summary |
| ----- | --------------- |
| **api-audit** | Use when auditing API routes for schema drift, missing auth, or validation gaps. Scans routes against shared TypeScript  |
| **oci/best-practices** | "review OCI architecture", "avoid OCI anti-patterns", "plan an Oracle Cloud migration", "evaluate OCI Well-Architected risks", or "choose which OCI skill applies" |
| **bugfix** | Use when given a bug report, failing test, stack trace, or CI failure that needs diagnosis and repair. Autonomously diag |
| **oci/compute-management** | "launch OCI compute", "choose an OCI shape", "debug compute capacity", "configure instance principals", or "optimize OCI instance cost" |
| **oci/database-management** | "create an OCI database", "choose DB System vs ADB", "manage PDB lifecycle", "route ADB work", or "plan Oracle database provisioning" |
| **doc-sync** | Use when auditing or fixing drift between project documentation and the actual codebase. Detects stale architecture diag |
| **oci/fastify-better-auth-bridge** | "bridge Better Auth into Fastify", "fix Fastify session resolution", "forward auth cookies", "patch IDCS org context", or "decorate Fastify request auth" |
| **oci/finops-cost-optimization** | "optimize OCI cost", "investigate an OCI bill", "estimate egress cost", "right-size OCI resources", or "plan Resource Scheduler savings" |
| **health-check** | Use when running codebase quality gates (typecheck, lint, tests, security, dead code, circular deps, audits). Reports pa |
| **oci/iam-identity-management** | "write OCI IAM policy", "debug OCI 403", "configure dynamic groups", "use identity domains", or "fix IDCS federation" |
| **implement** | Use when implementing a feature, adding an endpoint, or making a non-trivial code change that requires pre-flight valida |
| **oci/infrastructure-as-code** | "Terraform state on OCI", "native OCI backend", "Terraform import OCI", "Terraform apply 403", "Terraform ZPR", or "Terraform Bastion" |
| **oci/landing-zones** | "design an OCI landing zone", "plan compartments", "enable Security Zones", "build hub-spoke OCI", or "meet CIS OCI Foundations" |
| **migrate** | Use when bulk-migrating import paths, renaming workspace packages, or reorganizing modules across many files in a monore |
| **oci/monitoring-operations** | "create OCI alarms", "debug missing metrics", "write MQL", "configure Service Connector", or "monitor OCI resources" |
| **oci/networking-management** | "design OCI networking", "debug VCN connectivity", "configure Service Gateway", "choose NSG vs security list", or "plan FastConnect or VPN" |
| **oci** | "find OCI skills", "route Oracle Cloud work", "install the OCI skill pack", "review OCI skill ownership", or "separate Oracle skills" |
| **oci/oci-events** | "create OCI Events rule", "trigger Functions from events", "route events to Streaming", "debug Events delivery", or "filter CloudEvents" |
| **oci/oci-pptx** | "create Oracle slides", "edit an Oracle deck", "build a CloudWorld presentation", "review Oracle-branded PPTX", or "apply Oracle brand to slides" |
| **oci/managed-bastion-access** | "use OCI Bastion", "create Managed SSH", "debug a port forwarding session", "configure dynamic port forwarding", or "update client CIDR allowlist" |
| **oci/oci-resource-manager** | "configure OCI Resource Manager", "debug Resource Manager job", "create ORM stack", "use Resource Manager private endpoint", or "fix Resource Manager dynamic group" |
| **oci/oci-security-control-plane** | "choose OCI security control", "route OCI security issue", "compare Cloud Guard vs Security Zones", "decide ZPR vs NSG", or "use Bastion vs public SSH" |
| **oci/zpr-security** | "configure ZPR", "debug Zero Trust Packet Routing", "write ZPL policy", "apply security attributes", or "protect OCI resources with ZPR" |
| **oci/oracle-dba** | "provision Autonomous AI Database", "estimate ADB ECPU cost", "configure ADB auto scaling", "fix ADB wallet or mTLS connection", or "manage ADB backups and clones" |
| **oci/oracle-idcs-better-auth-setup** | "connect Better Auth to OCI IAM", "configure identity domain OIDC", "fix IDCS callback URL", "set trusted origins", or "bootstrap Oracle auth provider" |
| **oci/oracle-idcs-org-provisioning** | "map IDCS groups to orgs", "provision org_members from identity domains", "fix Better Auth active org", or "bootstrap first admin" |
| **kitchen** | Use when starting any build, verification or cleanup job in an acedergren repo, or when the user says "kitchen", "which station", "what gate applies" or "how do we ship this". The factory standard: maps a job to its station, gate and kitchen skill. |
| **kitchen-bin-it** | Use when a PR has failed verification twice, or when the user says "bin it", "two strikes" or "this keeps failing". Stops a third fix and restarts the dish from the brief. |
| **kitchen-clean-as-you-go** | Use when opening a PR, before the pass, or when finishing a job, and when the user says "clean up", "leftovers" or "one PR per station". Keeps one PR per station and lists anything left behind. |
| **kitchen-mise-en-place** | Use when a job is about to start, before its first edit, or when the user says "mise en place", "preflight" or "is main green". Confirms the brief, the verify skill, a green main and the job type, and stops at the start when one is missing. |
| **kitchen-pass** | Use when verifying a PR, choosing its verifier, or deciding whether a PR may auto-merge, and when the user says "the pass", "verify this PR", "who verifies" or "can this auto-merge". The tasting before a PR leaves the kitchen. |
| **kitchen-recipes** | Use when a reviewer, verifier or Alexander corrects the same mistake a second time, or when the user says "again", "same mistake" or "make this a check". Turns repeated faults into tests, types or lints. |
| **kitchen-retro** | Use when a PR is about to be sent to service (marked ready and armed for auto-merge), or when the user says "retro", "what did we drop" or "is everything delivered". The final gate: proves every requirement and promise in the thread was delivered, nothing dropped, ambition not lowered. |
| **kitchen-stars** | Use when asked for first-pass PASS rate, escapes after merge or time from brief to PASS, or when the user says "kitchen stars", "how are we doing" or "kitchen metrics". Computes the measures the same way every time from GitHub data. |
| **kitchen-stations** | Use when choosing who builds or who verifies a job, and when a builder model is out of quota, or when the user says "which model", "who builds this" or "out of quota". Maps job type to builder model and verifier family. |
| **theo-prompt-skills** | Index of the skills made from Theo's thread of codebase prompts, in his order, with which to run first. Use when asked to run Theo's prompts or to pick one of these skills. |
| **agent-history-retention** | Make every coding agent config on every machine keep session history for at least 6 months. Use when asked to preserve, retain, or stop cleanup of agent history for Claude Code, Codex, Antigravity, or similar agents. |
| **compute-wins** | Audit agent history for places where work was bottlenecked by CPU, RAM, or compute availability, then open and rank PRs that use less compute. Theo says to do this one first. Use for compute, CPU, RAM, or parallelism bottleneck audits. |
| **tool-call-wins** | Audit agent history for slow tool calls, measure time spent waiting, find what can be sped up by 10x, and open ranked PRs. Use for slow tools, agent waiting time, or tool latency audits. |
| **ten-x-win-hunt** | Hunt for hidden 10x runtime performance wins by starting a separate Opus thread that believes a friend found one, measuring before proposing, and keeping it hunting with a nudge when it stalls. Use for runtime performance hunts and 10x win hunts. |
| **history-to-evals** | Turn recurring agent failure cases from fleet history into an eval, confirm the eval reproduces the real failures, then iterate on system prompts, skills, and tools to raise the score. Use for building agent evals from history. |
| **slop-audit** | Read-only slop audit with many subagents: build a catalog of LLM junk, read every source and test file, have a second agent try to prove each finding is needed, dedupe, and report without changing code. Use for slop audits and dead or redundant code surveys. |
| **cost-and-perf-wins** | Find what costs money or makes users wait, have a separate agent try to prove each idea wrong, ship one small PR per surviving win with before and after numbers, and stop after two empty rounds. Use for cost savings, database trips, caching, payload, and latency wins. |
| **stale-pr-issue-cleanup** | Review every open PR and issue with parallel agents, propose which to close as fixed, duplicate, stale, out of scope, or too small, and close only after approval. Use for cleaning up useless or stale PRs and issues. |
| **test-suite-purge** | Baseline test and CI time and flakes, find tests that caught real failures in the last 30 days, swarm-mark the rest keep, trim, or delete, and deliver one PR with before and after numbers. Use for purging slow, flaky, or useless unit tests. |
| **ci-speed-wins** | Make CI at least 2x faster, aiming for 4x, by parallelizing and evaluating faster CI platforms, then open PRs labeled CI Win with improvement, 30-day savings, and risk, ranked by win and risk. Use for CI speed and CI cost work. |
| **orchestrate** | Use when executing a multi-task implementation plan with parallel agents. Coordinates task assignment, wave sequencing,  |
| **phase-kickoff** | Use when starting a new development phase or sprint that needs branch creation, TDD test shell, and roadmap entry done t |
| **prd** | Use when creating, updating, validating, or phasing a PRD. Drives interactive discovery, technical architecture, phasing |
| **prod-readiness** | Use when assessing release readiness or running a pre-launch review. Spawns 5 specialist agents in parallel (security, t |
| **publish-skill** | Use when creating a new skill and publishing it to a GitHub repo for installation via npx skills add. Covers scaffold, s |
| **quality-commit** | Use when committing code changes. Runs lint, typecheck, Semgrep security scan, optional CodeRabbit review, and related t |
| **refactor-module** | Use when deciding whether to extract Terraform code into a reusable module, determining module boundaries, or migrating  |
| **review-all** | Use when preparing a PR or completing a phase of work and needing a full-spectrum code review. Runs security, API audit, |
| **oci/secrets-management** | "store OCI secrets", "rotate Vault secrets", "debug secret retrieval 403", "use instance principals for Vault", or "replicate secrets" |
| **semgrep-coderabbit** | Use when reviewing code changes before commit or PR merge. Covers tool sequencing, finding severity priorities, fix orde |
| **shadcn-svelte** | Use when working with shadcn-svelte components, TanStack Table in Svelte 5, or Tailwind v4.1. Covers non-obvious reactiv |
| **oci/sqlite-to-oracle-planner** | "migrate SQLite to Oracle", "replace better-sqlite3", "plan Oracle migration", "convert SQLite schema", or "find SQLite touch points" |
| **tdd** | Use when implementing features, fixing bugs, or adding deliberate test coverage. Enforces test-first (red-green-refactor |
| **thread-retro** | Use when a long conversation may have lost tasks, constraints or decisions after steering. |
| **write-tests** | Use when adding or improving test coverage for existing source code without changing production behavior. Selects mock s |

## Skill Quality Standards

All skills follow these principles:

- Expert-only knowledge (not Claude's base knowledge)
- Decision frameworks with clear criteria
- Anti-patterns with WHY explanations
- Core content under 300 lines (progressive disclosure for details)

## Installation

```bash
# Install all skills
./install.sh /path/to/your/project

# Or copy individual skills
cp -r skills/implement /path/to/project/.claude/skills/
```

Skills placed in `.claude/skills/` are automatically available as `/skill-name` slash commands in Claude Code.

---

**Last Updated**: May 2026
