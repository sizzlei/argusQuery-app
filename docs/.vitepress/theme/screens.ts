// Screenshots for the landing page (docs/public/screens/, WebP from QA's 2×
// PNG captures in tool/qa/screens/landing/ — mock data only: no internal
// names, hosts, accounts or database names). Every shot has a dark and a light
// file and follows the site theme (DSN-R36 ②). `w` is the CSS width in px (the
// 2× file's pixel width ÷ 2): a cropped shot is never stretched past it and
// never shown below 0.6× of it in the 960 column (DSN-R36 ⑤). The hero has no
// `w`: it fills its 1200 frame.
export type Shot = { dark?: string; light?: string; w?: number };

const pair = (key: string, w?: number): Shot => ({ dark: `${key}-dark.webp`, light: `${key}-light.webp`, w });

export const shots: Record<string, Shot> = {
  hero: pair('hero'), // main window, S01 · S06 framing — 2880×1800
  labels: pair('labels', 898), // S22 label settings + a labelled tab's top edge
  transactions: pair('transactions', 1170), // S06 toolbar Uncommitted + popover
  results: pair('results', 1170), // S43 result grid with Fetch next / Fetch all
  objects: pair('objects', 1440), // S25 tree + S31 table detail tab
  plan: pair('plan', 600), // S13 diagnostics drawer — plan
  deadlock: pair('deadlock', 600), // S16 diagnostics drawer — deadlock
  documentdb: pair('documentdb', 1440), // DocumentDB tab with find results
  unlock: pair('unlock', 584), // S26 unlock at start
};
