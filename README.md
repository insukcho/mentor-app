# Mentoring Web

주니어 개발자와 멘토를 연결하는 웹 애플리케이션.

이 저장소는 [AI-native SDLC 플레이북](https://claude.com/resources/articles/the-ai-native-sdlc-playbook)을 따른다.
각 작업 단계는 커밋된 파일로 끝나고, 다음 단계는 그 파일을 읽는 것으로 시작한다.
이 가이드는 각 파일을 어디에 두고 언제 작성하는지 설명한다.

---

## 워크플로 한눈에 보기

```
 계획          설계          구현                  테스트           배포            유지보수
 intent.md  →  spec.md   →   plan.md + src/   →    tests/, evals/ → REVIEW.md + PR → ops/bands.yaml
    ▲                                                                                    │
    └──────────── 장애와 기준선 위반은 새로운 intent.md가 된다 ─────────────────────────┘
```

| 단계     | 작성할 것                              | 위치                                      |
|----------|----------------------------------------|-------------------------------------------|
| 계획     | `intent.md`: 문제와 원하는 결과        | `intent/<NNN-feature>/`                   |
| 설계     | `spec.md`: 요구사항과 설계             | `intent/<NNN-feature>/`                   |
| 구현     | `plan.md`, 그다음 코드                 | `intent/<NNN-feature>/`, `src/`           |
| 테스트   | 테스트와 에이전트 eval                 | `tests/`, `evals/`                        |
| 배포     | 풀 리퀘스트, `REVIEW.md` 기준으로 리뷰 | `REVIEW.md`, `.github/workflows/`         |
| 유지보수 | 기준선, 포스트모템, 새 intent          | `ops/bands.yaml`, `docs/postmortems/`     |

**규칙:** 기능의 `spec.md`와 `plan.md`가 존재하기 전에는 그 기능의 코드를 작성하지 않는다.

---

## 폴더 구조

```
mentoring-web/
├── README.md               # 이 가이드
├── CLAUDE.md               # Claude가 매 세션 읽는 프로젝트 가이드 (한 페이지 이내로 유지)
├── REVIEW.md               # 모든 PR을 검토하는 기준 체크리스트
│
├── intent/                 # 기능별 폴더 하나: intent → spec → plan
│   ├── _template/          #   새 기능을 시작할 때 복사해서 사용
│   └── 000-product/        #   제품 전체의 비전과 스펙
│
├── src/                    # 애플리케이션 소스 코드 (스택 미정)
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── evals/                  # 에이전트 eval 스위트 (*.json + check.sh), CI에서 실행
│
├── ops/bands.yaml          # 프로덕션 기준선. 위반하면 새 intent를 만든다
├── docs/
│   ├── decisions/          # 아키텍처 결정 기록(ADR)
│   └── postmortems/        # 장애 기록과 교훈
│
├── .claude/
│   ├── settings.json       # 공유 Claude Code 설정 (권한, 훅)
│   ├── skills/<name>/SKILL.md   # 팀 스킬, 코드와 함께 버전 관리
│   ├── agents/<name>.md    # 서브에이전트 정의 (예: verifier.md)
│   └── hooks/              # 훅 스크립트 (예: 프로덕션 게이트)
└── .github/workflows/      # CI 파이프라인
```

---

## 기능 추가 방법

### 1. 계획: intent 작성
```bash
cp -r intent/_template intent/001-mentor-matching
```
`intent.md`를 채운다: 문제, 제안하는 결과, 영향받는 사람과 대상, 제약 조건, 열린 질문.
짧게 쓴다. 설계가 아니라 스펙의 초안이다.
기능은 순서대로 번호(`001-`, `002-`, …)를 붙이고 짧은 kebab-case 이름을 쓴다.

### 2. 설계: spec 작성
intent에 합의하면 같은 폴더에 `spec.md`를 작성한다: 요구사항, 사용자 흐름, 데이터 모델, API, 인수 기준, 범위 밖 항목.
Claude가 `intent.md`를 바탕으로 초안을 쓸 수 있다. 사람이 검토하고 수정한다.

### 3. 구현: plan 작성 후 코드 작성
`plan.md`는 네 섹션으로 구성된다:
- **변경할 파일**
- **작업 순서**
- **위험 요소**
- **Proof**: 동작을 증명하는 방법 (테스트, 스크린샷, 지표)

plan이 승인되면 `src/`에 구현한다.
구현이 plan에서 벗어나면 같은 커밋에서 `plan.md`도 갱신한다.

### 4. 테스트
- 테스트는 `tests/unit`, `tests/integration`, `tests/e2e`에 두고, 검증하는 기능의 이름을 따라 짓는다.
- Claude가 같은 작업을 반복해서 처리한다면 `evals/`에 eval을 추가해 CI가 회귀를 잡도록 한다.

### 5. 배포: 리뷰
기능 폴더를 링크한 PR을 연다. 사람이든 에이전트든 리뷰어는 [REVIEW.md](REVIEW.md) 기준으로 검토한다.

### 6. 유지보수
- 프로덕션 기준선(지연 시간, 에러율 등)을 `ops/bands.yaml`에 추가한다.
- 장애가 나면 `docs/postmortems/`에 기록하고, 수정을 위해 새 `intent/<NNN-…>/intent.md`를 연다.
  Claude가 원인이었다면 재발하지 않도록 eval이나 `CLAUDE.md` 규칙을 추가한다.

---

## 이건 어디에 두나요?

| 하고 싶은 일                                   | 둘 곳                              |
|------------------------------------------------|------------------------------------|
| 제품 전체를 설명한다                           | `intent/000-product/`              |
| 새 기능이나 변경을 제안한다                    | `intent/<NNN-feature>/intent.md`   |
| 기술 선택을 기록한다 (예: "왜 Postgres인가")   | `docs/decisions/NNNN-title.md`     |
| Claude에게 프로젝트 규칙을 알려준다            | `CLAUDE.md` (한 줄)                |
| Claude에게 재사용할 절차를 준다                | `.claude/skills/<name>/SKILL.md`   |
| 위험한 작업을 자동으로 막는다                  | `.claude/hooks/` + `.claude/settings.json` |
| 리뷰어가 확인할 항목을 바꾼다                  | `REVIEW.md`                        |

---

## Claude Code와 함께 작업하기

- Claude는 매 세션 시작 시 `CLAUDE.md`를 읽는다. 짧고 정확하게 유지한다.
  Claude가 같은 실수를 두 번 하면 한 줄짜리 교정 문구를 추가한다.
- Claude에게 기능 폴더를 알려준다: *"`intent/001-mentor-matching/spec.md`를 읽고 `plan.md` 초안을 작성해줘."*
- **Claude에게 git은 읽기 전용이다.** `git status`, `diff`, `log`는 실행할 수 있지만 stage, commit, push는 절대 하지 않는다.
  요청하면 사용자가 직접 실행할 명령을 알려준다. `.claude/settings.json`이 이를 강제한다.
- 개인 설정은 `.claude/settings.local.json`에 둔다. git은 이 파일을 무시한다.
