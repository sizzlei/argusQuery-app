---
title: Commits and transactions
version: 0.0.1
---

# Commits and transactions

> Applies to: 0.0.1 and later · Engines: MySQL · PostgreSQL · Oracle (not in DocumentDB tabs)

## The AutoCommit switch

The **AutoCommit** switch on a SQL tab's toolbar sets the commit mode.

| Switch | Meaning |
| --- | --- |
| On (default) | Each statement is committed right away. UPDATE and DELETE take effect as soon as they run |
| Off | **Manual commit** — writes don't take effect until you click **Commit**. **Rollback** undoes them |

- The commit mode and the open transaction belong to **one connection (session)**. Every tab on that connection sees the same state.
- Turning it off happens at once. Turning it on while statements are uncommitted asks **Turn autocommit on?** — **Cancel** (default) · **Roll back and turn on** · **Commit and turn on**.
- While a statement runs, the switch, Commit and Rollback are briefly off.

## Uncommitted statements

When you run a write with manual commit, a red **Uncommitted N** appears in the toolbar (N = number of statements, with the elapsed time), and every tab on that connection gets a red dot.

- Click **Uncommitted N** to open the list — elapsed time · statement count · rows changed, and the last 50 statements (time · statement · rows changed).
- Click a statement in the list to go to the tab and line that ran it (if that tab is still open).
- Below the list: **Copy statements** (all) · **Rollback** · **Commit**. The toolbar has **Rollback** and **Commit** buttons too (only inside the list in a narrow window).
- In PostgreSQL, a failed statement inside a transaction makes it impossible to commit — **Commit** turns off and shows **Needs rollback**.

## Transaction statements typed in the editor

Transaction statements you run from the editor update the app's state too.

| You run | The app |
| --- | --- |
| `COMMIT` · `ROLLBACK` | Clears the uncommitted list |
| `START TRANSACTION` · `BEGIN` (MySQL · PostgreSQL) | Treats the session as manual commit until that transaction ends. In MySQL, if a transaction was open, it tells you those statements were committed |
| MySQL `SET autocommit = 0` / `= 1` | Turns the switch off or on. `= 1` commits open statements, and it tells you so |
| DDL (MySQL · Oracle) | The database commits the open transaction, so the list is cleared with a notice that the DDL committed it |

## Ending with uncommitted changes

Anything that would end the transaction asks first. The default button is **Cancel**.

| When you | You can choose |
| --- | --- |
| Turn AutoCommit on | Roll back and turn on · Commit and turn on |
| Disconnect | Roll back and disconnect · Commit and disconnect |
| Close the **last** tab on that connection | Roll back and close · Commit and close |
| Switch the connection of the last tab | Roll back and switch · Commit and switch |
| Quit the app (close the window · `⌘Q`) | Roll back and quit · Commit and quit — per connection |

- If other tabs on the same connection stay open, closing a tab doesn't ask (the transaction stays visible in the remaining tabs).
- If there are unsaved files, the save question comes first.

## Running several statements

When a script stops on an error, with autocommit the earlier statements' changes are already applied; with manual commit they stay uncommitted — see [Run statements › Run several statements](./statements.md#run-several-statements).
