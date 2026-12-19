<script setup lang="ts">
// Landing page (frontmatter `layout: landing` in ko/index.md and en/index.md),
// DESIGN 5.16 (DSN-R45 2nd draft, canvas S46 · S47): hero → large app window +
// engine strip → run (split) → diagnose (two shots) → explore (split, flipped)
// → DocumentDB (stacked) → safety (bento) → before you start → download band →
// footer. All words come from the frontmatter (`landing:`), so ko and en stay
// one structure. The guide itself lives in the docs (guide.md), not here.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import Shot from './Shot.vue';

type Section = {
  layout: 'split' | 'pair' | 'flip' | 'stack' | 'bento';
  title: string;
  lede?: string;
  items?: string[];
  shot?: string;
  alt?: string;
  shots?: { k: string; caption: string }[];
  cards?: { title: string; text: string; k: string; alt: string }[];
};
type Landing = {
  eyebrow: string;
  title: string[];
  lede: string;
  download: string;
  docs: string;
  heroAlt: string;
  engines: { key: string; name: string; ver: string }[];
  sections: Section[];
  before: { title: string; cols: { t: string; d: string }[]; note: string };
  end: { title: string; lede: string };
  links: { docs: string; download: string; terms: string; notices: string; issues: string; label: string };
  fine: string;
};

const { frontmatter, lang } = useData();
const L = computed(() => frontmatter.value.landing as Landing);
const repo = 'https://github.com/sizzlei/argusQuery-app';
const releases = `${repo}/releases/latest`;
const docsHref = computed(() => withBase(lang.value.toLowerCase().startsWith('ko') ? '/ko/guide' : '/en/guide'));
// Fixed asset names, no version (PG-R14 (가)). Without JS, or on a system we
// can't tell, the button opens the latest release page.
const files = { mac: 'ArgusQuery-macos-universal.zip', win: 'ArgusQuery-windows-amd64.zip' };
const download = ref(releases);
const tiles: Record<string, string> = { mysql: 'My', postgres: 'Pg', oracle: 'Or', docdb: '{}' };
// Shown widths per place in the layout, for srcset (narrow: one column at 24 px sides).
const narrow = '(max-width: 860px) calc(100vw - 48px)';
const sizes = {
  wide: `${narrow}, min(1240px, calc(100vw - 96px))`,
  split: `${narrow}, min(760px, 55vw)`,
  pair: `${narrow}, min(610px, 45vw)`,
  labels: `(max-width: 860px) calc(100vw - 82px), min(610px, 45vw)`,
  transactions: `(max-width: 860px) calc(100vw - 82px), min(525px, 40vw)`,
  unlock: '300px',
} as Record<string, string>;

const root = ref<HTMLElement>();
let io: IntersectionObserver | undefined;
onMounted(() => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = nav.userAgentData?.platform || navigator.platform || navigator.userAgent;
  const touch = navigator.maxTouchPoints > 1; // iPadOS reports a Mac platform
  if (/win/i.test(p)) download.value = `${releases}/download/${files.win}`;
  else if (/mac/i.test(p) && !touch) download.value = `${releases}/download/${files.mac}`;

  // Entrances (DESIGN 5.16 ⑤): once per element when it first comes into view.
  // No scroll listener, no exit, no replay. `aq-js` is set in <head>, so nothing
  // is hidden without JS.
  document.documentElement.classList.add('aq-js');
  const els = root.value?.querySelectorAll<HTMLElement>('[data-r]') ?? [];
  if (!('IntersectionObserver' in window)) return els.forEach((e) => e.classList.add('is-in'));
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io?.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  els.forEach((e) => io!.observe(e));
});
onBeforeUnmount(() => io?.disconnect());
</script>

<template>
  <div ref="root" class="aq-landing">
    <main id="main">
    <section class="aq-hero">
      <div class="aq-in">
        <div class="aq-hero-text">
          <p class="aq-eyebrow">{{ L.eyebrow }}</p>
          <h1><template v-for="(line, i) in L.title" :key="i"><br v-if="i" />{{ line }}</template></h1>
          <p class="aq-hero-lede">{{ L.lede }}</p>
          <div class="aq-actions">
            <a class="aq-btn" :href="download">{{ L.download }}<span aria-hidden="true">→</span></a>
            <a class="aq-link" :href="docsHref">{{ L.docs }}<span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
      <div class="aq-hero-stage">
        <div class="aq-in">
          <div class="aq-window">
            <div class="aq-window-bar" aria-hidden="true"><span></span><span></span><span></span></div>
            <Shot k="hero" :alt="L.heroAlt" :sizes="sizes.wide" eager />
          </div>
        </div>
      </div>
      <div class="aq-engines">
        <div class="aq-in">
          <ul>
            <li v-for="e in L.engines" :key="e.key" :data-engine="e.key">
              <span class="aq-tile" aria-hidden="true">{{ tiles[e.key] }}</span>{{ e.name }}<span class="aq-ver">{{ e.ver }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section v-for="(s, i) in L.sections" :key="i" :class="['aq-sec', 'aq-sec--' + s.layout]">
      <div class="aq-in">
        <div v-if="s.layout === 'split' || s.layout === 'flip'" class="aq-row">
          <div class="aq-copy">
            <h2 data-r>{{ s.title }}</h2>
            <p v-if="s.lede" class="aq-lede" data-r style="--d: 60ms">{{ s.lede }}</p>
            <ul v-if="s.items" class="aq-list" data-r style="--d: 120ms">
              <li v-for="t in s.items" :key="t">{{ t }}</li>
            </ul>
          </div>
          <div class="aq-media" data-r style="--d: 180ms"><Shot :k="s.shot!" :alt="s.alt ?? s.title" :sizes="sizes.split" /></div>
        </div>

        <template v-else>
          <div class="aq-head">
            <h2 data-r>{{ s.title }}</h2>
            <p v-if="s.lede" class="aq-lede" data-r style="--d: 60ms">{{ s.lede }}</p>
          </div>

          <div v-if="s.layout === 'pair'" class="aq-pair">
            <figure v-for="(p, j) in s.shots" :key="p.k" data-r :style="{ '--d': 120 + j * 60 + 'ms' }">
              <Shot :k="p.k" :alt="p.caption" :sizes="sizes.pair" />
              <figcaption>{{ p.caption }}</figcaption>
            </figure>
          </div>

          <div v-else-if="s.layout === 'stack'" class="aq-wide" data-r style="--d: 120ms">
            <Shot :k="s.shot!" :alt="s.alt ?? s.title" :sizes="sizes.wide" />
          </div>

          <div v-else-if="s.layout === 'bento'" class="aq-bento">
            <div v-for="(c, j) in s.cards" :key="c.k" :class="['aq-cell', 'aq-cell-' + c.k]" data-r :style="{ '--d': 60 + j * 60 + 'ms' }">
              <h3>{{ c.title }}</h3>
              <p>{{ c.text }}</p>
              <Shot :k="c.k" :alt="c.alt" :sizes="sizes[c.k]" />
            </div>
          </div>
        </template>
      </div>
    </section>

    <section class="aq-before">
      <div class="aq-in">
        <h2 data-r>{{ L.before.title }}</h2>
        <div class="aq-cols" data-r style="--d: 60ms">
          <div v-for="c in L.before.cols" :key="c.t">
            <h3>{{ c.t }}</h3>
            <p>{{ c.d }}</p>
          </div>
        </div>
        <p class="aq-note" data-r style="--d: 120ms">{{ L.before.note }} <a class="aq-link" :href="docsHref">{{ L.docs }}<span aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <section class="aq-end">
      <div class="aq-in">
        <h2 data-r>{{ L.end.title }}</h2>
        <p class="aq-lede" data-r style="--d: 60ms">{{ L.end.lede }}</p>
        <div class="aq-actions" data-r style="--d: 120ms">
          <a class="aq-btn" :href="download">{{ L.download }}<span aria-hidden="true">→</span></a>
          <a class="aq-link" :href="docsHref">{{ L.docs }}<span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
    </main>

    <footer class="aq-foot">
      <div class="aq-in">
        <div class="aq-foot-row">
          <span class="aq-brand"><img :src="withBase('/mark.svg')" alt="" width="22" height="22" /><span class="aq-wordmark">Argus<span class="q">Query</span></span></span>
          <nav :aria-label="L.links.label">
            <a :href="docsHref">{{ L.links.docs }}</a>
            <a :href="`${repo}/releases`">{{ L.links.download }}</a>
            <a :href="`${repo}/blob/main/LICENSE`">{{ L.links.terms }}</a>
            <a :href="`${repo}/blob/main/THIRD_PARTY_NOTICES.md`">{{ L.links.notices }}</a>
            <a :href="`${repo}/issues`">{{ L.links.issues }}</a>
          </nav>
        </div>
        <p class="aq-fine">{{ L.fine }}</p>
      </div>
    </footer>
  </div>
</template>
