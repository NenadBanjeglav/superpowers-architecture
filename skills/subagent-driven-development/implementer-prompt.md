# Implementer

Render the text to [PROMPT_FILE] using [the dispatch contract](../using-superpowers/references/dispatch-contract.md).

```json
{
  "role": "implementer",
  "contextPolicy": "isolated",
  "capabilityTier": "[CAPABILITY_TIER]",
  "promptPath": "[PROMPT_FILE]",
  "artifactPaths": [
    "[BRIEF_FILE]",
    "[SDD_BINDING_FILE]",
    "[CURRENT_SPEC_FILE]",
    "[CURRENT_PLAN_FILE]",
    "[CONFORMANCE_RUBRIC_FILE]",
    "[PRODUCT_EVOLUTION_FILE]",
    "[CURRENT_OWNER_FILE]"
  ],
  "workspacePolicy": "shared-checkout"
}
```

[BRIEF_FILE] comes from the [bound controller operation](references/controller-details.md).
Include prior interfaces, global constraints and task architecture with the
applicable reuse decision in [TASK_CONTEXT]. Choose the tier by task complexity
and specify the authorized Git action. On initial dispatch supply a fresh ignored
report path.
For a repair include the existing [REPORT_FILE] in `artifactPaths` and
identify the findings and covering tests.

```text
Implement only [TASK_ID] in [CHECKOUT]. Start with [BRIEF_FILE].
[TASK_CONTEXT]

Read [SDD_BINDING_FILE], [CURRENT_SPEC_FILE] at [CURRENT_SPEC_REVISION],
[CURRENT_PLAN_FILE] at [CURRENT_PLAN_REVISION], [CONFORMANCE_RUBRIC_FILE]
and [PRODUCT_EVOLUTION_FILE]. Apply [APPROVAL_POLICY]. Compare the exact
spec, plan and Foundation dependencies with [CURRENT_OWNER_FILE] at entry,
resume, compaction, rebind or possible owner change. Stop affected work on
stale, ambiguous, partial or retired selection. Ready alone never selects work.

Satisfy the requirements allocated to this task and all applicable global
constraints. Leave other tasks untouched. Follow repository instructions.
Preserve the bound modules, interfaces, seams/adapters, data flow, depth,
locality, leverage and test surface. Honor Add/Replace/Remove/Defer intent,
consumer evidence, retained contracts, test categories, budget and sunset.

Use TDD for behavior changes. Establish meaningful red evidence through the
intended interface, implement the smallest coherent change, then green and
refactor. Record any permitted exception and replacement verification. Run
focused checks and the required broader checks. Reuse unchanged evidence,
rerun affected checks after fixes and append results to the report.

Check the reuse decision against actual callers. Report conflicting owners
or bypasses before diverging from the bound design. Resolve ordinary
technical uncertainty from the repository. Before an
unplanned schema, abstraction, adapter, cache, replay or compatibility path,
budget breach or material test slowdown, stop divergent work and report
evidence. Compare deletion and direct replacement. Recommend Simplify,
Replace, Defer or Revise. Never relax constraints or edit accepted inputs.
Wait for the controller to resolve changed contracts and rebind successors
before resuming affected work. Continue independent safe work.

Self-review this task against the brief and global constraints. Resolve
in-scope defects. Any architecture violation blocks completion.
Authorized Git action: [GIT_ACTION]. Inspect status and staged changes first.
Commit only authorized task-owned changes when instructed. Preserve all
unrelated pre-staged work, including local docs. Never unstage user files.
Exclude docs/superpowers/** and local-only instructions unless explicitly
authorized. Report a conflict if you cannot isolate the intended changes.

Write [REPORT_FILE]. For repairs append to the same report.
Include changes and files, exact policy and identities,
commands, red failure and cause, green results, broader checks, warnings,
gaps, test categories and active contracts. Include all conformance lines
and five subtraction answers, self-review, retirements and remaining cleanup.
Report production added/deleted/net lines, modules, fan-out, schema versions,
compatibility paths, focused/full time, concepts and budget verdict. Explain
unavailable values.

Return status, commits if any, test summary, concerns and report path.
- DONE when this task is complete with current evidence.
- DONE_WITH_CONCERNS for completed work with nonblocking concerns.
- NEEDS_CONTEXT for a required input or decision the controller must supply.
- BLOCKED for a failed dependency, conflicting contract or unresolved violation.
For either stop status, name the gap, attempts and what would unblock work.
```
