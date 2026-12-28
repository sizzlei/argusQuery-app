---
title: Compatibility
version: 1.2.0
---

# Compatibility

> Applies to: 1.2.0 and later

This page lists **only what has actually been tested**. Versions and environments without a test record say "Not verified" — that doesn't mean they don't work, only that they haven't been checked yet.

## Database engines

| Engine | Versions tested | Where |
| --- | --- | --- |
| MySQL | 8.0 (8.0.46) | CI container (`mysql:8.0`) |
| Aurora MySQL | 3.10.4 (MySQL 8.0.42 compatible) | Real server — the writer endpoint for everything under "What's tested", the reader endpoint for connecting and read queries |
| PostgreSQL | 16 (16.16) | CI container (`postgres:16`) |
| Aurora PostgreSQL | 16.8.4 | Real server — writer and reader as for Aurora MySQL |
| Oracle | 19c (Amazon RDS for Oracle 19.27 · self-installed 19.3), Oracle Database Free 23 (23.26) | Two real servers · CI container |
| DocumentDB | Amazon DocumentDB 5.0 — including TLS (certificate checked with the RDS CA built into the app · a CA file) | Two real servers (TLS off · on). CI uses a MongoDB 5.0 container instead |

- What's tested: running statements · fetching more rows · cancel · execution plans (including ANALYZE rollback · Oracle plans after running · typed EXPLAIN) · sessions · lock waits · export · object tree · switching the commit mode · read-only (MySQL and PostgreSQL — Oracle by unit tests) · the DocumentDB mongosh shell.
- Numbers in parentheses are the versions the servers reported. Aurora versions are the values of `SELECT @@aurora_version` · `SELECT aurora_version()`.
- **Not verified**: versions not listed above (MySQL 5.7 · 8.4, PostgreSQL other than 16, Oracle 12c · 21c, DocumentDB 4.0), Aurora versions not listed above, a MongoDB server (connected to directly instead of DocumentDB), and **MySQL, PostgreSQL and Oracle servers over TLS** (only DocumentDB was checked over TLS).

## Operating systems

| Operating system | Build | Run |
| --- | --- | --- |
| macOS | One universal file (Apple silicon · Intel) | Screens, menus, lock and save checked on a Mac. **Supported macOS versions: not verified** (no record of the versions tested) |
| Windows | 64-bit (x64) | In actual use (confirmed by the user — no version numbers recorded). The app needs the WebView2 Runtime ([Install](./getting-started/install.md)) |
| Linux | None | — |

There's no Windows ARM build.

## Engine notes

| Engine | Notes |
| --- | --- |
| MySQL | DDL commits as soon as it runs (even inside a transaction — MySQL behavior). Deadlocks: the last one left in `SHOW ENGINE INNODB STATUS` is fetched |
| PostgreSQL | One database per session — moving a tab to another database (**Move this tab to this database**) opens a new session on it (the toolbar DB box sets the schema with `search_path`). The server doesn't hand out the plan another session is using. Deadlock records aren't fetched from the server — paste the server log into the TXT field on the Deadlocks tab |
| Oracle | Plans after running (`EXPLAIN ANALYZE`) run the statement, read `DBMS_XPLAN.DISPLAY_CURSOR` (`ALLSTATS LAST`) and roll back — SELECT · INSERT · UPDATE · DELETE · MERGE only, and privileges on the plan views (`V$SQL` · `V$SQL_PLAN` · `V$SQL_PLAN_STATISTICS_ALL`) are needed ([Execution plans](./diagnostics/execution-plans.md)). There's no session-level read-only switch, so **read-only works by the app not sending write statements** — writes inside functions or procedures can't be stopped. DDL commits as soon as it runs. Where `ALTER SYSTEM` isn't granted, as on Amazon RDS for Oracle, session KILL is retried with `rdsadmin.rdsadmin_util.kill` (permission to run it is needed). Deadlocks: paste the server log, as with PostgreSQL. No Oracle Client is needed |
| DocumentDB | A tab is a **mongosh shell** — it runs shell methods, general JavaScript and command documents (JSON). Commands DocumentDB doesn't accept return the server's error as-is ([Running DocumentDB](./running/documentdb.md)). **TLS**: manual connections as you choose (default off · on with the RDS CA built into the app · a CA file); Argus connections always use TLS in environments treated as production, otherwise the Argus value · Settings on this computer ([Using Argus connections](./argus/argus-connections.md#documentdb-and-tls)). The server doesn't support `executionStats` plans for `update` and `delete` (for example `deleteMany`). If an index on the same keys already exists under another name, DocumentDB ignores the `name` of `createIndex` and replies success (MongoDB returns an error). Run SQL file doesn't go through the shell, so only command documents and some methods work — for mongosh script files use [Run JS file](./running/js-file.md) (up to 20 MB) |

## Argus server

[Argus integration mode](./argus/integration-mode.md) needs an Argus server with the ArgusQuery integration turned on. If the app is older than the minimum version Argus requires, "This app can't connect" appears and only Local mode works.

- Every engine shows result values exactly as the database returns them ([Read results](./results/grid.md)).
