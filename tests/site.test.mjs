import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { stringify } from 'yaml';

const project = fileURLToPath(new URL('../', import.meta.url));
const astro = resolve(project, 'node_modules/astro/bin/astro.mjs');
const checker = resolve(project, 'scripts/check-site.mjs');

function fixture(t) {
  const directory = mkdtempSync(join(tmpdir(), 'profile-test-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));

  for (const name of ['src', 'astro.config.mjs', 'package.json', 'tsconfig.json']) {
    cpSync(join(project, name), join(directory, name), { recursive: true });
  }
  symlinkSync(join(project, 'node_modules'), join(directory, 'node_modules'), 'junction');

  const writing = join(directory, 'src/content/writing');
  rmSync(writing, { recursive: true, force: true });
  mkdirSync(writing);
  const dist = join(directory, 'dist');

  return {
    dist,
    write(file, overrides = {}, body = 'Fixture body.') {
      const defaults = {
        title: 'Fixture article', description: 'A technical writing fixture.', published: '2025-01-02',
        area: 'Trading Software Architecture', draft: false, slug: file,
      };
      const metadata = { ...defaults, ...overrides };
      const yaml = stringify(metadata, { defaultStringType: 'QUOTE_DOUBLE', defaultKeyType: 'PLAIN' });
      writeFileSync(join(writing, file + '.md'), `---\n${yaml}---\n\n${body}\n`);
    },
    build() {
      return spawnSync(process.execPath, [astro, 'build'], {
        cwd: directory, encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
      });
    },
    check() {
      return spawnSync(process.execPath, [checker, dist, writing], { encoding: 'utf8' });
    },
    asset(name, content) {
      writeFileSync(join(writing, name), content);
    },
    read(file) {
      return readFileSync(join(dist, file), 'utf8');
    },
  };
}

function passed(result) {
  assert.equal(result.status, 0, result.error?.message ?? result.stdout + result.stderr);
}

function failed(result, message) {
  assert.notEqual(result.status, 0);
  assert.match(result.stdout + result.stderr, message);
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

const attributes = node => Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

test('an empty collection and a draft-only collection keep Home and About available', (t) => {
  const site = fixture(t);
  for (const state of ['empty', 'draft-only']) {
    if (state === 'draft-only') site.write('draft', { draft: true, featured: true, title: 'Unpublished fixture' });
    passed(site.build());
    passed(site.check());
    const home = site.read('index.html');
    const about = site.read('about/index.html');
    const focus = ['Trading Software Architecture', 'AI-Native Engineering', 'Cloud &amp; DevOps', 'Engineering Excellence'];
    const headings = [...home.matchAll(/<h3>([^<]+)<\/h3>/g)].map(match => match[1]);
    assert.deepEqual(headings, focus);
    assert.match(home, /Software Engineer &amp; Architect/);
    assert.match(home, /https:\/\/github\.com\/sundayoyeniyi/);
    assert.match(about, /Technical experience/);
    assert.doesNotMatch(home + about, /href="\/writing\/"|Featured writing|Unpublished fixture/);
    assert(!existsSync(join(site.dist, 'writing')));
  }
});

test('published listing, featured limit, metadata, and stable article URL', (t) => {
  const site = fixture(t);
  const technicalBody = '## Example\n\n| Name | Meaning |\n| --- | --- |\n| one | first |\n\n```ts\nconst one = 1;\n```';
  site.write('first', { title: 'Original title', featured: true }, technicalBody);
  passed(site.build());
  const original = site.read('writing/first/index.html');
  assert.match(original, /<title>Original title \| Sunday Oyeniyi<\/title>/);
  assert.match(site.read('index.html'), /Featured writing[\s\S]*href="\/writing\/first\/"/);

  for (let i = 2; i <= 4; i++) {
    site.write(`featured-${i}`, { title: `Featured ${i}`, published: `2025-01-0${i + 1}`, featured: true });
  }
  site.write('regular', { title: 'Regular article', published: '2025-02-01' });
  site.write('pending', { title: 'Most recent draft', published: '2025-03-01', draft: true, featured: true });
  site.write('first', { title: 'Revised title', area: 'Engineering Excellence', featured: true }, technicalBody);
  passed(site.build());
  passed(site.check());

  const home = site.read('index.html');
  const writing = site.read('writing/index.html');
  const article = site.read('writing/first/index.html');
  const featured = home.split('id="featured-heading"')[1];
  const paths = html => [...html.matchAll(/href="\/writing\/([^"/]+)\/"/g)].map(match => match[1]);
  assert.deepEqual(paths(featured), ['featured-4', 'featured-3', 'featured-2']);
  assert.deepEqual(paths(writing), ['regular', 'featured-4', 'featured-3', 'featured-2', 'first']);
  assert.doesNotMatch(home + writing + site.read('sitemap-0.xml'), /Most recent draft|\/writing\/pending\//);
  assert.match(article, /Revised title/);
  assert.match(article, /Engineering Excellence/);
  assert.match(article, /<table>/);
  assert.match(article, /<pre class="astro-code/);
  assert.match(article, /2 January 2025/);
  for (const [html, path, title] of [[writing, '/writing/', 'Writing'], [article, '/writing/first/', 'Revised title']]) {
    assert(html.includes(`<title>${title} | Sunday Oyeniyi</title>`));
    assert(html.includes(`<link rel="canonical" href="https://sundayoyeniyi.github.io${path}">`));
    assert.match(html, /meta name="description" content="[^"]+"/);
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:description"/);
    assert(html.includes(`property="og:url" content="https://sundayoyeniyi.github.io${path}"`));
  }
});

test('published articles with none featured do not show a featured section', (t) => {
  const site = fixture(t);
  site.write('regular');
  passed(site.build());
  passed(site.check());
  assert.match(site.read('index.html'), /href="\/writing\/"/);
  assert.doesNotMatch(site.read('index.html'), /Featured writing/);
  assert.match(site.read('writing/index.html'), /href="\/writing\/regular\/"/);
});

test('invalid metadata and duplicate slugs fail with entry diagnostics', (t) => {
  const site = fixture(t);
  site.write('bad-date', { published: '2025-02-31' });
  failed(site.build(), /bad-date\.md[\s\S]*published/);
  site.write('bad-date', { area: 'Unsupported topic' });
  failed(site.build(), /bad-date\.md[\s\S]*area/);
  site.write('bad-date', { draft: undefined });
  failed(site.build(), /bad-date\.md[\s\S]*draft/);
  site.write('bad-date', { slug: 'same-slug' });
  site.write('second', { slug: 'same-slug', draft: true });
  failed(site.build(), /Duplicate article slug "same-slug".*bad-date\.md.*second\.md|Duplicate article slug "same-slug".*second\.md.*bad-date\.md/);
});

test('candidate checks fail on missing routes, broken links, and draft discovery', (t) => {
  const site = fixture(t);
  site.write('public');
  site.write('draft', { draft: true });
  passed(site.build());
  passed(site.check());

  const about = site.read('about/index.html');
  rmSync(join(site.dist, 'about/index.html'));
  failed(site.check(), /Missing required route: \/about\//);
  writeFileSync(join(site.dist, 'about/index.html'), about.replace('</main>', '<a href="/missing/">Missing</a></main>'));
  failed(site.check(), /broken internal reference \/missing\//);
  writeFileSync(join(site.dist, 'about/index.html'), about.replace('</main>', '<a href="/writing/draft/">Draft</a></main>'));
  failed(site.check(), /draft article path \/writing\/draft\//);
  writeFileSync(join(site.dist, 'about/index.html'), about);
  const sitemap = site.read('sitemap-0.xml');
  writeFileSync(join(site.dist, 'sitemap-0.xml'), sitemap.replace('</urlset>', '<url><loc>https://sundayoyeniyi.github.io/writing/draft/</loc></url></urlset>'));
  failed(site.check(), /sitemap-0\.xml: draft article path/);
  writeFileSync(join(site.dist, 'sitemap-0.xml'), sitemap);
  mkdirSync(join(site.dist, 'writing/draft'));
  writeFileSync(join(site.dist, 'writing/draft/index.html'), '<h1>Draft</h1>');
  failed(site.check(), /writing\/draft\/index\.html: draft article path/);
});

test('code token colours reach 4.5:1 against their background', (t) => {
  const site = fixture(t);
  const fence = (language, ...lines) => ['```' + language, ...lines, '```'].join('\n');
  site.write('code', {}, [
    fence('ts', '// comment', "import x from 'y';", 'export const n: number = 1;', 'function f(a: Foo) { return a.b(true, null, /re/g, `t ${n}`); }'),
    fence('diff', '- removed', '+ added', '! changed'),
    fence('md', '# heading', '**bold** [link](https://example.com)'),
    fence('', 'plain text'),
  ].join('\n\n'));
  passed(site.build());

  const blocks = [...elements(parse(site.read('writing/code/index.html')))].filter(node => node.tagName === 'pre');
  assert.equal(blocks.length, 4);
  const colours = new Set();
  for (const block of blocks) {
    const inherited = {};
    for (const node of elements(block)) {
      const style = attributes(node).style ?? '';
      const declared = name => style.match(new RegExp(`(?:^|;)\\s*${name}:\\s*(#[0-9a-f]{6})`, 'i'))?.[1];
      const foreground = declared('color');
      const background = declared('background-color') ?? inherited.background;
      if (node === block) Object.assign(inherited, { background });
      if (!foreground) continue;
      assert(background, `No background colour for ${foreground}`);
      colours.add(foreground);
      const ratio = contrast(foreground, background);
      assert(ratio >= 4.5, `${foreground} on ${background} is ${ratio.toFixed(2)}:1`);
    }
  }
  assert(colours.size > 3, 'Expected highlighted tokens in several colours');
});

test('tables get focusable, uniquely named scroll regions in each article', (t) => {
  const site = fixture(t);
  const table = '| Name | Meaning |\n| --- | --- |\n| one | first |';
  site.write('two-tables', {}, `${table}\n\nBetween the tables.\n\n${table}`);
  site.write('one-table', {}, table);
  passed(site.build());
  passed(site.check());

  for (const [slug, count] of [['two-tables', 2], ['one-table', 1]]) {
    const page = [...elements(parse(site.read(`writing/${slug}/index.html`)))];
    const tables = page.filter(node => node.tagName === 'table');
    assert.equal(tables.length, count);
    tables.forEach((node, index) => {
      assert.equal(node.parentNode.tagName, 'div');
      assert.deepEqual(attributes(node.parentNode), {
        class: 'table-scroll', role: 'region', 'aria-label': `Scrollable table ${index + 1}`, tabindex: '0',
      });
    });
  }
});

const pixel = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>';
const remote = 'https://example.com/a.png';

test('images without alternative text fail in published and draft articles', (t) => {
  const site = fixture(t);
  site.asset('pixel.svg', pixel);
  site.write('public');
  passed(site.build());
  passed(site.check());

  const cases = [
    [`![](${remote})`, remote],
    [`![   ](${remote})`, remote],
    [`![][image]\n\n[image]: ${remote}`, remote],
    ['![](./pixel.svg)', './pixel.svg'],
    [`<img src="${remote}">`, remote],
    [`Text <img src="${remote}" alt=""> text.`, remote],
    [`<img src="${remote}" alt="  ">`, remote],
    [`<noscript><img src="${remote}"></noscript>`, remote],
    [`<template><img src="${remote}"></template>`, remote],
    [`<select><option><img src="${remote}"></option></select>`, remote],
    [`<select><button><img src="${remote}"></button></select>`, remote],
    [`<col><img src="${remote}">`, remote],
  ];
  for (const [slug, draft] of [['public', false], ['unpublished', true]]) {
    for (const [body, source] of cases) {
      site.write(slug, { draft }, body);
      failed(site.check(), new RegExp(`${slug}\\.md: image "${source.replaceAll('.', '\\.')}" has missing or blank alternative text`));
    }
    site.write(slug, { draft });
  }
});

test('image failures omit inline data and shorten long addresses', (t) => {
  const site = fixture(t);
  site.write('public');
  passed(site.build());

  const inline = 'data:image/svg+xml,%3Csvg%3Epayload-marker%3C/svg%3E';
  const long = `https://example.com/${'a'.repeat(300)}.png`;
  for (const [source, shown] of [
    [inline, 'data:image/svg+xml,…'],
    ['DATA:;base64,payload-marker', 'data:,…'],
    // The URL parser drops these characters before it reads the scheme.
    ['da\nta:image/svg+xml,payload-marker', 'data:image/svg+xml,…'],
    ['d&#9;ata&#10;:image/png;base64,payload-marker', 'data:image/png,…'],
    ['&#1; data:text/plain,payload-marker', 'data:text/plain,…'],
    [long, `${long.slice(0, 80)}…`],
  ]) {
    site.write('unpublished', { draft: true }, `<img src="${source}">`);
    const result = site.check();
    failed(result, /unpublished\.md: image ".*" has missing or blank alternative text/);
    assert(result.stderr.includes(`image "${shown}"`), result.stderr);
    assert(!result.stderr.includes('payload-marker') && !result.stderr.includes(long), result.stderr);
  }
});

test('described images and image syntax shown as code or commented out pass', (t) => {
  const site = fixture(t);
  site.asset('pixel.svg', pixel);
  const body = [
    `![A remote diagram](${remote})`,
    '![A local diagram](./pixel.svg)',
    `<img src="${remote}" alt="An HTML diagram">`,
    `<noscript><img src="${remote}" alt="A fallback diagram"></noscript>`,
    `<template><img src="${remote}" alt="A template diagram"></template>`,
    `<select><option><img src="${remote}" alt="An option diagram"></option></select>`,
    `Inline \`![](${remote})\` and \`<img src="${remote}">\`.`,
    `\`\`\`md\n![](${remote})\n<img src="${remote}">\n\`\`\``,
    `<!-- <img src="${remote}"> -->`,
  ].join('\n\n');
  site.write('public', {}, body);
  site.write('unpublished', { draft: true }, body);
  passed(site.build());
  passed(site.check());
});
