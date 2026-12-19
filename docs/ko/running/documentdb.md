---
title: DocumentDB 실행
version: 0.0.1
---

# DocumentDB 실행

> 대상 버전: 0.0.1 이상 · 엔진: DocumentDB

DocumentDB 탭은 **탭 전체를 위에서부터 차례로** 실행하고 마지막 문장의 결과를 보여 줍니다. 문장은 mongosh 문법의 **일부**를 씁니다 — 앱이 각 문장을 DocumentDB 명령 하나로 바꿔 보냅니다.

```js
use catalog
db.products.find({ category: "fruit" }, { name: 1, price: 1 }).sort({ price: -1 }).limit(20)
```

## 컬렉션 메서드

| 메서드 | 결과 |
| --- | --- |
| `find(필터, 프로젝션)` | 문서들 — 처음 N개(설정 › 결과 › 처음 가져올 행)와 **다음 가져오기** |
| `findOne(필터, 프로젝션)` | 문서 하나 |
| `aggregate([단계, …], 옵션)` | 문서들(`find`와 같이 이어 가져오기) |
| `countDocuments(필터, 옵션)` | 숫자 하나 |
| `distinct("필드", 필터, 옵션)` | 값마다 한 행 |
| `insertOne(문서)` · `insertMany([문서, …])` | 결과 줄에 넣은 문서 수 — 예: `3행 바뀜` |
| `updateOne(필터, 변경, 옵션)` · `updateMany(…)` | 바뀐 문서 수 — 예: `120행 바뀜`. 변경 문서는 `$set` 같은 연산자로 씁니다 |
| `deleteOne(필터, 옵션)` · `deleteMany(…)` | 지운 문서 수 — 예: `1행 바뀜` |
| `createIndex(키, 옵션)` · `dropIndex(이름 또는 키)` | DB 답 그대로 |
| `explain(…)` | 실행계획 — `db.c.explain().find(…)` 또는 `….explain()`. 단계는 `"queryPlanner"`(기본) · `"executionStats"` · `"allPlansExecution"` |

- 컬렉션 이름은 `db.orders`처럼 씁니다. 점이 든 이름은 `db.a.b`, 그 밖의 이름은 `db.getCollection("이름")` · `db["이름"]`.
- DB 수준: `db.currentOp()` · `db.currentOp(true)` · `db.currentOp({필터})` · `db.killOp(번호)` · `db.runCommand({…})` · `db.adminCommand({…})` · `db.getName()` · `db.getSiblingDB("DB")`, 그리고 `use <DB>` · `show dbs` · `show collections`.
- 명령 문서(JSON) `{"find": "products", …}`도 그대로 씁니다.
- 쓰기 결과는 결과 줄 · 메시지 · 쿼리 이력에 **`N행 바뀜`**(N = DB가 답한 문서 수)으로 나오고, 표에는 DB 답 문서가 그대로 한 장 보입니다.

## 커서 체인

`find(…)` 뒤에 붙입니다. 순서는 상관없습니다.

| 체인 | 뜻 |
| --- | --- |
| `.sort({…})` · `.projection({…})` | 정렬 · 보여 줄 필드 |
| `.limit(n)` · `.skip(n)` | 개수 · 건너뛰기. `.limit(0)`은 제한 없음, 음수는 그만큼만 한 번에 받고 끝 |
| `.explain(단계)` | 실행계획 — 체인 맨 끝에 한 번 |
| `.pretty()` | 아무것도 바꾸지 않음(써도 됨) |

- `aggregate(…)` 뒤에는 `.explain()` · `.pretty()`만 됩니다 — 정렬 · 개수는 `$sort` · `$limit` 단계로 씁니다.
- `findOne(…)` 뒤에는 체인을 붙이지 않습니다. 대신 `find(…).sort(…).limit(1)`.

## 값 쓰는 법

mongosh에서 쓰는 값을 그대로 씁니다: `ObjectId("…")` · `ISODate("…")` · `new Date(…)` · `NumberLong(…)` · `NumberInt(…)` · `NumberDecimal("…")` · `Timestamp(…)` · `UUID("…")` · `BinData(…)` · `/정규식/플래그` · `MinKey` · `MaxKey`, 따옴표 없는 키 · 작은따옴표 문자열 · 끝 쉼표, Extended JSON(`{"$oid": "…"}`). `NumberLong`은 큰 수도 자리를 잃지 않습니다.

## 실행하지 않는 것

- **일반 JavaScript** — 변수(`const x = …`) · 반복 · 함수 · 위에 없는 메서드(`replaceOne` · `findOneAndUpdate` · `bulkWrite` · `.toArray()` · `.forEach()` · `.count()` 등).
- 이런 문장은 건너뛰지 않고 **지원하지 않는 셸 명령** 오류로 멈춥니다. 오류에 몇 번째 글자 근처인지와 쓸 수 있는 것 목록이 나옵니다.

## 알아 둘 점

- [읽기 전용](../connections/manual-connection.md#읽기-전용으로-열기) 연결에서는 쓰기(`insert` · `update` · `delete` · `createIndex` · `dropIndex`, `$out` · `$merge`가 든 `aggregate`)를 보내지 않습니다.
- DocumentDB는 `update` · `delete`(예: `deleteMany`)의 `executionStats` 실행계획을 지원하지 않습니다 — 서버 오류 원문이 그대로 나옵니다. `"queryPlanner"`로 보세요.
- DocumentDB는 **같은 키의 인덱스가 다른 이름으로 이미 있으면** `createIndex`의 `name` 옵션을 무시하고 "all indexes already exist"로 성공을 답합니다(MongoDB는 오류). 이때 그 이름으로 `dropIndex`하면 "index not found"가 납니다 — `db.runCommand({listIndexes: "컬렉션"})`으로 실제 이름을 확인하세요. 앱은 DB 답을 그대로 보여 줍니다.
- 취소는 `killOp`로 보냅니다. 쿼리 이력에는 `pwd` 같은 비밀번호 값을 가려 남깁니다.
