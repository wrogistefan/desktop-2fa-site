# desktop-2fa-site

Astro-based landing page for [desktop-2fa](https://github.com/wrogistefan/desktop-2fa).

## Development

```bash
npm install
npm run dev
```

The changelog page fetches `CHANGELOG.md` from the
[desktop-2fa repository](https://github.com/wrogistefan/desktop-2fa) during
`npm run build`, so a build requires network access to GitHub.

## Content baseline

The site describes Desktop-2FA 0.11.0 (v0.11.0, commit
6457b420213f9bdc11fa5902b3bad5dc1792a75d) and Watch 0.3.0 (v0.3.0,
commit 187f8216510f6ebbb7806fe74db171d3f75975fe).

The desktop Textual UI is available now. Watch is a standalone development MVP;
selected-account transfer has a proposed contract but no transport/receiver/UI.
Its interoperability evidence pins Desktop 0.10.0, not 0.11.0. Paid Watch
positioning is planned, with no store-launch claim.

Selected synthetic terminal captures are in public/screenshots/textual-ui/;
Watch emulator images are in public/screenshots/watch-0.3.0/. Each directory
includes provenance notes. Historical CLI 0.10.0 assets remain unchanged.
Run npm run check and npm run build before reviewing the generated dist/.
This update does not deploy to Cloudflare.

## Branding preview (2026-11-29)

The header and footer share the small underlined monospace 2FA wordmark.
`BrandAnimation.astro` handles theme-aware original media, independent pause,
MP4 fallback, reduced-motion PNGs and deferred Watch loading. Asset provenance
is recorded in `public/branding/README.md`. Real application screenshots remain.
`ThemeInit.astro` applies the saved theme before media selection.

Development status is recorded separately from released features in
`Roadmap.astro`: Desktop release 0.11.0 and Watch development milestone 0.3.0.
The unreleased Desktop and Watch transfer work is described using pinned
upstream sources linked from that section. Transfer remains unavailable.

Local review: `npm run dev -- --host 127.0.0.1`, then open
http://127.0.0.1:4321/. Production output: `npm run build` produces `dist/`;
upload that directory manually to Cloudflare. No deployment is performed.

Validation: `npm run check`, `npm run build`; Chrome at 375px and 1440px,
light/dark, both pause controls, clipboard, internal links, reduced motion,
initial saved-theme selection, auto theme changes and forced MP4 playback.
Watch requests are deferred until the section approaches the viewport. There
is no existing test script in package.json. Local browser scripts, screenshots
and JSON reports are kept in ignored `.preview-qa/`; tools in `.local-tools/`.
Browser coverage is Chrome only; forced MP4 checks do not replace native
Safari/Firefox testing. The private reference preview could not be accessed;
implementation follows the owner's written specification and original media.
