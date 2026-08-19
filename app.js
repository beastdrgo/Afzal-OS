/* ======================================================================
   AFZAL OS — app.js
   Desktop shell, window manager, apps, companion, palette, whiteboard.
   Content comes only from content/owner-profile.js.
   ====================================================================== */
import { ownerProfile as O } from "./content/owner-profile.js";

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isPhone = () => matchMedia("(max-width:860px)").matches;
const esc = (s = "") => String(s).replace(/[&<>"']/g, c =>
  ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

const LS = {
  theme:"afzal-os-theme-v1", wall:"afzal-os-wall-v1", layout:"afzal-os-layout-v1",
  wb:"afzal-os-whiteboard-v1", boot:"afzal-os-boot-v1", comp:"afzal-os-companion-v1",
  sound:"afzal-os-sound-v1"
};
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k){ try { localStorage.removeItem(k); } catch {} }
};

/* ---------------- Icon glyphs (original line set) ---------------- */
const S = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON = {
  projects: S(`<path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`),
  results:  S(`<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>`),
  systems:  S(`<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>`),
  proof:    S(`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/>`),
  journey:  S(`<path d="M4 18V6a2 2 0 0 1 2-2h9l4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M14 4v4h4"/>`),
  socials:  S(`<circle cx="12" cy="12" r="2"/><path d="M12 10V6M12 14v4M10.3 11l-3.4-2M13.7 11l3.4-2M10.3 13l-3.4 2M13.7 13l3.4 2"/>`),
  voice:    S(`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/>`),
  founder:  S(`<path d="M6 3h9l3 3v15H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>`),
  whiteboard:S(`<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>`),
  browser:  S(`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`),
  contact:  S(`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>`),
  casefiles:S(`<path d="M3 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 10h18"/>`),
  fieldnotes:S(`<path d="M5 3h11l3 3v15H5z"/><path d="M9 3v18"/><path d="M12 8h4M12 12h4"/>`),
  home:     S(`<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/>`),
  achievements:S(`<circle cx="12" cy="9" r="5"/><path d="M9 13l-1 8 4-2 4 2-1-8"/>`)
};

/* ---------------- App registry ---------------- */
const APPS = [
  { id:"projects",  name:"Projects",  desc:"Live case files",  icon:"projects",  badge:"MAIN DRIVE", meta:`${O.projects.length} live builds`, dock:true },
  { id:"results",   name:"Results",   desc:"Evidence, not claims", icon:"results", badge:"PROOF VAULT", meta:"Client outcomes", dock:true },
  { id:"systems",   name:"Systems",   desc:"How the work ships", icon:"systems", meta:"Operating loop", dock:false },
  { id:"proof",     name:"Proof",     desc:"Client videos",    icon:"proof",     meta:"Testimonials", dock:false },
  { id:"journey",   name:"Journey",   desc:"2022 → now",       icon:"journey",   meta:"Timeline", dock:true },
  { id:"calendar",  name:"Calendar",  desc:"Book a 30-min call",icon:"calendar",  badge:"BOOKING", meta:"Schedule", dock:true },
  { id:"socials",   name:"Socials",   desc:"GitHub + LinkedIn",icon:"socials",   meta:"Profiles", dock:false },
  { id:"voice",     name:"AI Voice Agent", desc:"Talk to the agent", icon:"voice", meta:"Beta", dock:true },
  { id:"founder",   name:"Founder.txt", desc:"Read the note",  icon:"founder",   meta:"Plain text", dock:true },
  { id:"whiteboard",name:"Whiteboard", desc:"Add + arrange notes", icon:"whiteboard", meta:"Sticky notes", dock:true },
  { id:"browser",   name:"Browser",   desc:"Open AfzalNet",    icon:"browser",   meta:"Web", dock:true },
  { id:"contact",   name:"Contact",   desc:"Open a channel",   icon:"contact",   meta:"Inquiry", dock:true },
  { id:"casefiles", name:"Case Files",desc:"Folders + work",   icon:"casefiles", meta:"Finder", dock:true },
  { id:"fieldnotes",name:"AI Field Notes", desc:"Writing on AI", icon:"fieldnotes", meta:"Articles", dock:false },
];
const appById = id => APPS.find(a => a.id === id);
const HUE = { projects:"#7db4ff", results:"#8fe3a8", systems:"#86e6ea", proof:"#ff9a94",
  journey:"#f5c06a", socials:"#f5a8cf", voice:"#c3b0ff", founder:"#f2e08a", whiteboard:"#8fe6dc",
  browser:"#a9d0ff", contact:"#a9eccf", casefiles:"#ffc98a", fieldnotes:"#ffb3c6", calendar:"#f5d76e" };

/* ======================================================================
   BOOT
   ====================================================================== */
function boot(){
  const el = $("#boot"), term = $("#bootTerm"), bar = $("#bootBar"),
        pct = $("#bootPct"), status = $("#bootStatus");
  const LINES = [
    ["mounting /case-files", "ok", "s-ok"],
    ["loading live-builds", "ok", "s-ok"],
    ["booting ai-voice-agent", "ok", "s-ok"],
    ["scanning for scammers", "2 found, blocked", "s-blocked"],
    ["loading founder-personality", "100%", "s-ok"],
    ["checking coffee levels", "critical", "s-crit"],
    ["AFZAL OS v1.0", "ONLINE", "s-online"],
  ];
  const seen = store.get(LS.boot, false);
  const dur = (reduceMotion || seen) ? 900 : 2600;
  const slot = dur / (LINES.length + 2);
  LINES.forEach((ln, i) => setTimeout(() => {
    const d = document.createElement("div"); d.className = "tl";
    d.innerHTML = `<span>&gt; ${esc(ln[0])}</span><span class="lead"></span><b class="${ln[2]}">${esc(ln[1])}</b>`;
    term.appendChild(d); term.scrollTop = term.scrollHeight;
  }, (i + 1) * slot));
  setTimeout(() => {
    const d = document.createElement("div"); d.className = "tl";
    d.innerHTML = `<span class="prompt boot-cursor">root@afzalos:~$&nbsp;</span>`;
    term.appendChild(d); term.scrollTop = term.scrollHeight;
  }, (LINES.length + 1) * slot);

  const start = performance.now();
  let raf;
  const tick = now => {
    const p = Math.min(1, (now - start) / dur), v = Math.round(p * 100);
    bar.style.width = (p * 100) + "%"; pct.textContent = v + "%";
    status.textContent = v < 55 ? "BOOTING SYSTEMS…" : v < 100 ? "IGNORING COFFEE WARNING…" : "WE ARE LIVE.";
    if (p < 1) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  const finish = () => {
    cancelAnimationFrame(raf); bar.style.width = "100%"; pct.textContent = "100%"; status.textContent = "WE ARE LIVE.";
    el.classList.add("hide"); store.set(LS.boot, true);
    setTimeout(() => { el.remove(); document.body.dataset.ready = "1"; }, 500);
    companionGreet(); applyDeepLink();
  };
  const hold = new URLSearchParams(location.search).has("boothold");
  const to = hold ? null : setTimeout(finish, dur + 250);
  $("#bootSkip").onclick = () => { if (to) clearTimeout(to); finish(); };
}

/* ======================================================================
   CLOCK + THEME + WALLPAPER
   ====================================================================== */
function clock(){
  const c = $("#navClock"), tz = $("#navTz");
  tz.textContent = O.identity.timezoneLabel.split("·").pop().trim();
  const tick = () => {
    const now = new Date().toLocaleString("en-US",{ timeZone:O.identity.timezone, hour:"2-digit", minute:"2-digit", hour12:false });
    const d = new Date().toLocaleString("en-US",{ timeZone:O.identity.timezone, day:"2-digit", month:"short" }).toUpperCase();
    c.textContent = `${d} · ${now}`;
  };
  tick(); setInterval(tick, 1000 * 20);
  $("#navStatus").textContent = O.identity.status;
}

function setTheme(t){
  document.documentElement.setAttribute("data-theme", t);
  store.set(LS.theme, t);
  $$("[data-theme-btn]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.themeBtn === t)));
}
let wallLayers, wallCur = 0, wallIdx = 0, wallTimer = null;
function setWall(id){
  wallLayers = wallLayers || [$("#wallpaper [data-a]"), $("#wallpaper [data-b]")];
  let i = O.wallpapers.findIndex(w => w.id === id); if (i < 0) i = 0;
  wallIdx = i;
  wallLayers[wallCur].style.backgroundImage = `url("${O.wallpapers[i].src}")`;
  wallLayers[wallCur].classList.add("active");
  store.set(LS.wall, O.wallpapers[i].id);
}
function crossfadeWall(i){
  const next = 1 - wallCur;
  wallLayers[next].style.backgroundImage = `url("${O.wallpapers[i].src}")`;
  // preload before revealing to avoid a flash
  const img = new Image();
  img.onload = img.onerror = () => {
    wallLayers[next].classList.add("active");
    wallLayers[wallCur].classList.remove("active");
    wallCur = next;
  };
  img.src = O.wallpapers[i].src;
}
function startWallRotation(){
  if (O.wallpapers.length < 2) return;
  clearInterval(wallTimer);
  wallTimer = setInterval(() => {
    if (document.hidden) return;               // pause when tab not visible
    wallIdx = (wallIdx + 1) % O.wallpapers.length;
    if (reduceMotion){ setWall(O.wallpapers[wallIdx].id); }
    else { crossfadeWall(wallIdx); store.set(LS.wall, O.wallpapers[wallIdx].id); }
  }, 10000);
}
function buildAtmosphere(){
  const a = $("#atmosphere"); const frag = document.createDocumentFragment();
  for (let i=0;i<70;i++){ const s=document.createElement("span"); s.className="star";
    s.style.left=Math.random()*100+"%"; s.style.top=Math.random()*70+"%";
    s.style.animationDelay=(Math.random()*4)+"s"; s.style.opacity=Math.random()*.6+.1;
    frag.appendChild(s); }
  a.appendChild(frag);
}

/* ======================================================================
   DAILY TRANSMISSION
   ====================================================================== */
function transmission(){
  const day = new Date().getDate();
  $("#txMsg").textContent = O.dailyMotivation[day % O.dailyMotivation.length];
  $("#txDate").textContent = new Date().toLocaleDateString("en-US",{ timeZone:O.identity.timezone, day:"numeric", month:"long" }).toUpperCase();
  $("[data-close-widget]").onclick = () => $("#transmission").style.display = "none";
}

/* ======================================================================
   DESKTOP ICONS  (+ free drag on desktop, persistence)
   ====================================================================== */
function renderIcons(){
  const wrap = $("#icons"); wrap.innerHTML = "";
  APPS.forEach(a => {
    const el = document.createElement("button");
    el.className = "app-ico"; el.dataset.id = a.id; el.setAttribute("aria-label", `Open ${a.name}`);
    el.innerHTML =
      `<span class="ico-wrap"><img class="sprite" src="assets/icons/${a.icon}.png" alt="" width="56" height="56" draggable="false">${a.badge?`<span class="badge">${esc(a.badge)}</span>`:""}</span>
       <span class="name">${esc(a.name)}</span>
       <span class="desc">${esc(a.desc)}</span>`;
    wrap.appendChild(el);
    makeIconDraggable(el, a.id);
  });
  // restore free layout on desktop
  const saved = store.get(LS.layout, null);
  if (saved && !isPhone()) enterFreeMode(saved);
}
let freeMode = false;
function enterFreeMode(positions){
  const wrap = $("#icons");
  const icons = $$(".app-ico", wrap);
  const h = wrap.offsetHeight;
  icons.forEach(ic => {
    const id = ic.dataset.id;
    const x = positions?.[id]?.x ?? ic.offsetLeft;
    const y = positions?.[id]?.y ?? ic.offsetTop;
    ic.style.position = "absolute"; ic.style.left = x+"px"; ic.style.top = y+"px"; ic.style.width = "104px";
  });
  wrap.style.position = "relative";
  wrap.style.minHeight = h + "px";
  wrap.style.display = "block";
  freeMode = true;
}
function saveLayout(){
  const pos = {};
  $$(".app-ico").forEach(ic => pos[ic.dataset.id] = { x:parseInt(ic.style.left)||0, y:parseInt(ic.style.top)||0 });
  store.set(LS.layout, pos);
}
function makeIconDraggable(el, id){
  let sx, sy, ox, oy, moved, active=false;
  el.addEventListener("pointerdown", e => {
    if (isPhone() || e.button) return;
    active=true; moved=false; sx=e.clientX; sy=e.clientY;
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", e => {
    if (!active) return;
    const dx=e.clientX-sx, dy=e.clientY-sy;
    if (!moved && Math.hypot(dx,dy) < 5) return;
    if (!moved){ if(!freeMode) enterFreeMode(store.get(LS.layout,null)); ox=el.offsetLeft; oy=el.offsetTop; el.classList.add("dragging"); moved=true; }
    const wrap=$("#icons"); const maxX=wrap.clientWidth-el.offsetWidth, maxY=wrap.clientHeight-el.offsetHeight;
    el.style.left = Math.max(0,Math.min(maxX, ox+dx))+"px";
    el.style.top  = Math.max(0,Math.min(maxY, oy+dy))+"px";
  });
  const end = e => { if(!active) return; active=false; el.classList.remove("dragging");
    if (moved){ saveLayout(); } else { openApp(id); } };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", end);
  el.addEventListener("click", e => { if (isPhone()) openApp(id); }); // phone: plain tap
}
function resetLayout(){
  store.del(LS.layout); freeMode=false;
  $("#icons").removeAttribute("style");
  renderIcons();
}

/* ======================================================================
   DOCK
   ====================================================================== */
function renderDock(){
  const dock = $("#dock");
  const home = { id:"__home", name:"Desktop", icon:"home" };
  [home, ...APPS.filter(a => a.dock)].forEach(a => {
    const b = document.createElement("button");
    b.className = "dock-ico"; b.dataset.dock = a.id;
    b.innerHTML = `<img class="sprite" src="assets/icons/${a.icon}.png" alt="" width="30" height="30" draggable="false"><span class="dock-tip">${esc(a.name)}</span>`;
    b.onclick = () => a.id === "__home" ? closeAll() : toggleApp(a.id);
    dock.appendChild(b);
  });
}
function syncDock(){
  $$(".dock-ico").forEach(b => b.dataset.open = String(!!$(`.win[data-app="${b.dataset.dock}"]`)));
}

/* ======================================================================
   WINDOW MANAGER
   ====================================================================== */
let zTop = 1000, openCount = 0;
function openApp(id){
  if (id === "__search"){ openPalette(); return; }
  const existing = $(`.win[data-app="${id}"]`);
  if (existing){ focusWin(existing); return; }
  const a = appById(id); if (!a) return;
  companionReact("excited");
  const win = document.createElement("div");
  win.className = "win"; win.dataset.app = id; win.style.zIndex = ++zTop;
  win.style.setProperty("--wbar", HUE[id] || "var(--accent)");
  const n = openCount++;
  const w = Math.min(880, innerWidth - 80), h = Math.min(620, innerHeight - 140);
  const left = isPhone()?0 : Math.max(20, (innerWidth-w)/2 + (n%4)*26 - 40);
  const top  = isPhone()?0 : Math.max(70, (innerHeight-h)/2 + (n%4)*22 - 30);
  if (isPhone()){ Object.assign(win.style,{left:"0",top:"var(--nav-h)",right:"0",bottom:"0",width:"auto",height:"auto"}); win.classList.add("max"); }
  else Object.assign(win.style,{ left:left+"px", top:top+"px", width:w+"px", height:h+"px" });
  win.innerHTML =
    `<div class="win-bar">
       <div class="win-lights">
         <span class="r" data-w="close" role="button" aria-label="Close">✕</span>
         <span class="y" data-w="min" role="button" aria-label="Minimize">–</span>
         <span class="g" data-w="max" role="button" aria-label="Maximize">▢</span>
       </div>
       <div class="win-title">${esc(a.name)}</div>
       <div class="win-meta">${esc(a.meta||"")}</div>
     </div>
     <div class="win-body">${renderApp(id)}</div>`;
  $("#windows").appendChild(win);
  requestAnimationFrame(() => win.classList.add("show"));
  win.addEventListener("pointerdown", () => focusWin(win));
  $(".win-bar", win).addEventListener("pointerdown", e => { if (!e.target.closest(".win-lights")) dragWin(win, e); });
  $('[data-w="close"]', win).onclick = () => closeWin(win);
  $('[data-w="max"]', win).onclick = () => toggleMax(win);
  $('[data-w="min"]', win).onclick = () => closeWin(win);
  focusWin(win);
  hydrateApp(id, win);
  syncDock();
}
function toggleApp(id){ const w=$(`.win[data-app="${id}"]`); w?closeWin(w):openApp(id); }
function focusWin(win){ win.style.zIndex = ++zTop; }
function closeWin(win){ win.classList.remove("show"); setTimeout(()=>{ win.remove(); syncDock(); }, 160); }
function closeAll(){ $$(".win").forEach(closeWin); }
function toggleMax(win){
  if (win.classList.toggle("max")){
    win._prev = { l:win.style.left, t:win.style.top, w:win.style.width, h:win.style.height };
    Object.assign(win.style,{ left:"0", top:"var(--nav-h)", width:"100%", height:"calc(100% - var(--nav-h))" });
  } else if (win._prev){ Object.assign(win.style,{ left:win._prev.l, top:win._prev.t, width:win._prev.w, height:win._prev.h }); }
}
function dragWin(win, e){
  if (win.classList.contains("max") || isPhone()) return;
  focusWin(win);
  const bar = $(".win-bar", win); bar.classList.add("grabbing");
  const sx=e.clientX, sy=e.clientY, ol=win.offsetLeft, ot=win.offsetTop;
  bar.setPointerCapture(e.pointerId);
  const move = ev => {
    const x = Math.max(0, Math.min(innerWidth-60, ol+ev.clientX-sx));
    const y = Math.max(56, Math.min(innerHeight-40, ot+ev.clientY-sy));
    win.style.left=x+"px"; win.style.top=y+"px";
  };
  const up = () => { bar.classList.remove("grabbing"); bar.removeEventListener("pointermove",move); bar.removeEventListener("pointerup",up); };
  bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up);
}

/* ======================================================================
   APP CONTENT
   ====================================================================== */
function renderApp(id){
  switch(id){
    case "projects": return viewProjects();
    case "results": return viewResults();
    case "systems": return viewSystems();
    case "proof": return viewProof();
    case "journey": return viewJourney();
    case "calendar": return viewCalendar();
    case "socials": return viewSocials();
    case "voice": return viewVoice();
    case "founder": return viewFounder();
    case "whiteboard": return viewWhiteboard();
    case "browser": return viewBrowser();
    case "contact": return viewContact();
    case "casefiles": return viewCaseFiles();
    case "fieldnotes": return viewFieldNotes();
    default: return `<div class="app"><p>Coming soon.</p></div>`;
  }
}
function hydrateApp(id, win){
  if (id === "whiteboard") wireWhiteboard(win);
  if (id === "browser") wireBrowser(win);
  if (id === "contact") wireContact(win);
  if (id === "casefiles") wireFinder(win);
  if (id === "calendar") wireCalendar(win);
}

/* ---- Projects ---- */
function viewProjects(){
  const cards = O.projects.map(p => `
    <div class="proj" style="--pa:${esc(p.accent)}">
      <div class="cat">${esc(p.category)} · ${esc(p.role)}</div>
      <h3><a href="${esc(p.url)}" target="_blank" rel="noreferrer noopener">${esc(p.name)}</a></h3>
      <div class="role">${esc(p.intervention)}</div>
      <div class="links">
        <a href="${esc(p.url)}" target="_blank" rel="noreferrer noopener">↗ Live site</a>
        ${p.repository?`<a href="${esc(p.repository)}" target="_blank" rel="noreferrer noopener">◇ Repository</a>`:""}
      </div>
    </div>`).join("");
  return `<div class="app">
    <span class="eyebrow">Main Drive · Selected work</span>
    <h1 class="app-hero">Things that <em>actually shipped.</em></h1>
    <p class="app-lead">Real, deployed websites and digital experiences built for real businesses. Every link below is live — open any of them.</p>
    <div class="grid2">${cards}</div>
    <p class="note">Case-study problems, timelines and outcomes are being written with each client's approval. No metrics are shown until they can be labelled honestly.</p>
  </div>`;
}

/* ---- Results ---- */
function viewResults(){
  const hasCases = O.clientCases.length > 0;
  return `<div class="app">
    <span class="eyebrow">Proof Vault · Client outcomes</span>
    <h1 class="app-hero">the <em>companies.</em></h1>
    <p class="app-lead">These are client engagements. When outcomes are shared, every number will be labelled by what it represents — verified, client-reported, or estimated — so nothing gets mixed together.</p>
    ${hasCases ? "" : `<div class="empty"><b>Outcome data is being collected.</b>
      Rather than publish unverified numbers, this vault stays empty until real, approved results exist.
      In the meantime, the <button class="pill" data-open="projects" style="cursor:pointer">Projects</button> drive shows the live builds themselves.</div>`}
  </div>`;
}

/* ---- Systems ---- */
function viewSystems(){
  const steps = O.systems.loop.map(s => `
    <div class="card"><div class="no">${esc(s.no)} — ${esc(s.title)}</div><p>${esc(s.body)}</p></div>`).join("");
  return `<div class="app">
    <span class="eyebrow">Operating loop</span>
    <h1 class="app-hero">How the work <em>ships.</em></h1>
    <p class="app-lead">A simple, repeatable loop. The emphasis is learning through implementation and actually shipping — not polishing a weak core.</p>
    <div class="grid2">${steps}</div>
  </div>`;
}

/* ---- Proof ---- */
function viewProof(){
  const has = O.videos.length > 0;
  return `<div class="app">
    <span class="eyebrow">Client voices</span>
    <h1 class="app-hero">Don't take my word. <em>Press play.</em></h1>
    <p class="app-lead">Approved client testimonial videos will live here.</p>
    ${has ? "" : `<div class="empty"><b>No testimonial videos yet.</b>
      Client videos will be embedded here only once they're recorded and approved — never fabricated.</div>`}
  </div>`;
}

/* ---- Journey ---- */
function viewJourney(){
  const items = O.journey.map(j => `
    <div class="tl-item">
      <div class="tl-year">${esc(j.year)}</div>
      <h4>${esc(j.title)}</h4>
      <p>${esc(j.body)}</p>
      <span class="pill tag">${esc(j.tag)}</span>
    </div>`).join("");
  return `<div class="app">
    <span class="eyebrow">2022 → now</span>
    <h1 class="app-hero">Still <em>becoming.</em></h1>
    <p class="app-lead">An honest timeline: where it started, the lessons, and the shift toward AI engineering. No invented awards.</p>
    <div class="tl">${items}</div>
  </div>`;
}

/* ---- Calendar + booking ---- */
function viewCalendar(){
  const book = O.conversion.bookingUrl;
  return `<div class="app cal">
    <section class="cal-left">
      <span class="eyebrow">AFZAL OS · Calendar</span>
      <div class="cal-head"><h2 id="calMonth">—</h2></div>
      <div class="cal-dow">${["SUN","MON","TUE","WED","THU","FRI","SAT"].map(d=>`<span>${d}</span>`).join("")}</div>
      <div class="cal-grid" id="calGrid"></div>
      <div class="cal-legend"><span class="lg today"></span> Today · live availability shows inside the booking panel</div>
      <p class="note">Only today is marked. No “booked” dates are shown — real bookings run through the Calendly panel, so nothing here implies activity that didn't happen.</p>
    </section>
    <aside class="cal-book">
      <span class="eyebrow">Book time</span>
      <h3>30 minutes with ${esc(O.identity.fullName.split(" ")[0])}</h3>
      <p>Pick a slot in the live booking page below, or open it full-screen in a new tab.</p>
      <div class="cal-embed" id="calEmbed"><div class="cal-loading">Loading live availability…</div></div>
      <a class="btn primary" href="${esc(book)}" target="_blank" rel="noreferrer noopener">Open Calendly in a new tab ↗</a>
    </aside>
  </div>`;
}
function wireCalendar(win){
  const tz = O.identity.timezone;
  const now = new Date(new Date().toLocaleString("en-US",{ timeZone:tz }));
  const y = now.getFullYear(), m = now.getMonth(), today = now.getDate();
  $("#calMonth", win).textContent = now.toLocaleDateString("en-US",{ month:"long", year:"numeric" });
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m+1, 0).getDate();
  const grid = $("#calGrid", win); let cells = "";
  for (let i=0;i<first;i++) cells += `<span class="cell empty"></span>`;
  for (let d=1; d<=days; d++){
    const wknd = new Date(y,m,d).getDay()%6===0;
    cells += `<span class="cell${d===today?" today":""}${wknd?" wknd":""}">${d}</span>`;
  }
  grid.innerHTML = cells;
  // lazily mount the Calendly iframe
  const embed = $("#calEmbed", win);
  setTimeout(() => {
    const u = new URL(O.conversion.bookingUrl);
    u.searchParams.set("embed_domain", location.hostname || "afzalxq.me");
    u.searchParams.set("embed_type", "Inline");
    u.searchParams.set("hide_gdpr_banner", "1");
    const f = document.createElement("iframe");
    f.src = u.toString(); f.title = "Book a call on Calendly"; f.loading = "lazy";
    f.setAttribute("frameborder","0");
    f.onload = () => { const l = $(".cal-loading", embed); if (l) l.remove(); };
    embed.appendChild(f);
  }, 250);
}

/* ---- Socials ---- */
function viewSocials(){
  const rows = O.socials.map(s => `
    <div class="proj" style="--pa:var(--accent)">
      <div class="cat">${esc(s.network)} · ${esc(s.status)}</div>
      <h3><a href="${esc(s.url)}" target="_blank" rel="noreferrer noopener">@${esc(s.handle)}</a></h3>
      <div class="role">${esc(s.purpose)}</div>
      <div class="links"><a href="${esc(s.url)}" target="_blank" rel="noreferrer noopener">↗ Open profile</a></div>
    </div>`).join("");
  return `<div class="app">
    <span class="eyebrow">The distribution layer</span>
    <h1 class="app-hero">Build in public. <em>Learn in public.</em></h1>
    <p class="app-lead">The public profiles that are live today. More channels appear here as they're added — nothing placeholder is shown.</p>
    <div class="grid2">${rows}</div>
  </div>`;
}

/* ---- Voice agent (honest beta/offline state) ---- */
function viewVoice(){
  return `<div class="app"><div class="voice-wrap">
    <span class="eyebrow">AI Voice Agent</span>
    <div class="voice-orb"></div>
    <div class="status-chip">● In development</div>
    <h1 class="app-hero" style="margin-top:18px">Talk to the <em>agent.</em></h1>
    <p class="app-lead" style="margin:0 auto">A voice agent is one of the things being built here. When it's live, you'll be able to speak to it directly in this window. Until then, the fastest way to reach a human is the channel below.</p>
    <div style="margin-top:20px"><button class="btn primary" data-open="contact">Open a channel →</button></div>
    <p class="note" style="display:inline-block;text-align:left;margin-top:20px">No secret keys or credentials are ever placed in this page. The agent will run through a secure server-side connection.</p>
  </div></div>`;
}

/* ---- Founder.txt ---- */
function viewFounder(){
  const blocks = O.founderTxt.map(b => `
    <div class="fblock"><div class="fh">${esc(b.h)}</div>
      ${b.lines.map(l => `<p>${esc(l)}</p>`).join("")}</div>`).join("");
  return `<div class="notepad">
    <div class="fhead"><span>FOUNDER.TXT</span><span>${esc(O.identity.domain)}</span></div>
    <h2>Building systems that turn ideas into working products.</h2>
    ${blocks}
    <div class="quote">Learn → Experiment → Build → Test → Ship → Improve.</div>
  </div>`;
}

/* ---- Whiteboard ---- */
function viewWhiteboard(){
  return `<div class="app">
    <span class="eyebrow">Notes · stored on your device</span>
    <h1 class="app-hero">Leave a <em>sticky note.</em></h1>
    <div class="wb-top">
      <div class="wb-input">
        <textarea id="wbText" maxlength="220" placeholder="What should Afzal build, fix, or remember?"></textarea>
        <div class="wb-colors" role="group" aria-label="Note colour">
          <button data-c="#ffe66d" style="background:#ffe66d" aria-pressed="true"></button>
          <button data-c="#a0e7a0" style="background:#a0e7a0"></button>
          <button data-c="#8ec5ff" style="background:#8ec5ff"></button>
          <button data-c="#ffb3c1" style="background:#ffb3c1"></button>
        </div>
        <div style="display:flex;gap:10px">
          <button class="btn primary" id="wbAdd">+ Add sticky</button>
          <button class="btn ghost" id="wbReset">Reset desktop icons</button>
        </div>
      </div>
    </div>
    <div class="wb-board" id="wbBoard"></div>
    <p class="note">These notes are saved only in this browser (local storage). They are not sent anywhere. To actually reach Afzal, use the Contact app.</p>
  </div>`;
}
function wireWhiteboard(win){
  const board = $("#wbBoard", win), text = $("#wbText", win);
  let color = "#ffe66d";
  $$(".wb-colors button", win).forEach(b => b.onclick = () => {
    color = b.dataset.c; $$(".wb-colors button", win).forEach(x => x.setAttribute("aria-pressed", String(x===b)));
  });
  const notes = store.get(LS.wb, []);
  const save = () => store.set(LS.wb, notes);
  const draw = () => {
    board.innerHTML = "";
    notes.forEach((n, i) => board.appendChild(makeSticky(n, i)));
  };
  function makeSticky(n, i){
    const el = document.createElement("div");
    el.className = "sticky"; el.style.background = n.color; el.style.left = n.x+"px"; el.style.top = n.y+"px";
    const ta = document.createElement("textarea"); ta.value = n.text; ta.maxLength = 220; // textContent-safe: value only
    ta.oninput = () => { n.text = ta.value; save(); };
    const x = document.createElement("span"); x.className = "sx"; x.textContent = "✕"; x.title = "Delete";
    x.onclick = () => { notes.splice(i,1); save(); draw(); };
    const grip = document.createElement("span"); grip.className = "sdrag"; grip.textContent = "⋮⋮ drag";
    el.append(grip, x, ta);
    stickyDrag(el, grip, n, save, board);
    return el;
  }
  $("#wbAdd", win).onclick = () => {
    const t = text.value.trim(); if (!t) return;
    notes.push({ text:t, color, x: 20+Math.random()*60, y: 20+Math.random()*40 });
    text.value = ""; save(); draw(); companionReact("happy");
  };
  $("#wbReset", win).onclick = () => resetLayout();
  draw();
}
function stickyDrag(el, grip, n, save, board){
  let sx, sy, ox, oy, active=false;
  grip.addEventListener("pointerdown", e => { active=true; sx=e.clientX; sy=e.clientY; ox=n.x; oy=n.y;
    el.classList.add("grabbing"); grip.setPointerCapture(e.pointerId); });
  grip.addEventListener("pointermove", e => { if(!active) return;
    const maxX=board.clientWidth-el.offsetWidth, maxY=board.clientHeight-el.offsetHeight;
    n.x=Math.max(0,Math.min(maxX, ox+e.clientX-sx)); n.y=Math.max(0,Math.min(maxY, oy+e.clientY-sy));
    el.style.left=n.x+"px"; el.style.top=n.y+"px"; });
  const end = () => { if(!active) return; active=false; el.classList.remove("grabbing"); save(); };
  grip.addEventListener("pointerup", end); grip.addEventListener("pointercancel", end);
}

/* ---- Browser ---- */
function viewBrowser(){
  const marks = [
    { l:"afzalxq.me", u:O.identity.domainUrl },
    ...O.projects.slice(0,4).map(p => ({ l:p.name.split(" ")[0], u:p.url })),
    { l:"GitHub", u:"https://github.com/beastdrgo" },
  ];
  return `<div class="app" style="padding:0;height:100%;display:flex;flex-direction:column">
    <div class="br-bar">
      <button class="nav-btn" data-br="home" aria-label="Home">⌂</button>
      <div class="br-url"><span>🔒</span><input id="brUrl" value="${esc(O.identity.domainUrl)}" spellcheck="false"/></div>
      <button class="br-go" data-br="open">OPEN ↗</button>
    </div>
    <div class="br-marks">${marks.map(m => `<button data-url="${esc(m.u)}">${esc(m.l)}</button>`).join("")}</div>
    <div class="br-stage">
      <div>
        <div style="font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:var(--accent-2)">AFZALNET · READY</div>
        <h2>Where do you <em>want to go?</em></h2>
        <p class="disc">This is a working browser surface. Many sites block being embedded in a frame, so <b>OPEN ↗</b> always launches the address in a real new tab. Try a bookmark above.</p>
      </div>
    </div>
  </div>`;
}
function wireBrowser(win){
  const url = $("#brUrl", win);
  const open = () => { let v=url.value.trim(); if(!v) return; if(!/^https?:\/\//.test(v)) v="https://"+v;
    window.open(v, "_blank", "noreferrer,noopener"); };
  $('[data-br="open"]', win).onclick = open;
  $('[data-br="home"]', win).onclick = () => url.value = O.identity.domainUrl;
  url.addEventListener("keydown", e => { if(e.key==="Enter") open(); });
  $$(".br-marks button", win).forEach(b => b.onclick = () => { url.value = b.dataset.url; open(); });
}

/* ---- Contact ---- */
function viewContact(){
  const svc = O.services.map(s => `<li>${esc(s.name)}</li>`).join("");
  return `<div class="app">
    <span class="eyebrow">Open a channel</span>
    <h1 class="app-hero">Bring me a real <em>problem.</em></h1>
    <p class="app-lead">If it's expensive, repetitive, slow, or hard to scale by hand, there's probably a system worth building. Best input: the constraint, the current cost, the outcome you want, and a deadline.</p>
    <div class="contact-grid">
      <form id="cForm" novalidate>
        <div class="field"><label>Your name</label><input name="name" required autocomplete="name"/></div>
        <div class="field"><label>Email</label><input name="email" type="email" required autocomplete="email"/></div>
        <div class="field"><label>What do you want to build?</label><textarea name="brief" required></textarea></div>
        <div class="field"><label>Timeline (optional)</label><input name="timeline"/></div>
        <button class="btn primary" type="submit">${esc(O.conversion.primaryLabel)} →</button>
        <div class="copytoast" id="cToast" role="status"></div>
      </form>
      <div>
        <div class="contact-actions">
          <a class="btn primary" href="mailto:${esc(O.conversion.email)}">✉ Email me<span>↗</span></a>
          <a class="btn ghost" href="tel:${esc(O.conversion.phone)}">☎ ${esc(O.conversion.phone)}<span>↗</span></a>
          <button class="btn ghost" id="cCopy">Copy email address<span>⧉</span></button>
          <a class="btn ghost" href="https://github.com/beastdrgo" target="_blank" rel="noreferrer noopener">GitHub<span>↗</span></a>
          <a class="btn ghost" href="https://www.linkedin.com/in/mohammed-afzal-amosx" target="_blank" rel="noreferrer noopener">LinkedIn<span>↗</span></a>
        </div>
        <div style="margin-top:20px">
          <div class="eyebrow">Select builds open</div>
          <ul class="svc-list">${svc}</ul>
        </div>
      </div>
    </div>
  </div>`;
}
function wireContact(win){
  const toast = $("#cToast", win);
  $("#cForm", win).addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    if (!f.name.value.trim() || !f.email.value.trim() || !f.brief.value.trim()){ toast.style.color="var(--warn)"; toast.textContent="Please fill name, email and what you want to build."; return; }
    const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\nTimeline: ${f.timeline.value}\n\n${f.brief.value}`;
    const href = `mailto:${O.conversion.email}?subject=${encodeURIComponent("Project inquiry via AFZAL OS")}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    toast.style.color="var(--good)"; toast.textContent="Opening your email app with the details pre-filled…";
    companionReact("excited");
  });
  $("#cCopy", win).onclick = async () => {
    try { await navigator.clipboard.writeText(O.conversion.email); toast.style.color="var(--good)"; toast.textContent="Email copied ✓"; }
    catch { toast.style.color="var(--warn)"; toast.textContent=O.conversion.email; }
  };
}

/* ---- Case Files (finder) ---- */
const FS = {
  "Live Builds": O.projects.map(p => ({ name:p.name, kind:"Project", url:p.url })),
  "Services":    O.services.map(s => ({ name:s.name, kind:"Service" })),
  "Writing":     [{ name:"AI Field Notes", kind:"Coming soon" }],
  "Profiles":    O.socials.map(s => ({ name:s.network, kind:"Link", url:s.url })),
};
function viewCaseFiles(){
  const groups = Object.keys(FS);
  const side = groups.map((g,i) => `<button class="finder-side ${i===0?"active":""}" data-grp="${esc(g)}">▣ ${esc(g)}</button>`).join("");
  return `<div class="finder">
    <div class="side">
      <div class="grp">Favourites</div>
      <button class="finder-side active" data-grp="__all">⌂ All files</button>
      <div class="grp">Locations</div>
      ${side}
    </div>
    <div class="main" id="finderMain"></div>
  </div>`;
}
function wireFinder(win){
  const main = $("#finderMain", win);
  const render = (grp) => {
    let items = [];
    if (grp === "__all") Object.entries(FS).forEach(([g, arr]) => arr.forEach(x => items.push({...x, grp:g})));
    else items = FS[grp].map(x => ({...x, grp}));
    main.innerHTML = `<div class="head"><span>Name</span><span>Kind</span></div>` +
      items.map(x => `<div class="row"${x.url?` data-url="${esc(x.url)}" style="cursor:pointer"`:""}>
        <span class="nm">▣ ${esc(x.name)}</span><span class="k">${esc(x.kind)}</span></div>`).join("");
    $$(".row[data-url]", main).forEach(r => r.onclick = () => window.open(r.dataset.url, "_blank", "noreferrer,noopener"));
  };
  $$(".finder-side", win).forEach(b => b.onclick = () => {
    $$(".finder-side", win).forEach(x => x.classList.remove("active")); b.classList.add("active");
    render(b.dataset.grp);
  });
  render("__all");
}

/* ---- AI Field Notes ---- */
function viewFieldNotes(){
  const has = O.articles.length > 0;
  return `<div class="app">
    <span class="eyebrow">AI Field Notes</span>
    <h1 class="app-hero">Notes from <em>building.</em></h1>
    <p class="app-lead">First-party writing on AI engineering, LLMs, RAG, agents and shipping real products — indexed as normal pages for search once published.</p>
    ${has ? "" : `<div class="empty"><b>The first notes are in progress.</b>
      Articles will publish here as real, crawlable pages — useful writing, not keyword-stuffed filler.</div>`}
  </div>`;
}

/* ======================================================================
   COMMAND PALETTE
   ====================================================================== */
function buildSearchIndex(){
  const idx = [];
  APPS.forEach(a => idx.push({ n:a.name, d:a.desc, t:"App", act:()=>openApp(a.id) }));
  O.projects.forEach(p => idx.push({ n:p.name, d:p.category, t:"Project", act:()=>window.open(p.url,"_blank","noreferrer,noopener") }));
  O.services.forEach(s => idx.push({ n:s.name, d:"Service", t:"Service", act:()=>openApp("contact") }));
  idx.push({ n:"Email Mohammed Afzal", d:O.conversion.email, t:"Action", act:()=>location.href=`mailto:${O.conversion.email}` });
  ["day","night","dark"].forEach(t => idx.push({ n:`Theme: ${t}`, d:"Switch appearance", t:"Theme", act:()=>setTheme(t) }));
  return idx;
}
let SEARCH = [];
function openPalette(){
  const p = $("#palette"), inp = $("#palInput");
  p.classList.add("show"); inp.value=""; inp.focus(); renderPal("");
}
function closePalette(){ $("#palette").classList.remove("show"); }
let palSel = 0, palList = [];
function renderPal(q){
  const res = $("#palResults");
  const ql = q.toLowerCase();
  palList = SEARCH.filter(x => !ql || (x.n+x.d).toLowerCase().includes(ql)).slice(0, 40);
  palSel = 0;
  res.innerHTML = palList.map((x,i) => `<div class="pal-item" data-i="${i}" aria-selected="${i===0}">
    <div><div class="pn">${esc(x.n)}</div><div class="pd">${esc(x.d)}</div></div><span class="pt">${esc(x.t)}</span></div>`).join("")
    || `<div class="pal-item"><div class="pd">No results.</div></div>`;
  $$(".pal-item[data-i]", res).forEach(el => {
    el.onclick = () => { palList[+el.dataset.i].act(); closePalette(); };
  });
}
function palMove(d){
  const items = $$(".pal-item[data-i]"); if(!items.length) return;
  palSel = (palSel + d + items.length) % items.length;
  items.forEach((el,i)=>el.setAttribute("aria-selected", String(i===palSel)));
  items[palSel].scrollIntoView({ block:"nearest" });
}

/* ======================================================================
   COMPANION
   ====================================================================== */
let compIdleTimer, soundOn = false, compSuppressClick = false;
function companionInit(){
  const c = $("#companion");
  soundOn = store.get(LS.sound, false);
  // sound toggle
  const snd = document.createElement("button");
  snd.className = "companion-sound"; snd.textContent = soundOn ? "SOUND ON" : "SOUND OFF";
  snd.onclick = (e) => { e.stopPropagation(); soundOn = !soundOn; store.set(LS.sound, soundOn); snd.textContent = soundOn?"SOUND ON":"SOUND OFF"; if(soundOn) chirp(); };
  c.appendChild(snd);
  // restore position (desktop)
  const pos = store.get(LS.comp, null);
  if (pos && !isPhone()){ c.style.left = pos.x+"px"; c.style.top = pos.y+"px"; c.style.bottom="auto"; }
  compDrag(c);
  c.addEventListener("click", () => { if (!compSuppressClick) askFeedback(true); });
  resetIdle();
  addEventListener("resize", () => { if (isPhone()){ c.style.left="12px"; c.style.top="auto"; c.style.bottom="96px"; } });
}
function compDrag(c){
  let sx, sy, ox, oy, active=false, moved=false;
  c.addEventListener("pointerdown", e => {
    if (isPhone() || e.target.classList.contains("companion-sound")) return;
    active=true; moved=false; sx=e.clientX; sy=e.clientY; ox=c.offsetLeft; oy=c.offsetTop;
    c.setPointerCapture(e.pointerId);
  });
  c.addEventListener("pointermove", e => {
    if(!active) return; const dx=e.clientX-sx, dy=e.clientY-sy;
    if(!moved && Math.hypot(dx,dy)<4) return; moved=true; c.classList.add("dragging");
    const maxX=innerWidth-c.offsetWidth-4, maxY=innerHeight-c.offsetHeight-4;
    c.style.left=Math.max(4,Math.min(maxX, ox+dx))+"px";
    c.style.top =Math.max(60,Math.min(maxY, oy+dy))+"px"; c.style.bottom="auto";
  });
  const end = () => { if(!active) return; active=false; c.classList.remove("dragging");
    if(moved){ store.set(LS.comp, { x:c.offsetLeft, y:c.offsetTop });
      compSuppressClick=true; setTimeout(()=>compSuppressClick=false, 60); } };
  c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
}
function setCompState(s){ const c=$("#companion"); c.className=s; }
function companionReact(state){
  setCompState(state); if (soundOn) chirp();
  resetIdle();
  clearTimeout(compBack);
  compBack = setTimeout(()=>setCompState("idle"), 1600);
}
let compBack;
function resetIdle(){
  clearTimeout(compIdleTimer);
  compIdleTimer = setTimeout(()=>setCompState("sleeping"), 45000);
}
["pointermove","keydown","click"].forEach(ev => addEventListener(ev, () => {
  if ($("#companion")?.classList.contains("sleeping")){ setCompState("idle"); }
  resetIdle();
}, { passive:true }));
function showCompanionBubble({ label, html, buttons = [], persist = false, ttl = 9000 }){
  const c = $("#companion"); if(!c) return null;
  $(".speech")?.remove();
  const b = document.createElement("div");
  b.className = "speech";
  b.innerHTML = `<span class="x" aria-label="dismiss">✕</span>
    <div class="lbl">${esc(label)}</div>${html}
    ${buttons.length ? `<div class="fb-actions">${buttons.map(bt=>`<button data-fb="${bt.fb}">${esc(bt.t)}</button>`).join("")}</div>` : ""}`;
  $("#desktop").appendChild(b);
  positionBubble(b, c);
  b.querySelector(".x").onclick = () => { b.remove(); if(!$("#companion").classList.contains("sad")) setCompState("idle"); };
  b.querySelectorAll(".bubble-link").forEach(a => a.addEventListener("click", () => b.remove()));
  if (!persist) setTimeout(() => { b.remove(); if($("#companion") && !$("#companion").classList.contains("sad")) setCompState("idle"); }, ttl);
  return b;
}
// The companion asks for feedback (HAPPY / SAD) — shown on boot and on click.
function companionGreet(){ askFeedback(false); }
function askFeedback(fromClick){
  const c = $("#companion"); if(!c) return;
  setCompState("happy");
  const b = showCompanionBubble({
    label: "AFZAL OS · SIGNAL",
    html: `<p>${fromClick ? "How's it going?" : "Welcome in."} How does <b>AFZAL OS</b> feel so far?</p>`,
    buttons: [{ t:"HAPPY", fb:"happy" }, { t:"SAD", fb:"sad" }],
    persist: true,
  });
  if (soundOn) chirp();
  b?.querySelectorAll("[data-fb]").forEach(btn => btn.onclick = () => {
    const v = btn.dataset.fb; store.set("afzal-os-fb-v1", v); b.remove();
    if (v === "happy"){
      setCompState("excited"); if (soundOn) chirp();
      showCompanionBubble({ label:"AFZAL OS · SIGNAL",
        html:`<p>Love it. Now go break something — open <b>Projects</b>.</p><a class="bubble-link" data-open="projects">Explore the work →</a>`, ttl:7000 });
      setTimeout(() => $("#companion") && setCompState("idle"), 1600);
    } else {
      setCompState("sad");
      showCompanionBubble({ label:"AFZAL OS · SIGNAL",
        html:`<p>Noted — tell me what's off and I'll fix it.</p><a class="bubble-link" data-open="contact">Open a channel →</a>`, persist:true });
    }
  });
}
function positionBubble(b, c){
  if (isPhone()) return; // CSS handles
  const r = c.getBoundingClientRect();
  b.style.left = (r.right + 12) + "px";
  b.style.bottom = (innerHeight - r.bottom + 20) + "px";
}
function chirp(){
  try {
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type="triangle"; o.frequency.setValueAtTime(660, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(990, ctx.currentTime+.08);
    g.gain.setValueAtTime(.08, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime+.18);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+.2);
  } catch {}
}

/* ======================================================================
   GLOBAL WIRING
   ====================================================================== */
function wireGlobal(){
  // data-open buttons anywhere
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]"); if (!t) return;
    openApp(t.dataset.open);
  });
  const bookCall = () => O.conversion.bookingUrl
    ? window.open(O.conversion.bookingUrl, "_blank", "noreferrer,noopener")
    : openApp("contact");
  $("#foldtab").addEventListener("click", bookCall);
  $("#foldtab").addEventListener("keydown", e => { if(e.key==="Enter"||e.key===" "){ e.preventDefault(); bookCall(); } });
  // theme buttons
  $$("[data-theme-btn]").forEach(b => b.onclick = () => setTheme(b.dataset.themeBtn));
  // palette input
  const inp = $("#palInput");
  inp.addEventListener("input", () => renderPal(inp.value));
  inp.addEventListener("keydown", e => {
    if (e.key==="ArrowDown"){ e.preventDefault(); palMove(1); }
    else if (e.key==="ArrowUp"){ e.preventDefault(); palMove(-1); }
    else if (e.key==="Enter"){ e.preventDefault(); palList[palSel]?.act(); closePalette(); }
    else if (e.key==="Escape") closePalette();
  });
  $("#palette").addEventListener("click", e => { if (e.target.id==="palette") closePalette(); });
  // keyboard shortcuts
  addEventListener("keydown", e => {
    if ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==="k"){ e.preventDefault(); openPalette(); }
    else if (e.key==="Escape"){
      if ($("#palette").classList.contains("show")) closePalette();
      else { const top = $$(".win").sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]; if(top) closeWin(top); }
    }
  });
}

/* ---- deep link (?theme= & ?app=) — enables shareable links ---- */
function applyDeepLink(){
  const p = new URLSearchParams(location.search);
  const th = p.get("theme"); if (["day","night","dark"].includes(th)) setTheme(th);
  const app = p.get("app"); if (app && appById(app)) openApp(app);
}

/* ======================================================================
   INIT
   ====================================================================== */
function init(){
  setTheme(store.get(LS.theme, O.themes.default));
  setWall(store.get(LS.wall, O.wallpapers[0].id));
  startWallRotation();
  buildAtmosphere();
  clock();
  transmission();
  renderIcons();
  renderDock();
  SEARCH = buildSearchIndex();
  wireGlobal();
  companionInit();
  boot();
}
init();
