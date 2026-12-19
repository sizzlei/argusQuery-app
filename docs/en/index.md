---
layout: landing
title: ArgusQuery — run and diagnose four databases in one window
titleTemplate: false
description: A desktop query tool for DBAs. Connect to MySQL, PostgreSQL, Oracle and DocumentDB, run statements, and read plans, sessions and deadlocks right beside the results. macOS and Windows.
sidebar: false
aside: false
footer: false
hero:
  title: Run and diagnose four databases in one window
  lede: ArgusQuery is a desktop query tool for DBAs. Connect to MySQL, PostgreSQL, Oracle and DocumentDB, run statements, and read plans, sessions and deadlocks right beside the results. Values are shown exactly as the database returns them.
  actions:
    - text: Download the latest version
      link: https://github.com/sizzlei/argusQuery-app/releases/latest
      primary: true
    - text: Requirements
      link: "#require"
    - text: Main features
      link: "#features"
  fine: Free to use (not open source · <a href="https://github.com/sizzlei/argusQuery-app/blob/main/LICENSE">terms of use</a>). macOS (Apple silicon and Intel) and Windows (x64). Every feature is described in detail in the <a href="./guide">docs</a>.
  alt: The ArgusQuery main window — the connection tree on the left, the SQL editor and toolbar in the middle, and the result grid below.
---

<nav class="aq-toc" aria-label="On this page">
<a href="#require">Requirements</a>
<a href="#features">Main features</a>
<a href="#start"><span class="n">1</span>Getting started</a>
<a href="#screen"><span class="n">2</span>The window</a>
<a href="#connect"><span class="n">3</span>Connections</a>
<a href="#run"><span class="n">4</span>Running and committing</a>
<a href="#results"><span class="n">5</span>Results</a>
<a href="#objects"><span class="n">6</span>Object explorer</a>
<a href="#diagnose"><span class="n">7</span>Diagnostics</a>
<a href="#documentdb"><span class="n">8</span>DocumentDB</a>
<a href="#security"><span class="n">9</span>Passwords and app lock</a>
<a href="#trouble"><span class="n">10</span>Troubleshooting</a>
<a href="#keys"><span class="n">11</span>Shortcuts and where data lives</a>
<a href="./guide">All docs</a>
</nav>

## Requirements {#require}

There is no installer: unzip and run. Check these six things first.

### 1. Operating system

macOS ships as one universal file for Apple silicon and Intel. Windows is 64-bit (x64) and needs the Microsoft WebView2 runtime for the window (Windows 11 includes it).

### 2. Databases

Tested with MySQL 8.0, PostgreSQL 16, Oracle 19c and Oracle Database Free 23, and Amazon DocumentDB 5.0. A version not listed is not known to fail — it simply has not been checked yet. See [Compatibility](./compatibility.md).

### 3. Network path

This computer must reach the database host and port. If you connect through a local proxy or tunnel, use `127.0.0.1` and its port — and since the address no longer tells you the environment, give the connection a clear name and environment label.

### 4. Database accounts

Each connection needs a database account and password. The app does not block writes to production, so a read-only account is recommended for production connections — see [Working with production databases](./concepts/production-databases.md).

### 5. Master password

On first launch you set a master password. Saved database passwords are encrypted with it, and you unlock the app with it every time you start. If you forget it, saved passwords cannot be recovered.

### 6. Anything else to install

Nothing. Oracle connects without an Oracle Client.

**With production databases** — the app does not block production connections; it marks them with color. Use environment labels, the read-only option and properly scoped accounts together.

## Main features {#features}

<div class="aq-cards">
<a class="card" href="#connect"><span class="tag">Connect</span><b>Four engines, one window</b><span>Pick MySQL, PostgreSQL, Oracle or DocumentDB per tab. Completion comes from the connected database’s catalog.</span></a>
<a class="card" href="#connect"><span class="tag">Connect</span><b>Labels and read-only</b><span>Production connections show their color on tabs, toolbar and list. Open query-only connections read-only.</span></a>
<a class="card" href="#run"><span class="tag">Run</span><b>AutoCommit switch</b><span>Turn it off to see uncommitted statements and changed rows in a list, then commit or roll back.</span></a>
<a class="card" href="#run"><span class="tag">Run</span><b>Scripts</b><span>Run many statements in order; on an error the run stops and asks what to do.</span></a>
<a class="card" href="#run"><span class="tag">Run</span><b>Query history</b><span>Find past statements by connection, period or failures only. Password literals are masked.</span></a>
<a class="card" href="#results"><span class="tag">Results</span><b>As returned</b><span>No separators, rounding or localization — values and error messages exactly as the database sends them.</span></a>
<a class="card" href="#results"><span class="tag">Results</span><b>Copy and export</b><span>Copy as TSV, a Markdown table, an IN list or INSERT statements; export to CSV or INSERT SQL.</span></a>
<a class="card" href="#objects"><span class="tag">Explore</span><b>Object explorer</b><span>Browse tables through sequences in a tree; open columns, indexes and the DDL in a tab.</span></a>
<a class="card" href="#diagnose"><span class="tag">Diagnose</span><b>Explain</b><span>Straight from the statement under the cursor. ANALYZE, which really executes, is wrapped in a rollback.</span></a>
<a class="card" href="#diagnose"><span class="tag">Diagnose</span><b>Sessions, lock waits, deadlocks</b><span>Follow lock-wait chains and end sessions with KILL. Deadlock records laid out for reading.</span></a>
<a class="card" href="#documentdb"><span class="tag">DocumentDB</span><b>mongosh collection methods</b><span>Run find, aggregate, update and cursor chains as you write them in mongosh.</span></a>
<a class="card" href="#security"><span class="tag">Security</span><b>Master password and app lock</b><span>Passwords only in an encrypted store. The whole app locks when you step away.</span></a>
</div>

There are also split editors, connection folders, connection export and import, and light and dark themes. There is no automatic update yet: download a new version and replace the app.

## <span class="n">1</span> Getting started {#start}

### Install

Download the zip for your system from [Releases](https://github.com/sizzlei/argusQuery-app/releases). Each zip includes the terms of use and the third-party notices.

| System | File | First launch |
| --- | --- | --- |
| macOS | `ArgusQuery-macos-universal.zip` | Move the app to **Applications** and open it. It is not notarized by Apple; if it is blocked, choose **Open Anyway** in **System Settings › Privacy & Security** |
| Windows | `ArgusQuery-windows-amd64.zip` | Run **ArgusQuery.exe**. If SmartScreen appears, choose **More info → Run anyway** |

Running the app on Windows 10 and 11 has not been checked yet — see [Compatibility](./compatibility.md) for the tested environments.

More: [Install](./getting-started/install.md)

### Your first statement

1. On first launch, set the **master password**.
2. In **My connections** on the left, choose **Add manual connection**, enter the engine, host, port, account and password, check with **Test connection**, then **Save and connect**.
3. Write a statement in a new SQL tab, keep the cursor inside it and press `⌘Enter` (Windows `Ctrl+Enter`).
4. The result grid appears below with the row count and the time taken.

More: [Run your first statement](./getting-started/first-query.md)

## <span class="n">2</span> The window {#screen}

| Area | What it does |
| --- | --- |
| My connections (left) | Connections and folders. Expand a connection for its databases and object tree |
| Tab bar and toolbar | Editor tabs, and each tab’s run, explain, connection, database and AutoCommit |
| Editor | SQL and mongosh statements — formatting, syntax checks, completion, splits |
| Result panel (bottom) | A result tab per statement, plus messages |
| Diagnostics drawer (right) | Plans, sessions and deadlocks, one tab each |
| Status bar | The current connection and the lock button |

Connections with an environment label show the label color on the tab’s top edge, the toolbar and the list badge.

## <span class="n">3</span> Connections {#connect}

<Shot k="labels" alt="The environment label list in Settings, and editor tabs whose top edge carries the label color." />

Connection definitions are saved on this computer only and never synced to a server. Passwords are never written to the definition file.

- **Manual connections**: engine, name, host, port, account, default database (service name or SID for Oracle), environment label and TLS. **Test connection** shows the server version and time taken before you save.
- **Environment labels**: show which database you are on, with a color and a name. They do not block anything. Labels treated as production turn password saving off by default.
- **Open read-only**: MySQL and PostgreSQL open a read-only session; for Oracle and DocumentDB the app does not send write statements (writes inside Oracle functions and procedures cannot be blocked).
- **Folders, export and import**: group connections in folders and move them as a JSON file without passwords.

More: [Add a manual connection](./connections/manual-connection.md) · [Environment labels](./connections/environment-labels.md) · [Export and import connections](./connections/import-export.md)

## <span class="n">4</span> Running and committing {#run}

<Shot k="transactions" alt="The toolbar of a tab with AutoCommit off: the Uncommitted button with its list, and Commit and Roll back." />

| To | Do |
| --- | --- |
| Run the statement under the cursor (or the selection) | `⌘Enter` · `Ctrl+Enter` |
| Run the whole tab in order | **Run script** `⇧⌘Enter` · `Ctrl+Shift+Enter` |
| Stop a running statement | Toolbar **Cancel** `⌘.` · `Ctrl+.` — MySQL `KILL QUERY`, a PostgreSQL cancel request, an Oracle break |

- **Several statements** run one by one from the top. On an error the run stops and you choose **Continue with N left**, **Go to the failed statement** or **End** (changeable in Settings).
- Turn the **AutoCommit** switch off for manual commit. After a write, **Uncommitted N** appears in the toolbar; review the statements, changed rows and elapsed time in its list, then **Commit** or **Roll back**.
- **Query history** (`⇧⌘H` · `Ctrl+Shift+H`) finds past statements and opens them in a new tab. Result data is not kept.

More: [Run statements](./running/statements.md) · [Commit and transactions](./running/transactions.md) · [Query history](./running/query-history.md)

## <span class="n">5</span> Results {#results}

<Shot k="results" alt="A result grid with NULL and values shown as returned, and Fetch next and Fetch all below." />

Values are never changed: no thousands separators, rounding or date localization, and NULL is shown apart from an empty string.

- **Large results**: the first 1,000 rows are read (change it in Settings); continue with **Fetch next N** or **Fetch all** below the result.
- **Cell detail**: read long text, JSON and binary (hex) at full size.
- **Copy**: TSV (optionally with column names), a Markdown table, an `IN (…)` list, INSERT statements or a JSON array.
- **Export**: CSV or INSERT SQL in each engine’s syntax, reading rows not yet fetched from the server to the end.

More: [Read results](./results/grid.md) · [Select, copy and cell detail](./results/cell-detail-and-copy.md) · [Export results](./results/export.md)

## <span class="n">6</span> Object explorer {#objects}

<!-- page note: after DSN-028 (preview-tab marker) is settled and built, match the "once for a preview tab, twice to keep it" sentence below (PG-R07 (c)) -->

<Shot k="objects" alt="A table picked in the object tree, with its columns and indexes in a detail tab." />

Expand a connection in **My connections** to see tables, views, indexes, procedures, functions, triggers and sequences under each database (schema).

- Click an object once for a preview tab, twice to keep it — columns, indexes, constraints, row count and size.
- **View DDL** shows the DDL exactly as the database returns it; open it in a new SQL tab or copy it.
- Right-click a table for quick queries such as the first 100 rows or a row count in a new tab.
- For DocumentDB, see a collection’s indexes and statistics, and the field structure estimated from sample documents.

## <span class="n">7</span> Diagnostics {#diagnose}

<Shot k="plan" alt="The diagnostics drawer on the right with a plan shown as a tree." />

Plans, sessions and deadlocks open in the **diagnostics drawer** on the right, one tab each — not in the result panel. Explain with the toolbar button or `⌥⌘E` · `Ctrl+Alt+E`.

| Engine | Explain | Deadlocks |
| --- | --- | --- |
| MySQL | `EXPLAIN` · `EXPLAIN ANALYZE` | Fetches the latest entry in `SHOW ENGINE INNODB STATUS` |
| PostgreSQL | `EXPLAIN` (`ANALYZE` · `BUFFERS`) | Paste the server log |
| Oracle | `EXPLAIN PLAN` | Paste the server log |
| DocumentDB | `explain()` — `queryPlanner` · `executionStats` | — |

<Shot k="deadlock" alt="The deadlock tab of the diagnostics drawer: two transactions with the locks they held and waited for." />

- `ANALYZE`, which really executes, is wrapped in a rollback so no data is left changed.
- The **Sessions** tab shows sessions and lock-wait chains; end a session or a query with `KILL` · `KILL QUERY`. Without the privilege, as on Amazon RDS for Oracle, the app retries through the `rdsadmin` package.

## <span class="n">8</span> DocumentDB {#documentdb}

<Shot k="documentdb" alt="A DocumentDB tab with find results in a grid." />

DocumentDB tabs run a subset of mongosh syntax. The whole tab runs from the top and the last result is shown.

```js
use catalog
db.products.find({ category: "fruit" }, { name: 1, price: 1 }).sort({ price: -1 }).limit(20)
```

- **Collection methods**: `find` · `findOne` · `aggregate` · `countDocuments` · `distinct` · `insertOne/Many` · `updateOne/Many` · `deleteOne/Many` · `createIndex` · `dropIndex` · `explain`, plus cursor chains such as `sort` · `limit`.
- **Shell commands**: command documents (JSON), `use`, `show dbs`, `show collections`, `db.runCommand`.
- General JavaScript (variables, loops, functions) is not run.

More: [Running DocumentDB](./running/documentdb.md)

## <span class="n">9</span> Passwords and app lock {#security}

<Shot k="unlock" alt="The unlock screen at start, with a field for the master password." />

- Only connections with **Save password** on keep their password on this computer, encrypted with the master password. Otherwise you are asked on each connect, and the password is dropped when you disconnect or quit.
- After **15 minutes** without input (5–240 minutes in Settings) the whole app locks. It also locks when the OS screen locks or sleeps, and `⌃⌘L` · `Ctrl+Alt+L` locks it right away.
- While locked, running queries, open connections and uncommitted transactions carry on.
- If you forget the master password, reset the store from the lock screen. Connection definitions stay; only saved passwords are removed.

More: [Master password and app lock](./connections/passwords.md)

## <span class="n">10</span> Troubleshooting {#trouble}

| You see | Do |
| --- | --- |
| A note not to put the port in the host | Remove the `:3306` part from the host and enter it in **Port** |
| A connection failure suggesting the server may not use TLS | If the server is plain text, set **TLS & advanced** to off and test again |
| Oracle `ORA-12514` | The listener does not know that service name. If you must use a SID, turn on **Connect with SID** |
| A long wait, then failure | Check host, port, VPN and security groups (connection timeout 10 seconds by default) |
| A statement is already running on this connection | One statement at a time per connection — wait or **Cancel**, then run again |

<!-- page note: after DEV-067 (a session per tab) passes QA, change the row above to the tab wording and add "AutoCommit and uncommitted work are per tab" to section 4 (PG-R07 (b)) -->
| Master password wrong several times | After 5 failures you must wait a while. If you forgot it, reset the store |

More: [Troubleshooting](./troubleshooting.md) · [Compatibility](./compatibility.md)

## <span class="n">11</span> Shortcuts and where data lives {#keys}

| Action | macOS | Windows |
| --- | --- | --- |
| Run statement | `⌘Enter` | `Ctrl+Enter` |
| Run script | `⇧⌘Enter` | `Ctrl+Shift+Enter` |
| Cancel | `⌘.` | `Ctrl+.` |
| Explain | `⌥⌘E` | `Ctrl+Alt+E` |
| Change the tab’s connection | `⇧⌘L` | `Ctrl+Shift+L` |
| Query history | `⇧⌘H` | `Ctrl+Shift+H` |
| Format document | `⌥⇧F` | `Shift+Alt+F` |
| Save | `⌘S` | `Ctrl+S` |
| Lock now | `⌃⌘L` | `Ctrl+Alt+L` |

Connection definitions, settings, query history and saved passwords live outside the app, so they stay when you replace the app.

| System | Location |
| --- | --- |
| macOS | `~/Library/Application Support/ArgusQuery` |
| Windows | `%AppData%\ArgusQuery` |
