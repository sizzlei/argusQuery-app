---
title: Query history
version: 1.1.0
---

# Query history

> Applies to: 1.1.0 and later · Engines: all

Statements you run are kept with their connection, database, time and result — **on this computer only**. Nothing is sent to a server.

## Where to open it

| From | How | What you see |
| --- | --- | --- |
| Menu | **View › Query history** · macOS `⇧⌘H` · Windows `Ctrl+Shift+H` | History of all connections |
| Result tab (right-click) | **History of this statement** | Entries found by the statement's first line (all time) |
| Connection (right-click) | **History of this connection** | That connection's history (all time) |

## Find and filter

Narrow the list from the top of the window.

- **Find — statement · connection · database**: searches statement text, connection names and database names.
- **Connection: all ▾**: one connection only.
- **Period**: 1 day · 7 days (default) · 30 days · All time.
- **Failed only**: runs that failed or were cancelled.

The list is newest first, grouped by date (Today · Yesterday · date). Each entry shows the time, a status dot (Succeeded · Failed · Cancelled), the statement's first line, the connection and its environment label, the database, and the result (rows fetched or `N rows changed`). Up to the **latest 500** entries are shown at once — if there are more, "Showing the latest 500 — narrow with Find." appears.

If nothing is found, **Search all time** widens the period.

## Use a statement again

Select an entry to see the full statement and, if it failed, the error, plus the connection, database, tab, result and time.

| Button | What it does |
| --- | --- |
| **Open in new tab** (Enter) | Puts the statement in a new editor tab and assigns its connection (for DocumentDB, its database too) |
| **Insert into current tab** | Inserts the statement at the cursor in the current editor tab |
| **Copy** | Copies the statement |

**It opens without running.** Even a statement from a production database runs only when you run it yourself.

## What is kept — and what isn't

- Kept: the statement, connection name, environment label, engine, database, tab, result (succeeded · failed · cancelled, rows fetched · rows changed), time taken, and the first line of an error.
- **Result rows (data) are not kept.**
- **Password literals are saved masked as `***`** — in statements like `CREATE USER … IDENTIFIED BY '…'`, `ALTER USER … PASSWORD '…'`, `SET PASSWORD = '…'`, and DocumentDB `pwd: "…"` or `changeUserPassword(…)`. Column names such as `password_hash` are left as they are.
- If a statement is longer than 64 KB, only the first 64 KB is saved ("Only the first 64 KB was kept.").

## Retention and clearing

- **Settings › Results › Query history**: 7 · 30 · 90 (default) · 365 days · **Don't keep**. Choosing Don't keep stops recording new runs and deletes what was kept.
- Entries older than the period are deleted automatically.
- **Clear history…** at the bottom of the window deletes all history on this computer. **This cannot be undone.**
- While the app is locked, history isn't read or recorded ([Master password and app lock](../connections/passwords.md)).
