---
entity: component
name: <Name>
route: /spec/components/<name>
screenshots: [mobile]
code: [src/components/ui/<name>.tsx, src/app/spec/components/<name>.tsx]
updated: YYYY-MM-DD
refs: <task-id>
---

# <Name>

> 역할 한 줄. import 경로: `@/components/ui/<name>`

<!-- 미리보기 = src/app/spec/components/<name>.tsx (변형 · 상태를 한 화면에). 스크린샷 = SPEC=components/<name> pnpm spec:shots -->

## 화면

![mobile](assets/<name>.mobile.png)

## Props

| prop | 타입 | 기본값 | 설명 |
| ---- | ---- | ------ | ---- |

## 변형 (variants)

| 값  | 모양 |
| --- | ---- |

## 상태

| 상태               | 표시 |
| ------------------ | ---- |
| default            |      |
| pressed            |      |
| disabled · loading |      |

## 사용법

```tsx
import { <Name> } from '@/components/ui/<name>';
```

## 접근성

-

## 예외 케이스

| 케이스 | 동작 | 근거 |
| ------ | ---- | ---- |

## 사용처

- [screens/…](../screens/….md)

## 근거

- `src/components/ui/<name>.tsx`
