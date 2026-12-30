const dialog = $("dialog");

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
    `<a class="recycling-link" href="${guideLink("recycling.html")}">
      ${icon("waste")}<span><strong>${waste.title}</strong><small id="next-collection"></small></span>${icon("arrow")}
    </a>`,
    card("arrival", `
      ${fields(arrival.times)}
      <p>${arrival.id}</p>
      <h3>${arrival.before}</h3>
      ${arrival.checklist.map(item => `<label><input type="checkbox">${item}</label>`).join("")}
      <a class="map" href="${guideLink("recycling.html")}">${waste.title} ${icon("arrow")}</a>`),
    card("house", `
      <h3>${house.water}</h3>
      <p>${house.indoors}</p><p class="warning">${house.outdoors}</p>
      ${fields(house.instructions)}`),
    card("pool", `
      <ul>${pool.rules.map(rule => `<li>${rule}</li>`).join("")}</ul>
      ${fields(pool.instructions)}`),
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
      <a href="${tel}">${property.phone}</a>`),
  ].join("");
}

function setupWifi({ wifi, message }, contact) {
  dialog.innerHTML = `
    <button class="close" aria-label="${wifi.close}" autofocus>${icon("close")}</button>
    ${icon("wifi")}<h2 id="wifi-title">${wifi.provider} ${wifi.title}</h2>
    <p>${wifi.instructions}</p>
    ${fields([[wifi.networkLabel, wifi.network]])}
    <button class="primary copy-button">${icon("copy")}${wifi.copy}</button>
    <p role="status"></p>
    <p>${wifi.help} <a href="${contact}">${message}</a></p>`;

  $("#show-wifi").onclick = () => dialog.showModal();
  $("button.close").onclick = () => dialog.close();
  const button = $(".copy-button");
  const status = $('dialog [role="status"]');
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(wifi.network);
      button.innerHTML = icon("tick") + wifi.copied;
      status.textContent = wifi.copied;
      status.className = "visually-hidden";
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren($("dialog dd"));
      status.className = "";
      status.textContent = wifi.manual;
    }
  };
  dialog.onclose = () => {
    button.innerHTML = icon("copy") + wifi.copy;
    status.textContent = "";
  };
}

startGuide((data, tel, contact) => {
  const { property, wifi } = data;
  document.title = `${property.name} · ${data.location} · ${data.title}`;
  $(".greeting").innerHTML = `
    <h1><em>${data.welcome}</em> ${property.name}</h1>
    <a href="${property.maps}">${icon("pin")}${data.location}</a>`;
  $(".actions").setAttribute("aria-label", data.actions);
  $(".actions").innerHTML = `
    <a href="${contact}" aria-label="${data.message}">${icon("whatsapp")}<span>${data.whatsapp}</span></a>
    <a href="${tel}">${icon("phone")}<span>${data.call}</span></a>
    <a href="${property.maps}">${icon("directions")}<span>${data.directions}</span></a>
    <button id="show-wifi">${icon("wifi")}<span>${wifi.title}</span></button>`;

  $("#stay-title").textContent = data.stay;
  const expanded = [...document.querySelectorAll("details[open]")].map(el => el.id);
  const checked = [...document.querySelectorAll("#arrival input")].map(el => el.checked);
  $("#sections").innerHTML = renderSections(data, tel);
  for (const id of expanded) document.getElementById(id).open = true;
  document.querySelectorAll("#arrival input").forEach((el, i) => el.checked = !!checked[i]);

  setupWifi(data, contact);
});
