---
title: Selected rows as SQL
version: 1.2.0
---

# Selected rows as SQL

> Applies to: 1.2.0 and later · Engine: all

Make INSERT · UPDATE · DELETE statements from rows selected in the result table and put them in the editor. **They aren't run** — check them and run them yourself.

## Opening it

Select rows (or cells) in the result table, then right-click or use the result header's **Copy ▾** › **Copy as** › **As SQL ▸**.

| Item | Makes |
| --- | --- |
| **INSERT** | Statements inserting the selected rows |
| **UPDATE** | `SET` from the selected columns (key columns left out), `WHERE` on the key |
| **DELETE** | `WHERE` on the key |

The menu header shows `N rows → new tab` (or `at the cursor`) and the key it will use (`by {key}`).

## The key used in WHERE

- If the result comes from one table, its **primary key** is used, or a **unique key** without conditions or expressions (read from the database catalog).
- If no key is found, or the key columns aren't in the result, **WHERE uses all columns** (`IS NULL` for NULL, `LIMIT 1` in MySQL), with an orange "No key — WHERE on all columns" and a comment above the statements warning that rows with the same values change together.
- For a result joining several tables, UPDATE and DELETE are off ("Only for results from one table"). INSERT puts `table_name` where the table name goes and selects it ("Type the table name").
- Values follow the same rules as INSERT in [Export results](./export.md) (dates · NULL · binary · JSON, quoting per engine).

## DocumentDB

DocumentDB results become `insertMany` · `updateOne` · `deleteOne` commands — filtered by `_id` (ObjectId · string · number as they are).

## Where it goes

**Put it in** under the menu: **A new SQL tab** (default) · **The editor, at the cursor**. Your choice is remembered.

- A new tab is named `{table} {kind} {n}.sql` and starts with a comment saying it was made by ArgusQuery from N rows of the table on that connection — check before running.
- At the cursor, it adds a blank line, inserts the statements and selects them.
- Afterwards: "Made N {kind} statements in a new tab — not run."
- **Up to 1,000 rows.** For more, use export (INSERT format).
