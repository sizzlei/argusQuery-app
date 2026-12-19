---
title: Compatibility
version: 0.0.1
---

# Compatibility

> Applies to: 0.0.1 and later

This page lists **only what has actually been tested**. Versions and environments without a test record say "Not verified" — that doesn't mean they don't work, only that they haven't been checked yet.

## Database engines

| Engine | Versions tested | Where |
| --- | --- | --- |
| MySQL | 8.0 (8.0.42 · 8.0.46) | Real server · CI container (`mysql:8.0`) |
| PostgreSQL | 16 (16.8 · 16.16) | Real server · CI container (`postgres:16`) |
| Oracle | 19c (Amazon RDS for Oracle 19.27 · self-installed 19.3), Oracle Database Free 23 (23.26) | Two real servers · CI container |
| DocumentDB | Amazon DocumentDB 5.0 | Real server. CI uses a MongoDB 5.0 container instead |

- What's tested: running statements · fetching more rows · cancel · execution plans (including ANALYZE rollback) · sessions · lock waits · export · object tree · switching the commit mode · read-only (MySQL and PostgreSQL — Oracle by unit tests).
- Numbers in parentheses are the versions the servers reported.
- **Not verified**: versions not listed above (MySQL 5.7 · 8.4, PostgreSQL other than 16, Oracle 12c · 21c, DocumentDB 4.0), Aurora MySQL and Aurora PostgreSQL, a MongoDB server (connected to directly instead of DocumentDB), and **real servers over TLS** (all tests ran without TLS).

## Operating systems

| Operating system | Build | Run |
| --- | --- | --- |
| macOS | One universal file (Apple silicon · Intel) | Screens, menus, lock and save checked on a Mac. **Supported macOS versions: not verified** (no record of the versions tested) |
| Windows | 64-bit (x64) | Build and unit tests only. **Running the app on Windows 10 · 11: not verified.** The app needs the WebView2 Runtime ([Install](./getting-started/install.md)) |
| Linux | None | — |

There's no Windows ARM build.

## Engine notes

| Engine | Notes |
| --- | --- |
| MySQL | DDL commits as soon as it runs (even inside a transaction — MySQL behavior). Deadlocks: the last one left in `SHOW ENGINE INNODB STATUS` is fetched |
| PostgreSQL | One database per connection — for another database, copy the connection and change it (the toolbar DB box switches schemas). Deadlock records aren't fetched from the server — paste the server log into the TXT field on the Deadlocks tab |
| Oracle | There's no `EXPLAIN ANALYZE`, so plans use `EXPLAIN PLAN` only. There's no session-level read-only switch, so **read-only works by the app not sending write statements** — writes inside functions or procedures can't be stopped. DDL commits as soon as it runs. Where `ALTER SYSTEM` isn't granted, as on Amazon RDS for Oracle, session KILL is retried with `rdsadmin.rdsadmin_util.kill` (permission to run it is needed). Deadlocks: paste the server log, as with PostgreSQL. No Oracle Client is needed |
| DocumentDB | Runs command documents (JSON), some shell commands and mongosh **collection methods** (`find` · `aggregate` · `insert/update/delete` · `createIndex` and so on — general JavaScript doesn't run) ([Running DocumentDB](./running/documentdb.md)). The server doesn't support `executionStats` plans for `update` and `delete` (for example `deleteMany`). If an index on the same keys already exists under another name, DocumentDB ignores the `name` of `createIndex` and replies success (MongoDB returns an error). JSON export of results and the table ↔ JSON toggle aren't available yet |

- Every engine shows result values exactly as the database returns them ([Read results](./results/grid.md)).
