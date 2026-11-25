# Mentoring Web

Web application that connects junior developers with mentors.

## Workflow (AI-native SDLC)
intent → spec → plan → build → test → review. Artifacts live in `intent/<NNN-feature>/`.
Do not write code for a feature until its `spec.md` and `plan.md` exist.

## Layout
- `intent/`: intent, spec, and plan for each feature
- `src/`: application source (stack TBD)
- `tests/`: unit, integration, and e2e tests
- `evals/`: agent eval suites
- `ops/bands.yaml`: production control bands
- `docs/`: ADRs (`decisions/`) and postmortems

## Commands
TBD once the stack is chosen.

## Rules
- **Git is read-only for Claude.** Only run read-only git commands (`status`, `diff`, `log`, `show`, `blame`, `branch --list`). Never run `add`, `commit`, `push`, `init`, `checkout`, `switch`, `reset`, `restore`, `stash`, `merge`, `rebase`, `tag`, `rm`, `mv`, or `clean`. When the user asks, give them the commands to run themselves.
