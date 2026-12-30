// SVG line drawings use the surrounding text color. The adjacent labels name them.
const paths = {
  arrow: '<path d="M4 12h16M13 5l7 7-7 7"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  dustbin: '<path d="M3 6h18M5 6l1.5 15h11L19 6M8 6V3h8v3M10 10v7m4-7v7"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
  pin: '<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  whatsapp: '<path d="M3.7 16.9A9.6 9.6 0 1 1 7 20.3L2 22z"/><path fill="currentColor" stroke="none" d="M8.4 6.7h.8c.3 0 .4.2.6.6l1 2.3c.2.6-.6 1.2-1 1.7.7 1.6 2 2.6 3.5 3.2l1.2-1.4c.2-.2.5-.2.8-.1l2.2 1.1c.4.2.4.4.3.9-.3 1.5-1.5 2.2-3 2.2-3.1-.1-8-4.5-8-7.8 0-1 .7-2.7 1.6-2.7Z"/>',
  phone: '<path d="m8.6 3 2 4.7c.2.5 0 1.2-.5 1.6L8.3 11a13 13 0 0 0 4.8 4.8l1.8-1.9c.4-.4 1-.6 1.6-.3l4.4 2c.7.3 1 1 .8 1.6l-.6 2.9c-.2 1-1 1.6-2 1.6C10 21 3 14 2.3 4.9c0-.9.6-1.7 1.6-1.9l3-.7c.7-.1 1.4.1 1.7.7Z"/>',
  directions: '<path d="M21.5 2.5 14 21.3l-3.2-8.1L2.7 10Z"/>',
  wifi: '<path d="M1.5 8.4a16 16 0 0 1 21 0M5 12a11 11 0 0 1 14 0m-10.5 3.6a5.6 5.6 0 0 1 7 0"/><circle cx="12" cy="19.3" r="1" fill="currentColor"/>',
  house: '<path d="m1.7 11 9.6-8a1 1 0 0 1 1.4 0l9.6 8M4.6 9v11a1 1 0 0 0 1 1h4v-7h4.8v7h4a1 1 0 0 0 1-1V9M16 5.7V3.5h2.7V8"/>',
  pool: '<path d="M7 14V5.3a2.3 2.3 0 0 1 4.6 0M15.2 14V5.3a2.3 2.3 0 0 1 4.6 0M7 8h8.2M7 11.6h8.2M2 16q2.5-2.5 5 0t5 0 5 0 5 0M2 20q2.5-2.5 5 0t5 0 5 0 5 0"/>',
  waste: '<path d="m7.5 7.5 2.6-4.3a2.2 2.2 0 0 1 3.8 0l3.3 5.6M13 7.8l4.3 1.1 1.2-4.2m.4 7 2.6 4.5a2.2 2.2 0 0 1-1.9 3.3H13m3.1-3.2-3.2 3.2 3.2 3M9 19.5H4.4a2.2 2.2 0 0 1-1.9-3.3l3.2-5.7M7 14.8l-1.2-4.4-4.3 1.2"/>',
  arrival: '<circle cx="16" cy="8" r="6"/><path d="m11 11.3-9 9V22h4l1-1v-2h2v-2h2l2.8-3.4M17.5 6.5h.01" />',
  local: '<path d="m2 5 6-2.5 8 3L22 3v16l-6 2.5-8-3L2 21zm6-2.5v16m8-13v16"/>',
  emergency: '<path d="M8.7 3h6.6v5.7H21v6.6h-5.7V21H8.7v-5.7H3V8.7h5.7Z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>',
  tick: '<path d="m4 12 5 5L20 6"/>',
};

function icon(name) {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

const storageKey = "villa-gabi-language";
const languages = guideContent("en").languages;
const $ = selector => document.querySelector(selector);

function initialLanguage() {
  const preferred = new URLSearchParams(location.search).get("lang");
  if (Object.hasOwn(languages, preferred)) return preferred;
  try {
    const saved = localStorage.getItem(storageKey);
    if (Object.hasOwn(languages, saved)) return saved;
  } catch { /* Private browsing may disable storage. */ }
  for (const locale of navigator.languages || [navigator.language]) {
    const code = locale.split("-")[0].toLowerCase();
    if (Object.hasOwn(languages, code)) return code;
  }
  return "en";
}

// Use the villa’s clock even when a guest is still in a different time zone.
function nextCollection(waste, now = new Date()) {
  const local = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(local.find(part => part.type === "weekday").value) + 1;
  const hour = Number(local.find(part => part.type === "hour").value);
  return waste.schedule.find(([n]) => n > day || (n === day && hour < waste.deadline)) || waste.schedule[0];
}

function updateCollection(waste) {
  const [day, label, material] = nextCollection(waste);
  const bin = waste.bins[material];
  const preview = $("#next-collection");
  if (preview) {
    preview.innerHTML = `<span><i class="swatch ${material}"></i>${bin.name}</span> <span>${waste.nextBy(label)}</span>`;
  }
  for (const row of document.querySelectorAll("[data-day]")) {
    row.querySelector(".next").hidden = Number(row.dataset.day) !== day;
  }
}

// A language parameter keeps the two pages in sync when browser storage is blocked.
function guideLink(file) {
  try {
    if (localStorage.getItem(storageKey) === document.documentElement.lang) return file;
  } catch { /* Carry the current language in the link. */ }
  return file + "?lang=" + document.documentElement.lang;
}

function startGuide(renderPage) {
  let data;
  function render(language) {
    data = guideContent(language);
    const { property } = data;
    const number = property.phone.replaceAll(" ", "");
    const tel = "tel:" + number;
    const contact = "https://wa.me/" + number.slice(1);
    document.documentElement.lang = language;
    $(".brand img").alt = property.name;
    $("#languages").setAttribute("aria-label", data.language);
    for (const button of document.querySelectorAll("#languages button")) {
      button.setAttribute("aria-pressed", button.lang === language);
    }
    renderPage(data, tel, contact);
    updateCollection(data.waste);
    $("footer .wrap").innerHTML = `
      <div><strong>${property.name}</strong><a href="${property.maps}">${property.address}</a></div>
      <div><strong>${data.contact} · ${property.host}</strong>
        <a href="${tel}">${property.phone}</a><a href="mailto:${property.email}">${property.email}</a></div>
      <a class="back" href="#top">${data.back} ${icon("chevron")}</a>
      <small>${property.registration}</small>`;
  }

  $("#languages").innerHTML = icon("globe") + Object.entries(languages).map(([code, name]) =>
    `<button lang="${code}" aria-label="${code.toUpperCase()} · ${name}">${code.toUpperCase()}</button>`
  ).join("");
  $("#languages").onclick = event => {
    const language = event.target.closest("button")?.lang;
    if (!language) return;
    try { localStorage.setItem(storageKey, language); } catch { /* Use the link instead. */ }
    if (location.search && location.protocol !== "file:") {
      history.replaceState(null, "", location.pathname + location.hash);
    }
    render(language);
  };
  render(initialLanguage());
  window.addEventListener("pageshow", event => {
    if (event.persisted && initialLanguage() !== document.documentElement.lang) render(initialLanguage());
  });
  setInterval(() => updateCollection(data.waste), 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateCollection(data.waste);
  });
}
