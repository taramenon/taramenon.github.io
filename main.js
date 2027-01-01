/* Page behaviour: shelf, publications, theme, navigation. Content is in content.js. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const DOTS = '<svg aria-hidden="true"><use href="#dots"/></svg>';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (url, label, cls = "") => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;

/* ---------- shelf ---------- */
const booksEl = $("#shelf-books"), stackEl = $("#shelf-stack"), spreadEl = $("#spread");
let current = 0;
const NANOBUBBLE = `
.....II..II.....
...I........I...
..I..........I..
.I..II........I.
....I..RR.......
I......RR.RR...I
I...RR....RR...I
....RR..........
........RR......
I...RR..RR.RR..I
I...RR.....RR..I
.......RR.......
.I.....RR.....I.
..I..........I..
...I........I...
.....II..II.....`;

function bookHTML(b, i) {
  const shape = b.shape || "", lean = shape === "lean", leanPrev = i && SHELF[i - 1].shape === "lean";
  const margin = lean ? `;margin-left:${leanPrev ? -3 : Math.round(b.h * Math.sin(7 * Math.PI / 180)) - 2}px` : "";
  return `<button class="book ${shape}" type="button" role="tab" id="book-${i}" aria-controls="spread" aria-selected="${i === current}" tabindex="${i === current ? 0 : -1}"
    style="--c:${b.color}${b.text ? `;--t:${b.text}` : ""};height:${b.h}px;width:${b.w}px${margin}" aria-label="${esc(b.title)}, ${esc(b.journal)}, ${b.year}">
    <svg class="spine-dots${b.first ? "" : " hidden"}" aria-hidden="true"><use href="#dots"/></svg>
    <span class="spine-title">${esc(b.spine)}</span></button>`;
}
function renderSpread() {
  const b = SHELF[current];
  const page = b.img
    ? `<a class="page" href="${b.links[0].url}" target="_blank" rel="noopener"><img src="assets/pages/${b.img}.jpg" decoding="sync" alt="First page of ${esc(b.title)}, ${esc(b.journal)}"></a>`
    : `<div class="page" aria-hidden="true"><div class="page-art">${sprite(NANOBUBBLE)}</div></div>`;
  spreadEl.style.setProperty("--c", b.color);
  spreadEl.innerHTML = `${page}
    <div class="detail">
      <p class="meta">${esc(b.kind)}, ${b.year}${b.first ? `, <span class="first">${b.kind === "Poem" ? "author" : "first author"} ${DOTS}</span>` : ""}</p>
      <h3>${esc(b.title)}</h3>
      <p>${esc(b.journal)}</p>
      <p class="authors">${b.authors.replace(/<\/?b>/g, "")}</p>
      <p class="blurb">${esc(b.blurb)}</p>
      <div class="actions">${b.links.map((l, k) => ext(l.url, esc(l.label), k ? "btn" : "btn primary")).join("")}</div>
      <div class="shelf-nav">
        <button class="btn" type="button" data-step="-1" aria-label="Previous book">←</button>
        <button class="btn" type="button" data-step="1" aria-label="Next book">→</button>
        <span>${current + 1} of ${SHELF.length}</span>
      </div>
    </div>`;
  $$(".shelf-nav button", spreadEl).forEach(x => x.addEventListener("click", () => {
    select((current + +x.dataset.step + SHELF.length) % SHELF.length);
    $(`.shelf-nav [data-step="${x.dataset.step}"]`).focus({ preventScroll: true });
  }));
}
function select(i) {
  current = i;
  $$(".book").forEach(el => { const on = +el.id.slice(5) === i; el.setAttribute("aria-selected", on); el.tabIndex = on ? 0 : -1; });
  renderSpread();
  spreadEl.classList.remove("swap"); void spreadEl.offsetWidth; spreadEl.classList.add("swap");   // replay the page turn
}
booksEl.innerHTML = SHELF.map((b, i) => (b.shape === "flat" ? "" : bookHTML(b, i))).join("");
stackEl.innerHTML = SHELF.map((b, i) => (b.shape === "flat" ? bookHTML(b, i) : "")).join("");
$$(".book").forEach(el => {
  const i = +el.id.slice(5);
  el.addEventListener("click", () => select(i));
  el.addEventListener("keydown", e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); const n = (i + step + SHELF.length) % SHELF.length; select(n); $("#book-" + n).focus();
  });
});
SHELF.forEach(b => { if (b.img) new Image().src = `assets/pages/${b.img}.jpg`; });

const unit = $("#shelf-unit");
/* shrink with a transform, not CSS zoom: iPhone Safari zooms the books but leaves their titles full size */
function scaleTier(t, r) {
  t.style.transformOrigin = "0 100%"; t.style.transform = r < 1 ? `scale(${r})` : "";
  t.style.marginRight = r < 1 ? `${-(1 - r) * t.offsetWidth}px` : ""; t.style.marginTop = r < 1 ? `${-(1 - r) * t.offsetHeight}px` : "";
}
function fitShelf() {
  const tiers = $$(".tier-inner", unit); tiers.forEach(t => scaleTier(t, 1)); unit.classList.remove("two-tier");
  const W = unit.clientWidth, need = tiers.reduce((n, t) => n + t.offsetWidth, 0), z = r => (Math.floor(r * 1000) - 4) / 1000;
  if (need <= W) return;
  if (W / need >= .8) return tiers.forEach(t => scaleTier(t, z(W / need)));
  unit.classList.add("two-tier");
  tiers.forEach(t => { if (t.offsetWidth > W) scaleTier(t, z(W / t.offsetWidth)); });
}
let fit; addEventListener("resize", () => { cancelAnimationFrame(fit); fit = requestAnimationFrame(fitShelf); });
const teeku = $("#teeku");
let hopping;
teeku.addEventListener("click", () => {
  teeku.classList.remove("hop"); void teeku.offsetWidth; teeku.classList.add("hop");
  clearTimeout(hopping); hopping = setTimeout(() => teeku.classList.remove("hop"), 1600);   // his name shows, then fades
});

/* ---------- publications ---------- */
const pubsEl = $("#pubs"), more = $("#pubs-more"), waffle = $("#waffle"), note = $("#waffle-note");
let filter = "all", expanded = false;
const PREVIEW = 8;
const hit = p => filter === "all" || (filter === "first" ? p.first : p.tags.includes(filter));
const link = p => (p.pm ? PM(p.pm) : p.doi ? DOI(p.doi) : null);
const NOTE = "Each square is one publication. Red means first or sole author.";
function renderPubs() {
  const list = PUBS.filter(hit), shown = expanded ? list : list.slice(0, PREVIEW);
  pubsEl.innerHTML = shown.map(p => {
    const url = link(p), go = [p.pm && ext(PM(p.pm), "PubMed"), p.doi && ext(DOI(p.doi), "DOI")].filter(Boolean).join("");
    return `<li class="pub"><span class="yr">${p.y}</span><span class="fa">${p.first ? DOTS : ""}</span>
      <div>${url ? `<a class="ttl" href="${url}" target="_blank" rel="noopener">${esc(p.t)}</a>` : `<span class="ttl">${esc(p.t)}</span>`}<span class="jr">${esc(p.j)}</span></div>
      ${go ? `<span class="go">${go}</span>` : `<span class="status">${esc(p.status || "")}</span>`}</li>`;
  }).join("");
  more.hidden = list.length <= PREVIEW; more.textContent = expanded ? "Show fewer" : `Show all ${list.length}`;
  $$(".chip").forEach(c => { c.classList.toggle("is-on", c.dataset.filter === filter); c.setAttribute("aria-pressed", c.dataset.filter === filter); });
  $$("[data-p]", waffle).forEach(el => el.classList.toggle("off", !hit(PUBS[el.dataset.p])));
}
$("#pub-count").textContent = `${PUBS.length} papers, chapters, commentaries, and poems`;
waffle.innerHTML = [...new Set(PUBS.map(p => p.y))].map(y => `<div><p>${PUBS.map((p, i) => {
  if (p.y !== y) return "";
  const url = link(p), c = p.first ? "f" : "";
  return url ? `<a class="${c}" data-p="${i}" href="${url}" target="_blank" rel="noopener" tabindex="-1"></a>` : `<i class="${c}" data-p="${i}"></i>`;
}).join("")}</p>${y}</div>`).join("");
note.textContent = NOTE;
waffle.addEventListener("pointerover", e => { const p = PUBS[e.target.dataset.p]; note.textContent = p ? `${p.t}. ${p.j}, ${p.y}.` : NOTE; });
waffle.addEventListener("pointerleave", () => (note.textContent = NOTE));
$$(".chip").forEach(c => c.addEventListener("click", () => { filter = c.dataset.filter; expanded = false; renderPubs(); }));
more.addEventListener("click", () => { expanded = !expanded; renderPubs(); if (!expanded) $("#publications").scrollIntoView(); });

/* ---------- theme and navigation ---------- */
const root = document.documentElement, toggle = $("#theme-toggle");
const label = () => toggle.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
toggle.addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {} label(); });
label();
const menu = $("#menu-btn"), nav = $("#nav-links");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
$$("a", nav).forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); }));
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && $$("a", nav).forEach(a => a.classList.toggle("active", a.hash === "#" + (e.target.id === "top" ? "questions" : e.target.id)))), { rootMargin: "-45% 0px -50% 0px" });
$$("main > section").forEach(s => spy.observe(s));

$("#year").textContent = new Date().getFullYear();
renderSpread(); renderPubs(); fitShelf();
