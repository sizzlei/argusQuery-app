---
title: 설치
version: 1.2.0
---

# 설치

> 대상 버전: 1.2.0 이상 · macOS · Windows

## 내려받기

[GitHub Releases](https://github.com/sizzlei/argusQuery-app/releases)에서 운영체제에 맞는 파일을 받습니다.

| 운영체제 | 파일 |
| --- | --- |
| macOS(Apple 실리콘 · Intel) | `ArgusQuery-macos-universal.zip` |
| Windows(64비트) | `ArgusQuery-windows-amd64.zip` |

- zip에는 앱과 함께 이용 약관(`LICENSE`) · 제3자 고지(`THIRD_PARTY_NOTICES.md`)가 들어 있습니다.
- 같은 이름의 `.sha256` 파일로 내려받은 파일이 온전한지 확인할 수 있습니다(macOS `shasum -a 256 <파일>` · Windows `certutil -hashfile <파일> SHA256`).
- 판마다 바뀐 점과 이전 판 파일은 [릴리스](../releases.md)에 있습니다.

## macOS

1. zip을 풀고 **ArgusQuery.app**을 **응용 프로그램** 폴더로 옮깁니다.
2. 앱을 엽니다. 이 앱은 Apple 공증을 받지 않아서, 처음 열 때 macOS가 확인할 수 없는 앱이라며 열지 않습니다.
3. **시스템 설정 › 개인정보 보호 및 보안**에서 아래 **보안** 쪽의 ArgusQuery 줄 **그래도 열기**를 누르고, 다시 나오는 창에서 **열기**를 누른 뒤 로그인 암호를 넣습니다.
   - **그래도 열기**는 앱을 열려고 한 뒤 약 1시간 동안만 보입니다. 보이지 않으면 앱을 한 번 더 열어 본 뒤 다시 찾습니다.
4. 한 번 열고 나면 다음부터는 바로 열립니다.

## Windows

1. zip을 풀고 **ArgusQuery.exe**를 둘 폴더에 둡니다. 설치 프로그램은 없습니다 — 그 파일을 실행하면 됩니다.
2. 처음 실행할 때 **Windows의 PC 보호**(Microsoft Defender SmartScreen) 창이 뜨면 **추가 정보**를 누르고 **실행**을 누릅니다. 게시자는 "알 수 없는 게시자"로 나옵니다.
   - **실행** 단추가 없으면 회사 정책으로 막혀 있는 것입니다. PC 관리자에게 문의하세요.
3. 앱 화면에는 Microsoft **WebView2 런타임**이 필요합니다. Windows 11에는 들어 있고, 대부분의 Windows 10에도 이미 있습니다. 없다는 안내가 나오면 Microsoft의 [WebView2 런타임](https://developer.microsoft.com/microsoft-edge/webview2/)을 설치합니다.

## 처음 실행 — 마스터 비밀번호

처음 실행하면 **마스터 비밀번호 정하기** 화면이 나옵니다. 저장한 DB 비밀번호를 이 비밀번호로 암호화하고, 이후에는 실행할 때마다 이 비밀번호로 잠금을 풉니다. **잊으면 되찾을 수 없으니** 따로 적어 두세요 — [마스터 비밀번호와 툴 잠금](../connections/passwords.md). 그다음은 [첫 문장 실행하기](./first-query.md)로 이어집니다.

## 업데이트

앱 안에서 받으려면 **설정 › 업데이트 › 지금 확인** — 새 판을 받아 검증한 뒤 **다시 시작**하면 설치됩니다(**새 버전을 자동으로 확인하고 받기**를 켜 둘 수 있음). 외부망에 연결되지 않은 PC에서는 확인할 수 없습니다.

손으로 바꾸려면 위처럼 내려받아 앱(macOS **ArgusQuery.app** · Windows **ArgusQuery.exe**)을 바꿔 넣습니다. macOS는 새 앱을 처음 열 때 위 3단계를 다시 할 수 있습니다.

연결 정의 · 설정 · 쿼리 이력 · 저장한 비밀번호, Argus 서버 주소 · 사용자 폴더 · 이 PC 설정은 앱 밖(macOS `~/Library/Application Support/ArgusQuery` · Windows `%AppData%\ArgusQuery`)에 있고, Argus 로그인은 OS 키체인에 있어서 앱을 바꿔도 그대로 남습니다.

1.0.0에서 바꿔 넣고 처음 켜면 잠금을 푼 뒤 **어떤 방식으로 시작할까요?** 화면이 나옵니다 — 지금처럼 쓰려면 **로컬 모드**를 고르세요([Argus 통합 모드](../argus/integration-mode.md)).

## 지우기

앱(macOS **ArgusQuery.app** · Windows **ArgusQuery.exe**)을 지웁니다. 연결 정의 · 설정 · 이력까지 지우려면 위 폴더도 지웁니다.
