# Watch 0.4.0 website update verification

Local review only. No push or Cloudflare deployment was performed.

## Evidence and scope

- Published Watch source: `1f1d6a43a8eb46241f7b5dd892f5ce0e336ab3e4`, tag `v0.4.0`, experimental synthetic-only receiver pre-release.
- Earlier owner-confirmed paired trial: `8882bf5191a3808a8ad40f66ad8e6bfd7c999b6a`; 50 synthetic accounts, 49 added and 1 skipped. This trial predates the visual update.
- Approved round/square design captures are labeled mockups. Native Compose component exports use fixed sample digits; no physical square-watch test is claimed.
- Terminal errors remain open in Watch issue #114. Samsung manual entry stopping after one character remains open in #115. Two private candidates failed owner tests; no 0.4.1 fix was published. Investigation was deferred by the owner.
- All five languages show the release, provenance, limitations and issue links. Desktop distribution links remain unchanged.

## Executed checks

- `npm.cmd run check`: 60 source files, 0 errors, 0 warnings, 0 hints.
- `npm.cmd run build`: 60 pages built.
- Local Playwright/Chrome verification: 60 routes returned HTTP 200; 30 views (five languages, widths 320/375/1440, light/dark) passed with no findings or script errors.
- Browser checks covered language/canonical metadata, local links and anchors, sitemap, image loading, horizontal overflow, result counts, statistics alignment, release links and both known issues.
- Polish desktop dark and mobile light views were visually inspected.
- `git diff --check`: passed.

Local QA scripts, screenshots and logs are ignored under `.preview-qa/`.
Native Safari/Firefox, screen readers and independent translation review were not tested.
Website checks do not establish application security or replace physical transfer acceptance.

Preview: `http://127.0.0.1:4324/pl/#watch`.
