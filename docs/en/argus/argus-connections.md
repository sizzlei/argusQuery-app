---
title: Using Argus connections
version: 1.2.0
---

# Using Argus connections

> Applies to: 1.2.0 and later · Engine: all

Connect to the databases in the ARGUS section of [Argus integration mode](./integration-mode.md), switch account or endpoint, and set values used only on this computer.

## Connecting — choosing an account

Double-click a database row (it opens in a new tab), or right-click **Connect** · **New tab — this DB**, and the **{DB} — Which account?** window appears.

| Field | Choose |
| --- | --- |
| Endpoint | For a cluster, **writer** · **reader** (read replica — writes fail); a single instance has just that one |
| Account | Accounts registered in Argus. **Master** shows only for admins |
| Connect with this account next time | When on, connects with that account and endpoint from then on, without this window (remembered per database) |

It connects only when you click **Connect** (`↵`) — choosing alone doesn't connect.

- **Admins** connect with the **Master** account straight away by default. For another account, use **Other account ▾** or right-click **Connect with another account…**.
- To forget the remembered account, right-click **Reset default account**.
- The password is **fetched from Argus each time you connect**, used only to connect, and not saved. No password window appears.
- While connecting, the row and the toolbar connection box show that it's working, and after a second **Cancel** appears — cancelling leaves things as they were.

## Once connected — writer ↔ reader, switching account

Click the toolbar connection box for the connection's details (endpoint · account · **Connected · since {time}**) and these buttons.

| Button | What it does |
| --- | --- |
| **Switch to {reader}** · **Switch to {writer}** | Changes the endpoint |
| **Switch account…** | Another account |
| **Switch database…** · **Switch schema…** | This tab's database (schema) |
| **Settings on this computer…** | Below |
| **Switch to another connection…** | Moves this tab to another connection |
| **Disconnect this tab** | Closes this tab's session |

- Switching endpoint or account **opens the new session first** and closes the current one once it's open. If the new session fails, the current one stays.
- With uncommitted changes, it asks first (roll back · commit).

## Settings on this computer

Values from Argus (engine · endpoints · port · account · password · environment label · service name) can't be changed. Instead there are values you can override **on this computer only** — connection box **Settings on this computer…**, or right-click a row › **Connection info…**.

| Field | Meaning |
| --- | --- |
| Default database | The database to use after connecting. MySQL runs `USE`; PostgreSQL connects to it (instead of the Argus value). **Oracle: default schema** (`ALTER SESSION SET CURRENT_SCHEMA`); **DocumentDB: first database** (the first `use` of a new tab) |
| Open read-only | Same as [read-only](../connections/manual-connection.md#open-read-only) |
| Connect timeout | Seconds |
| Startup SQL | Settings statements to run each time a session opens (MySQL · PostgreSQL · Oracle) — [Startup SQL](../connections/startup-sql.md) |

- Applies **from the next connection**. Fields that differ from Argus show **Differs from Argus** and **Reset**. To reset them all, **Restore settings**.
- Syncing doesn't remove these settings, and they stay if the database drops out of the Argus list.
- If the changed default database can't be opened: **PostgreSQL** doesn't connect, and the failure card offers **Open with Argus value ({DB})** (this time only) · **Settings on this computer…**. Other engines open with the Argus value and say "couldn't switch the default database".
- You can turn read-only off even for environments treated as production, but the production marking and confirmations stay.

## DocumentDB and TLS

| Environment | TLS |
| --- | --- |
| Treated as production | **Always TLS** — the server certificate and name are checked with the RDS CA built into the app. It can't be turned off ("TLS can't be turned off for production environments.") |
| Others | As the Argus value says (without TLS if none). Change it with **Use TLS** in Settings on this computer |

- A tab connected without TLS shows **Not encrypted** in the toolbar and status bar.
- If a database accepts only TLS and you connected without it, the failure card says "This database only accepts TLS connections — connect with TLS and this computer will remember it." with **Connect with TLS**.
- If the server certificate can't be verified, it doesn't connect (and no password is sent).
- Until the Argus policy has been received, every environment is treated as production and TLS isn't turned off.
- MySQL and PostgreSQL Argus connections connect without TLS — databases that require encryption refuse them.

## When it can't connect

One failure card appears in the Messages tab of the result pane — **Couldn't connect to {connection} ({endpoint})**, a one-line cause, the database or driver message **as-is**, and **Copy details** · **Open connection log** · **Another account**.

| Cause | Meaning |
| --- | --- |
| Couldn't sign in with the password from Argus | Retrying won't help — check the account in Argus |
| Argus has no password for this account | Choose another account, or ask your Argus admin |
| This account (DB) is no longer available | The list was fetched again |
| Your Argus sign-in ended, so no password came | Sign in again |
| Can't reach the host | Address · port · VPN |

## Disconnecting and exporting

- Right-click a connected row › **Disconnect**, or the toolbar disconnect button — same as manual connections ([Running statements](../running/statements.md)).
- Argus connections aren't included in the [connection export](../connections/import-export.md) file. The person receiving it gets them from Argus too.
