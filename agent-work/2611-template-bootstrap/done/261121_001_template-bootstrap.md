---
id: 261121_001_template-bootstrap
date: 2026-11-21
task: template-bootstrap
epic: 2611-template-bootstrap
status: done
started-at: 2026-11-21
completed-at: 2026-11-21
related-code:
  [
    src,
    e2e,
    app.config.ts,
    eas.json,
    .github,
    scripts/agent-work.mjs,
    .claude,
    docs,
    agent-work,
  ]
spec:
  - docs/specs/screens/home.md
  - docs/specs/components/button.md
adr: [0001, 0002, 0003, 0004, 0005, 0006]
review: passed (2026-11-21, rounds 1)
acceptance:
  - 단독 레포 Expo 앱 (SDK 58 + Expo Router, 공용 UI = src/components/ui) — 앱이 하나라 모노레포 이득 없음
  - BE · FE 템플릿과 같은 작업 체계 — agent-work · 출고 게이트 · 현재 사양 · ADR · 커밋 감사 CI (공용 스크립트 동일)
  - 화면 · 컴포넌트 사양 스크린샷을 시뮬레이터 없이 찍고 CI 가 존재를 검사
  - 릴리스 · EAS 빌드는 opt-in
  - check-types · lint · test · build(웹 export) · CI 스크립트 테스트 green
links: [261121_001_eas-setup]
---

# Expo 템플릿 + 현재 사양 출고 게이트 도입

## 최종 사양

- 구조: 단독 레포 — 루트 = Expo 앱 (SDK 58 · RN 0.88 · React 19.3 · Expo Router, `app.config.ts` — 버전은 `package.json`). `src/app` 라우트 · `src/components/ui` 공용 UI (`@/*` alias). 설정 = 루트 `eslint.config.mjs` (eslint-config-expo) · `tsconfig.json` · `package.json#prettier` · Jest `roots: src`. pnpm 11 (`allowBuilds` · `packageExtensions`), turbo 없음.
- 사양 스크린샷: `pnpm spec:shots` — `EXPO_PUBLIC_SPEC_PREVIEW=1` 웹 정적 export → `e2e/serve-static.mjs` (동적 세그먼트 · 잘못된 인코딩 처리) → Playwright `mobile` 390×844. HTTP 리다이렉트 · 클라이언트 리다이렉트(도착 경로 비교) · ≥400 = 실패. 컴포넌트 미리보기 `/spec/components/<name>` (그 외 빌드는 홈으로). 두 번 찍어도 같은 바이트.
- 현재 사양: [home](../../../docs/specs/screens/home.md) · [Button](../../../docs/specs/components/button.md) (스크린샷 + 사용 설명서). 테스트 1건 — Button `loading` 중 누름 차단 + 접근 이름 유지.
- 공용 CI 스크립트 = BE · FE 와 같은 파일 (`screens` 종류 · `app.json` / `eas.json` / `assets/` 배포 경로, 단독 레포 경로 — 루트 `src/` 코드 · 루트 `package.json` 릴리스 버전). 배포 = EAS (`preview` · `production`, canary 는 태그 버전으로 빌드) → [ci-cd](../../../docs/ci-cd.md).
- 라이트 모드 고정, typedRoutes 끔, `pnpm dev` = `expo start` (키 입력).

## 예외 케이스

적대적 리뷰 1 round (blocking 0 · major 8 · minor 5). 전부 수용 — 재현 시나리오로 수정 확인.

| #   | 케이스                                                                                                            | 판정 | 처리 · 근거                                                                        |
| --- | ----------------------------------------------------------------------------------------------------------------- | ---- | ---------------------------------------------------------------------------------- |
| 1   | (모노레포판) ui 패키지 수정이 앱 테스트 캐시를 깨지 않아 거짓 green                                               | 수용 | FE 는 turbo `transit` 노드로 수정. RN 은 단독 레포로 전환 — 캐시 경계 자체가 없음  |
| 2   | 직접 쓴 `transformIgnorePatterns` 로 expo-router 를 쓰는 테스트 실행 불가 · `standard-navigation` 이 react 미선언 | 수용 | jest-expo 기본 패턴 + `packageExtensions`. `renderRouter` 임시 테스트 통과 확인    |
| 3   | 동적 세그먼트 라우트(`/users/1`)가 spec:shots 에서 404                                                            | 수용 | 정적 서버가 `[id].html` · `[...rest].html` 매칭. 임시 화면으로 촬영 확인           |
| 4   | Expo Router 클라이언트 리다이렉트를 못 잡아 다른 화면이 사양 이미지로 저장                                        | 수용 | 도착 경로 비교 (FE 도 적용). 미리보기 꺼진 export 로 실패 확인                     |
| 5   | `loading` 중 버튼 접근 이름이 사라짐                                                                              | 수용 | `accessibilityLabel={children}` + `aria-busy` — `button.test.tsx` 가 이름으로 조회 |
| 6   | 다크 모드에서 흰 배경 위 흰 상태바                                                                                | 수용 | 라이트 고정 (`userInterfaceStyle: 'light'`, 상태바 `dark`) — 규칙 · 사양에 기록    |
| 7   | typedRoutes 가 `expo start` 때만 생성 → CI check-types 와 결과 다름                                               | 수용 | typedRoutes 끔 (export 도 타입을 만들지 않음 확인)                                 |
| 8   | (모노레포판) 개발 서버가 turbo 를 거쳐 키 입력 · 네이티브 env 미전달                                              | 수용 | 단독 레포 — `pnpm dev` = `expo start` 직접                                         |
| 9   | 잘못된 퍼센트 인코딩 요청에 정적 서버 종료                                                                        | 수용 | 400 응답. 요청 후 서버 생존 확인                                                   |
| 10  | 스크롤 화면은 viewport 높이까지만 찍힘                                                                            | 수용 | 규칙 · ADR-0006 한계에 기록                                                        |
| 11  | canary EAS 빌드 버전이 태그와 무관 · preview 빌드 번호 고정                                                       | 수용 | 배포 job 이 태그 `X.Y.Z` 로 `set-version`, preview `autoIncrement`                 |
| 12  | 쓰지 않는 `packages: write` · Docker 문구 잔존                                                                    | 수용 | 릴리스 워크플로우에서 제거                                                         |
| 13  | engines 가 RN 미지원 Node(23 · 25) 허용, README Node 25 안내                                                      | 수용 | engines `^22.13.0 \|\| ^24.3.0 \|\| >=26`, README 정정                             |
| 14  | (확인 필요) 동적 `app.config.ts` 에 `eas init` 이 projectId 를 못 씀 · EAS 빌더 pnpm 버전                         | 수용 | manual-task 에 직접 기입 안내, `eas.json` `base` 에 node · pnpm 고정               |

## 결정

- [ADR-0001](../../../docs/adr/0001-single-repo-expo.md) 단독 레포 Expo 앱 (모노레포 아님), CNG.
- [ADR-0002](../../../docs/adr/0002-current-spec-ship-gate.md) 현재 사양 중심 출고 게이트.
- [ADR-0003](../../../docs/adr/0003-optional-eas-deploy.md) CI 기본 on, 릴리스 · EAS 빌드 opt-in.
- [ADR-0004](../../../docs/adr/0004-minimal-tests.md) 테스트는 버그를 잡을 수 있을 때만.
- [ADR-0005](../../../docs/adr/0005-dependency-baseline.md) Expo SDK 58 · TS 6 · ESLint 9.
- [ADR-0006](../../../docs/adr/0006-web-export-screenshots.md) 사양 스크린샷 = 웹 export + Playwright (Maestro 는 후속).

## 검증

- `pnpm check-types` ✅ · `pnpm lint` ✅ · `pnpm test` ✅ (1) · `pnpm build` ✅ (웹 export) · `pnpm format:check` ✅
- `node --test ".github/scripts/*.test.mjs" "scripts/*.test.mjs"` ✅ (108) — BE (100) · FE (108) 도 같은 공용 스크립트로 통과
- `pnpm spec:shots` ✅ (2 shots, 두 번 찍어 바이트 동일, 이미지 확인) · 리뷰 재현 시나리오 4건 (동적 라우트 · 클라이언트 리다이렉트 · 잘못된 인코딩 · 라우터 테스트) 확인
- 미검증: iOS · Android 실제 실행, EAS 빌드 · GitHub Actions 실행 (계정 · 토큰 필요)
