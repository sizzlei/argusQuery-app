---
title: Deadlocks
version: 1.2.0
---

# Deadlocks

> Applies to: 1.2.0 and later · Engine: MySQL · PostgreSQL · Oracle

The **Deadlocks** tab of the diagnostics drawer, opened with the **DEADLOCK** button in the top bar, reads a deadlock record and shows, for each transaction, the locks it held and waited for, its statement, and the **rolled back** transaction. The record's **raw** text is there as-is too.

## MySQL — fetched from the server

Opening the tab fetches the **LATEST DETECTED DEADLOCK** from `SHOW ENGINE INNODB STATUS` (the last one the server kept) and analyzes it. To read it again, **Fetch again**.

| What you may see | Meaning |
| --- | --- |
| No LATEST DETECTED DEADLOCK record | No deadlock since the server started |
| Couldn't get the InnoDB status | A privilege (PROCESS) or similar — the database's message comes with it |
| A statement is running on this connection | Fetch again when it ends or is cancelled |

## PostgreSQL · Oracle — paste the log

These engines keep deadlock records in the server log, so the app doesn't fetch them — "{engine} keeps deadlock records in the server log." Paste the deadlock part of the server log into the **TXT** field to analyze it.

- If it isn't recognized: "Couldn't find a deadlock record to analyze."

## Without a connection

Even in a tab with no connection, paste a record into the TXT field for analysis only (`Pasted output`).
