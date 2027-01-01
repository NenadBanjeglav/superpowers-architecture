# Installation

Install **Superpowers Architecture 0.9.0** as a complete Codex plugin.
GitHub hosts source and releases. Claude,
skills.sh and npm installation are unsupported. The private package.json
contains tooling metadata.

## Requirements

- Node.js 20 or newer on the execution environment's PATH.
- Codex plugin and hook support in the client being used.
- Select GPT-6.3 Astra in Codex for the intended workflow.

The 0.9.0 adapter preserves an explicit choice for
every worker, reviewer and retry. If it cannot verify the selection it withholds
dispatch and reports the mismatch.

## Released Package

For a first install, register the GitHub marketplace at the 0.9.0 tag.
Verify that the plugin list shows version 0.9.0 enabled.

```sh
codex plugin marketplace add NenadBanjeglav/superpowers-architecture --ref v0.9.0
codex plugin add superpowers-architecture@superpowers-architecture
codex plugin list
```

The marketplace name is `superpowers-architecture`; the plugin name is the same.
The catalog at `.agents/plugins/marketplace.json` points to `./`, resolved
from the repository root. It does not contain a duplicate skill tree.

Start a new session after installation or refresh. A running task does not
automatically receive refreshed skill instructions. Invoke
`$superpowers-architecture:using-superpowers` in the new task. To try
a read-only review, ask `improve-codebase-architecture` to audit a specific
workflow for duplicated behavior and intentional differences.

## Upgrade a Pinned Git Installation

Codex rejects adding the same marketplace from a different pinned ref. If your
`superpowers-architecture` marketplace is the GitHub repository at an older tag,
replace that registration, then reinstall the plugin:

```sh
codex plugin marketplace remove superpowers-architecture
codex plugin marketplace add NenadBanjeglav/superpowers-architecture --ref v0.9.0
codex plugin add superpowers-architecture@superpowers-architecture
```

These commands target only this Git marketplace. For a local development
marketplace, keep its existing name/source and follow Local Development below.
Run `codex plugin list` and confirm 0.9.0. Start a new task. `marketplace upgrade`
refreshes the configured ref; it does not select a newer tag for a pinned install.

## Recover Task Progress

Upgrading from 0.8.0 requires no progress migration. Version 0.8.0 introduced
the current progress interface for subagent-driven development (SDD).
If you use the bundled helpers directly, pass `--binding FILE` to both
`sdd progress read` and `sdd progress complete`. The file is the exact
[v2 binding produced during planning](../skills/writing-plans/SKILL.md#implementation-binding).

1. Preserve `.superpowers/sdd/progress.md` as recovery evidence. The plugin
   does not import it automatically.
2. Check the selected plan path, revision, source spec and any Foundation
   receipt. A different physical plan path or revision starts an empty ledger.
3. Reconcile completed tasks against real commits and review evidence before
   recording them in the bound ledger. Use full commit IDs. A completion
   requires distinct commits with the base an ancestor of the head.

See the [controller commands](../skills/subagent-driven-development/references/controller-details.md)
for argument order and the checks required before dispatch.

## Start Explicitly

In the new task, invoke:

```text
$superpowers-architecture:using-superpowers
```

Then describe the outcome you want. This loads the entry instructions and routes
the request to the relevant skill while preserving the full architecture workflow.
Repeat the invocation after resuming, clearing, or compacting context.

The prior 0.6.0 Windows checks discovered all 16 skills but did not deliver
startup instructions automatically, even after hook trust and an app restart.
Manual invocation remains the workaround. Automatic startup, context recovery
and complete installed workflows remain unverified for 0.9.0. Host-enforced
isolation, fresh-task identity, exact checkout/plugin/receipt matching,
fallback, WSL and native Unix also need verification. See
[Runtime Support](runtime-support.md#090-verification-status) for the Windows
test skips and the release-specific publication decision.

## Startup Hook Trust

Installation does not automatically trust plugin hooks. Review the current
Superpowers Architecture hook when Codex prompts for trust; the CLI exposes
`/hooks`. The hook is intended to invoke the bundled Node startup renderer and
inject the six marked workflow invariants. Trust and discovery alone do not
establish execution or delivery. Changed hook definitions may require review
again. See [Codex hooks](https://learn.chatgpt.com/docs/hooks).

When the hook runs, missing Node produces degraded startup guidance. Artifact, Foundation,
migration, handoff, and SDD operations fail closed until the complete plugin and
Node are available. Do not recover by copying individual skills.

## Local Development

To test a local checkout, run the two plugin commands from its root. If you
need a checkout first, include the clone and directory change.

```sh
git clone https://github.com/NenadBanjeglav/superpowers-architecture.git
cd superpowers-architecture
codex plugin marketplace add .
codex plugin add superpowers-architecture@superpowers-architecture
```

These commands require a checkout containing the new catalog. Confirm the
marketplace resolves to the intended source before refreshing an existing local
installation. Use a changed release version or the supported development
cachebuster flow for updated bytes, reinstall through Codex, and start a new
session. Do not manually patch installed cache files.

## Migrate from an Earlier Setup

- **Existing Codex plugin:** refresh the complete package from the intended
  marketplace. Verify the reported version and all 16 skills in a new session.
- **Standalone skills.sh copy:** install the Codex plugin, verify it loads, then
  remove only the obsolete Superpowers Architecture copies through your previous
  installation manager. Preserve unrelated and customized skills. This release
  does not delete user-level skill directories automatically.
- **Claude setup:** no Claude adapter is shipped. Use this package in Codex.
- **Older project workflow:** active legacy document gates migrate on entry under
  Autonomous. Historical approvals and unrelated constraints remain intact;
  Review-gated requires a new opt-in.
- **0.6.0 accepted-artifact edits:** 0.7.0 rejects resetting a Ready/Approved
  spec or plan to Draft, refreshing changed accepted content, and migrating
  changed accepted targets in place. Create a distinct Draft successor, review
  and accept it under policy, then select the compatible current spec/plan pair.
  Unchanged accepted refresh and historical readers remain supported. Foundation
  current-truth edits retain their candidate/apply/receipt workflow. Do not use
  an older helper to bypass the new write boundary.
- **0.7.0 generated outputs:** 0.7.1 rejects outputs targeting accepted artifacts,
  bound inputs, file aliases and unsafe workspace metadata. It also rejects
  foreign-checkout inputs and Foundation absence that contradicts the source spec.
  Valid generation, regeneration and existing v1/v2 formats remain supported.
- **Existing task progress** follows the [manual recovery steps](#recover-task-progress).
- **Old handoff:** `skills-install` is rejected without rewriting its envelope.
  Recreate the handoff from validated current artifacts using `installed` or
  `local-plugin-dir`, both referring to the complete Codex package. A Ready
  artifact cannot be received by a v1-only consumer.
- **Old project-setup invocation:** use `wayfinder`; the removed name has no alias.

## Phase Handoffs

Fresh-session mode requires exact same-checkout, plugin, ignored-artifact,
receipt, policy, constraint, and genuine user-owned task evidence. Neither a
nearby worktree nor a fork/subagent substitutes for that identity. If the host
cannot prove it, the workflow provides the canonical fallback and does not
launch. Same-session continuation follows the recorded Phase Mode.

See [Runtime Support](runtime-support.md) for observed capabilities and
[Release](release.md) for the evidence matrix and version-specific publication conditions.
