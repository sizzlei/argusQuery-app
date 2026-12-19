<script setup lang="ts">
// A landing-page screenshot by key (screens.ts), or a "capture pending" frame.
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { shots } from './screens';

const props = defineProps<{ k: string; alt: string }>();
const { lang } = useData();
const s = computed(() => shots[props.k] ?? {});
const style = computed(() => (s.value.w ? { width: `${s.value.w}px` } : undefined));
const pending = computed(() => (lang.value.toLowerCase().startsWith('ko') ? '화면 캡처 준비 중' : 'Screenshot coming soon'));
</script>

<template>
  <figure v-if="s.dark || s.light" class="aq-shot" :style="style">
    <!-- On a narrow screen a shot shrinks below 0.6× (DSN-R36 ⑤ can't hold at 400): the link opens it at full size. -->
    <a v-if="s.dark" :class="{ 'only-dark': s.light }" :href="withBase('/screens/' + s.dark)" target="_blank" rel="noopener"><img loading="lazy" :src="withBase('/screens/' + s.dark)" :alt="alt" /></a>
    <a v-if="s.light" :class="{ 'only-light': s.dark }" :href="withBase('/screens/' + s.light)" target="_blank" rel="noopener"><img loading="lazy" :src="withBase('/screens/' + s.light)" :alt="alt" /></a>
  </figure>
  <figure v-else class="aq-shot pending" role="img" :aria-label="pending + ' — ' + alt"><span>{{ pending }}</span></figure>
</template>
