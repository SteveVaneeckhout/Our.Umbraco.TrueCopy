# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [19.1.0] - 2026-12-14

The translations below are in 18.1.0 and 17.1.0 as well.

### Added

- Danish, French, German, Italian, Norwegian (Bokmål), Polish, Spanish and Swedish translations. The
  API's error messages are translated too.

## [19.0.0] - 2026-12-13

The Umbraco 19 line, built from `main` and pinned to `[19.0.0,20.0.0)`. Umbraco 18 carries on as the
18.x line on the new `v18/main` branch, and the Umbraco 17 LTS as the 17.x line on `v17/main`. The
fixes below are in 18.0.1 and 17.0.1 as well.

### Changed

- Targets Umbraco 19 and .NET 11.
- The result dialog opens as soon as the copy starts and shows progress until it is done, so copying a
  large tree no longer looks like nothing happened. Choosing True Copy on a page that is still being
  copied shows that copy's progress instead of starting a second one.

### Fixed

- A save that another package cancels (a workflow or validation handler, say) is no longer reported as
  success. The editor is told the pages were copied but their links still point at the originals.
- An error after the copy was made no longer fails the request. The copy existed but was not shown,
  which invited a second one; now the tree is reloaded and the editor sees the same warning.
- The number of links repointed no longer counts links in values that were not written back, or a Multi
  URL Picker link twice when it carries both its `udi` and the older `type`/`unique` pair.
- A custom rewriter that returns something other than JSON for a block value nested inside a block no
  longer wipes that value.
- In rich text, a `>` inside an attribute value (`title="Prices > 100"`) no longer cuts the link short,
  and only the link's own `type` attribute marks it as a media link, not `data-type` or text in another
  attribute. Both could hide a link from the rewrite or report a media link as a page link.
- A link written as a GUID without hyphens keeps that form when it is rewritten.
- A TrueCopy started from inside another (from a site's notification handler, for example) no longer
  stops the outer one recording its copies.
- The Dutch translation loads for a backoffice language of plain `nl`, not only `nl-NL`, and numbers
  inside sentences use the user's digit grouping.
- If the page's document type cannot be looked up, the destination picker still opens instead of the
  menu item silently doing nothing.

## [18.0.0] - 2026-09-26

Versioning now follows the Umbraco major: 18.x targets Umbraco 18, and a 17.x line on the
`v17/main` branch targets the Umbraco 17 LTS. No functional change from 1.0.0.

## [1.0.0] - 2026-09-19

First release. Targets Umbraco 18 deliberately, ahead of the v21 LTS, for teams happy to be early.

### Added

- True Copy… tree action that copies a subtree and repoints internal links at the copies.
- Rewriters for Content Picker, Multinode Treepicker, Multi URL Picker, Rich Text and Block List/Grid/Single Block.
- Reports every link still pointing outside the copy.
- ILinkRewriter extension point for custom property editors.
- English and Dutch translations.
