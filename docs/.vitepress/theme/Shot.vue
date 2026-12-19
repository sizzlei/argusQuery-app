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
    <img v-if="s.dark" :class="{ 'only-dark': s.light }" loading="lazy" :src="withBase('/screens/' + s.dark)" :alt="alt" />
    <img v-if="s.light" :class="{ 'only-light': s.dark }" loading="lazy" :src="withBase('/screens/' + s.light)" :alt="alt" />
  </figure>
  <figure v-else class="aq-shot pending" role="img" :aria-label="pending + ' — ' + alt"><span>{{ pending }}</span></figure>
</template>
