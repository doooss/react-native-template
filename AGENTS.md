# react-native-template

React Native 템플릿 (단독 레포). Expo SDK 58 (React Native 0.88) + Expo Router · pnpm 12.

- 루트 = Expo 앱 (iOS · Android · 웹) — `src/app` 라우트 · `src/components/ui` 공용 UI

**작업 방식 = [pstack](.claude/rules/pstack.md).** 엄밀함이 필요한 작업은 `/pstack:poteto-mode` 로 시작하고, 머지 전 `/pstack:interrogate` 로 독립 리뷰를 받는다. 코드 + 테스트가 사양, 변경 이유는 커밋 메시지와 PR. CI 가 커밋마다 형식을 검사한다.

Claude Code 와 Cursor 는 [.claude/rules/](.claude/rules/) 의 같은 문서를 적용한다. 트리거에 맞는 파일만 읽는다.

## Rules

| 영역         | 파일                                             | Trigger                 |
| ------------ | ------------------------------------------------ | ----------------------- |
| pstack       | [pstack.md](.claude/rules/pstack.md)             | 작업 시작 · 리뷰 · 완료 |
| Commit & PR  | [commit-pr.md](.claude/rules/commit-pr.md)       | 커밋 / PR               |
| Code style   | [code-style.md](.claude/rules/code-style.md)     | 코드 변경               |
| React Native | [react-native.md](.claude/rules/react-native.md) | 앱 코드 · 구조 · 의존성 |
| Testing      | [testing.md](.claude/rules/testing.md)           | 테스트 작성 · 수정      |

## Paths

| 경로                                     | 역할                                       |
| ---------------------------------------- | ------------------------------------------ |
| [docs/ci-cd.md](docs/ci-cd.md)           | CI(커밋 감사) · 릴리스 · EAS 빌드 (opt-in) |
| [src/components/ui/](src/components/ui/) | 공용 UI — 새로 만들기 전에 재사용          |

## Commands

```bash
pnpm dev                          # Expo 개발 서버 (키 입력 i · a · w)
pnpm check-types && pnpm lint && pnpm test && pnpm build
```

커밋 · 푸시 · PR 생성은 사용자 요청 시에만.
