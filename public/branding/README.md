# Branding media provenance

Original media supplied by the project owner on 2026-11-29:

- `Desktop-2FA-hero-animations.zip`: only `living-totp-{dark,light}.{webm,mp4}` retained.
- `Desktop-to-Watch-refined.zip`: `desktop-to-watch-refined-{dark,light}.{webm,mp4}` retained.

Video files are byte-for-byte copies. All are 960 × 720 (4:3), without audio.
WebM contains an alpha channel. MP4 is opaque and uses a CSS edge mask in
`BrandAnimation.astro` / `global.css` to blend into the page background.

Transparent PNG stills were decoded from the original WebM using FFmpeg's
`libvpx-vp9` decoder with RGBA output: hero at 3 seconds; Watch at 6.5 seconds,
where the sample code is readable on the watch after transfer. These are
concept illustrations using sample codes, not application screenshots.

Only the current theme is selected. The Watch media is deferred with a
400px IntersectionObserver margin. Reduced-motion mode uses PNG only and
removes video sources. Each animation keeps its own user pause state.
