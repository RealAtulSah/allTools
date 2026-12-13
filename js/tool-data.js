/**
 * PixelPress | Master Tool Catalog
 * Single source of truth for all tool metadata.
 * Used by the homepage grid, search, category filters, and related-tools sections.
 */
const TOOLS = [
  // Image Tools
  {
    name: "Image Compressor",
    slug: "compress-image",
    category: "Image",
    description: "Reduce image file size with adjustable quality for JPG, PNG, and WebP.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M12 12v9"></path><path d="m8 17 4 4 4-4"></path></svg>`,
    keywords: "compress shrink reduce size quality jpg png webp"
  },
  {
    name: "Image Resizer",
    slug: "resize-image",
    category: "Image",
    description: "Resize images to exact pixel dimensions or a percentage.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M21 9V3h-6M3 15v6h6"></path></svg>`,
    keywords: "resize scale dimensions width height pixels percentage"
  },
  {
    name: "Image Cropper",
    slug: "crop-image",
    category: "Image",
    description: "Crop images with a draggable selection and preset aspect ratios.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v14a2 2 0 0 0 2 2h14"></path><path d="M18 22V8a2 2 0 0 0-2-2H2"></path></svg>`,
    keywords: "crop cut trim selection aspect ratio"
  },
  {
    name: "Image Format Converter",
    slug: "convert-image-format",
    category: "Image",
    description: "Convert images between JPG, PNG, WebP, and BMP formats.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>`,
    keywords: "convert format jpg png webp bmp"
  },
  {
    name: "Image Rotator & Flipper",
    slug: "rotate-flip-image",
    category: "Image",
    description: "Rotate images 90/180/270 degrees and flip horizontally or vertically.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg>`,
    keywords: "rotate flip mirror horizontal vertical turn"
  },
  {
    name: "Images to PDF",
    slug: "images-to-pdf",
    category: "Image",
    description: "Combine one or more images into a single PDF document.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
    keywords: "image photo picture pdf combine merge document",
    categories: ["Image", "PDF"]
  },
  {
    name: "Watermark Adder",
    slug: "add-watermark",
    category: "Image",
    description: "Add text or logo watermarks to images with adjustable opacity.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
    keywords: "watermark stamp text logo overlay protect"
  },
  {
    name: "Background Color Remover",
    slug: "remove-background-color",
    category: "Image",
    description: "Remove solid background colors from images using color-threshold selection.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z"></path><path d="m5 2 5 5"></path><path d="M2 13h15"></path></svg>`,
    keywords: "background remove transparent color threshold"
  },
  {
    name: "Filter & Adjustment Tool",
    slug: "image-filters",
    category: "Image",
    description: "Apply grayscale, sepia, invert, brightness, contrast, and saturation.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a10 10 0 0 0 0 20z" fill="currentColor"></path></svg>`,
    keywords: "filter grayscale sepia invert brightness contrast saturation adjust"
  },
  {
    name: "Image Metadata Remover",
    slug: "remove-image-metadata",
    category: "Image",
    description: "Strip EXIF, GPS, camera data and other metadata from images.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    keywords: "metadata exif gps camera data strip remove privacy"
  },
  {
    name: "Passport/ID Photo Maker",
    slug: "passport-photo",
    category: "Image",
    description: "Crop and resize photos to standard passport and ID dimensions.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M15 8h2M15 12h2M7 16c0-1.5 1.5-2 2-2s2 .5 2 2"></path></svg>`,
    keywords: "passport id photo visa official dimensions crop"
  },
  {
    name: "Favicon Generator",
    slug: "favicon-generator",
    category: "Image",
    description: "Generate favicon PNG sets (16x16 to 512x512) from one image.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    keywords: "favicon icon ico png website browser tab"
  },
  {
    name: "Meme Generator",
    slug: "meme-generator",
    category: "Image",
    description: "Add bold top and bottom captions to images with adjustable size and color.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="7" y1="8" x2="17" y2="8"></line><line x1="7" y1="16" x2="17" y2="16"></line></svg>`,
    keywords: "meme caption top bottom text impact image"
  },

  // PDF Tools
  {
    name: "PDF Merger",
    slug: "merge-pdf",
    category: "PDF",
    description: "Combine multiple PDF files into one, in any order.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>`,
    keywords: "merge combine join pdf files"
  },
  {
    name: "PDF Splitter",
    slug: "split-pdf",
    category: "PDF",
    description: "Split a PDF into separate files by page ranges.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><line x1="20" y1="4" x2="8.12" y2="15.88"></line><line x1="14.47" y1="14.48" x2="20" y2="20"></line><line x1="8.12" y1="8.12" x2="12" y2="12"></line></svg>`,
    keywords: "split separate divide pages pdf"
  },
  {
    name: "PDF Compressor",
    slug: "compress-pdf",
    category: "PDF",
    description: "Reduce PDF file size by re-compressing embedded images.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    keywords: "compress shrink reduce size pdf"
  },
  {
    name: "PDF to JPG/PNG",
    slug: "pdf-to-image",
    category: "PDF",
    description: "Convert each page of a PDF into a separate image file.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`,
    keywords: "pdf to image jpg png convert pages"
  },
  {
    name: "PDF Page Rotator",
    slug: "rotate-pdf-pages",
    category: "PDF",
    description: "Rotate one or more PDF pages by 90, 180, or 270 degrees.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path></svg>`,
    keywords: "rotate turn pages pdf orientation"
  },
  {
    name: "PDF Page Deleter",
    slug: "delete-pdf-pages",
    category: "PDF",
    description: "Remove unwanted pages from a PDF document.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
    keywords: "delete remove pages pdf"
  },
  {
    name: "PDF Page Reorder",
    slug: "reorder-pdf-pages",
    category: "PDF",
    description: "Drag and drop to rearrange PDF pages in any order.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="7 10 12 5 17 10"></polyline><polyline points="7 14 12 19 17 14"></polyline></svg>`,
    keywords: "reorder rearrange sort move pages pdf drag drop"
  },
  {
    name: "PDF Watermark Adder",
    slug: "pdf-watermark",
    category: "PDF",
    description: "Overlay a text watermark across every page of a PDF.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
    keywords: "watermark stamp text pdf overlay"
  },
  {
    name: "PDF Password Protector",
    slug: "pdf-password",
    category: "PDF",
    description: "Encrypt a PDF with a password so it requires a password to open.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
    keywords: "password protect encrypt lock secure pdf"
  },
  {
    name: "PDF Metadata Editor",
    slug: "pdf-metadata",
    category: "PDF",
    description: "View and edit a PDF's title, author, subject, and keywords.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>`,
    keywords: "metadata title author subject keywords edit pdf"
  },
  {
    name: "PDF Page Extractor",
    slug: "extract-pdf-pages",
    category: "PDF",
    description: "Pull specific pages out of a PDF into a new separate PDF.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`,
    keywords: "extract pull pages pdf select"
  },

  // Converter & Utility Tools
  {
    name: "CSV to JSON",
    slug: "csv-to-json",
    category: "Converter",
    description: "Convert CSV data to JSON format by pasting or uploading a .csv file.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
    keywords: "csv json convert data table spreadsheet"
  },
  {
    name: "JSON to CSV",
    slug: "json-to-csv",
    category: "Converter",
    description: "Convert a JSON array of objects to CSV format.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`,
    keywords: "json csv convert data table"
  },
  {
    name: "Base64 Encoder/Decoder",
    slug: "base64",
    category: "Converter",
    description: "Encode text or files to Base64, or decode Base64 back.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>`,
    keywords: "base64 encode decode text file data uri"
  },
  {
    name: "Markdown to HTML",
    slug: "markdown-to-html",
    category: "Converter",
    description: "Convert Markdown text to HTML with a live preview.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
    keywords: "markdown html convert preview render"
  },
  {
    name: "Text to PDF",
    slug: "text-to-pdf",
    category: "Converter",
    description: "Convert plain text to a formatted, downloadable PDF document.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
    keywords: "text pdf convert document plain txt"
  },
  {
    name: "Text Case & Word Counter",
    slug: "text-case-counter",
    category: "Converter",
    description: "Count words, characters, and sentences, and convert text case.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>`,
    keywords: "text case upper lower title sentence word count character"
  },
  {
    name: "Color Format Converter",
    slug: "color-converter",
    category: "Converter",
    description: "Convert colors between HEX, RGB, and HSL formats.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.5-.58 1.5-1.5 0-.42-.16-.8-.43-1.09-.27-.29-.44-.68-.44-1.11 0-.92.78-1.7 1.7-1.7h2.17c2.76 0 5.07-2.24 5.07-5 0-5.5-4.5-10-10-10z"></path></svg>`,
    keywords: "color hex rgb hsl convert format picker"
  },
  {
    name: "URL Encoder/Decoder",
    slug: "url-encoder-decoder",
    category: "Converter",
    description: "Encode or decode URLs and URI components.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
    keywords: "url encode decode uri component percent"
  },
  {
    name: "QR Code Generator",
    slug: "qr-code-generator",
    category: "Converter",
    description: "Generate QR codes from text or URLs and download as PNG.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>`,
    keywords: "qr code generate barcode scan url text"
  },
  {
    name: "Unit Converter",
    slug: "unit-converter",
    category: "Converter",
    description: "Convert between length, weight, and temperature units.",
    icon: `<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20M6 12v-3M10 12v-5M14 12v-3M18 12v-5"></path></svg>`,
    keywords: "unit convert length weight temperature metric imperial"
  }
];
