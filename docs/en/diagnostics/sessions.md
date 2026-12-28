---
title: Sessions
version: 1.2.0
---

# Sessions

> Applies to: 1.2.0 and later · Engine: all

See the sessions and lock-wait chains of the server you're connected to, and cancel a session's statement or stop the session. Two places show them — the **Sessions** tab of the **diagnostics drawer**, and a **session tab** opened in the editor area. Their contents are the same.

## Sessions in the drawer

The **SESSION** button in the top bar (press again to close). It shows the sessions on the server of the current tab's connection.

| Part | What it does |
| --- | --- |
| Filter | **All** · **Active** · **Long running** · **Idle in transaction**, **Hide Sleep without a transaction** (MySQL) |
| **Lock wait chain** | Blocking session → waiting session. Session rows get **Blocking** · **Waiting for lock** badges |
| Refresh | **Refresh** · **Auto refresh** (off · 5 · 15 s) |
| Sort | Click a column header for ascending ▲ · descending ▼ · original order (time columns start descending). Numbers sort as numbers, empty values always go last. Kept after a refresh |
| **Find sessions** | Filters by text across visible and hidden columns and highlights the matches (`n / total`). Works together with the filters and sorting, and stays after a refresh. `⌘F` (`Ctrl+F` on Windows) in the table; Esc clears it |
| Session details | Pick a row for every column and the current statement, with **Execution plan** · **Query Cancel** · **Session Kill** — see "Pinned session details" below |

- Move between rows with ↑↓; after a refresh the chosen session (by ID) stays chosen.
- In a narrow drawer only the key columns show — "N hidden columns — widen the drawer to see them; their values are in the details below".
- This app's own sessions show a **Mine** badge — `Mine · tab name` · `Mine · Explorer` · `Mine · File run …`. On a tab session, **Go to tab** ([Commits and transactions](../running/transactions.md)).
- When your statement waits for a lock: "Waiting for a lock — see Diagnostics › Sessions / lock waits".

## Session tab — `⇧⌘J`

Opens sessions as a tab in the editor area — for keeping them up wider and longer than the drawer.

| Open from | |
| --- | --- |
| **Open session tab** · `⇧⌘J` on macOS · `Ctrl+Shift+J` on Windows | |
| **Open as tab ↗** in the drawer's Sessions | That connection |
| Right-click a connection › **View sessions** | My connections and ARGUS |

- The tab is named `Sessions · {connection}` with a session badge and the environment label. **One tab per connection** — opening the same connection again goes to that tab.
- Choose the **Connection to watch** in the tab header (choosing connects). If it isn't connected: "{connection} — not connected." · **Connect**.
- Auto refresh off · 2 · 5 · 10 · 30 s, with **Pause** · **Resume**. It pauses while the tab isn't visible.
- Change the shortcut in **Settings › Keyboard shortcuts**.

## Pinned session details

Session details are pinned apart from the table — a **panel to the right** when there's room (the session tab and so on), **below the table** when narrow (the drawer). Each scrolls on its own.

- Drag the divider to resize (remembered), and **Collapse detail** · **Expand detail**.
- Before you pick a row, it asks you to pick a session in the table.
- If the chosen session is hidden by a filter: "Hidden by the current filter." If it leaves the list, its last values stay as `Ended · {time}` and the action buttons turn off.

## Query Cancel · Session Kill

Buttons in session details — the milder **Query Cancel** first. Pressing one opens the **Stop session {id}** confirmation, where **How to stop it** offers both, with the engine command shown as-is.

| Engine | Query Cancel | Session Kill |
| --- | --- | --- |
| MySQL | `KILL QUERY {id}` — stops only the running statement. The connection and transaction stay | `KILL {id}` — the open transaction is rolled back |
| PostgreSQL | `pg_cancel_backend({pid})` — cancels only the running statement (off when it isn't active) | `pg_terminate_backend({pid})` — ends the backend and rolls back the open transaction |
| Oracle | — | `ALTER SYSTEM KILL SESSION '{sid},{serial#}'` — without the privilege, retries with `rdsadmin.rdsadmin_util.kill` (Amazon RDS) |
| DocumentDB | `killOp({opid})` — stops the running operation (op). The connection stays | — |

- On a production connection it adds "This is a production connection. Confirming runs it at once and can't be undone."
- You can stop your own tab sessions too — "This is this app's {tab} session — the database rolls back its N uncommitted statements". Explorer and file-run sessions can't be stopped.
- If the session is still listed afterwards, the app says so.

## The plan a session is using now

**Execution plan** in session details opens **the actual plan of the statement that session is running now** in a new SQL tab (`Plan of session {id}`). The tab starts with `-- session {id} · statement running at {time} … — not run here` and the statement; the result pane shows **Plan N** and the drawer the analysis (source `session {id} · plan in use now`).

| Engine | |
| --- | --- |
| Oracle | The plan of the cursor the server is using (`DISPLAY_CURSOR`) |
| MySQL | `EXPLAIN FOR CONNECTION` |
| PostgreSQL | Not available — it doesn't hand out another session's plan (see auto_explain logs) |
| DocumentDB | Not available |

- With no statement running: "No statement is running now".

## Privileges needed

| Engine | |
| --- | --- |
| MySQL 8 | Lock wait chain: SELECT on the `sys` schema, or PROCESS with SELECT on `performance_schema` |
| Oracle | `SELECT ON V_$SESSION` (list · lock waits · stopping), `ALTER SYSTEM` (stopping — on RDS, execute on `rdsadmin.rdsadmin_util.kill`) |

Without them, the database's message and the privilege needed appear instead of the list.
