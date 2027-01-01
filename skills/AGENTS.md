# AGENTS.md

## Purpose

Shared Superpowers Architecture skills, prompts, references, and helper scripts.

## Ownership

- Owns every `skills/<skill>/SKILL.md`.
- Owns skill-local prompts, references, and scripts.
- Root AGENTS.md owns adaptation policy, banned flows, and product positioning.

## Local Contracts

- Keep canonical `skills/<skill>/SKILL.md` files bundled in the complete Codex plugin; standalone skills.sh installation and Claude adapters are unsupported.
- Shared skill workflow policy must stay runtime-neutral; host-specific tool and install details belong in runtime adapters or `skills/using-superpowers/references/`.
- Shared skills use bare canonical skill identities. Plugin namespaces, host tool names, context flags, session flags, and concrete model identifiers belong only in runtime references.
- `skills/using-superpowers/references/dispatch-contract.md` owns the host-neutral subagent request. Isolation means no parent conversation turns and must be verified by the runtime adapter; preserve explicit model choices across every role and retry or withhold dispatch. Otherwise inherit the permitted default. Resolve policy and rubric against the verified plugin, work inputs against the physical project checkout. The Codex adapter loads codex-handoff.md only for applicable handoffs.
- `skills/using-superpowers/references/phase-handoff.md` owns the host-neutral fresh-session preflight. V2 keeps a fifteen-field record with `artifactRevision` and binds it inside an explicit policy, goal, constraint-source, receipt, and Brainstorming envelope. Shared prepare/receive operations revalidate mechanical dependencies; runtime adapters must separately prove plugin inventory, exact task targeting, and genuine fresh-session identity. V1 remains strict for genuinely Approved inputs only.
- `skills/using-superpowers/scripts/` owns the shared Node.js operation module, including artifact canonicalization, lifecycle state, and transactional existing-project workflow migration. Runtime adapters and consuming phase skills must call that module rather than reimplement its behavior.
- `wayfinder` is the sole downstream project-inception and project-wide reorientation skill. It owns documentation-only discovery, the resumable Wayfinding Map, policy-aware Foundation review, Blueprint-traceable roadmap outcomes, and the first Foundation-to-Brainstorming handoff.
- `skills/wayfinder/references/agentic-foundation-contract.md` is the only detailed downstream document-shape contract. Keep the Root Router, compact dashboard, truth owners, Decision Ledger, Project Blueprint, roadmap, verification, lifecycle metadata, manifest grammar, identity grammar, readiness, Phase Mode, and optional-document rules local there.
- Agentic Foundation lifecycle and candidate correctness remain in the one shared Node operation core and `agentic-foundation-lifecycle.md`. Skills call host-neutral Foundation operations, including explicit readiness and policy-aware preview/apply/validation; runtime references only map concrete host capabilities. Explicit-policy application uses v2 receipts with distinct lifecycle snapshots and application time; v1 evidence retains its historical checks.
- Current truth has one owning Foundation document. Each durable decision also appends one immutable ledger entry; only the Current Decision Index records current or superseded state, and prior ledger entries remain byte-for-byte unchanged. Navigation documents point to owners and identities instead of copying detail.
- Blueprint requirements and roadmap outcomes use stable identities. Store a stable roadmap prompt and supply the Foundation revision separately. Brainstorming Design Specs trace bounded outcomes back to the Blueprint, and durable or operating-contract changes enter one prospective Foundation candidate for the combined Design Change Set review.
- Foundation candidates under `docs/superpowers/foundation-candidates/` are ignored, non-authoritative complete-file previews. Exact application is bound to the reviewed prospective revision and the lifecycle contract's quiescent-application precondition.
- Portable SDD workspace, task-brief, review-package, and progress behavior lives in the shared Node operation core. New task briefs and review packages consume one exact v2 binding for Approval Policy, plan, spec, and optional Foundation/receipt dependencies; shared operations validate those inputs before rendering them, while legacy positional calls remain available. Bash and Windows files under `subagent-driven-development/scripts/` are process-only launchers; progress writes use a sibling temporary file, atomic rename, and serialized replacement.
- `bindings.mjs` owns SDD/handoff physical-file containment, unfenced field
  extraction and snapshot-based implementation traceability. Both consumers
  compare the spec's Foundation manifest/base even when the plan declares none;
  lifecycle and receipt validation retain their existing owners.
- Progress read/complete require the same validated v2 binding. Ledgers are
  keyed by physical plan path plus canonical revision and verify their embedded
  identity. Completion revalidates the binding under its per-ledger lock; legacy
  checkout-wide progress is preserved for manual recovery, never executed or
  automatically migrated. Record full Git commit identities.
- Task extraction scans the whole plan, rejects duplicate/unsupported integer
  IDs and unclosed fences, and ends at the next task or same/higher-level heading.
  Review/completion ranges require distinct commits with base an ancestor of
  head. Keep validation and state semantics in sdd.mjs, CLI flags in spa.mjs.
- SDD output writes protect every bound input, standalone SDD binding (including
  on legacy calls) and existing lifecycle artifact,
  reject file/ancestor aliases and hardlinks, and replace only checked generated
  files through exclusive sibling temporaries. Workspace initialization preserves
  compatible metadata and rejects unsafe state; ordinary regeneration remains.
- The marked `STARTUP-CONTRACT` block in `using-superpowers/SKILL.md` is the only startup-policy source. The shared Node renderer extracts it into host envelopes no larger than 4,000 characters including escaping and final newline. Overflow returns visible degraded JSON. Hook launchers own process invocation and exact visible Node-degraded JSON only.
- Workspace preparation detection is a read-only shared Node operation. Applicable project instructions win; declarations outrank same-ecosystem lockfiles; ambiguity runs nothing; baseline verification is resolved independently and never inferred from the selected package manager.
- Node.js 20 or newer is required for correctness-critical artifact operations. Missing Node or a missing sibling operation module must fail closed with actionable installation guidance.
- `skills/using-superpowers/references/workflow-policy.md` owns Approval Policy precedence and progression. Version 2 defaults new and existing projects to Autonomous; Review-gated requires a new explicit opt-in, and Phase Mode remains independent.
- `skills/using-superpowers/references/product-evolution.md` owns maturity/consumer evidence, successor selection and retirement, test categories, complexity checkpoints, and sunset. Phase consumers link to it; semantic evidence and authority need review, not a headings parser.
- Existing-project migration consumes controller-reviewed complete document bytes through `workflow migrate`; the core binds ignored operation state, raw snapshots, artifacts, Foundation dependencies, immutable history, and checkout-wide recovery. Generic migration must reject managed Foundation paths.
- Specs and implementation plans use the shared Draft/Ready/Approved lifecycle. Ready carries no human-approval metadata; Approved preserves exact human provenance. Explicit Autonomous validation accepts Ready or Approved, explicit Review-gated and legacy omitted-policy validation require Approved. All states bind to the exact canonical SHA-256 payload revision.
- Ready/Approved specs/plans remain byte-for-byte immutable. Existing writer boundaries reject draft/reset, stale refresh, and changed migration targets; unchanged accepted refresh and graph inputs remain valid. Revisions use distinct Draft successors and exact current-owner bindings. Historical migration archives/readback and Foundation managed edits, receipts, and ledger guarantees remain supported.
- Foundation, spec, and plan document reviewers are advisory only. Dispatch them with isolated read-only context and the shared architecture-conformance rubric when available; otherwise use the owning phase skill's deterministic self-review. They report readiness or issues according to policy and never approve artifacts.
- Do not create or maintain `context.md`.
- `wayfinder` may create uppercase root `CONTEXT.md` only in a deliberate downstream project; this plugin repository must not create its own root `CONTEXT.md` or `docs/agentic/` Foundation.
- Do not create ADR files.
- Do not include Matt issue, PRD, or triage flows.
- Remove visual companion behavior from active brainstorming behavior.
- Preserve Matt's `codebase-design` vocabulary: module, interface, seam, adapter, depth, leverage, locality, test surface.
- `skills/codebase-design/ARCHITECTURE-CONFORMANCE.md` is the shared plan/implementation/TDD/review rubric. Every consumer receives exact policy-accepted spec/plan identities and their binding modules, interfaces, seams/adapters, data flow, depth/locality/leverage intent, and test surface; any violation blocks completion. Under Autonomous, in-scope accepted design corrections use new Draft successors and internal review to Ready; Review-gated requires real approval of the successor.

## Work Guidance

- Clean-rewrite high-policy skills only when changing workflow policy: `wayfinder`, `using-superpowers`, `brainstorming`, `writing-plans`, `finishing-a-development-branch`, and `improve-codebase-architecture`.
- During Wayfinder, ask one concise question at a time and immediately follow it with a concrete recommendation and short reason.
- Record the selected Phase Mode durably in the downstream Root Router. Recommend automated fresh sessions and preserve that choice across Foundation, spec, and plan phase transitions; same-session continuation requires an exact disk reread.
- `brainstorming` grilling questions must put the question first and immediately follow it with a concrete recommendation and short reason.
- Patch operational skills narrowly: `subagent-driven-development`, `executing-plans`, `using-git-worktrees`, review, debugging, and TDD skills.
- Keep inherited examples self-contained: remove upstream project names, dated session claims, unsupported metrics, and runtime-specific fixture names that are not part of this plugin.
- Keep helper scripts executable and aligned with their owning skill docs.
- Keep every `SKILL.md` frontmatter with `name` and a concise discriminating `description`; preserve all 16 identities.
- Optimize prompts for the user’s sole model without concrete model identifiers in shared policy. Preserve architecture phases, exact lifecycle, TDD, and reviews while removing repetitive coaching.
- Root skills expose entry/exit contracts and conditionally load owned references. Foundation, migration, and handoff details load only for relevant operations; explicit absence still requires validation.
- `requesting-code-review` owns task/final review coverage, including pending patch digests and risk-driven inspection of unchanged dependencies. Implementers preserve unrelated staged work. Reuse exact unchanged evidence per workflow-policy; changes and unresolved concerns trigger affected checks.
- Brainstorming owns references/spec-template.md and references/foundation-design.md; writing-plans owns references/plan-template.md; SDD owns references/controller-details.md.
- Wayfinder puts maturity/consumer evidence in PRODUCT, evolution and small
  durability facts in ARCHITECTURE (detailed durability in existing DATA), reset
  authority in root AGENTS, and test-category policy in VERIFICATION. Templates
  carry scope decisions/history links, not duplicate Foundation truth.
- Spec/plan templates and document reviewers consume product-evolution.md.
  Extracted tasks retain all four intents and evolution/budget/test/sunset
  context. Foundation-backed successor corrections use the actual current base,
  distinct candidate and receipt, and receipt-safe current selection; old
  accepted artifacts/receipts remain historical and unchanged.

- Execution, TDD, document/task/final/architecture review and finishing consume
  the one evolution policy and full shared rubric, including its five subtraction
  questions. Current-owner selection is checked at entry/resume/rebind; it is a
  semantic gate, not a new SDD/handoff field. Quiescent successor selection stops
  stale workers and regenerates inputs before divergent work resumes.
- Both executors checkpoint unplanned mechanisms and material time/budget growth
  through Simplify/Replace/Defer/Revise. Touched test retirement preserves active
  interface/safety coverage; adapter count alone never proves a justified seam.
  Closeout reports actual budgets, explicit deletions and remaining sunset cleanup.
- Architecture Conformance owns reuse decisions. Keep the owner, shared rule,
  justified variation and caller evidence in existing architecture bindings.
  Keep discovery scoped and use project owners for durable examples. Preserve
  valid first uses and intentional exceptions. No new schema or catalog.


## Verification

- Check every edited `SKILL.md` has `name` and `description` frontmatter.
- Search active skill instructions for removed behavior after workflow changes.
- Run relevant script checks when hook or helper scripts change.

## Child DOX Index

- No child AGENTS.md files.
