---
title: ArgusQuery 설명서
version: 1.2.0
---

# ArgusQuery 설명서

> 대상 버전: 1.2.0 이상 · 엔진: MySQL · PostgreSQL · Oracle · DocumentDB

ArgusQuery는 MySQL · PostgreSQL · Oracle · DocumentDB에 연결해 문장을 실행하고 결과를 보는 데스크톱 앱입니다(macOS · Windows).

- **연결은 두 가지로 씁니다.** 직접 등록한 연결은 이 PC에만 저장하고, [Argus 통합 모드](./argus/integration-mode.md)에서는 Argus가 내준 접속 목록과 비밀번호를 받아 씁니다.
- **DB가 돌려준 값을 그대로 보여 줍니다.** 숫자에 천 단위 쉼표를 넣거나 날짜를 바꾸지 않고, 오류 메시지도 DB 원문 그대로입니다.
- **SQL과 DocumentDB를 한 창에서** 다룹니다. DocumentDB 탭은 mongosh 셸입니다 — 셸 메서드와 일반 JavaScript를 그대로 씁니다.

## 지원 엔진

| 엔진 | 연결에 쓰는 값 |
| --- | --- |
| MySQL · Aurora MySQL | 호스트 · 포트 · 계정 · 기본 DB(선택) |
| PostgreSQL · Aurora PostgreSQL | 호스트 · 포트 · 계정 · 기본 DB |
| Oracle | 호스트 · 포트 · 계정 · 서비스명(또는 SID). Oracle Client를 따로 설치하지 않아도 됩니다 |
| DocumentDB | 클러스터 엔드포인트 · 포트 · 계정 · 기본 DB(선택) · TLS |

Aurora는 Aurora MySQL 3.10.4 · Aurora PostgreSQL 16.8.4에서 확인했습니다 — [호환성](./compatibility.md).

## 여기서 시작

- [설치](./getting-started/install.md) · [첫 문장 실행하기](./getting-started/first-query.md) · [명령 팔레트](./getting-started/command-palette.md)
- [수동 연결 등록](./connections/manual-connection.md) · [Argus 통합 모드](./argus/integration-mode.md) · [Argus 연결 쓰기](./argus/argus-connections.md)
- [마스터 비밀번호와 툴 잠금](./connections/passwords.md) · [저장 위치](./connections/storage-location.md) · [시작 SQL](./connections/startup-sql.md)
- [환경 라벨](./connections/environment-labels.md) · [연결 내보내기 · 가져오기](./connections/import-export.md)
- [문장 실행](./running/statements.md) · [커밋 · 트랜잭션](./running/transactions.md) · [SQL 파일 실행](./running/sql-file.md) · [JS 파일 실행](./running/js-file.md) · [결과 보기](./results/grid.md) · [결과 내보내기](./results/export.md)
- [DocumentDB 실행](./running/documentdb.md) · [쿼리 이력](./running/query-history.md) · [셀 고르기 · 복사 · 셀 상세](./results/cell-detail-and-copy.md) · [고른 행을 SQL로](./results/rows-as-sql.md)
- [실행계획](./diagnostics/execution-plans.md) · [세션](./diagnostics/sessions.md) · [데드락](./diagnostics/deadlocks.md)
- [운영 DB를 다룰 때](./concepts/production-databases.md)
- [호환성](./compatibility.md) — 시험한 DB 버전 · 운영체제 · 엔진별로 알아 둘 점
- [문제 해결](./troubleshooting.md)
