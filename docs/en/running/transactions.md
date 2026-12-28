---
title: Commits and transactions
version: 1.2.0
---

# Commits and transactions

> Applies to: 1.2.0 and later · Engines: MySQL · PostgreSQL · Oracle (not in DocumentDB tabs)

## Tabs and sessions

Each SQL tab has its own database session. Tabs on the same connection don't share the commit mode, uncommitted statements or the current database/schema.

| Used by | Session |
| --- | --- |
| A SQL tab | One per tab — opened as soon as you pick a connection for the tab, closed when you close the tab |
| Run SQL file | One per run — opened with the starting tab's database/schema, closed when it ends. It isn't part of the tab's transaction |
| Object tree · detail tabs · autocomplete · diagnostics | One per connection — read only |

- While a statement runs in one tab, other tabs on the same connection can still run.
- A new tab on the same connection doesn't ask for the password again. The password you entered stays in app memory only, until you disconnect.
- A connection can have up to **16** sessions. Past that, close tabs you aren't using.
- DocumentDB tabs share the connection — while one tab runs, other DocumentDB tabs on the same connection wait until it's done ("A statement is already running on this connection."). The database chosen with `use` and the mongosh shell's variables are per tab ([Running DocumentDB](./documentdb.md)).

### In Diagnostics › Sessions

This app's sessions carry a **Mine** badge — **Mine · tab name** · **Mine · Explorer** (tree, details, autocomplete) · **Mine · File run file name**.

- On a tab session's row, **Go to tab** opens that tab.
- You can end your own tab session with **Session Kill** too. The confirmation adds a line that it's this app's tab session and its uncommitted statements will be rolled back by the database. Explorer and file-run sessions can't be killed.
- Tab and file names are never sent to the server. The server-side program name is `ArgusQuery tab N` · `ArgusQuery meta` · `ArgusQuery file N` (MySQL `program_name` · PostgreSQL `application_name` · Oracle `PROGRAM`).

## The AutoCommit switch

The **AutoCommit** switch on a SQL tab's toolbar sets that tab's commit mode.

| Switch | Meaning |
| --- | --- |
| On (default) | Each statement is committed right away. UPDATE and DELETE take effect as soon as they run |
| Off | **Manual commit** — writes don't take effect until you click **Commit**. **Rollback** undoes them |

- The switch is per tab. Turning it off in one tab leaves other tabs on the same connection as they are.
- Turning it off happens at once. Turning it on while statements are uncommitted asks **Turn autocommit on?** — **Cancel** (default) · **Roll back and turn on** · **Commit and turn on**.
- While a statement runs, that tab's switch, Commit and Rollback are briefly off.

## Uncommitted statements

When you run a write with manual commit, a red **Uncommitted N** appears in that tab's toolbar (N = number of statements, with the elapsed time), and the tab gets a red dot.

- Click **Uncommitted N** to open the list — elapsed time · statement count · rows changed, and the last 50 statements (time · statement · rows changed).
- Click a statement in the list to go to its line.
- Below the list: **Copy statements** (all) · **Rollback** · **Commit**. The toolbar has **Rollback** and **Commit** buttons too (only inside the list in a narrow window).
- In PostgreSQL, a failed statement inside a transaction makes it impossible to commit — **Commit** turns off and shows **Needs rollback**.
- A commit or rollback in another tab doesn't affect this tab's statements.

## Idle transaction alert and auto rollback

When an uncommitted transaction sits **with no statements for 5 minutes** (configurable), the app says so — `· idle Nm` beside Uncommitted in the toolbar, a clock and `N` minutes on the tab, `Idle transactions N` in the status bar (click for the list · **Go to tab**), and a notice "{tab} — transaction idle for N minutes" (**Rollback** · **Commit** · **Leave it** — leaving it reminds you again N minutes later).

- Its locks stay until you commit or roll back. Running a statement clears the alert.
- **Auto rollback**: turn it on in **Settings › General › Transactions** (off by default, 30 minutes — 2 to 480). A confirmation appears when you turn it on, and it applies to production-labeled connections too. One minute before: "{tab} — auto rollback in 1 minute"; afterwards "{tab} — rolled back after M idle minutes" with **Copy statements**. The auto rollback time must be longer than the alert.
- Turn the alert off or change its time (1 to 120 minutes) in the same place.
- It keeps counting while the app is locked — the lock screen shows `N uncommitted transactions · longest M min`, and an auto rollback while locked stays in the notices when you unlock.
- Transactions in DocumentDB tabs aren't counted.

## Transaction statements typed in the editor

Transaction statements you run from the editor update that tab's state too.

| You run | The app |
| --- | --- |
| `COMMIT` · `ROLLBACK` | Clears the uncommitted list |
| `START TRANSACTION` · `BEGIN` (MySQL · PostgreSQL) | Treats the session as manual commit until that transaction ends. In MySQL, if a transaction was open, it tells you those statements were committed |
| MySQL `SET autocommit = 0` / `= 1` | Turns the switch off or on. `= 1` commits open statements, and it tells you so |
| DDL (MySQL · Oracle) | The database commits the open transaction, so the list is cleared with a notice that the DDL committed it |

Session settings such as `USE` and `SET` apply to that tab only.

## Ending with uncommitted changes

Anything that would end the transaction asks first. The default button is **Cancel**.

| When you | You can choose |
| --- | --- |
| Turn AutoCommit on | Roll back and turn on · Commit and turn on |
| Close a tab | Roll back and close · Commit and close |
| Switch a tab's connection | Roll back and switch · Commit and switch |
| Disconnect | Roll back and disconnect · Commit and disconnect — for that connection's uncommitted tabs, in one dialog |
| Quit the app (close the window · `⌘Q`) | Roll back and quit · Commit and quit |

- The dialog shows one card per uncommitted tab (header `connection · tab`). Several tabs on one connection mean several cards, and disconnecting says "Disconnecting ends the transactions of N tabs".
- Closing a tab with uncommitted statements asks even if other tabs on the same connection are open. The transaction belongs to that tab.
- After **Roll back and …** or **Commit and …**, the button shows "Sending rollback…". If the server answers within a few seconds, it finishes as usual.
- If there's no answer (the network dropped), the same dialog changes to **Couldn't send the rollback**. The transaction and its locks may stay open on the server until it notices the lost connection — reconnect, check Diagnostics › Sessions, and use **Session Kill** if needed. Choose **Try again** or **Quit anyway** (Close · Disconnect · Switch · Turn on anyway).
- For a commit it's **Couldn't send the commit** — it's unknown whether the changes were applied, so reconnect and check the data.
- If the rollback or commit fails with an error, you see "Could not end the transaction" with the error and choose **Cancel** or **Quit anyway**.

## Tabs that lost their connection

If the connection drops while you run, commit or roll back, a notice appears and the tab's uncommitted mark is cleared. The next run reconnects with a new session. There are two notices.

| Notice | Meaning | What to do |
| --- | --- | --- |
| **Connection lost** (yellow dot, stays until you close it) | The network dropped and the server's answer never arrived. Uncommitted statements **may stay open on the server** (with their locks) until it notices the lost connection | **Reconnect**, find the session in **Diagnostics › Sessions**, and use **Session Kill** if needed |
| **The server ended the session** | The server said it ended the session (Session Kill elsewhere, server restart, …). It **rolled back** the uncommitted statements | Just run again |

- The same line is kept in the result panel's Messages tab.
- When an ending dialog opens, tabs that lost their connection are left out of the cards and shown as one line above them — "N tabs lost their connection — the rollback wasn't sent. Their transactions may still be open on the server" or "The server ended N tabs' sessions — it rolled back their uncommitted work".

## Running several statements

When a script stops on an error, with autocommit the earlier statements' changes are already applied; with manual commit they stay uncommitted — see [Run statements › Run several statements](./statements.md#run-several-statements).
