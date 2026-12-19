---
title: ArgusQuery 설명서
version: 0.0.1
---

# ArgusQuery 설명서

> 대상 버전: 0.0.1 이상 · 엔진: MySQL · PostgreSQL · Oracle · DocumentDB

ArgusQuery는 MySQL · PostgreSQL · Oracle · DocumentDB에 연결해 문장을 실행하고 결과를 보는 데스크톱 앱입니다(macOS · Windows).

- **연결은 이 PC에만 저장합니다.** 서버와 동기화하지 않습니다.
- **DB가 돌려준 값을 그대로 보여 줍니다.** 숫자에 천 단위 쉼표를 넣거나 날짜를 바꾸지 않고, 오류 메시지도 DB 원문 그대로입니다.
- **SQL과 DocumentDB를 한 창에서** 다룹니다. DocumentDB는 `find` · `aggregate` 같은 mongosh 컬렉션 메서드와 명령 문서(JSON) · `use` · `show collections` 같은 셸 명령 일부를 실행합니다.

## 지원 엔진

| 엔진 | 연결에 쓰는 값 |
| --- | --- |
| MySQL · Aurora MySQL | 호스트 · 포트 · 계정 · 기본 DB(선택) |
| PostgreSQL · Aurora PostgreSQL | 호스트 · 포트 · 계정 · 기본 DB |
| Oracle | 호스트 · 포트 · 계정 · 서비스명(또는 SID). Oracle Client를 따로 설치하지 않아도 됩니다 |
| DocumentDB | 클러스터 엔드포인트 · 포트 · 계정 · 기본 DB(선택) · TLS |

Aurora는 같은 칸으로 연결하지만 아직 시험하지 않았습니다 — [호환성](./compatibility.md).

## 여기서 시작

- [설치](./getting-started/install.md) · [첫 문장 실행하기](./getting-started/first-query.md)
- [수동 연결 등록](./connections/manual-connection.md)
- [마스터 비밀번호와 툴 잠금](./connections/passwords.md)
- [환경 라벨](./connections/environment-labels.md) · [연결 내보내기 · 가져오기](./connections/import-export.md)
- [문장 실행](./running/statements.md) · [커밋 · 트랜잭션](./running/transactions.md) · [결과 보기](./results/grid.md) · [결과 내보내기](./results/export.md)
- [DocumentDB 실행](./running/documentdb.md) · [쿼리 이력](./running/query-history.md) · [셀 고르기 · 복사 · 셀 상세](./results/cell-detail-and-copy.md)
- [운영 DB를 다룰 때](./concepts/production-databases.md)
- [호환성](./compatibility.md) — 시험한 DB 버전 · 운영체제 · 엔진별로 알아 둘 점
- [문제 해결](./troubleshooting.md)
