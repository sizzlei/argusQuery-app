// Copies the user-doc drafts (ko/ · en/) into this site (RSC-R07).
// The drafts are the source: pages here are overwritten on every sync.
//
//   node sync.mjs <drafts folder> [--hold <page> ...]
//
// - review notes <!-- 검토 메모 … --> are removed (screenshot placeholders
//   <!-- 스크린샷 … --> stay as comments until the screen E2E fills them)
// - --hold leaves a page out in both languages (e.g. connections/passwords.md
//   until its feature is done); held pages go to .vitepress/held.json so the
//   build doesn't fail on links to them; links to a held page keep only their
//   text, so the public site has no link to a page it doesn't serve
// - the drafts' start page index.md becomes guide.md (the docs home); the
//   site's own index.md of each language is the landing page and is kept
// - pages of a language that are no longer in the drafts are deleted (not the
//   landing index.md, nor releases.md, which releases.mjs makes)
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const src = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--hold');
if (!src || !existsSync(join(src, 'ko'))) {
  console.error('usage: node sync.mjs <drafts folder with ko/ and en/> [--hold <page.md> ...]');
  process.exit(2);
}
const hold = args.flatMap((a, i) => (args[i - 1] === '--hold' ? [a.replace(/^\/+/, '')] : []));

/** Markdown files under dir, relative paths. */
function pages(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? pages(p).map((q) => join(n, q)) : n.endsWith('.md') ? [n] : [];
  });
}

/** Removes review notes (a whole line when the note is the line). */
export function clean(md) {
  return escapeAngles(md.replace(/^[ \t]*<!--\s*검토 메모[\s\S]*?-->[ \t]*\r?\n/gm, '').replace(/<!--\s*검토 메모[\s\S]*?-->/g, ''));
}

/** [text](…/held.md#x) → text for every held page (QA RSC-R07: no 404 links). */
export function unlinkHeld(md, held) {
  let out = md;
  for (const page of held) {
    const name = page.replace(/^.*\//, '').replace(/\.md$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`\\[([^\\]]+)\\]\\((?:[^)\\s]*/)?${name}(?:\\.md)?(?:#[^)\\s]*)?\\)`, 'g'), '$1');
  }
  return out;
}

/**
 * VitePress compiles pages as Vue templates, so a placeholder such as
 * use <db> in plain text reads as an unclosed tag. The drafts hold no HTML
 * besides comments: "<" before a letter outside code is written as &lt;.
 */
export function escapeAngles(md) {
  let fence = false;
  return md
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        fence = !fence;
        return line;
      }
      if (fence) return line;
      return line
        .split(/(`+[^`]*`+)/)
        .map((part, i) => (i % 2 ? part : part.replace(/<(?=[^\s!/=<])/g, '&lt;')))
        .join('');
    })
    .join('\n');
}

/** The landing page of each language (site-owned, never from the drafts). */
const LANDING = 'index.md';
// Release pages are made by releases.mjs from release-notes/, not from the drafts.
const RELEASES = 'releases.md';

/** Links to the drafts' start page (…/index.md) point at guide.md on the site. */
export function toGuide(md) {
  return md.replace(/\]\(((?:\.\.?\/)+)index\.md(#[^)\s]*)?\)/g, '](\$1guide.md\$2)');
}

let copied = 0;
for (const lang of ['ko', 'en']) {
  const from = join(src, lang);
  const to = join(here, lang);
  const keep = new Set();
  for (const page of pages(from)) {
    if (hold.includes(page)) continue;
    const target = page === 'index.md' ? 'guide.md' : page;
    const out = join(to, target);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, toGuide(unlinkHeld(clean(readFileSync(join(from, page), 'utf8')), hold)));
    keep.add(target);
    copied++;
  }
  if (existsSync(to)) for (const page of pages(to)) if (!keep.has(page) && page !== LANDING && page !== RELEASES) rmSync(join(to, page));
}
writeFileSync(join(here, '.vitepress', 'held.json'), JSON.stringify(hold, null, 2) + '\n');
console.log(`copied ${copied} page(s) from ${relative(process.cwd(), src) || '.'}${hold.length ? `, held: ${hold.join(', ')}` : ''}`);
