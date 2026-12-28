---
title: Run SQL file
version: 1.2.0
---

# Run SQL file

> Applies to: 1.2.0 and later · Engines: all (DocumentDB runs mongosh scripts)

Run a large `.sql` file on a connection without opening it in the editor. The file is **streamed** one statement at a time, so even a big file isn't loaded into memory as a whole.

## Where to open it

- Toolbar **Run ▾ › Run SQL file…**
- **File › Run SQL file…**
- Right-click a connected connection in My connections, or use the toolbar DB menu — it opens with that connection and database

## Settings

| Field | Choose |
| --- | --- |
| File | **Choose…** — size and "about N statements" (estimated from the start of the file; the exact count comes at the end) |
| Encoding | **UTF-8** · **CP949** (EUC-KR dumps). A BOM at the start of the file is dropped |
| Connection · Database | Where to run (schema in Oracle). Statements such as `USE` in the file move the database while it runs. With a label treated as production, this row shows as a red band |
| On error | **Stop** · **Skip and continue** |
| Commit | **Connection setting** · **Once at the end** · **Ask when done** (below) |
| Beginning of file | Preview of the first 40 lines |

Statements are split as in the editor — MySQL `DELIMITER`, PostgreSQL `$$` bodies, Oracle PL/SQL blocks (ended by a `/` line); `;` inside strings and comments doesn't split.

- **SQL*Plus commands** in Oracle files (`SET` · `PROMPT` · `SPOOL` · `EXIT` and so on) aren't run; they're listed as **Skipped**. `@` · `@@` · `START`, which run another file, aren't supported — that line fails.

## Commit modes

| Commit | What it does |
| --- | --- |
| Connection setting | Runs with the connection's current mode (autocommit or manual commit) |
| Once at the end | Turns autocommit off for the run and commits once at the end. **Ending or cancelling rolls everything back**, and the original mode comes back afterwards |
| Ask when done | When the run ends, **Run finished — commit?** lets you choose **Rollback** or **Commit**. The dialog shows the connection, label, file, statements run and errors skipped, and **with a production label the default button is Rollback** (so one Enter doesn't commit). Esc rolls back. Meanwhile the toolbar shows the uncommitted state |

- In MySQL and Oracle, DDL commits on the spot, so choosing **Once at the end** shows "DDL commits immediately on this engine" — statements before a DDL aren't rolled back.
- **PostgreSQL** normally blocks the whole transaction after one error inside it. So when running with **Once at the end** or **Ask when done**, a SAVEPOINT is set before each statement, so only the failed statement is undone and **Skip and continue** works.

## While it runs

You see "Running · statement N of about M", MB read · % · elapsed time, the current statement, and the number of errors skipped. **Cancel** stops it.

- A file run uses **its own session** — opened on the database (schema) chosen at the start and closed when it ends. It isn't part of the tab's transaction, and other tabs can run on that connection meanwhile.

## On an error

With **Stop**, an error box appears — "Stopped at statement N (line M) · K ran", the database's error text, the statement, and one line on the earlier statements' commit state — "committed" with the connection setting (autocommit), "Ending rolls back earlier statements" with **Once at the end** (skipping and continuing doesn't roll back), otherwise "uncommitted".

| Button | What it does |
| --- | --- |
| **Open the failed statement in editor** | Ends the run and opens that statement in a new SQL tab on the same connection |
| **Skip and continue** | Skips that statement and continues from the next |
| **End** (default) | Ends here (rolled back depending on the commit mode) |

## When it ends

A **summary result tab** opens in the result pane of the tab you started from. The result stays after the dialog closes.

- Header: **File run finished** (or **Ended at statement N** when ended or cancelled) · statements · errors skipped · the commit outcome (**Committed** · **Rolled back**) · time.
- Message table: **File line** · **Kind** (error · skipped) · **Message** (the database's text). **Filter messages** shows **All** · **Errors** · **Skipped**. With no errors: "No messages — every statement ran without an error".
- Buttons: **Open in editor** (the chosen message's statement in a new SQL tab) · **Copy messages** · **Run again…** (reopens the dialog with the same file).
- If you were on another tab, the "Finished running {file} · N statements" notice has **View summary**.
- Query history keeps one line, "SQL file: name", not one per statement.

## DocumentDB

On a DocumentDB connection, a script file runs. For mongosh scripts with variables, loops and functions, use **[Run JS file](./js-file.md)**.

- A file run **doesn't go through the mongosh shell**: the app turns each statement into a command. What works: command documents (JSON) · `use` · `show` · `find` · `findOne` · `aggregate` · `countDocuments` · `distinct` · `insertOne/Many` · `updateOne/Many` · `deleteOne/Many` · `createIndex` · `dropIndex` · `db.runCommand(…)` · `db.adminCommand(…)`. Variables, loops, functions and other methods stop with an unsupported shell command error — use them in the editor ([Running DocumentDB](./documentdb.md)).
- Splitting is the same as the editor's script run.
- The file is read and split at once, so it runs **up to 64 MB**.
- There's no commit field (connection setting only). `use` in the file moves the database.
