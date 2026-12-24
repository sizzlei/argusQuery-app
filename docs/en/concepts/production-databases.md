---
title: Working with production databases
version: 1.1.0
---

# Working with production databases

> Applies to: 1.1.0 and later · Engines: all

## The app doesn't block writes

ArgusQuery doesn't block UPDATE, DELETE, or DDL, or open a connection read-only on its own, because it's labeled production. For a connection you only query, you can turn on [Open read-only](../connections/manual-connection.md#open-read-only) yourself. Controlling writes to production belongs to **database account privileges or your organization's access-control tools**. The app adds only displays and defaults that reduce mistakes.

## What the app does

- **Environment label**: a connection labeled `prod` shows red with the label name on the tab's top line, the toolbar, and the list badge. Check which database each tab is on.
- **Save password off by default**: connections labeled `prod` don't save their password unless you turn it on ([Saved passwords](../connections/passwords.md)).
- **Plans after running off by default**: on connections treated as production, `EXPLAIN ANALYZE` (which really runs the statement) is off. Turn on **Settings › Execution plan › Use EXPLAIN ANALYZE on production connections too** to use it — then even read statements ask before running ([Execution plans](../diagnostics/execution-plans.md)).
- **Argus connections**: in [Argus integration mode](../argus/integration-mode.md), Argus decides whether production databases are visible, and the app applies the production label and the defaults above to environments Argus treats as production. DocumentDB always connects over TLS.
- **Raw values**: results and errors are the database's own text, so you never judge from a value the app has reformatted.

## What you should do

- **Autocommit** is the default. A statement takes effect as soon as it runs. If you want to review several statements before they take effect, turn the toolbar **AutoCommit** off, run them, check the results and then **Commit** ([Commits and transactions](../running/transactions.md)), or run them on development or staging first. The app asks before you close a tab, connection or the app with uncommitted changes. DDL in MySQL and Oracle commits at once even inside a transaction.
- Without a selection, only the statement at the cursor runs. Several statements run when you select them or choose **Whole script** — check what will run before you run it.
- For production connections, an **account with read privileges only** is recommended (the app's read-only option can't stop writes inside Oracle functions or procedures, so account privileges are the sure way). Keep a separate connection with a write account for tasks that need it, so the label and the account tell them apart.
- For production connections through a local proxy or tunnel (`127.0.0.1`), the address doesn't show the environment — give them a clear name and label (for example, name `order-prod`, label `prod`).
