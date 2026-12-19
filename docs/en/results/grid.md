---
title: Read results
version: 0.0.1
---

# Read results

> Applies to: 0.0.1 and later · Engines: all

## Exactly what the database returned

The result table shows values **unchanged**.

- No thousands separators, no rounding (`1284500.00` stays `1284500.00`).
- Dates and times aren't converted to a local format. Oracle `TIMESTAMP WITH TIME ZONE` values keep their time zone offset as the database returned it.
- Column names are the database's own. Each column header shows the name and type (once, if they're the same).
- Number columns are right-aligned only — the values aren't changed.
- **NULL** is shown as a dimmed italic `NULL`, so it's distinct from an empty string.

In DocumentDB results, each document is one row.

## Large results

The first **1,000 rows** are read and shown. If there are more, **Fetch next 500 rows** and "{n} rows shown · more available" appear under the table, and the result line above the table shows a count like `1000+ rows`.

- Change how many rows are read first in **Settings › Results › Rows fetched first** (100 · 500 · 1,000 · 5,000). The statement isn't changed — no `LIMIT` is added; only the first part is read and the rest waits for the next fetch.

- If you run another statement on the same connection, the earlier result's remaining rows can no longer be fetched ("The result was closed. Run the statement again."). Run that statement again.

## Zero rows

The result table (column names) stays, and one line underneath says what is missing and where.

| You ran | You see (example) |
| --- | --- |
| SQL | No rows · `orders` database |
| DocumentDB `find` · `aggregate` | No documents |
| `show collections` | No collections · `catalog` database |
| `show dbs` | No databases |

In DocumentDB, if the current database is `admin`, a short hint appears under the result. `admin` usually has no collections — switch with `use <database name>` or set the connection's **Default database**.

## Select, copy and cell detail

Select cells and copy them as TSV, Markdown, `IN (…)`, INSERT or a JSON array; view long text, JSON and binary values in **Cell detail** (Space) — see [Select, copy and cell detail](./cell-detail-and-copy.md).

## Result tabs

Each run adds a result tab (failed runs too). The result line above the table shows the row count, time taken, and database.

- Each editor tab keeps up to **Settings › Results › Max result tabs** result tabs (default 10, 1–50). Beyond that, **the oldest unpinned result** is closed and its memory is released.
- To keep a result, right-click its tab and choose **Pin**. Pinned results are never closed automatically, and **Close other results** in the same menu leaves them too.

## Failed results

On an error the panel switches to the **Messages** tab with the database's error text ([Run statements · When it fails](../running/statements.md#when-it-fails)).
