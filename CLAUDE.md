# react-native-template

React Native 템플릿 (단독 레포). Expo SDK 58 (React Native 0.88) + Expo Router · pnpm 11.

- 루트 = Expo 앱 (iOS · Android · 웹 export 는 사양 스크린샷용) — `src/app` 라우트 · `src/components/ui` 공용 UI

**작업 원칙 = 현재 사양과 흐름을 남긴다.** task(`agent-work/`) → 출고 게이트(적대적 리뷰 필수) → 현재 사양(`docs/specs/`, **스크린샷 + 사용 설명서**) + 결정(`docs/adr/`) → 한 커밋. CI 가 커밋마다 검사한다.

규칙 본문 → [.claude/rules/](.claude/rules/). 트리거에 맞는 파일만 읽는다.

## Rules

| 영역                 | 파일                                                         | Trigger                 |
| -------------------- | ------------------------------------------------------------ | ----------------------- |
| Task + 출고 게이트   | [agent-work.md](.claude/rules/agent-work.md)                 | 작업 시작 / 완료        |
| 적대적 리뷰          | [adversarial-review.md](.claude/rules/adversarial-review.md) | 출고 게이트 2           |
| 현재 사양 + 스크린샷 | [current-spec.md](.claude/rules/current-spec.md)             | 화면 / 동작 변경        |
| ADR                  | [adr.md](.claude/rules/adr.md)                               | 결정이 있을 때          |
| Commit & PR          | [commit-pr.md](.claude/rules/commit-pr.md)                   | 커밋 / PR               |
| Code style           | [code-style.md](.claude/rules/code-style.md)                 | 코드 변경               |
| React Native         | [react-native.md](.claude/rules/react-native.md)             | 앱 코드 · 구조 · 의존성 |
| Testing              | [testing.md](.claude/rules/testing.md)                       | 테스트 작성 · 수정      |

## Skills / Agents

| 이름                                                           | 용도                                         |
| -------------------------------------------------------------- | -------------------------------------------- |
| [/ship-task](.claude/skills/ship-task/SKILL.md)                | 출고 게이트 6단계 실행 (구현 끝났을 때)      |
| [adversarial-reviewer](.claude/agents/adversarial-reviewer.md) | 적대적 리뷰 서브에이전트 (ship-task 가 호출) |

## Paths

| 경로                                     | 역할                                                                  |
| ---------------------------------------- | --------------------------------------------------------------------- |
| [agent-work/](agent-work/README.md)      | task 추적 (에픽 / misc / manual-task / archive)                       |
| [docs/specs/](docs/specs/README.md)      | **현재 사양** — screens (스크린샷 + 사용 설명서) / components / flows |
| [docs/adr/](docs/adr/README.md)          | 결정 기록                                                             |
| [docs/ci-cd.md](docs/ci-cd.md)           | CI(커밋 감사) · 릴리스 · EAS 빌드 (opt-in)                            |
| [src/components/ui/](src/components/ui/) | 공용 UI — 새로 만들기 전에 재사용                                     |

## Commands

```bash
pnpm dev                          # Expo 개발 서버 (키 입력 i · a · w)
pnpm check-types && pnpm lint && pnpm test && pnpm build
pnpm spec:shots                   # screen · component 사양 route → 스크린샷 (SPEC=<id> 지정)
pnpm spec:shots:changed           # 작업 중 바뀐 코드의 사양만 다시 찍기
pnpm task:status                  # 세션 시작 스캔
pnpm task:new <epic|misc> <slug>  # task 생성
pnpm adr:new <slug> [제목]         # ADR 생성
pnpm ship:check                   # 출고 게이트 검증 (커밋 전)
```

## Session start

1. `pnpm task:status` — 열린 task / manual-task 확인.
2. 작업 = task 파일부터 (`pnpm task:new`). 영향 화면의 현재 사양(`docs/specs/screens|components`)을 먼저 읽는다.
3. 구현 완료 → `/ship-task`. 커밋 · 푸시는 사용자 요청 시에만.
