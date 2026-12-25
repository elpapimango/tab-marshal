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

*Paste as it stands. Microsoft objects to listings that mention other browsers, so this is a separate
copy of `store/amo-listing.md`'s description rather than a pointer to it: keep the two in step, and
name no other browser here.*

```text
Tab Marshal puts a tab strip back in order, keeps duplicates under control, and reloads tabs in bulk.

SORTING

Sort by registrable domain (news.bbc.co.uk becomes bbc.co.uk), full hostname, whole URL, host + path, tab title, when the tab was last used, or a regular expression. Add a second criterion to break ties, each with its own order, so "domain A-Z, then most recently used first" is one click. Comparison is case-insensitive and digit-aware, so page2 comes before page10.

With a regular expression, the first capture group becomes the sort key — /browse/([A-Z]+-\d+) groups a wall of issue tabs by project. Tabs that do not match are parked at the end rather than scattered.

TAB GROUPS

Tab groups must stay contiguous in the strip, so each group is moved as a single block. Sort inside groups, sort the groups themselves, or leave groups untouched and tidy only the loose tabs. Groups can be mixed in with loose tabs, pushed to the front, or pushed to the end, and ordered by their contents, name, colour or size. Pinned tabs stay pinned and stay at the front.

Sorting is undoable — one click restores the order from immediately before.

SELECTING

Every other panel does something to the tabs it picks. Select picks them and stops, leaving them highlighted in the tab strip so the browser's own right-click menu can take over — move to a new window, add to a group, bookmark, close, whatever it offers for a multi-tab selection. Pick by the same filter Reload uses, by tab group, by everything, or by "the duplicate copies". Invert the filter to select everything that does not match.

Most of this is also on the toolbar icon's right-click menu, including "select every tab from this site".

AUTO-GROUP

Build a list of rules — domain, hostname, URL, host + path or title, matched by contains / equals / starts with / regex — each pointing at a named, coloured tab group. Rules are checked top to bottom; the first match decides a tab's group, and a tab that matches nothing is left alone. Turn on "automatically group new tabs as they open" to have it happen live, or leave it off and press "Group tabs now" whenever you want. Either way it only ever adds tabs to the group their rule points at — it never pulls a tab out of a group you put it in by hand.

DUPLICATES

Find duplicates lists what would close before anything closes. Match on the exact URL, ignoring the #fragment, ignoring the query string too, or on host and path alone. Keep the leftmost, rightmost or most recently used copy. Pinned tabs, grouped tabs and tabs playing audio can be protected, and a protected tab is never the one that closes.

The watch goes further and catches duplicates as they open: close the new tab, close the old one, or switch to the copy you already had and optionally reload it. It is off by default, judges each new tab once, and never closes a protected tab or a tab that is alone in its window. It stays quiet after a session restore, so reopening a saved session never deletes tabs you meant to keep.

RELOAD

Reload the active tab, its tab group, every tab, or every tab matching a filter on domain, hostname, URL, path or title. Hard-reload past the cache, skip pinned tabs, leave sleeping tabs asleep, and stagger the batch so sixty tabs do not hit the network at once.

EXTRAS

Ten themes, including light, dark, and browser-matching variants of Catppuccin, Nord and Dracula. Keyboard shortcuts for sorting, closing duplicates and reloading.

PRIVACY

No host permissions, no content scripts, and nothing about your browsing is sent anywhere. The only outbound requests are the favicons shown in the duplicate and reload lists, loaded from each site's own address with no referrer and no cookies.

Open source under the MIT licence: https://github.com/elpapimango/tab-marshal
```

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
    background.scripts, which is not allowed in an Edge package.

    Changes in 1.7.0, all within the existing permissions and using no new APIs. The sort panel has a
    second "Order by" list for the "Then by" key, stored as one new boolean setting
    (secondaryDescending, default false, which is the previous behaviour). The labels of both order
    lists change to chronological wording when the key is Last accessed.
