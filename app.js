import { ownerProfile } from "./content/owner-profile.js";

const STORAGE = {
  theme: "personal-os-theme-v1",
  boot: "personal-os-boot-v1",
  notes: "personal-os-whiteboard-v1",
  layout: "personal-os-layout-v1",
  companion: "personal-os-companion-v1",
  media: "personal-os-media-v1"
};

const apps = [
  { id: "work", name: "WORK", icon: "WK", badge: "MAIN DRIVE", description: "Live projects and case-file starters." },
  { id: "ai-lab", name: "AI LAB", icon: "AI", badge: "EXPERIMENTS", description: "AI engineering, agents, RAG and automation direction." },
  { id: "systems", name: "SYSTEMS", icon: "SY", badge: "METHOD", description: "How Afzal learns, builds, tests, ships and improves." },
  { id: "proof", name: "PROOF", icon: "PF", badge: "VAULT", description: "Honest proof, disclosures and approved testimonials." },
  { id: "journey", name: "JOURNEY", icon: "JR", badge: "TIMELINE", description: "The path from engineering to build mode." },
  { id: "founder", name: "FOUNDER.TXT", icon: "TX", badge: "NOTE", description: "A plain-text note from Mohammed Afzal." },
  { id: "whiteboard", name: "WHITEBOARD", icon: "WB", badge: "LOCAL", description: "Create local-only sticky notes in this browser." },
  { id: "browser", name: "BROWSER", icon: "BR", badge: "AFZALNET", description: "Open approved projects and links." },
  { id: "contact", name: "CONTACT", icon: "CT", badge: "INQUIRY", description: "Project inquiry, email, phone and social routes." },
  { id: "booking", name: "BOOKING", icon: "BK", badge: "TBD", description: "Booking URL is pending; fallback contact is active." },
  { id: "voice", name: "AI VOICE", icon: "VO", badge: "OFFLINE", description: "Voice agent placeholder until an approved embed exists." }
];

const dailyMessages = ["BUILD SOMETHING.", "LEARN -> BUILD -> SHIP.", "ONE MORE ITERATION.", "STOP WAITING. START BUILDING."];
const descriptors = ["AFZAL OS", "AI SYSTEMS BUILDER", "DATA SCIENCE MODE", "WEB SYSTEMS ACTIVE", "FOUNDER MODE: BUILDING"];
let zCounter = 1200;
let descriptorIndex = 0;
let commandIndex = 0;
const openWindows = new Map();

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function saveJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function loadJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function init() {
  document.documentElement.dataset.theme = localStorage.getItem(STORAGE.theme) || "dark";
  renderApps();
  renderDock();
  bindGlobalActions();
  bindDesktopLayout();
  bindBoot();
  updateTime();
  setInterval(updateTime, 1000 * 30);
  setDailyMessage();
  setInterval(rotateDescriptor, 2800);
  restoreCompanion();
  bindCompanion();
  initMedia();
}

function bindBoot() {
  const boot = $("#boot");
  const skip = $("#skipBoot");
  const seen = localStorage.getItem(STORAGE.boot);
  const duration = seen ? 450 : 1900;
  const close = () => {
    boot.hidden = true;
    localStorage.setItem(STORAGE.boot, "seen");
    $("#desktop").focus();
  };
  skip.addEventListener("click", close);
  window.setTimeout(close, duration);
}

function updateTime() {
  const now = new Date();
  const time = $("#systemTime");
  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: ownerProfile.identity.timezone,
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(now);
  time.textContent = `${formatted} IST`;
  time.dateTime = now.toISOString();
  $("#dailyDate").textContent = new Intl.DateTimeFormat("en-IN", {
    timeZone: ownerProfile.identity.timezone,
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(now);
}

function setDailyMessage() {
  const day = new Date().getDate();
  $("#dailyMessage").textContent = dailyMessages[day % dailyMessages.length];
}

function rotateDescriptor() {
  descriptorIndex = (descriptorIndex + 1) % descriptors.length;
  $("#descriptorText").textContent = descriptors[descriptorIndex];
}

function renderApps() {
  const grid = $("#appGrid");
  const layout = loadJson(STORAGE.layout, { order: apps.map(app => app.id), daily: null });
  const ordered = [...apps].sort((a, b) => {
    const ai = layout.order?.indexOf(a.id) ?? 0;
    const bi = layout.order?.indexOf(b.id) ?? 0;
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
  grid.innerHTML = ordered.map(app => `
    <button class="icon-card" type="button" data-open-app="${app.id}" aria-label="Open ${app.name}" aria-pressed="false">
      <span class="app-icon" aria-hidden="true">${app.icon}</span>
      <strong>${app.name}</strong>
      <span>${app.description}</span>
      <span class="tag">${app.badge}</span>
    </button>
  `).join("");
}

function renderDock() {
  $(".dock").innerHTML = apps.map(app => `<button type="button" data-open-app="${app.id}" title="${app.name}" aria-label="Open ${app.name}">${app.icon}</button>`).join("");
}

function bindGlobalActions() {
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-open-app]");
    if (trigger) {
      openApp(trigger.dataset.openApp);
    }
    const theme = event.target.closest("[data-theme]");
    if (theme) setTheme(theme.dataset.theme);
  });

  $("#searchButton").addEventListener("click", openCommandPalette);
  document.addEventListener("keydown", event => {
    const isMac = navigator.platform.toUpperCase().includes("MAC");
    if ((isMac ? event.metaKey : event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openCommandPalette();
    }
    if (event.key === "Escape") {
      if (!$("#commandPalette").hidden) closeCommandPalette();
      else closeTopWindow();
    }
  });

  $$(".theme-switcher button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.theme === document.documentElement.dataset.theme));
  });
}

function bindDesktopLayout() {
  const layout = loadJson(STORAGE.layout, { order: apps.map(app => app.id), daily: null });
  const daily = $("#dailyWidget");
  if (layout.daily && !matchMedia("(max-width: 1080px)").matches) {
    daily.style.position = "fixed";
    daily.style.left = layout.daily.left;
    daily.style.top = layout.daily.top;
    daily.style.zIndex = "500";
  }
  makeDraggable(daily, daily, {
    disableTouch: true,
    onEnd: () => {
      const rect = daily.getBoundingClientRect();
      const next = loadJson(STORAGE.layout, { order: apps.map(app => app.id), daily: null });
      next.daily = { left: `${rect.left}px`, top: `${rect.top}px` };
      saveJson(STORAGE.layout, next);
    }
  });

  const grid = $("#appGrid");
  let draggingId = null;
  if (!matchMedia("(pointer: coarse)").matches) {
    $$(".icon-card", grid).forEach(card => card.draggable = true);
    grid.addEventListener("dragstart", event => {
      const card = event.target.closest(".icon-card");
      if (!card) return;
      draggingId = card.dataset.openApp;
      event.dataTransfer.effectAllowed = "move";
    });
    grid.addEventListener("dragover", event => {
      if (!draggingId) return;
      event.preventDefault();
      const target = event.target.closest(".icon-card");
      if (!target || target.dataset.openApp === draggingId) return;
      const dragging = $$(".icon-card", grid).find(card => card.dataset.openApp === draggingId);
      grid.insertBefore(dragging, target);
    });
    grid.addEventListener("dragend", () => {
      if (!draggingId) return;
      draggingId = null;
      const next = loadJson(STORAGE.layout, { order: apps.map(app => app.id), daily: null });
      next.order = $$(".icon-card", grid).map(card => card.dataset.openApp);
      saveJson(STORAGE.layout, next);
    });
  }
}
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE.theme, theme);
  $$(".theme-switcher button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
  });
}

function openApp(id) {
  if (openWindows.has(id)) {
    focusWindow(openWindows.get(id));
    return;
  }
  const app = apps.find(item => item.id === id);
  if (!app) return;
  const win = document.createElement("article");
  win.className = "window";
  win.dataset.window = id;
  win.style.left = `${Math.max(18, 72 + openWindows.size * 26)}px`;
  win.style.top = `${Math.max(72, 88 + openWindows.size * 22)}px`;
  win.style.zIndex = ++zCounter;
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-modal", "false");
  win.setAttribute("aria-labelledby", `title-${id}`);
  win.innerHTML = `
    <header class="title-bar">
      <div class="window-controls">
        <button class="window-control" data-close-window aria-label="Close ${app.name}"></button>
        <button class="window-control" data-minimize-window aria-label="Minimize ${app.name}"></button>
        <button class="window-control" data-maximize-window aria-label="Maximize ${app.name}"></button>
      </div>
      <span class="window-title" id="title-${id}">${app.name}</span>
      <span class="window-state">${app.badge}</span>
    </header>
    <div class="window-body">${renderAppBody(id)}</div>
  `;
  $("#windowLayer").append(win);
  openWindows.set(id, win);
  bindWindow(win);
  focusWindow(win);
  updateOpenIndicators();
  if (id === "whiteboard") renderWhiteboard(win);
}

function bindWindow(win) {
  win.addEventListener("pointerdown", () => focusWindow(win));
  $("[data-close-window]", win).addEventListener("click", () => closeWindow(win));
  $("[data-minimize-window]", win).addEventListener("click", () => {
    win.style.display = "none";
    window.setTimeout(() => {
      win.style.display = "";
      focusWindow(win);
    }, 240);
  });
  $("[data-maximize-window]", win).addEventListener("click", () => win.classList.toggle("maximized"));
  makeDraggable(win, $(".title-bar", win));
}

function focusWindow(win) {
  win.style.zIndex = ++zCounter;
  const button = $(".window-body button, .window-body a, .window-control", win);
  if (button) button.focus({ preventScroll: true });
}

function closeWindow(win) {
  openWindows.delete(win.dataset.window);
  win.remove();
  updateOpenIndicators();
}

function closeTopWindow() {
  const windows = $$(".window");
  if (!windows.length) return;
  const top = windows.sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
  closeWindow(top);
}

function updateOpenIndicators() {
  $$(".icon-card").forEach(card => card.setAttribute("aria-pressed", String(openWindows.has(card.dataset.openApp))));
}

function makeDraggable(target, handle, options = {}) {
  let startX = 0;
  let startY = 0;
  let baseX = 0;
  let baseY = 0;
  let dragging = false;
  const disabledOnTouch = options.disableTouch && matchMedia("(pointer: coarse)").matches;
  if (disabledOnTouch) return;

  handle.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    dragging = true;
    startX = event.clientX;
    startY = event.clientY;
    const rect = target.getBoundingClientRect();
    baseX = rect.left;
    baseY = rect.top;
    handle.setPointerCapture(event.pointerId);
    const parentWindow = target.closest(".window");
    if (parentWindow) focusWindow(parentWindow);
  });

  handle.addEventListener("pointermove", event => {
    if (!dragging) return;
    const nextX = baseX + event.clientX - startX;
    const nextY = baseY + event.clientY - startY;
    const rect = target.getBoundingClientRect();
    const maxX = Math.max(0, window.innerWidth - rect.width);
    const maxY = Math.max(0, window.innerHeight - rect.height);
    target.style.left = `${Math.min(Math.max(0, nextX), maxX)}px`;
    target.style.top = `${Math.min(Math.max(0, nextY), maxY)}px`;
    target.style.right = "auto";
    target.style.bottom = "auto";
  });

  handle.addEventListener("pointerup", event => {
    dragging = false;
    try { handle.releasePointerCapture(event.pointerId); } catch {}
    if (options.onEnd) options.onEnd();
  });
}

function renderAppBody(id) {
  const renderers = {
    work: renderWork,
    "ai-lab": renderAiLab,
    systems: renderSystems,
    proof: renderProof,
    journey: renderJourney,
    founder: renderFounder,
    whiteboard: renderWhiteboardShell,
    browser: renderBrowser,
    contact: renderContact,
    booking: renderBooking,
    voice: renderVoice
  };
  return renderers[id] ? renderers[id]() : `<p>Application pending.</p>`;
}

function renderWork() {
  return `
    <h2>Live Work</h2>
    <p>These are approved public projects. Dates, metrics, client details and screenshots remain TBD until verified.</p>
    <div class="cards">
      ${ownerProfile.projects.map(project => `
        <article class="project-card">
          <img src="${project.image}" alt="Clearly marked placeholder artwork for ${project.name}">
          <p class="placeholder-label">Placeholder visual / replace with approved screenshot</p>
          <h3>${project.name}</h3>
          <div class="tag-list">
            <span class="tag">${project.category}</span>
            <span class="tag">${project.status}</span>
          </div>
          <p><strong>Role:</strong> ${project.role}</p>
          <p><strong>Problem:</strong> ${project.problem}</p>
          <p><strong>Outcome:</strong> ${project.outcome}</p>
          <div class="card-actions">
            <a class="button secondary" href="${project.url}" target="_blank" rel="noreferrer noopener">Open Live</a>
            <a class="button secondary" href="${project.repository}" target="_blank" rel="noreferrer noopener">Repository</a>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderAiLab() {
  return `
    <h2>AI Lab</h2>
    <p>This app documents Mohammed Afzal's active AI direction without pretending unfinished demos are proven products.</p>
    <div class="cards">
      ${["AI Engineering", "LLMs", "RAG", "AI Agents", "Automation", "AI Product Building", "AI Image/Video Workflows"].map(item => `
        <article class="data-card"><h3>${item}</h3><p>Status: exploration and implementation notes TBD.</p></article>
      `).join("")}
    </div>
  `;
}

function renderSystems() {
  const steps = [
    ["Learn", "Understand the fundamentals and the real constraint."],
    ["Experiment", "Prototype the smallest working surface."],
    ["Build", "Turn the useful direction into an actual product or website."],
    ["Test", "Check behavior, responsiveness, and practical usability."],
    ["Ship", "Publish the work instead of letting it stay theoretical."],
    ["Improve", "Iterate from feedback, proof, and better fundamentals."]
  ];
  return `<h2>Operating Method</h2><div class="cards">${steps.map(([title, detail]) => `<article class="data-card"><h3>${title}</h3><p>${detail}</p></article>`).join("")}</div>`;
}

function renderProof() {
  return `
    <h2>Proof Vault</h2>
    <p>No testimonials, videos, metrics or client outcomes are approved yet. This vault is intentionally honest.</p>
    <div class="data-card">
      <h3>Claim Ledger Status</h3>
      <p>Metrics: TBD. Testimonials: TBD. Case-study screenshots: TBD. Revenue/results: not displayed.</p>
    </div>
  `;
}

function renderJourney() {
  return `<h2>Journey</h2><div class="cards">${ownerProfile.journey.map(item => `
    <article class="data-card"><p class="tag">${item.year}</p><h3>${item.title}</h3><p>${item.story}</p><p><strong>Upgrade:</strong> ${item.upgrade}</p></article>
  `).join("")}</div>`;
}

function renderFounder() {
  return `
    <h2>FOUNDER.TXT</h2>
    <pre class="data-card" style="white-space: pre-wrap; font-family: var(--font-mono); overflow:auto;">NAME
Mohammed Afzal

CURRENT MODE
BUILDING.

WHO I AM
I'm Mohammed Afzal.

I'm a Data Science student and AI-focused builder interested in software, AI systems, automation and digital products.

WHAT I BUILD
AI systems
Web experiences
Digital products
Automation
AI experiments

HOW I WORK
Learn -> Experiment -> Build -> Test -> Ship -> Improve

WHAT I'M EXPLORING
AI Engineering
LLMs
RAG
AI Agents
Data Science
Automation
Product Building

WHAT MATTERS
Build real things.
Learn the fundamentals.
Ship.
Improve.

CURRENT OBJECTIVE
Become a strong AI/software engineer while continuing to build real products.

WEBSITE
https://afzalxq.me

GITHUB
https://github.com/beastdrgo

LINKEDIN
https://www.linkedin.com/in/mohammed-afzal-amosx

CONTACT
mohammedafzalxq@gmail.com
8431983285</pre>
  `;
}

function renderWhiteboardShell() {
  return `
    <h2>Whiteboard</h2>
    <p>Sticky notes are stored locally in this browser only. They are not sent to Mohammed Afzal.</p>
    <div class="whiteboard-tools">
      <label>Note <input id="stickyInput" maxlength="220" placeholder="Write a local note"></label>
      <label>Color <select id="stickyColor"><option value="#fff1a8">Signal yellow</option><option value="#bfe8ff">Blueprint blue</option><option value="#c9ffd8">Build green</option></select></label>
      <button class="button primary" id="addSticky" type="button">Add Sticky</button>
      <button class="button secondary" id="resetBoard" type="button">Reset Board</button>
    </div>
    <div class="whiteboard" id="whiteboardArea" aria-label="Local sticky note board"></div>
  `;
}

function renderBrowser() {
  return `
    <h2>AfzalNet Browser</h2>
    <p>Open approved work in a new tab. Some sites cannot be embedded because of cross-origin security headers.</p>
    <div class="cards">
      ${ownerProfile.projects.map(project => `<article class="data-card"><h3>${project.name}</h3><p>${project.url}</p><a class="button secondary" href="${project.url}" target="_blank" rel="noreferrer noopener">Open External</a></article>`).join("")}
    </div>
  `;
}

function renderContact() {
  return `
    <h2>Project Inquiry</h2>
    <p>Contact routes are active. The form is client-side until a provider is approved.</p>
    <div class="card-actions">
      <a class="button primary" href="mailto:${ownerProfile.conversion.email}?subject=Project%20Inquiry%20for%20AFZAL%20OS">Email Mohammed</a>
      <a class="button secondary" href="tel:${ownerProfile.conversion.phone}">Call ${ownerProfile.conversion.phone}</a>
      <a class="button secondary" href="https://github.com/beastdrgo" target="_blank" rel="noreferrer noopener">GitHub</a>
      <a class="button secondary" href="https://www.linkedin.com/in/mohammed-afzal-amosx" target="_blank" rel="noreferrer noopener">LinkedIn</a>
    </div>
    <form class="form-grid" id="contactForm">
      <label>Name <input name="name" autocomplete="name" required></label>
      <label>Email <input name="email" type="email" autocomplete="email" required></label>
      <label>Desired build <input name="build" required placeholder="AI product, website, automation..."></label>
      <label>Timeline <input name="timeline" placeholder="TBD is okay"></label>
      <label>Success definition <textarea name="success" maxlength="900"></textarea></label>
      <button class="button primary" type="submit">Prepare Email</button>
      <p id="contactStatus" role="status"></p>
    </form>
  `;
}

function renderBooking() {
  return `
    <h2>Booking</h2>
    <p>Booking URL is TBD. No booking activity is shown because no live booking source is connected.</p>
    <a class="button primary" href="mailto:${ownerProfile.conversion.email}?subject=Booking%20Request">Request a time by email</a>
  `;
}

function renderVoice() {
  return `
    <h2>AI Voice Agent</h2>
    <p>No approved voice-agent embed is connected yet. This app will host the agent once the provider and privacy copy are approved.</p>
    <div class="data-card">
      <h3>Offline State</h3>
      <p>Fallback: contact Mohammed Afzal by email or phone.</p>
      <a class="button secondary" href="mailto:${ownerProfile.conversion.email}?subject=AI%20Voice%20Agent%20Inquiry">Email fallback</a>
    </div>
  `;
}

function renderWhiteboard(win) {
  const area = $("#whiteboardArea", win);
  const notes = loadJson(STORAGE.notes, []);
  const draw = () => {
    area.innerHTML = "";
    notes.forEach(note => {
      const el = document.createElement("article");
      el.className = "sticky";
      el.style.left = `${note.x}px`;
      el.style.top = `${note.y}px`;
      el.style.background = note.color;
      el.innerHTML = `<textarea maxlength="220" aria-label="Sticky note">${escapeHtml(note.text)}</textarea><button type="button">Delete</button>`;
      $("textarea", el).addEventListener("input", event => {
        note.text = event.target.value;
        saveJson(STORAGE.notes, notes);
      });
      $("button", el).addEventListener("click", () => {
        const index = notes.indexOf(note);
        notes.splice(index, 1);
        saveJson(STORAGE.notes, notes);
        draw();
      });
      makeDraggable(el, el, { onEnd: () => {
        note.x = parseInt(el.style.left, 10) || 0;
        note.y = parseInt(el.style.top, 10) || 0;
        saveJson(STORAGE.notes, notes);
      }});
      area.append(el);
    });
  };
  $("#addSticky", win).addEventListener("click", () => {
    const input = $("#stickyInput", win);
    const text = input.value.trim() || "New local note";
    notes.push({ id: crypto.randomUUID(), text, color: $("#stickyColor", win).value, x: 18 + notes.length * 18, y: 18 + notes.length * 18 });
    input.value = "";
    saveJson(STORAGE.notes, notes);
    draw();
  });
  $("#resetBoard", win).addEventListener("click", () => {
    notes.splice(0, notes.length);
    saveJson(STORAGE.notes, notes);
    draw();
  });
  draw();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function openCommandPalette() {
  const palette = $("#commandPalette");
  palette.hidden = false;
  $("#commandInput").value = "";
  commandIndex = 0;
  renderCommandResults("");
  $("#commandInput").focus();
}

function closeCommandPalette() {
  $("#commandPalette").hidden = true;
}

function renderCommandResults(query) {
  const items = [
    ...apps.map(app => ({ type: "App", label: app.name, detail: app.description, action: () => openApp(app.id) })),
    ...ownerProfile.projects.map(project => ({ type: "Project", label: project.name, detail: project.category, action: () => openApp("work") })),
    ...ownerProfile.services.map(service => ({ type: "Service", label: service.name, detail: service.detail, action: () => openApp("contact") })),
    { type: "Command", label: "Switch to Dark", detail: "Theme command", action: () => setTheme("dark") },
    { type: "Command", label: "Switch to Day", detail: "Theme command", action: () => setTheme("day") },
    { type: "Command", label: "Switch to Night", detail: "Theme command", action: () => setTheme("night") }
  ];
  const normalized = query.toLowerCase();
  const filtered = items.filter(item => `${item.label} ${item.detail} ${item.type}`.toLowerCase().includes(normalized)).slice(0, 12);
  $("#commandResults").innerHTML = filtered.map((item, index) => `
    <button class="command-result" type="button" data-index="${index}" aria-selected="${index === commandIndex}" role="option">
      <strong>${item.label}</strong><br><span class="tag">${item.type}</span> <span>${item.detail}</span>
    </button>
  `).join("") || `<p>No results.</p>`;
  $$(".command-result").forEach(button => {
    button.addEventListener("click", () => {
      filtered[Number(button.dataset.index)].action();
      closeCommandPalette();
    });
  });
  $("#commandInput").onkeydown = event => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      commandIndex = Math.min(commandIndex + 1, filtered.length - 1);
      renderCommandResults($("#commandInput").value);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      commandIndex = Math.max(commandIndex - 1, 0);
      renderCommandResults($("#commandInput").value);
    }
    if (event.key === "Enter" && filtered[commandIndex]) {
      event.preventDefault();
      filtered[commandIndex].action();
      closeCommandPalette();
    }
  };
}

$("#commandInput").addEventListener("input", event => renderCommandResults(event.target.value));
$("#commandPalette").addEventListener("click", event => {
  if (event.target.id === "commandPalette") closeCommandPalette();
});

function bindCompanion() {
  const companion = $("#companion");
  const body = $("#companionButton");
  const states = ["idle", "happy", "excited", "alert", "sleeping", "sad"];
  let index = 0;
  const setState = state => {
    companion.dataset.state = state;
    $("#companionState").textContent = state;
    body.setAttribute("aria-label", `Companion state: ${state}`);
  };
  setState("idle");
  body.addEventListener("click", () => {
    index = (index + 1) % states.length;
    setState(states[index]);
    if (states[index] === "sad") window.setTimeout(() => setState("idle"), 1400);
  });
  makeDraggable(companion, body, {
    disableTouch: true,
    onEnd: () => saveJson(STORAGE.companion, {
      left: companion.style.left,
      top: companion.style.top,
      bottom: companion.style.bottom
    })
  });
  $("#resetCompanion").addEventListener("click", () => {
    localStorage.removeItem(STORAGE.companion);
    companion.style.left = "";
    companion.style.top = "";
    companion.style.bottom = "";
    setState("happy");
  });
}

function restoreCompanion() {
  const position = loadJson(STORAGE.companion, null);
  if (!position || matchMedia("(max-width: 640px)").matches) return;
  const companion = $("#companion");
  companion.style.left = position.left || "";
  companion.style.top = position.top || "";
  companion.style.bottom = position.bottom || "";
}

function initMedia() {
  const volume = $("#volume");
  const saved = loadJson(STORAGE.media, { volume: 0.5 });
  volume.value = saved.volume;
  volume.addEventListener("input", () => saveJson(STORAGE.media, { volume: volume.value }));
  $("#playPause").addEventListener("click", () => {
    $("#trackTitle").textContent = "No approved audio file supplied yet.";
    $("#playPause").textContent = "Play";
  });
  $("#prevTrack").addEventListener("click", () => $("#trackTitle").textContent = "No previous track configured.");
  $("#nextTrack").addEventListener("click", () => $("#trackTitle").textContent = "No next track configured.");
}

document.addEventListener("submit", event => {
  if (event.target.id !== "contactForm") return;
  event.preventDefault();
  const data = new FormData(event.target);
  const subject = encodeURIComponent(`Project inquiry from ${data.get("name") || "AFZAL OS visitor"}`);
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nDesired build: ${data.get("build")}\nTimeline: ${data.get("timeline")}\nSuccess definition:\n${data.get("success")}`);
  $("#contactStatus").textContent = "Opening your email app with the prepared inquiry.";
  window.location.href = `mailto:${ownerProfile.conversion.email}?subject=${subject}&body=${body}`;
});

init();
