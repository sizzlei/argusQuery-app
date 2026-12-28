---
title: ArgusQuery docs
version: 1.2.0
---

# ArgusQuery docs

> Applies to: 1.2.0 and later · Engines: MySQL · PostgreSQL · Oracle · DocumentDB

ArgusQuery is a desktop app (macOS · Windows) for connecting to MySQL, PostgreSQL, Oracle, and DocumentDB, running statements, and reading the results.

- **Two ways to connect.** Connections you add yourself are stored only on this computer; in [Argus integration mode](./argus/integration-mode.md) you use the connection list and passwords Argus provides.
- **Values are shown exactly as the database returned them.** No thousands separators, no reformatted dates — error messages are the database's own text too.
- **SQL and DocumentDB in one window.** A DocumentDB tab is a mongosh shell — use shell methods and general JavaScript as they are.

## Supported engines

| Engine | What a connection needs |
| --- | --- |
| MySQL · Aurora MySQL | Host · port · user · default database (optional) |
| PostgreSQL · Aurora PostgreSQL | Host · port · user · default database |
| Oracle | Host · port · user · service name (or SID). No Oracle Client install needed |
| DocumentDB | Cluster endpoint · port · user · default database (optional) · TLS |

Aurora is verified on Aurora MySQL 3.10.4 and Aurora PostgreSQL 16.8.4 — see [Compatibility](./compatibility.md).

## Start here

- [Install](./getting-started/install.md) · [Run your first statement](./getting-started/first-query.md) · [Command palette](./getting-started/command-palette.md)
- [Add a manual connection](./connections/manual-connection.md) · [Argus integration mode](./argus/integration-mode.md) · [Using Argus connections](./argus/argus-connections.md)
- [Master password and app lock](./connections/passwords.md) · [Storage location](./connections/storage-location.md) · [Startup SQL](./connections/startup-sql.md)
- [Environment labels](./connections/environment-labels.md) · [Export and import connections](./connections/import-export.md)
- [Run statements](./running/statements.md) · [Commits and transactions](./running/transactions.md) · [Run SQL file](./running/sql-file.md) · [Run JS file](./running/js-file.md) · [Read results](./results/grid.md) · [Export results](./results/export.md)
- [Running DocumentDB](./running/documentdb.md) · [Query history](./running/query-history.md) · [Select, copy and cell detail](./results/cell-detail-and-copy.md) · [Selected rows as SQL](./results/rows-as-sql.md)
- [Execution plans](./diagnostics/execution-plans.md) · [Sessions](./diagnostics/sessions.md) · [Deadlocks](./diagnostics/deadlocks.md)
- [Working with production databases](./concepts/production-databases.md)
- [Compatibility](./compatibility.md) — tested database versions, operating systems and engine notes
- [Troubleshooting](./troubleshooting.md)
