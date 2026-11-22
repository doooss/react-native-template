# 2611-template-bootstrap

- **상태**: 진행 중
- **시작**: 2026-11-21

## 목표

Expo 앱(단독 레포) + 커밋 단위 CI/CD + "현재 사양과 흐름을 남기는" 출고 게이트(화면 스크린샷 포함)가 동작하는 상태. BE(NestJS) · FE(Next.js) 템플릿과 같은 작업 체계.

## 배경

작업 기록에 과정만 쌓이면 현재 동작이 흩어지고, 작업 종료를 배포 확인에 묶으면 task 가 오래 열린다.
결정 → [ADR-0001](../../docs/adr/0001-single-repo-expo.md) · [ADR-0002](../../docs/adr/0002-current-spec-ship-gate.md) · [ADR-0003](../../docs/adr/0003-optional-eas-deploy.md) · [ADR-0006](../../docs/adr/0006-web-export-screenshots.md).

## 작업

| id                            | 제목                                     | 상태 |
| ----------------------------- | ---------------------------------------- | ---- |
| 261121_001_template-bootstrap | Expo 템플릿 + 현재 사양 출고 게이트 도입 | done |

## 백로그

| 항목                                                           | 사양                                                      |
| -------------------------------------------------------------- | --------------------------------------------------------- |
| 네이티브 렌더 스크린샷 (Maestro) — 웹 export 와 다른 화면 확인 | [ADR-0006](../../docs/adr/0006-web-export-screenshots.md) |
| OTA 배포 (`expo-updates` + `eas update`)                       | [ADR-0003](../../docs/adr/0003-optional-eas-deploy.md)    |
| 앱 아이콘 · 스플래시 (현재 Expo 기본)                          | —                                                         |

## 회고

<!-- 에픽 종료 시 작성 -->
