import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const ignored = new Set(['.git', 'node_modules']);
const failures = [];

function walk(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  return entries.flatMap((entry) => {
    if (ignored.has(entry.name)) return [];
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(absolute) : [absolute];
  });
}

function relative(file) {
  return path.relative(root, file).split(path.sep).join('/');
}

function proseFor(markdown) {
  let inFence = false;
  const lines = [];
  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) lines.push(line);
  }
  return lines.join('\n');
}

function portableSlug(value) {
  return value
    .trim()
    .toLocaleLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s+/g, '-');
}

function anchorsFor(markdown) {
  const counts = new Map();
  const anchors = new Set();
  for (const line of proseFor(markdown).split('\n')) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*$/);
    if (!match) continue;
    const base = portableSlug(match[1]);
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    anchors.add(seen === 0 ? base : `${base}-${seen}`);
  }
  return anchors;
}

const markdownFiles = walk(root).filter((file) => file.endsWith('.md'));
const markdownByPath = new Map(
  markdownFiles.map((file) => [file, fs.readFileSync(file, 'utf8')]),
);

const textFiles = walk(root).filter((file) => {
  const name = path.basename(file);
  return (
    ['.gitignore', '.nvmrc'].includes(name) ||
    ['.md', '.mjs', '.js', '.json', '.yml', '.yaml'].includes(path.extname(file))
  );
});
for (const file of textFiles) {
  const contents = fs.readFileSync(file, 'utf8');
  if (/[ \t]+$/m.test(contents)) {
    failures.push(`${relative(file)}: contains trailing whitespace`);
  }
  if (!contents.endsWith('\n')) {
    failures.push(`${relative(file)}: missing final newline`);
  } else if (contents.endsWith('\n\n')) {
    failures.push(`${relative(file)}: contains a blank line at end of file`);
  }
}

for (const [file, markdown] of markdownByPath) {
  const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of proseFor(markdown).matchAll(linkPattern)) {
    const raw = match[1].trim().replace(/^<|>$/g, '');
    if (/^(https?:|mailto:)/.test(raw)) continue;

    const [rawTarget, rawAnchor] = raw.split('#', 2);
    const target = rawTarget
      ? path.resolve(path.dirname(file), decodeURIComponent(rawTarget))
      : file;

    if (!fs.existsSync(target)) {
      failures.push(`${relative(file)}: missing local link target ${raw}`);
      continue;
    }

    if (rawAnchor && fs.statSync(target).isFile() && target.endsWith('.md')) {
      const targetMarkdown = markdownByPath.get(target) ?? fs.readFileSync(target, 'utf8');
      const anchor = decodeURIComponent(rawAnchor).toLocaleLowerCase();
      if (!anchorsFor(targetMarkdown).has(anchor)) {
        failures.push(`${relative(file)}: missing anchor #${rawAnchor} in ${relative(target)}`);
      }
    }
  }
}

for (const [file, markdown] of markdownByPath) {
  for (const match of markdown.matchAll(/^\s*-\s+uses:\s*([^\s#]+)/gm)) {
    if (!/@[0-9a-f]{40}$/.test(match[1])) {
      failures.push(`${relative(file)}: copy-paste action is not pinned to a commit: ${match[1]}`);
    }
  }
}

const englishDocs = markdownFiles.filter((file) => relative(file).startsWith('docs/en/'));
const mirrorPairs = [];
for (const english of englishDocs) {
  const russian = path.join(root, relative(english).replace(/^docs\/en\//, 'docs/'));
  if (!fs.existsSync(russian)) {
    failures.push(`${relative(english)}: missing Russian mirror ${relative(russian)}`);
  } else {
    mirrorPairs.push([english, russian]);
  }
}

const russianDocs = markdownFiles.filter((file) => {
  const name = relative(file);
  return name.startsWith('docs/') && !name.startsWith('docs/en/');
});
for (const russian of russianDocs) {
  const english = path.join(root, relative(russian).replace(/^docs\//, 'docs/en/'));
  if (!fs.existsSync(english)) {
    failures.push(`${relative(russian)}: missing English mirror ${relative(english)}`);
  }
}

const englishTemplates = markdownFiles.filter((file) => {
  const name = relative(file);
  return name.startsWith('templates/') && !name.endsWith('.ru.md');
});
for (const english of englishTemplates) {
  const russian = english.replace(/\.md$/, '.ru.md');
  if (!fs.existsSync(russian)) {
    failures.push(`${relative(english)}: missing Russian mirror ${relative(russian)}`);
  } else {
    mirrorPairs.push([english, russian]);
  }
}

for (const [englishName, russianName] of [
  ['README.md', 'README.ru.md'],
  ['CONTRIBUTING.md', 'CONTRIBUTING.ru.md'],
  ['QUALITY.md', 'QUALITY.ru.md'],
  ['SECURITY.md', 'SECURITY.ru.md'],
]) {
  const english = path.join(root, englishName);
  const russian = path.join(root, russianName);
  if (!fs.existsSync(english) || !fs.existsSync(russian)) {
    failures.push(`${englishName}: missing root language mirror ${russianName}`);
  } else {
    mirrorPairs.push([english, russian]);
  }
}

for (const [english, russian] of mirrorPairs) {
  const englishMarkdown = markdownByPath.get(english);
  const russianMarkdown = markdownByPath.get(russian);
  for (const [file, markdown] of [
    [english, englishMarkdown],
    [russian, russianMarkdown],
  ]) {
    if (!markdown.includes('English') || !markdown.includes('Русский')) {
      failures.push(`${relative(file)}: missing language switch`);
    }
  }

  const englishHeadings = proseFor(englishMarkdown).match(/^#{1,6}\s+/gm)?.length ?? 0;
  const russianHeadings = proseFor(russianMarkdown).match(/^#{1,6}\s+/gm)?.length ?? 0;
  if (englishHeadings !== russianHeadings) {
    failures.push(
      `${relative(english)}: heading count ${englishHeadings} differs from ${relative(russian)} (${russianHeadings})`,
    );
  }

  const englishFences = englishMarkdown.match(/^\s*(```|~~~)/gm)?.length ?? 0;
  const russianFences = russianMarkdown.match(/^\s*(```|~~~)/gm)?.length ?? 0;
  if (englishFences % 2 !== 0 || russianFences % 2 !== 0) {
    failures.push(`${relative(english)}: unbalanced fenced code block in a language mirror`);
  } else if (englishFences !== russianFences) {
    failures.push(
      `${relative(english)}: code-fence count ${englishFences} differs from ${relative(russian)} (${russianFences})`,
    );
  }
}

const unsafePatterns = [
  [/git reset --hard/, 'destructive Git reset'],
  [/rm -rf node_modules package-lock\.json/, 'lockfile deletion'],
  [/actions\/checkout@v4/, 'stale checkout action'],
  [/actions\/setup-node@v4/, 'stale setup-node action'],
  [/node-version:\s*['\"]?20\b/, 'EOL Node.js 20'],
  [/Django 4\.2/, 'EOL Django 4.2'],
  [/React 18/, 'stale React 18 default'],
  [/Next\.js 14/, 'stale Next.js 14 default'],
];

for (const [file, markdown] of markdownByPath) {
  const name = relative(file);
  if (!name.startsWith('docs/') && !name.startsWith('templates/')) continue;
  for (const [pattern, description] of unsafePatterns) {
    if (pattern.test(markdown)) {
      failures.push(`${name}: contains ${description}`);
    }
  }
}

const volatilePairs = [
  ['docs/en/05-environments.md', 'docs/05-environments.md'],
  ['docs/en/12-setup.md', 'docs/12-setup.md'],
  ['docs/en/14-ide-cli-workflow.md', 'docs/14-ide-cli-workflow.md'],
  ['docs/en/17-future.md', 'docs/17-future.md'],
];

for (const pair of volatilePairs.flat()) {
  const file = path.join(root, pair);
  if (!fs.existsSync(file)) continue;
  const markdown = fs.readFileSync(file, 'utf8');
  const verificationLine = markdown
    .split('\n')
    .find((line) => /verified|провер(?:ено|ка актуальности)/i.test(line));
  const date = verificationLine?.match(/\b(20\d{2}-\d{2}-\d{2})\b/)?.[1];
  if (!date) {
    failures.push(`${pair}: volatile guide is missing an ISO verification date`);
    continue;
  }

  const verifiedAt = new Date(`${date}T00:00:00Z`);
  const ageDays = (Date.now() - verifiedAt.getTime()) / 86_400_000;
  if (Number.isNaN(verifiedAt.getTime()) || ageDays < -1) {
    failures.push(`${pair}: verification date ${date} is invalid or in the future`);
  } else if (ageDays > 120) {
    failures.push(`${pair}: verification date ${date} is older than 120 days`);
  }
}

const workflow = path.join(root, '.github/workflows/docs.yml');
if (!fs.existsSync(workflow)) {
  failures.push('.github/workflows/docs.yml: missing documentation workflow');
} else {
  const yaml = fs.readFileSync(workflow, 'utf8');
  for (const match of yaml.matchAll(/^\s*uses:\s*([^\s#]+)/gm)) {
    if (!/@[0-9a-f]{40}$/.test(match[1])) {
      failures.push(`.github/workflows/docs.yml: action is not pinned to a commit: ${match[1]}`);
    }
  }
  if (!/^permissions:\s*\n\s+contents:\s+read\s*$/m.test(yaml)) {
    failures.push('.github/workflows/docs.yml: missing explicit read-only default permissions');
  }
}

if (failures.length > 0) {
  console.error(`Documentation checks failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Documentation checks passed for ${markdownFiles.length} Markdown files.`);
