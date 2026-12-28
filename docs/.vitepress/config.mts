// ArgusQuery user docs (RSC-R07): VitePress, Korean (default) and English,
// built by .github/workflows/docs.yml of github.com/sizzlei/argusQuery-app
// and served from GitHub Pages.
// Pages come from the drafts through sync.mjs; the sidebar is built from
// their folders and frontmatter titles, so a synced page shows up by itself.
import { defineConfig, type DefaultTheme } from 'vitepress';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.env.DOCS_BASE ?? '/argusQuery-app/';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Public repository: downloads (Releases), terms of use and third-party notices.
const repo = 'https://github.com/sizzlei/argusQuery-app';
const held: string[] = existsSync(join(root, '.vitepress/held.json')) ? JSON.parse(readFileSync(join(root, '.vitepress/held.json'), 'utf8')) : [];

/**
 * Heading ids (PG-R17). VitePress's default slugify runs NFKD, which splits
 * Hangul syllables into jamo, so a hand-written `#비밀번호를-다시-묻는-경우`
 * (NFC, as typed in the drafts) never matched its heading. Same rules as the
 * default, then composed back to NFC: Latin accents are still dropped (é → e).
 */
const rControl = /[\u0000-\u001f]/g;
const rSpecial = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g;
const rCombining = /[\u0300-\u036F]/g;
const slugify = (str: string): string =>
  str
    .normalize('NFKD')
    .replace(rCombining, '')
    .replace(rControl, '')
    .replace(rSpecial, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
    .normalize('NFC');

type Lang = 'ko' | 'en';
const groups: Record<Lang, Record<string, string>> = {
  ko: { 'getting-started': '시작하기', connections: '연결', argus: 'Argus 통합 모드', running: '실행', results: '결과', diagnostics: '진단', concepts: '이해하기' },
  en: { 'getting-started': 'Getting started', connections: 'Connections', argus: 'Argus integration', running: 'Running statements', results: 'Results', diagnostics: 'Diagnostics', concepts: 'Concepts' },
};
// argus/: Argus integration mode · diagnostics/: plans, sessions, deadlocks (v1.1.0).
const order = ['getting-started', 'connections', 'argus', 'running', 'results', 'diagnostics', 'concepts'];
// Pages that read in a set order within their group (the rest follow by name).
const lead: Record<string, string[]> = {
  'getting-started': ['install.md', 'first-query.md', 'command-palette.md'],
  argus: ['integration-mode.md', 'argus-connections.md'],
  diagnostics: ['execution-plans.md', 'sessions.md', 'deadlocks.md'],
};

function title(file: string): string {
  const m = /^---\r?\n[\s\S]*?^title:\s*(.+)$/m.exec(readFileSync(file, 'utf8'));
  return m ? m[1].trim().replace(/^['"]|['"]$/g, '') : file;
}

/**
 * Sidebar of one language: the docs start page (guide.md — index.md is the
 * landing page), one group per folder, then the pages at the top.
 */
function sidebar(lang: Lang): DefaultTheme.SidebarItem[] {
  const dir = join(root, lang);
  if (!existsSync(dir)) return [];
  const link = (rel: string) => `/${lang}/${rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`;
  const items: DefaultTheme.SidebarItem[] = [];
  if (existsSync(join(dir, 'guide.md'))) items.push({ text: lang === 'ko' ? '설명서 처음' : 'Docs home', link: link('guide.md') });
  for (const g of order) {
    const gd = join(dir, g);
    if (!existsSync(gd) || !statSync(gd).isDirectory()) continue;
    const first = lead[g] ?? [];
    const rank = (n: string) => (first.includes(n) ? first.indexOf(n) : first.length);
    const pages = readdirSync(gd).filter((n) => n.endsWith('.md')).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
    if (pages.length) items.push({ text: groups[lang][g], items: pages.map((n) => ({ text: title(join(gd, n)), link: link(`${g}/${n}`) })) });
  }
  for (const n of readdirSync(dir).filter((n) => n.endsWith('.md') && n !== 'index.md' && n !== 'guide.md' && n !== 'releases.md').sort()) items.push({ text: title(join(dir, n)), link: link(n) });
  return items;
}

/** Top bar on every page: downloads and the terms (the footer shows only on pages without a sidebar). */
const nav = (lang: Lang): DefaultTheme.NavItem[] =>
  lang === 'ko'
    ? [
        { text: '설명서', link: '/ko/guide', activeMatch: '^/ko/(?!$|releases)' },
        { text: '릴리스', link: '/ko/releases', activeMatch: '^/ko/releases' },
        { text: '이용 약관', link: `${repo}/blob/main/LICENSE` },
        { text: '제3자 고지', link: `${repo}/blob/main/THIRD_PARTY_NOTICES.md` },
      ]
    : [
        { text: 'Docs', link: '/en/guide', activeMatch: '^/en/(?!$|releases)' },
        { text: 'Releases', link: '/en/releases', activeMatch: '^/en/releases' },
        { text: 'Terms of use', link: `${repo}/blob/main/LICENSE` },
        { text: 'Third-party notices', link: `${repo}/blob/main/THIRD_PARTY_NOTICES.md` },
      ];

const theme = (lang: Lang): DefaultTheme.Config => ({
  nav: nav(lang),
  sidebar: sidebar(lang),
  outline: { level: [2, 3], label: lang === 'ko' ? '이 페이지' : 'On this page' },
  docFooter: lang === 'ko' ? { prev: '이전', next: '다음' } : { prev: 'Previous', next: 'Next' },
  darkModeSwitchLabel: lang === 'ko' ? '테마' : 'Appearance',
  sidebarMenuLabel: lang === 'ko' ? '메뉴' : 'Menu',
  returnToTopLabel: lang === 'ko' ? '맨 위로' : 'Return to top',
  langMenuLabel: lang === 'ko' ? '언어' : 'Change language',
});

export default defineConfig({
  title: 'ArgusQuery',
  description: 'MySQL · PostgreSQL · Oracle · DocumentDB desktop query tool',
  // Project site on GitHub Pages: https://sizzlei.github.io/argusQuery-app/
  base,
  cleanUrls: true,
  markdown: { anchor: { slugify } },
  lastUpdated: false,
  srcExclude: ['README.md', 'node_modules/**', 'release-notes/**'],
  // Links to pages held back by sync.mjs --hold (not public yet).
  // Links are relative (./passwords, ../connections/passwords.md): match the page's own name.
  ignoreDeadLinks: held.map((p) => new RegExp(`(^|/)${p.replace(/^.*\//, '').replace(/\.md$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\.md)?(#.*)?$`)),
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'mark.svg' }],
    // Landing entrances (Landing.vue): mark JS before the first paint so a section
    // waiting for its entrance is never shown and then hidden. Without JS nothing hides.
    ['script', {}, "document.documentElement.classList.add('aq-js')"],
  ],
  themeConfig: {
    logo: { src: '/mark.svg', alt: '', width: 22, height: 22 },
    // The wordmark (DESIGN 1: Chakra Petch 700, Argus + accent Query) comes from the theme slot.
    siteTitle: false,
    socialLinks: [{ icon: 'github', link: repo }],
    footer: {
      message: `<a href="${repo}/blob/main/LICENSE">이용 약관 · Terms of use</a> · <a href="${repo}/blob/main/THIRD_PARTY_NOTICES.md">제3자 고지 · Third-party notices</a>`,
      copyright: '© 2026 sizzlei',
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          ko: {
            translations: {
              button: { buttonText: '검색', buttonAriaLabel: '검색' },
              modal: { noResultsText: '검색 결과가 없습니다.', resetButtonTitle: '지우기', footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' } },
            },
          },
        },
      },
    },
  },
  locales: {
    ko: { label: '한국어', lang: 'ko-KR', link: '/ko/', themeConfig: theme('ko') },
    en: { label: 'English', lang: 'en-US', link: '/en/', themeConfig: theme('en') },
  },
});
