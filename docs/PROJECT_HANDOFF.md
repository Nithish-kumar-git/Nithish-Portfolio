# Nithish-Portfolio — project handoff

**Last updated: 21 December 2026.** Start here; the detailed design/content record is [PORTFOLIO_HANDOFF.md](PORTFOLIO_HANDOFF.md) (accurate to 27 Oct 2026 — its "Deployment state" table naming `9e4a469` is historical).

## 1. Summary

Static portfolio site: semantic HTML (`index.html`, `case-study.html`), CSS (`src/redesign.css`, `src/case-study.css`), vanilla JS (`src/main.js`, `src/case-study.js`), built with **Vite 8** and deployed on **Vercel** project `nithish-portfolio` (production branch `main`). Live: <https://nithish-portfolio-seven.vercel.app/>. No backend, no secrets.

## 2. State

| Item | Value |
|---|---|
| Production | [`e58c474`](https://github.com/Nithish-kumar-git/Nithish-Portfolio/commit/e58c474b06abacba77cea400ce3f7ac296039b53) (PR #1 merge, 16 Dec 2026) [V] |
| Completed | Oct 2026 interface refresh and content push; 16 Dec [PR #1](https://github.com/Nithish-kumar-git/Nithish-Portfolio/pull/1): Open Graph/social preview tags, removal of ~5,200 lines of dead CSS/JS and duplicate images |
| 21 Dec (branch `audit-fixes/2026-12-16`, not on `main`) | vite 8.1.6 → 8.1.7 (critical dev-server advisory GHSA-p4f5-76q4-ffq7; dev-only, the built site is unaffected); this handoff |
| Checks (21 Dec) | `npm audit` 0; `npm run build` OK |

## 3. Outstanding

1. Merge `audit-fixes/2026-12-16` → `main` (triggers a Vercel production build; output is unchanged apart from the toolchain).
2. Optional: run `npm run qa:visual` (Playwright) before major content changes.
3. Enable Dependabot alerts.

The site is otherwise considered frozen; content changes only when the CV changes.

## 4. Development

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # dist/
npm run qa:visual  # optional Playwright visual QA
```

## 5. Links

[PR #1](https://github.com/Nithish-kumar-git/Nithish-Portfolio/pull/1) · [MASTER_PROJECT_STATUS](https://github.com/Nithish-kumar-git/Nithish-kumar-git/blob/main/docs/MASTER_PROJECT_STATUS.md)
