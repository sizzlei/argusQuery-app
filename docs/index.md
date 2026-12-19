---
layout: page
title: ArgusQuery
---

<script setup>
import { onMounted } from 'vue';
import { withBase } from 'vitepress';
// Opens the docs in the reader's language (Korean or English).
onMounted(() => {
  const ko = (navigator.languages || [navigator.language]).some((l) => l.toLowerCase().startsWith('ko'));
  location.replace(withBase(ko ? '/ko/' : '/en/'));
});
</script>

[한국어](./ko/) · [English](./en/)

[이용 약관 · Terms of use](https://github.com/sizzlei/argusQuery-app/blob/main/LICENSE) · [제3자 고지 · Third-party notices](https://github.com/sizzlei/argusQuery-app/blob/main/THIRD_PARTY_NOTICES.md)
