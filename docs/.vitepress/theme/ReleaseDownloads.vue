<script setup lang="ts">
// Downloads of one release on the release pages (PG-006): the two zips with
// their fixed names (PG-R14) and .sha256, and the release on GitHub. Links go
// to that tag, not to `latest`, so an older release keeps its own files.
import { computed } from 'vue';
import { useData } from 'vitepress';
import { VPButton } from 'vitepress/theme';

const props = defineProps<{ tag: string }>();
const { lang } = useData();
const ko = computed(() => lang.value.toLowerCase().startsWith('ko'));
const base = computed(() => `https://github.com/sizzlei/argusQuery-app/releases/download/${props.tag}/`);
const mac = 'ArgusQuery-macos-universal.zip';
const win = 'ArgusQuery-windows-amd64.zip';
const t = computed(() =>
  ko.value
    ? { mac: 'macOS용 내려받기', win: 'Windows용 내려받기', sums: 'SHA-256', gh: 'GitHub에서 보기' }
    : { mac: 'Download for macOS', win: 'Download for Windows', sums: 'SHA-256', gh: 'View on GitHub' },
);
</script>

<template>
  <div class="aq-rel-dl vp-raw">
    <div class="aq-rel-buttons">
      <VPButton tag="a" size="medium" theme="brand" :text="t.mac" :href="base + mac" />
      <VPButton tag="a" size="medium" theme="alt" :text="t.win" :href="base + win" />
    </div>
    <p class="aq-rel-links">
      {{ t.sums }}: <a :href="base + mac + '.sha256'">macOS</a> · <a :href="base + win + '.sha256'">Windows</a>
      <span class="sep" aria-hidden="true">|</span>
      <a :href="`https://github.com/sizzlei/argusQuery-app/releases/tag/${tag}`" target="_blank" rel="noopener">{{ t.gh }}<span aria-hidden="true"> ↗</span></a>
    </p>
  </div>
</template>
