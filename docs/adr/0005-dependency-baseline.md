# ADR-0005 — 의존성 기준선: Expo SDK 58 · TypeScript 6 · ESLint 9

- **Status**: Accepted
- **Date**: 2026-11-21
- **Refs**: 261121_001_template-bootstrap
- **Supersedes**: —

## Context

템플릿 생성 시점(2026-11) 최신 = Expo SDK 58 (React Native 0.88 · React 19.3, Node ≥22.13). Expo 는 SDK 마다 호환 버전 묶음을 정한다 (`expo install` 이 고른다). TypeScript 7 은 typescript-eslint 가, ESLint 10 은 eslint-config-expo 가 쓰는 플러그인 일부가 아직 지원하지 않는다.

## Decision

- Expo SDK 58 묶음 — 네이티브 · Expo 패키지는 `expo install` 이 고른 버전.
- TypeScript **6.0**, ESLint **9** (BE · FE 템플릿과 같은 이유).
- Jest 30 + `jest-expo` 58 + Testing Library RN 14 (`render` · `fireEvent` 가 async).

## Alternatives

| 대안                              | 기각 이유                                       |
| --------------------------------- | ----------------------------------------------- |
| 패키지별 최신으로 개별 업그레이드 | SDK 묶음과 어긋나면 네이티브 빌드 · 런타임 오류 |
| TypeScript 7 · ESLint 10          | 린트 툴체인 미지원                              |

## Consequences

- **긍정**: SDK 업그레이드 = `expo install expo@^<next>` + `expo install --fix` 한 흐름.
- **후속**: SDK 업그레이드는 전용 task + 이 ADR 을 대체하는 ADR.
