import { globSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';
import { XMLParser } from 'fast-xml-parser';
import { parse } from 'parse5';
import { parseDocument } from 'yaml';
import { writingSchema } from '../src/lib/writing-schema.ts';

const site = new URL('https://sundayoyeniyi.github.io/');
const output = resolve(process.argv[2] ?? 'dist');
const writing = resolve(process.argv[3] ?? 'src/content/writing');

// Keeps inline payloads and very long addresses out of the validation log.
function shortSource(src) {
  // Judge the scheme as a browser does: the URL parser ignores tabs and newlines inside it.
  const url = URL.parse(src, site);
  if (url?.protocol === 'data:') {
    const type = url.pathname.match(/^[\w.+-]{1,40}\/[\w.+-]{1,40}/)?.[0];
    return `data:${type ?? ''},…`;
  }
  return src.length > 80 ? `${src.slice(0, 80)}…` : src;
}

async function checkImageAlternatives(processor, file, body) {
  const { code } = await processor.render(body);
  // parse5 drops images inside select, which browsers can keep, so rename that element.
  const markup = code.replace(/<(\/?)select\b/gi, '<$1x-select');
  // Parse as body content, where a stray table tag cannot drop a following image.
  // With scripting enabled, noscript content is text and its fallback images are missed.
  const fragments = [parse(`<body>${markup}`, { scriptingEnabled: false })];
  // A loop over the array also visits the template contents appended to it.
  for (const fragment of fragments) for (const node of elements(fragment)) {
    // parse5 keeps the children of a template apart from its child nodes.
    if (node.content) fragments.push(node.content);
    if (node.tagName !== 'img') continue;
    const attributes = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));
    // Astro holds a relative image as a JSON placeholder, with its name lowercased by parse5.
    const { src, alt } = attributes.__astro_image_ ? JSON.parse(attributes.__astro_image_) : attributes;
    if (!alt?.trim()) throw new Error(`${file}: image "${shortSource(src ?? '')}" has missing or blank alternative text.`);
  }
}

async function readPublicationState() {
  const entries = new Map();
  const processor = await createSatteriMarkdownProcessor({ syntaxHighlight: false });
  for (const file of globSync('**/*.md', { cwd: writing }).sort()) {
    const source = readFileSync(join(writing, file), 'utf8');
    const match = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m);
    if (!match || match.index !== 0) throw new Error(`${file}: missing YAML frontmatter.`);
    const yaml = parseDocument(match[1], { prettyErrors: false });
    if (yaml.errors.length) throw new Error(`${file}: invalid YAML frontmatter.`);
    const result = writingSchema.safeParse(yaml.toJS());
    if (!result.success) {
      const details = result.error.issues.map(({ path, message }) => `${path.join('.')}: ${message}`);
      throw new Error(`${file}: ${details.join(', ')}`);
    }
    const { slug, draft } = result.data;
    const previous = entries.get(slug);
    if (previous) throw new Error(`Duplicate article slug "${slug}" in ${previous.file} and ${file}.`);
    entries.set(slug, { file, draft });
    await checkImageAlternatives(processor, file, source.slice(match[0].length));
  }
  return entries;
}

function collectFiles(directory, prefix = '') {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) {
      files.push(...collectFiles(join(directory, entry.name), name + '/'));
    } else if (entry.isFile()) {
      files.push(name);
    } else {
      throw new Error(`Unexpected artifact entry: ${name}.`);
    }
  }
  return files;
}

function htmlRoute(file) {
  return '/' + file.replace(/(^|\/)index\.html$/, '$1');
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

async function check() {
  const entries = await readPublicationState();
  const published = [...entries].filter(([, entry]) => !entry.draft);
  const expectedRoutes = new Set(['/', '/about/']);
  if (published.length) expectedRoutes.add('/writing/');
  for (const [slug] of published) expectedRoutes.add(`/writing/${slug}/`);

  const files = new Set(collectFiles(output));
  const documents = new Map();

  function rejectDraft(path, from) {
    const slug = path.match(/^\/writing\/([^/.]+)(?:[/.]|$)/)?.[1];
    if (entries.get(slug)?.draft) throw new Error(`${from}: draft article path ${path} is present in the artifact.`);
  }

  for (const file of files) {
    if (!file.endsWith('.html')) continue;
    const route = htmlRoute(file);
    rejectDraft(route, file);
    const page = [...elements(parse(readFileSync(join(output, file), 'utf8')))];
    const ids = new Set(page.flatMap(node => node.attrs.filter(attr => attr.name === 'id').map(attr => attr.value)));
    documents.set(route, { page, ids });
  }
  for (const route of expectedRoutes) {
    if (!documents.has(route)) throw new Error(`Missing required route: ${route}.`);
  }
  for (const route of documents.keys()) {
    if (!expectedRoutes.has(route)) throw new Error(`Unexpected HTML route: ${route}.`);
  }

  for (const [route, { page }] of documents) {
    for (const node of page) {
      for (const { name, value } of node.attrs) {
        if (name !== 'href' && name !== 'src') continue;
        const target = new URL(value, new URL(route, site));
        if (target.origin !== site.origin) continue;
        const path = decodeURIComponent(target.pathname);
        rejectDraft(path, route);
        const targetRoute = path.endsWith('/') ? path : path + '/';
        const document = documents.get(path) ?? documents.get(targetRoute);
        if (!document && !files.has(path.slice(1))) {
          throw new Error(`${route}: broken internal reference ${value}.`);
        }
        if (document && target.hash && !document.ids.has(decodeURIComponent(target.hash.slice(1)))) {
          throw new Error(`${route}: missing fragment target ${value}.`);
        }
      }
    }
  }

  const xml = new XMLParser({ isArray: name => name === 'sitemap' || name === 'url' });
  const indexFile = 'sitemap-index.xml';
  if (!files.has(indexFile)) throw new Error(`Missing ${indexFile}.`);
  const index = xml.parse(readFileSync(join(output, indexFile), 'utf8'));
  const sitemapRoutes = new Set();
  for (const { loc } of index.sitemapindex?.sitemap ?? []) {
    const sitemap = new URL(loc);
    const file = decodeURIComponent(sitemap.pathname.slice(1));
    if (sitemap.origin !== site.origin || !files.has(file)) throw new Error(`Missing local sitemap: ${loc}.`);
    const pageSitemap = xml.parse(readFileSync(join(output, file), 'utf8'));
    for (const { loc: url } of pageSitemap.urlset?.url ?? []) {
      const destination = new URL(url);
      const route = decodeURIComponent(destination.pathname);
      rejectDraft(route, file);
      if (destination.origin !== site.origin || !expectedRoutes.has(route)) {
        throw new Error(`${file}: unexpected sitemap URL ${url}.`);
      }
      if (sitemapRoutes.has(route)) throw new Error(`${file}: duplicate sitemap URL ${url}.`);
      sitemapRoutes.add(route);
    }
  }
  for (const route of expectedRoutes) {
    if (!sitemapRoutes.has(route)) throw new Error(`Missing sitemap entry for ${route}.`);
  }

  console.log(`Validated ${documents.size} HTML pages, internal references, draft exclusions, and sitemap.`);
}

try {
  await check();
} catch (error) {
  console.error(`Site validation failed: ${error.message}`);
  process.exitCode = 1;
}
