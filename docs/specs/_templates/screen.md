---
entity: screen
route: /<route>
title: <제목>
screenshots: [mobile]
code: [src/app/<route>.tsx]
updated: YYYY-MM-DD
refs: <task-id>
---

<!-- 파일명 = slug (라우트 /settings/profile → settings-profile.md). 스크린샷 = SPEC=screens/<slug> pnpm spec:shots -->

# <제목> (`/<route>`)

> 이 화면이 사용자에게 주는 것 한 줄.

## 화면

![mobile](assets/<slug>.mobile.png)

## 사용 설명서

1. 사용자는 …
2. …

## 상태

| 상태    | 조건 | 표시 |
| ------- | ---- | ---- |
| default |      |      |
| loading |      |      |
| empty   |      |      |
| error   |      |      |

## 흐름

| 사용자 행동 | 호출 (API / 라우트) | 결과 |
| ----------- | ------------------- | ---- |

## 예외 케이스

| 케이스 | 동작 | 근거 |
| ------ | ---- | ---- |

## 알려진 한계

없음.

## 구성

- [Button](../components/button.md)

## 근거

- `src/app/<route>.tsx`
