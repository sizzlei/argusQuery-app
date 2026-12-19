// Screenshots for the landing page (docs/public/screens/): WebP from the page
// session's 2× captures of the app's mock backend (tool/qa/probes/
// landing-capture.mjs.txt — mock data only: no internal names, hosts, accounts
// or database names). Every shot has a dark and a light file and follows the
// site theme. `w` × `h` is the CSS size (the 2× file's pixels ÷ 2), written on
// <img> so the page doesn't shift while images load. `sm` lists the smaller
// copies (<key>-<theme>-w960.webp …, same picture) offered through srcset, so a
// phone doesn't fetch the 2× file (PG-R13 core-web-vitals: mobile LCP).
export type Shot = { dark: string; light: string; w: number; h: number; sm: number[] };

const pair = (key: string, w: number, h: number, sm: number[] = []): Shot => ({ dark: `${key}-dark`, light: `${key}-light`, w, h, sm });

export const shots: Record<string, Shot> = {
  hero: pair('hero', 1440, 900, [960, 1440]), // main window: tree + editor + result grid
  results: pair('results', 1170, 570, [960, 1440]), // result grid with Fetch next / Fetch all
  plan: pair('plan', 600, 400), // diagnostics drawer — plan, Analysis view
  deadlock: pair('deadlock', 600, 400), // diagnostics drawer — deadlock
  objects: pair('objects', 1120, 560, [960, 1440]), // tree + table detail tab (16:8, PG-R13)
  documentdb: pair('documentdb', 1440, 700, [960, 1440]), // DocumentDB tab with find results
  labels: pair('labels', 864, 960, [960]), // Settings › Environment labels over a labelled tab (fills the tall bento cell)
  transactions: pair('transactions', 770, 480, [960]), // toolbar Uncommitted + statement list (16:10, PG-R13)
  unlock: pair('unlock', 584, 433), // unlock at start
};
