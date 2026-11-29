# Mentoring Web

주니어 개발자와 멘토를 연결하는 웹 애플리케이션.

## 워크플로 (AI-native SDLC)
intent → spec → plan → build → test → review. 산출물은 `intent/<NNN-feature>/`에 둔다.
기능의 `spec.md`와 `plan.md`가 존재하기 전에는 그 기능의 코드를 작성하지 않는다.

## 구조
- `intent/`: 기능별 intent, spec, plan
- `src/`: 애플리케이션 소스 (스택 미정)
- `tests/`: 단위, 통합, e2e 테스트
- `evals/`: 에이전트 eval 스위트
- `ops/bands.yaml`: 프로덕션 관리 기준선
- `docs/`: ADR(`decisions/`)과 포스트모템

## 명령어
스택이 정해지면 작성한다.

## 규칙
- **Claude에게 git은 읽기 전용이다.** 읽기 전용 git 명령(`status`, `diff`, `log`, `show`, `blame`, `branch --list`)만 실행한다. `add`, `commit`, `push`, `init`, `checkout`, `switch`, `reset`, `restore`, `stash`, `merge`, `rebase`, `tag`, `rm`, `mv`, `clean`은 절대 실행하지 않는다. 사용자가 요청하면 사용자가 직접 실행할 명령을 알려준다.
