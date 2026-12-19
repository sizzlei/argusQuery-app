// Screenshots for the landing page (docs/public/screens/): WebP from the page
// session's 2× captures of the app's mock backend (tool/qa/probes/
// landing-capture.mjs.txt — mock data only: no internal names, hosts, accounts
// or database names). Every shot has a dark and a light file and follows the
// site theme. `w` × `h` is the CSS size (the 2× file's pixels ÷ 2), written on
// <img> so the page doesn't shift while images load. `sm` lists the smaller
// copies (<key>-<theme>-w960.webp …, same picture) offered through srcset, so a
// phone doesn't fetch the 2× file (PG-R13 core-web-vitals: mobile LCP).
//
// `covers` (DSN-R46 · DESIGN 5.16 움직임): a box over part of the picture in that
// part's own background color, taken away once by the landing motion — the
// hero's result rows fill in (steps of one row) and the plan's cost bar fills.
// Coordinates are CSS px of the shot (w × h); colors are sampled from the files.
// Recapturing a shot means measuring these again.
export type Cover = { x: number; y: number; w: number; h: number; dark: string; light: string };
export type Shot = { dark: string; light: string; w: number; h: number; sm: number[]; covers?: Record<string, Cover> };

const pair = (key: string, w: number, h: number, sm: number[] = [], covers?: Record<string, Cover>): Shot => ({ dark: `${key}-dark`, light: `${key}-light`, w, h, sm, covers });

export const shots: Record<string, Shot> = {
  hero: pair('hero', 1440, 900, [960, 1440], { rows: { x: 271, y: 449, w: 1169, h: 325, dark: '#1e1f23', light: '#f3f5f7' } }), // main window: tree + editor + result grid (cover: 12 rows × 27 px under the header)
  results: pair('results', 1170, 570, [960, 1440]), // result grid with Fetch next / Fetch all
  plan: pair('plan', 600, 400, [], { bar: { x: 505, y: 306, w: 72, h: 14, dark: '#2f2b2c', light: '#fef8f3' } }), // diagnostics drawer — plan, Analysis view (cover: the Table scan cost bar)
  deadlock: pair('deadlock', 600, 400), // diagnostics drawer — deadlock
  objects: pair('objects', 1120, 560, [960, 1440]), // tree + table detail tab (16:8, PG-R13)
  documentdb: pair('documentdb', 1440, 700, [960, 1440]), // DocumentDB tab with find results
  labels: pair('labels', 744, 823, [960]), // Settings › Environment labels over labelled connections and tab, cut 24 px under the dialog (PG-R16 ⓐ; window 760 wide so it fills the tall bento cell)
  transactions: pair('transactions', 770, 480, [960]), // toolbar Uncommitted + statement list (16:10, PG-R13)
  unlock: pair('unlock', 584, 433), // unlock at start
};
