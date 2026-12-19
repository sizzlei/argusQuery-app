---
title: ArgusQuery docs
version: 0.0.1
---

# ArgusQuery docs

> Applies to: 0.0.1 and later · Engines: MySQL · PostgreSQL · Oracle · DocumentDB

ArgusQuery is a desktop app (macOS · Windows) for connecting to MySQL, PostgreSQL, Oracle, and DocumentDB, running statements, and reading the results.

- **Connections are stored only on this computer.** They aren't synced to a server.
- **Values are shown exactly as the database returned them.** No thousands separators, no reformatted dates — error messages are the database's own text too.
- **SQL and DocumentDB in one window.** For DocumentDB you run mongosh collection methods such as `find` and `aggregate`, command documents (JSON), and a few shell commands such as `use` and `show collections`.

## Supported engines

| Engine | What a connection needs |
| --- | --- |
| MySQL · Aurora MySQL | Host · port · user · default database (optional) |
| PostgreSQL · Aurora PostgreSQL | Host · port · user · default database |
| Oracle | Host · port · user · service name (or SID). No Oracle Client install needed |
| DocumentDB | Cluster endpoint · port · user · default database (optional) · TLS |

Aurora connects with the same fields but hasn't been tested yet — see [Compatibility](./compatibility.md).

## Start here

- [Install](./getting-started/install.md) · [Run your first statement](./getting-started/first-query.md)
- [Add a manual connection](./connections/manual-connection.md)
- [Master password and app lock](./connections/passwords.md)
- [Environment labels](./connections/environment-labels.md) · [Export and import connections](./connections/import-export.md)
- [Run statements](./running/statements.md) · [Commits and transactions](./running/transactions.md) · [Read results](./results/grid.md) · [Export results](./results/export.md)

- [Running DocumentDB](./running/documentdb.md) · [Query history](./running/query-history.md) · [Select, copy and cell detail](./results/cell-detail-and-copy.md)
- [Working with production databases](./concepts/production-databases.md)
- [Compatibility](./compatibility.md) — tested database versions, operating systems and engine notes
- [Troubleshooting](./troubleshooting.md)
