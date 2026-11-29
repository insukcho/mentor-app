# Mentoring Web

A web application that connects junior developers with mentors.

This repo follows the [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook).
Each stage of work ends with a committed file, and the next stage starts by reading that file.
This guide explains where each file goes and when to write it.

---

## The workflow at a glance

```
 Plan          Design        Build                 Test             Deploy          Maintain
 intent.md  →  spec.md   →   plan.md + src/   →    tests/, evals/ → REVIEW.md + PR → ops/bands.yaml
    ▲                                                                                    │
    └──────────── incidents and breaches become a new intent.md ─────────────────────────┘
```

| Stage    | What you write                         | Where                                     |
|----------|----------------------------------------|-------------------------------------------|
| Plan     | `intent.md`: the problem and the desired outcome | `intent/<NNN-feature>/`         |
| Design   | `spec.md`: requirements and design     | `intent/<NNN-feature>/`                   |
| Build    | `plan.md`, then the code               | `intent/<NNN-feature>/`, `src/`           |
| Test     | Tests and agent evals                  | `tests/`, `evals/`                        |
| Deploy   | Pull request, reviewed against `REVIEW.md` | `REVIEW.md`, `.github/workflows/`     |
| Maintain | Thresholds, postmortems, new intents   | `ops/bands.yaml`, `docs/postmortems/`     |

**Rule:** don't write code for a feature until its `spec.md` and `plan.md` exist.

---

## Folder map

```
mentoring-web/
├── README.md               # This guide
├── CLAUDE.md               # Project guide Claude reads every session (keep it under a page)
├── REVIEW.md               # Checklist every PR is reviewed against
│
├── intent/                 # One folder per feature: intent → spec → plan
│   ├── _template/          #   Copy this to start a new feature
│   └── 000-product/        #   Whole-product vision and spec
│
├── src/                    # Application source code (stack TBD)
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── evals/                  # Agent eval suites (*.json + check.sh), run in CI
│
├── ops/bands.yaml          # Production thresholds; a breach triggers a new intent
├── docs/
│   ├── decisions/          # Architecture Decision Records (ADRs)
│   └── postmortems/        # Incident write-ups and lessons learned
│
├── .claude/
│   ├── settings.json       # Shared Claude Code settings (permissions, hooks)
│   ├── skills/<name>/SKILL.md   # Team skills, versioned with the code
│   ├── agents/<name>.md    # Subagent definitions (e.g. verifier.md)
│   └── hooks/              # Hook scripts (e.g. a production gate)
└── .github/workflows/      # CI pipelines
```

---

## How to add a feature

### 1. Plan: write the intent
```bash
cp -r intent/_template intent/001-mentor-matching
```
Fill in `intent.md`: the problem, the proposed outcome, who and what it affects, constraints, and open questions.
Keep it short. It's a proto-spec, not a design.
Number features in order (`001-`, `002-`, …) and use a short kebab-case name.

### 2. Design: write the spec
Once the intent is agreed, write `spec.md` in the same folder: requirements, user flows, data model, APIs, acceptance criteria, and what's out of scope.
Claude can draft it from `intent.md`. You review and edit it.

### 3. Build: write the plan, then the code
`plan.md` has four sections:
- **Files that change**
- **Order of work**
- **Risks**
- **Proof**: how you'll show it works (tests, screenshots, metrics)

Once the plan is approved, implement it in `src/`.
If the implementation departs from the plan, update `plan.md` in the same commit.

### 4. Test
- Put tests in `tests/unit`, `tests/integration` or `tests/e2e`, and name them after the feature they cover.
- If Claude handles a task repeatedly, add an eval to `evals/` so CI catches regressions.

### 5. Deploy: review
Open a PR that links the feature folder. Reviewers, human or agent, check it against [REVIEW.md](REVIEW.md).

### 6. Maintain
- Add production thresholds (latency, error rates, and so on) to `ops/bands.yaml`.
- After an incident, write it up in `docs/postmortems/`, then open a new `intent/<NNN-…>/intent.md` for the fix.
  If Claude caused it, add an eval or a `CLAUDE.md` rule so it doesn't happen again.

---

## Where does this go?

| I want to…                                     | Put it in                          |
|------------------------------------------------|------------------------------------|
| Describe the whole product                     | `intent/000-product/`              |
| Propose a new feature or change                | `intent/<NNN-feature>/intent.md`   |
| Record a technical choice (e.g. "why Postgres")| `docs/decisions/NNNN-title.md`     |
| Teach Claude a project convention              | `CLAUDE.md` (one line)             |
| Give Claude a reusable procedure               | `.claude/skills/<name>/SKILL.md`   |
| Block a risky action automatically             | `.claude/hooks/` + `.claude/settings.json` |
| Change what reviewers check                    | `REVIEW.md`                        |

---

## Working with Claude Code

- Claude reads `CLAUDE.md` at the start of every session. Keep it short and accurate.
  If Claude makes the same mistake twice, add a one-line correction there.
- Point Claude at the feature folder: *"Read `intent/001-mentor-matching/spec.md` and draft `plan.md`."*
- **Git is read-only for Claude.** It may run `git status`, `diff` and `log`, but it never stages, commits or pushes.
  When you ask, it gives you the commands to run yourself. `.claude/settings.json` enforces this.
- Put personal settings in `.claude/settings.local.json`. Git ignores that file.
