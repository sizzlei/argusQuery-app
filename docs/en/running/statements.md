---
title: Run statements
version: 0.0.1
---

# Run statements

> Applies to: 0.0.1 and later · Engines: all

## What runs

| Situation | What runs |
| --- | --- |
| Nothing selected · SQL tab | **The one statement** at the cursor (split on `;`) |
| One statement selected | The selection |
| Several statements selected | Those statements **one after another, from the top** (see "Run several statements") |
| **Whole script** (`⇧⌘Enter`) | The selection if there is one, otherwise **the whole tab**, one after another |
| DocumentDB tab | **The whole tab**, top to bottom (below) |

- Statements are split on `;`, but not on a `;` inside strings or comments. MySQL `DELIMITER`, PostgreSQL `$$` bodies and Oracle PL/SQL blocks (`BEGIN … END;` · `DECLARE` · `CREATE PROCEDURE` and so on) are recognized. End an Oracle block with a line containing only `/` (as in SQL*Plus).

## Toolbar

A tab with a connection has a one-row toolbar under the tab row. Icon buttons have no text — hover over one to see its name and shortcut.

| Item (left to right) | What it does |
| --- | --- |
| **Run** (▶) | Runs the current statement (or the selection) — macOS `⌘Enter` · Windows `Ctrl+Enter`. While running, the same spot becomes **Cancel** (■ with a spinning ring) and the elapsed time appears beside it (`⌘.` · `Ctrl+.`) |
| **▾** (Run options) | **Current statement** · **Selection only** · **Whole script** (`⇧⌘Enter` · `Ctrl+Shift+Enter`) |
| **Plan** | Execution plan of the statement at the cursor (`⌥⌘E` · `Ctrl+Alt+E`) |
| Connection box | Engine icon · connection name · environment label — click to change this tab's connection (`⇧⌘L` · `Ctrl+Shift+L`). Long names are shortened; the tooltip shows the full name and server version |
| DB box | This tab's current database (the **schema** in PostgreSQL and Oracle) — see "Current database" |
| Version badge | Engine and server version (as the database reports it) |
| **AutoCommit** switch | Commit mode — when on (the default), each statement is committed right away. Not shown in DocumentDB tabs |
| Format · Save (right end) | Format document (`⌥⇧F` · `Shift+Alt+F`) · Save (`⌘S` · `Ctrl+S`) |

- The engine icon is a letter tile — `My` MySQL · `Pg` PostgreSQL · `Or` Oracle · `{}` DocumentDB. The same icon appears in My connections, the connection switcher and the status bar.
- In a narrow window the version badge hides first; narrower still, Format, Save, **AutoCommit** and the version move into the **⋯** (More) menu. In a very narrow window, Plan and the DB box move there too.
- While a statement runs, Run options, Plan, the connection box and the DB box are briefly off, and other tabs on the same connection can't run (a connection runs one statement at a time). When it ends (success, failure or cancel), the button goes back to **Run**.
- **Cancel** asks the database to stop (MySQL `KILL QUERY` · PostgreSQL cancel request · Oracle break). If the database answers before the cancel takes effect, the result is marked "Cancelled" and shows what was received.
- Set **Settings › Results › Query timeout** (default None · 30 s to 1 h) to cancel statements that run longer, the same way; the result says it was cancelled by the timeout.

## Current database

The toolbar **DB box** is the database this tab is using (the schema in PostgreSQL and Oracle). Click it to pick from a list.

| Engine | Picking one |
| --- | --- |
| MySQL | `USE <db>` — system databases are below a divider |
| PostgreSQL | A schema in the current database (`SET search_path`). PostgreSQL uses one database per connection, so for another database, copy the connection and change its database |
| Oracle | A schema (`ALTER SESSION SET CURRENT_SCHEMA`) |
| DocumentDB | This tab's database (same as `use` — per tab) |

- The statement used stays in a result tab. In MySQL, PostgreSQL and Oracle, **other tabs on the same connection** use that database too (they share one session).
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
- **On an error it stops and asks** — choose under "Stopped at statement N (line M) · K ran · L left" and the database's error text.

| Button | What it does |
| --- | --- |
| **Continue with L left** | Skips the failed statement and runs the rest |
| **Go to the failed statement** | Selects it in the editor — the rest don't run |
| **End** (default) | Stops here |

- With autocommit (the default), changes from the statements before the stop are already applied.
- The editor runs up to 5,000 statements at once.

## Commit

**Autocommit** is the default (toolbar **AutoCommit** on) — UPDATE, DELETE and DDL take effect as soon as they run.

## When it fails

The result panel switches to the **Messages** tab and shows **the database's error text** and the statement you ran. Error text isn't translated (for example, `Error 1146 (42S02): Table 'orders.order' doesn't exist`). **Try again** runs the same statement again.

## DocumentDB

In a DocumentDB tab you write **command documents (JSON)** and **some mongosh shell commands**. The whole tab runs from the top, and **the last statement's result** is shown.

```js
use catalog
show collections
{"find": "products", "filter": {"category": "fruit"}, "limit": 20}
```

| You can use | Meaning |
| --- | --- |
| Command documents `{"find": …}` · `{"aggregate": …}` and so on | Run the DocumentDB command as written |
| `use <db>` | Change this tab's current database (remembered per tab, shown in the toolbar DB box) |
| `show dbs` · `show databases` | List databases |
| `show collections` · `show tables` | List collections in the current database |
| `db.getName()` · `db.getSiblingDB("…")` · `db.runCommand({…})` · `db.adminCommand({…})` | Current database name · another database · run a command |

- Add `"$db"` to a command document to run it in that database. With no current database you see "No current database. Run use &lt;db> first."
- Other shell syntax (variables, loops, collection methods such as `db.<collection>.find()`) doesn't run yet; you get an **Unsupported shell command** error. Write a command document instead of a collection method — the error shows an example.
