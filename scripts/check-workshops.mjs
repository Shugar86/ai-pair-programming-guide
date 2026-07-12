import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, cp } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function checkFirstWin() {
  const directory = path.join(root, 'examples', 'first-win');
  const [russianHtml, englishHtml, script, styles] = await Promise.all([
    readFile(path.join(directory, 'index.html'), 'utf8'),
    readFile(path.join(directory, 'index.en.html'), 'utf8'),
    readFile(path.join(directory, 'app.js'), 'utf8'),
    readFile(path.join(directory, 'styles.css'), 'utf8'),
  ]);

  for (const [html, language, label] of [
    [russianHtml, 'ru', 'Показать приветствие'],
    [englishHtml, 'en', 'Show greeting'],
  ]) {
    assert.match(html, new RegExp(`<html lang="${language}">`));
    assert.ok(html.includes(`>${label}</button>`));
    assert.ok(html.includes('id="greeting-form"'));
    assert.ok(html.includes('id="name"'));
    assert.ok(html.includes('id="result"'));
    assert.ok(html.includes('href="styles.css"'));
    assert.ok(html.includes('src="app.js"'));
  }
  assert.ok(styles.includes('.card'));
  assert.ok(styles.includes(':focus-visible'));

  for (const [language, name, expected] of [
    ['ru', 'Аня', 'Рад знакомству, Аня!'],
    ['en', 'Sam', 'Nice to meet you, Sam!'],
    ['ru', '   ', 'Можно и без имени. Всё равно привет!'],
  ]) {
    let submit;
    let prevented = false;
    const form = {
      addEventListener(event, callback) {
        assert.equal(event, 'submit');
        submit = callback;
      },
    };
    const nameInput = { value: name };
    const result = { textContent: '' };
    const elements = new Map([
      ['#greeting-form', form],
      ['#name', nameInput],
      ['#result', result],
    ]);
    const document = {
      documentElement: { lang: language },
      querySelector(selector) {
        return elements.get(selector);
      },
    };

    vm.runInNewContext(script, { document });
    assert.equal(typeof submit, 'function');
    submit({ preventDefault: () => (prevented = true) });
    assert.equal(prevented, true);
    assert.equal(result.textContent, expected);
  }
}

function runNpm(cwd, args) {
  return spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
    cwd,
    encoding: 'utf8',
  });
}

async function checkFixtureLifecycle() {
  const temporaryRoot = await mkdtemp(path.join(os.tmpdir(), 'agent-guide-workshop-'));
  const fixture = path.join(temporaryRoot, 'fixture');

  try {
    await cp(path.join(root, 'examples', 'fixture'), fixture, { recursive: true });

    const baseline = runNpm(fixture, ['test']);
    assert.equal(baseline.status, 0, baseline.stdout + baseline.stderr);

    const reset = runNpm(fixture, ['run', 'workshop:reset']);
    assert.equal(reset.status, 0, reset.stdout + reset.stderr);

    const expectedRed = runNpm(fixture, ['test']);
    assert.notEqual(expectedRed.status, 0, 'workshop reset should make tests red');
    assert.match(expectedRed.stdout + expectedRed.stderr, /\bfail 2\b/);

    const restore = runNpm(fixture, ['run', 'workshop:solution']);
    assert.equal(restore.status, 0, restore.stdout + restore.stderr);

    const expectedGreen = runNpm(fixture, ['test']);
    assert.equal(expectedGreen.status, 0, expectedGreen.stdout + expectedGreen.stderr);

    const [work, solution] = await Promise.all([
      readFile(path.join(fixture, 'work', 'create-order.js'), 'utf8'),
      readFile(path.join(fixture, 'after', 'create-order.js'), 'utf8'),
    ]);
    assert.equal(work, solution);
  } finally {
    await rm(temporaryRoot, { recursive: true, force: true });
  }
}

await checkFirstWin();
await checkFixtureLifecycle();
console.log('Workshop checks passed: first-win interaction and fixture red/green lifecycle.');
