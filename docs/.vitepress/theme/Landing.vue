<script setup lang="ts">
// Landing page (frontmatter `layout: landing` in ko/index.md and en/index.md).
// Flow after the reference intro page: hero (three buttons + screenshot) → numbered
// contents → requirements → main features (cards) → numbered guide sections →
// footer. The hero comes from the frontmatter (`hero:`); everything else is the
// page's Markdown, so the research session can review it like the drafts.
// Look: ArgusQuery brand (DESIGN 1 · 2 · 3), not a copy of the reference page.
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import Shot from './Shot.vue';

type Action = { text: string; link: string; primary?: boolean };
type Hero = { title: string; lede: string; actions: Action[]; fine?: string; alt: string };

const { frontmatter, lang } = useData();
const hero = computed(() => frontmatter.value.hero as Hero);
const repo = 'https://github.com/sizzlei/argusQuery-app';
const isKo = computed(() => lang.value.toLowerCase().startsWith('ko'));
const f = computed(() =>
  isKo.value
    ? { docs: '설명서', download: '내려받기', terms: '이용 약관', notices: '제3자 고지', issues: '문의와 버그 제보', mock: '이 페이지의 화면은 가짜 데이터로 찍었습니다.', line: '© 2026 sizzlei. 무료로 쓸 수 있지만 오픈소스가 아닙니다.' }
    : { docs: 'Docs', download: 'Download', terms: 'Terms of use', notices: 'Third-party notices', issues: 'Questions and bug reports', mock: 'The screens on this page were taken with mock data.', line: '© 2026 sizzlei. Free to use, but not open source.' },
);
const href = (link: string) => (/^(https?:|#)/.test(link) ? link : withBase(link));
</script>

<template>
  <div class="aq-landing">
    <section class="aq-hero">
      <div class="wrap">
        <img class="mark" :src="withBase('/appicon.svg')" alt="" width="104" height="104" />
        <h1>{{ hero.title }}</h1>
        <p class="lede">{{ hero.lede }}</p>
        <div class="actions">
          <a v-for="a in hero.actions" :key="a.link" :class="['btn', { primary: a.primary }]" :href="href(a.link)">{{ a.text }}</a>
        </div>
        <p v-if="hero.fine" class="fine" v-html="hero.fine"></p>
      </div>
      <div class="wide"><Shot k="hero" :alt="hero.alt" /></div>
    </section>

    <div class="wrap">
      <Content class="vp-doc aq-body" />
    </div>

    <footer class="aq-bottom">
      <div class="wrap">
        <div class="brand"><img :src="withBase('/mark.svg')" alt="" width="22" height="22" /><span class="aq-wordmark">Argus<span class="q">Query</span></span></div>
        <nav class="links" :aria-label="f.docs">
          <a :href="withBase(isKo ? '/ko/guide' : '/en/guide')">{{ f.docs }}</a>
          <a :href="`${repo}/releases`">{{ f.download }}</a>
          <a :href="`${repo}/blob/main/LICENSE`">{{ f.terms }}</a>
          <a :href="`${repo}/blob/main/THIRD_PARTY_NOTICES.md`">{{ f.notices }}</a>
          <a :href="`${repo}/issues`">{{ f.issues }}</a>
        </nav>
        <p>{{ f.mock }} {{ f.line }}</p>
      </div>
    </footer>
  </div>
</template>
