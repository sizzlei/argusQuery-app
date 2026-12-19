// Screenshots for the landing page (docs/public/screens/). A key without files
// shows a "capture pending" frame; add the file names once QA delivers them
// (mock data only — no internal names, hosts, accounts or database names).
export type Shot = { dark?: string; light?: string; width?: number; height?: number };

export const shots: Record<string, Shot> = {
  hero: {},
  diagnose: {},
  objects: {},
  results: {},
  transactions: {},
  security: {},
  documentdb: {},
};
