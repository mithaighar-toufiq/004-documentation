# #4 Documentation (Beginner)

Built by MITHAIGHAR TOUFIQ

A searchable documentation site ("Web Basics") with sidebar navigation, rendered from a data array.

## Features
- 10 documentation sections (HTML, CSS layout, JavaScript, DOM, localStorage, forms, accessibility, debugging)
- Live search filters sections and sidebar links, highlights matches in the text, shows a match count and an empty state
- Copy button on every code block (with fallback for older browsers)
- Scroll-spy highlights the current section in the sidebar; collapsible menu on mobile

## How to run
Double-click `index.html`. Works offline via `file://`.

## Tech
Single self-contained HTML file, inline CSS + vanilla JavaScript (IntersectionObserver, TreeWalker). No external resources.

## Honest limitations
- Content is fixed in the page (edit the `DOCS` array in the script to change it); there is no CMS or markdown pipeline.
- Search matches whole substrings, not fuzzy/typo-tolerant search.
- Copy uses the Clipboard API with a legacy fallback; on some browsers it may still be blocked, in which case the button says so.
