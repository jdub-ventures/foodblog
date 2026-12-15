# Foodblog Project

This project covers a multi-writer food blog and its reusable recipe publishing
framework. It uses specialist agents with shared resources, workspaces,
Templates, and output.

## Structure

- `Agents/website-builder/` — builds and maintains the food blog website
- `Agents/qa-engineer/` — tests and checks every change
- `Agents/security-engineer/` — reviews every change for security and privacy
- `Agents/devops-engineer/` — builds and maintains build and deploy tooling (the user runs deploys)
- `.claude/` — Claude Code subagent definitions and permission rules for the agent team
- `scripts/` — build and deploy tooling (`scripts/deploy.sh`; see `Website/README.md`)
- `Website/` — source code for the blog (Astro static site + Sanity Studio; see `Website/README.md`)
- `Workspaces/` — active analysis, drafts, experiments, and temporary working material
- `Resources/docs/` — project documentation and source material (including the original brief)
- `Resources/photos/` — original food and author photos
- `Resources/prompts/` — reusable prompts
- `Templates/` — reusable project templates (e.g. the recipe template)
- `Output/` — finished or synthesized work produced by the project
- `Output/shared/` — durable information shared between agents (decisions, brand details)
- `Output/shared/guides/` — writer and editor guides

See `AGENTS.md` for project-wide instructions and agent coordination.
