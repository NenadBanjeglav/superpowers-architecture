# Superpowers Architecture

**Architecture-first Superpowers for Codex, optimized for GPT-6.3 Astra.**

Use Superpowers Architecture to take a project from an initial design through
planning, implementation, code review and verification. It records why an
interface exists, which consumers rely on it and what the tests must prove.
Autonomous mode is the default.

[**0.9.0 in development**](CHANGELOG.md#090--unreleased) makes
[reuse decisions](docs/workflow.md#reuse-across-features) explicit. When a
shared rule changes, the plan names the affected callers and how to check
them. Features can keep different behavior where their responsibilities differ.

The latest published version is [0.8.0](CHANGELOG.md#080--2026-12-29).

The complete Codex plugin is the only supported package. It includes all
16 skills, shared Node.js operations, and startup hooks. Claude, standalone
skills.sh installation, and npm distribution are unsupported.

## Install

Use Node.js 20+ and a Codex client with plugin support. Select GPT-6.3 Astra
in Codex. For an existing pinned installation, follow the
[upgrade steps](docs/installation.md#upgrade-a-pinned-git-installation).

```sh
codex plugin marketplace add NenadBanjeglav/superpowers-architecture --ref v0.8.0
codex plugin add superpowers-architecture@superpowers-architecture
```

Start a new Codex session. Review and trust this plugin's startup hook through
Codex's hook controls when prompted. See [Installation](docs/installation.md)
for local development, upgrades, and migration.

**Upgrading from 0.7.1 or earlier?** Both `sdd progress read` and
`sdd progress complete` now require `--binding FILE`. Keep your old
`.superpowers/sdd/progress.md` for [manual recovery](docs/installation.md#recover-task-progress).
A new plan path or revision starts with an empty ledger.

## Start Working

Start each task by explicitly loading the entry skill:

```text
$superpowers-architecture:using-superpowers
```

**Runtime limits.** Invoke the entry skill again after resuming, clearing or
compacting context. Automatic startup failed in the Windows 0.6.0 check.
For 0.8.0, automatic delivery, full installed workflows, host-enforced isolation,
fresh-task identity, checkout/plugin/receipt matching and fallback, WSL and
native Unix remain unverified. Two Windows file-symlink tests were skipped.
See [verification and known limits](docs/runtime-support.md#080-verification-status).

For a new project or a change in project direction:

```text
Use wayfinder to establish the Agentic Foundation for my project.
```

For one bounded feature in an established project:

```text
Use brainstorming to design <outcome>, then carry it through implementation and verification.
```

For a read-only architecture assessment, use `improve-codebase-architecture`.
For implementation review against accepted requirements, use `requesting-code-review`.
For a regression, start with `systematic-debugging`. A read-only explanation
does not create unsolicited design artifacts.

## The Workflow

1. **Wayfinder** establishes or resumes a documentation-only Agentic Foundation:
   project direction, architecture, a Blueprint, and a traceable roadmap.
2. **Brainstorming** designs one bounded outcome, records architecture decisions,
   and reviews any durable documentation changes together.
3. **Planning** binds an actionable implementation plan to the exact accepted
   design and, when applicable, the resulting Foundation and application receipt.
4. **Implementation** follows TDD, preserves the chosen module interfaces and
   seams, and resolves task review findings.
5. **Finishing** verifies acceptance, confirms one final whole-branch review,
   and reports the actual result and Git state.

A single Architecture Conformance rubric follows modules, interfaces, seams,
adapters, data flow, depth, locality, leverage, and public test surfaces through
every phase.

Designs use evidence of current consumers and data obligations. Plans name what
to **add, replace, remove, and defer**. Both execution paths checkpoint unexpected
complexity through **Simplify, Replace, Defer, or Revise**. Reviews check stage
appropriateness, obsolete code/tests, complexity budgets, and temporary cleanup.

> Historical artifacts are immutable records of past decisions. They do not make past runtime behavior permanently binding. Only the current policy-accepted artifact defines the active product contract.

Ready/Approved specs and plans stay immutable, including unused artifacts.
Revisions use new reviewed successors with explicit retirement and replacement.
Compatibility needs a real consumer, durable data, a support window, an expiration
condition, and evidence that reset/reseed is insufficient. Unknown data or users
do not grant reset authority. See [Workflow](docs/workflow.md) and the
[changelog](CHANGELOG.md).

## Autonomous by Default

Once the goal and constraints are understood, Codex handles in-scope design,
plan, implementation, test, documentation, and review repairs without repeated
document approvals. Existing projects migrate active legacy approval gates
narrowly and transactionally on their next workflow entry. Their goals,
constraints, user work, Phase Mode, and immutable decision history are preserved.

- **Draft:** incomplete or changed; never executable.
- **Ready:** internally reviewed for the exact revision; no human approval claim.
- **Approved:** genuinely approved by a person for that exact revision.

Autonomous accepts Ready or Approved. **Review-gated** requires a new explicit
opt-in and accepts Approved only. Legacy v1 consumers remain strict and cannot
consume Ready.

Approval Policy and **Phase Mode** are independent. Same-session mode rereads
current artifacts from disk. Automated fresh-session mode requires a genuine
user-owned task in the exact same checkout with verified plugin and artifact
bindings. If the host cannot prove that, it uses the recorded fallback.
A subagent, fork, or copied artifact cannot substitute.

Push, merge, PR creation, deployment, publication, messages to others, and
destructive actions require user authorization. Existing authorization is
preserved; the workflow does not ask for it again at every phase.

## What Changed for Astra

Version 0.8.0 loads fresh-session instructions only for handoffs. Each
worker receives one task, the global constraints and absolute paths to its
policy and project inputs. Reviewers can inspect relevant unchanged helpers
when a change depends on them.

The Codex adapter preserves explicit model choices for workers, reviewers and
retries. If it cannot verify a choice, it reports the gap and withholds dispatch.
Without a selection, it inherits the permitted host default.

The modeled instructions for subagent-driven development shrank by **15%**
compared with the local pre-optimization baseline. This measures the UTF-8
size of the files a controller would read. [Runtime Support](docs/runtime-support.md#080-verification-status)
explains the comparison and its limits.

## Local Project Documentation

Wayfinder gives current truth one owner, links Blueprint requirements to roadmap
outcomes, and preserves an append-only Decision Ledger. The Foundation exists
in deliberate downstream projects, not inside this plugin repository.

Generated specs, plans, reviews, Foundation candidates, migration records, and
verification beneath `docs/superpowers/` remain ignored and unstaged unless
you request otherwise.

## Documentation

- [Installation and migration](docs/installation.md)
- [Workflow](docs/workflow.md)
- [Design Understanding](docs/design-understanding.md)
- [Architecture Review](docs/architecture-review.md)
- [Runtime Support](docs/runtime-support.md)
- [Release Contract](docs/release.md)
- [Changelog](CHANGELOG.md)

## Attribution

Adapted from [obra/superpowers](https://github.com/obra/superpowers) and
[mattpocock/skills](https://github.com/mattpocock/skills), with MIT attribution
in [NOTICE.md](NOTICE.md) and [LICENSE](LICENSE). This project is independent
and is not officially affiliated with OpenAI or either upstream project.
