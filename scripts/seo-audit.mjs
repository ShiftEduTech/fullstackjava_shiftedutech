#!/usr/bin/env node
/**
 * Deterministic automated SEO validation suite for ShiftEduTech.
 * Uses only Node.js built-ins (zero extra dependencies).
 *
 * Usage:
 *   node scripts/seo-audit.mjs
 *   node scripts/seo-audit.mjs --verbose
 *   node scripts/seo-audit.mjs --only=sitemap
 *   node scripts/seo-audit.mjs --only=links
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PROD_URL = 'https://javacourse.melmaatech.in/';
const PROD_HOST = 'javacourse.melmaatech.in';
const LEGACY_HOSTS = ['javacourse.melmaatech.in'];

const args = process.argv.slice(2);
const VERBOSE = args.includes('--verbose');
const ONLY_ARG = args.find((a) => a.startsWith('--only='));
const ONLY = ONLY_ARG ? ONLY_ARG.split('=')[1] : 'all';

const errors = [];
const warnings = [];
const passed = [];

function pass(msg) {
  passed.push(msg);
  if (VERBOSE) console.log(`  PASS  ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.log(`  WARN  ${msg}`);
}

function fail(msg) {
  errors.push(msg);
  console.error(`  FAIL  ${msg}`);
}

function readText(relPath) {
  return readFileSync(path.join(ROOT, relPath), 'utf8');
}

function collectFiles(dir, exts, out = []) {
  const full = path.join(ROOT, dir);
  if (!existsSync(full)) return out;
  for (const entry of readdirSync(full)) {
    const rel = path.join(dir, entry);
    const abs = path.join(ROOT, rel);
    const st = statSync(abs);
    if (st.isDirectory()) {
      collectFiles(rel, exts, out);
    } else if (exts.some((ext) => entry.endsWith(ext))) {
      out.push(rel);
    }
  }
  return out;
}

function extractTagContent(html, regex) {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
}

function collectIds(obj, set = new Set()) {
  if (!obj || typeof obj !== 'object') return set;
  if (Array.isArray(obj)) {
    obj.forEach((item) => collectIds(item, set));
    return set;
  }
  if (typeof obj['@id'] === 'string' && Object.keys(obj).length > 1) {
    set.add(obj['@id']);
  }
  for (const val of Object.values(obj)) {
    collectIds(val, set);
  }
  return set;
}

function collectIdRefs(obj, set = new Set()) {
  if (!obj || typeof obj !== 'object') return set;
  if (Array.isArray(obj)) {
    obj.forEach((item) => collectIdRefs(item, set));
    return set;
  }
  const keys = Object.keys(obj);
  if (keys.length === 1 && keys[0] === '@id' && typeof obj['@id'] === 'string') {
    set.add(obj['@id']);
    return set;
  }
  for (const val of Object.values(obj)) {
    collectIdRefs(val, set);
  }
  return set;
}

function runMetaAndSchemaChecks(htmlRelPath) {
  if (!existsSync(path.join(ROOT, htmlRelPath))) {
    warn(`${htmlRelPath} not found (skipping)`);
    return;
  }
  const html = readText(htmlRelPath);

  const title = extractTagContent(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  if (title && title.length >= 20 && title.length <= 75) {
    pass(`${htmlRelPath}: <title> present (${title.length} chars)`);
  } else if (title) {
    warn(`${htmlRelPath}: <title> length unusual (${title.length} chars)`);
  } else {
    fail(`${htmlRelPath}: missing <title>`);
  }

  const description = extractTagContent(
    html,
    /<meta\s+name="description"[^>]*content="([^"]+)"/i
  );
  if (description && description.length >= 70 && description.length <= 180) {
    pass(`${htmlRelPath}: meta description present (${description.length} chars)`);
  } else if (description) {
    warn(`${htmlRelPath}: meta description length unusual (${description.length} chars)`);
  } else {
    fail(`${htmlRelPath}: missing meta description`);
  }

  for (const obsolete of ['keywords', 'revisit-after', 'rating']) {
    if (new RegExp(`<meta\\s+name="${obsolete}"`, 'i').test(html)) {
      fail(`${htmlRelPath}: contains obsolete <meta name="${obsolete}">`);
    } else {
      pass(`${htmlRelPath}: no obsolete <meta name="${obsolete}">`);
    }
  }

  const canonical = extractTagContent(
    html,
    /<link\s+rel="canonical"\s+href="([^"]+)"/i
  );
  if (canonical === PROD_URL) {
    pass(`${htmlRelPath}: canonical matches ${PROD_URL}`);
  } else {
    fail(`${htmlRelPath}: canonical is "${canonical}", expected "${PROD_URL}"`);
  }

  const requiredMeta = [
    ['og:type', /<meta\s+property="og:type"\s+content="([^"]+)"/i],
    ['og:site_name', /<meta\s+property="og:site_name"\s+content="([^"]+)"/i],
    ['og:url', /<meta\s+property="og:url"\s+content="([^"]+)"/i],
    ['og:title', /<meta\s+property="og:title"\s+content="([^"]+)"/i],
    ['og:description', /<meta\s+property="og:description"\s+content="([^"]+)"/i],
    ['og:image', /<meta\s+property="og:image"\s+content="([^"]+)"/i],
    ['og:image:secure_url', /<meta\s+property="og:image:secure_url"\s+content="([^"]+)"/i],
    ['og:locale', /<meta\s+property="og:locale"\s+content="([^"]+)"/i],
    ['twitter:card', /<meta\s+name="twitter:card"\s+content="([^"]+)"/i],
    ['twitter:url', /<meta\s+name="twitter:url"\s+content="([^"]+)"/i],
    ['twitter:title', /<meta\s+name="twitter:title"\s+content="([^"]+)"/i],
    ['twitter:description', /<meta\s+name="twitter:description"\s+content="([^"]+)"/i],
    ['twitter:image', /<meta\s+name="twitter:image"\s+content="([^"]+)"/i],
  ];

  for (const [name, re] of requiredMeta) {
    const val = extractTagContent(html, re);
    if (!val) {
      fail(`${htmlRelPath}: missing ${name}`);
    } else if ((name.includes('url') || name.includes('image')) && !val.startsWith(`https://${PROD_HOST}/`)) {
      fail(`${htmlRelPath}: ${name} does not use production host (${val})`);
    } else {
      pass(`${htmlRelPath}: ${name} OK`);
    }
  }

  const robotsMeta = extractTagContent(html, /<meta\s+name="robots"\s+content="([^"]+)"/i);
  if (robotsMeta && /noindex/i.test(robotsMeta)) {
    fail(`${htmlRelPath}: unexpected noindex directive in robots meta (${robotsMeta})`);
  } else if (robotsMeta) {
    pass(`${htmlRelPath}: robots meta allows indexing`);
  }

  // JSON-LD validation
  const ldBlocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldBlocks.length === 0) {
    fail(`${htmlRelPath}: no JSON-LD blocks found`);
    return;
  }

  const parsedBlocks = [];
  for (let i = 0; i < ldBlocks.length; i++) {
    try {
      const data = JSON.parse(ldBlocks[i][1]);
      parsedBlocks.push(data);
      pass(`${htmlRelPath}: JSON-LD block ${i + 1} valid JSON`);
    } catch (e) {
      fail(`${htmlRelPath}: JSON-LD block ${i + 1} invalid JSON: ${e.message}`);
    }
  }

  const definedIds = collectIds(parsedBlocks);
  const referencedIds = collectIdRefs(parsedBlocks);
  for (const ref of referencedIds) {
    if (!definedIds.has(ref)) {
      fail(`${htmlRelPath}: dangling JSON-LD @id reference "${ref}"`);
    } else {
      pass(`${htmlRelPath}: JSON-LD @id reference resolves (${ref})`);
    }
  }

  // Verify no legacy host in HTML
  for (const host of LEGACY_HOSTS) {
    if (html.toLowerCase().includes(host)) {
      fail(`${htmlRelPath}: contains legacy domain "${host}"`);
    }
  }

  // Verify FAQPage JSON-LD matches src/data/faqs.ts
  if (htmlRelPath === 'index.html' && existsSync(path.join(ROOT, 'src/data/faqs.ts'))) {
    const faqSource = readText('src/data/faqs.ts');
    const sourceQuestions = [...faqSource.matchAll(/question:\s*'([^']+)'/g)].map((m) => m[1]);
    const graphNodes = parsedBlocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
    const faqNode = graphNodes.find((n) => n['@type'] === 'FAQPage');
    if (!faqNode || !Array.isArray(faqNode.mainEntity)) {
      fail(`${htmlRelPath}: FAQPage JSON-LD missing`);
    } else {
      const ldQuestions = faqNode.mainEntity.map((q) => q.name);
      if (
        sourceQuestions.length === ldQuestions.length &&
        sourceQuestions.every((q, idx) => q === ldQuestions[idx])
      ) {
        pass(`${htmlRelPath}: FAQPage JSON-LD matches src/data/faqs.ts (${sourceQuestions.length} items)`);
      } else {
        fail(
          `${htmlRelPath}: FAQPage JSON-LD (${ldQuestions.length}) out of sync with src/data/faqs.ts (${sourceQuestions.length})`
        );
      }
    }
  }
}

function runSitemapChecks(relPath) {
  if (!existsSync(path.join(ROOT, relPath))) {
    fail(`${relPath}: missing`);
    return;
  }
  const xml = readText(relPath);
  if (!xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) {
    fail(`${relPath}: missing standard sitemap namespace`);
  } else {
    pass(`${relPath}: standard namespace present`);
  }
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (locs.length === 0) {
    fail(`${relPath}: no <loc> entries found`);
  }
  const seen = new Set();
  for (const loc of locs) {
    if (!loc.startsWith(`https://${PROD_HOST}/`)) {
      fail(`${relPath}: <loc> not on production domain: ${loc}`);
    } else if (/admin|login|dashboard|api|staging|localhost/i.test(loc)) {
      fail(`${relPath}: <loc> looks like private/non-canonical URL: ${loc}`);
    } else if (seen.has(loc)) {
      fail(`${relPath}: duplicate <loc>: ${loc}`);
    } else {
      seen.add(loc);
      pass(`${relPath}: valid <loc> ${loc}`);
    }
  }
  const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1].trim());
  for (const lm of lastmods) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lm)) {
      fail(`${relPath}: invalid <lastmod> date "${lm}"`);
    } else {
      pass(`${relPath}: valid <lastmod> ${lm}`);
    }
  }
}

function runRobotsChecks(relPath) {
  if (!existsSync(path.join(ROOT, relPath))) {
    fail(`${relPath}: missing`);
    return;
  }
  const txt = readText(relPath);
  if (/User-agent:\s*\*\s*\r?\nDisallow:\s*\/\s*(\r?\n|$)/i.test(txt)) {
    fail(`${relPath}: blanket Disallow: / blocks all crawlers`);
  } else {
    pass(`${relPath}: allows public crawling`);
  }
  const expectedSitemap = `Sitemap: ${PROD_URL}sitemap.xml`;
  if (txt.includes(expectedSitemap)) {
    pass(`${relPath}: sitemap declaration matches ${expectedSitemap}`);
  } else {
    fail(`${relPath}: missing or wrong Sitemap declaration (expected "${expectedSitemap}")`);
  }
  for (const host of LEGACY_HOSTS) {
    if (txt.toLowerCase().includes(host)) {
      fail(`${relPath}: contains legacy domain "${host}"`);
    }
  }
}

function runAssetAndManifestChecks() {
  const requiredPublic = [
    'public/favicon.png',
    'public/og-image.png',
    'public/robots.txt',
    'public/sitemap.xml',
    'public/site.webmanifest',
    'public/llms.txt',
    'public/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf',
  ];
  for (const f of requiredPublic) {
    if (existsSync(path.join(ROOT, f)) && statSync(path.join(ROOT, f)).size > 0) {
      pass(`asset exists: ${f}`);
    } else {
      fail(`asset missing or empty: ${f}`);
    }
  }

  const pdfSizeMB = statSync(path.join(ROOT, 'public/ShiftEduTech_Full_Stack_Java_RoadMap_2026.pdf')).size / (1024 * 1024);
  if (pdfSizeMB > 5) {
    warn(`Roadmap PDF is ${pdfSizeMB.toFixed(2)} MB (>5 MB); consider compressing and updating shift.melmaatech.in inside the PDF.`);
  }

  try {
    const manifest = JSON.parse(readText('public/site.webmanifest'));
    if (manifest.name && manifest.start_url && Array.isArray(manifest.icons) && manifest.icons.length > 0) {
      pass('public/site.webmanifest valid');
    } else {
      fail('public/site.webmanifest missing required fields');
    }
  } catch (e) {
    fail(`public/site.webmanifest invalid JSON: ${e.message}`);
  }

  const llms = readText('public/llms.txt');
  if (llms.includes(PROD_URL)) {
    pass('public/llms.txt references canonical domain');
  } else {
    fail('public/llms.txt missing canonical domain');
  }
}

function runLinkAndA11yChecks() {
  const srcFiles = collectFiles('src', ['.ts', '.tsx']);
  const ids = new Set();
  const h1CountFiles = [];

  for (const f of srcFiles) {
    const content = readText(f);
    for (const m of content.matchAll(/\bid="([^"]+)"/g)) {
      ids.add(m[1]);
    }
    if (/<h1[\s>]/i.test(content)) {
      h1CountFiles.push(f);
    }
    // Check <img> tags have alt attribute
    for (const imgMatch of content.matchAll(/<img\b([\s\S]*?)>/gi)) {
      const attrs = imgMatch[1];
      if (!/\balt\s*=/i.test(attrs)) {
        fail(`${f}: <img> missing alt attribute`);
      } else {
        pass(`${f}: <img> has alt attribute`);
      }
    }
  }

  if (h1CountFiles.length === 1) {
    pass(`exactly one <h1> source component (${h1CountFiles[0]})`);
  } else {
    fail(`expected exactly 1 component with <h1>, found ${h1CountFiles.length}: ${h1CountFiles.join(', ')}`);
  }

  // Validate href="#anchor" and sectionId: '...'
  const anchorRefs = new Set();
  for (const f of srcFiles) {
    const content = readText(f);
    for (const m of content.matchAll(/href="#([^"]+)"/g)) {
      anchorRefs.add(m[1]);
    }
    for (const m of content.matchAll(/sectionId:\s*'([^']+)'/g)) {
      anchorRefs.add(m[1]);
    }
  }
  for (const ref of anchorRefs) {
    if (ids.has(ref)) {
      pass(`internal anchor #${ref} resolves`);
    } else {
      fail(`broken internal anchor #${ref} (no matching id="${ref}" in src/)`);
    }
  }

  // Scan text files for legacy domain
  const textFiles = [
    ...srcFiles,
    'index.html',
    'public/robots.txt',
    'public/sitemap.xml',
    'public/site.webmanifest',
    'public/llms.txt',
  ];
  for (const f of textFiles) {
    if (!existsSync(path.join(ROOT, f))) continue;
    const text = readText(f).toLowerCase();
    for (const host of LEGACY_HOSTS) {
      if (text.includes(host)) {
        fail(`${f}: legacy domain reference "${host}" found`);
      }
    }
  }
  pass('no legacy javacourse.melmaatech.in references in source/public text files');
}

console.log(`Running ShiftEduTech SEO Audit (mode=${ONLY}, domain=${PROD_URL})\n`);

if (ONLY === 'all') {
  runMetaAndSchemaChecks('index.html');
  runMetaAndSchemaChecks('dist/index.html');
  runSitemapChecks('public/sitemap.xml');
  if (existsSync(path.join(ROOT, 'dist/sitemap.xml'))) runSitemapChecks('dist/sitemap.xml');
  runRobotsChecks('public/robots.txt');
  if (existsSync(path.join(ROOT, 'dist/robots.txt'))) runRobotsChecks('dist/robots.txt');
  runAssetAndManifestChecks();
  runLinkAndA11yChecks();
} else if (ONLY === 'sitemap') {
  runSitemapChecks('public/sitemap.xml');
  if (existsSync(path.join(ROOT, 'dist/sitemap.xml'))) runSitemapChecks('dist/sitemap.xml');
  runRobotsChecks('public/robots.txt');
} else if (ONLY === 'links') {
  runLinkAndA11yChecks();
} else {
  fail(`Unknown --only filter: ${ONLY}`);
}

console.log(`\nSummary: ${passed.length} passed, ${warnings.length} warnings, ${errors.length} failed.`);
if (errors.length > 0) {
  process.exitCode = 1;
}
