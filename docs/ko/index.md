---
layout: landing
title: ArgusQuery · 네 가지 DB를 한 창에서
titleTemplate: false
description: MySQL, PostgreSQL, Oracle, DocumentDB에 연결해 문장을 실행하고, 실행계획과 세션, 데드락을 결과 옆에서 확인하는 DBA용 데스크톱 쿼리 도구. macOS와 Windows.
sidebar: false
aside: false
footer: false
# 소개 페이지(DESIGN 5.16 · DSN-R45 2판, S46 · S47). 화면은 Landing.vue가 이 값으로 그린다.
# 줄표(—) 쓰지 않음 · 한 줄에 가운뎃점 하나까지 · 본문 단추 이름은 가는 곳대로(`macOS용 · Windows용 내려받기`, 모르면 `내려받기`) · `설명서 보기`, 상단 · 바닥은 `릴리스`(PG-R16 ③).
landing:
  eyebrow: DBA를 위한 데스크톱 쿼리 도구
  title:
    - 네 가지 DB를,
    - 한 창에서.
  lede: MySQL, PostgreSQL, Oracle, DocumentDB에 연결해 문장을 실행하고, 실행계획과 세션, 데드락을 결과 옆에서 확인합니다.
  download: 내려받기
  downloadMac: macOS용 내려받기
  downloadWin: Windows용 내려받기
  docs: 설명서 보기
  heroAlt: "ArgusQuery 메인 화면: 연결 트리, SQL 편집기, 결과 그리드"
  engines:
    - { key: mysql, name: MySQL, ver: "8.0" }
    - { key: postgres, name: PostgreSQL, ver: "16" }
    - { key: oracle, name: Oracle, ver: "19c, 23 Free" }
    - { key: docdb, name: DocumentDB, ver: "5.0" }
  sections:
    - layout: split
      title: 쓰고, 실행하고, 그대로 봅니다
      lede: 결과는 DB가 돌려준 값 그대로입니다. 숫자에 쉼표를 넣거나 날짜를 바꾸지 않습니다.
      items:
        - 다음 1,000행 가져오기와 모두 가져오기
        - CSV와 INSERT 문으로 내보내기
        - 큰 SQL 파일은 편집기에 열지 않고 흘려 읽으며 실행
      shot: results
      alt: 결과 그리드. 열 이름 옆에 타입이 있고, 아래에 다음 1,000행 가져오기와 모두 가져오기 단추가 있다.
    - layout: pair
      title: 느린 쿼리와 락을, 같은 창에서
      lede: 실행계획은 EXPLAIN 원문과 비용 분석을 나란히, 데드락은 트랜잭션과 락 단위로 풀어 봅니다. 세션 목록에서 바로 Query Cancel, Session Kill.
      shots:
        - { k: plan, caption: 실행계획 }
        - { k: deadlock, caption: 데드락 }
    - layout: flip
      title: 테이블부터 패키지까지
      lede: 객체 트리에서 한 번 누르면 미리 보기, 두 번 누르면 탭을 유지합니다.
      items:
        - 컬럼, 인덱스, 제약, DDL을 한 탭에서
        - 뷰, 함수, 프로시저, 트리거 정의
        - Oracle 패키지 명세와 본문, 구성원
      shot: objects
      alt: 객체 트리에서 orders 테이블을 연 상세 탭. 컬럼, 인덱스, 제약, DDL 탭이 있다.
    - layout: stack
      title: DocumentDB도 같은 편집기에서
      lede: mongosh 셸 명령과 명령 문서(JSON)를 그대로 실행하고, 결과는 표와 셀 상세로 봅니다.
      shot: documentdb
      alt: DocumentDB 탭에서 db.orders.find를 실행한 결과 표.
    - layout: bento
      title: 운영 DB 앞에서, 한 번 더
      cards:
        - { k: labels, title: 환경 라벨, text: "연결, 탭, 툴바에 같은 색이 붙습니다.", alt: "설정의 환경 라벨 목록. local, dev, stg, prod 라벨이 있고 prod는 운영으로 취급한다." }
        - { k: transactions, title: 미커밋 목록, text: "AutoCommit을 끄면 커밋 전 문장을 모아 보여 줍니다.", alt: "툴바의 미커밋 단추와 커밋 전 문장 세 개를 보여 주는 목록." }
        - { k: unlock, title: 툴 잠금, text: "마스터 비밀번호로 저장한 비밀번호를 잠급니다.", alt: "ArgusQuery 열기 화면. 마스터 비밀번호 입력란과 열기 단추가 있다." }
  before:
    title: 시작하기 전에
    cols:
      - { t: 설치 없이, d: "zip을 풀어 바로 실행합니다. 연결 정의와 설정은 이 PC에만 남습니다." }
      - { t: 운영체제, d: "macOS(Apple 실리콘, Intel), Windows(x64, WebView2)" }
      - { t: 확인한 버전, d: "MySQL 8.0, PostgreSQL 16, Oracle 19c와 23 Free, DocumentDB 5.0" }
    note: 설치, 연결, 문장 실행과 커밋, 진단, 문제 해결은 설명서에 있습니다.
  end:
    title: 지금 내려받아 연결해 보세요.
    lede: 설치 없이 zip 하나로 시작합니다.
  links: { label: 바닥 링크, docs: 설명서, releases: 릴리스, terms: 이용 약관, notices: 제3자 고지, issues: 문의와 버그 제보 }
  fine: "이 페이지의 화면은 가짜 데이터로 찍었습니다. © 2026 sizzlei. 무료로 쓸 수 있지만 오픈소스는 아닙니다."
---
