---
title: 호환성
version: 0.0.1
---

# 호환성

> 대상 버전: 0.0.1 이상

이 표는 **실제로 시험한 것**만 적습니다. 시험 기록이 없는 버전 · 환경은 "확인 안 됨"입니다 — 안 된다는 뜻이 아니라, 아직 확인하지 않았다는 뜻입니다.

## DB 엔진

| 엔진 | 확인한 버전 | 어디서 |
| --- | --- | --- |
| MySQL | 8.0(8.0.42 · 8.0.46) | 실제 서버 · CI 컨테이너(`mysql:8.0`) |
| PostgreSQL | 16(16.8 · 16.16) | 실제 서버 · CI 컨테이너(`postgres:16`) |
| Oracle | 19c(Amazon RDS for Oracle 19.27 · 직접 설치 19.3), Oracle Database Free 23(23.26) | 실제 서버 둘 · CI 컨테이너 |
| DocumentDB | Amazon DocumentDB 5.0 | 실제 서버. CI는 MongoDB 5.0 컨테이너로 대신 시험 |

- 시험한 것: 문장 실행 · 더 가져오기 · 취소 · 실행계획(ANALYZE 롤백 포함) · 세션 · 락 대기 · 내보내기 · 객체 트리 · 커밋 방식 전환 · 읽기 전용(MySQL · PostgreSQL — Oracle은 단위 시험).
- 시험 결과는 버전 응답 그대로입니다(괄호 안 숫자).
- **확인 안 됨**: 위에 없는 버전(MySQL 5.7 · 8.4, PostgreSQL 16 밖, Oracle 12c · 21c, DocumentDB 4.0), Aurora MySQL · Aurora PostgreSQL, MongoDB 서버(DocumentDB 대신 직접 연결), **TLS로 연결한 실제 서버**(시험은 모두 TLS 없이 했습니다).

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
| PostgreSQL | 연결마다 DB 하나 — 다른 DB는 연결을 복사해 바꿉니다(툴바 DB 상자는 스키마를 바꿈). 데드락 기록은 서버에서 가져오지 않습니다 — 서버 로그를 데드락 탭의 TXT 칸에 붙여 넣어 봅니다 |
| Oracle | `EXPLAIN ANALYZE`가 없어 실행계획은 `EXPLAIN PLAN`만. 세션 읽기 전용 스위치가 없어 **읽기 전용은 앱이 쓰기 문장을 보내지 않는 방식** — 함수 · 프로시저 안의 쓰기는 막지 못합니다. DDL은 실행하는 순간 커밋됩니다. Amazon RDS for Oracle처럼 `ALTER SYSTEM` 권한이 없으면 세션 KILL을 `rdsadmin.rdsadmin_util.kill`로 다시 시도합니다(그 실행 권한이 필요). 데드락은 PostgreSQL처럼 서버 로그를 붙여 넣어 봅니다. Oracle Client는 필요 없습니다 |
| DocumentDB | 명령 문서(JSON) · 셸 명령 일부 · mongosh **컬렉션 메서드**(`find` · `aggregate` · `insert/update/delete` · `createIndex` 등 — 일반 JavaScript는 실행하지 않음)를 실행합니다([DocumentDB 실행](./running/documentdb.md)). `update` · `delete`(예: `deleteMany`)는 실행계획의 `executionStats`를 서버가 지원하지 않습니다. 같은 키의 인덱스가 다른 이름으로 이미 있으면 DocumentDB는 `createIndex`의 `name`을 무시하고 성공으로 답합니다(MongoDB는 오류). 결과 JSON 내보내기 · 표 ↔ JSON 전환은 아직 없습니다 |

- 결과 값은 모든 엔진에서 DB가 준 그대로 보여 줍니다([결과 보기](./results/grid.md)).
