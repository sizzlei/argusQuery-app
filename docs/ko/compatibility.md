---
title: 호환성
version: 1.1.0
---

# 호환성

> 대상 버전: 1.1.0 이상

이 표는 **실제로 시험한 것**만 적습니다. 시험 기록이 없는 버전 · 환경은 "확인 안 됨"입니다 — 안 된다는 뜻이 아니라, 아직 확인하지 않았다는 뜻입니다.

## DB 엔진

| 엔진 | 확인한 버전 | 어디서 |
| --- | --- | --- |
| MySQL | 8.0(8.0.46) | CI 컨테이너(`mysql:8.0`) |
| Aurora MySQL | 3.10.4(MySQL 8.0.42 호환) | 실제 서버 — writer 엔드포인트는 아래 "시험한 것" 전체, reader 엔드포인트는 연결 · 읽기 조회 |
| PostgreSQL | 16(16.16) | CI 컨테이너(`postgres:16`) |
| Aurora PostgreSQL | 16.8.4 | 실제 서버 — writer · reader는 Aurora MySQL과 같은 범위 |
| Oracle | 19c(Amazon RDS for Oracle 19.27 · 직접 설치 19.3), Oracle Database Free 23(23.26) | 실제 서버 둘 · CI 컨테이너 |
| DocumentDB | Amazon DocumentDB 5.0 — TLS 연결 포함(앱에 든 RDS CA로 인증서 확인 · CA 파일 지정) | 실제 서버 둘(TLS 꺼짐 · 켜짐). CI는 MongoDB 5.0 컨테이너로 대신 시험 |

- 시험한 것: 문장 실행 · 더 가져오기 · 취소 · 실행계획(ANALYZE 롤백 포함 · Oracle 실행 후 계획 · 직접 친 EXPLAIN) · 세션 · 락 대기 · 내보내기 · 객체 트리 · 커밋 방식 전환 · 읽기 전용(MySQL · PostgreSQL — Oracle은 단위 시험) · DocumentDB mongosh 셸.
- 시험 결과는 버전 응답 그대로입니다(괄호 안 숫자). Aurora 판은 `SELECT @@aurora_version` · `SELECT aurora_version()` 값입니다.
- **확인 안 됨**: 위에 없는 버전(MySQL 5.7 · 8.4, PostgreSQL 16 밖, Oracle 12c · 21c, DocumentDB 4.0), 위에 없는 Aurora 판, MongoDB 서버(DocumentDB 대신 직접 연결), **TLS로 연결한 MySQL · PostgreSQL · Oracle 실제 서버**(DocumentDB만 TLS로 확인).

## 운영체제

| 운영체제 | 빌드 | 실행 확인 |
| --- | --- | --- |
| macOS | universal(Apple 실리콘 · Intel) 한 파일 | Mac에서 화면 · 메뉴 · 잠금 · 저장 확인. **지원하는 macOS 버전은 확인 안 됨**(시험한 버전 기록 없음) |
| Windows | 64비트(x64) | 빌드 · 단위 시험만. **Windows 10 · 11에서 앱 실행은 확인 안 됨**. 화면에 WebView2 런타임이 필요합니다([설치](./getting-started/install.md)) |
| Linux | 없음 | — |

Windows ARM 빌드는 없습니다.

## 엔진별로 알아 둘 점

| 엔진 | 알아 둘 점 |
| --- | --- |
| MySQL | DDL은 실행하는 순간 커밋됩니다(트랜잭션 안이어도 — MySQL 동작). 데드락은 `SHOW ENGINE INNODB STATUS`에 남은 마지막 한 건을 가져옵니다 |
| PostgreSQL | 한 세션은 DB 하나 — 탭을 다른 DB로 옮기면(**이 탭을 이 DB로**) 그 DB에 새 세션을 엽니다(툴바 DB 상자의 스키마는 `search_path`). 다른 세션이 지금 쓰는 계획은 서버가 내주지 않습니다. 데드락 기록은 서버에서 가져오지 않습니다 — 서버 로그를 데드락 탭의 TXT 칸에 붙여 넣어 봅니다 |
| Oracle | 실행 후 계획(`EXPLAIN ANALYZE`)은 문장을 실행한 뒤 `DBMS_XPLAN.DISPLAY_CURSOR`(`ALLSTATS LAST`)로 가져오고 롤백합니다 — SELECT · INSERT · UPDATE · DELETE · MERGE만, 계획 뷰(`V$SQL` · `V$SQL_PLAN` · `V$SQL_PLAN_STATISTICS_ALL`) 권한이 필요합니다([실행계획](./diagnostics/execution-plans.md)). 세션 읽기 전용 스위치가 없어 **읽기 전용은 앱이 쓰기 문장을 보내지 않는 방식** — 함수 · 프로시저 안의 쓰기는 막지 못합니다. DDL은 실행하는 순간 커밋됩니다. Amazon RDS for Oracle처럼 `ALTER SYSTEM` 권한이 없으면 세션 KILL을 `rdsadmin.rdsadmin_util.kill`로 다시 시도합니다(그 실행 권한이 필요). 데드락은 PostgreSQL처럼 서버 로그를 붙여 넣어 봅니다. Oracle Client는 필요 없습니다 |
| DocumentDB | 탭은 **mongosh 셸** — 셸 메서드 · 일반 JavaScript · 명령 문서(JSON)를 실행합니다. DocumentDB가 받지 않는 명령은 서버 오류 원문 그대로입니다([DocumentDB 실행](./running/documentdb.md)). **TLS**: 수동 연결은 고른 대로(기본 사용 안 함 · 사용 + 앱에 든 RDS CA · CA 파일), Argus 연결은 운영 취급 환경이면 늘 TLS · 그 밖은 Argus 값 · 이 PC 설정([Argus 연결 쓰기](./argus/argus-connections.md#documentdb와-tls)). `update` · `delete`(예: `deleteMany`)는 실행계획의 `executionStats`를 서버가 지원하지 않습니다. 같은 키의 인덱스가 다른 이름으로 이미 있으면 DocumentDB는 `createIndex`의 `name`을 무시하고 성공으로 답합니다(MongoDB는 오류). SQL 파일 실행은 셸을 거치지 않아 명령 문서와 일부 메서드만 됩니다([SQL 파일 실행](./running/sql-file.md#documentdb)) |

## Argus 서버

[Argus 통합 모드](./argus/integration-mode.md)는 ArgusQuery 연동을 켠 Argus 서버가 있어야 합니다. Argus가 요구하는 앱 최소 판보다 낮으면 "이 앱으로는 연동할 수 없습니다"가 나오고 로컬 모드만 됩니다.

- 결과 값은 모든 엔진에서 DB가 준 그대로 보여 줍니다([결과 보기](./results/grid.md)).
