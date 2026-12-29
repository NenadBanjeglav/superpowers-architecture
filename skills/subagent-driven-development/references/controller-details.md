# SDD Operation Details

Read when preparing a task brief, committed review package, or progress record.
All operations use the shared Node core under `using-superpowers/scripts/`.
Use the active runtime's launcher by absolute path from the target working tree.
Resolve the paths below against the SDD skill directory; do not change directory
into the plugin to run them.

| Operation | Bash / Git Bash / WSL / Unix | Windows cmd / PowerShell |
| --- | --- | --- |
| Workspace | `scripts/sdd-workspace` | `scripts/sdd-workspace.cmd` |
| Bound task | `scripts/task-brief PLAN N OUTFILE BINDING_FILE` | `scripts/task-brief.cmd PLAN N OUTFILE BINDING_FILE` |
| Bound review | `scripts/review-package BASE HEAD OUTFILE BINDING_FILE` | `scripts/review-package.cmd BASE HEAD OUTFILE BINDING_FILE` |
| Read progress | `scripts/progress read --binding BINDING_FILE` | `scripts/progress.cmd read --binding BINDING_FILE` |
| Complete task | `scripts/progress complete --binding BINDING_FILE --task N --base BASE --head HEAD --review clean` | `scripts/progress.cmd complete --binding BINDING_FILE --task N --base BASE --head HEAD --review clean` |

For each brief or committed review package choose a fresh output path in
ignored task state. Use all four arguments. Argument three is the output,
never the binding. Use physical absolute input paths including exact casing.
Before dispatch require JSON `bound: true`, the expected policy and output path,
then compare the embedded binding to the entire selected v2 input, including
both paths and revisions and all Foundation fields. An unbound, stale, missing
or mismatched package stops dispatch. Regenerate with verified inputs.

New controllers pass the exact v2 SDD binding defined by `writing-plans`:
policy, plan/spec paths and revisions, and all four Foundation fields. The core
validates physical checkout containment and the complete plan/spec/Foundation
graph, including the spec's manifest/base when the plan declares none. It extracts
task text from the validated plan snapshot.
Legacy positional brief/review calls are for legacy controllers only. Progress
always requires the complete binding; no unbound completion or automatic legacy
ledger adoption is supported.

Task headings use unique positive integer IDs (`Task N`). The complete plan is
checked before extraction: duplicate/unsupported IDs and unclosed backtick or
tilde fences fail. Fenced example headings are ignored. A task ends at the next
task or a same/higher-level heading; deeper step headings stay in its brief.

Outputs must be regular generated files, separate from every bound input and
existing lifecycle artifact. A standalone SDD binding at an output path is
protected even on a legacy call. Linked files/directories, hardlinks and protected
aliases fail before replacement. Workspace initialization preserves compatible
`.gitignore` metadata; reconcile incompatible state explicitly. Ordinary generated
files can be regenerated. Writes use exclusive sibling temporaries and a final
safety check; cooperative writer quiescence still applies.

Task, review, and progress commands return JSON with the output path/result;
workspace prints its absolute path. Use the returned path. Missing Node.js 20+ or the sibling core must fail closed; do not recreate
briefs, packages, or progress with ad hoc shell parsing.

Before generation and after resume/rebind or possible owner change, compare
current work/outcome selection with the exact binding per
[product-evolution.md](../../using-superpowers/references/product-evolution.md).
The core validates identities; the controller verifies semantic selection and
evidence. Do not add JSON fields or infer selection from Ready or dates. Stop
stale workers before changing selection, then regenerate briefs and review
inputs. Include the owner path and task evolution/budget/test/sunset context;
reuse prior evidence only after successor-contract and exact diff checks.

Keep bulk context in files. An implementer gets the task brief, exact
architecture bindings, necessary prior interfaces, and report path. Reviewers
get that brief, report, complete change evidence, spec/plan bindings, constraints,
and rubric. Reports record actual commands/results; final worker messages carry
status, commits, concise tests/concerns, and the report path.

The task base is the commit recorded before dispatch, never HEAD~1. The final
base is the verified branch-start/merge base. Ensure pending edits are explicitly
reviewed before committing. Attach immutable patches with digests for pending
edits, including new files. With no task commits, use the verified base and
these patches without generating a range package. Committed review packages
and completion require a nonempty range with base an ancestor of head.
Equal, reversed, divergent and unrelated ranges fail before output replacement.
A valid ancestor range with a net-empty tree diff still reports its real commits.

`progress read --binding BINDING_FILE` returns the physical `planPath`, canonical
`planRevision`, completed entries and `unparsedLines`. Each exact path/revision
has its own ledger beneath `.superpowers/sdd/progress/`, with a checked identity
header. Use the returned path. Reads validate recorded task IDs and commit ranges;
the controller still verifies review evidence and current semantic selection.
Unrecognized records remain visible and block writes. After clean review,
`progress complete --binding BINDING_FILE ...` validates the task and dependency
graph, rechecks that binding under the per-ledger lock, and atomically records
completion with full commit IDs. Preserve the ignored ledger.

A different plan path or revision starts with no completion entries. Preserve
the old checkout-wide `.superpowers/sdd/progress.md` as recovery evidence; inspect
it manually and re-establish applicable task/review evidence against the exact
selected plan before recording completion. Never copy it into a bound ledger or
delete/reset a header-mismatched ledger to bypass validation.
After resume/compaction, reread disk and Git before trusting progress; if lost,
recover from actual commits and evidence instead of redispatching everything.
