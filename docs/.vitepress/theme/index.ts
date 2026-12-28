// Default VitePress theme with the ArgusQuery wordmark beside the logo
// (DESIGN 1: Chakra Petch 700, "Argus" text-strong + "Query" accent-text) and
// the landing page as a custom layout (`layout: landing` in ko/ · en/index.md).
import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Landing from './Landing.vue';
import Shot from './Shot.vue';
import ReleaseDownloads from './ReleaseDownloads.vue';
import NavDownload from './NavDownload.vue';
import './style.css';
import './landing.css';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-after': () => h('span', { class: 'aq-wordmark' }, ['Argus', h('span', { class: 'q' }, 'Query')]),
      'nav-bar-content-after': () => h(NavDownload),
    }),
  enhanceApp({ app }) {
    app.component('landing', Landing);
    app.component('Shot', Shot);
    app.component('ReleaseDownloads', ReleaseDownloads);
  },
} satisfies Theme;
