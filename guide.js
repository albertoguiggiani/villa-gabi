// SVG line drawings use the surrounding text color. The adjacent labels name them.
const paths = {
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
const dialog = $("dialog");

function initialLanguage() {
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

function fields(rows) {
  return `<dl>${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
}

function mapLink(place, label) {
  const url = place.startsWith("https://") ? place : "https://maps.google.com/?q=" + encodeURIComponent(place);
  return `<a class="map" href="${url}">${label} ${icon("external")}</a>`;
}

function places(rows) {
  return `<ul class="places">${rows.map(([name, description, place]) =>
    `<li>${mapLink(place, `<span>${name}${description ? `<small>${description}</small>` : ""}</span>`)}</li>`
  ).join("")}</ul>`;
}

function renderSections(data, tel) {
  const { property, house, pool, waste, arrival, local, emergency } = data;
  function card(key, body) {
    return `<details id="${key}">
      <summary>${icon(key)}<span><strong>${data[key].title}</strong><small>${data[key].subtitle}</small></span>${icon("chevron")}</summary>
      <div class="body">${body}</div>
    </details>`;
  }
  return [
    card("house", `
      <h3>${house.water}</h3>
      <p>${house.indoors}</p><p class="warning">${house.outdoors}</p>
      ${fields(house.instructions)}`),
    card("pool", `
      <ul>${pool.rules.map(rule => `<li>${rule}</li>`).join("")}</ul>
      ${fields(pool.instructions)}`),
    card("waste", `
      <table>
        <caption>${waste.service}</caption>
        <thead><tr><th scope="col">${waste.bin}</th><th scope="col">${waste.day}</th></tr></thead>
        <tbody>${waste.bins.map(([name, italian, day]) =>
          `<tr><th scope="row">${name}${name === italian ? "" : `<small lang="it">${italian}</small>`}</th><td>${day}</td></tr>`
        ).join("")}</tbody>
      </table>
      ${fields([waste.dropOff])}`),
    card("arrival", `
      ${fields(arrival.times)}
      <p>${arrival.id}</p>
      <h3>${arrival.before}</h3>
      ${arrival.checklist.map(item => `<label><input type="checkbox">${item}</label>`).join("")}`),
    card("local", `
      <h3>${local.nearby}</h3>${places(local.shops)}
      <h3>${local.food}</h3>${places(local.dining)}
      <h3>${local.trips}</h3>${places(local.destinations)}`),
    card("emergency", `
      <a class="primary" href="tel:${emergency.number}">${icon("phone")} ${emergency.number} · ${emergency.service}</a>
      <p>${emergency.help}</p>
      <h3>${emergency.address}</h3><p>${property.address}</p>
      <h3>${emergency.hospital}</h3>
      <p>${emergency.hospitalName}<br>${emergency.hospitalAddress}</p>
      ${mapLink(emergency.hospitalName + ", " + emergency.hospitalAddress, data.maps)}
      <h3>${data.contact}</h3>
      <a href="${tel}">${property.host} · ${property.phone}</a>`),
  ].join("");
}

function setupWifi(wifi, contact) {
  dialog.innerHTML = `
    <button class="close" aria-label="${wifi.close}" autofocus>${icon("close")}</button>
    ${icon("wifi")}<h2 id="wifi-title">${wifi.provider} ${wifi.title}</h2>
    ${fields([[wifi.networkLabel, wifi.network], [wifi.passwordLabel, wifi.password]])}
    <button class="primary copy-button">${icon("copy")}${wifi.copy}</button>
    <p role="status"></p>
    ${wifi.password.startsWith("[TBD") ? `<p><a href="${contact}">${wifi.pending}</a></p>` : ""}`;

  $("#show-wifi").onclick = () => dialog.showModal();
  $("button.close").onclick = () => dialog.close();
  const button = $(".copy-button");
  const status = $('dialog [role="status"]');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(wifi.password);
      button.innerHTML = icon("tick") + wifi.copied;
      status.textContent = wifi.copied;
      status.className = "visually-hidden";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren($("dialog dl div:last-child dd"));
      status.className = "";
      status.textContent = wifi.manual;
    }
  };
  dialog.onclose = () => {
    button.innerHTML = icon("copy") + wifi.copy;
    status.textContent = "";
  };
}

function render(language) {
  const data = guideContent(language);
  const { property, wifi } = data;
  const number = property.phone.replaceAll(" ", "");
  const tel = "tel:" + number;
  const contact = "https://wa.me/" + number.slice(1);
  document.documentElement.lang = language;
  document.title = property.name + " · " + data.title;
  $(".brand span").textContent = property.name;
  $("#languages").setAttribute("aria-label", data.language);
  for (const button of document.querySelectorAll("#languages button")) {
    button.setAttribute("aria-pressed", button.lang === language);
  }
  $(".greeting").innerHTML = `
    <h1><em>${data.welcome}</em> ${property.name}</h1>
    <a href="${property.maps}">${icon("pin")}${data.location}</a>`;
  $(".actions").setAttribute("aria-label", data.actions);
  $(".actions").innerHTML = `
    <a href="${contact}">${icon("whatsapp")}<span>${data.whatsapp} ${property.host}</span></a>
    <a href="${tel}">${icon("phone")}<span>${data.call}</span></a>
    <a href="${property.maps}">${icon("directions")}<span>${data.directions}</span></a>
    <button id="show-wifi">${icon("wifi")}<span>${wifi.title}</span></button>`;

  $("#stay-title").textContent = data.stay;
  const expanded = [...document.querySelectorAll("details[open]")].map(el => el.id);
  const checked = [...document.querySelectorAll("#arrival input")].map(el => el.checked);
  $("#sections").innerHTML = renderSections(data, tel);
  for (const id of expanded) document.getElementById(id).open = true;
  document.querySelectorAll("#arrival input").forEach((el, i) => el.checked = !!checked[i]);

  $("footer .wrap").innerHTML = `
    <div><strong>${property.name}</strong><a href="${property.maps}">${property.address}</a></div>
    <div><strong>${data.contact} · ${property.host}</strong>
      <a href="${tel}">${property.phone}</a><a href="mailto:${property.email}">${property.email}</a></div>
    <a class="back" href="#top">${data.back} ${icon("chevron")}</a>
    <small>${property.registration}</small>`;
  setupWifi(wifi, contact);
}

$("#languages").innerHTML = icon("globe") + Object.entries(languages).map(([code, name]) =>
  `<button lang="${code}" aria-label="${code.toUpperCase()} · ${name}">${code.toUpperCase()}</button>`
).join("");
$("#languages").onclick = event => {
  const language = event.target.closest("button")?.lang;
  if (!language) return;
  try { localStorage.setItem(storageKey, language); } catch { /* Session only. */ }
  render(language);
};
render(initialLanguage());
