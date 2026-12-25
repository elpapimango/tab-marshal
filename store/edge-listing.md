# Microsoft Edge Add-ons listing

Copy-paste source for Microsoft Partner Center. Nothing here ships in the extension. Submit at
<https://partner.microsoft.com/dashboard/microsoftedge/overview>, upload
`dist/tab-marshal-<version>-chromium.zip`, built with `npm run package`. It is the same file the Chrome
Web Store takes. Do not upload the Firefox zip: Partner Center rejects its `background.scripts` key.

---

## Availability

### Category

**Productivity**

### Store listing languages

English (United States) — add more only if the description is translated too.

---

## Properties tab

### Privacy policy URL

    https://github.com/elpapimango/tab-marshal/blob/main/PRIVACY.md

### Website (optional)

    https://github.com/elpapimango/tab-marshal

### Support contact

    https://github.com/elpapimango/tab-marshal/issues

### Single purpose description

Same text as `store/chrome-listing.md`'s **Single purpose** section — Partner Center asks the same
question in different wording ("What does your extension do?"):

    Tab Marshal helps users manage large numbers of open tabs — sorting, grouping, selecting,
    deduplicating and reloading them — entirely within the browser's own tab strip.

---

## Store listings tab

### Name

*Read-only in Partner Center — populated from `name` in manifest.json.*

    Tab Marshal

### Short description

*Also read-only: Partner Center fills it from `description` in manifest.json, so changing it means
editing the manifest and re-uploading the package, not typing in this field. Already matches.*

    Sort and auto-group tabs by domain, URL, title or regex. Find and close duplicates, prevent new ones, and reload in bulk.

### Description

Same body copy as `store/amo-listing.md`'s **Description** section, minus the ZEN SPACES paragraph —
Edge, like Chrome, has no API for hiding tabs, so that paragraph describes nothing an Edge user can
see (the behaviour still ships in this build). Partner Center has no separate length limit worth
trimming for.

In the SELECTING section, change "the tab's own right-click menu" to "the toolbar icon's right-click
menu": only Firefox lets an extension add to the tab's menu.

### Category

**Productivity**

### Screenshots

Same source as the Chrome listing — 1280x800 (Partner Center also accepts 640x480), up to six
images rather than Chrome's five, same order and captions as `store/amo-listing.md`'s table. Edge
additionally accepts a 440x280 small tile and a 1400x560 large tile; skip both unless the listing is
later pushed as featured.

### Search terms

    tab management, sort tabs, tab groups, auto-group, duplicate tabs, productivity

---

## Age ratings tab

Microsoft-specific step neither AMO nor CWS has — Partner Center will not let a listing go live
without an age rating. Complete the IARC questionnaire; Tab Marshal has no content of its own, no
user-generated content, no ads, and no data collection, so it should clear the lowest rating tier
(**3+ / Everyone**) on every question.

---

## Version notes (1.7.0)

**Partner Center has no release-notes field either.** The submission is Packages / Availability /
Properties / Privacy / Store listings / Age ratings, and none of them take per-version notes.

1.7.0 is visible on Edge: each of the two sort keys now has its own order, and Last
accessed offers chronological and reverse chronological. No new permissions.

What Partner Center does have is **Notes for certification**, and Microsoft explicitly asks that an
update include "information about the changes made to the extension" there. The paragraph below
carries it.

---

## Notes for certification

Optional text box on the **Submit your extension** page, reached from the **Publish** button. Same
content as the other two listings, plus what changed in this version:

    The source is plain ES modules, unminified and dependency-free. The uploaded zip matches the
    repository at the tagged commit except for manifest.json, where the packaging script removes
    background.scripts, a key only Firefox uses.

    Changes in 1.7.0, all within the existing permissions and using no new APIs. The sort panel has a
    second "Order by" list for the "Then by" key, stored as one new boolean setting
    (secondaryDescending, default false, which is the previous behaviour). The labels of both order
    lists change to chronological wording when the key is Last accessed.
