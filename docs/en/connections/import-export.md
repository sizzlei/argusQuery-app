---
title: Export and import connections
version: 1.2.0
---

# Export and import connections

> Applies to: 1.2.0 and later · Engines: all

Export manual connection definitions to a file to share them with teammates or move them to another computer. **Passwords are never written to the file.**

## Export

- **File › Export Connections…** — writes all manual connections to one file (JSON). The save dialog suggests `argusquery-connections-YYYYMMDD.json`.
- Right-click a folder in the connection list and choose **Export this folder…** to write only that folder's connections (including subfolders).
- When it finishes, "Exported {n} connections" appears; **Show in Finder** (macOS) or **Show in folder** (Windows) opens the file's location.

| In the file | Not in the file |
| --- | --- |
| Connection name · engine · host · port · default database · user · TLS · timeout · startup SQL, the environment label each connection uses (name · color · treat as production), folder location | Passwords, Argus connections, values used only on this computer (internal IDs, expanded state, etc.) |

- Argus connections aren't included — the person receiving the file gets them in [Argus integration mode](../argus/integration-mode.md). Your folders and settings on this computer aren't included either.
- The file is created readable only by your account on this computer. It contains user names and hosts, so check who you share it with.

## Import

Choose a file with **File › Import Connections…** to **add** its connections (existing connections aren't removed or changed). A summary appears when it finishes.

- If a connection **with the same name** exists, the imported one is renamed like `name 2`, and the summary lists the new names.
- **Environment labels** are matched by name. An existing label with the same name is used; otherwise a new label is created with the file's color and treat-as-production setting — change it from **Open environment label settings** in the summary.
- **Folders** are created as in the file (only missing ones).
- If any connection's **startup SQL** contains write statements, the whole file isn't imported ([Startup SQL](./startup-sql.md)).
- **Driver options**: options that aren't in the connection dialog are dropped. Only DocumentDB `replicaSet` · `authSource` · `authMechanism` and MySQL `charset` · `collation` are kept, and the summary shows kept or dropped for each.
- Imported connections have no password. You enter it the first time you connect; to save it, turn on **Save password** in the connection's **Edit…**.
- **Show in list** takes you to the imported connections.

## Files that aren't imported

For these, **nothing is added** and your connections stay as they were.

| Reason | What to do |
| --- | --- |
| Contains passwords | ArgusQuery connection files never hold passwords — try again with a file without them |
| Not an ArgusQuery connection file (argusquery-connections v1) | It's from another program or a different format version |
| Has driver options that change TLS, certificate or trace settings | It could connect differently from the TLS settings you see, so it's refused — try again without those options |
| Larger than 5 MB, or broken JSON | Check the file |

If any connection in the file is invalid (a required value is missing, for example), nothing is added.
