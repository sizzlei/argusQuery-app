---
title: Add a manual connection
version: 1.2.0
---

# Add a manual connection

> Applies to: 1.2.0 and later · Engines: all

Manual connections work in **both Local mode and Argus integration mode** (**My connections** in the tree). A connection (name · engine · host · port · user · environment label · TLS) is **stored only on this computer** and isn't synced to a server. For databases Argus provides, see [Using Argus connections](../argus/argus-connections.md). Passwords are never written to the connection file ([Saved passwords](./passwords.md)).

## Fields

| Field | What to enter |
| --- | --- |
| Engine | MySQL · PostgreSQL · Oracle · DocumentDB |
| Name | Shown in the list and on tabs. Names must be unique |
| Host · Port | Database host name or IP, and port. If you connect through a local proxy or tunnel, enter `127.0.0.1` and that port |
| User · Password | The database account |
| Default database | The database (schema) to use after connecting. For Oracle enter the **Service name**; if you must connect with a SID, turn on **Connect with SID (instead of service name)** |
| Environment label | Shows which environment this connection is (below) |
| Save password | When on, the password is encrypted with your master password and kept on this computer. When off, you're asked every time you connect |
| Open read-only | When on, this connection doesn't run write statements (below). Off by default |

## Environment label

The environment label appears as a color and name on the tab's top line, the toolbar, and the list badge. It helps you see at a glance which database you're on — **it doesn't block anything** ([Working with production databases](../concepts/production-databases.md)).

- Choose a label, or **None** to leave the connection without one. Create and edit labels in **Settings › Environment labels** ([Environment labels](./environment-labels.md)).
- Choosing a label **treated as production** (at first, `prod`) turns **Save password** off by default. You can still turn it on.
- For connections through a local proxy or tunnel (`127.0.0.1`), the address doesn't tell you the environment — check the label yourself.

## Open read-only

For a connection you only query, turn on **Open read-only**. It's off by default and **independent of the environment label** — a production label doesn't turn it on.

| Engine | How writes are stopped |
| --- | --- |
| MySQL | The session is opened read-only when connecting (`SET SESSION TRANSACTION READ ONLY`). The database rejects writes |
| PostgreSQL | `default_transaction_read_only = on` when connecting. The database rejects writes |
| Oracle | There's no session-level switch, so **the app doesn't send write statements** (only queries, `ALTER SESSION`, ending a transaction and so on — PL/SQL blocks are blocked too). Writes made **inside** functions or procedures can't be seen by the app and aren't blocked |
| DocumentDB | The app doesn't send write commands (`insert` · `update` · `delete` · `$out` · `$merge` and so on) |

- A read-only connection shows **· Read-only** after the tab name and a lock badge in the toolbar.
- When the database rejects a write, you see its error text (for example MySQL `Error 1792 (25006)`) with one line saying the connection is read-only. Statements the app blocks are reported as not sent.
- In MySQL and PostgreSQL, statements that would undo read-only (such as `SET SESSION TRANSACTION READ WRITE`) aren't sent either. After a reconnect the session is opened read-only again.
- To write, **Edit…** the connection, turn the option off and reconnect.
- Connection export and import carry this setting too.

## TLS and advanced

Expand **TLS and advanced** to set TLS and the connect timeout.

- **TLS**: match the server's TLS setting. New connections start with **TLS off**.
  - When TLS is on, the server certificate and host name are verified.
  - For DocumentDB, **TLS on · Built-in RDS CA** uses the Amazon RDS certificate bundle included in the app. To use another certificate, choose **TLS on · CA file** and enter the path to a PEM file.
  - When connecting through a tunnel, put the real cluster endpoint in **TLS server name** so certificate verification passes.
- **Connect timeout**: how long to wait for the connection (1–600 seconds, default 10). It doesn't limit how long a statement runs.

**▸ Startup SQL** under TLS holds settings statements to run each time a session opens (`SET time_zone …` and so on; MySQL · PostgreSQL · Oracle) — [Startup SQL](./startup-sql.md).

## Test and save

- **Test connection** only tries to connect, without saving. On failure you see the driver's error text and a one-line hint.
- **Save and connect** saves the connection and connects right away.

## Edit, duplicate, delete

Right-click a connection for its menu.

- **Edit…**: change the connection. If you change the host, port, or user, or turn TLS off or lower it (including changing the CA file or TLS server name), the saved password isn't used and you're asked for it again — so a password is never sent to a different server.
- **Duplicate…**: opens the form filled with the same values. **The password isn't copied.**
- **Delete…**: removes the connection and its saved password.
- **Disconnect**: closes the session. The connection stays.
