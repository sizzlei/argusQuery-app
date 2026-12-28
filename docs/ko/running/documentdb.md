---
title: DocumentDB 실행
version: 1.2.0
---

# DocumentDB 실행

> 대상 버전: 1.2.0 이상 · 엔진: DocumentDB

DocumentDB 탭은 **mongosh 셸**입니다. MongoDB 셸 메서드(`db.컬렉션.find` · `insertOne` · `createCollection` · `db.getCollectionNames()` · `db.컬렉션.drop()` …)와 일반 JavaScript(변수 · 반복 · 함수 · `print`)를 그대로 씁니다.

```js
use catalog
const cheap = db.products.find({ price: { $lt: 1000 } }).toArray()
cheap.forEach((p) => print(p.name, p.price))
db.products.find({ category: "fruit" }).sort({ price: -1 }).limit(20)
```

메서드는 앱이 DocumentDB 명령으로 바꿔 탭의 연결로 보냅니다. 명령 문서(JSON) `{"find": "products", …}`도 지금처럼 그대로 씁니다.

## 실행하는 방법

| 실행 | 실행되는 것 |
| --- | --- |
| **실행**(`⌘Enter` · `Ctrl+Enter`) | 커서가 있는 **문장 하나**. 선택이 있으면 그 부분 |
| **스크립트 전체**(`⇧⌘Enter` · `Ctrl+Shift+Enter`) · 문장 여럿을 선택해 실행 | 선택이 없으면 **탭 전체**를 문장마다 나눠 **위에서부터 차례로** — 문장마다 결과 표시, 오류가 나면 그 문장에서 멈춤([여러 문장 실행](./statements.md#여러-문장-실행)) |

- v1.0.0에서는 `⌘Enter`가 탭 전체를 실행했습니다. 이제 탭 전체는 `⇧⌘Enter`입니다.
- 한 줄에 여러 문장을 쓰면(`use catalog; db.products.find()`) `⌘Enter`가 그 줄의 문장을 **함께** 실행합니다(1.1.1부터 — 1.1.0은 마지막 문장만 실행).
- 줄 앞에 오는 `else` · `catch` · `finally`는 위 문장에 붙여 한 문장으로 봅니다.
- `use <DB>`는 이 탭의 현재 DB를 바꿉니다(툴바 DB 상자에도 표시). `show dbs` · `show collections`도 됩니다.

- 편집기에 열지 않고 `.js` 파일을 통째로 실행하려면 [JS 파일 실행](./js-file.md).

## 탭마다 셸 하나 — 변수가 남음

- 셸은 **탭마다 따로**입니다. 한 번 실행에서 만든 변수 · 함수는 **다음 실행에도 남습니다**.

```js
const since = ISODate("2026-12-01")      // 한 번 실행
db.orders.countDocuments({ createdAt: { $gte: since } })   // 다음 실행에서 since를 그대로 씀
```

- 이럴 때 셸이 새로 시작되고 변수가 지워집니다: **취소** · 탭의 연결을 바꿈 · 탭을 닫음.
- 실행이 끝나면 서버에 열려 있던 커서는 닫습니다. 커서는 그 실행 안에서 읽으세요(`toArray()` · `forEach` · `next()`).

## 결과가 나오는 곳

| 실행한 것 | 나오는 곳 |
| --- | --- |
| 읽지 않은 커서 — `db.c.find(…)` · `aggregate(…)` 결과를 그대로 둔 것 | **결과 창** — 처음 N행(설정 › 결과 › 처음 가져올 행)과 **다음 N행 가져오기** · **모두 가져오기**, 표 ↔ JSON 보기, 내보내기 |
| 문서 · 문서 배열(`findOne` · `toArray()` · 명령 답) | 결과 창 — 문서마다 한 행 |
| 숫자 · 참거짓 같은 값 | 결과 창 — 값 한 칸 |
| 글자 | 메시지 탭 한 줄 |
| 쓰기(`insertOne` · `updateMany` · `deleteMany` …) | 결과 줄에 **`N행 바뀜`**(N = DB가 답한 문서 수) |
| `print()` · `printjson()` | **메시지 탭에 바로** — 실행이 끝나기 전에도 |
| `explain()` | 결과 창 **`실행계획 N`** — 진단 드로어에서 분석 |
| 서버 오류 | 메시지 탭에 DB 오류 원문 그대로 |

- 값은 DB가 준 그대로 보여 줍니다(`NumberLong` 큰 수도 자리를 잃지 않음).

## 읽기 전용 연결 — 명령마다 판정

[읽기 전용](../connections/manual-connection.md#읽기-전용으로-열기) 연결에서는 앱이 **서버로 가는 명령 하나하나**를 보고 쓰기면 그 명령만 거절합니다.

- 쓰기로 보는 것: 읽기 목록에 없는 명령은 모두(애매하면 쓰기), `$out` · `$merge`가 든 `aggregate`, 쓰기 문장의 `explain`.
- 거절은 그 자리에서 실행을 멈춥니다. **그 앞에서 실행한 읽기와 `print`는 이미 끝났고** 결과도 남습니다.

```js
print(db.orders.countDocuments({}))   // 실행됨
db.orders.insertOne({ a: 1 })          // 읽기 전용 — 여기서 거절, 멈춤
```

## 세션 · 트랜잭션

- `db.getMongo().startSession()` · `session.startTransaction()` · `commitTransaction()` · `abortTransaction()` · `withTransaction()`을 씁니다. 세션은 탭의 연결에서 열립니다.
- **실행이 끝날 때 커밋하지도 되돌리지도 않은 트랜잭션은 되돌리고 세션을 닫습니다.** 메시지 탭에 `끝나지 않은 트랜잭션 N개를 되돌렸습니다 — 실행이 끝나면 세션도 닫힙니다`가 나옵니다. 트랜잭션은 한 번 실행 안에서 끝내세요.
- SQL 탭의 AutoCommit 스위치 · 미커밋 표시는 DocumentDB 탭에 없습니다.

## 실행하지 않는 것

앱이 막고 이유를 메시지 탭에 보여 줍니다.

| 메서드 | 메시지 |
| --- | --- |
| PC 파일 — `load()` · `cat()` · `ls()` · `listFiles()` · `mkdir()` · `removeFile()` · `md5sumFile()` · `cd()` · `pwd()` 등 | `PC 파일을 다루는 셸 메서드는 실행하지 않습니다` |
| 새 연결 · 로그인 — `Mongo(…)` · `connect(…)` · `db.auth(…)` 등 | `연결은 앱에서 바꿉니다 — 탭 툴바의 연결 상자` |
| 변경 스트림 — `watch()` | `변경 스트림(watch)은 실행하지 않습니다` — 계속 읽는 명령이라 실행이 끝나지 않습니다 |

- 그 밖에 **DocumentDB가 받지 않는 명령**(복제 · 샤딩 관리 등)은 앱이 미리 막지 않고 보냅니다 — 서버 오류 원문이 그대로 나옵니다.

## 취소

- **취소**(`⌘.` · `Ctrl+.`)는 셸을 바로 끝내고(`while (true) {}` 같은 끝없는 반복도) 서버에서 도는 명령도 취소합니다. 셸이 새로 시작되므로 변수도 지워집니다.

## 알아 둘 점

- DocumentDB는 `update` · `delete`(예: `deleteMany`)의 `executionStats` 실행계획을 지원하지 않습니다 — 서버 오류 원문이 그대로 나옵니다. `"queryPlanner"`로 보세요.
- DocumentDB는 **같은 키의 인덱스가 다른 이름으로 이미 있으면** `createIndex`의 `name` 옵션을 무시하고 "all indexes already exist"로 성공을 답합니다(MongoDB는 오류). 이때 그 이름으로 `dropIndex`하면 "index not found"가 납니다 — `db.c.getIndexes()`로 실제 이름을 확인하세요.
- 쿼리 이력에는 `pwd` · `changeUserPassword` 같은 비밀번호 값을 가려 남깁니다.
