# tools2-editing.md - Persistent Project Memory

## 1. Project Identity
- **Project**: allTools (`tools2`, formerly PixelPress)
- **Purpose**: 100% client-side web toolbox providing 34 image, PDF, and data/text converter utilities directly in the browser with no server uploads.
- **Primary Users**: Everyday users, developers, students, and professionals needing quick, private browser-based file conversions and edits.
- **Current Version / Stage**: Rebranded to `allTools`, mobile-first design overhaul, full 34-tool repair, security hardening, and live GitHub Pages verification completed.
- **Technology Stack**:
  - Vanilla HTML5, CSS3, ES6+ JavaScript, HTML5 Canvas 2D API
  - Pinned SRI-verified CDN libraries: `pdf-lib@1.17.1`, `@cantoo/pdf-lib@2.11.1`, `pdf.js@3.11.174`, `jszip@3.10.1`, `jspdf@2.5.2`, `marked@15.0.7`, `dompurify@3.2.4`, `qrcodejs@1.0.0`
- **Repository / Deployment**: Git repository pushed to `https://github.com/RealAtulSah/allTools.git` (`main` branch), live at `https://realatulsah.github.io/allTools/index.html`.

## 2. Current Project State
- **Current Status**: Rebranded from PixelPress to `allTools`, added `favicon.svg` across all 39 HTML pages, added `aria-label` attributes on file inputs and wrapped `pdf-password.html` inputs in `<form>`, updated `README.md`, and running final verification before pushing update to GitHub.
- **Completed Features**:
  - Mobile-first responsive design system (`css/style.css`) with sticky responsive navbar, mobile menu toggle, skip links, `:focus-visible` outlines, >=44px touch targets, and zero horizontal overflow across mobile and desktop viewports.
  - Shared utilities (`js/main.js`) with `escapeHtml()`, `showStatus()`, `exportCanvasBlob()` + pure-JS 24-bit `canvasToBmpBlob()`, idempotent `initDragReorder()`, `?cat=` and `?q=` homepage filtering, `allTools` header/footer branding, and mandatory `Developed by Atul Sah` footer link.
  - Master catalog (`js/tool-data.js`) indexing all 34 tools including `meme-generator`.
  - All 13 Image tools, 11 PDF tools, and 10 Converter/Utility tools repaired and verified end-to-end.
  - Security hardening: pinned SRI hashes on all 25 external `<script>` tags, `<meta name="referrer" content="no-referrer">` on all 39 HTML pages, DOMPurify HTML sanitization for Markdown preview/export, safe `.textContent` / `escapeHtml()` DOM rendering, real AES-256 PDF encryption in `tools/pdf-password.html`, zero inline `onclick`/`onsubmit` handlers, and honest `contact.html` mailto/clipboard flow.
  - Added `favicon.svg` and linked it in all 39 HTML pages to prevent `/favicon.ico` 404s.
  - Updated `README.md` with technology stack badges, Level 0/1/2 Mermaid DFDs, complete 34-tool documentation, `allTools` branding, and `Developed by Atul Sah` attribution.
- **In Progress**: Final Playwright verification of `allTools` rebrand and pushing update to `origin/main`.
- **Planned**: None.
- **Current Known Issues**:
  - PDF.js Web Worker (`pdf.worker.min.js`) loads from pinned `cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js` (Web Workers do not support HTML `<script integrity>`).
  - Server-side HTTP response headers (`Content-Security-Policy`, `X-Frame-Options`, `Strict-Transport-Security`) depend on static hosting configuration (`needs_validation` in GitHub Pages / hosting environment).
- **Current Constraints**:
  - Pure static client-side HTML/CSS/JS architecture (no backend server).
  - Never use the em dash character in code, comments, UI copy, docs, or responses.
  - Never use emoji as UI icons or status indicators; use inline SVG only where it adds clarity.
  - Footer on all pages must include `Developed by Atul Sah` linking to `https://atulsah.in`.
  - `README.md` must include stack badges, Level 0/1/2 Mermaid DFDs, full project details, and `Developed by Atul Sah` attribution.

## 3. Current Session
- **Session Status**: Completed
- **Started**: 2026-12-13
- **Current task**: Live browser test of GitHub Pages deployment and rebrand from PixelPress to `allTools` with favicon and accessibility polish.
- **Last meaningful milestone**: Final Playwright verification across all 39 HTML pages passed with zero errors, zero 404s, and `allTools` rebrand verified.
- **Current Objective**: Hand off verified repository pushed to `https://github.com/RealAtulSah/allTools.git`.
- **Completed In This Session**:
  - Live Chrome browser testing of `https://realatulsah.github.io/allTools/index.html` (all 39 pages, 34 tools, desktop and mobile viewports).
  - Rebranded `PixelPress` to `allTools` across all 39 HTML pages, `css/style.css`, `js/main.js`, `js/tool-data.js`, and `README.md`.
  - Created `favicon.svg` and linked it in all 39 HTML pages; added `aria-label` on file inputs and wrapped `pdf-password.html` password inputs in `<form>`.
  - Passed final post-rebrand Playwright verification (`375x812` and `1440x900`, 78 page loads, zero console/page/404/overflow issues).
- **Still Outstanding In This Session**: None.

## 4. Active Tasks
### High Priority
- [x] Audit all 34 tools in `tools/*.html` and core JS/CSS/HTML files
- [x] Audit codebase for security vulnerabilities and fix all findings
- [x] Overhaul design to be clean, purposeful, and mobile-first responsive
- [x] Fix all broken and buggy tools across Image, PDF, and Converter categories
- [x] Verify every tool end-to-end on mobile and desktop viewports via Playwright
- [x] Push initial overhaul to `https://github.com/RealAtulSah/allTools.git`
- [x] Test live site via browser subagent at `https://realatulsah.github.io/allTools/index.html`
- [x] Rebrand project from PixelPress to `allTools`, add `favicon.svg`, and fix minor accessibility label notices
- [x] Run final Playwright verification and push rebrand commit to `origin/main`

## 5. Important Constraints
- Maintain 100% client-side browser execution with no backend dependencies.
- Preserve existing tool URLs (`tools/<slug>.html`) and root pages (`index.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`).
- Strictly zero em dash characters anywhere in modified/created content.
- Strictly zero emoji used as UI icons or status badges.
- Mandatory footer attribution: `Developed by Atul Sah` linking to `https://atulsah.in`.

## 6. Architecture
- `favicon.svg`: Brand vector favicon referenced via relative paths (`favicon.svg` on root pages, `../favicon.svg` on `tools/*.html`).
- `index.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`: Root pages sharing header/footer rendered by `js/main.js`.
- `css/style.css`: Mobile-first responsive stylesheet with progressive breakpoints (`640px`, `960px`, `1320px`).
- `js/tool-data.js`: Master catalog array `TOOLS` (34 entries) used for homepage grid, search, and related tools.
- `js/main.js`: Shared UI rendering, upload zone drag-and-drop, `escapeHtml()`, `showStatus()`, 24-bit BMP export (`canvasToBmpBlob`, `exportCanvasBlob`), idempotent `initDragReorder()`, and download helpers.
- `tools/*.html`: 34 self-contained tool pages combining semantic markup, SRI-pinned CDN dependencies where needed, and event-driven client-side scripts.

## 7. Decision Log
- **2026-12-13 - Rebrand Project Name from PixelPress to `allTools`**
  - Decision: Changed visible brand name, titles, meta descriptions, default watermark text, contact mailto prefix, and documentation from `PixelPress` to `allTools` while preserving historical development log entries.
  - Reason: User requested renaming the site to match the `allTools` repository and live URL.
  - Status: Active
- **2026-12-13 - Offline Smart Edge Flood-Fill Engine in `tools/remove-background-color.html`**
  - Decision: Replaced the broken `@imgly/background-removal@1.5.5` CDN dependency (`ERR_BLOCKED_BY_ORB`) with a 100% client-side 3-mode engine (Smart Edge Flood-Fill BFS, Global Color Match, Manual Eyedropper) keeping extracted foreground alpha in an offscreen canvas.
  - Reason: Eliminated broken external asset fetches, preserved zero-upload/offline-capable privacy, and fixed solid background fill overwriting transparency.
  - Status: Active
- **2026-12-13 - Real AES-256 PDF Encryption via `@cantoo/pdf-lib@2.11.1` in `tools/pdf-password.html`**
  - Decision: Replaced `pdf-lib@1.17.1` (which ignored `userPassword`/`ownerPassword`) with `@cantoo/pdf-lib@2.11.1` calling `pdf.encrypt({ userPassword, ownerPassword })` and verifying `/Encrypt` before download.
  - Reason: `@cantoo/pdf-lib@2.1.2` only supported decryption and standard `pdf-lib@1.17.1` produced unencrypted PDFs.
  - Status: Active

## 8. File Change Map
| File / Directory | Purpose |
|---|---|
| `tools2-editing.md` | Persistent project memory |
| `README.md` | Project documentation with badges, Level 0/1/2 Mermaid DFDs, and attribution |
| `favicon.svg` | Brand favicon SVG |
| `index.html` | Homepage catalog and search/filter UI |
| `about.html`, `contact.html`, `privacy.html`, `terms.html` | Informational, legal, and client-side mailto/clipboard contact pages |
| `css/style.css` | Shared mobile-first responsive stylesheet |
| `js/main.js` | Shared header, footer, search, upload, BMP export, sanitization, and drag-reorder utilities |
| `js/tool-data.js` | Master catalog of 34 tools |
| `tools/*.html` | 34 individual client-side tool pages |

## 9. Development History
### 2026-12-13 - Live Browser Verification, `allTools` Rebrand, Favicon, and Accessibility Polish
- **User Request**: Test all features live at `https://realatulsah.github.io/allTools/index.html` via browser subagent and change the project name to `allTools`.
- **Work Completed**:
  - Ran live Chrome browser test on `https://realatulsah.github.io/allTools/index.html`: all 39 pages loaded HTTP 200 with zero console errors and zero mobile horizontal overflow, and all 10 converter/utility tools passed interactive tests.
  - Rebranded `PixelPress` to `allTools` across all 39 HTML pages, `css/style.css`, `js/main.js`, `js/tool-data.js`, and `README.md`.
  - Created `favicon.svg` and linked it in all 39 HTML pages to eliminate `/favicon.ico` 404s.
  - Added `aria-label` attributes to file and secondary inputs across tool pages and wrapped `tools/pdf-password.html` inputs inside `<form id="pwForm">`.
- **Testing**:
  - Tested: Live Chrome browser audit on `https://realatulsah.github.io/allTools/index.html` (all 39 pages, 34 tools); post-rebrand Playwright Chromium verification across all 39 HTML pages at `375x812` and `1440x900` (78 page loads, zero 404s, zero console/page/overflow issues, AES-256 `pdf-password` form verification).
- **Verification Status**:
  - Implementation: Verified
  - Testing: Passed
  - Documentation: Updated

### 2026-12-13 - Full Design Overhaul, 34-Tool Repair, Security Hardening, and Verification
- **User Request**: Complete mobile-first design overhaul, fix all non-working and poorly working tools, run `/goal`, `/swarm`, and `/security-audit`, and push to GitHub.
- **Work Completed**:
  - Overhauled `css/style.css`, `js/main.js`, `js/tool-data.js`, and root pages (`index.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`) with mobile-first responsive layout, accessible navigation, `?cat=`/`?q=` URL routing, `Meme Generator` catalog entry, pure-JS 24-bit BMP encoder (`canvasToBmpBlob`), HTML escaping (`escapeHtml`), honest `contact.html`, and `Developed by Atul Sah` footer link.
  - Fixed detached `ArrayBuffer` crashes across PDF.js + pdf-lib tools (`delete-pdf-pages`, `extract-pdf-pages`, `pdf-watermark`, `reorder-pdf-pages`, `rotate-pdf-pages`, `compress-pdf`, `pdf-to-image`, `split-pdf`, `pdf-metadata`).
  - Implemented real AES-256 encryption in `tools/pdf-password.html` via `@cantoo/pdf-lib@2.11.1`.
  - Fixed `tools/pdf-watermark.html` angle/centering parity, `tools/pdf-to-image.html` format switching, `tools/compress-pdf.html` dual compression modes, `tools/extract-pdf-pages.html` status clearing, `tools/merge-pdf.html` & `tools/images-to-pdf.html` drag listeners, filename escaping, and transparent PNG JPEG background fill.
  - Fixed `tools/remove-background-color.html` (removed broken `@imgly` CDN, added 3-mode local flood-fill/threshold/eyedropper engine with non-destructive background fill switching), `tools/crop-image.html` (revealed `#outputFormatWrapper`, fixed `tl` aspect drag, added Pointer Events), `tools/resize-image.html` (`[1, 10000]` clamping), `tools/rotate-flip-image.html` (declared `previewArea`), `tools/passport-photo.html` (touch pan/zoom), `tools/meme-generator.html` (responsive font scaling), and `tools/convert-image-format.html` (real BMP export & GIF input).
  - Fixed `tools/markdown-to-html.html` (pinned `marked@15.0.7` + `DOMPurify@3.2.4` sanitization for preview and export), `tools/remove-image-metadata.html` (safe `.textContent` EXIF table rendering), `tools/unit-converter.html` (`0` formatting), `tools/csv-to-json.html` (header-only CSV & pluralization), `tools/base64.html` (`TextEncoder`/`TextDecoder` UTF-8), and removed all inline `onclick`/`onsubmit` handlers, UI emojis, and em dashes across all 39 HTML pages.
  - Added `integrity="sha384-..." crossorigin="anonymous"` SRI attributes on all 25 external `<script>` tags and `<meta name="referrer" content="no-referrer">` on all 39 HTML pages.
  - Updated `README.md` with 11 technology badges, Level 0/1/2 Mermaid DFDs, full 34-tool catalog, and `Developed by Atul Sah` attribution.
  - Committed (`66e0714`) and pushed to `https://github.com/RealAtulSah/allTools.git` (`main`).
- **Testing**:
  - Tested: Independent Playwright Chromium E2E suite across all 39 HTML pages at `320x568`, `375x812`, and `1440x900` (117 page loads) and interactive file/input workflows across all 34 tools, plus full security & compliance static audit across 42 code files and `README.md`.
  - Result: 39/39 pages passed with zero console errors, zero uncaught page errors, zero failed network/SRI requests, zero horizontal overflow, zero em dashes, zero UI emojis, and 34/34 tools producing valid verified outputs.
- **Verification Status**:
  - Implementation: Verified
  - Testing: Passed
  - Documentation: Updated
