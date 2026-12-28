---
title: Startup SQL
version: 1.2.0
---

# Startup SQL

> Applies to: 1.2.0 and later · Engine: MySQL · PostgreSQL · Oracle

Settings statements that run in order **each time a session opens** on a connection. Write down session settings you used to type every time — time zone, search path, date format.

```sql
SET time_zone = '+09:00';
SET search_path = sales, public;
ALTER SESSION SET NLS_DATE_FORMAT = 'YYYY-MM-DD HH24:MI:SS';
```

## Where to write it

| Connection | Place |
| --- | --- |
| Manual connection | The add or **Edit…** window, **▸ Startup SQL** under TLS (open when it has statements) |
| Argus connection | The **Startup SQL** row of **Settings on this computer…** (this computer only) — [Using Argus connections](../argus/argus-connections.md#settings-on-this-computer) |

DocumentDB connections don't have it.

## Allowed statements

| Engine | Allowed |
| --- | --- |
| MySQL | `SET` (session variables) · `USE` |
| PostgreSQL | `SET` · `SET ROLE` |
| Oracle | `ALTER SESSION SET` |

- Anything else counts as a write — `GLOBAL` · `PERSIST` settings, `SET SESSION AUTHORIZATION`, function calls, a `SET` containing `SELECT` and so on. That line turns red in the field with "Write statements can't be startup SQL — line N …", and **Save is off**.
- Up to **20 statements · 4,000 characters**.
- Session settings that turn off data integrity aren't blocked, but a warning appears under the field — "Applies to every session of this connection (tabs, file runs, tree): foreign key checks off" (unique checks off · binary logging off · strict mode off and so on).

## When it runs

- **Each time** a tab, tree (explorer), SQL file run or diagnostics session opens — in order, after the default database is chosen.
- Clicking the connection box shows `Startup SQL · N statements run` with **View** (to the field).
- If a hand-edited connection file contains write statements, they don't run.

## If it fails

It stops at the first failing statement and **keeps the session open**. A warning card appears in the tab's messages — "{connection} — startup SQL didn't finish", "The connection is open. It stopped at statement N; M more were not run.", the database's message, **Connection info…** (or **Settings on this computer…**) · **Copy error**. The same failure is reported once while the app is running.

## Export and import

Startup SQL of manual connections is included in the [connection export](./import-export.md) file. A file containing write statements isn't imported.
