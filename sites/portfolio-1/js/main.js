/* =========================================================
   W.MEHDI — Portfolio scripts (shared by every page)
   ========================================================= */

/* ---------- Safety net: if js/i18n.js didn't load (e.g. an old cached page),
   keep the site working in English instead of stopping on a black screen ---------- */
if (typeof t === "undefined") {
  window.LANGS = { en: "EN" };
  window.LANG = "en";
  window.t = (s) => s;
  window.translateDOM = () => {};
}

/* ---------- Your contact info (used in header/footer) ---------- */
const CONTACT = {
  email: "mehdiartwi@gmail.com",
  whatsapp: "212658662185",          // international format, no "+"
  whatsappLabel: "+212 6 58 66 21 85",
  socials: {
    Behance: "https://www.behance.net/mehdiwahbi",
    Instagram: "https://www.instagram.com/w.mehdi.designer/",
    LinkedIn: "https://www.linkedin.com/in/mehdiwahbi/",
    Facebook: "https://www.facebook.com/profile.php?id=61575461819055",
  },
};

const PAGES = [
  { href: "index.html", label: "Home" },
  { href: "about.html", label: "About" },
  { href: "services.html", label: "Services" },
  { href: "work.html", label: "Work" },
  { href: "contact.html", label: "Contact" },
];
const ROLES = ["Graphic Designer", "Video Editor", "Motion Designer", "Illustrator", "Photographer"].map(t);

gsap.registerPlugin(ScrollTrigger);
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const currentPage = document.body.dataset.page;

/* =========================================================
   LAYOUT — header, menu, footer, cursor and transition curtain
   are injected here so you only edit them once.
   ========================================================= */
(function renderLayout() {
  const links = PAGES.filter((p) => p.label !== "Home")
    .map((p) => `<a href="${p.href}" class="${p.href.startsWith(currentPage) ? "active" : ""}" data-cursor="hover">${p.label}</a>`).join("");
  const mobileLinks = PAGES
    .map((p, i) => `<a href="${p.href}" class="${p.href.startsWith(currentPage) ? "active" : ""}"><small>0${i + 1}</small>${p.label}</a>`).join("");
  const socials = Object.entries(CONTACT.socials)
    .map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener" data-cursor="hover">${name}</a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <div class="curtain" id="curtain"><div class="curtain__logo">W<span>.</span>MEHDI</div></div>
    <div class="cursor" id="cursor"></div>
    <div class="cursor-follower" id="cursorFollower"><span id="cursorText"></span></div>
    <div class="noise"></div>
    <header class="nav" id="nav">
      <a href="index.html" class="nav__logo" data-cursor="hover">
        <span class="nav__logo-mark">W</span>
        <span class="nav__logo-text">W.MEHDI<small>Graphic Designer</small></span>
      </a>
      <nav class="nav__links">${links}</nav>
      <div class="nav__tools">
        <div class="lang-switch" role="group" aria-label="Language">
          ${Object.entries(LANGS).map(([code, label]) => `<button data-lang="${code}" class="${code === LANG ? "active" : ""}" data-cursor="hover">${label}</button>`).join("")}
        </div>
        <button class="theme-btn" id="themeBtn" data-cursor="hover" aria-label="Light / dark theme">
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>
        </button>
      </div>
      <a href="contact.html" class="btn btn--small magnetic" data-cursor="hover"><span>Let's talk</span></a>
      <button class="nav__burger" id="burger" aria-label="Open menu"><span></span><span></span></button>
    </header>
    <div class="mobile-menu" id="mobileMenu">
      <div class="mobile-menu__links">${mobileLinks}</div>
      <div class="mobile-menu__foot"><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
    </div>`);

  document.body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
      <div class="container footer__cta">
        <span class="eyebrow">Have an idea in mind?</span>
        <a href="contact.html" class="footer__cta-link" data-cursor="view" data-cursor-text="Contact">Let's work together <span>↗</span></a>
      </div>
      <div class="container footer__cols">
        <div><small>Pages</small>${PAGES.map((p) => `<a href="${p.href}" data-cursor="hover">${p.label}</a>`).join("")}</div>
        <div><small>Contact</small>
          <a href="mailto:${CONTACT.email}" data-cursor="hover">${CONTACT.email}</a>
          <a href="https://wa.me/${CONTACT.whatsapp}" target="_blank" rel="noopener" data-cursor="hover">WhatsApp</a>
          <span>Témara, Morocco</span>
        </div>
        <div><small>Follow</small>${socials}</div>
      </div>
      <div class="footer__big">W.MEHDI</div>
      <div class="container footer__row">
        <span>© ${new Date().getFullYear()} Mehdi Wahbi. ${t("All rights reserved.")}</span>
        <a href="#top" data-cursor="hover">Back to top ↑</a>
      </div>
    </footer>
    <div class="lightbox" id="lightbox">
      <button class="lightbox__close" id="lightboxClose" data-cursor="hover" aria-label="Close">✕</button>
      <button class="lightbox__arrow lightbox__arrow--prev" data-step="-1" data-cursor="hover" aria-label="Previous">←</button>
      <button class="lightbox__arrow lightbox__arrow--next" data-step="1" data-cursor="hover" aria-label="Next">→</button>
      <div class="lightbox__media" id="lightboxMedia"></div>
      <div class="lightbox__caption" id="lightboxCaption"></div>
    </div>
    <button class="to-top" id="toTop" data-cursor="hover" aria-label="Back to top">
      <svg class="to-top__ring" viewBox="0 0 58 58"><circle cx="29" cy="29" r="26" /><circle class="to-top__progress" cx="29" cy="29" r="26" /></svg>
      <svg class="to-top__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
    </button>`);

  document.body.classList.add("ready");
  document.querySelectorAll("[data-social]").forEach((box) => (box.innerHTML = socials));
  document.querySelectorAll("[data-email]").forEach((a) => { a.href = "mailto:" + CONTACT.email; a.querySelector("strong") && (a.querySelector("strong").textContent = CONTACT.email); });
  document.querySelectorAll("[data-whatsapp]").forEach((a) => { a.href = "https://wa.me/" + CONTACT.whatsapp; a.querySelector("strong") && (a.querySelector("strong").textContent = CONTACT.whatsappLabel); });
})();

/* ============ SMOOTH SCROLL (Lenis) ============ */
const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

/* ============ PAGE TRANSITIONS ============ */
const curtain = document.getElementById("curtain");
let leaving = false;

function leaveTo(url) {
  if (leaving) return;
  leaving = true;
  closeMenu();
  gsap.timeline({ onComplete: () => (window.location.href = url) })
    .set(curtain, { display: "grid", clipPath: "inset(100% 0 0 0)" })
    .to(curtain, { clipPath: "inset(0% 0 0 0)", duration: 0.8, ease: "expo.inOut" })
    .fromTo(".curtain__logo", { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4 }, "-=0.3");
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const href = a.getAttribute("href");
  // links to other websites (socials, Behance, WhatsApp…) always open in a new tab
  if (href && /^https?:/.test(href) && new URL(href).origin !== location.origin) {
    e.preventDefault();
    window.open(href, "_blank", "noopener");
    return;
  }
  if (!href || a.target === "_blank" || href.startsWith("mailto:") || href.startsWith("tel:")) return;

  if (href.startsWith("#")) {
    e.preventDefault();
    closeMenu();
    if (href === "#top") return lenis.scrollTo(0, { duration: 1.6 });
    const target = document.querySelector(href);
    if (target) lenis.scrollTo(target, { offset: -60, duration: 1.6 });
    return;
  }
  // same page → just scroll up
  const url = new URL(a.href, location.href);
  if (url.pathname === location.pathname && url.search === location.search) {
    e.preventDefault();
    closeMenu();
    return lenis.scrollTo(0, { duration: 1.4 });
  }
  e.preventDefault();
  leaveTo(a.href);
});

// coming back with the browser "back" button
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    leaving = false;
    gsap.set(curtain, { display: "none" });
    lenis.start();
  }
});

/* ============ LANGUAGE + THEME ============ */
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  if (b.dataset.lang === LANG) return;
  try { localStorage.setItem("wm-lang", b.dataset.lang); } catch (e) {}
  leaveTo(location.href);   // reload the page in the new language, with the curtain
}));
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("wm-theme", next); } catch (e) {}
});

/* ============ BACK TO TOP ============ */
const toTop = document.getElementById("toTop");
const toTopRing = toTop.querySelector(".to-top__progress");
toTop.addEventListener("click", () => lenis.scrollTo(0, { duration: 1.6 }));
lenis.on("scroll", ({ scroll, limit }) => {
  toTop.classList.toggle("show", scroll > 600);
  toTopRing.style.strokeDashoffset = 164 - 164 * (scroll / (limit || 1));
});

/* ============ MOBILE MENU ============ */
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
function closeMenu() {
  burger.classList.remove("open");
  mobileMenu.classList.remove("open");
}
burger.addEventListener("click", () => {
  const open = !mobileMenu.classList.contains("open");
  burger.classList.toggle("open", open);
  mobileMenu.classList.toggle("open", open);
  if (open) gsap.fromTo(".mobile-menu__links a", { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, delay: 0.25, ease: "power3.out" });
});

/* ============ NAV: hide on scroll down ============ */
const nav = document.getElementById("nav");
let lastY = 0;
lenis.on("scroll", ({ scroll }) => {
  nav.classList.toggle("scrolled", scroll > 40);
  nav.classList.toggle("hidden", scroll > lastY && scroll > 400 && !mobileMenu.classList.contains("open"));
  lastY = scroll;
});

/* ============ CUSTOM CURSOR ============ */
if (finePointer) {
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursorFollower");
  const cursorText = document.getElementById("cursorText");
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.1 });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.1 });
  const fxTo = gsap.quickTo(follower, "x", { duration: 0.5, ease: "power3" });
  const fyTo = gsap.quickTo(follower, "y", { duration: 0.5, ease: "power3" });

  window.addEventListener("mousemove", (e) => {
    xTo(e.clientX); yTo(e.clientY); fxTo(e.clientX); fyTo(e.clientY);
  });
  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-cursor]");
    follower.classList.remove("is-hover", "is-view");
    if (!el) return;
    if (el.dataset.cursor === "view") {
      follower.classList.add("is-view");
      cursorText.textContent = el.dataset.cursorText || "View";
    } else {
      follower.classList.add("is-hover");
    }
  });
}

/* ============ MAGNETIC / TILT / SERVICE IMAGE ============ */
function initHoverEffects() {
  if (!finePointer) return;
  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: "power3.out" });
    });
    el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" }));
  });
  document.querySelectorAll(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 900, duration: 0.6, ease: "power2.out" });
    });
    el.addEventListener("mouseleave", () => gsap.to(el, { rotateX: 0, rotateY: 0, duration: 1, ease: "elastic.out(1, 0.5)" }));
  });
  document.querySelectorAll(".service").forEach((s) => {
    const img = s.querySelector(".service__img");
    if (!img) return;
    s.addEventListener("mousemove", (e) => gsap.to(img, { left: e.clientX + 170, top: e.clientY, duration: 0.6, ease: "power3.out" }));
  });
}

/* ============ SPLIT TEXT (words) ============ */
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          w.className = "w";
          w.innerHTML = `<span>${part}</span>`;
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1) {
        walk(child);
      }
    });
  };
  walk(el);
}

/* ============ LIGHTBOX ============ */
const lightbox = document.getElementById("lightbox");
const lbMedia = document.getElementById("lightboxMedia");
const lbCaption = document.getElementById("lightboxCaption");

function openLightbox({ image, youtube, video, title = "", subtitle = "" }) {
  lightbox.gallery = null;   // set again by openGallery()
  lightbox.classList.remove("has-nav");
  if (youtube) lbMedia.innerHTML = `<iframe src="https://www.youtube.com/embed/${youtube}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  else if (video) lbMedia.innerHTML = `<video src="${video}" controls autoplay playsinline></video>`;
  else lbMedia.innerHTML = `<img src="${image}" alt="${title}" />`;
  lbCaption.innerHTML = title ? `<h3>${title}</h3><p>${subtitle}</p>` : "";
  lightbox.classList.add("open");
  lenis.stop();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  setTimeout(() => (lbMedia.innerHTML = ""), 400);
  lenis.start();
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
function stepLightbox(step) {
  const g = lightbox.gallery;
  if (g) openGallery(g.list, (g.index + step + g.list.length) % g.list.length);
}
lightbox.querySelectorAll(".lightbox__arrow").forEach((b) => b.addEventListener("click", () => stepLightbox(+b.dataset.step)));
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") stepLightbox(1);
  if (e.key === "ArrowLeft") stepLightbox(-1);
});

/* =========================================================
   PAGE-SPECIFIC BUILDERS (run only if the element exists)
   ========================================================= */

const projectCard = (p) => `
  <a href="project.html?id=${p.id}" class="project" data-cursor="view" data-cursor-text="${t(isVideo(p) ? "Play" : "View")}">
    <div class="project__media">
      <img src="${p.cover}" alt="${p.title}" loading="lazy" />
      <span class="project__cat">${categoryLabel(p)}</span>
      ${isVideo(p) ? '<span class="project__play">▶</span>' : ""}
    </div>
    <div class="project__info"><h3>${p.title}</h3><span>${p.year}</span></div>
  </a>`;

/* ---------- Placeholder blocks (one color family per category) ---------- */
function makePlaceholders(filled = new Set()) {   // filled = folders that already have real work
  const items = [];
  const walk = (nodes, parents, hue) => {
    nodes.forEach((node, i) => {
      const chain = [...parents, node];
      const h = hue ?? node.hue;
      if (node.children) return walk(node.children, chain, h);
      const path = chain.map((n) => n.id).join("/");
      if (filled.has(path)) return;
      const ratio = node.ratio || chain.findLast((n) => n.ratio)?.ratio || "1/1";
      const count = chain.length === 3 ? 2 : chain.length === 1 ? 6 : 3;
      for (let k = 0; k < count; k++) {
        items.push({
          placeholder: true, path, ratio,
          title: chain.slice(1).map((n) => n.label).join(" — ") || node.label,
          color: `hsl(${h + ((i * 37 + k * 11) % 90) - 45} 68% ${36 + ((i + k) % 3) * 9}%)`,
        });
      }
    });
  };
  walk(CATEGORIES, [], null);
  return items;
}

const placeholderCard = (p) => `
  <div class="project project--ph">
    <div class="project__media" style="aspect-ratio:${p.ratio};background:${p.color}">
      <span class="ph__label">${categoryChain(p.path).map((n) => n.label).join(" / ")}</span>
      <span class="ph__ratio">${p.ratio.replace("/", ":")}</span>
    </div>
    <div class="project__info"><h3>${p.title}</h3></div>
  </div>`;

/* ---------- Single pieces from the "my work" folder (js/works.js) ---------- */
const workSrc = (w) => encodeURI(w.src);
const workTitle = (w) => w.title || categoryChain(w.path).at(-1).label;

const workCard = (w, i) => `
  <button class="project project--piece" data-piece="${i}" data-cursor="view" data-cursor-text="${t(w.type === "video" ? "Play" : "Zoom")}">
    <div class="project__media">
      ${w.type === "video"
        ? `<video src="${workSrc(w)}" muted loop playsinline preload="metadata"></video><span class="project__play">▶</span>`
        : `<img src="${workSrc(w)}" alt="${workTitle(w)}" width="${w.w}" height="${w.h}" loading="lazy" />`}
      <span class="project__cat">${categoryChain(w.path).slice(1).map((n) => n.label).join(" · ")}</span>
    </div>
    <div class="project__info"><h3>${workTitle(w)}</h3></div>
  </button>`;

/* ---------- Work page: category → sub-category → industry ---------- */
function buildWorkGrid() {
  const grid = document.getElementById("workGrid");
  if (!grid) return;
  const nav = document.getElementById("workNav");
  const crumb = document.getElementById("workCrumb");
  const pieces = (typeof WORKS !== "undefined" ? WORKS : []).map((w) => ({ ...w, piece: true }));
  const real = [...PROJECTS, ...pieces];
  const items = [...real, ...(SHOW_PLACEHOLDERS ? makePlaceholders(new Set(real.map((it) => it.path))) : [])];
  let shownPieces = [];
  const countFor = (path) => items.filter((it) => !path || it.path === path || it.path.startsWith(path + "/")).length;

  // selection = list of ids, e.g. ["design", "posts", "insurance"]; read from work.html?cat=design/posts
  let selection = (new URLSearchParams(location.search).get("cat") || "").split("/").filter(Boolean);

  function chips(nodes, depth) {
    const parentPath = selection.slice(0, depth).join("/");
    const all = t(depth === 0 ? "All work" : "All");
    const btn = (id, label, path, active) =>
      `<button class="chip ${active ? "active" : ""}" data-depth="${depth}" data-id="${id}" data-cursor="hover">${label}<sup>${countFor(path)}</sup></button>`;
    return `<div class="chips chips--${depth}">
      ${btn("", all, parentPath, !selection[depth])}
      ${nodes.map((n) => btn(n.id, n.label, (parentPath ? parentPath + "/" : "") + n.id, selection[depth] === n.id)).join("")}
    </div>`;
  }

  function render(animate) {
    const chain = categoryChain(selection.join("/"));
    selection = chain.map((n) => n.id);   // drop unknown ids
    const path = selection.join("/");

    let html = chips(CATEGORIES, 0);
    chain.forEach((node, depth) => { if (node.children) html += chips(node.children, depth + 1); });
    nav.innerHTML = html;

    const shown = items.filter((it) => !path || it.path === path || it.path.startsWith(path + "/"));
    crumb.innerHTML = `${[t("All work"), ...chain.map((n) => n.label)].join(" <i>/</i> ")} <span>${shown.length} ${t("works")}</span>`;
    shownPieces = shown.filter((it) => it.piece);
    grid.innerHTML = shown.map((it) =>
      it.placeholder ? placeholderCard(it) : it.piece ? workCard(it, shownPieces.indexOf(it)) : projectCard(it)).join("");

    history.replaceState(null, "", path ? `?cat=${path}` : location.pathname);
    if (animate) gsap.from(grid.children, { opacity: 0, y: 40, duration: 0.6, stagger: { each: 0.03, amount: 0.6 }, ease: "power3.out" });
    ScrollTrigger.refresh();
  }

  nav.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const depth = +chip.dataset.depth;
    selection = selection.slice(0, depth);
    if (chip.dataset.id) selection.push(chip.dataset.id);
    render(true);
  });

  // pieces open in the lightbox, with ← → to walk through the ones on screen
  grid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-piece]");
    if (card) openGallery(shownPieces, +card.dataset.piece);
  });
  if (finePointer) {
    grid.addEventListener("mouseover", (e) => e.target.closest(".project--piece")?.querySelector("video")?.play());
    grid.addEventListener("mouseout", (e) => e.target.closest(".project--piece")?.querySelector("video")?.pause());
  }

  render(false);
}

function openGallery(list, index) {
  const w = list[index];
  openLightbox({
    image: w.type === "image" ? workSrc(w) : null,
    video: w.type === "video" ? workSrc(w) : null,
    title: workTitle(w),
    subtitle: `${categoryChain(w.path).map((n) => n.label).join(" · ")} — ${index + 1} / ${list.length}`,
  });
  lightbox.gallery = list.length > 1 ? { list, index } : null;
  lightbox.classList.toggle("has-nav", !!lightbox.gallery);
}

/* ---------- Home page: exhibition of featured works ---------- */
function buildExhibition() {
  const track = document.getElementById("exhibitionTrack");
  if (!track) return;
  const featured = PROJECTS.filter((p) => p.featured);
  track.innerHTML = featured.map((p, i) => `
    <a href="project.html?id=${p.id}" class="frame" data-cursor="view" data-cursor-text="Open">
      <div class="frame__img"><img src="${p.cover}" alt="${p.title}" loading="lazy" /></div>
      <div class="frame__label">
        <span>N° ${String(i + 1).padStart(2, "0")}</span>
        <h3>${p.title}</h3>
        <p>${categoryLabel(p)} · ${p.year}</p>
      </div>
    </a>`).join("") + `
    <a href="work.html" class="frame frame--more" data-cursor="view" data-cursor-text="Enter">
      <span>${t("See the full gallery")}</span><strong>${PROJECTS.length} ${t("works")} ${t("→")}</strong>
    </a>`;
}

/* ---------- Project detail page ---------- */
function buildProjectPage() {
  const root = document.getElementById("projectPage");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const index = Math.max(0, PROJECTS.findIndex((p) => p.id === id));
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  document.title = `${p.title} — Mehdi Wahbi`;

  const media = p.youtube
    ? `<div class="project-video"><iframe src="https://www.youtube.com/embed/${p.youtube}?rel=0" allow="encrypted-media; fullscreen" allowfullscreen></iframe></div>`
    : p.video ? `<div class="project-video"><video src="${p.video}" controls playsinline poster="${p.cover}"></video></div>` : "";

  root.innerHTML = `
    <section class="page-hero page-hero--project">
      <div class="container">
        <a href="work.html" class="back-link" data-cursor="hover">← Back to gallery</a>
        <span class="eyebrow intro-up">${categoryLabel(p)} — N° ${String(index + 1).padStart(2, "0")}</span>
        <h1 class="page-title"><span class="line"><span class="word">${p.title}</span></span></h1>
        <div class="project-meta intro-up">
          <div><small>Client</small><strong>${p.client}</strong></div>
          <div><small>Role</small><strong>${p.role}</strong></div>
          <div><small>Year</small><strong>${p.year}</strong></div>
          <div><small>Tools</small><strong>${p.tools.join(", ") || "—"}</strong></div>
        </div>
      </div>
    </section>
    <div class="project-cover"><div class="project-cover__inner"><img src="${p.cover}" alt="${p.title}" /></div></div>
    <section class="section project-body">
      <div class="container project-body__grid">
        <span class="eyebrow">( About the project )</span>
        <div>
          <p class="project-desc split">${p.description}</p>
          ${p.behance ? `<a href="${p.behance}" target="_blank" rel="noopener" class="link-arrow project-behance" data-cursor="hover">View on Behance <span>↗</span></a>` : ""}
        </div>
      </div>
      <div class="container">
        ${media}
        <div class="project-gallery">
          ${p.gallery.map((src, i) => `<button class="project-gallery__item" data-src="${src}" data-cursor="view" data-cursor-text="Zoom"><img src="${src}" alt="${p.title} ${i + 1}" loading="lazy" /></button>`).join("")}
        </div>
      </div>
    </section>
    <a href="project.html?id=${next.id}" class="next-project" data-cursor="view" data-cursor-text="Next">
      <div class="next-project__bg" style="background-image:url('${next.cover}')"></div>
      <div class="container">
        <span class="eyebrow">Next project</span>
        <h2>${next.title}</h2>
      </div>
    </a>`;

  root.querySelectorAll(".project-gallery__item").forEach((b) =>
    b.addEventListener("click", () => openLightbox({ image: b.dataset.src, title: p.title, subtitle: categoryLabel(p) })));
}

/* ---------- Hero: role rotator + particle canvas ---------- */
function initHero() {
  const rotator = document.getElementById("rotator");
  if (rotator) {
    let i = 0;
    setInterval(() => {
      i = (i + 1) % ROLES.length;
      gsap.to(rotator, {
        y: -20, opacity: 0, duration: 0.35, ease: "power2.in",
        onComplete: () => {
          rotator.textContent = ROLES[i];
          gsap.fromTo(rotator, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
        },
      });
    }, 2600);
  }

  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const mouse = { x: -9999, y: -9999 };
  let w, h, dots;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(110, Math.floor((w * h) / 14000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.4,
    }));
  }
  canvas.parentElement.addEventListener("mousemove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });

  let visible = true;
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(canvas);

  function draw() {
    requestAnimationFrame(draw);
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      const mdx = d.x - mouse.x, mdy = d.y - mouse.y;
      const md = Math.hypot(mdx, mdy);
      if (md < 130) { d.x += (mdx / md) * 1.4; d.y += (mdy / md) * 1.4; }

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(34, 211, 238, 0.7)";
      ctx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const o = dots[j];
        const dist = Math.hypot(d.x - o.x, d.y - o.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y);
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.35 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }
  resize();
  draw();
  window.addEventListener("resize", resize);
}

/* ---------- Testimonials ---------- */
function initTestimonials() {
  const slides = [...document.querySelectorAll(".testi__slide")];
  if (!slides.length) return;
  const idx = document.getElementById("testiIndex");
  let cur = 0, timer;
  const pad = (n) => String(n).padStart(2, "0");
  function go(n) {
    const prev = slides[cur];
    cur = (n + slides.length) % slides.length;
    const next = slides[cur];
    gsap.to(prev, { opacity: 0, y: -30, duration: 0.4, onComplete: () => prev.classList.remove("active") });
    gsap.fromTo(next, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.35, ease: "power3.out", onStart: () => next.classList.add("active") });
    idx.textContent = `${pad(cur + 1)} / ${pad(slides.length)}`;
    restart();
  }
  function restart() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6000); }
  document.getElementById("testiNext").addEventListener("click", () => go(cur + 1));
  document.getElementById("testiPrev").addEventListener("click", () => go(cur - 1));
  restart();
}

/* ---------- Contact form → opens email ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const pre = new URLSearchParams(location.search).get("service");
  if (pre) form.service.value = pre;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const body = `Name: ${f.get("name")}\nEmail: ${f.get("email")}\nService: ${f.get("service")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("New project — " + f.get("service"))}&body=${encodeURIComponent(body)}`;
  });
}

/* =========================================================
   BUILD THE PAGE, THEN INTRO
   ========================================================= */
buildWorkGrid();
buildExhibition();
buildProjectPage();
initHero();
initTestimonials();
initContactForm();
initHoverEffects();
translateDOM();   // js/i18n.js — must run before the titles are split into words
document.querySelectorAll(".split").forEach(splitWords);

/* ---------- Hero name: always fits the width of the screen ---------- */
(function fitHeroTitle() {
  const title = document.querySelector(".hero__title");
  if (!title) return;
  const fit = () => {
    title.style.fontSize = "100px";
    const widest = Math.max(...[...title.querySelectorAll(".word")].map((w) => w.offsetWidth));
    title.style.fontSize = Math.min(260, (100 * title.clientWidth) / widest * 0.98) + "px";
    ScrollTrigger.refresh();
  };
  fit();
  document.fonts?.ready.then(fit);
  addEventListener("resize", fit);
})();

function pageIntro() {
  lenis.start();
  initScrollAnimations();
  const tl = gsap.timeline();
  tl.from(".page-title .word, .hero__title .word", { yPercent: 110, duration: 1.3, stagger: 0.12, ease: "expo.out" })
    .from(".intro-up", { y: 40, opacity: 0, duration: 1, stagger: 0.1, ease: "power3.out" }, "-=1")
    .from(".nav", { y: -40, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity" }, "-=1");
  if (document.querySelector(".hero__meta")) tl.from(".hero__meta", { opacity: 0, duration: 1 }, "-=0.6");
}

const firstVisit = !sessionStorage.getItem("wm-visited");
sessionStorage.setItem("wm-visited", "1");

if (firstVisit) {
  // full preloader the first time
  document.body.classList.add("loading");
  const counter = { v: 0 };
  curtain.classList.add("is-loader");
  curtain.insertAdjacentHTML("beforeend", `<div class="curtain__bar"><span id="loaderBar"></span></div><div class="curtain__count"><span id="loaderCount">0</span>%</div>`);
  gsap.timeline()
    .from(".curtain__logo", { yPercent: 100, opacity: 0, duration: 0.8, ease: "expo.out" })
    .to(counter, {
      v: 100, duration: 1.8, ease: "power2.inOut",
      onUpdate: () => {
        document.getElementById("loaderCount").textContent = Math.round(counter.v);
        document.getElementById("loaderBar").style.width = counter.v + "%";
      },
    }, "-=0.4")
    .to(curtain.children, { opacity: 0, y: -30, duration: 0.5, stagger: 0.05 })
    .to(curtain, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, "-=0.1")
    .add(() => {
      document.body.classList.remove("loading");
      curtain.classList.remove("is-loader");
      curtain.querySelectorAll(".curtain__bar, .curtain__count").forEach((n) => n.remove());
      gsap.set(curtain, { display: "none", clearProps: "clipPath" });
      gsap.set(".curtain__logo", { clearProps: "all" });
      pageIntro();
    }, "-=0.45");
} else {
  // short reveal when arriving from another page
  gsap.timeline()
    .to(".curtain__logo", { yPercent: -100, opacity: 0, duration: 0.4, delay: 0.1 })
    .to(curtain, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, "-=0.15")
    .add(() => {
      gsap.set(curtain, { display: "none" });
      gsap.set(".curtain__logo", { clearProps: "all" });
      pageIntro();
    }, "-=0.5");
}

/* ============ SCROLL ANIMATIONS ============ */
function initScrollAnimations() {
  if (document.querySelector(".hero")) {
    gsap.to(".hero__title", { yPercent: 30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__glow--1", { y: 200, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // Marquee — infinite, reacts to scroll speed / direction
  const marquee = document.getElementById("marquee");
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
    const loop = gsap.to(marquee, { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
    lenis.on("scroll", ({ velocity }) => {
      const v = gsap.utils.clamp(-4, 4, velocity / 8);
      gsap.to(loop, { timeScale: v === 0 ? 1 : v < 0 ? Math.min(-1, v) : Math.max(1, v), duration: 0.4, overwrite: true });
    });
  }

  document.querySelectorAll(".split").forEach((el) => {
    gsap.from(el.querySelectorAll(".w > span"), { yPercent: 110, duration: 1, stagger: 0.03, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });
  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  // Images that grow from a clip
  gsap.utils.toArray(".reveal-img").forEach((el) => {
    gsap.from(el, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 80%" } });
  });

  // About floats
  if (document.querySelector(".about__float")) {
    gsap.from(".about__float", { scale: 0.6, opacity: 0, duration: 0.9, stagger: 0.15, ease: "back.out(1.7)", scrollTrigger: { trigger: ".about__visual", start: "top 60%" } });
    gsap.to(".about__float--1", { y: -40, ease: "none", scrollTrigger: { trigger: ".about__visual", scrub: true } });
    gsap.to(".about__float--2", { y: 50, ease: "none", scrollTrigger: { trigger: ".about__visual", scrub: true } });
  }

  // Counters
  document.querySelectorAll("[data-count]").forEach((el) => {
    const obj = { n: 0 };
    gsap.to(obj, { n: +el.dataset.count, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => (el.textContent = Math.round(obj.n)) });
  });
  if (document.querySelector(".tools")) {
    gsap.from(".tools span", { y: 20, opacity: 0, stagger: 0.05, duration: 0.6, scrollTrigger: { trigger: ".tools", start: "top 90%" } });
  }

  // Services rows (animate children so the fixed hover image is not trapped by a transform)
  document.querySelectorAll(".service").forEach((s) => {
    gsap.from(s.querySelectorAll(".service__num, .service__body, .service__tags, .service__more"), {
      y: 50, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 88%" },
    });
  });

  // Gallery cards
  // (the work page grid animates itself when it re-renders)
  gsap.utils.toArray(".project").filter((p) => !p.closest(".work__grid")).forEach((p) => {
    gsap.from(p, { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: p, start: "top 92%" } });
    gsap.fromTo(p.querySelector(".project__media"),
      { clipPath: "inset(12% 12% 12% 12% round 22px)" },
      { clipPath: "inset(0% 0% 0% 0% round 22px)", ease: "none", scrollTrigger: { trigger: p, start: "top bottom", end: "top 50%", scrub: true } });
  });

  // Horizontal sections (home exhibition + services process) on desktop
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    document.querySelectorAll("[data-horizontal]").forEach((section) => {
      const track = section.querySelector(".h-track");
      const distance = () => track.scrollWidth - window.innerWidth;
      gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: () => "+=" + distance(), pin: true, scrub: 1, invalidateOnRefresh: true },
      });
    });
  });
  mm.add("(max-width: 900px)", () => {
    gsap.utils.toArray(".step, .frame").forEach((s) => gsap.from(s, { y: 60, opacity: 0, duration: 0.9, scrollTrigger: { trigger: s, start: "top 92%" } }));
  });

  gsap.utils.toArray(".timeline__item").forEach((it) => {
    gsap.from(it.children, { y: 30, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: it, start: "top 88%" } });
  });

  // Project page
  if (document.querySelector(".project-cover")) {
    gsap.fromTo(".project-cover__inner", { clipPath: "inset(0 8% 0 8% round 28px)" }, { clipPath: "inset(0 0% 0 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".project-cover", start: "top 80%", end: "top 10%", scrub: true } });
    gsap.fromTo(".project-cover img", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".project-cover", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.utils.toArray(".project-gallery__item, .project-video").forEach((g) => gsap.from(g, { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 92%" } }));
  }

  if (document.querySelector(".contact__grid")) {
    gsap.from(".form > *, .contact__info > *", { y: 40, opacity: 0, stagger: 0.06, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".contact__grid", start: "top 90%" } });
  }

  // Footer
  gsap.from(".footer__cta-link", { yPercent: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 85%" } });
  gsap.from(".footer__big", { yPercent: 40, opacity: 0, ease: "none", scrollTrigger: { trigger: ".footer__big", start: "top bottom", end: "bottom bottom", scrub: true } });

  ScrollTrigger.refresh();
}
