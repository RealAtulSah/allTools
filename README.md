# allTools | 100% Client-Side Web Toolbox

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Canvas API](https://img.shields.io/badge/Canvas_API-2D_Rendering-0F172A?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
[![pdf-lib](https://img.shields.io/badge/pdf--lib-1.17.1_%7C_%40cantoo_2.11.1-1D4ED8?style=flat-square)](https://pdf-lib.js.org/)
[![PDF.js](https://img.shields.io/badge/PDF.js-3.11.174-DC2626?style=flat-square)](https://mozilla.github.io/pdf.js/)
[![JSZip](https://img.shields.io/badge/JSZip-3.10.1-2563EB?style=flat-square)](https://stuk.github.io/jszip/)
[![jsPDF](https://img.shields.io/badge/jsPDF-2.5.2-047857?style=flat-square)](https://parall.ax/products/jspdf)
[![Marked](https://img.shields.io/badge/Marked-15.0.7-334155?style=flat-square)](https://marked.js.org/)
[![DOMPurify](https://img.shields.io/badge/DOMPurify-3.2.4-166534?style=flat-square)](https://github.com/cure53/DOMPurify)
[![QRCode.js](https://img.shields.io/badge/QRCode.js-1.0.0-0F172A?style=flat-square)](https://davidshimjs.github.io/qrcodejs/)

allTools is a static, zero-backend, 100% client-side web application offering 34 browser-based tools across image editing, PDF manipulation, and data/text conversion. Every file is processed locally on the user's device using standard Web APIs and pinned client-side libraries, with zero file uploads to any server.

Live deployment: [https://realatulsah.github.io/allTools/index.html](https://realatulsah.github.io/allTools/index.html)

---

## Table of Contents

- [Purpose & Privacy Guarantee](#purpose--privacy-guarantee)
- [Key Features](#key-features)
- [Data Flow Diagrams](#data-flow-diagrams)
- [Architecture & Components](#architecture--components)
- [Security Hardening](#security-hardening)
- [Complete Tool Catalog (34 Tools)](#complete-tool-catalog-34-tools)
- [Directory Structure](#directory-structure)
- [Local Development & Deployment](#local-development--deployment)
- [Activating AdSense](#activating-adsense)
- [Attribution](#attribution)

---

## Purpose & Privacy Guarantee

Online file converters frequently require uploading personal photos, confidential contracts, and sensitive datasets to remote servers. allTools eliminates server-side exposure by executing all parsing, transformation, rendering, encryption, and packaging entirely inside the user's web browser:

- **100% Client-Side Processing:** Built with plain HTML5, CSS3, and ES6+ JavaScript using the HTML5 Canvas API, `File` / `Blob` / `ArrayBuffer` APIs, `URL.createObjectURL`, and pinned client-side libraries.
- **Zero File Uploads:** No backend endpoints exist. Files never leave the user's device, and `contact.html` explicitly generates `mailto:` links or copies formatted messages to the clipboard without server transmission.
- **Non-Blocking Large-File Warning:** `js/main.js` checks selected files against a 50 MB threshold (`FILE_SIZE_WARN_BYTES`) and displays an accessible status warning without blocking processing.
- **Zero Accounts or Tracking Databases:** No user registration, server-side sessions, or file-content analytics.

---

## Key Features

- **34 Dedicated Tool Pages:** Clean URLs under `tools/*.html` (13 Image tools, 11 PDF tools, 10 Converter & Utility tools) with individual breadcrumbs, "How to Use" guides, and related-tool recommendations.
- **Dynamic Catalog, Search & Filtering:** `js/tool-data.js` acts as the single source of truth for tool metadata, driving homepage rendering, category pills (`All`, `Image`, `PDF`, `Converter`), URL query parameters (`?cat=` and `?q=`), and live search.
- **Custom 24-Bit BMP Encoder:** `js/main.js` implements `canvasToBmpBlob()` to write uncompressed 24-bit BGR `BITMAPFILEHEADER` / `BITMAPINFOHEADER` buffers with alpha-to-white compositing directly in the browser.
- **Responsive Mobile-First Layout:** Progressive breakpoints (`640px`, `960px`, `1320px`) with accessible skip links, focus-visible rings, mobile navigation drawer, SVG favicon (`favicon.svg`), and `prefers-reduced-motion` support.
- **Monetization Placeholder Layout:** Pre-configured `.ad-slot-header`, `.ad-slot-content`, and desktop gutter `.ad-slot-side` containers ready for Google AdSense activation.

---

## Data Flow Diagrams

### Level 0: Context Diagram

```mermaid
flowchart LR
  User["User (Local Files & Inputs)"]
  Browser["Browser Runtime (DOM, Canvas, Memory, Blob URLs)"]
  CDN["External Static CDN Assets (SRI-Pinned JS Libraries)"]
  System["allTools Client-Side Toolbox"]

  User -->|"Selects files, pastes text, adjusts tool controls"| System
  System -->|"Live previews, status messages, Blob downloads"| User
  System <-->|"Executes Web APIs, Canvas 2D, Clipboard, Object URLs"| Browser
  CDN -->|"Delivers integrity-verified static JS scripts"| System
```

### Level 1: System Architecture & Major Processes

```mermaid
flowchart TD
  User["User"]
  CDN["CDN Libraries (pdf-lib, PDF.js, JSZip, jsPDF, Marked, DOMPurify, QRCode.js)"]
  CatalogStore[("TOOLS Catalog (js/tool-data.js)")]
  MemStore[("In-Memory Buffers (ArrayBuffer, Canvas, Object URLs)")]

  P1["1.0 Catalog, Search & Navigation (js/main.js)"]
  P2["2.0 Image Studio (13 Tools)"]
  P3["3.0 PDF Studio (11 Tools)"]
  P4["4.0 Data & Text Converters (10 Tools)"]

  User -->|"Search query or category filter"| P1
  CatalogStore -->|"Tool metadata, icons, keywords"| P1
  P1 -->|"Filtered tool cards, breadcrumbs, related tools"| User

  User -->|"Image file & edit parameters"| P2
  P2 <-->|"Image pixels, Canvas frames, Blobs"| MemStore
  CDN -->|"jsPDF / JSZip (Images to PDF, Favicon)"| P2
  P2 -->|"Processed JPG, PNG, WebP, BMP, ICO, ZIP, PDF"| User

  User -->|"PDF file(s) & page/security options"| P3
  P3 <-->|"PDF bytes, page thumbnails, encrypted bytes"| MemStore
  CDN -->|"pdf-lib, @cantoo/pdf-lib, PDF.js, JSZip"| P3
  P3 -->|"Modified/encrypted PDF, PNG/JPG pages, ZIP"| User

  User -->|"CSV, JSON, Markdown, text, URL, color, unit inputs"| P4
  P4 <-->|"Parsed text & sanitized DOM fragments"| MemStore
  CDN -->|"Marked, DOMPurify, jsPDF, QRCode.js"| P4
  P4 -->|"Formatted output, sanitized HTML, PDF, QR PNG"| User
```

### Level 2: Decomposition of Core Client-Side Processing Pipeline

```mermaid
flowchart LR
  User["User"]
  Mem[("Browser Memory & Canvas Buffers")]
  Libs[("SRI-Verified Client Libraries")]

  S1["2.1 / 3.1 Input Acquisition & Validation (Drag/Drop, File Input, 50 MB Check)"]
  S2["2.2 / 3.2 Client-Side Decode & Parse (ImageBitmap, PDF.js, pdf-lib, CSV/JSON/MD)"]
  S3["2.3 / 3.3 Transform, Render, Encrypt or Sanitize (Canvas 2D, AES-256, DOMPurify)"]
  S4["2.4 / 3.4 Encode & Blob Download (canvas.toBlob, BMP Writer, JSZip, URL.createObjectURL)"]

  User -->|"Drops files or enters text"| S1
  S1 -->|"Validated File / string payload"| S2
  Libs -->|"Parsers & document loaders"| S2
  S2 <-->|"Decoded pixels / Uint8Array / AST"| Mem
  S2 -->|"Structured image, PDF pages, or parsed data"| S3
  Libs -->|"AES-256 encryptor / DOMPurify sanitizer"| S3
  S3 <-->|"Clamped Canvas / modified PDF / clean HTML"| Mem
  S3 -->|"Processed output buffer"| S4
  S4 -->|"Generated Blob download or clipboard copy"| User
```

---

## Architecture & Components

allTools uses a zero-build static architecture with shared UI scaffolding and self-contained tool scripts:

| Component | Responsibility |
| :--- | :--- |
| `index.html` | Homepage shell containing hero section, `#categoryPills`, `#toolGrid`, SVG favicon link, and AdSense slots. |
| `favicon.svg` | Minimal SVG icon referenced across root and tool pages for crisp browser tab branding. |
| `about.html`, `privacy.html`, `terms.html`, `contact.html` | Informational and legal pages plus a client-side `mailto:` / clipboard contact form. |
| `js/tool-data.js` | Defines `TOOLS` (34 objects with `name`, `slug`, `category`, optional `categories`, `description`, inline SVG `icon`, and `keywords`). |
| `js/main.js` | Shared module loaded on every page: renders sticky header/nav/search (`allTools` brand mark), mobile drawer, footer, tool grid, breadcrumbs, related tools, drag-and-drop upload zones, `escapeHtml()`, `showStatus()`, 50 MB file-size warning, `downloadBlob()`, 24-bit BMP export (`canvasToBmpBlob`), drag reordering, tab switching, and placeholder ad banners. |
| `css/style.css` | Mobile-first design system with CSS custom properties, accessibility helpers (`.skip-link`, `.visually-hidden`, `:focus-visible`), grid/flex layouts, and responsive breakpoints at `640px`, `960px`, and `1320px`. |
| `tools/*.html` | 34 standalone HTML pages, each containing semantic tool markup, shared `js/tool-data.js` + `js/main.js`, pinned CDN libraries (when required), and page-scoped event-driven JavaScript. |

### Technology Stack Details

| Technology | Version / Spec | Usage Scope |
| :--- | :--- | :--- |
| HTML5 & CSS3 | Standard | Semantic layout across all 39 HTML pages and single shared stylesheet (`css/style.css`). |
| Vanilla JavaScript | ES6+ | Application logic, DOM rendering, drag-and-drop, and Blob export without a bundler. |
| HTML5 Canvas API | Browser Native | Compression, resizing, cropping, rotation/flipping, watermarks, meme captions, filters, background color removal, EXIF stripping, passport photos, favicon generation, and BMP conversion. |
| `pdf-lib` | `1.17.1` (unpkg) | Merging, splitting, compressing, rotating, deleting, reordering, watermarking, editing metadata, and extracting pages across 10 PDF tools. |
| `@cantoo/pdf-lib` | `2.11.1` (jsDelivr) | Real client-side AES-256 PDF open-password encryption in `tools/pdf-password.html`. |
| `PDF.js` | `3.11.174` (cdnjs) | Client-side PDF page rendering for previews, thumbnails, rasterization, and PDF-to-image conversion across 8 PDF tools. |
| `JSZip` | `3.10.1` (cdnjs) | Packaging multi-file outputs into `.zip` archives in `favicon-generator.html`, `split-pdf.html`, and `pdf-to-image.html`. |
| `jsPDF` | `2.5.2` (cdnjs) | Generating downloadable PDFs in `images-to-pdf.html` and `text-to-pdf.html`. |
| `Marked` | `15.0.7` (jsDelivr) | Parsing Markdown into HTML in `markdown-to-html.html`. |
| `DOMPurify` | `3.2.4` (jsDelivr) | Sanitizing rendered HTML previews and `.html` exports against XSS in `markdown-to-html.html`. |
| `QRCode.js` | `1.0.0` (jsDelivr) | Generating QR codes on canvas/image elements in `qr-code-generator.html`. |

---

## Security Hardening

All 39 HTML pages and shared JavaScript modules of allTools enforce strict client-side security and privacy controls:

- **Subresource Integrity (SRI):** Every external CDN `<script>` tag across `tools/*.html` uses a pinned version with `integrity="sha384-..."` and `crossorigin="anonymous"`. Converter CDN scripts (`jsPDF`, `Marked`, `DOMPurify`, `QRCode.js`) also include `referrerpolicy="no-referrer"`.
- **Referrer Suppression:** All 39 HTML pages (`5` root pages + `34` tool pages) include `<meta name="referrer" content="no-referrer">` in `<head>`.
- **XSS Sanitization & Safe DOM Rendering:**
  - `markdown-to-html.html` passes `marked.parse()` output through `DOMPurify.sanitize()` before updating `#htmlPreview` or exporting `.html`.
  - `js/main.js` provides `escapeHtml()`, and dynamic metadata/filename views (such as EXIF tables and file lists) use `.textContent` or `escapeHtml()`.
- **Zero Inline Event Handlers:** Zero `onclick`, `onsubmit`, `onchange`, or `oninput` attributes exist across the codebase; all interactions bind via `addEventListener` and event delegation.
- **Real Client-Side AES-256 PDF Encryption:** `tools/pdf-password.html` loads `@cantoo/pdf-lib@2.11.1`, calls `pdf.encrypt({ userPassword, ownerPassword })`, and verifies the presence of `/Encrypt` in the output PDF bytes before downloading.
- **Safe Resource Limits:** `tools/resize-image.html` clamps pixel dimensions between `1` and `10,000` (`MAX_DIM = 10000`), and `tools/base64.html` truncates textarea display previews above `2 MB` (`MAX_TEXTAREA_DISPLAY`) while preserving full data URI download/copy support.
- **External Link Isolation:** Footer attribution and external links using `target="_blank"` include `rel="noopener noreferrer"`.
- **Honest Static Contact Flow:** `contact.html` explicitly informs users that there is no backend server and offers client-side validation with `mailto:` composition and clipboard copying.

---

## Complete Tool Catalog (34 Tools)

All 34 tools are defined in `js/tool-data.js` and implemented under `tools/`:

### Image Tools (13)

| # | Tool Name | File | Description |
| :--- | :--- | :--- | :--- |
| 1 | Image Compressor | [tools/compress-image.html](tools/compress-image.html) | Reduce image file size with adjustable quality for JPG, PNG, and WebP. |
| 2 | Image Resizer | [tools/resize-image.html](tools/resize-image.html) | Resize images to exact pixel dimensions (clamped 1 to 10,000 px) or percentage. |
| 3 | Image Cropper | [tools/crop-image.html](tools/crop-image.html) | Crop images with a draggable selection and preset aspect ratios. |
| 4 | Image Format Converter | [tools/convert-image-format.html](tools/convert-image-format.html) | Convert images between JPG, PNG, WebP, and 24-bit BMP formats. |
| 5 | Image Rotator & Flipper | [tools/rotate-flip-image.html](tools/rotate-flip-image.html) | Rotate images 90/180/270 degrees and flip horizontally or vertically. |
| 6 | Images to PDF | [tools/images-to-pdf.html](tools/images-to-pdf.html) | Combine one or more images into a single PDF document (also indexed under PDF filter). |
| 7 | Watermark Adder | [tools/add-watermark.html](tools/add-watermark.html) | Add text or logo watermarks to images with adjustable opacity. |
| 8 | Background Color Remover | [tools/remove-background-color.html](tools/remove-background-color.html) | Remove solid background colors using click-to-pick and tolerance threshold selection. |
| 9 | Filter & Adjustment Tool | [tools/image-filters.html](tools/image-filters.html) | Apply grayscale, sepia, invert, brightness, contrast, and saturation adjustments. |
| 10 | Image Metadata Remover | [tools/remove-image-metadata.html](tools/remove-image-metadata.html) | Inspect EXIF/GPS/camera metadata and strip all metadata cleanly via Canvas re-encoding. |
| 11 | Passport/ID Photo Maker | [tools/passport-photo.html](tools/passport-photo.html) | Crop and resize photos to standard passport and ID dimensions. |
| 12 | Favicon Generator | [tools/favicon-generator.html](tools/favicon-generator.html) | Generate favicon PNG sets (16x16 to 512x512) and `.ico` in a downloadable ZIP. |
| 13 | Meme Generator | [tools/meme-generator.html](tools/meme-generator.html) | Add bold top and bottom captions to images with adjustable font size and color. |

### PDF Tools (11)

| # | Tool Name | File | Description |
| :--- | :--- | :--- | :--- |
| 14 | PDF Merger | [tools/merge-pdf.html](tools/merge-pdf.html) | Combine multiple PDF files into one document in custom order. |
| 15 | PDF Splitter | [tools/split-pdf.html](tools/split-pdf.html) | Split a PDF by custom page ranges or individual pages packaged into a ZIP. |
| 16 | PDF Compressor | [tools/compress-pdf.html](tools/compress-pdf.html) | Reduce PDF size via image rasterization/compression or structure optimization. |
| 17 | PDF to JPG/PNG | [tools/pdf-to-image.html](tools/pdf-to-image.html) | Render PDF pages into JPG or PNG files with single or ZIP download. |
| 18 | PDF Page Rotator | [tools/rotate-pdf-pages.html](tools/rotate-pdf-pages.html) | Rotate selected PDF pages by 90, 180, or 270 degrees. |
| 19 | PDF Page Deleter | [tools/delete-pdf-pages.html](tools/delete-pdf-pages.html) | Visually select and remove unwanted pages from a PDF. |
| 20 | PDF Page Reorder | [tools/reorder-pdf-pages.html](tools/reorder-pdf-pages.html) | Drag and drop page thumbnails to rearrange PDF pages in any order. |
| 21 | PDF Watermark Adder | [tools/pdf-watermark.html](tools/pdf-watermark.html) | Overlay a configurable text watermark across every page of a PDF. |
| 22 | PDF Password Protector | [tools/pdf-password.html](tools/pdf-password.html) | Encrypt a PDF with an AES-256 open password via `@cantoo/pdf-lib`. |
| 23 | PDF Metadata Editor | [tools/pdf-metadata.html](tools/pdf-metadata.html) | View, edit, or clear a PDF's title, author, subject, and keywords. |
| 24 | PDF Page Extractor | [tools/extract-pdf-pages.html](tools/extract-pdf-pages.html) | Extract specific pages out of a PDF into a new PDF document. |

### Converter & Utility Tools (10)

| # | Tool Name | File | Description |
| :--- | :--- | :--- | :--- |
| 25 | CSV to JSON | [tools/csv-to-json.html](tools/csv-to-json.html) | Convert CSV text or `.csv` files into structured JSON. |
| 26 | JSON to CSV | [tools/json-to-csv.html](tools/json-to-csv.html) | Convert a JSON array of objects into CSV format. |
| 27 | Base64 Encoder/Decoder | [tools/base64.html](tools/base64.html) | Encode text or files to Base64/Data URIs, or decode Base64 strings. |
| 28 | Markdown to HTML | [tools/markdown-to-html.html](tools/markdown-to-html.html) | Convert Markdown to sanitized HTML with live preview, copy, and `.html` download. |
| 29 | Text to PDF | [tools/text-to-pdf.html](tools/text-to-pdf.html) | Convert plain text into a paginated, downloadable PDF document. |
| 30 | Text Case & Word Counter | [tools/text-case-counter.html](tools/text-case-counter.html) | Count words, characters, and sentences, and transform text casing. |
| 31 | Color Format Converter | [tools/color-converter.html](tools/color-converter.html) | Convert colors between HEX, RGB, and HSL formats with live preview. |
| 32 | URL Encoder/Decoder | [tools/url-encoder-decoder.html](tools/url-encoder-decoder.html) | Encode or decode URLs and URI components. |
| 33 | QR Code Generator | [tools/qr-code-generator.html](tools/qr-code-generator.html) | Generate QR codes from text or URLs (200/400/600 px, L/M/Q/H EC) as PNG. |
| 34 | Unit Converter | [tools/unit-converter.html](tools/unit-converter.html) | Convert between length, weight, and temperature units. |

---

## Directory Structure

```text
tools2/
├── index.html                        # Homepage with category pills, live search & 34-tool grid
├── about.html                        # Privacy mission and client-side architecture overview
├── contact.html                      # Static mailto:/clipboard contact form
├── privacy.html                      # Privacy policy
├── terms.html                        # Terms of service
├── favicon.svg                       # SVG site favicon
├── README.md                         # Project documentation
├── tools2-editing.md                 # Persistent project memory & engineering log
├── css/
│   └── style.css                     # Mobile-first stylesheet & responsive breakpoints
├── js/
│   ├── tool-data.js                  # Master catalog of 34 tools & metadata
│   └── main.js                       # Shared header/footer, search, upload, BMP & ad helpers
└── tools/                            # 34 standalone client-side tool pages
    ├── add-watermark.html
    ├── base64.html
    ├── color-converter.html
    ├── compress-image.html
    ├── compress-pdf.html
    ├── convert-image-format.html
    ├── crop-image.html
    ├── csv-to-json.html
    ├── delete-pdf-pages.html
    ├── extract-pdf-pages.html
    ├── favicon-generator.html
    ├── image-filters.html
    ├── images-to-pdf.html
    ├── json-to-csv.html
    ├── markdown-to-html.html
    ├── meme-generator.html
    ├── merge-pdf.html
    ├── passport-photo.html
    ├── pdf-metadata.html
    ├── pdf-password.html
    ├── pdf-to-image.html
    ├── pdf-watermark.html
    ├── qr-code-generator.html
    ├── remove-background-color.html
    ├── remove-image-metadata.html
    ├── reorder-pdf-pages.html
    ├── resize-image.html
    ├── rotate-flip-image.html
    ├── rotate-pdf-pages.html
    ├── split-pdf.html
    ├── text-case-counter.html
    ├── text-to-pdf.html
    ├── unit-converter.html
    └── url-encoder-decoder.html
```

---

## Local Development & Deployment

### Running Locally

No build step, package installation, or backend runtime is required. Serve the repository root over HTTP so browser modules, relative links, and clipboard/worker APIs function cleanly:

```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx serve .
```

Open `http://localhost:8000` in a modern browser.

### Static Deployment

allTools deploys directly as static files on any CDN or static host (currently live on GitHub Pages at [https://realatulsah.github.io/allTools/index.html](https://realatulsah.github.io/allTools/index.html)):

- **GitHub Pages:** Push the repository and enable Pages from the target branch root (`/`).
- **Cloudflare Pages:** Connect the repository with no build command and output directory `.` (root).
- **Vercel / Netlify:** Deploy as a static site with no build command and publish directory `.`.

---

## Activating AdSense

Ad placement containers are pre-wired across `index.html`, static pages, and `tools/*.html`:

- `.ad-slot-header`: Top banner below the sticky header.
- `.ad-slot-content`: Content banner below the primary tool workspace.
- `.ad-slot-side` (`ad-slot-side-left`, `ad-slot-side-right`): Desktop gutter skyscraper slots (`160x600`, visible at `min-width: 1320px`) injected by `initSideBannerAds()` in `js/main.js`.

In testing mode, `renderDummyBannerAds()` and `initSideBannerAds()` in `js/main.js` populate placeholder banners. To enable live Google AdSense:

1. Add your approved Google AdSense `<script async src="https://pagead2.googlesyndication.com/..." crossorigin="anonymous"></script>` tag to the page `<head>` (with `integrity` if applicable or per AdSense deployment policy).
2. Replace `renderDummyBannerAds()` / `initSideBannerAds()` placeholder markup in `js/main.js` (or update the `.ad-slot` containers) with your `<ins class="adsbygoogle" ...></ins>` units and `(adsbygoogle = window.adsbygoogle || []).push({});` initialization.

---

## Attribution

Developed by [Atul Sah](https://atulsah.in)
