# TODO

Known work, deliberately not done. Nothing here is blocking and nothing is user-visible.

Last reviewed: 2026-12-25, at 1.7.1.

## Before the 1.7.1 store submission

- [ ] **Upload the 1.7.1 zips**: `-firefox` to AMO, `-chromium` to the Chrome Web Store and Partner
      Center. The
      release notes and the reviewer / certification text are written in `store/`.

## Still deferred

- [ ] **The badge can stick.** `flashBadge` in `src/background.js:390` clears itself with
      `setTimeout(…, 1800)`. If Chromium evicts the service worker inside that window the badge stays
      until the next action. The fix is `chrome.alarms`, which costs a permission for a cosmetic bug —
      probably not worth it, but this is why the behaviour exists. **No new permissions** is an
      invariant (see CLAUDE.md), so this stays undone until that trade-off is revisited on purpose.

## Considered and rejected

Kept here so they are not re-litigated.

- **Chromium's `_favicon/` endpoint** would serve list icons from the browser's own cache with no
  request at all, but it needs a `favicon` permission Firefox rejects as invalid — a warning on every
  Firefox install. The shared cookieless path is the better trade.
- **Dropping remote favicons entirely** in favour of monograms everywhere would make PRIVACY.md
  absolute ("no network requests", full stop), but loses the real icons. The current hybrid keeps
  icons where a host permits an anonymous request.
- **Detecting Zen** to decide whether to skip hidden tabs. Zen's workspace controller
  (`nsZenWorkspaces`) is browser-chrome code no WebExtension can reach, and the hidden-tab rule needs
  no detection to be correct. `isZen()` exists only to show a hint in the UI.
