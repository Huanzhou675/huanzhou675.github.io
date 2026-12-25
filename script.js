/* =========================================================
   Huan Zhou · Portfolio
   Comportamiento e interactividad de la página.
   Edita solo el bloque CONFIG (datos de contacto y ciudad).
   Las fotos y categorías se gestionan en admin.html (archivo fotos.js).
   ========================================================= */

const CONFIG = {
  city: "Arroyomolinos",
  timezone: "Europe/Madrid",
  email: "huanzx2006@gmail.com",
  /* WhatsApp: número con prefijo de país, solo dígitos (sin +, espacios ni guiones).
     Ejemplo España: 34600123456. Si lo dejas vacío, la opción de WhatsApp se oculta. */
  whatsapp: "34622615600",
  message: "Hola Huan, vi tu portafolio y me gustaría hacer una sesión de fotos gratis."
  /* La foto grande de la portada es IMG/fondoInicio.jpg */
};

/* Las categorías y las fotos están en fotos.js (se editan desde admin.html, sin tocar código). */

/* ======================= Código ======================= */
const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const gallery = $("#gallery"), filters = $("#filters"), desc = $("#desc"), home = $("#home"), info = $("#info"),
      lb = $("#lb"), lbFig = $("#lb-fig"), menu = $("#cat-menu"), catBtn = $("#cat-btn");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const catOf = id => CATEGORIES.find(c => c.id === id);
const labelOf = id => (catOf(id) || {}).label || id;
/* Si una foto no tiene título, se usa el nombre de su categoría. */
const titleOf = p => (p.title || "").trim() || labelOf(p.cat);
const countOf = id => id === "all" ? PHOTOS.length : PHOTOS.filter(p => p.cat === id).length;
const coverOf = id => (PHOTOS.find(p => id === "all" || p.cat === id) || {}).src;
const wa = text => `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
const SUBJECT = "Sesión de fotos";
const mailto = text => `mailto:${CONFIG.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(text)}`;
const gmail = text => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONFIG.email)}&su=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(text)}`;
/* Correo: abre la app de correo del dispositivo; si no se abre ninguna, abre Gmail en el navegador. */
function openMail(text, e){
  if (e) e.preventDefault();
  let left = false;
  const mark = () => { left = true; };
  addEventListener("blur", mark, {once: true});
  document.addEventListener("visibilitychange", mark, {once: true});
  location.href = mailto(text);
  setTimeout(() => {
    removeEventListener("blur", mark);
    document.removeEventListener("visibilitychange", mark);
    if (!left && !document.hidden) window.open(gmail(text), "_blank", "noopener");
  }, 1200);
}
const imgTag = (src, cls = "") => {
  if (!src) return null;
  const i = new Image(); i.alt = ""; i.src = src; i.loading = "lazy"; if (cls) i.className = cls;
  i.onerror = () => i.remove();
  return i;
};
const thumb = (src, label) => {
  const w = document.createElement("span"); w.className = "thumb"; w.dataset.label = label;
  const i = imgTag(src); if (i) w.append(i);
  return w;
};

let lbAsk = "", current = "all", view = "home", shown = [], lbIndex = 0, lastFocus = null;

/* --- Datos, reloj y WhatsApp --- */
$("#city").textContent = CONFIG.city;
$$("[data-city]").forEach(e => e.textContent = CONFIG.city);
$("#year").textContent = new Date().getFullYear();
$("#mail").addEventListener("click", e => openMail(CONFIG.message, e));
$("#wa-side").href = CONFIG.whatsapp ? wa(CONFIG.message) : "#";
$("#wa-side").hidden = !CONFIG.whatsapp;
/* Botón fijo de WhatsApp en el móvil (se oculta solo si no hay número) */
$("#wa-float").href = CONFIG.whatsapp ? wa(CONFIG.message) : "#";
$("#wa-float").hidden = !CONFIG.whatsapp;

/* --- Ventana "¿Cómo prefieres escribirme?" --- */
const cm = $("#cm");
let cmText = CONFIG.message;
function openContact(text, trigger){
  cmText = text || CONFIG.message;
  $("#cm-wa").href = CONFIG.whatsapp ? wa(cmText) : "#";
  $("#cm-wa").hidden = !CONFIG.whatsapp;
  cm.dataset.single = CONFIG.whatsapp ? "" : "1";
  cm.showModal();
}
$("#cm-mail").addEventListener("click", e => { openMail(cmText, e); cm.close(); });
$("#cm-wa").addEventListener("click", () => cm.close());
$(".cm-x", cm).addEventListener("click", () => cm.close());
cm.addEventListener("click", e => { if (e.target === cm) cm.close(); });
$$(".contact-link").forEach(a => a.addEventListener("click", e => { e.preventDefault(); openContact(CONFIG.message, a); }));
function clock(){
  try{ $("#clock").textContent = new Date().toLocaleTimeString("es-ES", {timeZone: CONFIG.timezone, hour: "2-digit", minute: "2-digit"}); }catch(e){}
}
clock(); setInterval(clock, 20000);

/* =====================================================
   Páginas
   Inicio → (sin #) · Sobre mí → #sobre-mi
   Portfolio → #all · Categoría → #motos, #coches…
   ===================================================== */
const PAGES = { info: "sobre-mi" };
const TITLES = { home: "Huan Zhou · Fotografía de motos, coches y personas", info: "Sobre mí · Huan Zhou" };

function routeFromUrl(){
  const h = decodeURIComponent(location.hash.slice(1));
  const page = Object.keys(PAGES).find(k => PAGES[k] === h);
  return page || (catOf(h) ? h : null);
}
function routeNow(){ return view === "portfolio" ? current : view === "home" ? null : view; }
function navigate(route){
  if (route === routeNow()){ closeMenu(); scrollTo({top: 0, behavior: "auto"}); return; }   // ya estás ahí: no duplicar historial
  location.hash = route === null ? "" : (PAGES[route] || route);                            // dispara "hashchange" → show()
}
let swapTimer;
function show(route, scrollTop){
  const isPage = route !== null && route in PAGES;
  const toGallery = route !== null && !isPage;
  const sameGallery = toGallery && view === "portfolio";
  view = route === null ? "home" : isPage ? route : "portfolio";
  home.hidden = view !== "home"; info.hidden = view !== "info";
  gallery.hidden = filters.hidden = $("#count").hidden = view !== "portfolio";
  closeMenu();

  if (toGallery){
    current = route;
    $$(".chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.cat === route));
    clearTimeout(swapTimer);
    if (sameGallery && !reduce){
      gallery.classList.add("leaving");
      swapTimer = setTimeout(() => { render(); gallery.classList.remove("leaving"); }, 220);
    } else { gallery.classList.remove("leaving"); render(); }
  }
  document.title = TITLES[view] || `${route === "all" ? "Portafolio" : labelOf(route)} · Huan Zhou`;
  mark();
  if (scrollTop) scrollTo({top: 0, behavior: "auto"});
}
addEventListener("hashchange", () => show(routeFromUrl(), true));

/* Enlace "Saltar al contenido": lleva a la página visible */
$("#skip").addEventListener("click", e => {
  e.preventDefault();
  const t = { home, info, portfolio: gallery }[view];
  t.tabIndex = -1; t.focus(); t.scrollIntoView({block: "start"});
});

/* --- Menú superior --- */
const navBtns = $$("[data-go]");
function mark(){
  const active = view === "portfolio" ? (current === "all" ? "portfolio" : "categories") : view;
  navBtns.forEach(b => b.setAttribute("aria-current", b.dataset.go === active ? "true" : "false"));
}
navBtns.forEach(b => b.addEventListener("click", () => {
  const go = b.dataset.go;
  if (go === "home") navigate(null);
  if (go === "portfolio") navigate("all");
  if (go === "info") navigate(go);
  if (go === "categories") menu.hidden ? openMenu() : closeMenu();
}));
$("#logo").addEventListener("click", e => { e.preventDefault(); navigate(null); });
$$("[data-open]").forEach(b => b.addEventListener("click", () => navigate(b.dataset.open)));

/* --- Desplegable de categorías --- */
function buildMenu(){
  CATEGORIES.forEach((c, i) => {
    if (i === 1) menu.append(document.createElement("hr"));
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "menuitem"); b.dataset.cat = c.id;
    const t = document.createElement("span"); t.innerHTML = `<b>${esc(c.id === "all" ? "Todo el portafolio" : c.label)}</b><small>${esc(c.desc)}</small>`;
    b.append(thumb(coverOf(c.id), c.label), t);
    b.insertAdjacentHTML("beforeend", `<em>${countOf(c.id)}</em>`);
    b.addEventListener("click", () => { navigate(c.id); catBtn.focus({preventScroll: true}); });
    menu.append(b);
  });
}
function openMenu(){
  $$("button", menu).forEach(b => b.setAttribute("aria-current", view === "portfolio" && b.dataset.cat === current ? "true" : "false"));
  menu.hidden = false; catBtn.setAttribute("aria-expanded", "true");
  ($("[aria-current='true']", menu) || $("button", menu)).focus();
}
function closeMenu(returnFocus){
  if (menu.hidden) return;
  menu.hidden = true; catBtn.setAttribute("aria-expanded", "false");
  if (returnFocus) catBtn.focus();
}
menu.addEventListener("keydown", e => {
  const items = $$("button", menu), i = items.indexOf(document.activeElement);
  if (e.key === "ArrowDown"){ e.preventDefault(); items[(i + 1) % items.length].focus(); }
  if (e.key === "ArrowUp"){ e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
});
addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) closeMenu(true); });
addEventListener("click", e => { if (!menu.hidden && !e.target.closest(".has-menu")) closeMenu(); });
buildMenu();

/* --- Inicio: índice de categorías --- */
CATEGORIES.filter(c => c.id !== "all").forEach(c => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "idx";
  const th = document.createElement("span"); th.className = "idx-thumb";
  const im = imgTag(coverOf(c.id)); if (im) th.append(im);
  b.innerHTML = `<span class="idx-name">${esc(c.label)}</span>`;
  const meta = document.createElement("span"); meta.className = "idx-meta";
  meta.innerHTML = `<span>${esc(c.desc)}</span><span>${countOf(c.id)} fotos</span>`;
  meta.append(th); b.append(meta);
  b.addEventListener("click", () => navigate(c.id));
  $("#doors").append(b);
});

/* --- Filtros --- */
CATEGORIES.forEach(c => {
  const b = document.createElement("button");
  b.className = "chip"; b.dataset.cat = c.id; b.setAttribute("aria-pressed", "false");
  b.innerHTML = `${esc(c.label)}<sup>${countOf(c.id)}</sup>`;
  b.addEventListener("click", () => c.id !== current && navigate(c.id));
  filters.insertBefore(b, desc);
});
filters.addEventListener("keydown", e => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const chips = $$(".chip", filters), i = chips.indexOf(document.activeElement);
  if (i < 0) return;
  e.preventDefault();
  chips[(i + (e.key === "ArrowRight" ? 1 : -1) + chips.length) % chips.length].focus();
});

/* --- Galería --- */
const revealer = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add("in"); revealer.unobserve(e.target); }
    }), { threshold: .08 })
  : null;

function render(){
  const list = PHOTOS.map((p, i) => ({...p, i})).filter(p => current === "all" || p.cat === current);
  shown = list.map(p => p.i);
  gallery.innerHTML = "";
  if (!list.length) gallery.innerHTML = `<p class="empty-msg">Todavía no hay fotos en esta categoría.</p>`;

  /* El último bloque de 6 puede quedar incompleto: se ensancha para no dejar huecos. */
  const total = list.length, rest = total % 6;
  const fill = n => {
    if (rest === 1 && n === total - 1) return " solo";
    if (rest === 2 && n >= total - 2) return " duo";
    if (rest === 4 && n === total - 1) return " w12";
    if (rest === 5 && n >= total - 2) return " w6";
    return "";
  };

  list.forEach((p, n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `shot s${(n % 12) + 1}${fill(n)}`;
    const t = titleOf(p);
    b.dataset.label = t;
    b.setAttribute("aria-label", `Ampliar: ${t}`);
    b.innerHTML = `<img src="${esc(p.src)}" alt="${esc(t)}" loading="lazy" decoding="async" ${p.pos ? `style="object-position:${esc(p.pos)}"` : ""}>` +
                  `<span class="cap"><small>${esc(labelOf(p.cat))}</small>${p.title ? esc(p.title) : ""}</span>`;
    $("img", b).addEventListener("error", () => b.classList.add("ph"));
    b.addEventListener("click", () => openLightbox(n, b));
    b.style.transitionDelay = reduce ? "0s" : `${Math.min(n, 8) * 70}ms`;
    gallery.append(b);
    revealer ? revealer.observe(b) : b.classList.add("in");
  });

  $("#count").textContent = `${list.length} ${list.length === 1 ? "foto" : "fotos"}`;
  desc.textContent = (catOf(current) || {}).desc || "";
}

/* --- Visor --- */
function openLightbox(n, trigger){
  lbIndex = n; lastFocus = trigger; paintLightbox();
  lb.hidden = false; document.body.style.overflow = "hidden";
  $(".x", lb).focus();
}
function closeLightbox(){
  lb.hidden = true; document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus({preventScroll: true});
}
function step(d){ lbIndex = (lbIndex + d + shown.length) % shown.length; paintLightbox(); }
function paintLightbox(){
  const p = PHOTOS[shown[lbIndex]];
  const t = titleOf(p);
  lbAsk = p.title
    ? `Hola Huan, me gusta la foto "${p.title}" (${labelOf(p.cat)}). Me gustaría una sesión parecida.`
    : `Hola Huan, me gusta una de tus fotos de ${labelOf(p.cat).toLowerCase()}. Me gustaría una sesión parecida.`;
  lbFig.innerHTML = `<img src="${esc(p.src)}" alt="${esc(t)}">` +
    `<figcaption><b>${esc(t)}</b><small>${esc(labelOf(p.cat))} · ${lbIndex + 1}/${shown.length}</small>` +
    `<button class="lb-cta" type="button">Quiero una sesión así</button>` +
    (p.exif ? `<span class="exif">${esc(p.exif)}</span>` : "") + `</figcaption>`;
  $(".lb-cta", lbFig).addEventListener("click", () => openContact(lbAsk));
  $("img", lbFig).addEventListener("error", e => { e.target.outerHTML = `<div class="big-ph">${esc(t)}</div>`; });
  [1, -1].forEach(d => { const q = PHOTOS[shown[(lbIndex + d + shown.length) % shown.length]]; if (q) new Image().src = q.src; });
}
$(".x", lb).addEventListener("click", closeLightbox);
$(".p", lb).addEventListener("click", () => step(-1));
$(".n", lb).addEventListener("click", () => step(1));
lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
addEventListener("keydown", e => {
  if (lb.hidden || cm.open) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
let tx = null;
lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, {passive: true});
lb.addEventListener("touchend", e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
});

/* --- Arranque --- */
show(routeFromUrl(), false);
