#!/usr/bin/env node

import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const script = resolve('skills/kitchen-pass/scripts/same-patch.sh');
const repo = mkdtempSync(join(tmpdir(), 'same-patch-'));
const env = {
  ...process.env,
  GIT_CONFIG_GLOBAL: '/dev/null',
  GIT_CONFIG_SYSTEM: '/dev/null',
  GIT_AUTHOR_NAME: 'test',
  GIT_AUTHOR_EMAIL: 'test@example.com',
  GIT_COMMITTER_NAME: 'test',
  GIT_COMMITTER_EMAIL: 'test@example.com',
};

const git = (...args) => execFileSync('git', args, { cwd: repo, env, encoding: 'utf8', stdio: 'pipe' }).trim();
const write = (file, text) => writeFileSync(join(repo, file), text);
const commit = (message) => {
  git('add', '-A');
  git('commit', '-q', '-m', message);
  return git('rev-parse', 'HEAD');
};
const samePatch = (...args) => spawnSync('bash', [script, ...args, 'main'], { cwd: repo, env, encoding: 'utf8' });
const refuses = (head, reason) => {
  const result = samePatch(tasted, head);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, reason);
};

let tasted;
try {
  git('init', '-q', '-b', 'main');
  write('app.py', 'if ready:\n    run()\n');
  write('notes.txt', 'one\n');
  commit('base');

  git('switch', '-q', '-c', 'job');
  write('app.py', 'if ready:\n    run()\n    report()\n');
  tasted = commit('job');

  git('switch', '-q', 'main');
  write('notes.txt', 'one\ntwo\n');
  commit('main moves');

  git('switch', '-q', 'job');
  git('merge', '-q', '--no-edit', 'main');
  const synced = git('rev-parse', 'HEAD');
  const ok = samePatch(tasted, synced);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, new RegExp(`^Same patch: ${tasted} -> ${synced} `));

  write('app.py', 'if ready:\n    run()\nreport()\n');
  refuses(commit('reindent after the verdict'), /clean sync/);

  git('reset', '-q', '--hard', synced);
  write('app.py', 'if ready:\n    run()\n    report()\n    report()\n');
  refuses(commit('edit after the verdict'), /patch changed/);

  git('switch', '-q', 'main');
  write('app.py', 'if ready:\n    run()\n    stop()\n');
  commit('main conflicts');
  git('switch', '-q', 'job');
  git('reset', '-q', '--hard', tasted);
  assert.notEqual(spawnSync('git', ['merge', 'main'], { cwd: repo, env }).status, 0);
  write('app.py', 'if ready:\n    run()\n    report()\n    stop()\n');
  refuses(commit('resolved by hand'), /patch changed|by hand/);

  assert.equal(samePatch(tasted, 'missing').status, 128);
} finally {
  rmSync(repo, { recursive: true, force: true });
}

console.log('same-patch self-test passed.');
