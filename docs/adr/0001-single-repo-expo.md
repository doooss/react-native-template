# ADR-0001 — 단독 레포 Expo 앱 (모노레포 아님)

- **Status**: Accepted
- **Date**: 2026-11-21
- **Refs**: 261121_001_template-bootstrap

## Context

BE(NestJS) · FE(Next.js) 템플릿은 pnpm + Turbo 모노레포다 — 여러 앱이 공유 패키지(`@repo/*`)를 쓰는 구조가 이득일 때. 모바일 앱은 보통 하나이고, 공유 UI 를 별도 패키지로 두면 workspace 설정 · Metro 해석 · 캐시 입력(turbo) · Jest 변환 범위만 늘어난다 (실제로 초기 모노레포판에서 ui 변경이 테스트 캐시를 깨지 못한 문제가 있었다).

## Decision

- 단독 레포 — 저장소 루트가 Expo 앱 (SDK 58 + Expo Router). turbo · workspace 패키지 · 설정 패키지 없음.
- 공용 UI = `src/components/ui/` (`@/components/ui/<name>`), 설정 = 루트 `eslint.config.mjs` · `tsconfig.json` · `package.json#prettier`.
- 작업 체계는 BE · FE 와 같다 — agent-work · 출고 게이트 · 현재 사양 · ADR · 커밋 감사 CI. 공용 스크립트(`.github/scripts`, `scripts/agent-work.mjs`)는 세 템플릿이 같은 파일이며 모노레포 · 단독 레포 경로를 둘 다 안다.
- Expo — React Native 공식 문서가 권하는 프레임워크. 네이티브 폴더는 생성물 (`expo prebuild`, 커밋하지 않음).

## Alternatives

| 대안                                               | 기각 이유                                                            |
| -------------------------------------------------- | -------------------------------------------------------------------- |
| pnpm + Turbo 모노레포 (`apps/mobile` + `@repo/ui`) | 앱이 하나면 이득 없이 설정 · 캐시 함정만 늘어난다                    |
| React Native CLI (bare)                            | 네이티브 프로젝트 · 빌드를 직접 관리 — Expo 가 CNG · EAS 로 대신한다 |

## Consequences

- **긍정**: 명령 · 설정이 한 곳. Metro · Jest · ESLint 가 같은 루트를 본다.
- **부정**: 두 번째 앱이 생기면 모노레포로 옮기는 작업이 필요하다 (FE 템플릿 구조 참고).
- **후속**: 공용 컴포넌트 공개 API 는 `docs/specs/components/` 에 현재 사양으로 유지.
