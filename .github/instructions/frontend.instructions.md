---
applyTo: 'apps/desktop/src/**/*.{ts,tsx}'
---

- Use strict TypeScript and small feature-oriented React components.
- Keep UI state distinct from persisted project/edit state.
- Make controls keyboard accessible and expose loading, progress, empty, and error states.
- Avoid direct filesystem or shell access from the UI; use narrowly scoped Tauri commands.
