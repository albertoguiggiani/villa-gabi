function collectionTable(waste) {
  return `<section class="schedule" id="days" aria-labelledby="days-title">
    <h2 id="days-title">${waste.days}</h2>
    <p class="timing">${icon("clock")}${waste.timing}</p>
    <table aria-labelledby="days-title">
      <thead><tr><th scope="col">${waste.day}</th><th scope="col">${waste.material}</th><th scope="col">${waste.how}</th></tr></thead>
      <tbody>${waste.schedule.map(([day, name, key]) => {
        const bin = waste.bins[key];
        return `<tr data-day="${day}">
          <th scope="row">${name}<span class="next" hidden>${waste.next}</span></th>
          <td><span class="material"><i class="swatch ${key}"></i>${bin.name}</span></td>
          <td>${bin.putOut}</td>
        </tr>`;
      }).join("")}</tbody>
    </table>
    <p class="return">${waste.returnBins}</p>
  </section>`;
}

function collectionPoint(waste) {
  return `<section class="point" id="where" aria-labelledby="point-title">
    <h2 id="point-title">${waste.where}</h2>
    <a class="photo" href="assets/collection-point.webp" aria-label="${waste.enlarge}">
      <img src="assets/collection-point.webp" width="1250" height="703" alt="${waste.photo}">
      ${icon("pin")}${icon("zoom")}
    </a>
    <h3>${waste.location}</h3>
    <p>${waste.landmark}</p>
  </section>`;
}

function binGuide({ waste, message }, contact) {
  return `<section id="sorting" aria-labelledby="sorting-title">
    <h2 id="sorting-title">${waste.sort}</h2>
    <div class="bin-locations">
      <p>${icon("house")}${waste.kitchen}</p>
      <p>${icon("dustbin")}${waste.outside}</p>
    </div>
    <aside id="junker" aria-labelledby="junker-title">
      <p><strong id="junker-title">${waste.junker.title}</strong> · ${waste.junker.tip}</p>
      <div>${waste.junker.stores.map(([name, url]) =>
        `<a href="${url}" aria-label="${name} · ${waste.junker.title}">${name} ${icon("external")}</a>`
      ).join("")}</div>
    </aside>
    <label class="find-item">
      ${icon("search")}<span class="visually-hidden">${waste.search}</span>
      <input type="search" placeholder="${waste.example}" autocomplete="off">
    </label>
    <p class="visually-hidden" role="status"></p>
    <p class="search-help" hidden><span></span> <a href="${contact}">${message}</a></p>
    <div id="bins">${Object.entries(waste.bins).map(([key, bin]) => `
      <details id="${key}" class="bin ${key}">
        <summary>
          ${icon("dustbin")}
          <span><strong>${bin.name}</strong>${bin.name === bin.label ? "" : `<small lang="it">${bin.label}</small>`}</span>
          <span class="method">${bin.putOut}</span>
          ${icon("chevron")}
        </summary>
        <div class="body">
          <p><b class="yes">${waste.yes}</b> <span data-field="yes">${bin.yes}</span></p>
          <p><b class="no">${waste.no}</b> <span data-field="no">${bin.no}</span></p>
          ${bin.note ? `<p class="tip" data-field="note">${bin.note}</p>` : ""}
        </div>
      </details>`).join("")}
    </div>
    <aside class="special">
      <h3>${waste.special}</h3>
      <p>${waste.specialNote}</p>
      <a class="map" href="${contact}">${icon("whatsapp")} ${message}</a>
    </aside>
  </section>`;
}

// Search the guide itself. Show positive matches first, and never turn an
// exclusion (e.g. Pyrex in the glass section) into a disposal recommendation.
function setupSearch(waste) {
  const input = $(".find-item input");
  const bins = [...document.querySelectorAll("details.bin")];
  const help = $(".search-help");
  const fold = text => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  input.oninput = () => {
    const query = fold(input.value.trim());
    const includes = text => fold(text).includes(query);
    const accepted = bins.filter(({id}) => {
      const bin = waste.bins[id];
      return [bin.name, bin.label, bin.yes].some(includes);
    });
    let count = 0;
    let excluded = 0;
    for (const item of bins) {
      const bin = waste.bins[item.id];
      const negative = includes(bin.no);
      item.hidden = accepted.length ? !accepted.includes(item) : !negative && !includes(bin.note || "");
      item.open = !!query && !item.hidden;
      if (!item.hidden) count++;
      if (!item.hidden && negative && !accepted.length) excluded++;
      for (const el of item.querySelectorAll("[data-field]")) {
        const text = bin[el.dataset.field];
        const start = fold(text).indexOf(query);
        el.textContent = text;
        if (!query || start < 0) continue;
        const match = document.createElement("mark");
        match.textContent = text.slice(start, start + query.length);
        el.replaceChildren(text.slice(0, start), match, text.slice(start + query.length));
      }
    }
    const special = includes(waste.special);
    $(".special").hidden = !special;
    const matches = count + Number(special);
    const warning = !matches ? waste.noResults : excluded === matches ? waste.excluded : "";
    help.hidden = !warning;
    help.querySelector("span").textContent = warning;
    $('#sorting [role="status"]').textContent = query ? warning || waste.matches(matches) : "";
  };
}

startGuide((data, tel, contact) => {
  const { property, waste } = data;
  const home = guideLink("index.html");
  document.title = waste.title + " · " + property.name;
  $(".brand").href = home;
  const openBins = [...document.querySelectorAll("details.bin[open]")].map(el => el.id);
  $("#recycling").innerHTML = `
    <a class="return-link" href="${home}">${icon("arrow")} ${waste.guide}</a>
    <div class="page-title"><h1>${waste.title}</h1><span>${waste.service}</span></div>
    <nav class="jump" aria-label="${waste.title}">
      <a href="#days">${waste.days}</a>
      <a href="#where">${waste.where}</a>
      <a href="#sorting">${waste.sorting}</a>
    </nav>
    <div class="collection">${collectionTable(waste)}${collectionPoint(waste)}</div>
    <div class="housekeeping">
      <p>${waste.hosts}</p>
      <p><strong>${waste.checkout}</strong> · ${waste.leftovers}</p>
    </div>
    ${binGuide(data, contact)}
    <a class="return-link" href="${home}">${icon("arrow")} ${waste.guide}</a>`;
  for (const key of openBins) document.getElementById(key).open = true;
  setupSearch(waste);
});
