# react-native-template

React Native 템플릿 (단독 레포) — Expo SDK 58 (React Native 0.88 · React 19.3) · Expo Router · pnpm 11 · 커밋 단위 CI · 현재 사양(스크린샷 + 사용 설명서) 중심 작업 기록.

## 시작

요구: Node 22.13+ · 24.3+ · 26+ (CI 24 — React Native · Expo 의 engines 범위, 23 · 25 는 미지원), pnpm 11 — `corepack enable` (Node 26 은 corepack 미동봉 → `npm i -g pnpm@11`).

```bash
pnpm install
pnpm dev                         # Expo 개발 서버 — 키 입력 i (iOS) · a (Android) · w (웹) · r (reload)
```

사양 스크린샷을 처음 찍는 머신: `pnpm exec playwright install --only-shell chromium`.

## 구조

```
src/app/                     라우트 (Expo Router) · src/app/spec/components/ 컴포넌트 미리보기
src/components/ui/           공용 UI (Button …)
e2e/                         사양 스크린샷 (Playwright + 웹 export 정적 서버)
app.config.ts · eas.json     앱 설정 (버전은 package.json) · EAS 빌드 프로필
docs/specs/                  현재 사양 (screens · components · flows) + assets 스크린샷
docs/adr/                    결정 기록
agent-work/                  task 추적 + 출고 게이트
.github/                     CI · PR 자동화 · 릴리스 · EAS 빌드
.claude/                     에이전트 규칙 · 스킬 · 서브에이전트 (CLAUDE.md 가 인덱스)
```

## 명령

| 명령                                                     | 역할                                                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `pnpm dev`                                               | Expo 개발 서버                                                                        |
| `pnpm check-types` · `pnpm lint` · `pnpm test`           | 검사 (CI 동일)                                                                        |
| `pnpm build`                                             | 웹 export (`dist/`) — 번들이 만들어지는지 검증                                        |
| `pnpm lint:fix` · `pnpm format`                          | 자동 수정 (format 은 md 포함)                                                         |
| `pnpm spec:shots` (`SPEC=<id>` 지정)                     | screen · component 사양의 route → `{screens,components}/assets/<slug>.<viewport>.png` |
| `pnpm spec:shots:changed`                                | 작업 중 바뀐 코드의 사양(+ 그것을 쓰는 화면)만 다시 찍기                              |
| `pnpm task:status` · `pnpm task:new <epic\|misc> <slug>` | task 조회 · 생성                                                                      |
| `pnpm adr:new <slug>` · `pnpm ship:check`                | ADR 생성 · 출고 게이트 검증                                                           |

## 작업 방식 — 현재 사양과 흐름을 남긴다

```
task 생성 → 구현 → [출고 게이트] → 한 커밋 (코드 + task + 사양 + 스크린샷 + ADR)
              1 로컬 검증
              2 적대적 리뷰 (필수 · 새 컨텍스트 리뷰어)
              3 작업 기록 압축 (최종 사양 · 예외 케이스 · 결정 · 검증)
              4 ADR (또는 none — 사유)
              5 현재 사양 덮어쓰기 — screen · component 는 스크린샷 + 사용 설명서 + 상태
```

- `docs/specs/` 만 읽으면 지금 화면과 동작을 알 수 있게 유지한다. 이력은 git · task · ADR.
- 스크린샷은 앱의 웹 export(react-native-web)를 Playwright 로 찍는다 — 시뮬레이터 없이 CI 에서도 같은 이미지 ([ADR-0006](docs/adr/0006-web-export-screenshots.md)).
- prod / 배포 확인은 작업 단계가 아니다.
- 상세: [agent-work](agent-work/README.md) · [사양 규칙](.claude/rules/current-spec.md) · [ADR-0002](docs/adr/0002-current-spec-ship-gate.md).

## 커밋 / CI

Conventional Commits + footer (`Refs:` task id · `Spec:` 사양 경로 | pending | none · `ADR:` 번호 | none).
CI 가 커밋마다 감사하고 (done task 의 screen · component 사양은 스크린샷 존재까지) Actions Summary 에 표로 남긴다.
릴리스 태깅 · EAS 빌드는 저장소 변수로 켜는 선택 기능 → [docs/ci-cd.md](docs/ci-cd.md).

## 메모

- 앱 버전 = `package.json#version` (`app.config.ts` 가 읽음, 릴리스가 기록 · canary 빌드는 태그 버전). 빌드 번호는 EAS 원격 자동 증가.
- 라이트 모드 고정 (`userInterfaceStyle: 'light'`) — 다크 모드는 테마를 도입할 때.
- `ios/` · `android/` 는 `expo prebuild` 생성물 — 커밋하지 않는다. 네이티브 의존성 = `pnpm exec expo install <pkg>`.
- 앱에 들어가는 env 는 `EXPO_PUBLIC_*` 만 (번들에 인라인 — 비밀값 금지).
