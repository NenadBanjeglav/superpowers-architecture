# Automated Phase Handoff in the Codex App

When automated fresh-session mode is selected and the effective Approval Policy
accepts the artifact's Ready or Approved state, Codex may start the next phase
in a fresh user-owned task only when authorized under both the user's
instructions and the active tool's requirements. A saved preference cannot
override a host requirement for an explicit creation request. First run `spa handoff prepare` from
[phase-handoff.md](phase-handoff.md). Build the canonical prompt from the
complete v2 envelope and returned `envelopeRevision`. Policy, goal, constraint
source, Foundation receipt, and Brainstorming bindings remain outside the exact
fifteen-field record.

Use `create_thread` only. Never use `fork_thread` for phase handoff because a
fork inherits conversation state and is not a fresh phase session.

Before launch:

1. Inspect the active `list_projects` and `create_thread` schemas rather than
   assuming an older app shape.
2. Select a saved project only when its resolved path equals `checkoutRoot`
   exactly. Require the selected environment to guarantee that same existing
   path. A generic request for a new worktree does not preserve an existing
   linked or Codex-managed worktree and cannot satisfy `same-checkout`.
3. Satisfy every item returned in `hostEvidenceRequired` through the active host.
   Installed plugin inventory and local-plugin runtime binding cannot
   be asserted through a CLI option. For `local-plugin-dir`, launch only if the
   app or saved project configuration proves it will load the exact `pluginRoot`.
4. Treat shared `handoff prepare` validation as current mechanical evidence;
   never rewrite the envelope after it returns `envelopeRevision`.
5. Apply [model selection](codex-tools.md#model-selection) before launch.
   Include the explicitly selected model in the request when supported. If
   the choice cannot be guaranteed, withhold the launch and use the fallback.
   With no selection, inherit the permitted default as in the example below.
6. Send the complete canonical prompt, including the original v2 envelope,
   envelope revision, dirty state disclosure and receiver gate.

When the current schema proves that a local project target resolves to the
exact saved `checkoutRoot`, the request has this shape:

```json
{
  "prompt": "<canonical prompt with complete handoff record and target-side gate>",
  "target": {
    "type": "project",
    "projectId": "<exact-path projectId from list_projects>",
    "environment": {
      "type": "local"
    }
  }
}
```

After `create_thread` succeeds, confirm the requested model when observable,
report unverified model identity honestly and use the active task-wait/read surface to inspect
the target's first output. It must acknowledge the v2 envelope and all fifteen
record fields, run `spa handoff receive` against the unchanged
`envelopeRevision`, satisfy receiver-side host evidence, and show the exact
policy, goal/constraint binding, `checkoutRoot`, `branch`, `artifactPath`,
`artifactRevision`, `foundationManifestPath`, `foundationRevision`, receipt,
and envelope revision before `brainstorming`, `writing-plans`,
`executing-plans`, or `subagent-driven-development` begins.
If acknowledgement or target-side validation reports a mismatch, do not ask
that task to continue. Report the failed handoff.

If the installed receiver supports only v1 and the current artifact is Ready,
do not launch: v1 accepts only genuinely Approved inputs. If no project path equals `checkoutRoot`, an exact linked/managed/detached
workspace cannot be addressed, receipt affinity or local plugin affinity is not
guaranteed, or the active API has no exact-path guarantee, use the safe fallback:
decline automatic launch and provide the complete canonical prompt and handoff
envelope unchanged with the specific missing proof. If the durable Phase Mode
already permits same-session fallback, reread and validate the exact inputs and
continue locally. Otherwise tell the user to open a new task in the exact
checkout and stop. Never copy an ignored `docs/superpowers/**` artifact or receipt
to make another checkout appear equivalent.

On success report the new task identity and follow the active host's display rules.
