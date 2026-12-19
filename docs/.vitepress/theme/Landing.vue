<script setup lang="ts">
// Landing page (frontmatter `layout: landing` in ko/index.md and en/index.md).
// Layout follows the ArgusCode site: hero → features (screenshot + short
// text) → supported engines and OS → install → footer. Colors, fonts and the
// mark follow DESIGN 1 · 2 · 3. Only features marked "done" in QA's
// SCREEN-COVERAGE are described.
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';
import { shots } from './screens';

const { lang } = useData();
const repo = 'https://github.com/sizzlei/argusQuery-app';
const releases = `${repo}/releases/latest`;
const isKo = computed(() => lang.value.toLowerCase().startsWith('ko'));
const doc = (page: string) => withBase(`/${isKo.value ? 'ko' : 'en'}/${page}`);
const asset = (p: string) => withBase(`/screens/${p}`);
const has = (key: string) => !!(shots[key]?.dark || shots[key]?.light);

type Feature = {
  id: string;
  title: string;
  hint: string;
  say: string;
  body?: string[];
  list?: [string, string][];
  dl?: [string, string][];
  code?: string;
  link?: [string, string];
  shot?: string;
  alt?: string;
};

const ko = {
  pending: '화면 캡처 준비 중',
  hero: {
    title: '네 가지 DB를 한 창에서 실행하고 진단하는 쿼리 도구',
    lede: 'ArgusQuery는 DBA를 위한 데스크톱 쿼리 도구입니다. MySQL · PostgreSQL · Oracle · DocumentDB에 연결해 문장을 실행하고, 실행계획 · 세션 · 데드락을 결과 옆에서 바로 봅니다.',
    download: '내려받기',
    docs: '설명서 보기',
    fine: `무료로 쓸 수 있습니다(오픈소스 아님 · <a href="${repo}/blob/main/LICENSE">이용 약관</a>). macOS(Apple 실리콘 · Intel) · Windows(x64).`,
    alt: 'ArgusQuery 메인 화면. 왼쪽에 연결 트리, 가운데에 SQL 편집기와 결과 표가 있다.',
  },
  features: [
    {
      id: 'engines',
      title: '네 엔진, 한 창',
      hint: 'MySQL · PostgreSQL · Oracle · DocumentDB',
      say: '엔진마다 다른 도구를 열지 않아도 됩니다.',
      body: [
        '탭마다 연결을 지정하면 편집기의 방언 · 자동완성 · 실행 방식이 그 엔진에 맞춰집니다. 자동완성과 호버는 연결된 DB의 카탈로그에서 가져옵니다.',
        'Oracle은 Oracle Client를 따로 설치하지 않아도 됩니다. 연결 정의는 이 PC에만 저장하고 서버와 동기화하지 않습니다.',
      ],
      link: ['첫 문장 실행하기', 'getting-started/first-query'],
    },
    {
      id: 'diagnose',
      title: '진단 드로어',
      hint: '실행계획 <kbd>⌥⌘E</kbd> <kbd>Ctrl+Alt+E</kbd>',
      say: '실행계획 · 세션 · 데드락을 결과 옆 오른쪽 드로어에서 봅니다.',
      body: [
        '커서가 놓인 문장으로 실행계획을 바로 실행합니다. 실제로 실행하는 <code>ANALYZE</code>는 롤백으로 감싸 데이터를 남기지 않습니다. 세션 목록에서는 락 대기 체인을 따라가고, 필요하면 <code>KILL</code> · <code>KILL QUERY</code>로 끊습니다.',
      ],
      dl: [
        ['MySQL', '<code>EXPLAIN</code> · <code>EXPLAIN ANALYZE</code>, 데드락은 <code>SHOW ENGINE INNODB STATUS</code>의 마지막 기록'],
        ['PostgreSQL', '<code>EXPLAIN</code>(<code>ANALYZE</code> · <code>BUFFERS</code>), 데드락은 서버 로그를 붙여 넣어 봄'],
        ['Oracle', '<code>EXPLAIN PLAN</code>, 세션 KILL은 권한이 없으면 <code>rdsadmin</code> 패키지로 다시 시도'],
        ['DocumentDB', '<code>explain()</code> — <code>queryPlanner</code> · <code>executionStats</code>'],
      ],
      shot: 'diagnose',
      alt: '오른쪽 진단 드로어에 실행계획이 트리로 펼쳐진 화면.',
    },
    {
      id: 'objects',
      title: '객체 탐색기 · 상세',
      hint: '테이블 · 뷰 · 프로시저 · 함수 · 트리거 · 시퀀스',
      say: '트리에서 객체를 고르면 상세가 탭으로 열립니다.',
      body: [
        '컬럼 · 인덱스 · 제약 · 행 수 · 크기와 DB가 돌려준 DDL 원문을 봅니다. 우클릭하면 상위 100행 조회 · 행 수 세기 같은 빠른 쿼리를 새 탭에 만들어 줍니다.',
        'DocumentDB는 컬렉션의 인덱스 · 통계와, 샘플 문서로 추정한 필드 구조를 보여 줍니다.',
      ],
      shot: 'objects',
      alt: '객체 트리에서 고른 테이블의 컬럼 · 인덱스 상세 탭.',
    },
    {
      id: 'results',
      title: '결과는 받은 그대로',
      hint: '쉼표 · 반올림 · 현지화 없음',
      say: 'DB가 돌려준 값과 오류 메시지를 바꾸지 않고 보여 줍니다.',
      list: [
        ['큰 결과.', '처음 1,000행만 읽고(설정에서 바꿈) 결과 아래 <b>모두 가져오기</b>로 이어 받습니다. 가상 스크롤 · 열 너비 조절 · 열 고정.'],
        ['셀 상세와 복사.', '긴 텍스트 · JSON · 바이너리(hex)는 셀 상세로 보고, TSV · Markdown 표 · <code>IN (…)</code> 목록 · INSERT 문으로 복사합니다.'],
        ['내보내기.', 'CSV와 INSERT SQL 파일로 저장합니다.'],
        ['쿼리 이력.', '연결 · 시간 · 걸린 시간 · 행 수로 찾아 다시 엽니다. 비밀번호 리터럴은 가려서 저장합니다.'],
      ],
      link: ['결과 보기', 'results/grid'],
      shot: 'results',
      alt: '결과 표. NULL과 값이 DB가 준 그대로 보이고 아래에 모두 가져오기 단추가 있다.',
    },
    {
      id: 'transactions',
      title: '커밋은 직접, 운영은 눈에 띄게',
      hint: 'AutoCommit 스위치 · 환경 라벨',
      say: '자동 커밋을 끄면 커밋 전 문장을 목록으로 보고 커밋하거나 롤백합니다.',
      body: [
        '툴바의 <b>AutoCommit</b> 스위치로 연결마다 커밋 방식을 바꿉니다. 커밋하지 않은 문장이 있으면 툴바에 <b>미커밋 N</b>이 생기고, 문장 · 바뀐 행 수 · 경과 시간을 목록으로 봅니다.',
        '앱은 운영 DB 쓰기를 막지 않습니다. 대신 연결에 환경 라벨(예: <code>prod</code>)을 붙이면 탭 · 툴바 · 목록이 그 색으로 보입니다. 원하는 연결은 읽기 전용으로 열 수 있습니다.',
      ],
      link: ['운영 DB를 다룰 때', 'concepts/production-databases'],
      shot: 'transactions',
      alt: '수동 커밋 중 툴바의 미커밋 목록과 커밋 · 롤백 단추.',
    },
    {
      id: 'security',
      title: '비밀번호는 이 PC에, 잠가서',
      hint: '마스터 비밀번호 · 툴 잠금',
      say: '저장한 DB 비밀번호는 마스터 비밀번호로 암호화한 저장소에만 둡니다.',
      body: [
        '연결 정의 파일과 내보낸 연결 파일에는 비밀번호가 들어가지 않습니다. 입력이 없으면 기본 15분 뒤 앱 전체가 잠기고, 잠긴 동안에도 실행 중인 쿼리와 열린 연결은 그대로 유지됩니다.',
      ],
      link: ['마스터 비밀번호와 툴 잠금', 'connections/passwords'],
      shot: 'security',
      alt: '잠금 화면. 마스터 비밀번호를 넣는 칸이 있다.',
    },
    {
      id: 'documentdb',
      title: 'DocumentDB',
      hint: 'mongosh 컬렉션 메서드',
      say: 'mongosh로 쓰던 문장을 그대로 실행합니다.',
      body: [
        '<code>find</code> · <code>aggregate</code> · <code>countDocuments</code> · <code>distinct</code> · <code>insert</code> · <code>update</code> · <code>delete</code> · <code>createIndex</code> · <code>explain</code> 같은 컬렉션 메서드와 <code>sort</code> · <code>limit</code> 커서 체인, 명령 문서(JSON)와 <code>use</code> · <code>show collections</code>를 실행합니다. 일반 JavaScript(변수 · 반복 · 함수)는 실행하지 않습니다.',
      ],
      code: 'use catalog\ndb.products.find({ category: "fruit" }, { name: 1, price: 1 })\n  .sort({ price: -1 })\n  .limit(20)',
      link: ['DocumentDB 실행', 'running/documentdb'],
      shot: 'documentdb',
      alt: 'DocumentDB 탭에서 find 결과를 표로 본 화면.',
    },
  ] as Feature[],
  support: {
    title: '지원 엔진 · 운영체제',
    hint: '실제로 시험한 버전',
    head: ['엔진', '확인한 버전'],
    engines: [
      ['MySQL', '8.0'],
      ['PostgreSQL', '16'],
      ['Oracle', '19c(Amazon RDS for Oracle · 직접 설치), Oracle Database Free 23'],
      ['DocumentDB', 'Amazon DocumentDB 5.0'],
    ],
    oshead: ['운영체제', '빌드'],
    os: [
      ['macOS', 'universal 한 파일(Apple 실리콘 · Intel)'],
      ['Windows', '64비트(x64), 화면에 WebView2 런타임 필요'],
    ],
    note: '표에 없는 버전은 안 된다는 뜻이 아니라 아직 확인하지 않았다는 뜻입니다.',
    link: ['호환성', 'compatibility'],
  },
  install: {
    title: '설치',
    hint: 'zip을 풀어서 실행',
    files: [
      ['macOS', 'Apple 실리콘 · Intel', 'ArgusQuery-macos-universal.zip'],
      ['Windows', '64비트(x64)', 'ArgusQuery-windows-amd64.zip'],
    ],
    notes: [
      '<b>macOS.</b> Apple 공증을 받지 않은 앱이라 처음 열 때 막힙니다. <b>시스템 설정 › 개인정보 보호 및 보안</b>에서 <b>그래도 열기</b>를 누릅니다.',
      '<b>Windows.</b> 설치 프로그램 없이 <b>ArgusQuery.exe</b>를 실행합니다. SmartScreen 창이 뜨면 <b>추가 정보 → 실행</b>을 누릅니다.',
      'zip에는 이용 약관과 제3자 고지가 함께 들어 있습니다. 자동 업데이트는 아직 없어서, 새 버전은 내려받아 바꿔 넣습니다.',
    ],
    link: ['설치 안내', 'getting-started/install'],
  },
  footer: {
    docs: '설명서',
    download: '내려받기',
    terms: '이용 약관',
    notices: '제3자 고지',
    issues: '문의와 버그 제보',
    line: '© 2026 sizzlei. 무료로 쓸 수 있지만 오픈소스가 아닙니다. Go · Wails · CodeMirror 6로 만들었습니다.',
  },
};

const en: typeof ko = {
  pending: 'Screenshot coming soon',
  hero: {
    title: 'One query tool to run and diagnose four databases',
    lede: 'ArgusQuery is a desktop query tool for DBAs. Connect to MySQL, PostgreSQL, Oracle and DocumentDB, run statements, and read plans, sessions and deadlocks right beside the results.',
    download: 'Download',
    docs: 'Read the docs',
    fine: `Free to use (not open source · <a href="${repo}/blob/main/LICENSE">terms of use</a>). macOS (Apple silicon and Intel) and Windows (x64).`,
    alt: 'The ArgusQuery main window: the connection tree on the left, a SQL editor and a result grid in the middle.',
  },
  features: [
    {
      id: 'engines',
      title: 'Four engines, one window',
      hint: 'MySQL · PostgreSQL · Oracle · DocumentDB',
      say: 'No separate tool for each engine.',
      body: [
        'Give each tab a connection and the editor’s dialect, completion and way of running follow that engine. Completion and hovers come from the connected database’s catalog.',
        'Oracle needs no Oracle Client install. Connection definitions are saved on this computer only and never synced to a server.',
      ],
      link: ['Run your first statement', 'getting-started/first-query'],
    },
    {
      id: 'diagnose',
      title: 'Diagnostics drawer',
      hint: 'Explain <kbd>⌥⌘E</kbd> <kbd>Ctrl+Alt+E</kbd>',
      say: 'Plans, sessions and deadlocks open in a drawer to the right of the results.',
      body: [
        'Explain runs straight from the statement under the cursor. <code>ANALYZE</code>, which really executes, is wrapped in a rollback so no data is left changed. In the session list, follow lock-wait chains and end a session or a query with <code>KILL</code> · <code>KILL QUERY</code>.',
      ],
      dl: [
        ['MySQL', '<code>EXPLAIN</code> · <code>EXPLAIN ANALYZE</code>; deadlocks from the latest entry in <code>SHOW ENGINE INNODB STATUS</code>'],
        ['PostgreSQL', '<code>EXPLAIN</code> (<code>ANALYZE</code> · <code>BUFFERS</code>); deadlocks by pasting the server log'],
        ['Oracle', '<code>EXPLAIN PLAN</code>; session KILL retries through the <code>rdsadmin</code> package when the privilege is missing'],
        ['DocumentDB', '<code>explain()</code> — <code>queryPlanner</code> · <code>executionStats</code>'],
      ],
      shot: 'diagnose',
      alt: 'The diagnostics drawer on the right with a plan shown as a tree.',
    },
    {
      id: 'objects',
      title: 'Object explorer and details',
      hint: 'Tables · views · procedures · functions · triggers · sequences',
      say: 'Pick an object in the tree and its details open in a tab.',
      body: [
        'See columns, indexes, constraints, row count and size, and the DDL exactly as the database returns it. Right-click for quick queries such as the first 100 rows or a row count in a new tab.',
        'For DocumentDB, see a collection’s indexes and statistics, and the field structure estimated from sample documents.',
      ],
      shot: 'objects',
      alt: 'A table picked in the object tree, with its columns and indexes in a detail tab.',
    },
    {
      id: 'results',
      title: 'Results as returned',
      hint: 'No separators, rounding or localization',
      say: 'Values and error messages are shown exactly as the database returns them.',
      list: [
        ['Large results.', 'Reads the first 1,000 rows (change it in Settings), then <b>Fetch all</b> below the result continues. Virtual scrolling, resizable and pinned columns.'],
        ['Cell detail and copy.', 'Read long text, JSON and binary (hex) in the cell detail; copy as TSV, a Markdown table, an <code>IN (…)</code> list or INSERT statements.'],
        ['Export.', 'Save as CSV or INSERT SQL files.'],
        ['Query history.', 'Find statements by connection, time, duration and row count and open them again. Password literals are masked when saved.'],
      ],
      link: ['Read results', 'results/grid'],
      shot: 'results',
      alt: 'A result grid showing NULL and values as returned, with a Fetch all button below.',
    },
    {
      id: 'transactions',
      title: 'Commit yourself, see production at a glance',
      hint: 'AutoCommit switch · environment labels',
      say: 'Turn auto-commit off to see uncommitted statements in a list, then commit or roll back.',
      body: [
        'The toolbar <b>AutoCommit</b> switch sets how each connection commits. Uncommitted work shows as <b>Uncommitted N</b> in the toolbar, with the statements, changed rows and elapsed time in a list.',
        'The app does not block writes to production. Instead, give a connection an environment label (for example <code>prod</code>) and its tabs, toolbar and list show that color. Any connection can be opened read-only.',
      ],
      link: ['Working with production databases', 'concepts/production-databases'],
      shot: 'transactions',
      alt: 'The uncommitted list in the toolbar with Commit and Roll back buttons during manual commit.',
    },
    {
      id: 'security',
      title: 'Passwords stay on this computer, locked',
      hint: 'Master password · app lock',
      say: 'Saved database passwords live only in a store encrypted with your master password.',
      body: [
        'Connection definition files and exported connection files contain no passwords. After 15 minutes without input (by default) the whole app locks, while running queries and open connections stay as they are.',
      ],
      link: ['Master password and app lock', 'connections/passwords'],
      shot: 'security',
      alt: 'The lock screen with a field for the master password.',
    },
    {
      id: 'documentdb',
      title: 'DocumentDB',
      hint: 'mongosh collection methods',
      say: 'Run the statements you already write in mongosh.',
      body: [
        'Runs collection methods such as <code>find</code> · <code>aggregate</code> · <code>countDocuments</code> · <code>distinct</code> · <code>insert</code> · <code>update</code> · <code>delete</code> · <code>createIndex</code> · <code>explain</code>, <code>sort</code> · <code>limit</code> cursor chains, command documents (JSON), and <code>use</code> · <code>show collections</code>. General JavaScript (variables, loops, functions) is not run.',
      ],
      code: 'use catalog\ndb.products.find({ category: "fruit" }, { name: 1, price: 1 })\n  .sort({ price: -1 })\n  .limit(20)',
      link: ['Running DocumentDB', 'running/documentdb'],
      shot: 'documentdb',
      alt: 'A DocumentDB tab with find results in a grid.',
    },
  ],
  support: {
    title: 'Supported engines and systems',
    hint: 'Versions actually tested',
    head: ['Engine', 'Tested versions'],
    engines: [
      ['MySQL', '8.0'],
      ['PostgreSQL', '16'],
      ['Oracle', '19c (Amazon RDS for Oracle and self-installed), Oracle Database Free 23'],
      ['DocumentDB', 'Amazon DocumentDB 5.0'],
    ],
    oshead: ['System', 'Build'],
    os: [
      ['macOS', 'One universal file (Apple silicon and Intel)'],
      ['Windows', '64-bit (x64); the WebView2 runtime is needed for the window'],
    ],
    note: 'A version not in the table is not known to fail — it simply has not been checked yet.',
    link: ['Compatibility', 'compatibility'],
  },
  install: {
    title: 'Install',
    hint: 'Unzip and run',
    files: [
      ['macOS', 'Apple silicon and Intel', 'ArgusQuery-macos-universal.zip'],
      ['Windows', '64-bit (x64)', 'ArgusQuery-windows-amd64.zip'],
    ],
    notes: [
      '<b>macOS.</b> The app is not notarized by Apple, so the first launch is blocked. Choose <b>Open Anyway</b> in <b>System Settings › Privacy &amp; Security</b>.',
      '<b>Windows.</b> There is no installer: run <b>ArgusQuery.exe</b>. If SmartScreen appears, choose <b>More info → Run anyway</b>.',
      'Each zip includes the terms of use and the third-party notices. There is no automatic update yet: download a new version and replace the app.',
    ],
    link: ['Install guide', 'getting-started/install'],
  },
  footer: {
    docs: 'Docs',
    download: 'Download',
    terms: 'Terms of use',
    notices: 'Third-party notices',
    issues: 'Questions and bug reports',
    line: '© 2026 sizzlei. Free to use, but not open source. Built with Go, Wails and CodeMirror 6.',
  },
};

const t = computed(() => (isKo.value ? ko : en));
</script>

<template>
  <div class="aq-landing">
    <section class="hero">
      <div class="wrap">
        <div class="row">
          <div class="key"><img :src="withBase('/appicon.svg')" alt="" width="120" height="120" /></div>
          <div class="val">
            <h1>{{ t.hero.title }}</h1>
            <p class="lede">{{ t.hero.lede }}</p>
            <div class="actions">
              <a class="btn primary" :href="releases">{{ t.hero.download }}</a>
              <a class="btn" :href="doc('guide')">{{ t.hero.docs }}</a>
            </div>
            <p class="fine" v-html="t.hero.fine"></p>
          </div>
        </div>
        <figure v-if="has('hero')" class="shot">
          <img v-if="shots.hero.dark" :class="{ 'only-dark': shots.hero.light }" :src="asset(shots.hero.dark || '')" :alt="t.hero.alt" />
          <img v-if="shots.hero.light" :class="{ 'only-light': shots.hero.dark }" :src="asset(shots.hero.light || '')" :alt="t.hero.alt" />
        </figure>
        <figure v-else class="shot pending" role="img" :aria-label="t.pending"><span>{{ t.pending }}</span></figure>
      </div>
    </section>

    <section v-for="f in t.features" :id="f.id" :key="f.id" class="feature">
      <div class="wrap row">
        <div class="key">
          <h2>{{ f.title }}</h2>
          <span class="hint" v-html="f.hint"></span>
        </div>
        <div class="val">
          <p class="say">{{ f.say }}</p>
          <p v-for="(p, i) in f.body" :key="i" v-html="p"></p>
          <ul v-if="f.list" class="plain">
            <li v-for="([b, text], i) in f.list" :key="i"><b>{{ b }}</b> <span v-html="text"></span></li>
          </ul>
          <dl v-if="f.dl" class="db">
            <template v-for="([dt, dd], i) in f.dl" :key="i"><dt>{{ dt }}</dt><dd v-html="dd"></dd></template>
          </dl>
          <pre v-if="f.code" class="codebox"><code>{{ f.code }}</code></pre>
          <p v-if="f.link" class="more"><a :href="doc(f.link[1])">{{ f.link[0] }} →</a></p>
          <template v-if="f.shot">
            <figure v-if="has(f.shot)" class="shot">
              <img v-if="shots[f.shot].dark" :class="{ 'only-dark': shots[f.shot].light }" loading="lazy" :src="asset(shots[f.shot].dark || '')" :alt="f.alt" />
              <img v-if="shots[f.shot].light" :class="{ 'only-light': shots[f.shot].dark }" loading="lazy" :src="asset(shots[f.shot].light || '')" :alt="f.alt" />
            </figure>
            <figure v-else class="shot pending" role="img" :aria-label="t.pending"><span>{{ t.pending }}</span></figure>
          </template>
        </div>
      </div>
    </section>

    <section id="support" class="feature">
      <div class="wrap row">
        <div class="key">
          <h2>{{ t.support.title }}</h2>
          <span class="hint">{{ t.support.hint }}</span>
        </div>
        <div class="val">
          <table class="facts">
            <thead><tr><th scope="col">{{ t.support.head[0] }}</th><th scope="col">{{ t.support.head[1] }}</th></tr></thead>
            <tbody><tr v-for="[n, v] in t.support.engines" :key="n"><th scope="row">{{ n }}</th><td>{{ v }}</td></tr></tbody>
          </table>
          <table class="facts">
            <thead><tr><th scope="col">{{ t.support.oshead[0] }}</th><th scope="col">{{ t.support.oshead[1] }}</th></tr></thead>
            <tbody><tr v-for="[n, v] in t.support.os" :key="n"><th scope="row">{{ n }}</th><td>{{ v }}</td></tr></tbody>
          </table>
          <p class="note-line">{{ t.support.note }}</p>
          <p class="more"><a :href="doc(t.support.link[1])">{{ t.support.link[0] }} →</a></p>
        </div>
      </div>
    </section>

    <section id="install" class="feature install">
      <div class="wrap row">
        <div class="key">
          <h2>{{ t.install.title }}</h2>
          <span class="hint">{{ t.install.hint }}</span>
        </div>
        <div class="val">
          <div class="files">
            <a v-for="[os, sub, file] in t.install.files" :key="file" class="file" :href="releases">
              <strong>{{ os }}</strong><span>{{ sub }}</span><code>{{ file }}</code>
            </a>
          </div>
          <div class="note">
            <p v-for="(n, i) in t.install.notes" :key="i" v-html="n"></p>
          </div>
          <p class="more"><a :href="doc(t.install.link[1])">{{ t.install.link[0] }} →</a></p>
        </div>
      </div>
    </section>

    <footer class="bottom">
      <div class="wrap row">
        <div class="key"><span class="aq-wordmark">Argus<span class="q">Query</span></span></div>
        <div class="val">
          <nav class="links" :aria-label="t.footer.docs">
            <a :href="doc('guide')">{{ t.footer.docs }}</a>
            <a :href="`${repo}/releases`">{{ t.footer.download }}</a>
            <a :href="`${repo}/blob/main/LICENSE`">{{ t.footer.terms }}</a>
            <a :href="`${repo}/blob/main/THIRD_PARTY_NOTICES.md`">{{ t.footer.notices }}</a>
            <a :href="`${repo}/issues`">{{ t.footer.issues }}</a>
          </nav>
          <p>{{ t.footer.line }}</p>
        </div>
      </div>
    </footer>
  </div>
</template>
