// Screenshots for the landing page (docs/public/screens/): WebP from the page
// session's 2× captures of the app's mock backend, v1.2.0 build with the
// English UI (tool/qa/probes/landing-capture-v120.mjs.txt, PG-009 ① · DSN-R91 —
// mock data only: no internal names, hosts, accounts or database names). Every
// shot has a dark and a light file and follows the site theme. `w` × `h` is the
// CSS size (the 2× file's pixels ÷ 2), written on <img> so the page doesn't
// shift while images load. `sm` lists the smaller copies (<key>-<theme>-w960.webp
// …, same picture) offered through srcset, so a phone doesn't fetch the 2× file.
export type Shot = { dark: string; light: string; w: number; h: number; sm: number[] };

const pair = (key: string, w: number, h: number, sm: number[] = []): Shot => ({ dark: `${key}-dark`, light: `${key}-light`, w, h, sm });

export const shots: Record<string, Shot> = {
  hero: pair('hero', 1440, 900, [960, 1440]), // main window: tree + editor + result grid
  documentdb: pair('documentdb', 1440, 700, [960, 1440]), // DocumentDB tab, find results as a table
  labels: pair('labels', 898, 747, [960]), // Settings › Environment labels over the stg-oracle tab
  plan: pair('plan', 600, 340), // diagnostics drawer — execution plan
  objects: pair('objects', 1120, 560, [960, 1440]), // tree + table detail tab
  unlock: pair('unlock', 584, 449), // Open ArgusQuery at start
  report: pair('report', 648, 689, [960]), // Help › Report a problem
};
