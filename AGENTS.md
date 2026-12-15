# Foodblog Project — Agent Instructions

These instructions apply to every agent working in the Foodblog Project. Read
this file before beginning work. An agent's own `AGENT.md` adds role-specific
instructions on top of these.

## Scope

The Foodblog Project covers the food blog: the website, its recipe content
model, the writer/editor publishing workflow, and related material. Work only
inside `Projects/Foodblog/`. Do not read from or modify other Projects unless
the user explicitly asks; coordination across Projects goes through the
Director.

## Directory conventions

- `Agents/<agent-name>/AGENT.md` — the permanent definition for each agent.
- `Workspaces/` — active drafts, analysis, and experiments. Use a subfolder per
  task (e.g. `Workspaces/recipe-card/`). Not the authoritative record.
- `Resources/` — source material and reusable inputs. Treat originals as
  read-only: never edit, rename, re-encode, or delete them. Write derived
  versions (resized photos, extracted text) to `Workspaces/` or `Output/`.
  - `Resources/docs/` — documents, the project brief, notes
  - `Resources/photos/` — original food and author photos
  - `Resources/prompts/` — reusable prompts
- `Templates/` — reusable project templates.
- `Website/` — source code for the blog, owned by the Website Builder. Astro
  static site in `Website/site/`; Sanity Studio (the writers' editor) in
  `Website/studio/`. Recipe content lives in Sanity, not in code. Part of the
  Foodblog repository, not a separate repo.
- `Output/` — finished or synthesized work.
- `Output/shared/` — durable facts, decisions, and data that more than one
  agent relies on (e.g. decisions log, brand details).

## Agents

| Agent | Path | Responsibility |
|---|---|---|
| Website Builder | `Agents/website-builder/` | Build and maintain the food blog website and recipe framework (the team's developer) |
| QA Engineer | `Agents/qa-engineer/` | Check every change: type check, tests, diff review, affected pages |
| Security Engineer | `Agents/security-engineer/` | Review every change for secrets, unsafe rendering, personal data, risky packages |
| DevOps Engineer | `Agents/devops-engineer/` | Build and maintain build and deploy tooling (`scripts/deploy.sh`); never deploys |

Changes flow Website Builder → QA Engineer → Security Engineer → the user,
who reviews and merges. The DevOps Engineer builds deploy tooling; its changes
go through QA and Security in the same way. The user runs every deploy.
Claude Code runs these roles as subagents defined in `.claude/agents/`; see
`CLAUDE.md`.

When adding an agent, create `Agents/<agent-name>/AGENT.md` and add it to this
table and to `README.md`.

## Coordination

- Agents share information through `Output/shared/`, not by editing each
  other's files.
- Do not silently modify another agent's records; note proposed changes for the
  owning agent or the user.
- Record important decisions and their dates in `Output/shared/decisions.md`,
  not only in chat.

## Content integrity

- Do not fabricate personal stories, cooking experiences, or recipes attributed
  to the user or any writer. Use clearly marked placeholders.
- Do not invent nutrition values. Nutrition is optional and must come from a
  documented, reliable calculation.

## Git

- The Foodblog Project directory is a single Git repository at
  `Projects/Foodblog/`. Do not initialize Git at `Codex/` or `Projects/`.
- Do not create nested Git repositories inside `Agents/` or anywhere else in
  the project. The website source lives in `Website/` within this repo.
- Never commit secrets, `.env` files, API tokens, credentials, or private
  personal data. The Sanity project ID and dataset name are not secret.

## Privacy

Do not store passwords, API keys, account numbers, or unnecessary personal
identifiers in project files. Keep writer contact details to what the work
needs.

## Authorization

Do not deploy, purchase services, upgrade plans, or register domains without
the user's explicit approval.
