---
entity: component
name: Button
route: /spec/components/button
screenshots: [mobile]
code: [src/components/ui/button.tsx, src/app/spec/components/button.tsx]
updated: 2026-11-21
refs: 261121_001_template-bootstrap
---

# Button

> 기본 버튼 (`Pressable` + `Text`). import 경로: `@/components/ui/button` (`src/components/ui/button.tsx`)

## 화면

![mobile](assets/button.mobile.png)

변형 · 상태 미리보기 = `src/app/spec/components/button.tsx` (`/spec/components/button`, spec:shots export 에서만).

## Props

`PressableProps` (`children` · `style` · `disabled` 제외) + 아래.

| prop       | 타입                       | 기본값      | 설명                                          |
| ---------- | -------------------------- | ----------- | --------------------------------------------- |
| `children` | `string`                   | —           | 라벨                                          |
| `variant`  | `'primary' \| 'secondary'` | `'primary'` | 색 변형                                       |
| `disabled` | `boolean`                  | `false`     | 누름 막음 · 투명도 50%                        |
| `loading`  | `boolean`                  | `false`     | 라벨 대신 스피너 · 누름 막음 (중복 제출 방지) |

## 변형 (variants)

| 값          | 모양                                         |
| ----------- | -------------------------------------------- |
| `primary`   | 검정 배경(`#171717`) · 흰 글자               |
| `secondary` | 흰 배경 · 회색 테두리(`#d4d4d4`) · 검정 글자 |

공통: 최소 높이 44 (iOS 터치 영역) · 좌우 패딩 16 · radius 8 · 글자 15 / 600. 너비 · 정렬은 부모 레이아웃이 정한다 (세로 스택 기본 `stretch` 면 가로 전체).

## 상태

| 상태               | 표시                                      |
| ------------------ | ----------------------------------------- |
| default            | 변형별 색                                 |
| pressed            | 투명도 80% (비활성이면 변화 없음)         |
| disabled · loading | 투명도 50%, `loading` 은 라벨 대신 스피너 |

## 사용법

```tsx
import { Button } from '@/components/ui/button';

<Button onPress={save} loading={saving}>
  저장
</Button>;
```

## 접근성

- `accessibilityRole="button"`, `accessibilityLabel={children}` — `loading` 으로 라벨이 스피너로 바뀌어도 이름이 유지된다.
- `accessibilityState={{ disabled, busy }}` + `aria-busy` — 스크린 리더가 비활성 · 처리 중을 읽는다.
- 라벨은 `children` 문자열 — 아이콘만 넣는 경우는 지원하지 않는다.

## 예외 케이스

| 케이스                               | 동작                              | 근거                                                                            |
| ------------------------------------ | --------------------------------- | ------------------------------------------------------------------------------- |
| `loading` 중 누름 · 스크린 리더 이름 | `onPress` 호출 안 됨, 이름 = 라벨 | `button.test.tsx › ignores presses while loading and keeps its accessible name` |
| `disabled` 와 `loading` 둘 다        | 비활성 + 스피너                   | `button.tsx` (`inactive = disabled \|\| loading`)                               |

## 사용처

- [Home](../screens/home.md)

## 근거

- `src/components/ui/button.tsx`
- `src/components/ui/button.test.tsx`
