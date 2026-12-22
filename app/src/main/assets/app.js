// Yidian: little Mandarin lessons.
const native = window.Android;
const $ = s => document.querySelector(s), view = $("#view"), sheet = $("#sheet"), root = document.documentElement;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
// ---- Saved data (stays in this browser) ----
// abc: strength of each character from 0 to 5. steps: character steps finished.
// py: pinyin of lessons made with an earlier version.
const store = {slow:false, latin:true, py:{}, saved:[], lessons:[], chats:[], front:"en", theme:"system", picture:{i:0, date:""}, daily:{n:0, date:"", done:false, got:[]}, grammar:{}, abc:{}, steps:0, learned:{}};
try { Object.assign(store, JSON.parse(localStorage.getItem("yidian") || "{}")); } catch {}
delete store.key; delete store.level;
let syncTimer;
const keep = () => { try { localStorage.setItem("yidian", JSON.stringify(store)); } catch { toast("Couldn't save on this device."); } if (native?.sync) { clearTimeout(syncTimer); syncTimer = setTimeout(syncWidgets, 300); } };
const DAY = 864e5, WAIT = [0, 1, 3, 7, 16, 35];
// store.saved holds every card. "hide" marks daily words that the learner didn't bookmark.
const isSaved = hz => store.saved.some(w => w.hz === hz && !w.hide);
const marked = () => store.saved.filter(w => !w.hide);
const due = () => store.saved.filter(w => w.due <= Date.now());
// ---- Looks: theme and pinyin ----
function looks() {
  if (store.theme === "system") delete root.dataset.mode; else root.dataset.mode = store.theme;
  root.classList.toggle("nolatin", !store.latin); native?.setTheme?.(store.theme);
}
looks();
// ---- Material shapes, as polygons that can morph into each other ----
const shape = (n, depth) => "polygon(" + Array.from({length:120}, (_, i) => { const a = i / 60 * Math.PI, d = 50 * (1 - depth + depth * Math.cos(n * a)); return `${(50 + d * Math.sin(a)).toFixed(2)}% ${(50 - d * Math.cos(a)).toFixed(2)}%`; }).join() + ")";
const SHAPES = {cookie:shape(9, .045), clover:shape(4, .1), sun:shape(12, .06), soft:shape(6, .05)};
for (const k in SHAPES) document.documentElement.style.setProperty("--" + k + "-shape", SHAPES[k]);
// ---- Helpers ----
const I = {play:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6"/></svg>', save:'<svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4z"/></svg>', back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', go:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>', gear:'<svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>', bin:'<svg viewBox="0 0 24 24"><path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/></svg>'};
const G = {travel:'<path d="M8 8V5h8v3M4 8h16v11H4zM9 8v11M15 8v11"/>', work:'<path d="M4 6h16v10H4zM9 20h6M12 16v4"/>', free:'<path d="M5 5h14v9a7 7 0 0 1-14 0zM9 9h.01M15 9h.01M9 13q3 2.500 6 0"/>', post:'<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>', tone:'<path d="M3 6h5M10 10l4-6M3 14l3 5 4-7M14 13l6 7"/>', taxi:'<path d="M4 16v-4l2-1 2-4h8l2 4 2 1v4zM10 7V4h4v3"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>', phone:'<path d="M7 3h10v18H7zM11 18h2"/>', pen:'<path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"/>', spell:'<path d="M3 7h7v7H3zM14 7h7v7h-7zM8 18h8"/>', quiz:'<path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17.500h.01"/><circle cx="12" cy="12" r="9"/>', cafe:'<path d="M5 8h11v6a5 5 0 0 1-11 0zM16 9h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2"/>', train:'<path d="M6 4h12v13H6zM6 11h12M9 20l-2 1M15 20l2 1M9 14h.01M15 14h.01"/>', market:'<path d="M4 9h16l-2 11H6zM8 9l3-5M16 9l-3-5"/>', neighbours:'<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-6 10-6 10 0M15 14c4-1 6 2 6 5"/>', doctor:'<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>', bike:'<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M6 15l4-7h5l3 7M10 8l3 7M15 8l1-3h2"/>', flat:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>', dinner:'<path d="M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-3 2-3 8 0 9v9"/>', words:'<path d="M5 4h14v16H5zM9 9h6M9 13h6"/>', repeat:'<path d="M5 12a7 7 0 0 1 12-5l2 2M19 4v5h-5M19 12a7 7 0 0 1-12 5l-2-2M5 20v-5h5"/>'};
const glyph = (k, c = "") => `<span class="shape ${c}"><svg viewBox="0 0 24 24">${G[k]}</svg></span>`;
const split = s => { const i = s.indexOf("|"); return [s.slice(0, i), s.slice(i + 1)]; };
const toCards = list => list.map(split).map(([hz, en]) => ({hz, en}));
// ---- Pinyin, coloured by tone. "_" joins the syllables of one word ----
const pin = hz => PIN[hz] ?? store.py[hz] ?? "";
const MARKS = {"\u0304":1, "\u0301":2, "\u030c":3, "\u0300":4};
const toneOf = p => MARKS[[...p.normalize("NFD")].find(c => MARKS[c])] || 0;
const flat = p => p.normalize("NFD").replace(/[\u0304\u0301\u030c\u0300]/g, "").normalize("NFC");
const joined = p => p.replace(/_(?=([aeo]))/gi, "’").replace(/_(?=[āáǎàēéěèōóǒò])/gi, "’").replaceAll("_", "");
const tones = p => p.split(" ").map(w => w.split("_").map((x, i) => `${i && /^[aeoāáǎàēéěèōóǒò]/i.test(x) ? "’" : ""}<i class="t${toneOf(x)}">${esc(x)}</i>`).join("")).join(" ");
const lat = hz => { const p = pin(hz); return p ? `<span class="tr" lang="en">${tones(p)}</span>` : ""; };
const playBtn = (hz, who = 0) => `<button class="ico listen" data-say="${esc(hz)}" data-who="${who}" aria-label="Listen">${I.play}</button>`;
const saveBtn = (hz, en) => `<button class="ico" data-save="${esc(hz)}" data-en="${esc(en)}" aria-pressed="${isSaved(hz)}" aria-label="Save">${I.save}</button>`;
const item = s => { const [hz, en] = split(s); return `<div class="item"><div><b lang="zh-CN">${esc(hz)}</b>${lat(hz)}<span class="soft">${esc(en)}</span></div>${playBtn(hz)}${saveBtn(hz, en)}</div>`; };
const wordTable = list => `<div class="scroll words"><table><thead><tr><th>Chinese</th><th>English</th><th class="listen"></th></tr></thead><tbody>${list.map(split).map(([hz, en]) => `<tr><td><span lang="zh-CN">${esc(hz)}</span>${lat(hz)}</td><td>${esc(en)}</td><td class="listen">${playBtn(hz)}</td></tr>`).join("")}</tbody></table></div>`;
const example = s => { const [hz, en] = split(s); return `<div class="ex"><div><b lang="zh-CN">${esc(hz)}</b>${lat(hz)}<small class="soft">${esc(en)}</small></div>${playBtn(hz)}</div>`; };
const head = (t, right = "") => `<header>${trail.length ? `<button class="ico" data-do="back" aria-label="Back">${I.back}</button>` : ""}<h1>${esc(t)}</h1>${right}</header>`;
const gear = `<button class="ico" data-do="pinyin" aria-label="Pinyin and pronunciation"><svg viewBox="0 0 24 24"><circle cx="10" cy="14.500" r="5"/><path d="M15 9.500v10M5 5h11"/></svg></button><button class="ico" data-do="settings" aria-label="Settings">${I.gear}</button>`;
const bar = (n, of) => `<div class="bar"><i style="width:${n / of * 100}%"></i></div>`;
const open = (attr, t, sub, icon = "", end = "", cls = "") => `<button class="open ${cls}" ${attr}>${icon}<span><h3>${t}</h3><span class="soft">${sub}</span></span>${end}${I.go}</button>`;
const badge = t => `<div class="badge">${t}</div>`;
let toastT; function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 3200); }
// ---- Voice: the phone's own Mandarin voice ----
let device = null;
function findDevice() { device = window.speechSynthesis?.getVoices().find(v => /^(zh|cmn)[-_](CN|Hans)/i.test(v.lang)) || window.speechSynthesis?.getVoices().find(v => /^(zh|cmn)/i.test(v.lang)) || null; if (native || device) root.classList.add("voice"); }
findDevice(); window.speechSynthesis?.addEventListener?.("voiceschanged", findDevice);
function say(text, who = 0) {
  const pitch = +who ? .8 : 1.05, rate = store.slow ? .55 : .85; text = text.replaceAll("…", "，");
  if (native) return native.speak(text, "zh-CN", rate, pitch);
  if (!device) return;
  const u = new SpeechSynthesisUtterance(text); Object.assign(u, {voice:device, lang:device.lang, rate, pitch});
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
window.onVoiceMissing = () => openSheet(`<h2>Add a Chinese voice</h2><p>Your phone has no Chinese voice yet. Install “Chinese (China)” in the text-to-speech settings, then come back.</p><button class="btn wide" data-do="voices">Open voice settings</button>`);
// ---- Navigation ----
let tab = "home", trail = [], job = 0, current;
const TABS = {home, hanzi, grammar, chats, cards:decks};
function show(fn) { trail.push(fn); render(fn); }
function render(fn) {
  job++; if (sheet.open) sheet.close(); fn(); scrollTo(0, 0);
  view.classList.remove("in"); void view.offsetWidth; view.classList.add("in");
  document.querySelectorAll("#nav button").forEach(b => b.dataset.tab === tab ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
}
function back() { if (sheet.open) return sheet.close(), true; if (trail.at(-1)?.leave) return trail.at(-1).leave(), true; if (trail.length) return trail.pop(), render(trail.at(-1) || TABS[tab]), true; if (tab !== "home") return tab = "home", render(home), true; return false; }
window.appBack = back;
function openSheet(html) { sheet.innerHTML = html; sheet.style.transform = sheet.style.transition = ""; sheet.scrollTop = 0; if (!sheet.open) sheet.showModal(); }
// Pull the sheet down to close it: from anywhere when it is scrolled to the top, or by its handle.
{
  let y0 = 0, x0 = 0, last = 0, when = 0, speed = 0, pull = 0, state = "";
  const finish = close => {
    state = ""; sheet.style.transition = "transform .28s cubic-bezier(.2,.9,.3,1)"; sheet.style.transform = close ? "translateY(100%)" : "";
    if (close) setTimeout(() => { sheet.close(); sheet.style.transform = sheet.style.transition = ""; }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 220);
  };
  sheet.addEventListener("touchstart", e => {
    if (e.touches.length > 1) { if (state === "pull") finish(false); state = ""; return; }
    const t = e.touches[0]; y0 = last = t.clientY; x0 = t.clientX; when = e.timeStamp; speed = pull = 0;
    const r = sheet.getBoundingClientRect(), handle = y0 - r.top < 56;
    state = y0 < r.top || (!handle && (sheet.scrollTop > 0 || e.target.closest("input"))) ? "" : "wait"; sheet.style.transition = "";
  }, {passive:true});
  sheet.addEventListener("touchmove", e => {
    if (!state) return; const t = e.touches[0], dy = t.clientY - y0;
    if (state === "wait") { if (Math.abs(dy) < 7 && Math.abs(t.clientX - x0) < 7) return; if (dy <= 0 || Math.abs(t.clientX - x0) > dy) { state = ""; return; } state = "pull"; y0 = t.clientY; document.activeElement?.blur?.(); }
    e.preventDefault(); pull = Math.max(0, t.clientY - y0); const dt = e.timeStamp - when; if (dt > 0) speed = (t.clientY - last) / dt; last = t.clientY; when = e.timeStamp;
    sheet.style.animation = "none"; sheet.style.transform = `translateY(${pull}px)`;
  }, {passive:false});
  sheet.addEventListener("touchend", e => { if (state === "pull") finish(pull > Math.min(140, sheet.offsetHeight * .3) || (speed > .3 && pull > 24 && e.timeStamp - when < 80)); state = ""; });
  sheet.addEventListener("touchcancel", () => { if (state === "pull") finish(false); state = ""; });
  sheet.addEventListener("close", () => { sheet.style.animation = ""; });
}
// ---- Lessons ----
const LOGO = '<svg class="logo" viewBox="20 20 68 68" aria-hidden="true"><path fill="#286A56" d="M53.03,20.54Q54,20.4 54.97,20.54Q55.94,20.67 56.87,21.05Q57.81,21.42 58.68,21.95Q59.56,22.49 60.38,23.06Q61.2,23.64 61.99,24.16Q62.78,24.67 63.59,25.05Q64.4,25.43 65.26,25.66Q66.13,25.89 67.06,26Q68,26.12 69,26.2Q70,26.29 71.01,26.44Q72.02,26.6 72.98,26.91Q73.94,27.22 74.77,27.74Q75.6,28.26 76.25,28.99Q76.91,29.72 77.38,30.6Q77.86,31.49 78.19,32.46Q78.51,33.43 78.77,34.4Q79.03,35.37 79.3,36.27Q79.58,37.18 79.95,37.99Q80.33,38.8 80.84,39.53Q81.36,40.26 82,40.95Q82.65,41.64 83.36,42.35Q84.07,43.06 84.75,43.82Q85.42,44.59 85.95,45.45Q86.49,46.3 86.79,47.23Q87.09,48.17 87.12,49.14Q87.16,50.12 86.95,51.11Q86.74,52.09 86.37,53.05Q86,54 85.57,54.91Q85.15,55.81 84.78,56.68Q84.41,57.55 84.17,58.42Q83.94,59.28 83.86,60.17Q83.79,61.06 83.84,62Q83.89,62.95 83.98,63.95Q84.07,64.94 84.09,65.97Q84.12,66.99 83.98,67.99Q83.83,68.98 83.47,69.89Q83.1,70.8 82.5,71.57Q81.89,72.35 81.1,72.97Q80.31,73.59 79.41,74.08Q78.51,74.57 77.6,74.99Q76.69,75.41 75.85,75.84Q75.01,76.27 74.27,76.78Q73.54,77.29 72.91,77.92Q72.28,78.56 71.71,79.31Q71.14,80.07 70.57,80.89Q70,81.71 69.36,82.51Q68.72,83.31 67.97,83.98Q67.22,84.66 66.36,85.11Q65.49,85.57 64.53,85.78Q63.58,85.98 62.57,85.95Q61.56,85.92 60.56,85.71Q59.56,85.51 58.59,85.25Q57.62,84.99 56.7,84.78Q55.78,84.56 54.89,84.48Q54,84.4 53.11,84.48Q52.22,84.56 51.3,84.78Q50.38,84.99 49.41,85.25Q48.44,85.51 47.44,85.71Q46.44,85.92 45.43,85.95Q44.42,85.98 43.47,85.78Q42.51,85.57 41.64,85.11Q40.78,84.66 40.03,83.98Q39.28,83.31 38.64,82.51Q38,81.71 37.43,80.89Q36.86,80.07 36.29,79.31Q35.72,78.56 35.09,77.92Q34.46,77.29 33.73,76.78Q32.99,76.27 32.15,75.84Q31.31,75.41 30.4,74.99Q29.49,74.57 28.59,74.08Q27.69,73.59 26.9,72.97Q26.11,72.35 25.5,71.57Q24.9,70.8 24.53,69.89Q24.17,68.98 24.02,67.99Q23.88,66.99 23.91,65.97Q23.93,64.94 24.02,63.95Q24.11,62.95 24.16,62Q24.21,61.06 24.14,60.17Q24.06,59.28 23.83,58.42Q23.59,57.55 23.22,56.68Q22.85,55.81 22.43,54.91Q22,54 21.63,53.05Q21.26,52.09 21.05,51.11Q20.84,50.12 20.88,49.14Q20.91,48.17 21.21,47.23Q21.51,46.3 22.05,45.45Q22.58,44.59 23.25,43.82Q23.93,43.06 24.64,42.35Q25.35,41.64 26,40.95Q26.64,40.26 27.16,39.53Q27.67,38.8 28.05,37.99Q28.42,37.18 28.7,36.27Q28.97,35.37 29.23,34.4Q29.49,33.43 29.81,32.46Q30.14,31.49 30.62,30.6Q31.09,29.72 31.75,28.99Q32.4,28.26 33.23,27.74Q34.06,27.22 35.02,26.91Q35.98,26.6 36.99,26.44Q38,26.29 39,26.2Q40,26.12 40.94,26Q41.87,25.89 42.74,25.66Q43.6,25.43 44.41,25.05Q45.22,24.67 46.01,24.16Q46.8,23.64 47.62,23.06Q48.44,22.49 49.32,21.95Q50.19,21.42 51.13,21.05Q52.06,20.67 53.03,20.54Z"/><path fill="#fff" d="M34,66Q31,62 31,57Q32,38 50,35Q51.5,31 54,31Q56.5,31 58,35Q76,38 77,57Q77,62 74,66Q71,69 66,69H57L46,78Q43.8,79.4 43.8,76V69H42Q37,69 34,66Z"/><path fill="none" stroke="#c9d3ce" stroke-width="1.8" stroke-linecap="round" d="M54,35.5Q52,41 45,43.5M54,35.5V42.5M54,35.5Q56,41 63,43.5"/><path fill="#175C49" d="M44.9,51.5Q44.9,48.6 47.5,48.6Q50.1,48.6 50.1,51.5V54Q50.1,56.9 47.5,56.9Q44.9,56.9 44.9,54ZM57.9,51.5Q57.9,48.6 60.5,48.6Q63.1,48.6 63.1,51.5V54Q63.1,56.9 60.5,56.9Q57.9,56.9 57.9,54Z"/><path fill="#E8745E" d="M48,59.5H60Q61.4,59.5 60.9,61Q59,65.8 54,65.8Q49,65.8 47.1,61Q46.6,59.5 48,59.5Z"/></svg>';
const pic = (inner, objs) => `<div class="pic">${inner}${objs.map((o, i) => `<button class="tag" lang="zh-CN" style="left:${o.x}%;top:${o.y}%" data-obj="${i}">${esc(o.hz)}</button>`).join("")}</div>`;
// Picture carousel: swipe through all of them; each day opens on the next one.
const dateKey = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(x => String(x).padStart(2, "0")).join("-");
function pictureOfDay() {
  const p = store.picture;
  if (p.date !== dateKey()) { if (p.date) p.i = (p.i + 1) % SCENES.length; p.date = dateKey(); keep(); }
  return p;
}
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
const carousel = () => `<div id="car" tabindex="0" role="region" aria-label="Pictures, swipe sideways">${SCENES.map((c, i) => `<div class="slide" data-i="${i}" role="group" aria-label="${c.title}"></div>`).join("")}</div><div id="scene"></div>`;
function goTo(i, smooth = true) {
  const car = $("#car"), s = car?.children[i]; if (!s) return;
  car.scrollTo({left:s.offsetLeft - (car.clientWidth - s.offsetWidth) / 2, behavior:smooth && !calm() ? "smooth" : "instant"});
}
function startCarousel() {
  const car = $("#car"), slides = [...car.children], p = pictureOfDay(); let width = 0, frame = 0, shown = -1;
  // Only the pictures close to the current one are drawn.
  const settle = i => {
    slides.forEach((s, k) => { const near = Math.abs(k - i) < 3; if (near && !s.firstChild) s.innerHTML = pic(SCENES[k].svg, SCENES[k].objs); else if (!near && s.firstChild) s.replaceChildren(); });
    if (i === shown) return; const first = shown < 0; shown = i; if (p.i !== i) { p.i = i; keep(); }
    const c = SCENES[i], arrow = (to, d) => `<button class="ico arrow" data-go="${to}" aria-label="${d < 0 ? "Previous" : "Next"} picture" ${SCENES[to] ? "" : "disabled"}><svg viewBox="0 0 24 24"><path d="${d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}"/></svg></button>`;
    if (first) $("#scene").innerHTML = `<div class="dots" aria-hidden="true">${SCENES.map(() => "<i></i>").join("")}</div><div class="cap"></div>`;
    document.querySelectorAll(".dots i").forEach((x, k) => x.className = k === i ? "on" : "");
    $(".cap").innerHTML = `<div aria-live="polite"><h3>${c.title}</h3><small class="soft">Picture ${i + 1} of ${SCENES.length}. Tap it to see all the words.</small></div>${arrow(i - 1, -1)}${arrow(i + 1, 1)}`;
  };
  // Pictures shrink and round off, and their labels fold in, as they leave the middle.
  const move = () => {
    frame = 0; if (!car.isConnected || car.clientWidth !== width) return;
    const mid = car.scrollLeft + width / 2; let best = 0, least = 1e9;
    slides.forEach((s, k) => { const gap = s.offsetLeft + s.offsetWidth / 2 - mid, off = Math.abs(gap); s.style.setProperty("--o", gap > 0 ? "0%" : "100%"); if (off < least) { least = off; best = k; } s.style.setProperty("--p", Math.min(1, off / s.offsetWidth).toFixed(3)); });
    settle(best);
  };
  car.addEventListener("scroll", () => { frame ||= requestAnimationFrame(move); }, {passive:true});
  car.addEventListener("keydown", e => { const d = {ArrowLeft:-1, ArrowRight:1}[e.key]; if (d) { e.preventDefault(); goTo(p.i + d); } if (e.key === "Enter" && e.target === car) openPicture(p.i); });
  settle(p.i);
  new ResizeObserver(() => { if (car.clientWidth !== width) { width = car.clientWidth; goTo(p.i, false); move(); } }).observe(car);
}
// ---- One picture, opened: it grows to the full width and its words follow ----
const MOVE = {duration:560, easing:"cubic-bezier(.22,1.12,.32,1)", fill:"backwards"};
function pictureView(i) {
  const c = SCENES[i];
  view.innerHTML = `<div class="slide big" data-i="${i}">${pic(c.svg, c.objs)}</div>${head(c.title)}<div id="words">${c.objs.map(o => item(o.hz + "|" + o.en)).join("")}</div>`;
}
function openPicture(i) {
  const from = $(`#car .slide[data-i="${i}"] .pic`)?.getBoundingClientRect(), y = scrollY, screen = () => pictureView(i);
  screen.leave = () => closePicture(i, y);
  show(screen); if (!from || calm()) return;
  view.classList.remove("in");
  const big = $(".big .pic"), to = big.getBoundingClientRect();
  big.animate([{transform:`translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width},${from.height / to.height})`, borderRadius:"36px"}, {transform:"none"}], MOVE);
  view.querySelector("header").animate([{opacity:0, transform:"translateY(26px)"}, {opacity:1, transform:"none"}], {...MOVE, delay:110});
  view.querySelectorAll("#words .item").forEach((x, k) => x.animate([{opacity:0, transform:"translateY(56px) scale(.94)"}, {opacity:1, transform:"none"}], {...MOVE, delay:170 + k * 48}));
}
function closePicture(i, y) {
  const big = $(".big"), from = big.getBoundingClientRect(), seen = from.bottom > 0 && !calm();
  trail.pop(); render(home); scrollTo(0, y); if (!seen) return;
  view.classList.remove("in");
  // A copy flies back to its place in the row while the real one waits.
  const fly = big.cloneNode(true); Object.assign(fly.style, {position:"fixed", zIndex:4, margin:0, left:from.left + "px", top:from.top + "px", width:from.width + "px", height:from.height + "px", transformOrigin:"0 0", pointerEvents:"none"}); fly.removeAttribute("data-i");
  document.body.append(fly); const car = $("#car"); car.style.opacity = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const to = $(`#car .slide[data-i="${i}"]`)?.getBoundingClientRect(), end = () => { fly.remove(); car.style.opacity = ""; };
    if (!to) return end();
    fly.firstChild.animate([{}, {borderRadius:"36px"}], {duration:420, fill:"forwards"});
    fly.animate([{transform:"none"}, {transform:`translate(${to.left - from.left}px,${to.top - from.top}px) scale(${to.width / from.width},${to.height / from.height})`}], {duration:420, easing:"cubic-bezier(.3,0,.1,1)", fill:"forwards"}).finished.then(end, end);
  }));
}
function objSheet(o) { openSheet(`<div class="item bare"><div><span class="big" lang="zh-CN">${esc(o.hz)}</span>${lat(o.hz)}<span class="soft">${esc(o.en)}</span></div>${playBtn(o.hz)}${saveBtn(o.hz, o.en)}</div>${o.ex.map(example).join("")}<button class="btn alt wide" data-do="close">Close</button>`); }
const stepCard = () => {
  const s = STEPS[store.steps], icon = `<span class="shape b" lang="zh-CN">字</span>`;
  if (!store.steps && store.grammar.tones == null) return open('data-grammar="tones"', "Start with the tones", "The melody of Chinese, in two minutes", glyph("tone", "b"), "", "now");
  return s ? open('data-do="step"', store.steps ? `Characters: step ${store.steps + 1} of ${STEPS.length}` : "Your first characters", `<span lang="zh-CN" class="spread">${s.chars.map(x => x.c).join("")}</span>`, icon, "", "now") : open('data-do="hanziquiz"', "Rehearse characters", "A quick quiz on your weakest ones", icon, "", "now");
};
function home() {
  const n = due().length, t = today();
  view.innerHTML = `<header>${LOGO}<h1><span lang="zh-CN">一点</span><small>Little Chinese lessons</small></h1>${gear}</header>${stepCard()}<div class="gap12"></div>${carousel()}
<section class="ask" id="finder"><h2>Find a lesson</h2><div class="search"><input id="find" type="search" maxlength="60" autocomplete="off" placeholder="Try: dentist, chá, 地铁" aria-label="Search lessons"></div></section><div id="found"></div>
<div id="rest"><h2>Today's 10 words</h2>${open('data-do="daily"', store.daily.done ? "Done for today" : "Learn with flashcards", `Day ${store.daily.n + 1}: ${t.title}`, glyph("words"))}${wordTable(t.words)}
${n ? `<div class="gap12"></div>` + open('data-do="review"', `${n} ${n > 1 ? "cards" : "card"} to repeat`, "Words you learned or saved", glyph("repeat", "b")) : ""}
${suggestions()}</div>`;
  startCarousel();
}
const bin = x => x.id.startsWith("ai") ? `<button class="ico" data-drop="${x.id}" aria-label="Delete">${I.bin}</button>` : "";
// ---- Finding lessons ----
const TONED = /[\u0300\u0301\u0304\u030c]/, cutUp = t => t.split(/[^a-z0-9\u0300-\u036f\u4e00-\u9fff]+/).filter(Boolean);
const plain = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const latin = hz => joined(flat(pin(hz)));
// Joined and split pinyin, so both "niunai" and "cha" are found.
const both = p => { const [hz] = split(p); return `${p} ${latin(hz)} ${pin(hz).replaceAll("_", " ")}`; };
const INDEX = LESSONS.map(l => ({l, fields:[[l.title, 10], [l.find || "", 7], [l.sub, 6], [l.theme, 4], ...l.words.map(w => [both(w), 5, w]), ...l.phrases.map(p => [both(p), 2, p])].map(([t, w, hit]) => ({words:cutUp(plain(t)), toned:cutUp(t.toLowerCase().normalize("NFD")), w, hit}))}));
const SMALL = new Set("a an the at in on to of my me i is are how do for and with".split(" "));
const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (a[i] && a[i] === b[i]) i++; return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)); };
function search(query) {
  let parts = plain(query).split(/[^a-z0-9\u4e00-\u9fff]+/).filter(Boolean); if (parts.some(p => !SMALL.has(p))) parts = parts.filter(p => !SMALL.has(p));
  const marked = cutUp(query.toLowerCase().normalize("NFD")), tones = TONED.test(marked.join(""));
  const run = (test, key = "words", want = parts) => INDEX.map(({l, fields}) => {
    let score = 0, hit = "";
    for (const p of want) { let best = 0, h = "", more = 0; for (const f of fields) for (const w of f[key]) { const m = test(w, p) * f.w; more += m; if (m > best) { best = m; h = f.hit || ""; } } if (!best) return null; score += best + Math.min(more, 60) / 60; hit ||= h; }
    return {l, score, hit};
  }).filter(Boolean).sort((a, b) => b.score - a.score);
  if (tones) { const list = run((w, p) => w === p ? 1 : w.startsWith(p) && !/^[\u0300-\u036f]/.test(w.slice(p.length)) ? .5 : 0, "toned", marked); if (list.length) return list; }
  const exact = run((w, p) => w === p ? 1 : w.startsWith(p) ? .5 : (p.length > 3 || /[\u4e00-\u9fff]/.test(p)) && w.includes(p) ? .4 : 0);
  return exact.length ? exact : run((w, p) => p.length > 3 && near(w, p) ? .4 : 0);
}
const lessonRow = (l, hit = "", deck = false) => { const [hz, en] = hit ? split(hit) : []; return `<button class="open" data-${deck ? "deck" : "lesson"}="${l.id}">${glyph(G[l.id] ? l.id : l.icon, LIBRARY.findIndex(t => t.name === l.theme) % 2 ? "" : "b")}<span><h3>${esc(l.title)}</h3><span class="soft">${hit ? `<span lang="zh-CN">${esc(hz)}</span> ${esc(en)}` : esc(l.sub)}</span></span>${store.learned[l.id] ? `<span class="shape score">✓</span>` : ""}${I.go}</button>`; };
function results(query, deck) {
  const list = search(query);
  if (!list.length) return `<div class="tip"><h3>No lesson for “${esc(query)}”</h3><p>Try another word, in English, pinyin or Chinese, or look through the themes.</p></div>`;
  return `<h2>${list.length} ${list.length > 1 ? "lessons" : "lesson"} found</h2>${list.slice(0, 30).map(x => lessonRow(x.l, x.hit, deck)).join("")}`;
}
// Six lessons you haven't practised yet, from different themes.
function suggestions() {
  const next = []; for (let k = 0; k < 12 && next.length < 6; k++) for (const t of LIBRARY) { const l = t.lessons[k]; if (l && !store.learned[l.id] && next.length < 6) next.push(l); }
  const old = store.lessons.length ? `<h2>Made for you earlier</h2>${store.lessons.map(l => `<button class="open" data-lesson="${l.id}"><span><h3>${esc(l.title)}</h3><span class="soft">${esc(l.sub)}</span></span>${I.go}</button>`).join("")}` : "";
  return `<h2>${next.length ? "Next lessons" : "You've practised every lesson"}</h2><div class="grid">${next.map((l, i) => `<button data-lesson="${l.id}">${glyph(G[l.id] ? l.id : l.icon, ["b", "", "c", "b c"][(i + (i >> 1)) % 4])}<h3>${esc(l.title)}</h3><small class="soft">${esc(l.sub)}</small></button>`).join("")}</div><button class="btn alt wide" style="margin-top:12px" data-do="library">All ${LESSONS.length} lessons</button>${old}`;
}
let theme = "";
const themed = deck => LIBRARY.filter(t => !theme || t.name === theme).map(t => `<h2>${t.name}</h2>${t.lessons.map(l => lessonRow(l, "", deck)).join("")}`).join("");
function library(deck = false) {
  view.innerHTML = head(deck ? "Lesson decks" : "All lessons") + `<div class="search"><input id="find" type="search" maxlength="60" autocomplete="off" placeholder="Search ${LESSONS.length} lessons" aria-label="Search lessons" ${deck ? "data-decks" : ""}></div><div class="themes">${["", ...LIBRARY.map(t => t.name)].map(t => `<button data-theme-name="${t}" aria-pressed="${theme === t}">${t || "All"}</button>`).join("")}</div><div id="found">${themed(deck)}</div>`;
}
// ---- Pinyin and pronunciation ----
const soundTile = (x, i, kind) => `<button data-sound="${kind}${i}" aria-label="${x.s}"><b>${x.s}</b><small lang="zh-CN">${split(x.ex[0])[0]}</small></button>`;
function pinyin() {
  view.innerHTML = head("Pinyin") + `<p class="soft pad">A syllable is a first sound plus an ending, sung in one of four tones. Tap a sound to learn it.</p>${contours()}${open('data-grammar="tones"', "The four tones", "How they work, with a short quiz", glyph("tone", "b"))}
<h2>First sounds</h2><div class="tiles">${INITIALS.map((x, i) => soundTile(x, i, "i")).join("")}</div><h2>Endings</h2><div class="tiles">${FINALS.map((x, i) => soundTile(x, i, "f")).join("")}</div>`;
}
function soundSheet(kind, i) {
  const list = kind === "i" ? INITIALS : FINALS, x = list[i];
  openSheet(`<div class="bigletter">${x.s}</div><p style="text-align:center">${x.how}</p><button class="btn wide listen" data-say="${x.say || split(x.ex[0])[0]}" data-who="0">${x.say ? "Hear the sound" : "Hear an example"}</button><h3>Examples</h3><div>${x.ex.map(item).join("")}</div><div class="row">${i ? `<button class="btn alt" data-sound="${kind}${i - 1}">Previous</button>` : ""}${list[i + 1] ? `<button class="btn alt" data-sound="${kind}${i + 1}">Next</button>` : ""}</div>`);
}
function lesson(l) {
  view.innerHTML = head(l.title, bin(l)) + `<p class="soft">${esc(l.sub)}</p><h2>Words</h2>${l.words.map(item).join("")}<h2>Phrases</h2>${l.phrases.map(item).join("")}
<h2>Good to know</h2>${l.tips.map(([t, b, ex]) => `<div class="tip"><h3>${esc(t)}</h3><p>${esc(b)}</p>${example(ex)}</div>`).join("")}<button class="btn wide top" data-deck="${l.id}">Practise this lesson</button>`;
}
// ---- Chats ----
function chats() {
  view.innerHTML = `<header><h1>Everyday chats</h1>${gear}</header><p class="soft pad">How people really text and talk in China.</p>${[...store.chats, ...CHATS].map(c => open(`data-chat="${c.id}"`, esc(c.title), esc(c.who.join("、")))).join("")}`;
}
function chat(c) {
  let n = 0; current = c;
  view.innerHTML = head(c.title, bin(c)) + `<p class="soft" style="margin-bottom:18px">Tap a marked word to see what it means.</p><div id="log"></div><div class="dock"><button class="btn wide" id="next">Next message</button></div>`;
 
  const add = () => {
    const [w, hz, en, terms] = c.lines[n], found = Object.keys(terms).filter(t => hz.includes(t)).sort((a, b) => b.length - a.length);
    let out = "", i = 0;
    while (i < hz.length) { const t = found.find(t => hz.startsWith(t, i)); if (t) { out += `<button class="term" data-term="${esc(t)}" data-line="${n}">${esc(t)}</button>`; i += t.length; } else out += esc(hz[i++]); }
    const m = document.createElement("div"); m.className = "msg" + (w ? " b" : "");
    m.innerHTML = `<small class="soft">${esc(c.who[w])}</small><div lang="zh-CN">${out}</div><span class="foot"><small class="soft">${lat(hz)}${esc(en)}</small>${playBtn(hz, w)}</span>`;
    $("#log").append(m); n++;
    if (n === c.lines.length) $("#next").textContent = "Read again";
    if (n > 1) scrollTo({top:document.body.scrollHeight, behavior:calm() ? "instant" : "smooth"});
  };
  $("#next").onclick = () => { if (n >= c.lines.length) { $("#log").replaceChildren(); n = 0; $("#next").textContent = "Next message"; } add(); };
  add();
}
// ---- Ten words a day: a new set the day after the current one is finished ----
function roll(day) {
  const t = store.daily;
  if (!t.date || day > t.date) { store.daily = t.done ? {n:t.n + 1, date:day, done:false, got:[]} : {...t, date:day}; keep(); }
}
function today() { roll(dateKey()); return DAILY[store.daily.n % DAILY.length]; }
function daily() {
  const t = today();
  view.innerHTML = head("Today's 10 words") + `<p class="soft pad">Day ${store.daily.n + 1}: ${t.title}</p>${t.words.map(item).join("")}<button class="btn wide top" data-deck="daily">${store.daily.done ? "Practise again" : "Learn them with flashcards"}</button><p class="soft pad" style="margin-top:12px">${store.daily.done ? "Done for today. New words come tomorrow." : "Finish the cards to get new words tomorrow."}</p>`;
}
function dailyDone(at = Date.now()) {
  if (store.daily.done) return;
  for (const c of toCards(DAILY[store.daily.n % DAILY.length].words)) if (!store.saved.some(w => w.hz === c.hz)) store.saved.push({...c, hide:true, box:1, due:at + DAY});
  store.daily.done = true; keep();
}
// ---- Home screen widgets (Android) ----
// The widgets keep their own copy of the cards. Answers given there wait until the app picks them up.
function takeGrades() {
  let list = []; try { list = JSON.parse(native?.takeGrades?.() || "[]"); } catch {}
  for (const {hz, ok, t, k} of list) {
    roll(dateKey(new Date(t)));
    if (k === "new") {
      const words = DAILY[store.daily.n % DAILY.length].words.map(w => split(w)[0]), got = store.daily.got ||= [];
      if (ok && words.includes(hz) && !got.includes(hz)) got.push(hz);
      if (got.length === words.length) dailyDone(t);
    } else {
      const c = store.saved.find(w => w.hz === hz);
      if (c) { c.box = ok ? Math.min(5, c.box + 1) : 0; c.due = t + WAIT[c.box] * DAY; }
    }
  }
  if (list.length) keep();
  return list.length;
}
function syncWidgets() {
  if (!native?.sync) return;
  takeGrades(); today(); clearTimeout(syncTimer);
  const d = store.daily, sets = Array.from({length:7}, (_, i) => { const x = DAILY[(d.n + i) % DAILY.length]; return {title:x.title, words:x.words.map(split).map(([hz, en]) => [hz, joined(pin(hz)), en])}; });
  native.sync(JSON.stringify({day:d.n + 1, date:d.date, done:d.done, got:d.got || [], front:store.front, sets, cards:store.saved.map(({hz, en, box, due}) => ({hz, py:joined(pin(hz)), en, box, due}))}));
}
window.onAppResume = () => { const n = takeGrades(); syncWidgets(); if (n && !trail.length && !sheet.open && (tab === "home" || tab === "cards") && !$("#find")?.value) render(TABS[tab]); };
const PAGES = {daily:() => { tab = "home"; trail = []; show(daily); }, cards:() => { tab = "cards"; trail = []; render(decks); }};
window.openPage = p => PAGES[p]?.();
// ---- Flashcards ----
function decks() {
  const n = due().length, mine = marked(), all = store.saved, cardsOf = k => `${k} ${k > 1 ? "cards" : "card"}`, row = (id, t, sub) => open(`data-deck="${id}"`, esc(t), sub);
  view.innerHTML = `<header><h1>Flashcards</h1>${gear}</header><section class="ask"><h2>${n ? `${cardsOf(n)} to repeat today` : "Nothing to repeat right now"}</h2><p class="soft" style="margin:6px 0 14px">Cards you know come back later and later.</p>${n ? `<button class="btn wide" style="margin-bottom:14px" data-do="review">Start</button>` : ""}
<div class="chips">${[["en", "English first"], ["hz", "Chinese first"]].map(([v, x]) => `<button data-set="front" data-v="${v}" aria-pressed="${store.front === v}">${x}</button>`).join("")}</div></section>
${row("daily", "Today's 10 words", today().title)}${mine.length ? row("saved", "Saved by you", cardsOf(mine.length)) : ""}${all.length ? row("all", "Everything so far", cardsOf(all.length)) : ""}
${open('data-do="decklist"', "Lesson decks", `Words and phrases of all ${LESSONS.length} lessons`)}
${mine.length ? `<h2>Saved by you</h2>${mine.map(w => item(w.hz + "|" + w.en)).join("")}` : `<p class="soft" style="padding:20px 4px">Tap the bookmark next to any word or phrase to add it to your own deck.</p>`}`;
}
function deck(id) {
  if (id === "daily") return cards(toCards(today().words), false, dailyDone);
  if (id === "saved") return cards(marked(), true);
  if (id === "all") return cards(store.saved, true);
  const l = [...store.lessons, ...LESSONS].find(l => l.id === id); cards(toCards([...l.words, ...l.phrases]), false, () => { store.learned[l.id] = 1; keep(); });
}
function cards(list, graded, finished) {
  list = shuffle(list); const total = list.length, hzFirst = store.front === "hz"; let done = 0;
  const step = up => {
    if (!list.length) { finished?.(); view.innerHTML = head("Done") + `<div class="card">${badge("✓")}<p class="big" lang="zh-CN">真棒！</p><p class="soft">Well done! You went through ${total} ${total > 1 ? "cards" : "card"}.</p><button class="btn" data-do="back">Back</button></div>`; return; }
    const w = list[0], hz = `<div><p class="big" lang="zh-CN">${esc(w.hz)}</p>${lat(w.hz)}</div>${playBtn(w.hz)}`, en = c => `<p class="${c}">${esc(w.en)}</p>`;
    view.innerHTML = head("Flashcards") + bar(done, total) + `<div class="card${up ? " up" : ""}">${hzFirst ? (up ? hz + en("big") : `<p class="soft">What does this mean?</p>` + hz) : (up ? en("soft") + hz : `<p class="soft">How do you say this in Chinese?</p>` + en("big"))}</div><div class="row">${up ? `<button class="btn alt" id="again">Again</button><button class="btn" id="got">Got it</button>` : `<button class="btn" id="flip">Turn the card</button>`}</div>`;
    if (!up) return $("#flip").onclick = () => step(true);
    const mark = ok => { const s = graded && store.saved.find(x => x.hz === w.hz); if (s) { s.box = ok ? (w.missed ? 1 : Math.min(5, s.box + 1)) : 0; s.due = Date.now() + WAIT[s.box] * DAY; keep(); } list.shift(); if (ok) done++; else list.push({...w, missed:true}); step(false); };
    $("#again").onclick = () => mark(false); $("#got").onclick = () => mark(true);
  }; step(false);
}
// ---- One quiz engine for the alphabet and grammar ----
// question: {ask, opts:[[value, html]], answer, why, letter?, grid?}
function runQuiz(title, qs, end) {
  let i = 0, right = 0;
  const step = () => {
    if (i === qs.length) return end(right, i);
    const q = qs[i];
    view.innerHTML = head(title) + bar(i, qs.length) + `<div class="q">${q.ask}</div><div class="opts${q.grid ? " two" : ""}">${(q.keepOrder ? q.opts : shuffle(q.opts)).map(([v, h]) => `<button data-o="${esc(v)}">${h}</button>`).join("")}</div><div id="why" role="status"></div>`;
    view.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
      const ok = b.dataset.o === q.answer; right += ok; i++; if (q.letter) grade(q.letter, ok);
      view.querySelectorAll("[data-o]").forEach(x => { x.disabled = true; x.className = x.dataset.o === q.answer ? "yes" : x === b ? "no" : ""; });
      $("#why").innerHTML = `<h3>${ok ? "Right!" : "Not quite"}</h3><p>${q.why}</p><button class="btn wide" id="on">Next</button>`; $("#on").onclick = step; $("#on").scrollIntoView({block:"nearest", behavior:calm() ? "instant" : "smooth"});
    });
  }; step();
}
const result = (title, right, of, note, again, extra = "") => { view.innerHTML = head(title) + `<div class="card">${badge(right + "/" + of)}<p>${note}</p><button class="btn" id="redo">Try again</button>${extra}<button class="btn text" data-do="back">Back</button></div>`; $("#redo").onclick = again; };
// ---- Grammar ----
function grammar() {
  view.innerHTML = `<header><h1>Grammar</h1>${gear}</header>${GRAMMAR.map(g => { const s = store.grammar[g.id]; return open(`data-grammar="${g.id}"`, g.title, `<span lang="zh-CN">${g.sub}</span>`, "", s != null ? `<span class="shape score">${s}/${g.quiz.length}</span>` : ""); }).join("")}`;
}
const hzCell = c => PIN[c] ? `<span lang="zh-CN">${c}</span>${lat(c)}` : c;
function topic(g) {
  const [h, ...rows] = g.table;
  view.innerHTML = head(g.title) + (g.tones ? contours() : "") + g.text.map(t => `<p class="para">${t}</p>`).join("") + `<div class="scroll"><table><thead><tr>${h.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${hzCell(c)}${g.tones && PIN[c] ? playBtn(c) : ""}</td>` : `<th>${hzCell(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
<h2>Examples</h2>${g.ex.map(item).join("")}<button class="btn wide top" data-quiz="${g.id}">Try ${g.quiz.length} questions</button>${g.tones ? `<button class="btn alt wide top" data-do="tonegame">Play the tone game</button>` : ""}`;
}
function quiz(g) {
  runQuiz(g.title, g.quiz.map(([q, opts, why]) => ({ask:`<h2>${q.replaceAll("___", '<span class="gap"></span>')}</h2>`, opts:opts.map(o => [o, hzCell(o)]), answer:opts[0], why})), (right, of) => {
    store.grammar[g.id] = Math.max(right, store.grammar[g.id] || 0); keep();
    result(g.title, right, of, right === of ? "Perfect!" : right > 2 ? "Well done. Read the topic again to catch the rest." : "Read the topic once more, then try again.", () => quiz(g));
  });
}
// ---- Characters and tones ----
const KNOWN = 3, power = c => store.abc[c] || 0, known = () => CHARS.filter(x => power(x.c) >= KNOWN).length;
function grade(c, ok) { if (!CHAR[c]) return; store.abc[c] = ok ? Math.min(5, power(c) + 1) : Math.max(1, power(c) - 1); keep(); }
const met = () => STEPS.slice(0, Math.max(1, store.steps)).flatMap(s => s.chars.map(x => x.c));
const PATHS = {1:"M8 12h48", 2:"M8 36L56 8", 3:"M8 18Q24 44 32 38T56 14", 4:"M8 8l48 30"};
const contour = t => `<svg viewBox="0 0 64 44" class="t${t}" aria-hidden="true"><path d="${PATHS[t]}"/></svg>`;
const contours = () => `<div class="tones">${["mā", "má", "mǎ", "mà"].map((x, i) => `<div>${contour(i + 1)}<span class="t${i + 1}">${x}</span></div>`).join("")}</div>`;
const tile = x => `<button data-letter="${x.c}" class="${power(x.c) >= KNOWN ? "known" : ""}" aria-label="${x.c}, ${x.en}"><b lang="zh-CN">${x.c}</b><small>${power(x.c) >= KNOWN ? pin(x.c) : tones(pin(x.c))}</small><span class="pips">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= power(x.c) ? "on" : ""}"></i>`).join("")}</span></button>`;
function hanzi() {
  const k = known(), s = STEPS[store.steps];
  view.innerHTML = `<header><h1>Characters</h1>${gear}</header><section class="ask"><h2>${k ? `You know ${k} of ${CHARS.length} characters` : `${CHARS.length} characters, ${STEPS.length} small steps`}</h2>${bar(k, CHARS.length)}<p class="soft" style="margin:10px 0 14px">${s ? `Next: ${s.title}. <span lang="zh-CN" class="spread">${s.chars.map(x => x.c).join("")}</span>` : "All steps done. Keep your characters fresh."}</p><button class="btn wide" data-do="${s ? "step" : "hanziquiz"}">${s ? (store.steps ? `Go on with step ${store.steps + 1}` : "Start step 1") : "Rehearse now"}</button></section>
<h2>Tones and sounds</h2>${SOUNDS.map(g => open(`data-grammar="${g.id}"`, g.title, g.sub, glyph(g.tones ? "tone" : "quiz", g.tones ? "b" : ""), store.grammar[g.id] != null ? `<span class="shape score">${store.grammar[g.id]}/5</span>` : "")).join("")}${open('data-do="tonegame"', "Tone game", "Which tone is it?", glyph("repeat", "b c"))}
<h2>Rehearse</h2>${open('data-do="hanziquiz"', "Quick quiz", "12 questions, weakest characters first", glyph("quiz", "b"))}${open('data-do="write"', "Write characters", "Stroke by stroke, then from memory", glyph("pen"))}${open('data-do="spell"', "Build words", "Put characters together", glyph("spell", "b c"))}
<h2>All characters</h2><p class="soft pad">Tap one to see how it's written. The dots show how well you know it.</p>${STEPS.map((s, i) => `${open(`data-step="${i}"`, `${i + 1}. ${s.title}`, i < store.steps ? "Done. Tap to repeat" : "Tap to learn", "", i < store.steps ? `<span class="shape score">✓</span>` : "")}<div class="tiles five" style="margin:6px 0 18px">${s.chars.map(tile).join("")}</div>`).join("")}`;
}
// Stroke-order drawings by Hanzi Writer. Colours come from the element's own style.
let writer = null;
function draw(el, c, options = {}) {
  const css = getComputedStyle(el), size = el.clientWidth; el.replaceChildren();
  return writer = HanziWriter.create(el, c, {width:size, height:size, padding:size * .07, charDataLoader:x => STROKES[x], strokeColor:css.color, drawingColor:css.color, outlineColor:css.borderTopColor, highlightColor:css.outlineColor, strokeAnimationSpeed:1.3, delayBetweenStrokes:160, drawingWidth:size * .055, ...options});
}
const face = x => `<div class="pad mini" id="face" role="img" aria-label="${x.c}"></div><p class="sound"><b>${tones(pin(x.c))}</b><span>${esc(x.en)}</span></p>`;
const animate = c => { const el = $("#face"); if (!el) return; const w = draw(el, c, {showCharacter:calm()}); if (!calm()) w.animateCharacter(); el.onclick = () => w.animateCharacter(); };
const charWord = x => `<div class="ex"><div><b lang="zh-CN">${x.word}</b>${lat(x.word)}<small class="soft">${esc(x.wordEn)}</small></div>${playBtn(x.word)}${saveBtn(x.word, x.wordEn)}</div>`;
function charSheet(x) {
  const i = CHARS.indexOf(x);
  openSheet(`<div class="center">${face(x)}<p class="soft">${esc(x.hint)}</p></div><div class="row"><button class="btn alt listen" data-say="${x.c}">Listen</button><button class="btn alt" id="again">Draw it again</button></div>${charWord(x)}<button class="btn wide" data-write="${x.c}">Practise writing it</button><div class="row">${i ? `<button class="btn alt" data-letter="${CHARS[i - 1].c}">Previous</button>` : ""}${CHARS[i + 1] ? `<button class="btn alt" data-letter="${CHARS[i + 1].c}">Next</button>` : ""}</div>`);
  animate(x.c); $("#again").onclick = () => animate(x.c);
}
// Wrong answers: look-alikes first, never the same meaning or sound.
function others(c, pool, n) {
  const x = CHAR[c], near = ALIKE.filter(a => a.includes(c)).join(""), rest = shuffle(pool.length > n + 3 ? pool : CHARS.map(y => y.c)).filter(y => y !== c);
  return [...new Set([...shuffle([...near].filter(y => y !== c && CHAR[y])).slice(0, 2), ...rest])].map(y => CHAR[y]).filter((y, i, all) => ![x, ...all.slice(0, i)].some(o => o.en === y.en || pin(o.c) === pin(y.c))).slice(0, n);
}
function charQuestion(c, kind, pool) {
  const x = CHAR[c], wrong = others(c, pool, 3), all = [x, ...wrong], why = `<span lang="zh-CN" class="hz">${c}</span> is ${tones(pin(c))}, “${esc(x.en)}”. ${esc(x.hint)}`, q = {letter:c, grid:true, why, answer:c}, big = `<div class="face" lang="zh-CN">${c}</div>`;
  if (kind === "char") return {...q, ask:`<h2>Which one is “${esc(x.en)}”?</h2><p>${tones(pin(c))}</p>`, opts:all.map(y => [y.c, `<span class="bigopt" lang="zh-CN">${y.c}</span>`])};
  if (kind === "sound") return {...q, ask:`<h2>How is it pronounced?</h2>${big}`, opts:all.map(y => [y.c, `<span class="bigopt">${tones(pin(y.c))}</span>`])};
  return {...q, ask:`<h2>What does it mean?</h2>${big}`, opts:all.map(y => [y.c, `<span class="bigopt small">${esc(y.en)}</span>`])};
}
function wordQuestion(x, pool) {
  const alt = shuffle(pool.filter(y => y.word !== x.word && y.wordEn !== x.wordEn)).slice(0, 3);
  return {letter:x.c, grid:true, ask:`<h2>What does this word mean?</h2><div class="face word" lang="zh-CN">${x.word}</div>`, answer:x.word, why:`<span lang="zh-CN" class="hz">${x.word}</span> is ${tones(pin(x.word))}, “${esc(x.wordEn)}”.`, opts:[x, ...alt].map(y => [y.word, `<span class="bigopt small">${esc(y.wordEn)}</span>`])};
}
const toneLabel = {1:"high", 2:"rising", 3:"low", 4:"falling"};
function toneQuestion(c) {
  const p = pin(c), t = toneOf(p);
  return {grid:true, ask:`<h2>Which tone?</h2><div class="face" lang="zh-CN">${c}</div><p class="tonehint"><b>${flat(p)}</b>${playBtn(c)}</p>`, answer:String(t), why:`<span lang="zh-CN" class="hz">${c}</span> is ${tones(p)}, “${esc(CHAR[c].en)}”: tone ${t}, ${toneLabel[t]}.`, opts:[1, 2, 3, 4].map(n => [String(n), `<span class="tone">${contour(n)}${toneLabel[n]}</span>`]), keepOrder:true};
}
function toneGame() {
  const pool = CHARS.filter(x => toneOf(pin(x.c))).map(x => x.c), first = new Set(met());
  const list = [...shuffle(pool.filter(c => first.has(c))), ...shuffle(pool.filter(c => !first.has(c)))].slice(0, 10);
  runQuiz("Tone game", shuffle(list).map(toneQuestion), (r, of) => result("Tone game", r, of, r === of ? "Perfect!" : r > 6 ? "You have a good ear." : "Say each word out loud with your hand drawing the tone. It helps.", () => toneGame()));
}
function step(i) {
  const s = STEPS[i]; let k = 0;
  const learn = () => {
    const x = s.chars[k];
    view.innerHTML = head(`${i + 1}. ${s.title}`) + bar(k, s.chars.length) + `<div class="card up">${face(x)}<p class="soft">${esc(x.hint)}</p>${playBtn(x.c)}</div>${charWord(x)}<div class="row top">${k ? `<button class="btn alt" id="prev">Back</button>` : ""}<button class="btn" id="on">${k + 1 < s.chars.length ? "Next character" : "Start the quiz"}</button></div>`;
    animate(x.c);
    if (k) $("#prev").onclick = () => { k--; learn(); };
    $("#on").onclick = () => { if (!power(x.c)) { store.abc[x.c] = 1; keep(); } k++; if (k < s.chars.length) learn(); else test(); scrollTo(0, 0); };
  };
  const test = () => {
    const list = s.chars.map(x => x.c), pool = STEPS.slice(0, i + 1).flatMap(x => x.chars), mix = shuffle(list);
    const qs = [...mix.map((c, n) => charQuestion(c, ["mean", "char"][n % 2], list)), ...shuffle(list).slice(0, 3).map(c => charQuestion(c, "sound", list)), ...shuffle(s.chars).slice(0, 2).map(x => wordQuestion(x, pool))];
    runQuiz(`${i + 1}. ${s.title}`, qs, (right, of) => {
      const ok = right >= of * .7; if (ok && store.steps === i) { store.steps = i + 1; keep(); }
      result(`${i + 1}. ${s.title}`, right, of, ok ? `Step done. Now try writing them.` : "You need 11 out of 15 right to finish the step. Have another look at the characters.", () => { k = 0; learn(); }, (ok ? `<button class="btn alt" id="pen">Write these characters</button>` : "") + (ok && STEPS[i + 1] ? `<button class="btn alt" id="more">Go to step ${i + 2}</button>` : ""));
      if ($("#pen")) $("#pen").onclick = () => { trail.pop(); show(() => write(null, list)); };
      if ($("#more")) $("#more").onclick = () => { trail.pop(); show(() => step(i + 1)); };
    });
  };
  learn();
}
function hanziQuiz() {
  const pool = met(), weak = shuffle(pool).sort((a, b) => power(a) - power(b)), kinds = ["mean", "char", "sound"];
  const qs = shuffle(Array.from({length:10}, (_, i) => charQuestion(weak[i % weak.length], kinds[i % 3], pool))), words = STEPS.slice(0, Math.max(1, store.steps)).flatMap(s => s.chars);
  runQuiz("Quick quiz", [...qs, ...shuffle(words).slice(0, 2).map(x => wordQuestion(x, words))], (r, of) => result("Quick quiz", r, of, r === of ? "Perfect!" : "The characters you missed will come back first next time.", () => hanziQuiz()));
}
// Building words from character tiles.
function spell() {
  const pool = met(), mine = CHARS.filter(x => pool.includes(x.c)).map(x => `${x.word}|${x.wordEn}`).concat(today().words).filter(p => split(p)[0].length > 1);
  const list = shuffle([...new Map(mine.map(p => [split(p)[0], p])).values()]).slice(0, 6); let i = 0, right = 0;
  const next = () => {
    if (i === list.length) return result("Build words", right, i, right === i ? "Perfect!" : "Nice work. Knowing which characters go together is half the job.", () => spell());
    const [hz, en] = split(list[i]), want = [...hz], tiles = shuffle([...want, ...shuffle([...new Set([...pool, ...STEPS[Math.min(store.steps, STEPS.length - 1)].chars.map(x => x.c)])].filter(c => !want.includes(c))).slice(0, Math.max(3, 7 - want.length))]); let put = [], slips = 0;
    const board = () => {
      view.innerHTML = head("Build words") + bar(i, list.length) + `<div class="q"><h2>${esc(en)}</h2><p>${tones(pin(hz))}</p></div><div class="slots" lang="zh-CN">${want.map((_, k) => `<button data-slot="${k}" class="${put[k] == null ? "" : "full"}" aria-label="Place ${k + 1}">${put[k] == null ? "" : tiles[put[k]]}</button>`).join("")}</div><div class="keys" lang="zh-CN">${tiles.map((t, k) => `<button data-key="${k}" ${put.includes(k) ? "disabled" : ""}>${t}</button>`).join("")}</div><div id="why" role="status"></div>`;
      view.querySelectorAll("[data-key]").forEach(b => b.onclick = () => { if (put.length < want.length) { put.push(+b.dataset.key); board(); if (put.length === want.length) check(); } });
      view.querySelectorAll("[data-slot]").forEach(b => b.onclick = () => { if (put.length < want.length && b.className) { put = put.slice(0, +b.dataset.slot); board(); } });
    };
    const check = () => {
      const good = put.every((t, k) => tiles[t] === want[k]); $(".slots").classList.add(good ? "good" : "bad");
      if (good) { if (!slips) { right++; new Set(want).forEach(c => power(c) && grade(c, true)); } i++; $("#why").innerHTML = `<h3>Right!</h3><div class="ex"><div><b lang="zh-CN">${hz}</b>${lat(hz)}<small class="soft">${esc(en)}</small></div>${playBtn(hz)}${saveBtn(hz, en)}</div><button class="btn wide top" id="on">Next word</button>`; $("#on").onclick = next; return; }
      slips++;
      $("#why").innerHTML = `<h3>Not quite</h3><p>${slips > 1 ? `It's written <span lang="zh-CN" class="hz">${hz}</span>.` : "Some characters are wrong or in the wrong place."}</p><button class="btn wide" id="on">Try again</button>`; $("#on").onclick = () => { put = []; board(); };
    };
    board();
  }; next();
}
// Writing with a finger, stroke by stroke in the right order.
function write(start, set) {
  const pool = set || met(), list = start ? [start, ...shuffle(pool.filter(c => c !== start))] : set ? set : shuffle(pool).sort((a, b) => power(a) - power(b)); let i = 0, memory = false;
  const next = () => {
    const c = list[i % list.length], x = CHAR[c], count = STROKES[c].strokes.length;
    view.innerHTML = head("Write characters") + `<div class="chips">${[["", "Trace"], ["1", "From memory"]].map(([v, t]) => `<button data-m="${v}" aria-pressed="${memory === !!v}">${t}</button>`).join("")}</div><p class="sound"><b>${tones(pin(c))}</b><span>${esc(x.en)}</span></p><div class="pad" id="pad" role="img" aria-label="Writing square"></div><p id="note" role="status"></p><div class="row"><button class="btn alt" id="demo">Show me</button><button class="btn" id="skip">Next</button></div>`;
    const pad = $("#pad"), note = $("#note"), say2 = t => { note.innerHTML = t; };
    const ask = () => {
      say2(memory ? `Write it from memory. ${count} ${count > 1 ? "strokes" : "stroke"}.` : `Trace the strokes in order. ${count} ${count > 1 ? "strokes" : "stroke"}.`);
      draw(pad, c, {showCharacter:false, showOutline:!memory}).quiz({leniency:memory ? 1.3 : 1.1, showHintAfterMisses:memory ? 3 : 2, highlightOnComplete:true,
        onMistake:s => { if (pad.isConnected) say2(s.mistakesOnStroke > 1 ? "Follow the highlighted stroke." : "Not quite. Check where the stroke starts and which way it goes."); },
        onCorrectStroke:s => { if (pad.isConnected && s.strokesRemaining) say2(`Good. ${s.strokesRemaining} to go.`); },
        onComplete:s => { const ok = s.totalMistakes <= Math.max(1, Math.round(count / 3)); grade(c, ok); if (pad.isConnected) say2(ok ? "<b>Well done!</b> Every stroke in order." : "Finished, with a few slips. Try it once more."); }});
    };
    ask();
    $("#demo").onclick = () => { writer.cancelQuiz(); say2("Watch the order, then write it."); const w = draw(pad, c, {showCharacter:false}); w.animateCharacter({onComplete:r => { if (!r.canceled && pad.isConnected && w === writer) setTimeout(() => { if (pad.isConnected && w === writer) ask(); }, 700); }}); };
    $("#skip").onclick = () => { i++; next(); };
    view.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { memory = !!b.dataset.m; next(); });
  }; next();
}
// ---- Settings ----
function settings() {
  const group = (t, key, list, cls = "") => `<div class="${cls}"><h3>${t}</h3><div class="chips">${list.map(([v, x]) => `<button data-set="${key}" data-v="${v}" aria-pressed="${String(store[key]) === v}">${x}</button>`).join("")}</div></div>`;
  openSheet(`<h2>Settings</h2>${group("Theme", "theme", [["system", "Match system"], ["light", "Light"], ["dark", "Dark"]])}${group("Pinyin", "latin", [["true", "Show"], ["false", "Hide"]])}${group("Voice speed", "slow", [["false", "Normal"], ["true", "Slow"]], "listen")}
${native?.pinWidget ? `<div><h3>Home screen widgets</h3><div class="row"><button class="btn alt" data-do="pinwords">Daily words</button><button class="btn alt" data-do="pincards">Flashcards</button></div></div>` : ""}
<button class="btn wide" data-do="close">Done</button><small class="soft">Mandarin with simplified characters, as used in mainland China. Everything is stored on your phone and works offline.</small>`);
}
// ---- Events ----
const DO = {library:() => { theme = ""; show(() => library()); }, decklist:() => { theme = ""; show(() => library(true)); }, pinyin:() => show(pinyin), back, settings:() => settings(), close:() => sheet.close(), review:() => { const l = due(); show(() => cards(l, true)); }, daily:() => show(daily), step:() => { const i = store.steps; show(() => step(i)); }, hanziquiz:() => show(hanziQuiz), tonegame:() => show(toneGame), voices:() => { native?.openVoiceSettings(); sheet.close(); }, pinwords:() => native.pinWidget("words"), pincards:() => native.pinWidget("cards"), write:() => show(() => write()), spell:() => show(spell)};
addEventListener("click", e => {
  if (e.target === sheet) return sheet.close();
  const peek = e.target.closest(".slide"); if (peek && !peek.matches(".big")) { if (+peek.dataset.i !== store.picture.i) return goTo(+peek.dataset.i); if (!e.target.closest(".tag")) return openPicture(+peek.dataset.i); }
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.do) DO[d.do]();
  else if (d.tab) { tab = d.tab; trail = []; render(TABS[tab]); }
  else if (d.say) say(d.say, d.who);
  else if (d.save) { const i = store.saved.findIndex(w => w.hz === d.save), w = store.saved[i], on = !w || !!w.hide; if (!w) store.saved.unshift({hz:d.save, en:d.en, box:0, due:Date.now()}); else if (w.hide) w.hide = false; else if ("hide" in w) w.hide = true; else store.saved.splice(i, 1); keep(); document.querySelectorAll("[data-save]").forEach(x => x.setAttribute("aria-pressed", isSaved(x.dataset.save))); toast(on ? "Added to your cards" : "Removed"); }
  else if (d.lesson) { const l = [...store.lessons, ...LESSONS].find(l => l.id === d.lesson); show(() => lesson(l)); }
  else if (d.chat) { const c = [...store.chats, ...CHATS].find(c => c.id === d.chat); show(() => chat(c)); }
  else if (d.drop) { store.lessons = store.lessons.filter(l => l.id !== d.drop); store.chats = store.chats.filter(c => c.id !== d.drop); keep(); back(); toast("Deleted"); }
  else if (d.deck) show(() => deck(d.deck));
  else if (d.grammar) { const g = [...SOUNDS, ...GRAMMAR].find(g => g.id === d.grammar); show(() => topic(g)); }
  else if (d.quiz) { const g = [...SOUNDS, ...GRAMMAR].find(g => g.id === d.quiz); show(() => quiz(g)); }
  else if (d.letter) charSheet(CHAR[d.letter]);
  else if (d.write) show(() => write(d.write));
  else if (d.step) show(() => step(+d.step));
  else if (d.sound) soundSheet(d.sound[0], +d.sound.slice(1));
  else if ("themeName" in d) { theme = d.themeName; const f = $("#find"); f.value = ""; $("#found").innerHTML = themed("decks" in f.dataset); b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); b.scrollIntoView({inline:"center", block:"nearest", behavior:calm() ? "instant" : "smooth"}); }
  else if (d.set) { store[d.set] = d.v === "true" ? true : d.v === "false" ? false : d.v; keep(); looks(); b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); }
  else if (d.go) goTo(+d.go);
  else if (d.obj) objSheet(SCENES[+b.closest(".slide").dataset.i].objs[d.obj]);
  else if (d.term) { const m = current.lines[d.line][3][d.term]; openSheet(`<div class="item bare"><div><span class="big" lang="zh-CN">${esc(d.term)}</span>${lat(d.term)}</div>${playBtn(d.term)}${saveBtn(d.term, m)}</div><p>${esc(m)}</p><button class="btn alt wide" data-do="close">Close</button>`); }
});
addEventListener("input", e => {
  if (e.target.id !== "find") return; const q = e.target.value.trim(), deck = "decks" in e.target.dataset;
  $("#found").innerHTML = q ? results(q, deck) : $(".themes") ? themed(deck) : ""; if ($("#rest")) $("#rest").hidden = !!q;
});
addEventListener("focusin", e => { if (e.target.id === "find" && $("#finder")) $("#finder").scrollIntoView({block:"start", behavior:calm() ? "instant" : "smooth"}); });
addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "find") e.target.blur(); });
document.addEventListener("visibilitychange", () => { if (document.hidden) syncWidgets(); if (!document.hidden && tab === "home" && !trail.length && !sheet.open && !$("#find")?.value && store.daily.date !== dateKey()) render(home); });
takeGrades();
if (PAGES[location.hash.slice(1)]) openPage(location.hash.slice(1)); else render(home);
syncWidgets();
