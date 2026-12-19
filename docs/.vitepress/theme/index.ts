// Default VitePress theme with the ArgusQuery wordmark beside the logo
// (DESIGN 1: Chakra Petch 700, "Argus" text-strong + "Query" accent-text).
import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import './style.css';

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-title-after': () => h('span', { class: 'aq-wordmark' }, ['Argus', h('span', { class: 'q' }, 'Query')]),
    }),
};
