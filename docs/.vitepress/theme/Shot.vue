<script setup lang="ts">
// A landing-page screenshot by key (screens.ts) in the site theme's colors.
// One <picture> per shot: the browser fetches only the dark or the light file,
// and from srcset only the size the layout needs (`sizes` from the caller).
// Before hydration the theme choice follows the OS setting (the theme's own
// default); after it, the site theme switch (isDark) decides. Clicking opens
// the full 2× file — on a narrow screen a shot is shown well below 1×.
import { computed, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';
import { shots } from './screens';

const props = defineProps<{ k: string; alt: string; sizes?: string; eager?: boolean }>();
const { isDark } = useData();
const s = computed(() => shots[props.k]);
const mounted = ref(false);
onMounted(() => (mounted.value = true));
const darkMedia = computed(() => (mounted.value ? (isDark.value ? 'all' : 'not all') : '(prefers-color-scheme: dark)'));
const url = (name: string) => withBase(`/screens/${name}.webp`);
const set = (name: string) => [...s.value.sm.map((w) => `${url(`${name}-w${w}`)} ${w}w`), `${url(name)} ${s.value.w * 2}w`].join(', ');
const full = computed(() => url(mounted.value && !isDark.value ? s.value.light : s.value.dark));
// Covers (screens.ts) as % of the shot, so they follow it at every width.
const pct = (a: number, b: number) => `${(a / b) * 100}%`;
const covers = computed(() =>
  Object.entries(s.value.covers ?? {}).map(([name, c]) => ({
    name,
    style: { left: pct(c.x, s.value.w), top: pct(c.y, s.value.h), width: pct(c.w, s.value.w), height: pct(c.h, s.value.h), '--cd': c.dark, '--cl': c.light },
  })),
);
</script>

<template>
  <figure v-if="s" class="aq-shot">
    <a :href="full" target="_blank" rel="noopener">
      <picture>
        <source :srcset="set(s.dark)" :sizes="sizes" :media="darkMedia" />
        <img
          :src="url(s.light)"
          :srcset="set(s.light)"
          :sizes="sizes"
          :alt="alt"
          :width="s.w"
          :height="s.h"
          :loading="eager ? 'eager' : 'lazy'"
          :fetchpriority="eager ? 'high' : undefined"
          decoding="async"
        />
      </picture>
      <span v-for="c in covers" :key="c.name" :class="['aq-cover', 'aq-cover--' + c.name]" :style="c.style" aria-hidden="true"><i></i></span>
    </a>
  </figure>
</template>
