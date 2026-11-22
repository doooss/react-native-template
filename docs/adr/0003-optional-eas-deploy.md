# ADR-0003 — CI 기본 on, 릴리스 · EAS 빌드는 opt-in

- **Status**: Accepted
- **Date**: 2026-11-21
- **Refs**: 261121_001_template-bootstrap
- **Supersedes**: —

## Context

템플릿을 복제한 직후에는 expo.dev 계정 · 프로젝트 · 스토어 자격 증명이 없다. 배포까지 기본으로 켜 두면 첫 push 부터 실패한다. 반면 커밋 감사 · 검증 CI 는 설정 없이 동작해야 한다.

## Decision

- `ci.yml` (커밋 감사 + 스크립트 테스트 + check-types · lint · test · 웹 export) 은 항상 켠다.
- 릴리스 태깅(canary / stable / hotfix, BE · FE 템플릿과 같은 `release.mjs`)은 `vars.RELEASE_ENABLED`, 빌드 배포는 `vars.DEPLOY_ENABLED` + `secrets.EXPO_TOKEN`.
- 배포 = EAS Build — canary → `preview` (내부 배포), stable / hotfix → `production` (빌드 번호 원격 자동 증가, `EAS_AUTO_SUBMIT` 이면 스토어 제출). `--no-wait`.
- 앱 버전 = `package.json#version` — 릴리스가 기록하고 `app.config.ts` 가 읽는다.

## Alternatives

| 대안                                                    | 기각 이유                                                                 |
| ------------------------------------------------------- | ------------------------------------------------------------------------- |
| 배포 기본 on                                            | 계정 · 자격 증명 없는 복제 직후 첫 push 부터 실패                         |
| `eas update` (OTA) 를 canary 기본으로                   | `expo-updates` 설정 · runtimeVersion 정책이 필요 — 프로젝트마다 결정할 일 |
| GitHub Actions 에서 직접 네이티브 빌드 (Xcode · Gradle) | macOS 러너 · 서명 관리를 직접 — EAS 가 대신한다                           |
| `app.json` 에 버전 하드코딩                             | 릴리스가 두 곳을 갱신해야 한다                                            |

## Consequences

- **긍정**: 복제 직후 CI 만 green. 변수 · secret 으로 단계별로 켠다.
- **부정 / 비용**: EAS 는 유료 플랜 · 빌드 대기열에 따라 시간이 걸린다. 빌드 결과는 GitHub 이 아니라 expo.dev 에서 본다.
- **후속**: OTA 가 필요해지면 `expo-updates` + `eas update` 단계를 추가하는 ADR.
