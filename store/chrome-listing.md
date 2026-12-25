# Chrome Web Store listing

Copy-paste source for the Chrome Web Store Developer Dashboard. Nothing here ships in the
extension. Submit at <https://chrome.google.com/webstore/devconsole>, upload
`dist/tab-marshal-<version>-chromium.zip`, built with `npm run package`.

---

## Store listing tab

### Title

*Max 45 characters.*

    Tab Marshal

### Summary

*Max 132 characters — shorter than AMO's limit, so this is trimmed further.*

    Sort and auto-group tabs by domain, URL or regex. Find duplicates, and reload tabs in bulk.

### Description

Same body copy as `store/amo-listing.md`'s **Description** section (SORTING / TAB GROUPS /
SELECTING / AUTO-GROUP / DUPLICATES / RELOAD / EXTRAS / PRIVACY) — the Chrome Web Store has no
separate character limit worth trimming for. CWS accepts plain paragraphs the same way AMO does.

**Drop the ZEN SPACES paragraph.** Zen is a Firefox fork, and the rule it describes — never act on a
hidden tab — has nothing to act on in Chrome, which has no API for hiding tabs. The behaviour still
ships in this build; it is the listing copy that would only confuse a Chrome reader.

**Change "the tab's own right-click menu" to "the toolbar icon's right-click menu"** in the SELECTING
section. Only Firefox lets an extension add to the tab's menu.

### Category

**Productivity**

### Language

English (United States)

### Screenshots

Same source images as AMO (`store/screenshots/`), but CWS wants **1280x800 or 640x400**, not
2560x1600 — resize on export rather than reusing the AMO-sized files directly. At least one
required, up to five recommended. Same running order and captions as the AMO listing's table.

### Promotional images

Optional. Skip unless the listing is later pushed as a featured/promoted extension.

---

## Privacy practices tab

CWS requires this tab to be filled in even when the answer to every question is "no" — leaving it
blank blocks submission.

### Single purpose

*One or two sentences. CWS rejects listings whose permissions don't map to a clearly stated single
purpose — Tab Marshal's permissions cover several tab-management actions, so state the umbrella
purpose plainly.*

    Tab Marshal helps users manage large numbers of open tabs — sorting, grouping, selecting,
    deduplicating and reloading them — entirely within the browser's own tab strip.

### Permission justifications

*Required, one justification per permission requested in `manifest.json`.*

| Permission | Justification |
| --- | --- |
| `tabs` | Core to the extension's purpose: read each tab's URL, title and state to sort, filter, select and reload tabs, and move/close tabs the user asks it to act on. |
| `tabGroups` | Read existing tab groups so sorting can keep them contiguous, and create/name/colour tab groups for the Auto-group feature. |
| `storage` | Persist the user's sort options, Auto-group rules, duplicate-match settings and chosen theme, and hold a one-shot undo snapshot in session storage. |
| `contextMenus` | Adds the equivalent actions to the toolbar icon's right-click menu, so they don't require opening the popup. |

### Are you using remote code?

**No.** The extension ships only the ES modules in `src/`; nothing is fetched and evaluated at
runtime.

### Data usage

Answer **no** to every category CWS asks about (personally identifiable information, health info,
financial info, authentication info, personal communications, location, web history, user
activity, website content) — the extension reads tab metadata locally to act on it and transmits
none of it anywhere. See `PRIVACY.md` for the full statement.

### Privacy policy URL

    https://github.com/elpapimango/tab-marshal/blob/main/PRIVACY.md

### Certification

Check "I certify that this extension does not sell or transfer user data..." — true, since nothing
is collected in the first place.

---

## Version notes (1.7.0)

**The Chrome Web Store has no release-notes field.** Neither the listing nor the update flow shows
per-version notes to users; Google's own guidance is to fold an update log into the detailed
description if you want one.

1.7.0 is visible on Chrome: each of the two sort keys now has its own order, and Last
accessed offers chronological and reverse chronological. No new permissions.

---

## Test instructions

Its own step in the dashboard, alongside the privacy fields, and the only reviewer-facing field CWS
offers. Same content as AMO's reviewer notes, plus what changed in this version:

    The source is plain ES modules, unminified and dependency-free. The uploaded zip matches the
    repository at the tagged commit except for manifest.json, where the packaging script removes
    background.scripts, a key only Firefox uses.

    Changes in 1.7.0, all within the existing permissions and using no new APIs. The sort panel has a
    second "Order by" list for the "Then by" key, stored as one new boolean setting
    (secondaryDescending, default false, which is the previous behaviour). The labels of both order
    lists change to chronological wording when the key is Last accessed.
