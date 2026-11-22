---
entity: screen
route: /
title: Home
screenshots: [mobile]
code: [src/app/index.tsx, src/app/_layout.tsx]
updated: 2026-11-21
refs: 261121_001_template-bootstrap
---

# Home (`/`)

> 템플릿 시작 화면. 공유 UI 패키지 연결과 화면 사양 스크린샷이 동작하는지 보여준다.

## 화면

![mobile](assets/home.mobile.png)

## 사용 설명서

1. 앱을 열면 화면 가운데에 제목 **Template**, 부제 **React Native · Expo**, **Get started** 버튼이 세로로 보인다.
2. 버튼은 현재 동작이 연결되어 있지 않다 (자리 표시).

## 상태

| 상태                    | 조건      | 표시             |
| ----------------------- | --------- | ---------------- |
| default                 | 항상      | 위 화면          |
| loading / empty / error | 해당 없음 | 데이터 호출 없음 |

## 흐름

| 사용자 행동      | 호출 (API / 라우트) | 결과      |
| ---------------- | ------------------- | --------- |
| 앱 진입          | 없음                | 화면 표시 |
| Get started 누름 | 없음                | 변화 없음 |

## 예외 케이스

없음.

## 알려진 한계

- Get started 에 동작 없음 — 실제 진입 흐름이 생기면 이 문서와 함께 갱신.
- 스크린샷은 웹 export(react-native-web) 렌더 — iOS · Android 네이티브 렌더와 폰트 · 그림자가 다를 수 있다.
- 라이트 모드 고정 — 기기가 다크 모드여도 흰 배경 · 어두운 상태바.

## 구성

- [Button](../components/button.md) (`variant` 기본 `primary`)

## 근거

- `src/app/index.tsx` · `src/app/_layout.tsx`
