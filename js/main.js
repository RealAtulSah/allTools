/**
 * PixelPress | Shared Main JavaScript
 * Renders header, footer, search, category filters, upload zones,
 * breadcrumbs, related tools, BMP export, and file-size warnings.
 * Loaded on every page.
 */

/* ============================================================
   Determine base path (root pages vs /tools/ pages)
   ============================================================ */
const IS_TOOL_PAGE = window.location.pathname.includes('/tools/');
const BASE = IS_TOOL_PAGE ? '../' : '';

/* ============================================================
   Utility: HTML Escaping (XSS Prevention)
   ============================================================ */
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================
   Header
   ============================================================ */
function getActiveNavKey() {
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('/about.html') || path.endsWith('about.html')) return 'About';
  if (!IS_TOOL_PAGE && (path.endsWith('/') || path.endsWith('/index.html') || path.endsWith('index.html'))) {
    const params = new URLSearchParams(window.location.search);
    const catParam = (params.get('cat') || '').trim().toLowerCase();
    if (catParam === 'image') return 'Image';
    if (catParam === 'pdf') return 'PDF';
    if (catParam === 'converter') return 'Converter';
    return 'All';
  }
  return '';
}

function updateHeaderNavCurrent(activeKey) {
  const nav = document.getElementById('headerNav');
  if (!nav) return;
  nav.querySelectorAll('a[data-nav-key]').forEach((link) => {
    if (link.dataset.navKey === activeKey) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;

  const activeKey = getActiveNavKey();
  const navItems = [
    { key: 'All', label: 'All Tools', href: `${BASE}index.html` },
    { key: 'Image', label: 'Image', href: `${BASE}index.html?cat=Image` },
    { key: 'PDF', label: 'PDF', href: `${BASE}index.html?cat=PDF` },
    { key: 'Converter', label: 'Converter', href: `${BASE}index.html?cat=Converter` },
    { key: 'About', label: 'About', href: `${BASE}about.html` }
  ];

  el.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a href="${BASE}index.html" class="site-logo">Pixel<span class="accent">Press</span></a>
        <button type="button" class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="headerNav">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          <span>Menu</span>
        </button>
        <search class="header-search">
          <form id="headerSearchForm" action="${BASE}index.html" method="get">
            <label for="globalSearch" class="visually-hidden">Search tools</label>
            <span class="search-icon" aria-hidden="true"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
            <input type="search" id="globalSearch" name="q" placeholder="Search tools..." autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">
          </form>
        </search>
        <nav class="header-nav" id="headerNav" aria-label="Primary">
          ${navItems.map(item => `<a href="${item.href}" data-nav-key="${item.key}"${item.key === activeKey ? ' aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`).join('')}
        </nav>
      </div>
    </header>
  `;

  const menuToggle = document.getElementById('menuToggle');
  const headerNav = document.getElementById('headerNav');

  function setMenuOpen(open) {
    if (!menuToggle || !headerNav) return;
    headerNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (menuToggle && headerNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (menuToggle.getAttribute('aria-expanded') === 'true' && !el.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  // Search form submission handling
  const searchForm = document.getElementById('headerSearchForm');
  const searchInput = document.getElementById('globalSearch');
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      const isHomepage = Boolean(document.getElementById('toolGrid'));
      if (isHomepage) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      const q = searchInput.value.trim();
      window.location.href = q
        ? `${BASE}index.html?q=${encodeURIComponent(q)}`
        : `${BASE}index.html`;
    });
  }
}

/* ============================================================
   Footer
   ============================================================ */
function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <nav class="footer-links" aria-label="Footer">
          <a href="${BASE}about.html">About</a>
          <a href="${BASE}privacy.html">Privacy Policy</a>
          <a href="${BASE}terms.html">Terms of Service</a>
          <a href="${BASE}contact.html">Contact</a>
        </nav>
        <div class="footer-meta">
          <div class="footer-copy">&copy; ${new Date().getFullYear()} PixelPress. All rights reserved.</div>
          <div class="footer-attribution"><a href="https://atulsah.in" target="_blank" rel="noopener noreferrer">Developed by Atul Sah</a></div>
        </div>
        <div class="footer-privacy-note">All files are processed locally in your browser. Nothing is ever uploaded to a server.</div>
      </div>
    </footer>
  `;
}

/* ============================================================
   Homepage: Tool Grid
   ============================================================ */
function renderToolGrid(tools, container) {
  if (!container) return;
  if (!tools || tools.length === 0) {
    container.innerHTML = '<div class="no-results">No tools found. Try a different search term or category.</div>';
    return;
  }
  container.innerHTML = tools.map(tool => `
    <a href="${BASE}tools/${encodeURIComponent(tool.slug)}.html" class="tool-card" data-category="${escapeHtml(tool.category)}" data-keywords="${escapeHtml(tool.keywords || '')}">
      <div class="tool-card-icon">${tool.icon}</div>
      <div class="tool-card-info">
        <h3>${escapeHtml(tool.name)}</h3>
        <p>${escapeHtml(tool.description)}</p>
        <span class="card-category">${escapeHtml(tool.category)}</span>
      </div>
    </a>
  `).join('');
}

function initHomepage() {
  const grid = document.getElementById('toolGrid');
  const searchInput = document.getElementById('globalSearch') || document.getElementById('homeSearch');
  const pillContainer = document.getElementById('categoryPills');
  if (!grid) return;

  const categories = ['All', 'Image', 'PDF', 'Converter'];
  const urlParams = new URLSearchParams(window.location.search);
  const initialQuery = urlParams.get('q') || '';
  const rawCat = (urlParams.get('cat') || '').trim().toLowerCase();
  const matchedCat = categories.find(c => c.toLowerCase() === rawCat);
  let activeCategory = matchedCat || 'All';

  if (pillContainer) {
    pillContainer.innerHTML = categories.map(cat => {
      const isActive = cat === activeCategory;
      return `<button type="button" class="pill ${isActive ? 'active' : ''}" data-category="${cat}" aria-pressed="${isActive ? 'true' : 'false'}">${cat}</button>`;
    }).join('');

    pillContainer.addEventListener('click', (e) => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      activeCategory = pill.dataset.category;
      pillContainer.querySelectorAll('.pill').forEach(p => {
        const selected = p.dataset.category === activeCategory;
        p.classList.toggle('active', selected);
        p.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      updateHeaderNavCurrent(activeCategory);
      filterAndRender();
    });
  }

  function filterAndRender() {
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
    let filtered = TOOLS;

    if (activeCategory !== 'All') {
      filtered = filtered.filter(t =>
        t.category === activeCategory || (t.categories && t.categories.includes(activeCategory))
      );
    }

    if (query) {
      filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        (t.keywords && t.keywords.toLowerCase().includes(query))
      );
    }

    renderToolGrid(filtered, grid);
  }

  if (searchInput) {
    if (initialQuery) {
      searchInput.value = initialQuery;
    }
    searchInput.addEventListener('input', filterAndRender);
  }

  updateHeaderNavCurrent(activeCategory);
  filterAndRender();
}

/* ============================================================
   Tool & Static Pages: Breadcrumb
   ============================================================ */
function renderBreadcrumb(category, toolName) {
  const el = document.getElementById('breadcrumb');
  if (!el) return;
  el.setAttribute('aria-label', 'Breadcrumb');

  const safeTool = escapeHtml(toolName);
  if (!category || category === 'Static') {
    el.innerHTML = `
      <a href="${BASE}index.html">Home</a>
      <span class="separator" aria-hidden="true">/</span>
      <span aria-current="page">${safeTool}</span>
    `;
    return;
  }

  const safeCategory = escapeHtml(category);
  el.innerHTML = `
    <a href="${BASE}index.html">Home</a>
    <span class="separator" aria-hidden="true">/</span>
    <a href="${BASE}index.html?cat=${encodeURIComponent(category)}">${safeCategory} Tools</a>
    <span class="separator" aria-hidden="true">/</span>
    <span aria-current="page">${safeTool}</span>
  `;
}

/* ============================================================
   Tool Page: Related Tools
   ============================================================ */
function renderRelatedTools(currentSlug, category) {
  const el = document.getElementById('relatedTools');
  if (!el) return;
  const related = TOOLS
    .filter(t => t.slug !== currentSlug && (t.category === category || (t.categories && t.categories.includes(category))))
    .slice(0, 4);

  if (related.length === 0) return;

  el.innerHTML = `
    <h2>Related Tools</h2>
    <div class="related-tools-grid">
      ${related.map(t => `
        <a href="${encodeURIComponent(t.slug)}.html" class="tool-card">
          <div class="tool-card-icon">${t.icon}</div>
          <div class="tool-card-info">
            <h3>${escapeHtml(t.name)}</h3>
            <p>${escapeHtml(t.description)}</p>
          </div>
        </a>
      `).join('')}
    </div>
  `;
}

/* ============================================================
   Upload Zone
   ============================================================ */
function initUploadZone(zoneEl, fileInput, callback, options = {}) {
  if (!zoneEl || !fileInput) return;

  const multiple = options.multiple || false;
  if (multiple) fileInput.setAttribute('multiple', '');

  // Click anywhere on upload zone or its Choose File button to browse
  zoneEl.addEventListener('click', (e) => {
    if (e.target === fileInput) return;
    const btn = e.target.closest('button, .btn');
    if (btn) {
      if (btn.hasAttribute('onclick')) return;
      e.preventDefault();
    }
    fileInput.click();
  });

  // File selected via input
  fileInput.addEventListener('change', () => {
    const files = multiple ? Array.from(fileInput.files) : (fileInput.files[0] ? [fileInput.files[0]] : []);
    fileInput.value = '';
    if (files.length) {
      files.forEach(f => checkFileSize(f));
      callback(multiple ? files : files[0]);
    }
  });

  // Drag and drop
  ['dragenter', 'dragover'].forEach(evt => {
    zoneEl.addEventListener(evt, (e) => {
      e.preventDefault();
      zoneEl.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach(evt => {
    zoneEl.addEventListener(evt, (e) => {
      e.preventDefault();
      zoneEl.classList.remove('drag-over');
    });
  });

  zoneEl.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = multiple ? Array.from(e.dataTransfer.files) : (e.dataTransfer.files[0] ? [e.dataTransfer.files[0]] : []);
    if (files.length) {
      files.forEach(f => checkFileSize(f));
      callback(multiple ? files : files[0]);
    }
  });
}

/* ============================================================
   File Size Warning (non-blocking, 50MB threshold)
   ============================================================ */
const FILE_SIZE_WARN_BYTES = 50 * 1024 * 1024; // 50MB

function checkFileSize(file) {
  const existing = document.querySelector('.file-warning');
  const message = `Warning: ${file.name} is ${formatFileSize(file.size)} - large files may be slow to process in your browser. Processing will still be attempted.`;
  if (file.size > FILE_SIZE_WARN_BYTES) {
    if (existing) {
      existing.classList.add('visible');
      existing.textContent = message;
    } else {
      const warn = document.createElement('div');
      warn.className = 'file-warning visible';
      warn.setAttribute('role', 'status');
      warn.textContent = message;
      const controls = document.querySelector('.tool-controls') || document.querySelector('.upload-zone');
      if (controls) controls.parentNode.insertBefore(warn, controls.nextSibling);
    }
  } else if (existing) {
    existing.classList.remove('visible');
  }
}

/* ============================================================
   Utility: Status Banner
   ============================================================ */
function showStatus(el, msg, type = 'info') {
  if (!el) return;
  el.textContent = msg;
  el.className = 'status-bar' + (type && type !== 'info' ? ' ' + type : '');
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.style.display = msg ? '' : 'none';
}

/* ============================================================
   Utility: Format File Size
   ============================================================ */
function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return (bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0) + ' ' + units[i];
}

/* ============================================================
   Utility: Download blob
   ============================================================ */
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/* ============================================================
   Utility: Download data URL
   ============================================================ */
function downloadDataURL(dataURL, filename) {
  const a = document.createElement('a');
  a.href = dataURL;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/* ============================================================
   Utility: Load image from file into an Image element
   ============================================================ */
function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      resolve(img);
      // Caller may read img.src; do not revoke on load
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };
    img.src = url;
  });
}

/* ============================================================
   Utility: Get file extension
   ============================================================ */
function getFileExtension(filename) {
  return filename.split('.').pop().toLowerCase();
}

/* ============================================================
   Utility: Get filename without extension
   ============================================================ */
function getFileNameWithoutExt(filename) {
  return filename.replace(/\.[^/.]+$/, '');
}

/* ============================================================
   Utility: Mime type from extension
   ============================================================ */
function mimeFromExt(ext) {
  const map = {
    'jpg': 'image/jpeg', 'jpeg': 'image/jpeg',
    'png': 'image/png',
    'webp': 'image/webp',
    'bmp': 'image/bmp',
    'gif': 'image/gif',
    'pdf': 'application/pdf',
  };
  return map[(ext || '').toLowerCase()] || 'application/octet-stream';
}

/* ============================================================
   Utility: Extension from mime type
   ============================================================ */
function extFromMime(mime) {
  const map = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/bmp': 'bmp',
    'image/gif': 'gif',
    'application/pdf': 'pdf',
  };
  return map[(mime || '').toLowerCase()] || 'bin';
}

/* ============================================================
   Utility: Canvas to Blob (promisified) & BMP Export
   ============================================================ */
function canvasToBlob(canvas, mimeType, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

function canvasToBmpBlob(canvas) {
  const width = canvas.width;
  const height = canvas.height;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.getImageData(0, 0, width, height);
  const pixels = imgData.data;

  // 24-bit uncompressed BGR BMP: each row is padded to a multiple of 4 bytes
  const rowSize = Math.floor((24 * width + 31) / 32) * 4;
  const pixelArraySize = rowSize * height;
  const headerSize = 54;
  const fileSize = headerSize + pixelArraySize;

  const buffer = new ArrayBuffer(fileSize);
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);

  // BITMAPFILEHEADER (14 bytes)
  bytes[0] = 0x42; // 'B'
  bytes[1] = 0x4d; // 'M'
  view.setUint32(2, fileSize, true);
  view.setUint32(6, 0, true);
  view.setUint32(10, headerSize, true);

  // BITMAPINFOHEADER (40 bytes)
  view.setUint32(14, 40, true);
  view.setInt32(18, width, true);
  view.setInt32(22, height, true); // positive = bottom-up rows
  view.setUint16(26, 1, true);     // color planes
  view.setUint16(28, 24, true);    // bits per pixel
  view.setUint32(30, 0, true);     // BI_RGB (uncompressed)
  view.setUint32(34, pixelArraySize, true);
  view.setInt32(38, 2835, true);   // 72 DPI horizontal
  view.setInt32(42, 2835, true);   // 72 DPI vertical
  view.setUint32(46, 0, true);
  view.setUint32(50, 0, true);

  for (let y = 0; y < height; y++) {
    const destRowOffset = headerSize + (height - 1 - y) * rowSize;
    const srcRowOffset = y * width * 4;
    for (let x = 0; x < width; x++) {
      const srcIdx = srcRowOffset + x * 4;
      const destIdx = destRowOffset + x * 3;
      const a = pixels[srcIdx + 3];
      let r = pixels[srcIdx];
      let g = pixels[srcIdx + 1];
      let b = pixels[srcIdx + 2];
      if (a < 255) {
        const inv = 255 - a;
        r = Math.round((r * a + 255 * inv) / 255);
        g = Math.round((g * a + 255 * inv) / 255);
        b = Math.round((b * a + 255 * inv) / 255);
      }
      bytes[destIdx] = b;
      bytes[destIdx + 1] = g;
      bytes[destIdx + 2] = r;
    }
  }

  return new Blob([buffer], { type: 'image/bmp' });
}

async function exportCanvasBlob(canvas, mime, quality) {
  const targetMime = (mime || 'image/png').toLowerCase();
  if (targetMime === 'image/bmp') {
    return canvasToBmpBlob(canvas);
  }
  return canvasToBlob(canvas, targetMime, quality);
}

/* ============================================================
   Utility: Simple drag reorder for lists / grids
   ============================================================ */
function initDragReorder(container, itemSelector, onReorder) {
  if (!container) return;
  container._dragReorderCb = onReorder;
  container._dragReorderSelector = itemSelector;

  if (container._dragReorderInit) return;
  container._dragReorderInit = true;

  let draggedEl = null;

  container.addEventListener('dragstart', (e) => {
    const selector = container._dragReorderSelector;
    const item = e.target.closest(selector);
    if (!item) return;
    draggedEl = item;
    item.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', ''); // required for Firefox
  });

  container.addEventListener('dragend', (e) => {
    const selector = container._dragReorderSelector;
    const item = e.target.closest(selector);
    if (item) item.classList.remove('dragging');
    container.querySelectorAll(selector).forEach(el => el.classList.remove('drag-over-item'));
    draggedEl = null;
  });

  container.addEventListener('dragover', (e) => {
    e.preventDefault();
    const selector = container._dragReorderSelector;
    const item = e.target.closest(selector);
    if (!item || item === draggedEl) return;
    e.dataTransfer.dropEffect = 'move';
    container.querySelectorAll(selector).forEach(el => el.classList.remove('drag-over-item'));
    item.classList.add('drag-over-item');
  });

  container.addEventListener('drop', (e) => {
    e.preventDefault();
    const selector = container._dragReorderSelector;
    const item = e.target.closest(selector);
    if (!item || !draggedEl || item === draggedEl) return;
    item.classList.remove('drag-over-item');

    const items = Array.from(container.querySelectorAll(selector));
    const fromIdx = items.indexOf(draggedEl);
    const toIdx = items.indexOf(item);

    if (fromIdx < toIdx) {
      item.parentNode.insertBefore(draggedEl, item.nextSibling);
    } else {
      item.parentNode.insertBefore(draggedEl, item);
    }

    if (container._dragReorderCb) container._dragReorderCb();
  });
}

/* ============================================================
   Utility: Simple tab switching
   ============================================================ */
function initTabs(tabContainer) {
  if (!tabContainer) return;
  const tabs = tabContainer.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
      const targetEl = document.getElementById(target);
      if (targetEl) targetEl.classList.add('active');
    });
  });
}

/* ============================================================
   Dummy Banner Ads (Testing Mode - Banner Ads Only)
   ============================================================ */
function renderDummyBannerAds() {
  const slots = document.querySelectorAll('.ad-slot');
  if (!slots.length) return;

  const dummyAds = [
    { title: "Fast & Secure Cloud Storage", desc: "Store, backup & sync your files seamlessly in browser.", btn: "Learn More" },
    { title: "Client-Side File Processing", desc: "100% free, private & instant PDF and image tools.", btn: "Explore Tools" },
    { title: "High-Performance Web Hosting", desc: "Deploy static web applications with global CDN speed.", btn: "Get Started" }
  ];

  slots.forEach((slot, index) => {
    const ad = dummyAds[index % dummyAds.length];
    slot.innerHTML = `
      <div class="ad-banner-dummy">
        <span class="ad-tag">Test Banner Ad</span>
        <div class="ad-body">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
          <div>
            <div class="ad-title">${escapeHtml(ad.title)}</div>
            <div class="ad-desc">${escapeHtml(ad.desc)}</div>
          </div>
        </div>
        <div class="ad-btn">${escapeHtml(ad.btn)}</div>
      </div>
    `;
  });
}

/* ============================================================
   Side Banner Skyscraper Ads (Desktop Gutter Layout)
   ============================================================ */
function initSideBannerAds() {
  const mainEl = document.querySelector('main.tool-page') || document.querySelector('main.container') || document.querySelector('main.static-page');
  if (!mainEl || document.querySelector('.site-body-wrapper')) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'site-body-wrapper';

  mainEl.parentNode.insertBefore(wrapper, mainEl);

  const leftSide = document.createElement('aside');
  leftSide.className = 'ad-slot-side ad-slot-side-left';
  leftSide.setAttribute('aria-label', 'Advertisement');
  leftSide.innerHTML = `
    <div class="ad-skyscraper-dummy">
      <span class="ad-tag">Side Banner Ad</span>
      <div>
        <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
        <div class="ad-skys-title">Test Side Ad</div>
        <div class="ad-skys-desc">160x600 Vertical Skyscraper Banner</div>
      </div>
      <div class="ad-skys-btn">Sponsored</div>
    </div>
  `;

  const rightSide = document.createElement('aside');
  rightSide.className = 'ad-slot-side ad-slot-side-right';
  rightSide.setAttribute('aria-label', 'Advertisement');
  rightSide.innerHTML = `
    <div class="ad-skyscraper-dummy">
      <span class="ad-tag">Side Banner Ad</span>
      <div>
        <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
        <div class="ad-skys-title">Cloud Tools</div>
        <div class="ad-skys-desc">160x600 Vertical Skyscraper Banner</div>
      </div>
      <div class="ad-skys-btn">Learn More</div>
    </div>
  `;

  wrapper.appendChild(leftSide);
  wrapper.appendChild(mainEl);
  wrapper.appendChild(rightSide);
}

/* ============================================================
   Init on DOM ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderHeader();
  renderFooter();
  initHomepage();
  initSideBannerAds();
  renderDummyBannerAds();
});
