@AGENTS.md

## Claude Code specifics

- UI/UX tasks: run the `/uiux-workflow` skill. It plans in tokens, builds with the
  `uiux-designer` agent and gets an independent read-only review from `uiux-reviewer`.
- Plan articles: run the `/artikel-writer` skill. It finds the missing files, writes them by `docs/content/POINTS.md` and
  publishes each finished week.
- The live design docs are at `/designsystem` (`src/views/DesignSystem.svelte`).
