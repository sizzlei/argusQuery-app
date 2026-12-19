// Screenshots for the landing page (docs/public/screens/). A key without files
// shows a "capture pending" frame; add the file names once QA delivers them
// (mock data only — no internal names, hosts, accounts or database names).
// With both themes, the shot follows the site theme.
export type Shot = { dark?: string; light?: string };

export const shots: Record<string, Shot> = {
  hero: {}, // main window (S01) — dark and light
  connection: {}, // manual connection form (S04)
  transactions: {}, // AutoCommit off + uncommitted list (S06)
  results: {}, // result grid with Fetch all (C · D)
  objects: {}, // table detail tab (S31)
  diagnose: {}, // diagnostics drawer — plan (S13)
  documentdb: {}, // DocumentDB tab with find results (H)
  security: {}, // lock screen (S27)
};
