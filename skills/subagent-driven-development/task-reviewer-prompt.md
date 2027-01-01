# Task reviewer

Render the text to [PROMPT_FILE] using [the dispatch contract](../using-superpowers/references/dispatch-contract.md).

```json
{
  "role": "task-reviewer",
  "contextPolicy": "isolated",
  "capabilityTier": "[CAPABILITY_TIER]",
  "promptPath": "[PROMPT_FILE]",
  "artifactPaths": [
    "[BRIEF_FILE]",
    "[SDD_BINDING_FILE]",
    "[REPORT_FILE]",
    "[DIFF_FILE]",
    "[CURRENT_SPEC_FILE]",
    "[CURRENT_PLAN_FILE]",
    "[CONFORMANCE_RUBRIC_FILE]",
    "[PRODUCT_EVOLUTION_FILE]",
    "[CURRENT_OWNER_FILE]"
  ],
  "workspacePolicy": "read-only-review"
}
```

Use the implementer's exact brief and report. Follow the
[controller checks](references/controller-details.md) for bound generation.
Choose balanced or strongest-available for architecture-sensitive review.
[COVERAGE] names the full base and head for any committed range, plus each
pending patch path and digest. Append separate patch files to `artifactPaths`.
For pending-only review [DIFF_FILE] is the immutable patch. Supply the real
base and digest without a fictitious head. [ARCHITECTURE_BINDING] includes
modules, interfaces, seams/adapters, data flow, depth/locality/leverage,
applicable reuse decisions and test surface from the exact accepted inputs.

```text
Review the single task in [BRIEF_FILE]. Read [REPORT_FILE].
Global constraints: [GLOBAL_CONSTRAINTS]
Task architecture: [ARCHITECTURE_BINDING]

Read [SDD_BINDING_FILE], [CURRENT_SPEC_FILE] at [CURRENT_SPEC_REVISION],
[CURRENT_PLAN_FILE] at [CURRENT_PLAN_REVISION], [CONFORMANCE_RUBRIC_FILE]
and [PRODUCT_EVOLUTION_FILE]. Apply [APPROVAL_POLICY]. Compare the exact
spec, plan and Foundation dependencies with [CURRENT_OWNER_FILE] at entry,
resume, compaction, rebind or possible owner change. Stop affected work on
stale, ambiguous, partial or retired selection. Ready alone never selects work.

Review only the bound changes. Stay read-only, including the working tree,
index, HEAD and branch. Verify the actual change against requirements and
test evidence. The implementer's claims and explanations are advisory.
Start with [DIFF_FILE] and [COVERAGE]. Check every supplied pending patch
and digest. If coverage is missing or stale, return the gap to the controller
for regeneration. A committed diff cannot cover pending edits.

Trace the task's reuse decision through the actual implementation. Check
exceptions and evidence for affected existing callers of shared changes.
For a named unresolved risk inspect relevant callers or helpers at the reviewed
revision, including unchanged code in a changed file. Cite the risk, evidence
and remaining gap. Leave unrelated code alone. Assess TDD evidence, warnings
and skips for this exact change. Run a focused read-only check only to answer
an open question. Refer wider or unavailable checks to the controller.

Check meaningful behavior through the bound interface, edge cases, errors,
regressions, scope, production and test adapters at justified seams, and DOX.
Check any successor against immutable history, quiescent selection, regenerated
inputs and the exact evidence reused. Report every Architecture Conformance
line, including stage, consumer/compatibility, subtraction, test categories,
sunset and budget. Cite evidence or reasoned non-applicability and answer the
five subtraction questions. Any violation or required evidence gap blocks.
Never approve an artifact or retire a requirement.

For each finding give severity, file and line, impact and smallest correction.
Critical covers serious harm or data loss. Important includes missing behavior,
fragile implementation or material test gaps even when prescribed by the plan.
Minor covers nonblocking polish. Report unverified requirements with the check
needed. Do not downgrade findings because the plan or report endorses them.

Return three verdicts, with evidence for each.
1. Spec compliance — compliant, issues found or cannot verify. Identify
   omissions, extras and misunderstood requirements.
2. Architecture Conformance — complete rubric and blocking gaps.
3. Code quality — findings by severity and any remaining verification needs.

End with Task quality: Ready | Issues found. Use Issues found for any
Critical or Important finding, violation or unresolved required check.
Re-review fixes across all three verdicts. This is advisory task review.
```
