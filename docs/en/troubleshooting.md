---
title: Troubleshooting
version: 1.2.0
---

# Troubleshooting

> Applies to: 1.2.0 and later · Engines: all

Error messages are shown exactly as the database or driver returned them. These are the common cases.

## Report a problem

If it isn't solved, **Help › Report a problem…** (or `Report a problem` in the [command palette](./getting-started/command-palette.md)) gathers what to send. App version · OS · UI language · connection counts per engine (no names) · recent errors go into one field, and **passwords · tokens · SQL text · hosts · accounts · database names are masked** like `[host]` · `[account]` · `[SQL statement · N chars]`. You can check it once more and edit the field before pasting.

- Turn off **Recent errors (N) · Include** to leave errors out, and write what you were doing in **Note**.
- **Copy** or **Save to file…** — the app doesn't send it anywhere. Paste it in your team channel or an [issue](https://github.com/sizzlei/argusQuery-app/issues).

## Connecting

| You see | What to do |
| --- | --- |
| "Don't add the port to the host — use the Port field." | Remove `:3306` or similar from the host and put it in **Port** |
| Connection failed + "The server may not use TLS…" | TLS is on but the server is plaintext. In **TLS and advanced**, choose **TLS off** and test again |
| Connection failed (certificate or host name error) | TLS on verifies the server certificate and host name. Through a tunnel, put the real endpoint in **TLS server name**; with a private certificate, choose **TLS on · CA file** and point to the PEM file |
| Oracle `ORA-12514` (the listener doesn't know the requested service) | The **service name** isn't registered with the listener. Some on-premises databases register only a SID statically — in the connection's **Edit…**, turn on **Connect with SID (instead of service name)**, enter the SID, and test again. If you must use a service name, check that it's the full name including the domain (such as `ORCL.example.com`), and for a multitenant database that it's the **PDB service name**, not the CDB's. If the database was just restarted, service registration may not be finished — try again in a moment |
| Fails after a long wait | Check the host, port, and network path (VPN, security groups). The wait is the **Connect timeout** (default 10 seconds) |
| Authentication error text (for example, `Error 1045 (28000): Access denied …`) | Check the user and password. A wrong password is cleared from the field, so enter it again |
| Asked for the password again after editing | Changing the host, port, user, or TLS stops the saved password from being used ([When you're asked for the password again](./connections/passwords.md#when-you-re-asked-for-the-password-again)) |

## Master password and lock

| You see | What to do |
| --- | --- |
| "Incorrect (n)." · "n wrong tries. Try again in …." | After 5 wrong tries you have to wait, and the wait grows if you keep getting it wrong. Try again when the wait ends |
| Forgot the master password | On the lock screen, **Forgot your master password?** → reset the store. All open connections are closed first (running queries cancelled, uncommitted changes rolled back), then saved passwords are removed. Connections stay |
| It locked while you were away | It locks after 15 minutes (default) without input. Running queries and connections continue — just unlock. Change the time in **Settings › General › Auto-lock** |

## Running

| You see | What to do |
| --- | --- |
| "No connection — choose one" | Pick one in the toolbar connection box, or double-click a connection in the tree (opens in a new tab) |
| "A statement is already running on this connection." | A statement is running in this tab (for DocumentDB, in another tab on the same connection) — wait or **Cancel**, then run again. SQL tabs can run in other tabs |
| "The result was closed. Run the statement again." | Another statement ran in the same tab, so the earlier result can't fetch more rows. Run that statement again |
| An Oracle block runs cut off in the middle | End the block with a line containing only `/` |

## DocumentDB

| You see | What to do |
| --- | --- |
| "No current database. Run use &lt;db> first." | Add `use <db>` at the top of the tab, set the connection's **Default database**, or add `"$db"` to the command document |
| `show collections` returns zero rows and the current database is `admin` | `use` another database. `admin` usually has no collections |
| "Unsupported shell command: …" in Run SQL file | A file run doesn't go through the mongosh shell, so variables, loops and some methods don't work — run it in an editor tab ([Run SQL file](./running/sql-file.md#documentdb)) |
| "Shell methods that touch files on this PC don't run here" · "Connections change in the app …" · "Change streams (watch) don't run here" | Methods the app blocks — [Running DocumentDB](./running/documentdb.md) |
| "Couldn't read the command document: invalid JSON input" | The command document isn't valid JSON — put keys and strings in double quotes (`{"find": "products"}`; `{find: "products"}` doesn't work). The part after the colon is the driver's own text |
| "A DocumentDB command must be a JSON document" | The command document doesn't start with `{`. Write a `{…}` command document or a shell command such as `use` or `show collections` |

## Argus integration mode

| You see | What to do |
| --- | --- |
| Can't reach the server · That isn't an answer from an Argus server | Check the server address and VPN — account menu › **Change server address…** |
| You don't have permission to use ArgusQuery | Ask your Argus admin for permission, then **Check again** |
| Your Argus sign-in ended | **Sign in again** — open tabs and connections keep working |
| Sync failed · list from N min ago | Argus isn't answering, so the last list is in use. It comes back at the next sync |
| This database only accepts TLS connections | **Connect with TLS** on the failure card |
| Couldn't sign in with the password from Argus | Retrying won't help — choose another account or check the account in Argus |

More: [Argus integration mode](./argus/integration-mode.md) · [Using Argus connections](./argus/argus-connections.md)

## Display

| What you see | What to do |
| --- | --- |
| You changed the theme but the macOS title bar didn't change | The title bar changes **on the next launch**. The window content changes right away, and **System** follows the OS setting immediately |
| You changed the language but part of an open screen didn't change | Open screens change when they're redrawn (close and reopen a dialog). Database values and error text aren't translated |
