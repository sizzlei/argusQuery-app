<script setup lang="ts">
// Landing page (frontmatter `layout: landing` in ko/index.md and en/index.md):
// the spacious draft, 2nd version (DESIGN 5.16 "여백 시안" · DSN-037 · DSN-R91,
// PG-009 ②). English only — the same page under /ko/ and /en/; the top bar and
// the Docs · Releases links follow the locale. Words: landingC.ts (the draft's
// `C`, as written).
//
// Hero: a large two-line title over a rounded color panel that runs to the
// right edge, the app window cropped inside it and the idle-transaction card
// over its lower left. Below: a rule, a statement with two highlights, eight
// chapters on a 12-column grid (text 5 columns, picture 6 – 7, alternating and
// set lower), a download band and release news.
//
// Motion: on load once (title lines rise, panel 0.965 → 1, window 36 px up,
// card after 0.7 s — CSS); on entry once (chapter titles, .aq-rise blocks —
// IntersectionObserver); tied to scroll (the rule, the highlights, the cost
// bars, the result rows, a small parallax of the window in the panel) — one
// rAF loop that reads the scroll position, no scroll listener. All of it sits
// under `html.aq-js` (set in <head>) and `prefers-reduced-motion:
// no-preference`; otherwise the page shows its final state.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import Shot from './Shot.vue';
import { C } from './landingC';

const { lang } = useData();
const ko = computed(() => lang.value.toLowerCase().startsWith('ko'));
const repo = 'https://github.com/sizzlei/argusQuery-app';
const releases = `${repo}/releases/latest`;
const docsHref = computed(() => withBase(ko.value ? '/ko/guide' : '/en/guide'));
const relHref = computed(() => withBase(ko.value ? '/ko/releases' : '/en/releases'));
// Fixed asset names, no version (PG-R14 (가)).
const dlMac = `${releases}/download/ArgusQuery-macos-universal.zip`;
const dlWin = `${releases}/download/ArgusQuery-windows-amd64.zip`;
// The hero button says where it goes (PG-R16 ③): the file for this OS, or the
// latest release when the OS is unknown. The three names share one grid cell,
// so the button keeps its width when the words change (CLS 0).
const download = ref(releases);
const os = ref<'mac' | 'win' | ''>('');
const names = [
  { os: '', text: C.navdl },
  { os: 'mac', text: C.dl },
  { os: 'win', text: C.dlw },
];
const tiles: Record<string, [string, string]> = { my: ['mysql', 'My'], pg: ['postgres', 'Pg'], ora: ['oracle', 'Or'], doc: ['docdb', '{}'] };
const fine = C.fine.replace('&nbsp;', '\u00a0');
const ch = C.ch;
const alts = {
  hero: 'ArgusQuery with a SQL tab, the object tree and a result grid',
  documentdb: 'A DocumentDB tab running db.orders.find, results shown as a table',
  labels: 'Settings, Environment labels: local, dev, stg and prod, with prod treated as production',
  plan: 'The execution plan drawer: total cost, nodes and the plan tree',
  objects: 'The orders table opened from the object tree, with Columns, Indexes, Constraints and DDL tabs',
  unlock: 'The Open ArgusQuery screen with a master password field',
  report: 'The Report a problem dialog with the app version and recent errors, secrets masked',
};
// Chapter 02: mock rows (no real data) that fill in as the grid comes into view.
const ROWS: (string | null)[][] = [
  ['1048213', 'GOLD', '14', '1284500.00'],
  ['1048250', 'VIP', '13', '1281349.50'],
  ['1048287', 'VIP', '12', '1278199.00'],
  ['1048324', 'VIP', '11', '1275048.50'],
  ['1048361', 'VIP', '10', null],
  ['1048398', 'GOLD', '9', '1268747.50'],
  ['1048435', 'VIP', '8', '1265597.00'],
  ['1048472', 'VIP', '7', '1262446.50'],
];
// Chapter 04: plan cost bars (mock): share of the largest, and the cost shown.
const COST: [string, number, string][] = [
  ['Nested loop', 0.92, '412'],
  ['orders · idx_status', 0.71, '318'],
  ['order_item · PRIMARY', 0.18, '61'],
  ['Sort', 0.07, '22'],
];
// Starts at the final state, so the server-rendered page is complete.
const streamN = ref(ROWS.length);
const streamText = computed(() => `${streamN.value} rows · ${(0.004 * streamN.value + (streamN.value ? 0.002 : 0)).toFixed(3)}s`);

const root = ref<HTMLElement>();
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
let io: IntersectionObserver | undefined;
let raf = 0;
let lastY = -1;
let lastVh = -1;
let els: { panel?: HTMLElement; rule: HTMLElement[]; mk: HTMLElement[]; cost: HTMLElement[]; stream?: HTMLElement } = { rule: [], mk: [], cost: [] };
// 0 when the element's top is at a·vh, 1 at b·vh.
const prog = (el: HTMLElement, vh: number, a = 1, b = 0.3) => clamp((vh * a - el.getBoundingClientRect().top) / (vh * (a - b)));

function tick() {
  raf = requestAnimationFrame(tick);
  const y = scrollY;
  const vh = innerHeight;
  if (y === lastY && vh === lastVh) return;
  lastY = y;
  lastVh = vh;
  els.panel?.style.setProperty('--sp', clamp(y / vh).toFixed(3));
  for (const el of els.rule) el.style.setProperty('--rx', ease(prog(el, vh, 0.95, 0.55)).toFixed(3));
  els.mk.forEach((el, j) => el.style.setProperty('--m', ease(clamp(prog(el, vh, 0.85, 0.5) * 1.4 - j * 0.25)).toFixed(3)));
  for (const el of els.cost) el.style.setProperty('--c', ease(prog(el, vh, 1, 0.5)).toFixed(3));
  if (els.stream) {
    const n = Math.round(prog(els.stream, vh, 0.95, 0.45) * ROWS.length);
    if (n !== streamN.value) streamN.value = n;
  }
}

onMounted(() => {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = nav.userAgentData?.platform || navigator.platform || navigator.userAgent;
  const touch = navigator.maxTouchPoints > 1; // iPadOS reports a Mac platform
  if (/win/i.test(p)) {
    download.value = dlWin;
    os.value = 'win';
  } else if (/mac/i.test(p) && !touch) {
    download.value = dlMac;
    os.value = 'mac';
  }
  const motion =
    document.documentElement.classList.contains('aq-js') &&
    'IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!motion) return;
  const r = root.value!;
  const q = (s: string) => [...r.querySelectorAll<HTMLElement>(s)];
  streamN.value = 0;
  els = { panel: q('.aq-panel')[0], rule: q('[data-rule]'), mk: q('[data-mk]'), cost: q('[data-cost]'), stream: q('[data-stream]')[0] };
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io?.unobserve(e.target);
      }
    },
    { threshold: 0.2 },
  );
  q('.aq-rise, .aq-hh').forEach((e) => io!.observe(e));
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => {
  io?.disconnect();
  cancelAnimationFrame(raf);
});
</script>

<template>
  <div ref="root" class="aq-landing" lang="en">
    <main id="main">
      <section class="aq-hero">
        <div class="aq-wrap aq-g12">
          <h1 :aria-label="C.title.join(' ')">
            <span aria-hidden="true"><span v-for="(t, i) in C.title" :key="i" class="ln" :style="{ '--i': i }"><span>{{ t }}</span></span></span>
          </h1>
          <div class="aq-copy">
            <p class="aq-lede">{{ C.lede }}</p>
            <div class="aq-ctas">
              <a class="aq-btn" :href="download"><span class="aq-btn-names"><span v-for="n in names" :key="n.os" :class="{ on: n.os === os }">{{ n.text }}</span></span></a>
              <a class="aq-link" :href="docsHref">{{ C.docs }} <span aria-hidden="true">→</span></a>
            </div>
            <p class="aq-note">{{ C.heronote }}</p>
          </div>
          <div class="aq-panel">
            <div class="aq-scr"><Shot k="hero" :alt="alts.hero" sizes="(max-width: 1000px) 125vw, 900px" eager /></div>
            <div class="aq-alert aq-alert--hero" role="note">
              <div class="h"><i aria-hidden="true"></i>{{ C.idle[0] }}</div>
              <span class="s">{{ C.idle[1] }}</span>
              <div class="acts" aria-hidden="true"><span>{{ C.idle[2] }}</span><span>{{ C.idle[3] }}</span><span>{{ C.idle[4] }}</span></div>
            </div>
          </div>
        </div>
      </section>

      <div class="aq-rule" data-rule></div>

      <section class="aq-say">
        <div class="aq-wrap aq-g12">
          <p>{{ C.say[0] }}<span class="aq-mk" data-mk>{{ C.say[1] }}</span>{{ C.say[2] }}<span class="aq-mk" data-mk>{{ C.say[3] }}</span>{{ C.say[4] }}</p>
        </div>
      </section>

      <!-- 1 Same editor for every engine: engine table + DocumentDB picture -->
      <section class="aq-ch">
        <div class="aq-wrap aq-g12">
          <div class="aq-txtL">
            <h2 class="aq-hh"><span class="ln"><span>{{ ch[0].t }}</span></span></h2>
            <p class="aq-d aq-rise">{{ ch[0].d }}</p>
            <table class="aq-et aq-rise">
              <thead><tr><th v-for="h in C.tbl_h" :key="h" scope="col">{{ h }}</th></tr></thead>
              <tbody>
                <tr v-for="row in C.tbl" :key="row[0]" :data-engine="tiles[row[0]][0]">
                  <td><span class="aq-eng"><span class="aq-tile" aria-hidden="true">{{ tiles[row[0]][1] }}</span>{{ row[1] }}</span></td>
                  <td class="v">{{ row[2] }}</td>
                  <td>{{ row[3] }}</td>
                </tr>
              </tbody>
            </table>
            <ul class="aq-pts aq-rise"><li v-for="p in ch[0].pts" :key="p">{{ p }}</li></ul>
          </div>
          <div class="aq-picR aq-rise"><Shot k="documentdb" :alt="alts.documentdb" sizes="(max-width: 1000px) calc(100vw - 40px), 700px" /></div>
        </div>
      </section>

      <!-- 2 Raw values: rows fill into a grid -->
      <section class="aq-ch">
        <div class="aq-wrap aq-g12">
          <div class="aq-txtR">
            <h2 class="aq-hh"><span class="ln"><span>{{ ch[1].t }}</span></span></h2>
            <p class="aq-d aq-rise">{{ ch[1].d }}</p>
            <ul class="aq-pts aq-rise"><li v-for="p in ch[1].pts" :key="p">{{ p }}</li></ul>
          </div>
          <div class="aq-picL aq-ord2 aq-lo1">
            <figure class="aq-grid" data-stream>
              <figcaption class="aq-sr">A result grid receiving rows</figcaption>
              <div class="gh" aria-hidden="true"><span>shop · SELECT member_id, grade, order_cnt, total_amount …</span><span>{{ streamText }}</span></div>
              <div class="sc">
                <table>
                  <thead><tr><th><span class="aq-sr">#</span></th><th scope="col">member_id</th><th scope="col">grade</th><th scope="col" class="n">order_cnt</th><th scope="col" class="n">total_amount</th></tr></thead>
                  <tbody>
                    <tr v-for="(row, j) in ROWS" :key="j" :class="{ on: j < streamN }">
                      <td class="rn">{{ j + 1 }}</td><td>{{ row[0] }}</td><td>{{ row[1] }}</td><td class="n">{{ row[2] }}</td>
                      <td v-if="row[3] === null" class="n null">NULL</td><td v-else class="n">{{ row[3] }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <!-- 3 See what's still open: steps + labels picture with the idle card -->
      <section class="aq-ch">
        <div class="aq-wrap aq-g12">
          <div class="aq-txtL">
            <h2 class="aq-hh"><span class="ln"><span>{{ ch[2].t }}</span></span></h2>
            <p class="aq-d aq-rise">{{ ch[2].d }}</p>
            <div class="aq-steps">
              <div v-for="s in ch[2].steps" :key="s[0]" class="aq-rise"><b>{{ s[0] }}</b><span>{{ s[1] }}</span></div>
            </div>
          </div>
          <div class="aq-picR aq-over aq-rise aq-lo4">
            <Shot k="labels" :alt="alts.labels" sizes="(max-width: 1000px) calc(100vw - 40px), 700px" />
            <div class="aq-alert aq-card aq-c3" role="note">
              <div class="h"><i aria-hidden="true"></i>{{ C.idle[0] }}</div>
              <span class="s">{{ C.idle[1] }}</span>
              <div class="acts" aria-hidden="true"><span>{{ C.idle[2] }}</span><span>{{ C.idle[3] }}</span><span>{{ C.idle[4] }}</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4 Plans, sessions, deadlocks: plan picture with a cost card -->
      <section class="aq-ch">
        <div class="aq-wrap aq-g12">
          <div class="aq-txtR">
            <h2 class="aq-hh"><span class="ln"><span>{{ ch[3].t }}</span></span></h2>
            <p class="aq-d aq-rise">{{ ch[3].d }}</p>
            <ul class="aq-pts aq-rise"><li v-for="p in ch[3].pts" :key="p">{{ p }}</li></ul>
          </div>
          <div class="aq-picL aq-over aq-ord2 aq-rise aq-lo2">
            <Shot k="plan" :alt="alts.plan" sizes="(max-width: 1000px) calc(100vw - 40px), 600px" />
            <div class="aq-card aq-cost aq-c4" data-cost aria-hidden="true">
              <div v-for="b in COST" :key="b[0]"><span>{{ b[0] }}</span><i :style="{ '--v': b[1] }"></i><span>{{ b[2] }}</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5 Shortcuts: four staggered modules -->
      <section class="aq-ch">
        <div class="aq-wrap">
          <div class="aq-g12"><div class="aq-txtL"><h2 class="aq-hh"><span class="ln"><span>{{ ch[4].t }}</span></span></h2><p class="aq-d aq-rise">{{ ch[4].d }}</p></div></div>
          <div class="aq-mods">
            <div v-for="(m, j) in ch[4].mods" :key="m[0]" class="aq-mod aq-rise">
              <div class="aq-demo" :class="{ 'aq-demo--shot': j === 3 }" :aria-hidden="j < 3 ? 'true' : undefined">
                <div v-if="j === 0" class="aq-kbar">
                  <span class="q">{{ C.pal[0] }}</span>
                  <span class="r on">{{ C.pal[1] }}<span>⇧⌘J</span></span>
                  <span class="r">{{ C.pal[2] }}</span>
                  <span class="r">{{ C.pal[3] }}</span>
                </div>
                <pre v-else-if="j === 1" class="aq-sqlgen"><span class="c">{{ C.gen }}</span>
<span class="k">UPDATE</span> orders_member
  <span class="k">SET</span> grade = 'VIP'
  <span class="k">WHERE</span> id = 1048361;</pre>
                <pre v-else-if="j === 2" class="aq-sqlgen"><span class="k">SET</span> time_zone = '+09:00';
<span class="k">SET</span> search_path
  <span class="k">TO</span> app, public;</pre>
                <Shot v-else k="report" :alt="alts.report" sizes="(max-width: 600px) calc(100vw - 76px), 300px" />
              </div>
              <h3>{{ m[0] }}</h3>
              <p>{{ m[1] }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 6 Tables to packages · 7 Lock it and step away -->
      <section class="aq-ch">
        <div class="aq-wrap aq-g12">
          <div class="aq-txtL">
            <h2 class="aq-hh"><span class="ln"><span>{{ ch[5].t }}</span></span></h2>
            <p class="aq-d aq-rise">{{ ch[5].d }}</p>
            <ul class="aq-pts aq-rise"><li v-for="p in ch[5].pts" :key="p">{{ p }}</li></ul>
          </div>
          <div class="aq-picR aq-rise"><Shot k="objects" :alt="alts.objects" sizes="(max-width: 1000px) calc(100vw - 40px), 700px" /></div>
        </div>
      </section>
      <section class="aq-ch aq-ch--tight">
        <div class="aq-wrap aq-g12">
          <div class="aq-txtR">
            <h2 class="aq-hh"><span class="ln"><span>{{ ch[6].t }}</span></span></h2>
            <p class="aq-d aq-rise">{{ ch[6].d }}</p>
            <ul class="aq-pts aq-rise"><li v-for="p in ch[6].pts" :key="p">{{ p }}</li></ul>
          </div>
          <div class="aq-picL aq-ord2 aq-rise aq-lo3"><Shot k="unlock" :alt="alts.unlock" sizes="(max-width: 1000px) calc(100vw - 40px), 584px" /></div>
        </div>
      </section>

      <!-- 8 Getting started -->
      <section class="aq-ch">
        <div class="aq-wrap">
          <div class="aq-g12"><div class="aq-txtL"><h2 class="aq-hh"><span class="ln"><span>{{ ch[7].t }}</span></span></h2></div></div>
          <div class="aq-cols3">
            <div v-for="c in ch[7].cols" :key="c[0]" class="aq-rise"><b>{{ c[0] }}</b><p>{{ c[1] }}</p></div>
          </div>
        </div>
      </section>

      <section class="aq-endb">
        <h2 class="aq-rise">{{ C.end_t }}</h2>
        <p class="aq-rise">{{ C.end_d }}</p>
        <div class="aq-ctas aq-rise">
          <a class="aq-btn" :href="dlMac">{{ C.dl }}</a>
          <a class="aq-btn aq-btn--o" :href="dlWin">{{ C.dlw }}</a>
        </div>
      </section>

      <section class="aq-news">
        <h2>{{ C.news_t }}</h2>
        <p>{{ C.news_d }}</p>
        <div class="aq-ctas">
          <a class="aq-btn aq-btn--o aq-btn--sm" :href="repo">{{ C.news_a }} <span aria-hidden="true">↗</span></a>
          <a class="aq-btn aq-btn--o aq-btn--sm" :href="`${repo}/releases.atom`">{{ C.news_b }} <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>

    <footer class="aq-foot">
      <div class="in">
        <span class="aq-brand"><img :src="withBase('/mark.svg')" alt="" width="18" height="18" /><span class="aq-wordmark">Argus<span class="q">Query</span></span></span>
        <nav aria-label="Footer">
          <a :href="docsHref">{{ C.links[0] }}</a>
          <a :href="relHref">{{ C.links[1] }}</a>
          <a :href="`${repo}/blob/main/LICENSE`">{{ C.links[2] }}</a>
          <a :href="`${repo}/blob/main/THIRD_PARTY_NOTICES.md`">{{ C.links[3] }}</a>
          <a :href="`${repo}/issues`">{{ C.links[4] }}</a>
        </nav>
        <p class="fine">{{ fine }}</p>
      </div>
    </footer>
  </div>
</template>
