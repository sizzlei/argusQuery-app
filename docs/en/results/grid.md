---
title: Read results
version: 1.2.0
---

# Read results

> Applies to: 1.2.0 and later · Engines: all

## Exactly what the database returned

The result table shows values **unchanged**.

- No thousands separators, no rounding (`1284500.00` stays `1284500.00`).
- Dates and times aren't converted to a local format. Oracle `TIMESTAMP WITH TIME ZONE` values keep their time zone offset as the database returned it.
- Column names are the database's own. Each column header shows the name and type (once, if they're the same).
- Number columns are right-aligned only — the values aren't changed.
- **NULL** is shown as a dimmed italic `NULL`, so it's distinct from an empty string.

In DocumentDB results, each document is one row.

## Text size and row height

Choose the result pane's density with **Settings › Results › Text size** · **Row height** (Compact · Normal · Roomy). What you choose shows right away in the **Preview** inside Settings, and applies to the result table, row numbers, headers, cell detail, messages and the JSON view. Column widths follow the text size.

## Large results

The first **1,000 rows** (your setting) are read and shown. If there are more, the band under the table shows **Fetch next 1,000 rows** · **Fetch all** and "1,000 rows shown · more available", and the result line above the table shows a count like `1,000+ rows`. Row counts the app makes use thousands separators (values from the database don't).

- **Fetch next N rows** reads as many more as your setting.
- **Fetch all** reads the remaining rows to the end. While it reads, the band shows "Fetching · N rows · Ns" and **Cancel**, and the toolbar Run button turns into Cancel too. **Cancel** keeps the rows already read, and you can continue later. When done: "All N rows".
- If reading fails, "Stopped at N rows — couldn't fetch" appears with the database's error text; the rows read so far stay.
- Change how many rows are read first in **Settings › Results › Rows fetched first** (100 · 500 · 1,000 · 5,000 · **No limit**). With **No limit**, running a single statement reads to the end (results of a multi-statement run show the first rows only). The statement isn't changed — no `LIMIT` is added; only the first part is read and the rest waits for the next fetch.
- Very many rows take time and memory. Fetch what you need; for everything, [Export results](./export.md) reads to the end on the server and writes a file.
- If you run another statement in the same tab, the earlier result's remaining rows can no longer be fetched ("The result was closed. Run the statement again."). Run that statement again.

## Column width and pinning

- Drag a column header's edge to resize it. Double-click the edge to **Fit to content**.
- Right-click a column header (from the keyboard, `Shift+F10` on a cell) for **Fit to content** · **Pin up to this column** · **Unpin columns**. Pinned columns stay at the left when you scroll sideways.
- Widths and pinning stay as you switch result tabs. Only the visible rows are drawn, so scrolling stays smooth with many rows.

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
