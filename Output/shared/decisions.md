# Decisions

| Date | Decision |
|---|---|
| 2026-11-30 | Content management: Sanity (hosted CMS) for the most user-friendly writing experience across multiple writers. |
| 2026-11-30 | Pilot on Sanity Free plan: 1 contributor + 1 admin/editor (project owner). Free has only Administrator/Viewer roles, so review is a soft gate in Studio (Publish hidden for non-editors, "Ready for review" status). Move to Growth ($15/seat/month) for hard Contributor/Editor permissions when more writers join. |
| 2026-11-30 | Site: Astro static generation, rebuilt when the editor publishes. |
| 2026-11-30 | Code hosted in GitHub; single repository for the whole project. |
| 2026-12-04 | Blog name: "Breakfast In the Morning". Sample recipes replaced with Roasted Delicata Squash Pasta (adapted from Karen Tedesco, Familystyle Food) and Harvest Moon Kale Caesar Salad (adapted from Renee Byrd, Will Frolic for Food). Adapted recipes credit and link the original via the recipe's "Original source" field; headnotes and steps are written in our own words, original photos and nutrition are not reused. |
| 2026-12-04 | Added Baking category with Easy Homemade Bread (adapted from Lauren Allen, Tastes Better From Scratch) and Protein Cottage Cheese Pancakes (adapted from Taralynn McNitt, Simply Taralynn). Every recipe has a story: an opening above the hero photo (2 paragraphs) and the main story below it (3 paragraphs), Lorem Ipsum for now. Recipe pages have a right sidebar with an "I'm …" author intro and a "Stay Updated" sign-up box; the sign-up only collects emails once an email provider's form URL is set in Site settings (none chosen yet). |
| 2026-12-08 | Agent team, phase 1: Website Builder acts as developer; added QA Engineer and Security Engineer. Every change goes builder → QA → security, then the lead session pushes a branch and opens a pull request; the user reviews and merges on GitHub. Run as Claude Code subagents (`.claude/agents/`); no pushing to `main`, force-pushing, merging, deploying, or reading `.env` files (`.claude/settings.json`). |
| 2026-12-08 | Made the GitHub repository public, so `main` can be protected (required pull requests) on GitHub Free. UI, DevOps and SRE roles come in phase 2. |
