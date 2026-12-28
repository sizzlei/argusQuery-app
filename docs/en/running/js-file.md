---
title: Run JS file
version: 1.2.0
---

# Run JS file

> Applies to: 1.2.0 and later · Engine: DocumentDB

Run a `.js` (mongosh script) file on a DocumentDB connection without opening it in the editor. It's the same mongosh shell as the editor's [Running DocumentDB](./documentdb.md), so variables, loops, functions and `print` work as they are.

## Opening it

- **File › Run JS file…** (under Run SQL file)
- The end of the Run **▾** menu in a mongosh tab's toolbar
- Right-click a DocumentDB connection or database › **Run JS file…**
- The [command palette](../getting-started/command-palette.md)

## Settings

| Field | Choose |
| --- | --- |
| File | Size · line count, **Change…**. **Up to 20 MB** (larger files don't run) |
| Connection | Connected DocumentDB connections only |
| Start database | The first database. If the file has a `use` · `getSiblingDB`, a note says from which line it changes |
| Encoding | UTF-8 · CP949 |
| On error | **Stops at that line** — to keep going, wrap that part in `try { … } catch` in the file |

- **Methods**: methods seen in the file as chips — write methods in orange, methods the app blocks (files on this PC · new connections · sign-in · `watch`) in red with "Stops at that line". The real write check happens each time a command is sent.
- **Syntax check**: with a syntax error, "Syntax error — line N, column M · nothing was run" marks that line and Run is off.
- A preview of the start of the file, and **Open in editor** (2 MB or less — a new mongosh tab).

### Production and read-only

- With write commands on a production connection: "Write commands on a production DB … DocumentDB can't undo the whole file — writes sent stay." and the checkbox **I understand this can't be undone** → **Run on production**. Without confirming, that run is read-only.
- On a read-only connection, write commands aren't sent and the run stops at that line.

## While it runs

Commands sent · write commands · documents changed · output · elapsed time, the current line and the last `print` are shown. It **keeps running if you close the window** (the toolbar Run button becomes **Cancel**), and a summary tab opens at the end. **Cancel** ends the shell and stops the command running on the server.

- If a transaction the file opened (`session.startTransaction()` without a commit) is still open at the end, it asks you to commit or roll back (production defaults to roll back; Esc rolls back).

## When it ends — summary tab

A summary tab opens in the result pane of the tab you started from: **The script ran** · **Some statements failed** · **Cancelled**, with a result line (for example "12 commands · 3 writes · 40 documents changed", or "Stopped at line N — K earlier commands (W writes) were applied").

- The table lists `print` · `printjson` output, errors (line:column), not run and cancelled in file-line order. Filter with **All · Output · Errors**; past 10,000 lines it says how many lines were left out.
- **Open in editor** on an error line opens the file at that line in a new tab.
- Query history keeps one line, "{file} — JS file run". If you were on another tab, a notice appears.
