import { spawnSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import {
  lstat,
  mkdir,
  open,
  readFile,
  realpath,
  rename,
  rm,
  rmdir,
  stat,
  writeFile,
} from 'node:fs/promises';
import { dirname, isAbsolute, join, resolve } from 'node:path';

import { readValidatedArtifactSnapshot } from './artifacts.mjs';
import { resolveApprovalPolicy } from './policy.mjs';
import { physicalFile, maskMarkdownFences, validateImplementationBinding } from './bindings.mjs';

const TASK_NUMBER = /^[1-9][0-9]*$/;
const PROGRESS_LINE = /^Task ([1-9][0-9]*): complete \(commits ([0-9a-f]{4,64})\.\.([0-9a-f]{4,64}), review (clean)\)$/;
const PROGRESS_HEADER = 'Plan: ';
const LOCK_RETRY_MS = 10;
const LOCK_TIMEOUT_MS = 5000;
const REVISION = /^sha256:[0-9a-f]{64}$/;
const SDD_BINDING_SCHEMA = 'superpowers-architecture-sdd-binding-v2';
const SDD_BINDING_KEYS = Object.freeze([
  'schema',
  'policy',
  'planPath',
  'planRevision',
  'specPath',
  'specRevision',
  'foundationManifestPath',
  'foundationBaseRevision',
  'foundationResultRevision',
  'foundationApplicationReceipt',
]);

function fail(message) {
  throw new Error(message);
}

function normalizeLf(text) {
  return text.replace(/\r\n?/g, '\n');
}

function resolveFrom(cwd, path) {
  return isAbsolute(path) ? resolve(path) : resolve(cwd, path);
}

function runGit(cwd, args) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8' });
  if (result.error) {
    fail(`Unable to run git ${args[0] ?? ''}: ${result.error.message}`);
  }
  if (result.status !== 0) {
    const detail = normalizeLf(result.stderr || result.stdout || '').trim();
    fail(`git ${args.join(' ')} failed in ${cwd}${detail ? `: ${detail}` : '.'}`);
  }
  return normalizeLf(result.stdout);
}

function requireTaskNumber(value) {
  const text = typeof value === 'number' ? String(value) : value;
  if (typeof text !== 'string' || !TASK_NUMBER.test(text)) {
    fail(`Task number must be a positive integer; received ${JSON.stringify(value)}.`);
  }
  const number = Number(text);
  if (!Number.isSafeInteger(number)) {
    fail(`Task number must be a positive integer; received ${JSON.stringify(value)}.`);
  }
  return number;
}

function requireRevision(value, label) {
  if (typeof value !== 'string' || value.length === 0 || /[\r\n\0]/.test(value)) {
    fail(`${label} must be a nonempty Git revision without control characters.`);
  }
  return value;
}

function resolveCommit(cwd, revision, label) {
  requireRevision(revision, label);
  return runGit(cwd, ['rev-parse', '--verify', `${revision}^{commit}`]).trim();
}

function validateCommitRange(cwd, baseRevision, headRevision) {
  const base = resolveCommit(cwd, baseRevision, 'Base revision');
  const head = resolveCommit(cwd, headRevision, 'Head revision');
  if (base === head) fail('Commit range must be nonempty; base and head resolve to the same commit.');
  if (runGit(cwd, ['merge-base', base, head]).trim() !== base) {
    fail(`Invalid commit range: base ${base} must be an ancestor of head ${head}.`);
  }
  return { base, head, range: `${base}..${head}` };
}

function trimSection(text) {
  return normalizeLf(text).replace(/\n+$/g, '');
}

function assertExactKeys(value, keys, subject) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(`${subject} must be an object.`);
  const actual = Object.keys(value);
  if (actual.length !== keys.length || actual.some((key, index) => key !== keys[index])) {
    fail(`${subject} must contain exactly these fields in this order: ${keys.join(', ')}.`);
  }
}

function assertRevision(value, subject) {
  if (!REVISION.test(value ?? '')) fail(`${subject} must be a complete lowercase sha256 revision.`);
}

async function readBinding(bindingPath) {
  let binding;
  try {
    binding = JSON.parse(await readFile(bindingPath, 'utf8'));
  } catch (error) {
    fail(`Unable to read SDD binding ${bindingPath}: ${error.message}`);
  }
  assertExactKeys(binding, SDD_BINDING_KEYS, 'SDD binding');
  if (binding.schema !== SDD_BINDING_SCHEMA) fail(`Unsupported SDD binding schema ${binding.schema ?? 'missing'}.`);
  return binding;
}

async function validateSddBinding({ cwd, bindingPath, expectedPlanPath }) {
  if (!bindingPath) return null;
  const root = await realpath(runGit(cwd, ['rev-parse', '--show-toplevel']).trim());
  const physicalBinding = await physicalFile(resolveFrom(cwd, bindingPath), root, 'SDD binding');
  const binding = await readBinding(physicalBinding);
  const policy = resolveApprovalPolicy(binding.policy);
  assertRevision(binding.planRevision, 'SDD planRevision');
  assertRevision(binding.specRevision, 'SDD specRevision');
  const planPath = await physicalFile(binding.planPath, root, 'SDD Implementation Plan');
  const specPath = await physicalFile(binding.specPath, root, 'SDD Design Spec');
  if (expectedPlanPath && planPath !== expectedPlanPath) fail(`SDD binding planPath ${planPath} differs from requested plan ${expectedPlanPath}.`);
  const plan = await readValidatedArtifactSnapshot({ path: planPath, artifactType: 'Implementation Plan', expectedRevision: binding.planRevision, policy });
  const spec = await readValidatedArtifactSnapshot({ path: specPath, artifactType: 'Design Spec', expectedRevision: binding.specRevision, policy });
  const planText = plan.text;
  validateImplementationBinding(plan, spec, binding);
  const foundationAll = binding.foundationManifestPath !== 'none';
  let foundation = null;
  if (foundationAll) {
    assertRevision(binding.foundationBaseRevision, 'SDD foundationBaseRevision');
    assertRevision(binding.foundationResultRevision, 'SDD foundationResultRevision');
    const manifestPath = await physicalFile(binding.foundationManifestPath, root, 'SDD Foundation manifest');
    const receiptPath = await physicalFile(binding.foundationApplicationReceipt, root, 'SDD Foundation Application Receipt');
    const { validateApprovedFoundation } = await import('./foundations.mjs');
    foundation = await validateApprovedFoundation({
      root,
      manifestPath,
      expectedRevision: binding.foundationResultRevision,
      receiptPath,
      specPath,
      expectedSpecRevision: binding.specRevision,
      expectedBaseRevision: binding.foundationBaseRevision,
      policy,
    });
  }
  return { path: physicalBinding, root, binding, policy, plan, planText, spec, foundation };
}

function renderBindingContext(validated) {
  if (!validated) return '';
  return [
    '## Bound Workflow Context',
    '',
    `Approval Policy: ${validated.policy}`,
    '',
    '```json',
    JSON.stringify(validated.binding, null, 2),
    '```',
    '',
  ].join('\n');
}

function findTaskLines(text, taskNumber) {
  const lines = normalizeLf(text).split('\n');
  const tasks = new Map();
  let active = null;
  let fence = null;

  for (const [index, line] of lines.entries()) {
    if (fence) {
      const closing = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
      if (closing && closing[1][0] === fence.character && closing[1].length >= fence.length) {
        fence = null;
      }
      continue;
    }

    const opening = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (opening) {
      fence = { character: opening[1][0], length: opening[1].length, line: index + 1 };
      continue;
    }

    const heading = line.match(/^ {0,3}(#{1,6})[ \t]+(.*)$/);
    if (!heading) continue;
    const level = heading[1].length;
    const isTask = /^Task(?:[ \t]|$)/.test(heading[2]);
    if (active && (isTask || level <= active.level)) {
      active.end = index;
      active = null;
    }
    if (isTask) {
      const match = heading[2].match(/^Task[ \t]+([1-9][0-9]*)(?=[ \t:]|$)/);
      if (!match) fail(`Invalid task heading at line ${index + 1}: ${line}. Use Task N with a positive integer ID.`);
      const task = requireTaskNumber(match[1]);
      if (tasks.has(task)) fail(`Duplicate Task ${task} at line ${index + 1}. Task IDs must be unique.`);
      active = { start: index, end: lines.length, level };
      tasks.set(task, active);
    }
  }
  if (fence) fail(`Unclosed code fence starting at line ${fence.line}; close it before extracting tasks.`);
  const selected = tasks.get(taskNumber);
  return selected ? lines.slice(selected.start, selected.end) : [];
}

function parseProgressText(text, path) {
  const entries = [];
  const unparsedLines = [];
  const tasks = new Set();
  const lines = normalizeLf(text).replace(/^\uFEFF/, '').split('\n');

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (line === '') continue;
    const match = line.match(PROGRESS_LINE);
    if (!match) {
      unparsedLines.push(line);
      continue;
    }
    const task = requireTaskNumber(match[1]);
    if (tasks.has(task)) {
      fail(`Duplicate progress entry for Task ${task} in ${path}.`);
    }
    tasks.add(task);
    entries.push({ task, base: match[2], head: match[3], review: match[4] });
  }

  return { entries: entries.sort((left, right) => left.task - right.task), unparsedLines };
}

function formatProgress(entries) {
  if (entries.length === 0) return '';
  return `${entries
    .sort((left, right) => left.task - right.task)
    .map(({ task, base, head, review }) => `Task ${task}: complete (commits ${base}..${head}, review ${review})`)
    .join('\n')}\n`;
}

async function acquireProgressLock(lockPath) {
  const startedAt = Date.now();
  while (true) {
    try {
      await mkdir(lockPath);
      return;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      if (Date.now() - startedAt >= LOCK_TIMEOUT_MS) {
        fail(`Timed out waiting for progress lock ${lockPath}. Remove it only after confirming no SDD writer is active.`);
      }
      await new Promise((resolveDelay) => setTimeout(resolveDelay, LOCK_RETRY_MS));
    }
  }
}

async function pathState(path) {
  try { return await lstat(path); } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

// A misplaced third argument can point at a binding even on an unbound call.
// Check standalone input only. Generated Markdown embeds the same JSON.
function looksLikeBinding(text) {
  if (!text.trimStart().startsWith('{')) return false;
  try {
    return JSON.parse(text.trimStart()).schema === SDD_BINDING_SCHEMA;
  } catch {
    // Preserve a damaged binding for recovery when its marker is still legible.
    return text.includes(SDD_BINDING_SCHEMA) && /"schema"\s*:/.test(text);
  }
}

async function assertOutputSafe(path, protectedPaths = []) {
  // Inspect every ancestor, including an existing symlink/junction above a new file.
  for (let directory = dirname(path); ; directory = dirname(directory)) {
    const state = await pathState(directory);
    if (state && (state.isSymbolicLink() || !state.isDirectory())) fail(`Output ancestor must be a physical directory: ${directory}.`);
    if (dirname(directory) === directory) break;
  }
  const state = await pathState(path);
  if (!state) return null;
  if (state.isSymbolicLink() || !state.isFile() || state.nlink > 1) fail(`Output must be an unlinked regular file: ${path}.`);
  const physical = await realpath(path);
  for (const { path: input, subject } of protectedPaths) {
    const inputState = await stat(input);
    if (physical === await realpath(input) || (state.dev === inputState.dev && state.ino === inputState.ino)) {
      fail(`Output must not overwrite ${subject}: ${input}.`);
    }
  }
  const contents = await readFile(path, 'utf8');
  if (looksLikeBinding(contents)) {
    fail(`Output must not overwrite an SDD binding: ${path}. Supply a separate output path before the binding file.`);
  }
  const text = maskMarkdownFences(contents);
  if (/^\s*\*\*(?:Artifact Type|Status|Revision|Approved Revision|Approved At):/m.test(text)) {
    fail(`Output must not overwrite a managed or malformed lifecycle artifact: ${path}.`);
  }
  return state;
}

function protectedInputs(validated, extra = []) {
  if (!validated) return extra.map((path) => ({ path, subject: 'protected input' }));
  const { root, path, plan, spec, foundation } = validated;
  return [...new Set([...extra, path, plan.path, spec.path, ...(foundation ? [
    foundation.manifestPath, foundation.applicationReceiptPath,
    ...foundation.files.map((file) => resolve(root, file)),
  ] : [])])].map((input) => ({ path: input, subject: input === path ? 'the SDD binding' : 'protected input' }));
}

async function writeGeneratedOutput(path, output, protectedPaths = []) {
  await assertOutputSafe(path, protectedPaths);
  await mkdir(dirname(path), { recursive: true });
  const temporaryPath = `${path}.tmp-${process.pid}-${randomUUID()}`;
  let created = false;
  try {
    const file = await open(temporaryPath, 'wx');
    created = true;
    try { await file.writeFile(output, 'utf8'); } finally { await file.close(); }
    await assertOutputSafe(path, protectedPaths);
    await rename(temporaryPath, path);
  } finally {
    if (created) await rm(temporaryPath, { force: true });
  }
}

export async function resolveSddWorkspace({ cwd = process.cwd() } = {}) {
  const root = await realpath(runGit(cwd, ['rev-parse', '--show-toplevel']).trim());
  const workspace = resolve(root, '.superpowers', 'sdd');
  const metadata = join(workspace, '.gitignore');
  const existing = await assertOutputSafe(metadata);
  if (existing) {
    if (normalizeLf(await readFile(metadata, 'utf8')) !== '*\n') fail(`Incompatible SDD workspace metadata at ${metadata}; preserve and reconcile it before retrying.`);
    return workspace;
  }
  await mkdir(workspace, { recursive: true });
  await assertOutputSafe(metadata);
  try { await writeFile(metadata, '*\n', { encoding: 'utf8', flag: 'wx' }); } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    // Another cooperative caller may have initialized the same workspace.
    await assertOutputSafe(metadata);
    if (normalizeLf(await readFile(metadata, 'utf8')) !== '*\n') fail(`Incompatible SDD workspace metadata at ${metadata}.`);
  }
  return workspace;
}

export async function extractTaskBrief({
  cwd = process.cwd(),
  planFile,
  taskNumber,
  outFile,
  bindingPath,
}) {
  const task = requireTaskNumber(taskNumber);
  if (typeof planFile !== 'string' || planFile.length === 0) {
    fail('Plan file is required.');
  }
  const planPath = resolveFrom(cwd, planFile);
  const validatedBinding = await validateSddBinding({ cwd, bindingPath, expectedPlanPath: planPath });
  let planText = validatedBinding?.planText;
  if (planText === undefined) {
    try {
      planText = await readFile(planPath, 'utf8');
    } catch (error) {
      fail(`Unable to read plan file ${planPath}: ${error.message}`);
    }
  }

  const lines = findTaskLines(planText, task);
  if (lines.length === 0) {
    fail(`Task ${task} was not found in ${planPath}; fenced headings are ignored.`);
  }

  const outputPath = outFile
    ? resolveFrom(cwd, outFile)
    : join(await resolveSddWorkspace({ cwd }), `task-${task}-brief.md`);
  const taskText = lines.join('\n').endsWith('\n') ? lines.join('\n') : `${lines.join('\n')}\n`;
  const output = `${renderBindingContext(validatedBinding)}${taskText}`;
  await writeGeneratedOutput(outputPath, output, protectedInputs(validatedBinding, [planPath]));
  return { path: outputPath, lineCount: lines.length, bound: Boolean(validatedBinding), policy: validatedBinding?.policy ?? null };
}

export async function createReviewPackage({
  cwd = process.cwd(),
  baseRevision,
  headRevision,
  outFile,
  bindingPath,
}) {
  const validatedBinding = await validateSddBinding({ cwd, bindingPath });
  if (outFile) await assertOutputSafe(resolveFrom(cwd, outFile), protectedInputs(validatedBinding));
  const { base, head, range } = validateCommitRange(cwd, baseRevision, headRevision);
  const baseShort = runGit(cwd, ['rev-parse', '--short', base]).trim();
  const headShort = runGit(cwd, ['rev-parse', '--short', head]).trim();
  const commitText = trimSection(runGit(cwd, ['log', '--oneline', range]));
  const statText = trimSection(runGit(cwd, ['diff', '--stat', range]));
  const diffText = trimSection(runGit(cwd, ['diff', '-U10', range]));
  const commitCount = Number(runGit(cwd, ['rev-list', '--count', range]).trim());
  const outputPath = outFile
    ? resolveFrom(cwd, outFile)
    : join(await resolveSddWorkspace({ cwd }), `review-${baseShort}..${headShort}.diff`);
  const output = [
    `# Review package: ${base}..${head}`,
    '',
    ...(validatedBinding ? [renderBindingContext(validatedBinding).trimEnd(), ''] : []),
    '## Commits',
    commitText,
    '',
    '## Files changed',
    statText,
    '',
    '## Diff',
    diffText,
    '',
  ].join('\n');

  await writeGeneratedOutput(outputPath, output, protectedInputs(validatedBinding));
  return { path: outputPath, commitCount, byteCount: Buffer.byteLength(output, 'utf8'), bound: Boolean(validatedBinding), policy: validatedBinding?.policy ?? null };
}

async function progressContext({ cwd, bindingPath }) {
  if (!bindingPath) fail('Progress requires an exact plan binding. Supply --binding FILE; preserve legacy progress.md and reconcile it manually against the accepted plan.');
  const validated = await validateSddBinding({ cwd, bindingPath });
  const identity = { planPath: validated.plan.path, planRevision: validated.plan.revision };
  const key = createHash('sha256').update(JSON.stringify(identity)).digest('hex');
  const workspace = await resolveSddWorkspace({ cwd });
  return { validated, identity, path: join(workspace, 'progress', `${key}.md`) };
}

function requirePlanTask(validated, task) {
  if (findTaskLines(validated.planText, task).length === 0) {
    fail(`Task ${task} was not found in bound plan ${validated.plan.path}; fenced headings are ignored.`);
  }
}

async function readBoundProgress(context) {
  const { validated, identity, path } = context;
  const state = await assertOutputSafe(path, protectedInputs(validated));
  if (!state) return { path, ...identity, entries: [], unparsedLines: [] };
  const [header, ...lines] = normalizeLf(await readFile(path, 'utf8')).split('\n');
  let recorded;
  try { recorded = JSON.parse(header.slice(PROGRESS_HEADER.length)); } catch { /* diagnosed below */ }
  if (!header.startsWith(PROGRESS_HEADER) || !recorded || Object.keys(recorded).length !== 2
      || recorded.planPath !== identity.planPath || recorded.planRevision !== identity.planRevision) {
    fail(`Progress ledger identity/header mismatch at ${path}; expected ${JSON.stringify(identity)}. Preserve the file and reconcile recovery evidence; never reset it.`);
  }
  const parsed = parseProgressText(lines.join('\n'), path);
  for (const entry of parsed.entries) {
    requirePlanTask(validated, entry.task);
    validateCommitRange(validated.root, entry.base, entry.head);
  }
  return { path, ...identity, ...parsed };
}

export async function readProgress({ cwd = process.cwd(), bindingPath } = {}) {
  return readBoundProgress(await progressContext({ cwd, bindingPath }));
}

export async function markProgressComplete({
  cwd = process.cwd(),
  task,
  baseRevision,
  headRevision,
  review,
  bindingPath,
}) {
  const taskNumber = requireTaskNumber(task);
  if (review !== 'clean') fail('Review must be exactly "clean" before a task can be marked complete.');
  const initial = await progressContext({ cwd, bindingPath });
  requirePlanTask(initial.validated, taskNumber);
  const { base, head } = validateCommitRange(cwd, baseRevision, headRevision);
  const entry = { task: taskNumber, base, head, review };
  const { path } = initial;
  await assertOutputSafe(path, protectedInputs(initial.validated));
  await mkdir(dirname(path), { recursive: true });
  const lockPath = `${path}.lock`;
  await acquireProgressLock(lockPath);
  try {
    const revalidate = async () => {
      const current = await progressContext({ cwd, bindingPath });
      if (current.path !== path || current.validated.path !== initial.validated.path
          || JSON.stringify(current.validated.binding) !== JSON.stringify(initial.validated.binding)) {
        fail('Progress binding changed while completing the task; preserve state and retry with the selected exact plan.');
      }
      return current;
    };
    const context = await revalidate();
    const current = await readBoundProgress(context);
    if (current.unparsedLines.length > 0) {
      fail(`Legacy or unrecognized progress entries exist in ${path}; refusing to replace the ledger. Read and reconcile that recovery state first.`);
    }
    const entries = current.entries.filter(({ task: existingTask }) => existingTask !== taskNumber);
    entries.push(entry);
    const checked = await revalidate();
    await writeGeneratedOutput(path, `${PROGRESS_HEADER}${JSON.stringify(checked.identity)}\n${formatProgress(entries)}`, protectedInputs(checked.validated));
    return { path, ...checked.identity, entry, entries: entries.sort((left, right) => left.task - right.task) };
  } finally {
    await rmdir(lockPath);
  }
}
