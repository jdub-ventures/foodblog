@AGENTS.md

## The delivery pipeline (phase 1 agent team)

The main Claude Code session is the lead. "Send it through the delivery
pipeline" (or "the pipeline") means: run the full flow below. Every change to
the site or studio goes through it, in this order:

1. **website-builder** makes the change and its test (**devops-engineer**
   instead, for changes to `scripts/` and deploy tooling).
2. **qa-engineer** checks it. On Fail, send the report back to
   website-builder and repeat.
3. **security-engineer** reviews it. On Findings, send them back to
   website-builder, then repeat from step 2.
4. The lead commits the change on a new branch (never `main`), pushes the
   branch, and opens a pull request. The pull request description gives
   what changed, the QA result, and the security result.
5. Stop. The user reviews and merges the pull request on GitHub. Nobody
   pushes to `main`, force-pushes, merges, or deploys.

Start every task from an up-to-date `main` (`git pull` first).

The repository is public. Never commit anything that should not be seen by
anyone: secrets, `.env` files, private notes, or personal details.

Commands run from `Website/site/`: `npm run check`, `npm run test:all`,
`npm run dev` (http://localhost:4321).

### Pipeline task list

Every pipeline run starts by creating a task list with one item per stage:
**Build**, **QA**, **Security**, **Pull request**. Mark each stage in
progress when it starts and done when it passes. When QA or Security sends
work back, add a **Rework** item (for example "Rework: QA findings") and
mark it in progress, so the loop is visible. Mark it done when
website-builder finishes the fix, then re-run QA, and then Security, as in
the pipeline above.
