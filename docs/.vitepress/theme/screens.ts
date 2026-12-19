// Screenshots for the landing page (docs/public/screens/). A key without files
// shows a "capture pending" frame; add the file names once QA delivers them
// (mock data only — no internal names, hosts, accounts or database names).
// Every shot has a dark and a light file and follows the site theme (DSN-R36 ②).
// `w` is the CSS width in px (the 2× file's pixel width ÷ 2): a cropped shot is
// never stretched past it and never shown below 0.6× of it (DSN-R36 ⑤).
export type Shot = { dark?: string; light?: string; w?: number };

export const shots: Record<string, Shot> = {
  hero: {}, // main window, S01 · S06 framing — whole app content, 1440×900 @2x
  labels: {}, // environment labels: S22 label settings + a labelled tab's top edge
  transactions: {}, // S06 toolbar Uncommitted button + its popover
  results: {}, // S43 result grid with Fetch next / Fetch all
  objects: {}, // S25 tree + S31 table detail tab
  plan: {}, // S12 · S13 diagnostics drawer — plan
  deadlock: {}, // S16 diagnostics drawer — deadlock
  documentdb: {}, // DocumentDB tab with find results (grid)
  unlock: {}, // S26 unlock at start
};
