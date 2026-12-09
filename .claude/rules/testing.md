# Testing

**테스트는 버그를 잡을 수 있을 때만 쓴다. 과도한 테스트는 지운다.** 실행기 = Jest (`jest-expo`, `roots: src`). 테스트는 대상 옆에 `<file>.test.tsx`.

## 쓴다

| 층        | 대상                                                      | 위치                                         |
| --------- | --------------------------------------------------------- | -------------------------------------------- |
| unit      | `lib/` 순수 함수 · 데이터 변환 · zod 스키마               | `<file>.test.ts`                             |
| component | 분기가 있는 상태 렌더 (empty / error …) · 상호작용의 결과 | Testing Library, 옆에 `<component>.test.tsx` |

## 쓰지 않는다

- 정적 마크업이 렌더되는지만 보는 테스트 (heading 존재 등) — 실행 확인 · PR 스크린샷이 대신한다.
- React Native · 라이브러리 동작 재확인 (`disabled` Pressable 이 눌리지 않음 등 — 직접 만든 분기만).
- 스타일 값 단언 · 컴포넌트 트리 snapshot.
- 실제 API 호출 — fetch 경계에서 mock.

## 규칙

- 사용자 관점 쿼리 (`getByRole`, `getByLabelText`). Testing Library v14 — `render` · `fireEvent` 는 `await`.
- 버그 수정 · 리뷰에서 수용한 finding → 재현할 수 있으면 실패하는 테스트 먼저.
- 시간 · 랜덤 고정.
- 실행한 명령 · 결과를 PR `Ship gate` 에 적는다. 확인하지 못한 범위는 남은 항목으로 명시.
