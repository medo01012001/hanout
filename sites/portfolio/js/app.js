/* =========================================================
   W.MEHDI STUDIO — app shell + pages (shared by every page)
   ========================================================= */

/* ---------- Your contact info ---------- */
const CONTACT = {
  email: "mehdiartwi@gmail.com",
  whatsapp: "212658662185",
  whatsappLabel: "+212 6 58 66 21 85",
  socials: {
    Behance: "https://www.behance.net/mehdiwahbi",
    Instagram: "https://www.instagram.com/w.mehdi.designer/",
    LinkedIn: "https://www.linkedin.com/in/mehdiwahbi/",
    Facebook: "https://www.facebook.com/profile.php?id=61575461819055",
  },
};

const PAGES = [
  { id: "index", href: "index.html", file: "index.wm", label: "Home", key: "1" },
  { id: "about", href: "about.html", file: "about.wm", label: "About", key: "2" },
  { id: "services", href: "services.html", file: "services.wm", label: "Services", key: "3" },
  { id: "work", href: "work.html", file: "work.wm", label: "Work", key: "4" },
  { id: "contact", href: "contact.html", file: "contact.wm", label: "Contact", key: "5" },
];
const ROLES = ["Graphic Designer", "Video Editor", "Motion Designer", "Illustrator", "Mobile Videographer"];
const SOCIAL_COLORS = { Behance: "#ff4d17", Instagram: "#25b4ec", LinkedIn: "#2a2926", Facebook: "#7b5cff" };

gsap.registerPlugin(ScrollTrigger);
const page = document.body.dataset.page;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const canvas = $("#canvas");
const pad = (n, l = 2) => String(n).padStart(l, "0");

const ICONS = {
  select: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 8-6.2 1.6L10 19z"/></svg>',
  brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 4l6 6-8.5 8.5a3 3 0 01-2 .9L4 20l.6-5.5a3 3 0 01.9-2z"/><path d="M12 6l6 6"/></svg>',
  eraser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M16 3l5 5-11 11H5l-2-2 13-14z"/><path d="M9 20h12"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 11V6a1.5 1.5 0 013 0v5M10 10V4.5a1.5 1.5 0 013 0V10M13 10V5.5a1.5 1.5 0 013 0V12M16 9.5a1.5 1.5 0 013 0V14a7 7 0 01-7 7h-1a6 6 0 01-5-2.7L4 14.5a1.6 1.6 0 012.6-1.8L8 14"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
};

/* =========================================================
   CHROME — menubar, tabs, rulers, toolbar, panel, statusbar
   ========================================================= */
(function renderChrome() {
  const current = page === "project" ? "work" : page;
  const tabs = PAGES.map((p) => `
    <a href="${p.href}" class="tab ${p.id === current && page !== "project" ? "active" : ""}" data-select="Tab · ${p.file}">
      <i class="tab__dot"></i>${p.file}<span class="tab__x">×</span><i class="tab__load"></i>
    </a>`).join("");
  const pagesMenu = PAGES.map((p) => `<a href="${p.href}">${p.label}<kbd>Alt+${p.key}</kbd></a>`).join("");
  const socials = Object.entries(CONTACT.socials).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}<kbd>↗</kbd></a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="menubar">
      <a href="index.html" class="menubar__logo" aria-label="W.MEHDI — home">
        <span class="logo-mark"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6.5l4 11 4.5-9 4.5 9 4-11"/></svg></span>
        <span class="logo-text">W.MEHDI<small>Graphic Designer</small></span>
      </a>
      <nav class="menubar__menu">
        <div class="menu"><button>File</button><div class="menu__drop">${pagesMenu}<hr><a href="contact.html">Export brief…<kbd>Ctrl+E</kbd></a></div></div>
        <div class="menu"><button>Tools</button><div class="menu__drop">
          <a href="#" data-tool-link="select">Select<kbd>V</kbd></a><a href="#" data-tool-link="brush">Brush — draw on the page<kbd>B</kbd></a>
          <a href="#" data-tool-link="eraser">Clear drawing<kbd>E</kbd></a></div></div>
        <div class="menu"><button>Window</button><div class="menu__drop">
          <a href="work.html">Gallery</a><a href="about.html">Inspector — about me</a><a href="services.html">Presets — services</a></div></div>
        <div class="menu"><button>Share</button><div class="menu__drop">${socials}</div></div>
      </nav>
      <div class="menubar__right">
        <span class="hide-sm"><i class="status-dot"></i>Available for freelance</span>
        <span class="hide-sm mono" id="clock"></span>
        <button class="theme-btn" id="themeBtn" aria-label="Switch light / dark theme" title="Light / dark">
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>
        </button>
        <a href="contact.html" class="btn-share">Let's talk</a>
      </div>
    </header>
    <nav class="tabs" id="tabs">${tabs}</nav>
    <div class="ruler ruler--x"><div class="ruler__labels" id="rulerX"></div><i class="ruler__mark" id="markX"></i></div>
    <div class="ruler ruler--y"><div class="ruler__labels" id="rulerY"></div><i class="ruler__mark" id="markY"></i></div>
    <aside class="toolbar">
      <button class="tool active" data-tool="select" data-tip="Select (V)">${ICONS.select}</button>
      <button class="tool" data-tool="brush" data-tip="Brush — draw! (B)">${ICONS.brush}</button>
      <button class="tool" data-tool="eraser" data-tip="Clear drawing (E)">${ICONS.eraser}</button>
      <hr>
      <button class="swatch active" style="--c:#25b4ec" data-color="#25b4ec" aria-label="Orange"></button>
      <button class="swatch" style="--c:#ff4d17" data-color="#ff4d17" aria-label="Blue"></button>
      <button class="swatch" style="--c:#131312" data-color="#131312" aria-label="Ink"></button>
      <button class="swatch" style="--c:#7b5cff" data-color="#7b5cff" aria-label="Violet"></button>
      <hr>
      <button class="tool" data-top data-tip="Back to top">${ICONS.up}</button>
    </aside>
    <aside class="panel" id="panel">
      <section class="panel__sec" id="panelMain"><h4 class="mono">Layers <span id="layerCount"></span></h4><ul class="layers" id="layers"></ul></section>
      <section class="panel__sec" id="panelProps"><h4 class="mono">Properties</h4></section>
      <section class="panel__sec"><h4 class="mono">Swatches</h4>
        <div class="panel__swatches"><span style="--c:#131312"></span><span style="--c:#25b4ec"></span><span style="--c:#ff4d17"></span><span style="--c:#dcff4f"></span><span style="--c:#ebe8e1"></span></div>
      </section>
    </aside>
    <footer class="statusbar mono">
      <span><b>100%</b></span><span id="coords">X 0 · Y 0</span><span>Layer: <b id="layerName">—</b></span>
      <span class="push" id="toolName">Tool: Select</span><span id="scrollPct">0%</span><span>W.MEHDI v2.0</span>
    </footer>
    <div class="selbox" id="selbox"><i></i><i></i><i></i><i></i><span class="selbox__tag" id="seltag"></span></div>
    <button class="to-top" id="toTop" aria-label="Back to top">
      <svg class="ring" viewBox="0 0 58 58"><circle cx="29" cy="29" r="25.5" /><circle class="progress" cx="29" cy="29" r="25.5" /></svg>
      ${ICONS.up}
    </button>`);

  // footer artboard + lightbox
  const socialLinks = Object.entries(CONTACT.socials).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join("");
  canvas.insertAdjacentHTML("beforeend", `
    <section class="board board--ink foot" data-layer="Footer">
      <div class="foot__cols">
        <div><small class="mono">Pages</small>${PAGES.map((p) => `<a href="${p.href}">${p.label}</a>`).join("")}</div>
        <div><small class="mono">Contact</small><a href="mailto:${CONTACT.email}">${CONTACT.email}</a>
          <a href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener">WhatsApp ${CONTACT.whatsappLabel}</a><span>Témara, Morocco</span></div>
        <div><small class="mono">Follow</small>${socialLinks}</div>
      </div>
      <div class="foot__big">W.<em>Mehdi</em></div>
      <div class="foot__row mono"><span>© ${new Date().getFullYear()} Mehdi Wahbi — All rights reserved</span><span>Saved · W.MEHDI Studio v2.0</span></div>
    </section>`);
  document.body.insertAdjacentHTML("beforeend", `
    <div class="lightbox" id="lightbox">
      <div class="lightbox__top mono"><span>Preview mode</span><button class="lb-btn" id="lbClose" aria-label="Close">✕</button></div>
      <button class="lb-btn lightbox__arrow lightbox__arrow--prev" data-step="-1" aria-label="Previous">←</button>
      <button class="lb-btn lightbox__arrow lightbox__arrow--next" data-step="1" aria-label="Next">→</button>
      <div class="lightbox__media" id="lbMedia"></div>
      <div class="lightbox__cap" id="lbCap"></div>
    </div>`);

  // page props template → panel
  const props = $("#props");
  if (props) $("#panelProps").appendChild(props.content.cloneNode(true));
  else if (page !== "project") $("#panelProps").remove();   // the project page fills it itself

  // Morocco clock
  const clock = $("#clock");
  const tick = () => (clock.textContent = "Témara " + new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(new Date()));
  tick(); setInterval(tick, 30000);

  document.body.classList.add("ready");
})();

/* ---------- Artboard labels ("Cover — 1180 × 760") ---------- */
function labelBoards() {
  $$(".board[data-layer]").forEach((b) => {
    let label = b.querySelector(":scope > .board__label");
    if (!label) {
      label = document.createElement("div");
      label.className = "board__label mono";
      b.prepend(label);
    }
    label.innerHTML = `<b>${b.dataset.layer}</b><span class="dim">${Math.round(b.offsetWidth)} × ${Math.round(b.offsetHeight)}</span>`;
  });
}

/* ============ SMOOTH SCROLL ============ */
const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

/* ============ PAGE TRANSITIONS (switching document tabs) ============ */
let leaving = false;
function leaveTo(url) {
  if (leaving) return;
  leaving = true;
  const target = $$(".tab").find((t) => url.endsWith(t.getAttribute("href")) || url.includes(t.getAttribute("href") + "?"));
  if (target) {
    $$(".tab").forEach((t) => t.classList.toggle("active", t === target));
    gsap.to(target.querySelector(".tab__load"), { scaleX: 1, duration: 0.5, ease: "power2.inOut" });
  }
  gsap.to(canvas, { opacity: 0, y: -16, filter: "blur(6px)", duration: 0.45, ease: "power2.in", onComplete: () => (location.href = url) });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const href = a.getAttribute("href");
  if (a.dataset.toolLink) { e.preventDefault(); setTool(a.dataset.toolLink); return; }
  // links to other websites (socials, Behance, WhatsApp…) always open in a new tab
  if (/^https?:/.test(href) && new URL(href).origin !== location.origin) {
    e.preventDefault();
    window.open(href, "_blank", "noopener");
    return;
  }
  if (!href || a.target === "_blank" || /^(mailto:|tel:)/.test(href)) return;
  if (href.startsWith("#")) {
    e.preventDefault();
    const t = document.querySelector(href);
    if (t) lenis.scrollTo(t, { offset: -120 });
    return;
  }
  const url = new URL(a.href, location.href);
  e.preventDefault();
  if (url.pathname === location.pathname && url.search === location.search) return lenis.scrollTo(0);
  leaveTo(a.href);
});
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  leaving = false;
  gsap.set(canvas, { clearProps: "all" });
  lenis.start();
});
addEventListener("keydown", (e) => {
  if (!e.altKey) return;
  const p = PAGES.find((p) => p.key === e.key);
  if (p) { e.preventDefault(); leaveTo(new URL(p.href, location.href).href); }
});

/* ============ THEME (light / dark) ============ */
$("#themeBtn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("wm2-theme", next); } catch (e) {}
  showToast(next === "dark" ? "Dark mode" : "Light mode");
});

/* ============ BACK TO TOP ============ */
const toTop = $("#toTop"), toTopRing = $("#toTop .progress");
toTop.addEventListener("click", () => lenis.scrollTo(0, { duration: 1.4 }));
lenis.on("scroll", ({ scroll, limit }) => {
  toTop.classList.toggle("show", scroll > 500);
  toTopRing.style.strokeDashoffset = 160 - 160 * (scroll / (limit || 1));
});

/* ============ RULERS + STATUS BAR ============ */
const rulerX = $("#rulerX"), rulerY = $("#rulerY");
function drawRulerX() {
  const w = rulerX.parentElement.offsetWidth;
  let html = "";
  for (let x = 0; x < w; x += 100) html += `<span style="left:${x}px">${x}</span>`;
  rulerX.innerHTML = html;
}
function drawRulerY(scroll = 0) {
  const h = rulerY.parentElement.offsetHeight;
  const off = scroll % 100;
  let html = "";
  for (let y = -off; y < h; y += 100) if (y >= 0) html += `<span style="top:${y}px">${Math.round(scroll + y)}</span>`;
  rulerY.innerHTML = html;
}
drawRulerX(); drawRulerY();
addEventListener("resize", () => { drawRulerX(); drawRulerY(lenis.scroll); labelBoards(); });

const coords = $("#coords"), markX = $("#markX"), markY = $("#markY");
addEventListener("mousemove", (e) => {
  const rx = rulerX.parentElement.getBoundingClientRect(), ry = rulerY.parentElement.getBoundingClientRect();
  markX.style.transform = `translateX(${e.clientX - rx.left}px)`;
  markY.style.transform = `translateY(${e.clientY - ry.top}px)`;
  coords.textContent = `X ${Math.max(0, Math.round(e.clientX - rx.left))} · Y ${Math.max(0, Math.round(e.clientY - ry.top + lenis.scroll))}`;
});
lenis.on("scroll", ({ scroll, limit }) => {
  drawRulerY(scroll);
  $("#scrollPct").textContent = Math.round((scroll / (limit || 1)) * 100) + "%";
  refreshSelection();
});

/* ============ SELECTION BOX (hover any element) ============ */
const selbox = $("#selbox"), seltag = $("#seltag");
let selTarget = null;
function refreshSelection() {
  if (!selTarget) return selbox.classList.remove("on");
  const r = selTarget.getBoundingClientRect();
  Object.assign(selbox.style, { transform: `translate(${r.left}px, ${r.top}px)`, width: r.width + "px", height: r.height + "px" });
  const name = selTarget.dataset.select || selTarget.dataset.layer || selTarget.tagName.toLowerCase();
  seltag.innerHTML = `${name}<b>${Math.round(r.width)} × ${Math.round(r.height)}</b>`;
  selbox.classList.add("on");
}
if (finePointer) {
  canvas.addEventListener("mouseover", (e) => {
    selTarget = e.target.closest("[data-select]") || null;
    refreshSelection();
  });
  canvas.addEventListener("mouseleave", () => { selTarget = null; refreshSelection(); });
}

/* ============ TOOLS: select / brush / eraser ============ */
const toast = document.createElement("div");
toast.className = "toast mono";
Object.assign(toast.style, { position: "fixed", left: "50%", bottom: "46px", transform: "translate(-50%, 20px)", zIndex: 90, padding: "9px 14px", borderRadius: "8px", background: "var(--ink)", color: "var(--board)", opacity: 0, pointerEvents: "none", transition: "all .3s" });
document.body.appendChild(toast);
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  Object.assign(toast.style, { opacity: 1, transform: "translate(-50%, 0)" });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => Object.assign(toast.style, { opacity: 0, transform: "translate(-50%, 20px)" }), 2600);
}

const ink = document.createElement("canvas");
ink.className = "ink";
canvas.appendChild(ink);
const ictx = ink.getContext("2d");
const strokes = [];
let color = "#25b4ec", drawing = null;

function sizeInk() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  ink.width = canvas.offsetWidth * dpr; ink.height = canvas.scrollHeight * dpr;
  ink.style.width = canvas.offsetWidth + "px"; ink.style.height = canvas.scrollHeight + "px";
  ictx.setTransform(dpr, 0, 0, dpr, 0, 0);
  strokes.forEach(paintStroke);
}
function paintStroke(s) {
  ictx.strokeStyle = s.color; ictx.lineWidth = 4; ictx.lineCap = ictx.lineJoin = "round";
  ictx.beginPath();
  s.pts.forEach((p, i) => {
    if (!i) return ictx.moveTo(p[0], p[1]);
    const prev = s.pts[i - 1];
    ictx.quadraticCurveTo(prev[0], prev[1], (prev[0] + p[0]) / 2, (prev[1] + p[1]) / 2);
  });
  ictx.stroke();
}
ink.addEventListener("pointerdown", (e) => {
  drawing = { color, pts: [[e.offsetX, e.offsetY]] };
  strokes.push(drawing);
  ink.setPointerCapture(e.pointerId);
});
ink.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  drawing.pts.push([e.offsetX, e.offsetY]);
  const n = drawing.pts.length;
  ictx.strokeStyle = drawing.color; ictx.lineWidth = 4; ictx.lineCap = "round";
  ictx.beginPath(); ictx.moveTo(...drawing.pts[n - 2]); ictx.lineTo(...drawing.pts[n - 1]); ictx.stroke();
});
ink.addEventListener("pointerup", () => (drawing = null));
new ResizeObserver(() => sizeInk()).observe(canvas);

function setTool(tool) {
  if (tool === "eraser") {
    strokes.length = 0;
    ictx.clearRect(0, 0, ink.width, ink.height);
    showToast("Drawing cleared");
    return;
  }
  document.body.classList.toggle("tool-brush", tool === "brush");
  $$(".tool[data-tool]").forEach((t) => t.classList.toggle("active", t.dataset.tool === tool));
  $("#toolName").textContent = "Tool: " + (tool === "brush" ? "Brush" : "Select");
  if (tool === "brush") { selTarget = null; refreshSelection(); showToast("Brush on — draw anywhere on the page. Press V to stop."); }
}
$$(".tool[data-tool]").forEach((t) => t.addEventListener("click", () => setTool(t.dataset.tool)));
$$(".swatch").forEach((s) => s.addEventListener("click", () => {
  color = s.dataset.color;
  $$(".swatch").forEach((x) => x.classList.toggle("active", x === s));
  setTool("brush");
}));
$("[data-top]").addEventListener("click", () => lenis.scrollTo(0));
addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea, select") || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === "v") setTool("select");
  if (k === "b") setTool("brush");
  if (k === "e") setTool("eraser");
});

/* ============ LAYERS PANEL ============ */
function buildLayers() {
  const list = $("#layers");
  if (!list) return;
  const boards = $$(".board[data-layer]");
  $("#layerCount").textContent = boards.length;
  list.innerHTML = boards.map((b, i) => `<li><button data-i="${i}"><i></i>${b.dataset.layer}<small>${pad(i + 1)}</small></button></li>`).join("");
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) lenis.scrollTo(boards[btn.dataset.i], { offset: -120 });
  });
  boards.forEach((b, i) => ScrollTrigger.create({
    trigger: b, start: "top 55%", end: "bottom 55%",
    onToggle: (st) => {
      if (!st.isActive) return;
      $$("button", list).forEach((x) => x.classList.toggle("active", +x.dataset.i === i));
      $("#layerName").textContent = b.dataset.layer;
    },
  }));
}

/* ============ LIGHTBOX ============ */
const lightbox = $("#lightbox"), lbMedia = $("#lbMedia"), lbCap = $("#lbCap");
let lbGallery = null;
function openLightbox({ image, video, youtube, title = "", subtitle = "" }) {
  lbGallery = null;
  lightbox.classList.remove("has-nav");
  if (youtube) lbMedia.innerHTML = `<iframe src="https://www.youtube.com/embed/${youtube}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  else if (video) lbMedia.innerHTML = `<video src="${video}" controls autoplay playsinline></video>`;
  else lbMedia.innerHTML = `<img src="${image}" alt="${title}" />`;
  lbCap.innerHTML = title ? `<h3>${title}</h3><p class="mono">${subtitle}</p>` : "";
  lightbox.classList.add("open");
  lenis.stop();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  setTimeout(() => (lbMedia.innerHTML = ""), 300);
  lenis.start();
}
function openGallery(list, index) {
  const w = list[index];
  openLightbox({
    image: w.type === "image" ? encodeURI(w.src) : null,
    video: w.type === "video" ? encodeURI(w.src) : null,
    title: workTitle(w),
    subtitle: `${categoryChain(w.path).map((n) => n.label).join(" / ")} — ${index + 1} of ${list.length}`,
  });
  if (list.length > 1) { lbGallery = { list, index }; lightbox.classList.add("has-nav"); }
}
const stepLightbox = (d) => lbGallery && openGallery(lbGallery.list, (lbGallery.index + d + lbGallery.list.length) % lbGallery.list.length);
$("#lbClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
$$(".lightbox__arrow").forEach((b) => b.addEventListener("click", () => stepLightbox(+b.dataset.step)));
addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") stepLightbox(1);
  if (e.key === "ArrowLeft") stepLightbox(-1);
});

/* =========================================================
   CONTENT HELPERS
   ========================================================= */
const ALL_WORKS = typeof WORKS !== "undefined" ? WORKS : [];
const workTitle = (w) => w.title || categoryChain(w.path).at(-1).label;
const inPath = (itemPath, path) => !path || itemPath === path || itemPath.startsWith(path + "/");
function fileName(p) {
  const ext = p.path.startsWith("videos") ? "prproj" : p.path.includes("logos") ? "ai" : "psd";
  return `${p.id}.${ext}`;
}
// fills "1080 × 1080" next to an image once it has loaded
function sizeTag(img, out) {
  const set = () => img.naturalWidth && (out.textContent = `${img.naturalWidth} × ${img.naturalHeight}`);
  img.complete ? set() : img.addEventListener("load", set, { once: true });
}

/* ---------- Placeholder blocks for empty folders ---------- */
function makePlaceholders(filled) {
  const items = [];
  const walk = (nodes, parents, hue) => nodes.forEach((node, i) => {
    const chain = [...parents, node];
    const h = hue ?? node.hue;
    if (node.children) return walk(node.children, chain, h);
    const path = chain.map((n) => n.id).join("/");
    if (filled.has(path)) return;
    const ratio = node.ratio || chain.findLast((n) => n.ratio)?.ratio || "1/1";
    const count = chain.length === 3 ? 2 : chain.length === 1 ? 6 : 3;
    for (let k = 0; k < count; k++) items.push({
      placeholder: true, path, ratio,
      title: chain.slice(1).map((n) => n.label).join(" / ") || node.label,
      color: `hsl(${h + ((i * 37 + k * 11) % 80) - 40} 80% ${66 + ((i + k) % 3) * 7}%)`,
    });
  });
  walk(CATEGORIES, [], null);
  return items;
}

/* =========================================================
   PAGES
   ========================================================= */

/* ---------- Home ---------- */
function initHome() {
  // typewriter
  const out = $("#typed");
  if (out) {
    let r = 0, i = 0, del = false;
    (function type() {
      const word = ROLES[r];
      out.textContent = word.slice(0, i);
      if (!del && i < word.length) i++;
      else if (del && i > 0) i--;
      else if (!del) { del = true; return setTimeout(type, 1500); }
      else { del = false; r = (r + 1) % ROLES.length; }
      setTimeout(type, del ? 40 : 85);
    })();
  }

  // featured artboards
  const ab = $("#artboards");
  if (ab) {
    ab.innerHTML = PROJECTS.filter((p) => p.featured).map((p) => `
      <a href="project.html?id=${p.id}" class="ab" data-reveal>
        <div class="ab__label mono"><b>${categoryChain(p.path).at(-1).label}</b><span class="dim"></span></div>
        <div class="ab__frame" data-select="${p.title}"><img src="${p.cover}" alt="${p.title}" loading="lazy" /></div>
        <h3 class="ab__title">${p.title}</h3>
        <p class="ab__meta">${categoryLabel(p)} · ${p.year}</p>
      </a>`).join("");
    $$(".ab", ab).forEach((a) => sizeTag(a.querySelector("img"), a.querySelector(".dim")));
  }

  // folders: count real files per category
  $$(".folder[data-cat]").forEach((f) => {
    const cat = f.dataset.cat;
    const items = [...PROJECTS.map((p) => ({ path: p.path, img: p.cover })), ...ALL_WORKS.map((w) => ({ path: w.path, img: w.type === "image" ? encodeURI(w.src) : null }))]
      .filter((it) => inPath(it.path, cat));
    f.querySelector("[data-count]").textContent = items.length ? `${items.length} files` : "Empty — coming soon";
    const peek = f.querySelector(".folder__peek");
    const img = items.find((it) => it.img)?.img;
    if (img) peek.innerHTML = `<img src="${img}" alt="" loading="lazy" />`;
    else peek.style.background = "repeating-linear-gradient(45deg,#fff 0 8px,#f1eee8 8px 16px)";
  });

  // timeline waveform
  $$(".track--audio .clip").forEach((c) => {
    c.innerHTML = Array.from({ length: 60 }, () => `<i style="height:${20 + Math.random() * 80}%"></i>`).join("");
  });
}

function initTimeline() {
  const tl = $(".timeline");
  if (!tl) return;
  const head = $("#playhead"), tc = $("#tc"), now = $("#nowPlaying");
  const lane = $(".track__lane", tl);
  const clips = $$(".track:not(.track--audio) .clip", tl);
  ScrollTrigger.create({
    trigger: tl, start: "top 75%", end: "bottom 25%", scrub: 0.4,
    onUpdate: (st) => {
      const p = st.progress;
      head.style.left = `calc(${lane.offsetLeft}px + ${p} * (100% - ${lane.offsetLeft}px))`;
      const frames = Math.floor(p * 60 * 25);
      tc.textContent = `00:${pad(Math.floor(frames / 1500))}:${pad(Math.floor(frames / 25) % 60)}:${pad(frames % 25)}`;
      const pct = p * 100;
      let live = null;
      clips.forEach((c) => {
        const s = +c.style.getPropertyValue("--s"), w = +c.style.getPropertyValue("--w");
        const on = pct >= s && pct <= s + w;
        c.classList.toggle("live", on);
        if (on && c.closest(".track").dataset.main !== undefined) live = c.dataset.label;
      });
      if (live) now.textContent = live;
    },
  });
}

/* ---------- Work: folder tree + gallery ---------- */
function initWork() {
  const gallery = $("#gallery");
  if (!gallery) return;
  const real = [...PROJECTS.map((p) => ({ ...p, project: true })), ...ALL_WORKS.map((w) => ({ ...w, piece: true }))];
  const items = [...real, ...(SHOW_PLACEHOLDERS ? makePlaceholders(new Set(real.map((r) => r.path))) : [])];
  const count = (path) => items.filter((it) => inPath(it.path, path)).length;
  let sel = (new URLSearchParams(location.search).get("cat") || "").split("/").filter(Boolean);
  let pieces = [];

  // panel → folder tree
  $("#panelMain").innerHTML = `<h4 class="mono">Assets <span>my work/</span></h4><ul class="tree" id="tree"></ul>`;
  const tree = $("#tree");

  function treeHTML(nodes, parent) {
    return nodes.map((n) => {
      const path = parent ? parent + "/" + n.id : n.id;
      const open = sel.join("/") === path || sel.join("/").startsWith(path + "/") || !parent;
      return `<li class="${n.children && !open ? "collapsed" : ""}">
        <button data-path="${path}" class="${sel.join("/") === path ? "active" : ""}"><span class="ico"></span>${n.label}<small>${count(path)}</small></button>
        ${n.children ? `<ul>${treeHTML(n.children, path)}</ul>` : ""}</li>`;
    }).join("");
  }

  function render(animate) {
    const chain = categoryChain(sel.join("/"));
    sel = chain.map((n) => n.id);
    const path = sel.join("/");

    tree.innerHTML = `<li><button data-path="" class="${path ? "" : "active"}"><span class="ico"></span>All work<small>${items.length}</small></button></li>` + treeHTML(CATEGORIES, "");

    // mobile chips: siblings of the deepest level
    const level = chain.length && chain.at(-1).children ? chain.at(-1).children : chain.length > 1 ? chain.at(-2).children : chain.length ? CATEGORIES : CATEGORIES;
    const base = chain.length && chain.at(-1).children ? path : chain.slice(0, -1).map((n) => n.id).join("/");
    $("#catChips").innerHTML = `<button data-path="${chain.length ? chain.slice(0, -1).map((n) => n.id).join("/") : ""}">← Up</button>` +
      level.map((n) => { const p = base ? base + "/" + n.id : n.id; return `<button data-path="${p}" class="${p === path ? "active" : ""}">${n.label}</button>`; }).join("");

    $("#pathbar").innerHTML = `<button data-path="">my work</button>` +
      chain.map((n, i) => `<i>/</i><button data-path="${sel.slice(0, i + 1).join("/")}">${n.id}</button>`).join("") +
      `<span class="pathbar__count">${count(path)} items</span>`;

    const shown = items.filter((it) => inPath(it.path, path));
    pieces = shown.filter((it) => it.piece);
    gallery.innerHTML = shown.map((it) => {
      if (it.placeholder) return `
        <div class="piece piece--ph" data-select="Empty slot · ${it.path}">
          <div class="piece__frame" style="aspect-ratio:${it.ratio};background:${it.color}"><span class="mono">my work/${it.path}</span><strong>Your work here</strong></div>
          <p class="piece__title">${it.title}</p>
        </div>`;
      if (it.project) return `
        <a href="project.html?id=${it.id}" class="piece">
          <div class="piece__frame" data-select="${it.title}"><img src="${it.cover}" alt="${it.title}" loading="lazy" /></div>
          <p class="piece__title">${it.title}</p>
        </a>`;
      return `
        <button class="piece" data-piece="${pieces.indexOf(it)}">
          <div class="piece__frame" data-select="${workTitle(it)}">
            ${it.type === "video" ? `<video src="${encodeURI(it.src)}" muted loop playsinline preload="metadata"></video><span class="play">▶ PLAY</span>`
              : `<img src="${encodeURI(it.src)}" alt="${workTitle(it)}" width="${it.w}" height="${it.h}" loading="lazy" />`}
          </div>
          <p class="piece__title">${workTitle(it)}</p>
        </button>`;
    }).join("");

    history.replaceState(null, "", path ? `?cat=${path}` : location.pathname);
    if (animate) gsap.from(gallery.children, { opacity: 0, y: 30, duration: 0.5, stagger: { each: 0.025, amount: 0.5 }, ease: "power3.out" });
    ScrollTrigger.refresh();
    sizeInk();
  }

  const go = (e) => {
    const b = e.target.closest("[data-path]");
    if (!b) return;
    sel = b.dataset.path.split("/").filter(Boolean);
    render(true);
  };
  tree.addEventListener("click", go);
  $("#catChips").addEventListener("click", go);
  $("#pathbar").addEventListener("click", go);
  gallery.addEventListener("click", (e) => {
    const c = e.target.closest("[data-piece]");
    if (c) openGallery(pieces, +c.dataset.piece);
  });
  if (finePointer) {
    gallery.addEventListener("mouseover", (e) => e.target.closest(".piece")?.querySelector("video")?.play());
    gallery.addEventListener("mouseout", (e) => e.target.closest(".piece")?.querySelector("video")?.pause());
  }
  render(false);
}

/* ---------- Project page ---------- */
function initProject() {
  const root = $("#project");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const index = Math.max(0, PROJECTS.findIndex((p) => p.id === id));
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  document.title = `${p.title} — W.MEHDI Studio`;

  // an extra document tab for the open project
  $("#tabs").insertAdjacentHTML("beforeend", `<a href="project.html?id=${p.id}" class="tab active"><i class="tab__dot"></i>${fileName(p)}<span class="tab__x">×</span><i class="tab__load"></i></a>`);

  const media = p.youtube
    ? `<section class="board" data-layer="Video" style="padding:0"><iframe style="width:100%;aspect-ratio:16/9;border:0;display:block" src="https://www.youtube.com/embed/${p.youtube}?rel=0" allowfullscreen></iframe></section>`
    : p.video ? `<section class="board" data-layer="Video" style="padding:0"><video src="${p.video}" controls playsinline poster="${p.cover}" style="width:100%"></video></section>` : "";

  root.outerHTML = `
    <section class="board" data-layer="Header">
      <a href="work.html?cat=${p.path}" class="back mono">← my work/${p.path}</a>
      <div class="kicker mono"><span>${categoryLabel(p)}</span><span>N° ${pad(index + 1)} / ${pad(PROJECTS.length)}</span></div>
      <h1 class="project-title">${p.title}</h1>
      <dl class="project-meta">
        <div><dt class="mono">Client</dt><dd>${p.client}</dd></div>
        <div><dt class="mono">Role</dt><dd>${p.role}</dd></div>
        <div><dt class="mono">Year</dt><dd>${p.year}</dd></div>
        <div><dt class="mono">Tools</dt><dd>${p.tools.join(", ") || "—"}</dd></div>
      </dl>
    </section>
    <section class="board cover" data-layer="Cover"><img src="${p.cover}" alt="${p.title}" data-select="${p.title}" /></section>
    <section class="board" data-layer="Brief">
      <div class="desc">
        <span class="mono" style="color:var(--muted)">( The brief )</span>
        <div><p>${p.description}</p>
        ${p.behance ? `<a href="${p.behance}" target="_blank" rel="noopener" class="link">View on Behance ↗</a>` : ""}</div>
      </div>
    </section>
    ${media}
    <section class="board board--bare" data-layer="Artboards">
      <div class="shots">${p.gallery.map((src, i) => `<button data-src="${src}" data-select="Artboard ${pad(i + 1)}"><img src="${src}" alt="${p.title} ${i + 1}" loading="lazy" /></button>`).join("")}</div>
    </section>
    <a href="project.html?id=${next.id}" class="board board--ink next" data-layer="Next project">
      <div class="next__bg" style="background-image:url('${next.cover}')"></div>
      <span class="mono">Next file → ${fileName(next)}</span>
      <h2 class="h2">${next.title}</h2>
    </a>`;

  $("#panelProps").innerHTML = `<h4 class="mono">Properties</h4><dl class="props">
    <dt>File</dt><dd>${fileName(p)}</dd><dt>Client</dt><dd>${p.client}</dd><dt>Role</dt><dd>${p.role}</dd>
    <dt>Year</dt><dd>${p.year}</dd><dt>Folder</dt><dd>my work/${p.path}</dd><dt>Tools</dt><dd>${p.tools.join(", ") || "—"}</dd>
    ${p.behance ? `<dt>Behance</dt><dd><a href="${p.behance}" target="_blank" rel="noopener">Open ↗</a></dd>` : ""}</dl>`;

  $$(".shots button").forEach((b) => b.addEventListener("click", () => openLightbox({ image: b.dataset.src, title: p.title, subtitle: categoryLabel(p) })));
}

/* ---------- Contact ---------- */
function initContact() {
  const share = $("#share");
  if (share) {
    share.innerHTML = `<h4 class="mono">Share to</h4>
      <a href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener" style="--c:#28c840"><b>WA</b><span><small>WhatsApp</small>${CONTACT.whatsappLabel}</span></a>
      <a href="mailto:${CONTACT.email}" style="--c:#25b4ec"><b>@</b><span><small>Email</small>${CONTACT.email}</span></a>
      ${Object.entries(CONTACT.socials).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" style="--c:${SOCIAL_COLORS[n]}"><b>${n.slice(0, 2)}</b><span><small>${n}</small>${u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span></a>`).join("")}
      <div style="--c:#131312"><b>⌖</b><span><small>Based in</small>Témara, Morocco</span></div>`;
  }
  const form = $("#contactForm");
  if (!form) return;
  const pre = new URLSearchParams(location.search).get("service");
  if (pre) form.service.value = pre;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const formats = f.getAll("format").join(", ") || "—";
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nService: ${f.get("service")}\nFormats: ${formats}\n\n${f.get("message")}`;
    location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("New project — " + f.get("service"))}&body=${encodeURIComponent(body)}`;
  });
}

/* =========================================================
   BOOT
   ========================================================= */
initHome();
initWork();
initProject();
initContact();
labelBoards();
buildLayers();
initTimeline();
sizeInk();

function intro() {
  lenis.start();
  const tl = gsap.timeline();
  tl.from(canvas, { opacity: 0, y: 24, filter: "blur(8px)", duration: 0.8, ease: "power3.out", clearProps: "filter" });
  if ($(".hero")) {
    tl.from(".hero__title .word", { yPercent: 105, duration: 1.1, stagger: 0.1, ease: "expo.out" }, "-=0.5")
      .from(".hero [data-intro]", { y: 24, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" }, "-=0.8")
      .from(".hero .comment", { scale: 0.6, y: 20, opacity: 0, transformOrigin: "left bottom", duration: 0.8, ease: "back.out(1.6)" }, "-=0.6");
    drawPen(tl);
  }
  scrollAnimations();
}

function drawPen(tl) {
  const path = $(".hero__pen .curve");
  if (!path) return;
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  tl.to(path, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 0.4)
    .from(".hero__pen rect, .hero__pen line, .hero__pen circle", { scale: 0, transformOrigin: "center", opacity: 0, stagger: 0.06, duration: 0.4, ease: "back.out(2)" }, 1.2);
}

function scrollAnimations() {
  $$(".board").forEach((b, i) => {
    if (i === 0) return;
    gsap.from(b, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: b, start: "top 92%" } });
  });
  $$("[data-reveal]").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } }));
  $$("[data-count]").forEach((el) => {
    if (!/^\d+$/.test(el.dataset.count)) return;
    const o = { n: 0 };
    gsap.to(o, { n: +el.dataset.count, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => (el.textContent = Math.round(o.n)) });
  });
  $$(".lang__bar span").forEach((s) => gsap.from(s, { width: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 92%" } }));
  $$(".brush__stroke path").forEach((p) => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: p, start: "top 92%" } });
  });
  const line = $(".pipeline__line span");
  if (line) gsap.to(line, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".pipeline", start: "top 75%", end: "bottom 45%", scrub: true } });
  $$(".step").forEach((s, i) => gsap.from(s, { y: 30, opacity: 0, duration: 0.8, delay: i * 0.08, scrollTrigger: { trigger: ".pipeline", start: "top 80%" } }));
  ScrollTrigger.refresh();
}

if (!sessionStorage.getItem("wm2-visited")) {
  sessionStorage.setItem("wm2-visited", "1");
  document.body.insertAdjacentHTML("beforeend", `
    <div class="splash" id="splash"><div class="splash__card">
      <div class="splash__art"><i></i><i></i><span>W.</span></div>
      <div class="splash__body"><h2>W.MEHDI Studio</h2><p>Portfolio · version 2.0 · © ${new Date().getFullYear()} Mehdi Wahbi</p>
        <div class="splash__bar"><span id="splashBar"></span></div>
        <div class="splash__status mono"><span id="splashMsg">Loading brushes…</span><span id="splashPct">0%</span></div></div>
    </div></div>`);
  const msgs = ["Loading brushes…", "Mixing swatches…", "Aligning artboards…", `Opening ${PAGES.find((p) => p.id === page)?.file || "project"}…`];
  const o = { v: 0 };
  gsap.timeline()
    .from(".splash__card", { y: 40, opacity: 0, scale: 0.96, duration: 0.7, ease: "power3.out" })
    .to(o, {
      v: 100, duration: 1.8, ease: "power1.inOut",
      onUpdate: () => {
        $("#splashBar").style.width = o.v + "%";
        $("#splashPct").textContent = Math.round(o.v) + "%";
        $("#splashMsg").textContent = msgs[Math.min(msgs.length - 1, Math.floor(o.v / 25))];
      },
    })
    .to(".splash__card", { scale: 0.92, opacity: 0, duration: 0.4, ease: "power2.in" })
    .to("#splash", { opacity: 0, duration: 0.35, onComplete: () => $("#splash").remove() })
    .add(intro, "-=0.2");
} else {
  intro();
}
