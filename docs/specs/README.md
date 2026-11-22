# 현재 사양 (Current Spec)

지금 앱이 하는 일 — 개체(화면 · 컴포넌트) 단위, 스크린샷 + 사용 설명서 포함. **현재만** 기록한다 (이력 = git · [agent-work](../../agent-work/README.md) · [ADR](../adr/README.md)).
규칙 → [.claude/rules/current-spec.md](../../.claude/rules/current-spec.md). 새 문서 = [_templates/](_templates/) 복사 후 아래 표에 등록 → `pnpm spec:shots` (작업 중 바뀐 것만 `pnpm spec:shots:changed`).

## 인덱스

### screens (`src/app/**`)

| 개체 | route | 문서                               | 스크린샷 |
| ---- | ----- | ---------------------------------- | -------- |
| Home | `/`   | [screens/home.md](screens/home.md) | mobile   |

### components

| 개체   | 문서                                         | 미리보기                  | 스크린샷 |
| ------ | -------------------------------------------- | ------------------------- | -------- |
| Button | [components/button.md](components/button.md) | `/spec/components/button` | mobile   |

### flows

| 흐름 | 문서                                                 |
| ---- | ---------------------------------------------------- |
| —    | 아직 없음 ([_templates/flow.md](_templates/flow.md)) |

## 공통 규약

- Expo Router — 파일 = 라우트 (`src/app`). 화면 사양 slug = 라우트 (`/settings/profile` → `settings-profile.md`).
- 스크린샷 = 앱을 웹(react-native-web)으로 정적 export 해 Playwright 로 찍는다. viewport `mobile` 390×844 (기본) · `desktop` 1440×900. 경로 `screens/assets/<slug>.<viewport>.png` · `components/assets/<name>.<viewport>.png`.
- 컴포넌트 미리보기 = `src/app/spec/components/<name>.tsx` — spec:shots export(`EXPO_PUBLIC_SPEC_PREVIEW=1`)에서만 열리고 그 외 빌드는 홈으로 보낸다.
- 화면 상태 용어: `default` · `loading` · `empty` · `error` · `forbidden` — 각 문서 `## 상태` 표에서 사용.
