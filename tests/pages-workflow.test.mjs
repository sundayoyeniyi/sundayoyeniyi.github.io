import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Evaluator, Lexer, Parser, data } from '@actions/expressions';
import { parse } from 'yaml';

const workflow = parse(readFileSync(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8'));
const upload = workflow.jobs.validate.steps.find(step => step.uses?.startsWith('actions/upload-pages-artifact@'));
const deploy = workflow.jobs.deploy.steps.find(step => step.uses?.startsWith('actions/deploy-pages@'));
const headScript = fileURLToPath(new URL('../scripts/check-deployment-head.mjs', import.meta.url));

function evaluate(expression, context, previousStepsSucceeded = true) {
  const success = {
    name: 'success', minArgs: 0, maxArgs: 0,
    call: () => new data.BooleanData(previousStepsSucceeded),
  };
  const tokens = new Lexer(expression).lex().tokens;
  const tree = new Parser(tokens, Object.keys(context), [success]).parse();
  const values = JSON.parse(JSON.stringify(context), data.reviver);
  const result = new Evaluator(tree, values, new Map([['success', success]])).evaluate();
  assert.equal(result.kind, data.Kind.Boolean);
  return result.value;
}

function allowed({ event = 'push', ref = 'refs/heads/master', enabled = 'true', build = 'success' } = {}) {
  const context = {
    github: { event_name: event, ref },
    vars: { PAGES_DEPLOY_ENABLED: enabled },
    needs: { validate: { result: build } },
  };
  return [evaluate(upload.if, context, build === 'success'), evaluate(workflow.jobs.deploy.if, context)];
}

test('actual workflow gates reject PRs, failed validation, disabled publishing, and non-default refs', () => {
  assert.deepEqual(allowed(), [true, true]);
  assert.deepEqual(allowed({ event: 'workflow_dispatch' }), [true, true]);
  for (const options of [
    { event: 'pull_request' },
    { ref: 'refs/pull/22/merge' },
    { ref: 'refs/heads/feature' },
    { enabled: '' },
    { enabled: 'false' },
    { build: 'failure' },
    { build: 'cancelled' },
  ]) {
    assert.deepEqual(allowed(options), [false, false], JSON.stringify(options));
  }
  assert.equal(workflow.jobs.deploy.needs, 'validate');
  assert.equal(upload.with.path, 'dist');
  assert.deepEqual(workflow.permissions, { contents: 'read' });
  assert.equal(workflow.jobs.deploy.permissions.pages, 'write');
  assert.equal(workflow.jobs.deploy.permissions['id-token'], 'write');
  assert.equal(workflow.jobs.deploy.concurrency['cancel-in-progress'], false);
});

test('a superseded successful run skips deployment even when the newer head fails validation', (t) => {
  const directory = mkdtempSync(join(tmpdir(), 'pages-guard-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const older = 'a'.repeat(40);
  const newer = 'b'.repeat(40);
  const output = join(directory, 'stale-output');
  const summary = join(directory, 'stale-summary');

  assert.deepEqual(allowed(), [true, true]);
  assert.deepEqual(allowed({ build: 'failure' }), [false, false]);
  const stale = spawnSync(process.execPath, [headScript, older, newer], {
    encoding: 'utf8', env: { ...process.env, GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary },
  });
  assert.equal(stale.status, 0, stale.stderr);
  assert.match(stale.stdout, /Superseded revision.*Deployment skipped/);
  assert.match(readFileSync(summary, 'utf8'), /superseded revision/);
  assert.equal(readFileSync(output, 'utf8'), 'current=false\n');
  assert.equal(evaluate(deploy.if, { steps: { head: { outputs: { current: 'false' } } } }), false);

  const current = spawnSync(process.execPath, [headScript, newer, newer], {
    encoding: 'utf8', env: { ...process.env, GITHUB_OUTPUT: join(directory, 'current-output'), GITHUB_STEP_SUMMARY: summary },
  });
  assert.equal(current.status, 0, current.stderr);
  assert.equal(readFileSync(join(directory, 'current-output'), 'utf8'), 'current=true\n');
  assert.equal(evaluate(deploy.if, { steps: { head: { outputs: { current: 'true' } } } }), true);
});
