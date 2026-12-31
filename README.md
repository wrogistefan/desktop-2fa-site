# desktop-2fa-site

Astro static site for [Desktop-2FA](https://desktop-2fa.org/).

## Release baseline

The site describes Desktop-2FA **1.0.0**, released 6 December 2026:
[tag v1.0.0](https://github.com/wrogistefan/desktop-2fa/releases/tag/v1.0.0),
commit `e53c5ad0cb6f796b601cb779b8593bb27575596f`.
Release URLs, version, date and published installer checksum live in
`src/data/release.ts`. The release API, installer/checksum URLs and PyPI 1.0.0
were checked on 6 December 2026. Installer bytes were not downloaded or executed
as part of the website update.

Windows desktop supports Windows 11 x64, with no Python installation required.
The ordinary unsigned setup EXE is downloaded directly from GitHub Releases;
no installer or candidate ZIP is hosted by this site. CLI/Textual remains a
separate Python-package installation for Windows, macOS and Linux.

The D2FA v1 vault format and cryptographic parameters have not changed. The
site distinguishes GUI QR import, encrypted backup/restore and five interface
languages from experimental Watch transfer, which is outside Windows v1.0.
Watch has a separately dated 0.4.0 experimental GitHub pre-release for synthetic
accounts, documented below; it does not establish a production Desktop transfer
feature or real-secret acceptance.

## Languages and routes

- English: `/`
- Polish: `/pl/`
- German: `/de/`
- Italian: `/it/`
- Japanese: `/ja/`

Each language has the landing page and ten documentation pages, including the
new Windows guide: 55 HTML pages total. Existing English documentation routes
remain available. The language switch retains the corresponding document.
Pages use trailing slashes consistently in links, canonical URLs and alternates.

On `/`, a small browser script selects the first supported language from
`navigator.languages` (including regional variants such as pl-PL), falling back
to English. A manually selected language is remembered in localStorage and takes
priority on later visits to `/`. Explicit localized URLs and documentation links
are never automatically redirected. Query strings and fragments are preserved.
Without JavaScript the root remains English and all language links still work.

`src/i18n/messages.ts` contains five required translations per entry. Shared
components render translated text as escaped Astro text. Site guides are
localized; full upstream reference links and the expandable version-pinned
upstream changelog are explicitly marked as English. Translations have not had
an independent native-speaker review.

`public/sitemap.xml` is a static XML file, copied unchanged to `dist/sitemap.xml`
during build. It preserves the pre-merge format: the standard sitemap namespace
and readable `url` entries with `loc`, `lastmod`, `changefreq` and `priority`.
It lists all 55 canonical URLs. Update it when adding/removing pages or changing
their content dates. Language alternates and x-default remain in each HTML head.
`public/robots.txt` keeps the production sitemap URL.

## Branding and screenshots

The new owner-supplied logo is used in header/footer, favicon and social metadata.
The existing colors, typography, grids, light/dark themes and two animations are
retained. Animation controls, theme controls and clipboard messages are localized.
Animation media still loads by theme, with deferred Watch loading, separate pause
controls, MP4 fallback and reduced-motion stills.

`public/screenshots/windows-v1/` contains actual source-run Qt GUI 1.0.0 captures
from the release repository, with synthetic accounts and a fixed clock. Their
files were compared with the tag. English screenshots are clearly identified;
Polish uses the available Polish account list. Captures demonstrate real forms,
not execution of the installer or completed QR decoding/restore. Historical
Textual 0.11.0 and Watch 0.3.0 images retain their separate labels/provenance.

## Watch 0.4.0 progress update (31 December 2026)

The active localized landing page now links the published synthetic-only
[Watch pre-release](https://github.com/wrogistefan/desktop-2fa-watch/releases/tag/v0.4.0).
`WatchProgress.astro` and `src/i18n/watch.ts` distinguish three sources: approved
design mockups, actual native Compose test-card renders and the owner's unchanged
Windows Transfer Lab screenshot. Image provenance is in
`public/screenshots/watch-0.4.0/README.md`.

The owner-run trial of 50 synthetic accounts reported 49 added / 1 skipped on
receiver commit 8882bf5, before the native visual update. Unexpected terminal
errors remain open in Watch #114. Manual service/account input stopping after
one letter on Samsung is separately documented in #115. The owner deferred
manual-entry investigation after two rejected private candidates; no 0.4.1 fix
is published. Automated input/flag tests are not presented as vendor touch-editor
acceptance. Current 0.4.0 JVM/device evidence is shown
separately, without claiming a new paired transfer, full acceptance, a physical
square-watch test or real-secret approval. The page links exact version-pinned
reports and explains manual Connect, separate approval and remaining limits.
The existing Desktop release/install/Store information is unchanged.

All five languages include the updated Watch summary and changelog transfer
paragraph. Only the five home and five changelog sitemap dates change. This work
is isolated on `content/watch-0.4.0-progress`, based on the owner's existing
`experiment/totp-branding` checkout; no remote push or production deployment is
performed. Dependencies reuse the existing local node_modules installation.
Current checks and local preview details are recorded in the local QA report;
earlier verification sections below are historical evidence, not this run.

## Development and local review

```sh
npm install
npm run check
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```

On Windows PowerShell with script execution disabled, use `npm.cmd`.
Preview: http://127.0.0.1:4321/ or http://127.0.0.1:4321/pl/.
`npm run dev -- --host 127.0.0.1` provides live reload while editing.
Builds use the checked-in changelog snapshot and need no GitHub content fetch.
Upload `dist/` manually through the existing deployment process. This update
does not deploy or change hosting configuration.

## Verification

- `npm.cmd run check`: no errors, warnings or hints.
- `npm.cmd run build`: 55 HTML pages and the copied static sitemap.
- Chrome browser checks: all 55 routes, lang/canonical/alternate metadata,
  schema version/language, sitemap and internal links/anchors.
- All five languages at 375px and 1440px in light/dark: no horizontal overflow;
  clipboard, theme cycling, animation pause/play, deferred Watch video and
  reduced motion checked. Japanese Windows guide also checked without JavaScript.
- QA scripts, screenshots and reports are local ignored files in `.preview-qa/`;
  browser tooling reuses the existing ignored `.local-tools/` installation.

These checks concern the website, not application security or installer acceptance.
Native Safari/Firefox, screen readers and independent translation review were
not performed. The source release records the application's own acceptance.

## Microsoft Store announcement (9 December 2026)

Microsoft Store is now the primary Windows download channel:
https://apps.microsoft.com/detail/9PJ2PJ2TS8K3
Native Store link: `ms-windows-store://pdp/?productid=9PJ2PJ2TS8K3`.
Availability was reported by the project owner; the Store listing could not be
independently rendered by the research tool. The app version in the listing was
not verified; the historical GitHub/PyPI 1.0.0 baseline remains unchanged.

All five languages include the launch news, Store links, and the distinction
between Store-signed MSIX packages and the unsigned historical GitHub EXE.
Microsoft documents Store signing at
https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msix/app-certification-process
Signing establishes package origin/integrity, not an application security audit.
No automatic vault migration or equivalence of install paths is promised.
This update is for local review only; production deployment is not performed.

Verification for this update: Astro check completed with 0 errors/warnings/hints;
build generated 60 pages. Headless Chrome checked 50 views (5 languages, home
and install/windows/security/changelog guides, at 375px and 1440px): HTTP 200,
Store links present, native Store link on each home page, no horizontal overflow.
Polish home/news screenshots are in the ignored .preview-qa/store-*.png files.
The Store protocol handler and actual Store installation were not executed.

Product labels, footer, general guides and SEO no longer present 1.0.0 as the
current Store version. General PyPI/release links are unversioned. Remaining
1.0.0 references identify the historical release, screenshots or the exact
unsigned GitHub EXE and its checksum; these are intentionally preserved.
