# ADR-0006 — 사양 스크린샷 = 웹 export(react-native-web) + Playwright

- **Status**: Accepted
- **Date**: 2026-11-21
- **Refs**: 261121_001_template-bootstrap
- **Supersedes**: —

## Context

출고 게이트는 화면 · 컴포넌트 사양마다 스크린샷을 요구하고, CI 가 그 파일을 검사한다. 모바일 화면을 찍는 방법은 시뮬레이터 / 에뮬레이터 (Maestro · Detox) 또는 웹 렌더다. 스크린샷은 사람과 에이전트가 같은 명령으로 언제든 다시 찍을 수 있어야 하고 결과가 결정적이어야 한다.

## Decision

- `pnpm spec:shots` = `expo export --platform web` (`web.output: static`, `EXPO_PUBLIC_SPEC_PREVIEW=1`) → 정적 서버 → Playwright 로 `mobile` 390×844 viewport 촬영. 계획 · 파서는 FE 템플릿과 같은 `spec-pages.mjs` / `ship-gate.mjs` (`screens` 종류 추가).
- 컴포넌트는 미리보기 라우트 `app/spec/components/<name>.tsx` 로 찍는다. spec:shots export 밖에서는 홈으로 보낸다.
- 네이티브 렌더와 다른 점(폰트 · 그림자 · 네이티브 전용 모듈)은 각 사양 `## 알려진 한계` 에 적는다.

## Alternatives

| 대안                 | 기각 이유                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| Maestro (시뮬레이터) | macOS 러너 · 시뮬레이터 부팅 · 빌드가 필요 — 느리고 머신마다 다르다. 네이티브 확인이 필요해지면 추가 |
| Detox                | 테스트 프레임워크 + 네이티브 빌드 설정 부담                                                          |
| 스크린샷 없이 설명만 | "보이는 그대로" 원칙 (FE 와 같은 사양 수준) 을 잃는다                                                |

## Consequences

- **긍정**: 시뮬레이터 없이 수 초, 두 번 찍으면 같은 바이트. FE 템플릿과 같은 규칙 · CI 검사.
- **부정 / 비용**: 네이티브와 픽셀 단위로 같지 않다. 네이티브 전용 모듈 화면은 웹 대체 UI 가 없으면 찍을 수 없다 (`screenshots: none`). 스크롤 화면은 viewport 높이까지만 찍힌다.
- **후속**: 네이티브 회귀 확인이 필요해지면 Maestro flow 로 별도 스크린샷 단계.
