# Codex Tool Mapping

Superpowers Architecture supports the complete Codex plugin and is optimized
for GPT-6.3 Astra. Shared skills own workflow policy; this reference owns concrete
Codex capabilities. Inspect the active host schema rather than assuming a tool
exists or using a stale API shape.

## Tools and Instructions

Use the advertised shell/exec tool for local reads and commands, prefer rg for
searches, and use apply_patch for edits. Use an available web tool for browsing;
a shell HTTP client is a fallback. Invoke installed skills by their advertised
identity (typically superpowers-architecture:<canonical-name>), while shared
skill text keeps bare canonical names. Task tracking uses the host tool when
available or the workflow’s ignored progress record.

Read the applicable AGENTS.md hierarchy and higher-priority host instructions.
Load task-relevant owners; do not read unrelated subtrees just because their
documents exist. A plugin’s selected model is a user configuration choice, not
a model override enforced by plugin metadata.

## Model Selection

Use the active model-list and operation schemas. Apply the same rule to every
worker, reviewer, capability tier, retry and authorized phase handoff.

- **Explicit and available:** Preserve the exact selection. GPT-6.3 Astra maps
  to `gpt-6.3-astra` here. An explicit GPT-6 Astra selection maps to the
  distinct `gpt-6-astra` when offered. Require a permitted override or proven
  inheritance of the requested model. Respect isolation constraints.
- **Explicit but unavailable or unprovable:** Withhold the dispatch or launch.
  Report the mismatch and use only a permitted non-substituting fallback.
  Never drop the selection, switch models or trade quality for speed.
- **No explicit choice:** Inherit the permitted host default. Tiers describe
  task needs. They do not select a model or change reasoning effort.

Report the requested model and distinguish observed execution from a requested
override. For retries, improve evidence, diagnosis or decomposition first.

## Wayfinder Invocation

Invoke `wayfinder` natively for greenfield project inception or project-wide
reorientation. The shared skill owns discovery and Foundation policy; this
adapter only maps Codex capabilities. When the effective Approval Policy accepts
the current Foundation state, use the v2 phase-handoff envelope for
`phase: brainstorming` rather than carrying Wayfinder conversation history into
the new task.

## Host-Neutral Dispatch Adapter

Consume the request in [dispatch-contract.md](dispatch-contract.md). Multi-agent support must be present in the active tool schema; installations that expose it through configuration may require:

```toml
[features]
multi_agent = true
```

At dispatch time:

1. Verify the bounded `promptPath` and all `artifactPaths` against their physical roots as specified in the dispatch contract. Read the prompt. Do not append controller history.
2. Inspect the active `spawn_agent` schema. Discover available model overrides and context-fork values from that schema at use time.
3. Map `contextPolicy: isolated` to `fork_turns: "none"`. Map `inherited` only when explicitly requested. If the active schema cannot express no-history isolation, report the reduced guarantee or use the caller's deterministic fallback.
4. Use the requested role to form the bounded task name and pass the rendered prompt plus artifact paths. Do not substitute a phase handoff for a subagent dispatch.
5. Apply [model selection](#model-selection). Check the active tool permits the requested model and context together before spawning.
6. Realize `shared-checkout` in the current checkout, `read-only-review` through a read-only prompt plus post-dispatch Git-state verification, and `isolated-worktree` only through an available isolated-workspace mechanism.
7. Report the operation used, actual context policy, model behavior, workspace realization, and any reduced guarantee.

For isolation smoke evidence, place a unique token only in the controller conversation, write a different prompt token and artifact path into the bounded request, dispatch with `fork_turns: "none"`, and require the child to report the prompt token/path while confirming the controller-only token is unavailable.

Use the active agent-wait tool for spawned agents. A code-mode exec/wait cell
is a different operation; inspect its schema instead of assuming equivalent names.

## Environment Detection

Skills that create worktrees should detect their environment with read-only
git commands before proceeding:

```bash
GIT_DIR=$(cd "$(git rev-parse --git-dir)" 2>/dev/null && pwd -P)
GIT_COMMON=$(cd "$(git rev-parse --git-common-dir)" 2>/dev/null && pwd -P)
BRANCH=$(git branch --show-current)
```

- `GIT_DIR != GIT_COMMON` → already in a linked worktree (skip creation)
- `BRANCH` empty → detached HEAD (externally managed workspace)

See `using-git-worktrees` for submodule guards and workspace policy.

## Fresh phases

Only when preparing or receiving a fresh phase, load
[codex-handoff.md](codex-handoff.md) for launch, acknowledgement and fallback.
Without proof of host affinity do not launch.

## Codex App Finishing

By default, `finishing-a-development-branch` is summary-only on Codex. Confirm
current verification and exact review coverage, local docs guards, commits,
changes, and risks. Continue an already-authorized publication workflow after
its applicable checks.

Only push, merge, open a PR, or discard work when the user explicitly asks.
For those explicit requests, use normal git safety checks first, including
checking branch state, staged files, and whether the workspace is externally
managed or detached.
