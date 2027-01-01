# Workflow

Superpowers Architecture is a Codex-only plugin optimized for GPT-6.3 Astra.
It separates **Approval Policy** from **Phase Mode**.

- Approval Policy controls whether exact internally reviewed Ready artifacts can
  progress. Version 2 defaults new and existing work to Autonomous.
  Review-gated requires a new explicit opt-in.
- Phase Mode controls whether progression uses a genuinely fresh user-owned
  same-checkout task or continues after a same-session disk reread.

This guide includes the unreleased 0.9.0 changes. See
[Runtime Support](runtime-support.md#080-verification-status) for the published
0.8.0 evidence and outstanding host checks.

## Entry and Existing Projects

Use `improve-codebase-architecture` for read-only architecture analysis and
`requesting-code-review` for implementation review. Answer explanations directly.
An established project can start a bounded feature with `brainstorming` even
without a Foundation. Validate the explicit absence of Foundation inputs.

Every fresh, resumed, or compacted controller reads the applicable instruction
chain and resolves policy before phase checks. Active legacy Superpowers
document gates are migrated at a safe writer boundary through the shared
`workflow migrate` operation. The transaction changes only reviewed instruction
and current artifact/Foundation bytes named in its exact ignored request.

Migration preserves goal, acceptance criteria, business and safety rules,
privacy/data/security constraints, external-action authority, Phase Mode, user
work, and immutable Decision Ledger entries. Changed Draft specs/plans and
managed Foundation results become Ready with no human approval metadata.
Ready/Approved specs/plans remain byte-for-byte unchanged; required changes use
distinct Draft successors, review and policy acceptance. Unchanged accepted
inputs remain valid. No migration-approval prompt is used.

## 0. Wayfinder

Use `wayfinder` for greenfield inception, requested Foundation setup or
project-wide reorientation. It is documentation-only.

Wayfinder establishes or resumes the Root Router, compact dashboard,
`WAYFINDING.md` lifecycle manifest, Project Blueprint, current-truth owners,
immutable Decision Ledger, traceable roadmap, Approval Policy, and Phase Mode.
It runs exact Foundation review. Autonomous repairs findings, marks the exact
revision Ready, and progresses. Review-gated presents one readable package and
records Approved only after a clear user response.

Keep the roadmap prompt stable with the outcome ID and absolute manifest path.
Supply the verified Foundation revision separately at handoff or same-session
entry. Embedding it in the roadmap would change the revision.

## 1. Brainstorming

Use `brainstorming` for one bounded roadmap outcome or generic design unit.
It validates the exact policy-accepted Foundation when present, reads the
selected Blueprint/roadmap bindings, and writes one local Draft Design Spec.

Every decision receives a stable `DDI-NNN` identity and classification.
Project-durable and operating-contract changes use stable sorted `FCA-NNN`
actions in one exact JSON declaration. The shared operation proves declaration
and candidate equality, previews complete files, and renders a readable Design
Change Set.

Reviewers are advisory. Under Autonomous, the controller resolves findings and
policy-aware apply records the spec/result Ready with a v2 Application Receipt.
Under Review-gated, one combined readable package receives clear human approval
before apply records real Approved provenance. An empty change set causes no
Foundation byte or lifecycle timestamp churn.

Design compares the simplest reversible alternative with evidenced durable
options and non-goals. Maturity, users/consumers, scoped durability/reset
authority, compatibility and recovery facts cite sources and limitations;
unknown never means disposable or permission. Real data/promises override stage
labels. Future-only mechanisms are deferred. New/prolonged compatibility needs
a real consumer, durable data, support window, expiration and reset-insufficiency
evidence; a stateless external promise requires explicit constraint resolution.

Specs include Current Consumers, Evolution Policy, Complexity Budget,
Compatibility Justification and Deletion Plan. Successors identify exact
predecessors and Retired Requirements, Deleted Compatibility Contracts,
Obsolete Tests and Fixtures, and Replacement Behavior. Omission is not retirement;
Foundation current truth keeps managed edits and immutable ledger/receipt history.

### Reuse across features

For an ordinary change, follow the nearest example to its implementation,
a caller and the relevant checks. Compare what must stay consistent with what
each feature owns. Record the [reuse decision](../skills/codebase-design/ARCHITECTURE-CONFORMANCE.md#reuse-decisions)
under Architecture and carry it into each affected task. A first use can stay
local. Request a [consistency audit](architecture-review.md#consistency-audits-in-090-unreleased)
when you need a full inventory across a particular workflow.

For example, an editor can use the same dialog as a search filter. The dialog
routes Close, Back and Escape through one request. The editor can refuse it
to protect unsaved work. Verify that the draft survives a refused dismissal
and that the filter still closes normally when the shared dialog changes.

The same reasoning applies to background work. Two jobs may both check for a
previous result before retrying. A payment ledger and a message delivery key
can require different recovery logic. Keep each decision with the module
that understands the result.

Link established examples by intent from existing project guidance. With a
Foundation, keep the interface and representative caller in ARCHITECTURE,
behavior checks in VERIFICATION and any presentation rules in the existing
STYLE owner. Update those links through the managed workflow when needed.

## 2. Planning

`writing-plans` accepts a Ready or Approved spec under Autonomous and Approved
only under Review-gated. Foundation-backed Planning validates:

```text
policy-accepted Design Spec
-> Base Agentic Foundation from the spec
-> v2 APPLIED.json receipt
-> policy-accepted resulting Agentic Foundation
```

The plan records exact spec, Foundation manifest/base/result/receipt, Approval
Policy Version 2, Phase Mode, goal, global constraints, architecture bindings,
files, interfaces, commands, meaningful red/green tests, review boundaries, and
Git closeout. Generic plans use literal `none` for all Foundation fields.

Advisory review returns Ready for progression, Ready for user review, or Issues
found. Autonomous repairs and marks the plan Ready; Review-gated records
Approved only after a clear user response.

Each task carries Add/Replace/Remove/Defer intent, current evolution evidence,
affected contracts, test categories, budget slice and sunset obligations.
A current work/outcome owner selects exact accepted artifacts at a quiescent
boundary; Ready and newest filename do not select work. Implementation needs a
complete compatible accepted spec/plan pair. Design changes require successors
for both; plan-only changes retain the exact source spec.

## 3. Implementation

Implementation validates the exact plan, source spec, and optional
Foundation/receipt before codebase inspection. New SDD task briefs and review
packages carry an exact v2 policy/dependency binding and reject stale inputs.

Use the [controller command table](../skills/subagent-driven-development/references/controller-details.md).
Pass a fresh ignored output third and the binding fourth. Check the bound flag,
policy, path and full embedded identity before dispatch. Legacy calls cannot
replace standalone binding files.

Progress reads and completions require that same binding through `--binding
BINDING_FILE`. Ledgers under `.superpowers/sdd/progress/` belong to an exact
physical plan path and canonical revision. A successor plan starts empty.
Preserve the old checkout-wide ledger for
[manual recovery](installation.md#recover-task-progress). Re-establish completed
tasks against the selected plan and review evidence using full commit IDs.
Malformed task headings/fences and empty or non-ancestor commit ranges are
rejected before generated outputs are replaced. Task headings use unique
positive integer IDs; fenced examples do not define tasks.

Implementation uses TDD, sequential writers, task-scoped advisory review,
Architecture Conformance, and a whole-branch review. Under Autonomous, in-scope
code, test, docs, design, plan, and review repairs continue without a routine
human gate. A changed goal, weakened acceptance criterion, safety boundary, or
unauthorized external action still requires the appropriate user decision.

Resolve policy and rubric paths from the verified plugin and work inputs from
the physical checkout. Workers implement their allocated requirements and
global constraints while preserving unrelated staging. Reviewers check exact
ranges, pending patches and digests, and follow specific risks into unchanged
callers or helpers. For pending-only work, supply the verified base and
immutable patches with digests. For mixed work add those patches to the bound
committed range. Check that the actual commit matches the reviewed bytes.

Generated `docs/superpowers/**` state remains ignored and unstaged unless the
user explicitly requests committing it.

Both executors compare current selection on entry, resume, compaction and rebind.
Stop stale workers before selection changes, regenerate inputs and revalidate.
Unexpected schemas, abstractions, adapters, caches/replay, compatibility paths,
budget breaches or material test-duration growth checkpoint as **Simplify**,
**Replace**, **Defer**, or **Revise**. Contract/plan/budget changes need reviewed
successors before divergent work resumes; unaffected safe work can continue.

New/touched durable tests name a primary category and active contract: product
behavior, safety/security, external compatibility, temporary migration, or
implementation detail. Uniform suites may share an annotation; mixed exceptions
are explicit. Pre-beta favors product/safety with evidenced external exceptions.
Retire tests only with their obligations and retained coverage; temporary
mechanisms need an owner, supported versions, expiration and complete cleanup.
Expired support requires reviewed removal or fresh-evidence successor renewal.

## 4. Phase Handoff

Automated fresh-session mode uses
`superpowers-architecture-phase-handoff-v2`. The envelope binds policy, bounded
goal, raw-byte constraint source, exact fifteen-field record, Foundation
receipt, and Brainstorming outcome/prompt. The record uses
`artifactRevision`, not a false approval label.

Resolve physical paths before authoring, including exact Windows casing.
For planning, the spec is the phase artifact. Its separate source-spec pair
is absent. Put the Foundation manifest and result revision inside the record,
with the application receipt outside it. Generic plans use absent bindings.

Shared prepare/receive operations validate local mechanics. The runtime must
still prove installed plugin inventory, exact saved-checkout targeting, and
genuine fresh user-owned task identity. A v1 receiver accepts genuinely
Approved inputs only and rejects Ready. Unsafe handoff falls back according to
the durable Phase Mode without copying ignored state or pretending a fork or
subagent is fresh.

Same-session mode revalidates changed dependencies and rereads authoritative
artifacts and relevant code from disk. It reuses unchanged validation within
one uninterrupted context.

## 5. Finish

`finishing-a-development-branch` confirms current verification and exact task/
whole-branch review coverage, inspects Git/index state, and reports commits, changed files,
tests, satisfied requirements, residual risks, ignored artifacts, and installed
runtime limitations. It reports added/deleted/net production lines, module
count/change, fan-out, schemas, compatibility paths, focused/full time, named
concepts, budget verdict, retirements and remaining cleanup. Unavailable metrics
need reasons and cannot pass; Markdown volume is separate. Every reviewer uses
one rubric and the five subtraction questions from the shared evolution policy.

It does not push, merge, open a PR, deploy, publish, discard work, or perform
destructive cleanup without separate authorization.

## Relevant Context and Evidence

All 16 skills retain their roles. Short catalog descriptions identify when each
applies; Foundation, migration, and handoff procedures load when needed. Generic
work still validates explicit absent Foundation bindings. Read-only questions
do not start an unsolicited design phase.

Within an uninterrupted context, reuse checks and the one final whole-branch
review when their exact inputs/coverage are unchanged. Changed bytes, dependencies,
branch/checkout, possible external writers, resume, and compaction require the
applicable reread/revalidation. Required integrated checks remain mandatory.

Workers and reviewers preserve the explicit Astra choice. A blocked task calls
for better evidence, diagnosis, context, or decomposition before another attempt.
