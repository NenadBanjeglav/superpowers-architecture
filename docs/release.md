# Release Contract

Superpowers Architecture uses manual, evidence-bearing releases. Source-tree
inspection can catch packaging defects, but it never substitutes for running
the installed Codex adapter.

The release package is Codex-only and optimized for GPT-6.3 Astra. GitHub hosts
its source, repository marketplace, tags, and release notes. Claude adapters and
standalone skills.sh distribution are removed; npm remains unsupported.

The complete package includes .codex-plugin/plugin.json, all 16 skills, shared
operations, assets, and Codex hooks. The one-entry repository catalog locates
that root package; it is not another product channel.

## 0.9.0 Publication Exception

On 2027-01-01 the maintainer requested integration, documentation, GitHub
publication of 0.9.0 and a local plugin refresh after the reviewed candidate
and outstanding host checks were presented. This permits publication of
0.9.0 with the [reported limits](runtime-support.md#090-verification-status).
It applies only to this version. The full matrix remains the default for
later releases.

Automatic startup, resume, clear and compaction, full installed workflows,
host-enforced isolation, genuine fresh tasks, exact checkout, plugin and
receipt matching, automatic launch and fallback, WSL and native Unix remain
unverified. Two Windows file-symlink checks were skipped for lack of privilege.
Keep the explicit entry workaround and distinguish the historical 0.6.0
startup failure from current unknowns.

## Additional 0.9.0 checks

Use the existing matrix and ignored fixtures. Check that an ordinary feature
finds a real owner through an alias or same-name local copy. Inspect an
extracted task and both review inputs for the decision, deliberate variations
and observable checks. Exercise a first use, a non-UI pattern with distinct
lifetimes and a scoped consistency audit. Verify that reviewers catch a bypass
and an unchanged caller broken by a new default, accept an intentional
exception and request missing evidence. Keep scenario results separate from
installed workflow evidence. Apply the publication conditions for the target version.

## 0.8.0 Release Evidence

The Windows regression run passed 175 checks with no failures and two
file-symlink skips. The reviewed implementation passed independent task and
whole-branch review. Its isolated Codex CLI installation included all 16 skills,
matched 99 tracked files and passed nine focused helper checks. Direct cmd
and Git Bash launcher checks passed with Node and in degraded mode.
See [Runtime Support](runtime-support.md#080-verification-status) for scope,
measurement definitions and outstanding evidence.

## 0.8.0 Publication Exception

On 2026-12-29 the maintainer explicitly authorized merging, updating the
documentation, pushing to GitHub and publishing 0.8.0 with known limitations
disclosed. This exception applies only to 0.8.0. Later releases require the
full matrix unless separately authorized.

Automatic startup, resume, clear and compaction, complete installed workflows,
host-enforced isolation, genuine fresh-task identity, exact checkout, plugin
and receipt matching, launch and fallback, WSL and native Unix remain
unverified. The Windows 0.6.0 startup failure is historical. Invoke
`using-superpowers` explicitly on entry and after context changes. Keep
unavailable and skipped evidence visible in the release notes.

## Additional 0.8.0 Checks

Use these checks alongside the full matrix. Distinguish source, installed
package, direct launcher and observed host evidence.

- Check all eight dispatch examples from downstream projects with missing
  and misleading skill trees. Verify isolated roles, correct roots, explicit
  GPT-6.3 Astra and older selections, unavailable choices, retries and defaults.
- Compare identical routing, staging, missing-coverage and unchanged-helper
  cases. Record decisions, failed calls, repeat reads and unavailable metrics.
  Report comparable UTF-8 file sizes separately from runtime measurements.
- Check both bound generators, legacy regeneration, misplaced bindings,
  per-plan progress, task boundaries and real ancestor ranges. Require unchanged
  rejected outputs and complete pending patch coverage.
- Verify stable roadmap text with separate revision, exact physical paths,
  generic and receipt-backed planning, prompt drift and missing receipt failure.
- Exercise normal and degraded serialized startup including overflow and final
  newline. Verify all four events separately in the installed host.

## 0.6.0 Publication Exception

On 2026-09-13, after reviewing the failed startup check and the remaining
installed-host gaps, the maintainer explicitly requested committing and pushing
to main and publishing 0.6.0 as-is. This exception authorizes source/tag push,
GitHub About/topics updates, and release publication with the known limitations
disclosed in the README, installation guide, runtime support, and release notes.

Rows 8–10 retain their failed/unavailable status. The exception does not turn
source tests into installed-host evidence, assert automatic context recovery,
or waive lifecycle, architecture, review, user-work, or Git-history constraints.
Explicit `using-superpowers` invocation is the documented workaround. Full
runtime verification remains outstanding; see
[known limitations](runtime-support.md#060-known-limitations).

This exception is specific to 0.6.0. The default evidence requirements below
continue to apply to later releases unless the maintainer explicitly changes them.

## 0.7.0 Release Evidence

The 0.7.0 source implements stage-aware evidence, immutable accepted writes,
reviewed successors, current selection, test retirement, complexity checkpoints
and sunset. It passed all 13 source acceptance criteria and isolated task/final
reviews. Focused verification: 88 passed, one EPERM skip, 17.4 seconds; full:
107 passed, one EPERM skip, 23.8 seconds. Production delta is +16/-7/net+9, with
nine unchanged runtime modules and no added schemas, imports or compatibility.

An isolated Codex CLI 0.155.0-alpha.9 install of the candidate passed package
discovery, a 97-file source comparison, exact spec/plan validation and an
accepted-file no-write rejection probe. The generic plugin-creator validator
rejects the retained legacy `hooks` field; current OpenAI packaging documentation
supports that field and the actual Codex install accepted it. This discrepancy
is recorded, not reported as a validator pass or used to alter the hook contract.

The maintainer requested a new release on 2026-09-18. Publication authority is
recorded separately from verification: complete installed startup, recovery,
fresh-task/receipt/plugin affinity and native Unix host evidence remain missing.
No hook repair is included. Source checks or a successful reinstall do not
satisfy these missing host rows.

## 0.7.0 Publication Exception

On 2026-09-18, after the release candidate and notes passed independent review,
the maintainer explicitly selected publishing 0.7.0 with the remaining
installed-host verification gaps disclosed. This is a new exception for 0.7.0,
not an inferred extension of the earlier 0.6.0 decision. It permits the reviewed
source/main/tag publication, GitHub release and metadata update, and local
plugin refresh while preserving failed/unverified evidence and the explicit
entry-skill workaround. It does not claim complete runtime verification.

The default complete-matrix condition continues for later releases unless
explicitly changed. Review, exact source provenance, immutable history, Git
hygiene, existing consumer/data obligations and truthful reporting still apply.

## 0.7.1 Release Evidence

The integrity repair passed isolated Task 1 review against its exact Ready design
and plan. It protects SDD outputs and workspace metadata, fixes physical checkout
containment, and validates complete spec/plan/Foundation traceability. Source
verification: broader suite 162 passed/two symlink skips in 25.7 seconds; final
focused suite 56 passed/two symlink skips in 24.5 seconds. The final focused suite
adds two coverage cases after the broader run; unchanged retained results are reused.
Runtime delta +170/-158/net+12; ten modules, maximum import fan-out nine, no new
persistent schema, compatibility path or external dependency. Historical accepted
artifact hashes remain unchanged. An initial Windows EPERM in unchanged migration
code did not recur on the diagnostic rerun; its failed evidence is retained locally.

An isolated Windows Codex CLI 0.155.0-alpha.9 install matched all 98 tracked files
to its candidate snapshot, discovered all 16 skills, validated the exact Ready
spec/plan, and demonstrated valid generation and unchanged rejected overwrite
targets through installed helpers. The generic plugin-creator validator still
rejects the retained `hooks` field; the actual supported Codex installation accepts
it. This discrepancy is recorded without weakening the hook packaging contract.

The source/package candidate passed both task reviews and final whole-branch
review. Direct installed cmd and Git Bash launcher checks passed; WSL path
translation failed before its launcher could run. These checks do not establish
automatic Codex event delivery or native Unix host behavior.

## 0.7.1 Publication Exception

On 2026-09-18, after the reviewed candidate and remaining host-verification gaps
were presented, the maintainer explicitly requested "publish it". This grants a
separate exception for 0.7.1 publication with those limits disclosed: automatic
startup/resume/clear/compaction, complete installed workflows, fresh-task/receipt/
plugin affinity and fallback, and WSL/native Unix coverage remain unverified.
Source/tag push, GitHub release and supported local refresh are authorized.

This decision permits publication; it does not turn unavailable evidence into
passes or waive source review, immutable history or truthful reporting. Explicit
`using-superpowers` entry remains the workaround. This exception covers only 0.7.1.

## Manual Evidence Matrix

Release evidence is local developer state under
`docs/superpowers/release-evidence/` and is never committed by default. Every
row records the runtime version, environment, exact command or operation,
result, artifact identity, and linked risk closure.

The matrix must cover:

1. JSON parsing, manifest references, Markdown links, skill frontmatter, public
   URLs, executable modes, and forbidden active guidance.
2. Canonical Design Spec and Implementation Plan artifact vectors plus
   canonical multi-file Agentic Foundation vectors. Cover strict UTF-8,
   optional BOM, CRLF/LF normalization, bytewise path ordering, unambiguous
   length framing, Draft/refresh/ready/approve/policy-aware validate
   transitions, writer exclusion, and drift.
3. The stable DDI/FCA declaration matrix: JSON-escaped paths containing spaces,
   semicolons, and Markdown delimiters; exact declaration/candidate equality;
   shared actions; owner, Decision Ledger, parent DOX index, router, and
   manifest obligations; duplicate/conflicting paths; empty declaration; and
   no-op rejection.
4. The sole `APPLIED.json` receipt matrix. A non-empty candidate must prove
   exact `spec -> base -> receipt -> result` with base and result different. An
   empty candidate must use the same receipt flow with base equal to result.
   Corrupt each schema, nonce, spec, base, result, action, path, and common
   v1 approval-timestamp and v2 policy/lifecycle-snapshot bindings and require
   read-only failure. Prove an empty explicit-policy apply changes no Foundation
   bytes or lifecycle timestamps.
5. Candidate preview/apply and recovery: readable complete diffs, base and
   candidate drift, the checkout-scoped cooperative lock, interrupted durable
   states, backup and mode integrity, exact staged/created-directory cleanup,
   terminal completion, and restored-or-applied end state. Evidence must state
   the V1 quiescent-application boundary: hostile same-machine mutation inside
   the bounded window is not covered.
6. Transactional generic and Foundation-backed existing-project migration:
   narrow complete-byte Draft/owner changes, rejection of changed accepted
   specs/plans, unchanged accepted input validation, owner-only migration with
   separately reviewed successors, immutable history, concurrent writers,
   interruption/recovery, idempotence, and preservation of
   business/safety constraints and prior human approval facts.
7. Portable SDD operations, exact policy/spec/plan/Foundation binding, stale
   dependency rejection, workspace-manager fixtures, serialization, paths
   containing spaces, and missing-Node failure behavior. Progress tests cover
   exact plan/revision isolation, preserved legacy ledgers, binding drift under
   the per-ledger lock, checked headers and retained task/range validity. Task
   extraction rejects duplicate/unsupported IDs and unclosed fences. Review and
   completion reject zero-commit or non-ancestor ranges without output changes.
8. Startup hooks through PowerShell/cmd, Git Bash, WSL Bash, and an actual Unix
   checkout, including startup/resume/clear/compaction reinjection and the
   4,000-character envelope limit.
9. Installed Codex plugin load, Wayfinder and policy-aware operation discovery,
   isolated dispatch, receipt-backed validation, v2 envelope plus exact
   fifteen-field acknowledgement, Ready-to-v1 rejection, genuine user-owned
   fresh-task identity, exact same-checkout/plugin affinity, and fallback.
10. Representative new and existing Autonomous flows, a new explicit
    Review-gated opt-in, and a smoke pass through the complete Codex marketplace/plugin
    installation, including removed-source rejection and migration guidance.

For current source changes, also record scenario evidence for current-owner
selection after resume/rebind, all four discovery outcomes, stage/consumer and
stateless obligations, retained test coverage, expired sunset and unavailable
metrics. Report production added/deleted/net lines, module/fan-out, schema/path
inventory, focused/full time and named concepts against the accepted budget.
These source checks supplement the matrix; they cannot satisfy host rows.

A failed or unavailable mandatory row retains that status and blocks release
by default. The exceptions above apply only to their named versions. Never
report an unavailable row as passed, waive it through source inspection or
hide it in public release copy.

Installed Codex evidence is mandatory. Source inspection, passing JSON, or a
printed fallback command cannot waive the installed-host gate.

## Historical Tag Provenance

Historical tag candidates are bound to complete release trees, not merely to
commits that changed a version string:

| Tag | Required commit |
| --- | --- |
| `v0.1.0` | `4cafc482bd85650aada0be59259383ee88b2d3e9` |
| `v0.2.0` | `3aa4877571b1c4c779e58752816d1f0679a1cfcc` |
| `v0.3.0` | `52a0f13b82e92cbeb4b19a93f537eeded35dfef9` |
| `v0.4.0` | `637638ceba8767702bece9b05459be01a62ad07c` |

Before creating a local tag, verify ancestry, package and manifest versions,
changelog coverage, and the complete runtime surface at that commit. Any
mismatch cancels the candidate; do not choose a convenient replacement commit.

## Release Preparation and Publication

Prepare release notes for the exact reviewed version and source commit. Include
the product workflow, Autonomous/v2 migration, Astra prompt changes, breaking
distribution changes, installation, actual verification, and unresolved evidence.
Byte reductions are descriptive measurements; do not infer model speed or quality.

After every mandatory evidence row passes, or under the applicable explicit
version-specific exception,
verify Git hygiene, ancestry, aligned
package/plugin versions, and absence of conflicting tags/releases. Create the
annotated tag only at the verified release commit. Historical tags are optional
and must not be invented merely to fill a releases page.

External publication needs explicit user authorization; carry existing authority
across phases instead of requiring a newly timed approval. Push reviewed source
and tags through a non-force path, publish the exact notes, update repository
About/topics to the actual Codex/Astra scope, then read remote state back. Preserve
existing history and published tags.

The 0.6.0, 0.7.0, 0.7.1, 0.8.0 and 0.9.0 release notes must distinguish the historical startup
failure from current unverified behavior, state all remaining installed-host
gaps, give the manual entry-skill workaround, and distinguish
source, installed-helper, and actual host evidence. The maintainer's exception
permits publication; it does not turn unavailable evidence into success.
