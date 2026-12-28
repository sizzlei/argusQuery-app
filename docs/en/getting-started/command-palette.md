---
title: Command palette
version: 1.2.0
---

# Command palette

> Applies to: 1.2.0 and later · Engine: all

Type a feature's name to find it and run it right away — no need to know the menu or shortcut.

## Opening it

`⌘K` on macOS · `Ctrl+K` on Windows, or **View › Command palette…**. Press it again or Esc to close (focus goes back to the editor).

## What you can find

| Group | Examples |
| --- | --- |
| Recent | What you ran from the palette lately |
| Run | Current statement · whole script · cancel · Run SQL file · Run JS file · EXPLAIN · SESSION · DEADLOCK |
| Editor | Format document · comment · save · save as · convert to mongosh query |
| Window | New SQL tab · query history · open session tab · settings · lock now · Report a problem… and the rest of the menus and shortcuts |
| Connections | `Connection: name` — your own connections and Argus databases. Same as opening them in the tree |
| Settings | `Settings: section › field` — Settings opens on that section with focus in the field. One row per shortcut too (to its key field) |

- Search by the Korean or English name, or an alias (for example `plan` → EXPLAIN, `kill` → SESSION). Typing Korean works in the English UI too.
- Commands with a shortcut show the key beside them.
- Commands you can't use right now are dimmed, with the reason (for example "Open a SQL tab first" · "Nothing is running").
- With no match: "No commands match ‘{query}’."

## Keys

↑↓ to move · ↵ to run · Esc to close. Change the palette's key in **Settings › Keyboard shortcuts**.

- **Go to next editor group**, which was `⌘K` up to 1.1.1, stays in the View menu and the palette without a key. If you change the palette's key, `⌘K` goes back to it.
