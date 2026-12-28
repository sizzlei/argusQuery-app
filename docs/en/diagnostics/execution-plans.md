---
title: Execution plans
version: 1.2.0
---

# Execution plans

> Applies to: 1.2.0 and later · Engine: all

The **raw plan** comes out in the result pane exactly as the database returns it, and the **Execution plan** tab of the **diagnostics drawer** on the right shows its **analysis**.

## Getting a plan

| How | Result |
| --- | --- |
| Top bar **EXPLAIN** · `⌥⌘E` (`Ctrl+Alt+E` on Windows) | The plan of the statement at the cursor. A **Plan N** tab in the result pane (header `EXPLAIN done`); the drawer opens if closed and shows the analysis |
| Type `EXPLAIN …` in the editor and run it | A **Plan N** tab in the result pane (see "Typed EXPLAIN" below) |
| **Execution plan** in session details | The plan that session is using now, in a new SQL tab ([Sessions](./sessions.md#the-plan-a-session-is-using-now)) |

- The top bar's **EXPLAIN** · **SESSION** · **DEADLOCK** buttons open the drawer on that tab. If that tab is open, they close it; if another tab is open, they switch. In a narrow window only the icons show.
- **Run as** at the top of the drawer always starts at **EXPLAIN** (plan only). **EXPLAIN ANALYZE** (really runs — below) can be pressed only after you've seen that statement's EXPLAIN plan, and **View** chooses the format where the engine has several. MySQL `EXPLAIN ANALYZE` is TREE format.
- `⌥⌘E` and typed EXPLAIN share the Plan tab numbering.

## Analysis

| Part | What it shows |
| --- | --- |
| Summary | Engine · format · `estimate` badge · total cost · node count · badges such as **Full scan** and **Sort** |
| Operation tree | One row per operation — table · alias · index, cost · estimated rows · self bar. The most expensive is highlighted as the top cost |
| Badges | **Full scan** · **Full index read** · **Temporary table** · **Sort** · **Join buffer** · `candidate {index} not used` |

- The raw plan stays as-is in the **Plan N** tab of the result pane — the analysis is an aid beside it.
- Picking another tab in the result pane (results · messages) leaves the drawer on **the last plan**. A source line says `Plan N · ⌥⌘E` (or `· typed EXPLAIN`), and if you came from another plan, `Show Plan N again`.

## Operation ↔ result row ↔ editor line

Pick an operation in the analysis and **its row in the result pane** and **its table and condition lines in the editor** are selected with it. Picking a row in the result pane selects the operation too.

- The status line at the bottom of the drawer says what was picked — for example "Picked row 4 of Plan 2 in the results and orders on line 12 in the editor."
- If it can't be found, the status line says why — "Not found in the editor — the node comes from a subquery or a view." · "The table format in the results has no row for this step — one row per table."
- If you edit the text after getting the plan: "The editor changed since the plan was made — lines may not match." · **Run again**.

## Typed EXPLAIN

When a statement you run in the editor is an execution plan, the result tab is **Plan N** instead of **Result N**, and the result line shows `Typed · lines {a}–{b}` with **Show analysis**.

| Drawer | What happens |
| --- | --- |
| Open on the Execution plan tab | It **follows** the new plan (the status line says so once) |
| Closed | It doesn't open — use **Show analysis** |
| On Sessions or Deadlocks | It stays there; a dot appears on the Execution plan tab — use **Show analysis** |

Recognized: MySQL `EXPLAIN` · `DESC` (+ a statement, `FORMAT=…`) · PostgreSQL `EXPLAIN …` (a `QUERY PLAN` result) · Oracle `DBMS_XPLAN` output (`PLAN_TABLE_OUTPUT` — `EXPLAIN PLAN FOR` alone returns no result) · DocumentDB `explain()`.

### MySQL table format

If a typed MySQL `EXPLAIN` is in table format (TRADITIONAL), the analysis runs it once more as `EXPLAIN FORMAT=TREE` in the same session — "↻ Re-ran as TREE — Plan N in the results stays as typed (table)". Result rows are matched by **table name and alias** (one row per table).

- If that fails: "Couldn't re-run as TREE — only what the table format holds is shown (no cost, self or join method)." with the database's message.

## EXPLAIN ANALYZE — really runs

**EXPLAIN ANALYZE** **runs the statement to the end** to show actual rows and time. That's why it turns on only after you've seen the plan with EXPLAIN — until then it's off with "See the plan with EXPLAIN first — ANALYZE actually runs the statement." A different statement goes back to EXPLAIN. An `EXPLAIN ANALYZE …` you type in the editor still runs as written.

| Statement | Before it runs |
| --- | --- |
| Reads (SELECT and so on) | Runs right away (production connections ask — below) |
| Writes (INSERT · UPDATE · DELETE · MERGE) | **Run it and roll back?** — "This statement really runs, then is rolled back. Sequences, MyISAM tables and what triggers wrote elsewhere are not undone." · **Cancel** · **Run, then roll back** |

- Afterwards: "Ran, then rolled back — N rows changed → undone".
- Not available (button off, with a tooltip): DDL and PL/SQL blocks (they commit at once and can't be undone), DocumentDB `update` · `delete` (the server doesn't support `executionStats`).
- On a read-only connection, write statements aren't sent.

### Oracle

The statement runs in the same session and its result is read to the end; the actual plan comes from `DBMS_XPLAN.DISPLAY_CURSOR` (`ALLSTATS LAST`), then everything is rolled back. The analysis shows "N rows read · statement ran s".

- Available for SELECT · INSERT · UPDATE · DELETE · MERGE.
- Without privileges on the plan views (`V$SQL` · `V$SQL_PLAN` · `V$SQL_PLAN_STATISTICS_ALL`) it stops before running and shows "Couldn't get the plan after running" with the message (the privilege needed) · **View with EXPLAIN** · **Try again**.

### Production connections

On connections treated as production, EXPLAIN ANALYZE is **off by default** — "Run-then-plan is off on production connections — turn it on in Settings › Execution plan".

- Turn on **Settings › Execution plan › Use EXPLAIN ANALYZE on production connections too** to use it. Then, on production connections, **even read statements** ask "Run it on production?" (Production connection — the statement really runs to the end), and the roll-back confirmation for writes gets a production line.

## Pasted plans

Even without a connection, paste plan output from elsewhere into the **TXT** field of the drawer's Execution plan tab for analysis only.
