# react-native-template

React Native 템플릿 (단독 레포) — Expo SDK 58 (React Native 0.88 · React 19.3) · Expo Router · pnpm 12 · 커밋 단위 CI · [pstack](https://github.com/cursor/plugins/tree/main/pstack) 작업 방식.

## 시작

요구: Node 22.13+ · 24.3+ · 26+ (CI 24 — React Native · Expo 의 engines 범위, 23 · 25 는 미지원), pnpm 12 — `corepack enable` (Node 26 은 corepack 미동봉 → `npm i -g pnpm@12`).

```bash
pnpm install
pnpm dev                         # Expo 개발 서버 — 키 입력 i (iOS) · a (Android) · w (웹) · r (reload)
```

에이전트 (Claude Code · Cursor): pstack 플러그인 설치 — Claude Code 는 저장소를 열면 [`.claude/settings.json`](.claude/settings.json) 이 `pstack@cursor-plugins` 설치를 제안, Cursor 는 `/add-plugin pstack`. 처음 한 번 `/pstack:setup-pstack` (Cursor `/setup-pstack`).

배포(EAS)를 쓸 때만: expo.dev 연결 · 스토어 자격 증명 → [docs/ci-cd.md § EAS 빌드](docs/ci-cd.md).

## 구조

```
src/app/                     라우트 (Expo Router)
src/components/ui/           공용 UI (Button …)
app.config.ts · eas.json     앱 설정 (버전은 package.json) · EAS 빌드 프로필
docs/                        CI/CD · 릴리스 · EAS 빌드
.github/                     CI · PR 자동화 · 릴리스 · EAS 빌드
.claude/                     에이전트 규칙 · pstack 플러그인 설정 (AGENTS.md 가 인덱스)
```

## 명령

| 명령                                           | 역할                                           |
| ---------------------------------------------- | ---------------------------------------------- |
| `pnpm dev`                                     | Expo 개발 서버                                 |
| `pnpm check-types` · `pnpm lint` · `pnpm test` | 검사 (CI 동일)                                 |
| `pnpm build`                                   | 웹 export (`dist/`) — 번들이 만들어지는지 검증 |
| `pnpm lint:fix` · `pnpm format`                | 자동 수정 (format 은 md 포함)                  |

## 작업 방식 — pstack

엄밀함이 필요한 작업은 `/pstack:poteto-mode` 로 시작하고, 머지 전 `/pstack:interrogate` 로 독립 컨텍스트 리뷰를 받는다. 작업 추적 파일 · 사양 문서 · ADR 은 두지 않는다 — 코드 + 테스트가 사양, 변경 이유는 커밋 메시지와 PR.

- 완료 = 실제로 실행한 근거. 검사 명령과 결과를 PR `Ship gate` 에 남긴다.
- 화면 · 동작 변경은 시뮬레이터 · 실기기 또는 웹(`pnpm web`)에서 확인하고 스크린샷 · 녹화를 PR 에 붙인다.
- 상세: [pstack 규칙](.claude/rules/pstack.md) · [Commit & PR](.claude/rules/commit-pr.md).

## 커밋 / CI

Conventional Commits, 본문 = 왜. CI 가 커밋마다 형식 · `docs` / `ci` 커밋의 배포 산출물 변경을 감사하고 Actions Summary 에 표로 남긴다.
릴리스 태깅 · EAS 빌드는 저장소 변수로 켜는 선택 기능 → [docs/ci-cd.md](docs/ci-cd.md).

## 메모

- 앱 버전 = `package.json#version` (`app.config.ts` 가 읽음, 릴리스가 기록 · canary 빌드는 태그 버전). 빌드 번호는 EAS 원격 자동 증가.
- 라이트 모드 고정 (`userInterfaceStyle: 'light'`) — 다크 모드는 테마를 도입할 때.
- `ios/` · `android/` 는 `expo prebuild` 생성물 — 커밋하지 않는다. 네이티브 의존성 = `pnpm exec expo install <pkg>`.
- 앱에 들어가는 env 는 `EXPO_PUBLIC_*` 만 (번들에 인라인 — 비밀값 금지).
