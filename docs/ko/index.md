---
layout: landing
title: ArgusQuery — 네 가지 DB를 한 창에서 실행하고 진단하는 쿼리 도구
titleTemplate: false
description: MySQL · PostgreSQL · Oracle · DocumentDB에 연결해 문장을 실행하고, 실행계획 · 세션 · 데드락을 결과 옆에서 바로 보는 DBA용 데스크톱 쿼리 도구. macOS · Windows.
sidebar: false
aside: false
footer: false
hero:
  title: 네 가지 DB를 한 창에서 실행하고 진단합니다
  lede: ArgusQuery는 DBA를 위한 데스크톱 쿼리 도구입니다. MySQL · PostgreSQL · Oracle · DocumentDB에 연결해 문장을 실행하고, 실행계획 · 세션 · 데드락을 결과 옆에서 바로 봅니다. DB가 돌려준 값은 그대로 보여 줍니다.
  actions:
    - text: 최신 버전 내려받기
      link: https://github.com/sizzlei/argusQuery-app/releases/latest
      primary: true
    - text: 시작 조건
      link: "#require"
    - text: 주요 기능
      link: "#features"
  fine: 무료로 쓸 수 있습니다(오픈소스 아님 · <a href="https://github.com/sizzlei/argusQuery-app/blob/main/LICENSE">이용 약관</a>). macOS(Apple 실리콘 · Intel) · Windows(x64). 기능마다 자세한 설명은 <a href="./guide">설명서</a>에 있습니다.
  alt: ArgusQuery 메인 화면. 왼쪽에 연결 트리, 가운데에 SQL 편집기와 툴바, 아래에 결과 표가 있다.
---

<nav class="aq-toc" aria-label="이 페이지">
<a href="#require">시작 조건</a>
<a href="#features">주요 기능</a>
<a href="#start"><span class="n">1</span>시작하기</a>
<a href="#screen"><span class="n">2</span>화면 구성</a>
<a href="#connect"><span class="n">3</span>연결</a>
<a href="#run"><span class="n">4</span>문장 실행과 커밋</a>
<a href="#results"><span class="n">5</span>결과</a>
<a href="#objects"><span class="n">6</span>객체 탐색기</a>
<a href="#diagnose"><span class="n">7</span>진단</a>
<a href="#documentdb"><span class="n">8</span>DocumentDB</a>
<a href="#security"><span class="n">9</span>비밀번호와 툴 잠금</a>
<a href="#trouble"><span class="n">10</span>문제 해결</a>
<a href="#keys"><span class="n">11</span>단축키와 저장 위치</a>
<a href="./guide">설명서 전체</a>
</nav>

## 시작 조건 {#require}

설치 프로그램 없이 zip을 풀어 실행합니다. 쓰기 전에 아래 여섯 가지를 확인하세요.

### 1. 운영체제

macOS는 Apple 실리콘과 Intel이 한 파일(universal)입니다. Windows는 64비트(x64)이고, 화면에 Microsoft WebView2 런타임이 필요합니다(Windows 11에는 들어 있습니다).

### 2. 연결할 DB

MySQL 8.0 · PostgreSQL 16 · Oracle 19c와 Oracle Database Free 23 · Amazon DocumentDB 5.0에서 시험했습니다. 표에 없는 버전은 안 된다는 뜻이 아니라 아직 확인하지 않았다는 뜻입니다 — [호환성](./compatibility.md).

### 3. DB에 닿는 길

이 PC에서 DB의 호스트와 포트에 닿아야 합니다. 로컬 프록시나 터널로 붙는다면 `127.0.0.1`과 그 포트로 연결하고, 주소만으로는 환경을 알 수 없으니 이름과 환경 라벨을 분명히 붙이세요.

### 4. DB 계정

연결마다 DB 계정과 비밀번호가 필요합니다. 앱은 운영 DB 쓰기를 막지 않으니, 운영 연결에는 읽기 권한만 있는 계정을 권합니다 — [운영 DB를 다룰 때](./concepts/production-databases.md).

### 5. 마스터 비밀번호

처음 실행하면 마스터 비밀번호를 정합니다. 저장한 DB 비밀번호를 이것으로 암호화하고, 실행할 때마다 이것으로 잠금을 풉니다. 잊으면 저장한 비밀번호는 되찾을 수 없습니다.

### 6. 따로 설치할 것

없습니다. Oracle도 Oracle Client 없이 연결합니다.

**운영 DB와 함께 쓸 때** — 앱은 운영 연결을 막지 않고 색으로 알려 줍니다. 환경 라벨 · 읽기 전용 옵션 · 권한 있는 계정을 함께 쓰세요.

## 주요 기능 {#features}

<div class="aq-cards">
<a class="card" href="#connect"><span class="tag">연결</span><b>네 엔진, 한 창</b><span>MySQL · PostgreSQL · Oracle · DocumentDB를 탭마다 골라 씁니다. 자동완성은 연결된 DB의 카탈로그에서.</span></a>
<a class="card" href="#connect"><span class="tag">연결</span><b>환경 라벨 · 읽기 전용</b><span>운영 연결은 탭 · 툴바 · 목록이 색으로 보입니다. 조회만 할 연결은 읽기 전용으로 엽니다.</span></a>
<a class="card" href="#run"><span class="tag">실행</span><b>AutoCommit 스위치</b><span>끄면 커밋 전 문장 · 바뀐 행 수를 목록으로 보고 커밋하거나 롤백합니다.</span></a>
<a class="card" href="#run"><span class="tag">실행</span><b>스크립트 실행</b><span>여러 문장을 차례로 실행하고, 오류가 나면 멈추고 어떻게 할지 묻습니다.</span></a>
<a class="card" href="#run"><span class="tag">실행</span><b>쿼리 이력</b><span>연결 · 기간 · 실패만으로 찾아 다시 엽니다. 비밀번호 리터럴은 가려서 저장합니다.</span></a>
<a class="card" href="#results"><span class="tag">결과</span><b>받은 그대로</b><span>쉼표 · 반올림 · 현지화 없이 DB가 준 값과 오류 원문을 보여 줍니다.</span></a>
<a class="card" href="#results"><span class="tag">결과</span><b>복사 · 내보내기</b><span>TSV · Markdown 표 · IN 목록 · INSERT 문으로 복사, CSV · INSERT SQL로 내보내기.</span></a>
<a class="card" href="#objects"><span class="tag">탐색</span><b>객체 탐색기 · 상세</b><span>테이블부터 시퀀스까지 트리로 보고, 컬럼 · 인덱스 · DDL 원문을 탭으로 엽니다.</span></a>
<a class="card" href="#diagnose"><span class="tag">진단</span><b>실행계획</b><span>커서 문장으로 바로. 실제로 실행하는 ANALYZE는 롤백으로 감쌉니다.</span></a>
<a class="card" href="#diagnose"><span class="tag">진단</span><b>세션 · 락 대기 · 데드락</b><span>락 대기 체인을 따라가고 KILL로 끊습니다. 데드락 기록을 읽기 좋게 풉니다.</span></a>
<a class="card" href="#documentdb"><span class="tag">DocumentDB</span><b>mongosh 컬렉션 메서드</b><span>find · aggregate · update 같은 문장과 커서 체인을 그대로 실행합니다.</span></a>
<a class="card" href="#security"><span class="tag">보안</span><b>마스터 비밀번호 · 툴 잠금</b><span>비밀번호는 암호화한 저장소에만. 자리를 비우면 앱 전체가 잠깁니다.</span></a>
</div>

그 밖에 편집기 분할 · 연결 폴더 · 연결 내보내기와 가져오기 · 라이트와 다크 테마가 있습니다. 자동 업데이트는 아직 없어서 새 버전은 내려받아 바꿔 넣습니다.

## <span class="n">1</span> 시작하기 {#start}

### 설치

[Releases](https://github.com/sizzlei/argusQuery-app/releases)에서 운영체제에 맞는 zip을 받습니다. zip에는 이용 약관과 제3자 고지가 함께 들어 있습니다.

| 운영체제 | 파일 | 처음 열 때 |
| --- | --- | --- |
| macOS | `ArgusQuery-macos-universal.zip` | 앱을 **응용 프로그램** 폴더로 옮겨 엽니다. Apple 공증을 받지 않은 앱이라 막히면 **시스템 설정 › 개인정보 보호 및 보안**에서 **그래도 열기**를 누릅니다 |
| Windows | `ArgusQuery-windows-amd64.zip` | **ArgusQuery.exe**를 실행합니다. SmartScreen 창이 뜨면 **추가 정보 → 실행**을 누릅니다 |

Windows 10 · 11에서 앱 실행은 아직 확인하지 않았습니다 — 시험한 환경은 [호환성](./compatibility.md)에 있습니다.

자세히: [설치](./getting-started/install.md)

### 첫 문장 실행

1. 처음 실행하면 **마스터 비밀번호**를 정합니다.
2. 왼쪽 **내 연결**에서 **수동 연결 추가**를 누르고 엔진 · 호스트 · 포트 · 계정 · 비밀번호를 넣은 뒤 **연결 테스트**로 확인하고 **저장하고 연결**을 누릅니다.
3. 새 SQL 탭에 문장을 쓰고 커서를 문장 안에 둔 채 `⌘Enter`(Windows `Ctrl+Enter`)를 누릅니다.
4. 아래 결과 패널에 표와 행 수 · 걸린 시간이 나옵니다.

자세히: [첫 문장 실행하기](./getting-started/first-query.md)

## <span class="n">2</span> 화면 구성 {#screen}

| 영역 | 하는 일 |
| --- | --- |
| 내 연결(왼쪽) | 연결 · 폴더 목록. 연결을 펼치면 DB와 객체 트리가 나옵니다 |
| 탭 줄 · 툴바 | 편집기 탭과 그 탭의 실행 · 실행계획 · 연결 · DB · AutoCommit |
| 편집기 | SQL · mongosh 문장. 정렬 · 문법 검사 · 자동완성 · 분할 |
| 결과 패널(아래) | 문장마다 결과 탭과 메시지 |
| 진단 드로어(오른쪽) | 실행계획 · 세션 · 데드락을 기능별 탭으로 |
| 상태바 | 지금 연결 · 잠금 단추 |

환경 라벨을 붙인 연결은 탭 윗선 · 툴바 · 목록 배지가 그 라벨 색으로 보입니다.

## <span class="n">3</span> 연결 {#connect}

<Shot k="labels" alt="설정의 환경 라벨 목록과, 라벨 색으로 윗선이 칠해진 편집기 탭." />

연결 정의는 이 PC에만 저장하고 서버와 동기화하지 않습니다. 비밀번호는 연결 정의 파일에 들어가지 않습니다.

- **수동 연결**: 엔진 · 이름 · 호스트 · 포트 · 계정 · 기본 DB(Oracle은 서비스명 또는 SID) · 환경 라벨 · TLS. 저장 전에 **연결 테스트**로 서버 버전과 걸린 시간을 봅니다.
- **환경 라벨**: 색과 이름으로 어느 DB에 붙어 있는지 보여 줍니다. 실행을 막지는 않습니다. 운영으로 취급하는 라벨은 비밀번호 저장이 기본으로 꺼집니다.
- **읽기 전용으로 열기**: MySQL · PostgreSQL은 DB 세션을 읽기 전용으로 열고, Oracle · DocumentDB는 앱이 쓰기 문장을 보내지 않습니다(Oracle 함수 · 프로시저 안의 쓰기는 막지 못합니다).
- **폴더 · 내보내기 · 가져오기**: 연결을 폴더로 묶고, 비밀번호를 뺀 JSON 파일로 옮깁니다.

자세히: [수동 연결 등록](./connections/manual-connection.md) · [환경 라벨](./connections/environment-labels.md) · [연결 내보내기 · 가져오기](./connections/import-export.md)

## <span class="n">4</span> 문장 실행과 커밋 {#run}

<Shot k="transactions" alt="AutoCommit을 끈 탭의 툴바. 미커밋 단추와 그 목록, 커밋 · 롤백 단추가 보인다." />

| 하고 싶은 것 | 방법 |
| --- | --- |
| 커서가 있는 문장 하나(또는 선택한 부분) | `⌘Enter` · `Ctrl+Enter` |
| 탭 전체를 차례로 | **스크립트 전체** `⇧⌘Enter` · `Ctrl+Shift+Enter` |
| 실행 중인 문장 멈추기 | 툴바 **취소** `⌘.` · `Ctrl+.` — MySQL `KILL QUERY` · PostgreSQL 취소 요청 · Oracle break |

- **여러 문장**은 위에서부터 하나씩 실행하고, 오류가 나면 멈춘 뒤 **남은 N개 계속** · **오류 문장으로 가기** · **끝내기** 가운데 고릅니다(설정에서 바꿈).
- **AutoCommit** 스위치를 끄면 수동 커밋입니다. 쓰기를 실행하면 툴바에 **미커밋 N**이 생기고, 문장 · 바뀐 행 수 · 경과 시간을 목록으로 본 뒤 **커밋**이나 **롤백**을 누릅니다.
- **쿼리 이력**(`⇧⌘H` · `Ctrl+Shift+H`)에서 지난 문장을 찾아 새 탭에 엽니다. 결과 데이터는 남기지 않습니다.

자세히: [문장 실행](./running/statements.md) · [커밋 · 트랜잭션](./running/transactions.md) · [쿼리 이력](./running/query-history.md)

## <span class="n">5</span> 결과 {#results}

<Shot k="results" alt="결과 표. NULL과 값이 DB가 준 그대로 보이고, 아래에 다음 행 가져오기와 모두 가져오기가 있다." />

DB가 돌려준 값을 바꾸지 않습니다. 천 단위 쉼표 · 반올림 · 날짜 현지화가 없고, NULL은 빈 문자열과 구분해 보여 줍니다.

- **큰 결과**: 처음 1,000행만 읽고(설정에서 바꿈), 결과 아래 **다음 N행 가져오기** · **모두 가져오기**로 이어 받습니다.
- **셀 상세**: 긴 텍스트 · JSON · 바이너리(hex)를 크게 봅니다.
- **복사**: TSV(열 이름 포함 가능) · Markdown 표 · `IN (…)` 목록 · INSERT 문 · JSON 배열.
- **내보내기**: CSV 또는 엔진 문법에 맞춘 INSERT SQL. 아직 불러오지 않은 행까지 서버에서 끝까지 읽어 씁니다.

자세히: [결과 보기](./results/grid.md) · [셀 고르기 · 복사 · 셀 상세](./results/cell-detail-and-copy.md) · [결과 내보내기](./results/export.md)

## <span class="n">6</span> 객체 탐색기 {#objects}

<!-- 페이지 메모: DSN-028(미리 보기 탭 표시) 확정 · 개발 완료 뒤 아래 "한 번 누르면 미리 보기 탭, 두 번 누르면 고정" 문장을 그 표시에 맞춤(PG-R07 (다)) -->

<Shot k="objects" alt="객체 트리에서 고른 테이블의 컬럼 · 인덱스 상세 탭." />

**내 연결**에서 연결을 펼치면 DB(스키마) 아래에 테이블 · 뷰 · 인덱스 · 프로시저 · 함수 · 트리거 · 시퀀스가 나옵니다.

- 객체를 한 번 누르면 미리 보기 탭, 두 번 누르면 고정 탭으로 상세가 열립니다 — 컬럼 · 인덱스 · 제약 · 행 수 · 크기.
- **DDL 보기**는 DB가 돌려준 DDL 원문을 보여 주고, 새 SQL 탭으로 열거나 복사합니다.
- 테이블을 우클릭하면 상위 100행 조회 · 행 수 세기 같은 빠른 쿼리를 새 탭에 만듭니다.
- DocumentDB는 컬렉션의 인덱스 · 통계와, 샘플 문서로 추정한 필드 구조를 봅니다.

## <span class="n">7</span> 진단 {#diagnose}

<Shot k="plan" alt="오른쪽 진단 드로어에 실행계획이 트리로 펼쳐진 화면." />

실행계획 · 세션 · 데드락은 결과 패널이 아니라 오른쪽 **진단 드로어**에 기능별 탭으로 엽니다. 실행계획은 툴바 단추나 `⌥⌘E` · `Ctrl+Alt+E`.

| 엔진 | 실행계획 | 데드락 |
| --- | --- | --- |
| MySQL | `EXPLAIN` · `EXPLAIN ANALYZE` | `SHOW ENGINE INNODB STATUS`의 마지막 기록을 가져옴 |
| PostgreSQL | `EXPLAIN`(`ANALYZE` · `BUFFERS`) | 서버 로그를 붙여 넣어 봄 |
| Oracle | `EXPLAIN PLAN` | 서버 로그를 붙여 넣어 봄 |
| DocumentDB | `explain()` — `queryPlanner` · `executionStats` | — |

<Shot k="deadlock" alt="진단 드로어의 데드락 탭. 두 트랜잭션과 잡은 락 · 기다린 락이 보인다." />

- 실제로 실행하는 `ANALYZE`는 롤백으로 감싸 데이터를 남기지 않습니다.
- **세션** 탭에서 세션과 락 대기 체인을 보고, 세션이나 문장을 `KILL` · `KILL QUERY`로 끊습니다. Amazon RDS for Oracle처럼 권한이 없으면 `rdsadmin` 패키지로 다시 시도합니다.

## <span class="n">8</span> DocumentDB {#documentdb}

<Shot k="documentdb" alt="DocumentDB 탭에서 find 결과를 표로 본 화면." />

DocumentDB 탭은 mongosh 문법의 일부를 실행합니다. 탭 전체를 위에서부터 차례로 실행하고 마지막 결과를 보여 줍니다.

```js
use catalog
db.products.find({ category: "fruit" }, { name: 1, price: 1 }).sort({ price: -1 }).limit(20)
```

- **컬렉션 메서드**: `find` · `findOne` · `aggregate` · `countDocuments` · `distinct` · `insertOne/Many` · `updateOne/Many` · `deleteOne/Many` · `createIndex` · `dropIndex` · `explain`, 그리고 `sort` · `limit` 같은 커서 체인.
- **셸 명령**: 명령 문서(JSON) · `use` · `show dbs` · `show collections` · `db.runCommand`.
- 일반 JavaScript(변수 · 반복 · 함수)는 실행하지 않습니다.

자세히: [DocumentDB 실행](./running/documentdb.md)

## <span class="n">9</span> 비밀번호와 툴 잠금 {#security}

<Shot k="unlock" alt="앱을 시작할 때의 잠금 해제 화면. 마스터 비밀번호 칸이 있다." />

- **비밀번호 저장**을 켠 연결만 마스터 비밀번호로 암호화해 이 PC에 둡니다. 끄면 접속할 때마다 묻고, 끊거나 앱을 끄면 지웁니다.
- 입력이 없으면 **15분**(5~240분으로 바꿈) 뒤 앱 전체가 잠깁니다. OS 화면이 잠기거나 절전해도 잠기고, `⌃⌘L` · `Ctrl+Alt+L`로 바로 잠글 수 있습니다.
- 잠겨 있어도 실행 중인 쿼리 · 열린 연결 · 커밋하지 않은 트랜잭션은 그대로 이어집니다.
- 마스터 비밀번호를 잊으면 잠금 화면에서 저장소를 초기화합니다. 연결 정의는 남고 저장한 비밀번호만 지워집니다.

자세히: [마스터 비밀번호와 툴 잠금](./connections/passwords.md)

## <span class="n">10</span> 문제 해결 {#trouble}

| 보이는 것 | 할 일 |
| --- | --- |
| 호스트에 포트를 붙이지 말라는 안내 | 호스트 칸에서 `:3306` 같은 포트를 지우고 **포트** 칸에 넣습니다 |
| TLS를 쓰지 않을 수 있다는 연결 실패 | 서버가 평문이면 **TLS · 고급**에서 **사용 안 함**으로 바꿔 다시 테스트합니다 |
| Oracle `ORA-12514` | 리스너에 그 서비스명이 없습니다. SID로 붙어야 하면 **SID로 접속**을 켭니다 |
| 오래 기다리다 실패 | 호스트 · 포트 · VPN · 보안 그룹을 확인합니다(연결 시간 제한 기본 10초) |
| 이 연결에서 실행 중인 문장이 있다는 안내 | 한 연결은 한 번에 한 문장 — 끝나거나 **취소**한 뒤 다시 실행합니다 |

<!-- 페이지 메모: DEV-067(탭마다 세션) QA 완료 뒤 위 줄을 "이 탭에서 실행 중… | 한 탭은 한 번에 한 문장 — 같은 연결의 다른 탭은 실행할 수 있음"으로, 4절에 "AutoCommit · 미커밋은 탭마다" 한 마디(PG-R07 (나)) -->
| 마스터 비밀번호를 여러 번 틀림 | 5번 틀리면 잠시 기다려야 합니다. 잊었다면 저장소를 초기화합니다 |

자세히: [문제 해결](./troubleshooting.md) · [호환성](./compatibility.md)

## <span class="n">11</span> 단축키와 저장 위치 {#keys}

| 동작 | macOS | Windows |
| --- | --- | --- |
| 문장 실행 | `⌘Enter` | `Ctrl+Enter` |
| 스크립트 전체 | `⇧⌘Enter` | `Ctrl+Shift+Enter` |
| 취소 | `⌘.` | `Ctrl+.` |
| 실행계획 | `⌥⌘E` | `Ctrl+Alt+E` |
| 탭의 연결 바꾸기 | `⇧⌘L` | `Ctrl+Shift+L` |
| 쿼리 이력 | `⇧⌘H` | `Ctrl+Shift+H` |
| 문서 정렬 | `⌥⇧F` | `Shift+Alt+F` |
| 저장 | `⌘S` | `Ctrl+S` |
| 지금 잠그기 | `⌃⌘L` | `Ctrl+Alt+L` |

연결 정의 · 설정 · 쿼리 이력 · 저장한 비밀번호는 앱 밖에 있어서 앱을 바꿔 넣어도 그대로 남습니다.

| 운영체제 | 위치 |
| --- | --- |
| macOS | `~/Library/Application Support/ArgusQuery` |
| Windows | `%AppData%\ArgusQuery` |
