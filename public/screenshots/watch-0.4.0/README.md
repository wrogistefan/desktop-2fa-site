# Watch 0.4.0 progress images

All material concerns synthetic accounts/fixed demonstration text. No secrets,
pairing codes, otpauth URIs or generated live TOTP values are included.

- `design-round.png`, `design-square.png`: browser captures of the approved HTML
  design proposal's Watch elements, from Watch tag v0.4.0,
  `docs/design/watch-v1/index.html`. They illustrate the visual direction and are
  explicitly labeled mockups on the site, not actual transfer/device screenshots.
- `native-card-round.png`, `native-card-square.png`: unchanged exports of the
  actual shared Compose account-card component from Watch's physical SM-L705F
  test fixture. Cropped components, not complete screens; digits are fixed sample
  text. The shape/density configuration is controlled by the fixture. A physical
  square watch was not tested.
- `transfer-lab-50-owner.png`: unchanged owner-provided Windows Transfer Lab
  screenshot of the first 50-account synthetic trial. It shows the confirmed
  49 added / 1 skipped result, not the later terminal errors also reported by the
  owner. Trial receiver commit: 8882bf5191a3808a8ad40f66ad8e6bfd7c999b6a, before the
  visual update. No AI redraw, count alteration or simulated success is used.

Watch release: https://github.com/wrogistefan/desktop-2fa-watch/releases/tag/v0.4.0
Source commit: 1f1d6a43a8eb46241f7b5dd892f5ce0e336ab3e4.
Paired evidence: `docs/testing/paired-transfer-attempt-2026-12-30.md` in that source.
Known termination problem: https://github.com/wrogistefan/desktop-2fa-watch/issues/114
Manual entry remains a deferred known issue; these images do not verify keyboard input:
https://github.com/wrogistefan/desktop-2fa-watch/issues/115
