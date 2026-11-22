# React Native

앱 코드 · 구조 · 의존성에 적용.

## Stack

| 영역      | 선택                                                                                  |
| --------- | ------------------------------------------------------------------------------------- |
| Runtime   | Node 24 (engines 22.13+ · 24.3+ · 26+) + pnpm 11                                      |
| Framework | Expo SDK 58 (React Native 0.88 · React 19.3) + Expo Router (파일 = 라우트)            |
| Style     | `StyleSheet` — 디자인 토큰이 필요해지면 `src/components/ui` 옆에                      |
| Language  | TypeScript 6 (strict). TS 7 은 typescript-eslint 미지원                               |
| Lint      | ESLint 9 flat (`eslint.config.mjs` = eslint-config-expo + import 정렬 + prettier)     |
| Test      | Jest 30 + `jest-expo` + Testing Library RN 14 · Playwright (사양 스크린샷, 웹 export) |
| 배포      | EAS Build (opt-in, [ci-cd](../../docs/ci-cd.md))                                      |

## 구조 · 계층

```
src/
  app/                      라우트 (Expo Router). _layout.tsx · index.tsx · [id].tsx
  app/spec/components/      컴포넌트 사양 미리보기 (spec:shots export 에서만)
  components/ui/            공용 UI — 도메인 모름, props 로만 동작 (테스트는 옆에 *.test.tsx)
  components/               feature 컴포넌트
  hooks/  lib/              훅 · 순수 유틸 · API 클라이언트 (fetch + zod)
```

화면(route) → feature 컴포넌트 · 훅 → `components/ui`. 외부 API 는 `lib/` 에서 zod parse 후 사용.

## 규칙

- 데이터 의존 화면은 loading · empty · error 를 처리하고 현재 사양 `## 상태` 와 맞춘다.
- 누를 수 있는 요소 = `Pressable` + `accessibilityRole` · `accessibilityState` · 최소 44pt. 아이콘만 있으면 `accessibilityLabel`.
- 노치 · 홈 인디케이터 = `react-native-safe-area-context`. 플랫폼 분기는 `Platform.select` / `*.ios.tsx` — 분기한 동작은 사양에 적는다.
- 앱 번들에 들어가는 env 는 `EXPO_PUBLIC_*` 만 — 비밀값 금지 (앱은 누구나 풀어볼 수 있다).
- 라이트 모드 고정 (`userInterfaceStyle: 'light'`, 상태바 `dark`). 다크 모드를 열면 화면 배경 · 상태바 · 사양 스크린샷(`colorScheme`)을 함께.
- 라우트 타입 검사(typedRoutes)는 끔 — `expo start` 때만 생성돼 CI 결과와 달라진다. `href` 오타는 스크린샷 · 리뷰가 잡는다.
- 앱 설정 = `app.config.ts` (버전은 `package.json` 에서 읽음). 네이티브 폴더(`ios/` · `android/`)는 생성물 — 커밋하지 않는다 (Continuous Native Generation, `expo prebuild`).
- 새 화면 = `docs/specs/screens/<slug>.md` + 스크린샷. 새 공유 컴포넌트 = `docs/specs/components/<name>.md` + 미리보기 `app/spec/components/<name>.tsx` + 스크린샷 ([current-spec.md](current-spec.md)). 수정했으면 `pnpm spec:shots:changed`.

## 의존성

- 네이티브 · Expo 패키지 = `pnpm exec expo install <pkg>` (SDK 와 맞는 버전). 추가 후 개발 빌드(`expo run:*` · EAS)를 다시 만든다. JS 전용 = `pnpm add <pkg>`.
- React · React Native 는 한 벌 — `pnpm why react-native`. 선언이 빠진 의존성은 `pnpm-workspace.yaml` `packageExtensions` 로 보정 (pnpm 11 설정 파일 — 워크스페이스 패키지는 없다).
- pnpm 11 은 미승인 빌드 스크립트를 설치 오류로 처리 → `pnpm-workspace.yaml` `allowBuilds` 에 명시. lockfile = `pnpm-lock.yaml`, `npm` / `yarn` 쓰지 않는다.
