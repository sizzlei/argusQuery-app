---
title: Running DocumentDB
version: 0.0.1
---

# Running DocumentDB

> Applies to: 0.0.1 and later · Engine: DocumentDB

A DocumentDB tab runs **the whole tab from top to bottom** and shows the result of the last statement. Statements use **a subset** of mongosh syntax — the app turns each statement into one DocumentDB command.

```js
use catalog
db.products.find({ category: "fruit" }, { name: 1, price: 1 }).sort({ price: -1 }).limit(20)
```

## Collection methods

| Method | Result |
| --- | --- |
| `find(filter, projection)` | Documents — the first N (Settings › Results › Rows fetched first) and **Fetch next** |
| `findOne(filter, projection)` | One document |
| `aggregate([stage, …], options)` | Documents (fetched on like `find`) |
| `countDocuments(filter, options)` | One number |
| `distinct("field", filter, options)` | One row per value |
| `insertOne(doc)` · `insertMany([doc, …])` | Documents inserted, on the result line — e.g. `3 rows changed` |
| `updateOne(filter, update, options)` · `updateMany(…)` | Documents changed — e.g. `120 rows changed`. Write the update with operators such as `$set` |
| `deleteOne(filter, options)` · `deleteMany(…)` | Documents deleted — e.g. `1 row changed` |
| `createIndex(keys, options)` · `dropIndex(name or keys)` | The database's reply as is |
| `explain(…)` | Execution plan — `db.c.explain().find(…)` or `….explain()`. Verbosity `"queryPlanner"` (default) · `"executionStats"` · `"allPlansExecution"` |

- Write collection names like `db.orders`. Names with dots: `db.a.b`; any other name: `db.getCollection("name")` · `db["name"]`.
- Database level: `db.currentOp()` · `db.currentOp(true)` · `db.currentOp({filter})` · `db.killOp(id)` · `db.runCommand({…})` · `db.adminCommand({…})` · `db.getName()` · `db.getSiblingDB("db")`, plus `use <db>` · `show dbs` · `show collections`.
- Command documents (JSON) such as `{"find": "products", …}` work as before.
- Write results show as **`N rows changed`** (N = the count the database replied) on the result line, in Messages and in query history; the table shows the database's reply document as is.

## Cursor chain

Add these after `find(…)`, in any order.

| Chain | Meaning |
| --- | --- |
| `.sort({…})` · `.projection({…})` | Sort · fields to show |
| `.limit(n)` · `.skip(n)` | Count · skip. `.limit(0)` means no limit; a negative number returns that many in one batch and ends |
| `.explain(verbosity)` | Execution plan — once, at the end of the chain |
| `.pretty()` | Changes nothing (allowed) |

- After `aggregate(…)` only `.explain()` and `.pretty()` work — sort and count with `$sort` and `$limit` stages.
- Don't chain after `findOne(…)`; use `find(…).sort(…).limit(1)` instead.

## Writing values

Use values as in mongosh: `ObjectId("…")` · `ISODate("…")` · `new Date(…)` · `NumberLong(…)` · `NumberInt(…)` · `NumberDecimal("…")` · `Timestamp(…)` · `UUID("…")` · `BinData(…)` · `/regex/flags` · `MinKey` · `MaxKey`, unquoted keys · single-quoted strings · trailing commas, and Extended JSON (`{"$oid": "…"}`). `NumberLong` keeps large numbers exact.

## What doesn't run

- **General JavaScript** — variables (`const x = …`), loops, functions, and methods not listed above (`replaceOne` · `findOneAndUpdate` · `bulkWrite` · `.toArray()` · `.forEach()` · `.count()` and so on).
- Such a statement isn't skipped: the run stops with an **Unsupported shell command** error that says near which character and lists what you can use.

## Notes

- On a [read-only](../connections/manual-connection.md#open-read-only) connection, writes aren't sent (`insert` · `update` · `delete` · `createIndex` · `dropIndex`, and `aggregate` with `$out` or `$merge`).
- DocumentDB doesn't support `executionStats` plans for `update` and `delete` (for example `deleteMany`) — the server's error text is shown as is. Use `"queryPlanner"`.
- **If an index on the same keys already exists under another name**, DocumentDB ignores the `name` option of `createIndex` and replies success with "all indexes already exist" (MongoDB returns an error). A following `dropIndex` by that name then fails with "index not found" — check the real name with `db.runCommand({listIndexes: "collection"})`. The app shows the database's reply as is.
- Cancel is sent as `killOp`. Query history masks password values such as `pwd`.
