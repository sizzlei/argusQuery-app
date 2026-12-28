<script setup lang="ts">
// A download button at the end of the top bar, on the landing page only
// (DSN-R91: wordmark · Docs · Releases · Terms · Download). The bar follows the
// locale, so the button does too; it opens the latest release.
import { computed } from 'vue';
import { useData } from 'vitepress';

const { frontmatter, lang } = useData();
const show = computed(() => frontmatter.value.layout === 'landing');
const label = computed(() => (lang.value.toLowerCase().startsWith('ko') ? '내려받기' : 'Download'));
</script>

<template>
  <a v-if="show" class="aq-navdl" href="https://github.com/sizzlei/argusQuery-app/releases/latest">{{ label }}</a>
</template>
