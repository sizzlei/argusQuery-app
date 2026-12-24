---
title: Run statements
version: 1.1.0
---

# Run statements

> Applies to: 1.1.0 and later · Engines: all

## What runs

| Situation | What runs |
| --- | --- |
| Nothing selected | **The one statement** at the cursor (split on `;`) |
| One statement selected | The selection |
| Several statements selected | Those statements **one after another, from the top** (see "Run several statements") |
| **Whole script** (`⇧⌘Enter`) | The selection if there is one, otherwise **the whole tab**, one after another |

- DocumentDB tabs work the same — `⌘Enter` runs the statement at the cursor, and the whole tab is **Whole script** (in 1.0.0, `⌘Enter` ran the whole tab). [Running DocumentDB](./documentdb.md)

- Statements are split on `;`, but not on a `;` inside strings or comments. MySQL `DELIMITER`, PostgreSQL `$$` bodies and Oracle PL/SQL blocks (`BEGIN … END;` · `DECLARE` · `CREATE PROCEDURE` and so on) are recognized. End an Oracle block with a line containing only `/` (as in SQL*Plus).

## Toolbar

A tab with a connection has a one-row toolbar under the tab row. Icon buttons have no text — hover over one to see its name and shortcut.

| Item (left to right) | What it does |
| --- | --- |
| **Run** (▶) | Runs the current statement (or the selection) — macOS `⌘Enter` · Windows `Ctrl+Enter`. While running, the same spot becomes **Cancel** (■ with a spinning ring) and the elapsed time appears beside it (`⌘.` · `Ctrl+.`) |
| **▾** (Run options) | **Current statement** · **Selection only** · **Whole script** (`⇧⌘Enter` · `Ctrl+Shift+Enter`) |
| **Explain** | Execution plan of the statement at the cursor (`⌥⌘E` · `Ctrl+Alt+E`) — the raw plan in a **Plan N** tab of the result pane, the analysis in the diagnostics drawer ([Execution plans](../diagnostics/execution-plans.md)) |
| Connection box | Engine icon · connection name · environment label — click to change this tab's connection (`⇧⌘L` · `Ctrl+Shift+L`). Picking one connects right away (you're asked for the password then if needed). Long names are shortened; the tooltip shows the full name and server version. For an Argus connection, clicking it shows the connection's details with buttons such as writer ↔ reader · **Switch account…** · **Settings on this computer…** ([Using Argus connections](../argus/argus-connections.md)) |
| Disconnect | The icon at the end of the connection box — disconnects this tab (see "Disconnecting" below) |
| DB box | This tab's current database (the **schema** in PostgreSQL and Oracle) — see "Current database" |
| Version badge | Engine and server version (as the database reports it) |
| **AutoCommit** switch | Commit mode — on (the default) commits each statement right away; off is manual commit ([Commits and transactions](./transactions.md)). With uncommitted writes, **Uncommitted N** · **Rollback** · **Commit** appear beside it. Not shown in DocumentDB tabs |
| Format · Save (right end) | Format document (`⌥⇧F` · `Shift+Alt+F`) · Save (`⌘S` · `Ctrl+S`) |

- The engine icon is a letter tile — `My` MySQL · `Pg` PostgreSQL · `Or` Oracle · `{}` DocumentDB. The same icon appears in My connections, the connection switcher and the status bar.
- In a narrow window the version badge hides first; narrower still, Format, Save, **AutoCommit** and the version move into the **⋯** (More) menu. In a very narrow window, Explain and the DB box move there too.
- While a statement runs, that tab's Run options, Explain, connection box and DB box are briefly off. When it ends (success, failure or cancel), the button goes back to **Run**.
- Each SQL tab has its own database session, so other tabs on the same connection can run while one is busy ([Commits and transactions](./transactions.md#tabs-and-sessions)). DocumentDB tabs share the connection and wait until it's done.
- **Cancel** asks the database to stop (MySQL `KILL QUERY` · PostgreSQL cancel request · Oracle break). If the database answers before the cancel takes effect, the result is marked "Cancelled" and shows what was received.
- Set **Settings › Results › Query timeout** (default None · 30 s to 1 h) to cancel statements that run longer, the same way; the result says it was cancelled by the timeout.

## Current database

The toolbar **DB box** is the database this tab is using (the schema in PostgreSQL and Oracle). Click it to pick from a list.

| Engine | Picking one |
| --- | --- |
| MySQL | `USE <db>` — system databases are below a divider |
| PostgreSQL | A schema in the current database (`SET search_path`). For another database, use the database field in the menu or right-click in the tree › **Move this tab to this database** — a new session on that database opens before the old one closes (asks first with uncommitted statements; not while running) |
| Oracle | A schema (`ALTER SESSION SET CURRENT_SCHEMA`) |
| DocumentDB | This tab's database (same as `use` — per tab) |

- The statement used stays in a result tab. The chosen database applies **to that tab only** (one session per tab).
- Running `USE`, `SET search_path` or `ALTER SESSION SET CURRENT_SCHEMA` (DocumentDB `use`) in the editor also updates the DB box.
- A MySQL connection without a default database shows the DB box as **none** (orange) — pick a database or run `USE` to get table names in completion.

## Completion

As you type (or press `⌃Space`), table and column names from the current database appear along with keywords. Hover over a table name to see its columns, types and comments.

- Suggestions come from the connected database's catalog (MySQL `information_schema` · PostgreSQL system catalogs · Oracle `ALL_TAB_COLUMNS`). Switching databases switches the list.
- For another database's tables, type `dbname.` and its list is read and shown.
- The list is read again after you run DDL in the app or disconnect. If tables changed through another tool, choose **Read the completion list again** at the bottom of the DB menu.
- If the list can't be read (permissions and so on), the DB box gets an orange outline and its tooltip shows the database's error text — it isn't silently emptied.
- In DocumentDB tabs, only `db.<collection>` names written in the editor are suggested.

## Run several statements

Select several statements and run, or choose **Whole script**, to run them one by one from the top.

- "Running script 3 / 5" and the elapsed time appear above the result panel. **Cancel** in the toolbar cancels the current statement; the rest become **not run**.
- Statements with results (SELECT and so on) each get a result tab (result tab number = statement number). Statements without rows (UPDATE · DDL · `USE`) don't create a result tab; each leaves one line in the **Messages** tab. The last line reads "Script done — succeeded · failed · not run · time".
- Each statement gets a mark next to the line numbers — `·` not run · `◐` running · `✓` succeeded · `✕` failed (that line gets a red background and a wavy underline). Running again in that tab clears them.
- **On an error the run ends at that statement** (default) — a bar shows "Stopped at statement N (line M) · K ran · L left" with the database's error text, and **Run remaining L** (continues after the failed statement) · **Go to the failed statement** · **Close**.
- Change what happens on an error in **Settings › Results › On a script error** — **Stop** (default) · **Stop and ask** · **Continue** (skips the failed statement). Even with **Continue**, a lost connection stops the script.
- **Stop and ask** holds the session and waits — **Continue with L left** (skip and run the rest) · **Go to the failed statement** · **End** (default).
- With autocommit (the default), changes from the statements before the stop are already applied; with manual commit they stay uncommitted ([Commits and transactions](./transactions.md)).
- The editor runs up to 5,000 statements at once.

## Commit

**Autocommit** is the default (toolbar **AutoCommit** on) — UPDATE, DELETE and DDL take effect as soon as they run. With the switch off, nothing takes effect until you click **Commit** — see [Commits and transactions](./transactions.md).

## Open and save files

| To | macOS | Windows |
| --- | --- | --- |
| Open a file | **File › Open file…** · `⌘O` | `Ctrl+O` |
| Save | Toolbar Save · `⌘S` | `Ctrl+S` |
| Save as | **File › Save as…** · `⇧⌘S` | `Ctrl+Shift+S` |

- A saved tab is named after its file. Saving a new tab the first time opens the Save as dialog.
- A tab with unsaved changes shows ● where its × is (hover to see ×).
- Closing an unsaved tab or quitting asks **Don't save** · **Cancel** · **Save** (default).
- A file keeps the encoding, line endings and BOM it was opened with. If another program changed the file meanwhile, you're asked whether to overwrite it.
- When you start the app again, the tabs and files that were open come back. After a crash, unsaved text is recovered ("Restored N unsaved tabs" — **Discard**).

## Connecting and new tabs

| Do | Result |
| --- | --- |
| Double-click a connection in the tree (My connections · ARGUS) · Enter | Connects in **a new tab**. If the current tab is empty and not connected, that tab is used |
| Select a row in the tree, then `⌘Y` on macOS · `Ctrl+Shift+N` on Windows | A new SQL tab with the selected connection (**New tab — selected connection**) |
| Pick in the toolbar connection box | Changes **this tab's** connection |

- Picking connects right away; you're asked for the password then if needed.
- In the sidebar **Show connections**, choose **Connected** / **All** to see only connected ones.

## Progress and cancelling a connection

What you press shows a spinner and a working label in place right away (tree row · toolbar box · button) — connecting · syncing · expanding the tree · object details · refreshing diagnostics · unlocking and more. **After one second** it says what it's waiting for and the seconds elapsed (for example `Connecting · 3 s`), with **Cancel** where the work can be stopped.

- **Cancelling a connection**: pressing **Cancel** while connecting drops that attempt and leaves nothing behind — no half-open session and no fetched password, and the tab is as it was before. It isn't a failure, so no error is shown.

## When it can't connect

One failure card appears in the **Messages** tab of the result pane — **Couldn't connect to {connection}**, a one-line cause, the database or driver message **as-is**, and **Edit connection…** · **Copy details** · **Open connection log**. Causes include "Can't reach the host — check the address, port and VPN." · "The user name or password is wrong." · "This server only answers over TLS — turn TLS on in Edit connection."

## Disconnecting

- Right-click a connected row › **Disconnect** — closes all of that connection's sessions. Tabs and edits stay; tabs with uncommitted changes ask first.
- The toolbar disconnect icon (for Argus connections, also **Disconnect this tab** in the connection box) — disconnects this tab only. If other tabs still use the connection, a "Disconnected this tab only" notice offers **Disconnect all**; if it was the last tab, the connection is disconnected too.

## When it fails

The result panel switches to the **Messages** tab and shows **the database's error text** and the statement you ran. Error text isn't translated (for example, `Error 1146 (42S02): Table 'orders.order' doesn't exist`). **Try again** runs the same statement again.

## DocumentDB

A DocumentDB tab is a **mongosh shell** — write shell methods, general JavaScript (variables · loops · functions · `print`) and command documents (JSON). `⌘Enter` runs the statement at the cursor; **Whole script** runs the whole tab statement by statement.

```js
use catalog
db.products.find({ category: "fruit" }).sort({ price: -1 }).limit(20)
```

- `use <db>` changes this tab's current database (remembered per tab, shown in the toolbar DB box). Put `"$db"` in a command document to run it in that database. Without a current database you see "No current database. Run use &lt;db> first."
- Each tab has one shell, and variables stay for the next run. Where results appear, read-only checks and blocked methods are in [Running DocumentDB](./documentdb.md).
