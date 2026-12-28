---
title: Select, copy and cell detail
version: 1.2.0
---

# Select, copy and cell detail

> Applies to: 1.2.0 and later · Engines: all

## Select cells

| To select | macOS | Windows |
| --- | --- | --- |
| One cell | Click | Click |
| A range | Drag · Shift+click · Shift+arrow | Same |
| A whole row | Click the row number | Same |
| Everything | `⌘A` | `Ctrl+A` |
| Move between cells | Arrow keys | Arrow keys |

Selected cells are tinted, and the current cell has an outline.

## Copy

| What | macOS | Windows | Result |
| --- | --- | --- | --- |
| **Copy** | `⌘C` | `Ctrl+C` | Tab-separated text (TSV) — pastes straight into a spreadsheet |
| **Copy with column names** | `⇧⌘C` | `Ctrl+Shift+C` | TSV with the column names as the first line |
| **Copy as** | Right-click · `Shift+F10` menu | Same | See the table below |

The **Copy ▾** button above the result opens the same menu. To make INSERT · UPDATE · DELETE statements in the editor, use **Copy as › As SQL** ([Selected rows as SQL](./rows-as-sql.md)). With no cells selected, it copies **everything fetched so far**.

| Copy as | What you get |
| --- | --- |
| **Markdown table** | A table for documents and chat. Number columns are right-aligned; `\|` and line breaks inside values are escaped |
| **IN (…) list** | `IN (1, 2, 3)` · `IN ('a', 'b')` — **only with one column selected**. Number columns keep their values, others are single-quoted (`'` inside a value is doubled), NULL becomes `NULL`. Over 1,000 values, you're told that Oracle takes at most 1000 in an IN list |
| **INSERT statements** | Same rules as INSERT in [Export results](./export.md) — follows **Rows per statement** and **Include column names** in **Settings › Export**. The target table is the statement's single table, or `new_table` if it can't be told |
| **JSON array** | An array of column name → value objects. Numbers keep the database's text as is (`1284500.00` keeps its decimals); JSON columns become JSON values rather than strings; NULL becomes `null`. If two columns share a name, the later one becomes `id_2` and so on, and the notice says so |

- Values are copied exactly as the database returned them. In TSV, tabs and line breaks inside a value become spaces so one cell stays one cell.
- In TSV and Markdown, NULL follows **Settings › Export › Write NULL as** (empty by default). IN and INSERT use `NULL`.
- Copying is limited to **10,000 rows**. For more, use [Export results](./export.md).
- When copying finishes, a one-line notice such as "Copied as IN list · 3 × 1" appears.

## Cell detail

Long text, JSON and binary values (BLOBs) don't fit in a cell. Select the cell and press **Space** (or double-click, or choose **Cell detail** from the menu) to open the **Cell detail** panel to the right of the result.

- The header shows the column name, type, row and length (characters · bytes).
- Moving to another cell updates the panel. **Esc** or × closes it and returns to the grid.
- Drag the panel's left edge to resize it (double-click for the default width).
- **View**: **Text · JSON · hex**. The first view depends on the type — JSON for JSON columns or JSON-looking text, hex for binary. If the value isn't valid JSON, it's shown as text with "Not valid JSON — shown as text."
- The JSON view **only re-indents** — the value stays exactly as the database returned it.
- **Wrap** wraps long lines to the panel width.
- hex shows the first 4 KB as offset · bytes · characters (unprintable bytes as `.`), with "first N of M bytes". **Copy hex** and **Save to file…** (binary is saved byte for byte) are available.
- Text over 1 MB shows only the first 1 MB — use **Save to file…** for the rest.
- NULL shows as `NULL`; an empty string shows as a dimmed italic "empty string".

<!-- screenshot: S32 cell detail panel (JSON) · copy menu -->
