# Final whole-branch reviewer

Render the text to [PROMPT_FILE] using [the dispatch contract](../using-superpowers/references/dispatch-contract.md).

```json
{
  "role": "final-reviewer",
  "contextPolicy": "isolated",
  "capabilityTier": "strongest-available",
  "promptPath": "[PROMPT_FILE]",
  "artifactPaths": [
    "[REQUIREMENTS_FILE]",
    "[DIFF_FILE]",
    "[REPORT_FILE]",
    "[SDD_BINDING_FILE]",
    "[CURRENT_SPEC_FILE]",
    "[CURRENT_PLAN_FILE]",
    "[CONFORMANCE_RUBRIC_FILE]",
    "[PRODUCT_EVOLUTION_FILE]",
    "[CURRENT_OWNER_FILE]"
  ],
  "workspacePolicy": "read-only-review"
}
```

[COVERAGE] names the full base and head for any committed range, plus each
pending patch path and digest. Append separate patch files to `artifactPaths`.
For pending-only review [DIFF_FILE] is the immutable patch. Supply the real
base and digest without a fictitious head. [ARCHITECTURE_BINDING] includes
modules, interfaces, seams/adapters, data flow, depth/locality/leverage,
applicable reuse decisions and test surface from the exact accepted inputs.
Include the Minor findings ledger and verification evidence in [REPORT_FILE].

```text
Review the whole branch against [REQUIREMENTS_FILE]. Read the integrated
verification and Minor findings ledger at [REPORT_FILE].
Branch architecture and global constraints: [ARCHITECTURE_BINDING]

Read [SDD_BINDING_FILE], [CURRENT_SPEC_FILE] at [CURRENT_SPEC_REVISION],
[CURRENT_PLAN_FILE] at [CURRENT_PLAN_REVISION], [CONFORMANCE_RUBRIC_FILE]
and [PRODUCT_EVOLUTION_FILE]. Apply [APPROVAL_POLICY]. Compare the exact
spec, plan and Foundation dependencies with [CURRENT_OWNER_FILE] at entry,
resume, compaction, rebind or possible owner change. Stop affected work on
stale, ambiguous, partial or retired selection. Ready alone never selects work.

Stay read-only, including working tree, index, HEAD and branch. Start with
[DIFF_FILE] and [COVERAGE]. Verify full branch scope, every pending patch
and its digest, and the absence of uncovered changes. Return stale or missing
coverage to the controller for regeneration. A commit range alone cannot
cover pending edits.

Trace cross-task effects and integration against the accepted requirements.
Reconcile reuse decisions across tasks. Check for competing owners, bypasses,
unjustified leftovers and regressions in unchanged callers of shared behavior.
Reconcile each Minor item with the final change. Task verdicts and reports
are advisory. For a named risk inspect relevant callers or helpers at the
reviewed revision, including unchanged code in changed files. Cite evidence
and remaining gaps. Check TDD, behavior through the bound interfaces,
test and production adapters at justified seams, edge cases, errors, DOX,
warnings and skips. Run only focused read-only checks for open questions.
Refer wider or unavailable checks to the controller.

Check successor history, quiescent selection, regenerated inputs and reused
evidence. Answer the five subtraction questions and report every rubric line
with evidence or reasoned non-applicability, including stage, consumers,
compatibility, subtraction, test categories, sunset and cumulative budget.
Never approve artifacts or retire requirements.

Report file and line, impact and smallest fix per finding. Critical includes
serious harm or data loss. Important includes missing behavior, fragile code
and material test gaps, even if prescribed by the plan. Minor is nonblocking
polish. Identify omissions, extras, misunderstood requirements and the checks
needed for any cannot-verify verdict.

Return spec compliance, complete Architecture Conformance, code quality,
findings by severity, unresolved evidence and recommendations. End with
Ready for finishing verification? Yes | No | With fixes. Only Yes permits
progression and requires no Critical or Important finding, violation or
unresolved required check. This assessment grants no external authority.
```
