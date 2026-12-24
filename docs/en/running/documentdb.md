---
title: Running DocumentDB
version: 1.1.0
---

<!-- Review note: pending — replaces en/running/documentdb.md once DEV-077 (full mongosh) is QA `완료` and committed. Public pages to update with it: running/statements.md (the "DocumentDB tab" row · the ## DocumentDB section "general JavaScript doesn't run") · index.md · compatibility.md (DocumentDB row "a subset of methods") -->

# Running DocumentDB

> Applies to: 1.1.0 and later · Engine: DocumentDB

A DocumentDB tab is a **mongosh shell**. Use MongoDB shell methods (`db.collection.find` · `insertOne` · `createCollection` · `db.getCollectionNames()` · `db.collection.drop()` …) and general JavaScript (variables · loops · functions · `print`) as they are.

```js
use catalog
const cheap = db.products.find({ price: { $lt: 1000 } }).toArray()
cheap.forEach((p) => print(p.name, p.price))
db.products.find({ category: "fruit" }).sort({ price: -1 }).limit(20)
```

The app turns methods into DocumentDB commands and sends them on the tab's connection. Command documents (JSON) such as `{"find": "products", …}` still work as before.

## How to run

| Run | What runs |
| --- | --- |
| **Run** (`⌘Enter` · `Ctrl+Enter`) | **The statement** at the cursor; with a selection, that part |
| **Whole script** (`⇧⌘Enter` · `Ctrl+Shift+Enter`) · running a selection of several statements | With no selection, **the whole tab**, split into statements and run **top to bottom** — each statement is marked, and an error stops at that statement ([Run several statements](./statements.md#run-several-statements)) |

- In v1.0.0, `⌘Enter` ran the whole tab. Now the whole tab is `⇧⌘Enter`.

- An `else` · `catch` · `finally` at the start of a line belongs to the statement above.
- `use <DB>` changes this tab's current database (also shown in the toolbar database box). `show dbs` · `show collections` work too.

## One shell per tab — variables stay

- Each tab has **its own** shell. Variables and functions from one run **are still there in the next run**.

```js
const since = ISODate("2026-12-01")      // one run
db.orders.countDocuments({ createdAt: { $gte: since } })   // the next run uses since as is
```

- The shell starts over, and its variables are cleared, when you: **Cancel** · change the tab's connection · close the tab.
- When a run ends, cursors left open on the server are closed. Read a cursor within the same run (`toArray()` · `forEach` · `next()`).

## Where results appear

| What ran | Where it appears |
| --- | --- |
| A cursor nobody read — the result of `db.c.find(…)` · `aggregate(…)` left as is | **The result pane** — the first N rows (Settings › Results › Rows fetched first) with **Fetch next N rows** · **Fetch all**, table ↔ JSON view, export |
| A document or an array of documents (`findOne` · `toArray()` · a command reply) | The result pane — one row per document |
| A value such as a number or true/false | The result pane — one cell |
| Text | One line in the Messages tab |
| Writes (`insertOne` · `updateMany` · `deleteMany` …) | **`N rows changed`** on the result line (N = documents the database reports) |
| `print()` · `printjson()` | **The Messages tab right away** — even before the run ends |
| `explain()` | **`Plan N`** in the result pane — analyzed in the diagnostics drawer |
| A server error | The database's error message as-is in the Messages tab |

- Values are shown exactly as the database returns them (`NumberLong` keeps every digit).

## Read-only connections — checked per command

On a [read-only](../connections/manual-connection.md#open-read-only) connection, the app checks **each command sent to the server** and refuses only the ones that write.

- Treated as writes: any command not on the read list (if in doubt, a write), `aggregate` with `$out` · `$merge`, and `explain` of a write.
- A refusal stops the run there. **Reads and `print` before it have already run**, and their results stay.

```js
print(db.orders.countDocuments({}))   // runs
db.orders.insertOne({ a: 1 })          // read-only — refused here, the run stops
```

## Sessions and transactions

- Use `db.getMongo().startSession()` · `session.startTransaction()` · `commitTransaction()` · `abortTransaction()` · `withTransaction()`. Sessions open on the tab's connection.
- **When a run ends, a transaction that was neither committed nor aborted is rolled back and its session closed.** The Messages tab says `Rolled back N unfinished transaction(s) — sessions close when a run ends`. Finish a transaction within one run.
- The SQL tabs' AutoCommit switch and uncommitted marker aren't in DocumentDB tabs.

## What doesn't run

The app refuses these and says why in the Messages tab.

| Methods | Message |
| --- | --- |
| Files on this computer — `load()` · `cat()` · `ls()` · `listFiles()` · `mkdir()` · `removeFile()` · `md5sumFile()` · `cd()` · `pwd()` and so on | `Shell methods that touch files on this PC don't run here` |
| New connections and sign-in — `Mongo(…)` · `connect(…)` · `db.auth(…)` and so on | `Connections change in the app — the tab toolbar's connection box` |
| Change streams — `watch()` | `Change streams (watch) don't run here` — it keeps reading, so the run would never end |

- **Commands DocumentDB doesn't accept** (replica set and sharding management, for example) aren't blocked in advance — the server's error message appears as-is.

## Cancel

- **Cancel** (`⌘.` · `Ctrl+.`) ends the shell at once (even an endless loop such as `while (true) {}`) and cancels the command running on the server. The shell starts over, so its variables are cleared.

## Good to know

- DocumentDB doesn't support `executionStats` plans for `update` · `delete` (such as `deleteMany`) — the server's error message appears as-is. Use `"queryPlanner"`.
- If **an index with the same keys already exists under another name**, DocumentDB ignores `createIndex`'s `name` option and replies "all indexes already exist" as a success (MongoDB returns an error). Dropping that name then fails with "index not found" — check the real name with `db.c.getIndexes()`.
- Query history masks password values such as `pwd` and `changeUserPassword`.
