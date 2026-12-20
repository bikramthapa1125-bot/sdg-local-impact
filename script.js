// SDG 3 Local Impact Site: health places near me
// Only plain JavaScript (ES6+). No libraries.

// ---------- Constants ----------
const DATA_URL = "data.json";
const STORAGE_FAVOURITES = "sdg-favourites";
const STORAGE_USER_RECORDS = "sdg-user-records";
const TYPES = ["Pharmacy", "Clinic", "Health post", "Hospital"];
const FIELD_NAMES = ["name", "area", "type", "hours", "distance", "date"];

// ---------- State ----------
// One object holds everything the page needs to know.
const state = {
  records: [],
  search: "",
  category: "all",
  sort: "default",
};
let favourites = new Set();

// ---------- DOM references ----------
const els = {
  search: document.getElementById("search"),
  category: document.getElementById("category"),
  sort: document.getElementById("sort"),
  summary: document.getElementById("summary"),
  message: document.getElementById("message"),
  cards: document.getElementById("cards"),
  favCards: document.getElementById("fav-cards"),
  favMessage: document.getElementById("fav-message"),
  favTitle: document.getElementById("fav-title"),
  notice: document.getElementById("sample-notice"),
  form: document.getElementById("report-form"),
  formStatus: document.getElementById("form-status"),
  fName: document.getElementById("f-name"),
  fArea: document.getElementById("f-area"),
  fType: document.getElementById("f-type"),
  fHours: document.getElementById("f-hours"),
  fDistance: document.getElementById("f-distance"),
  fDate: document.getElementById("f-date"),
  fSaturday: document.getElementById("f-saturday"),
};

// ---------- Small helpers ----------
// Keep text safe before putting it inside HTML.
const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));

// Today as YYYY-MM-DD in the local time zone.
const todayString = () => new Date().toLocaleDateString("en-CA");

// localStorage can be blocked or full, so every access is wrapped in try/catch.
const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage is blocked or full. The page still works, it just will not remember.
  }
};

// ---------- Loading data ----------
const loadRecords = async () => {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Could not load ${DATA_URL} (HTTP ${response.status})`);
  }
  return response.json();
};

const getUserRecords = () => readStorage(STORAGE_USER_RECORDS, []);

// ---------- Building cards ----------
const cardTemplate = (record) => {
  const { id, name, area, type, openHours, openSaturday, distanceKm, lastChecked, userAdded } = record;
  const isFavourite = favourites.has(String(id));
  const safeName = escapeHtml(name);

  return `
    <article class="card" data-id="${escapeHtml(id)}">
      <header class="card-head">
        <h3>${safeName}</h3>
        <div class="badges">
          <span class="badge">${escapeHtml(type)}</span>
          ${userAdded ? '<span class="badge badge-user">Added by you</span>' : ""}
        </div>
      </header>
      <dl class="facts">
        <div><dt>Area</dt><dd>${escapeHtml(area)}</dd></div>
        <div><dt>Open hours</dt><dd>${escapeHtml(openHours)}</dd></div>
        <div><dt>Open on Saturday</dt><dd>${openSaturday ? "Yes" : "No"}</dd></div>
        <div><dt>Distance</dt><dd>${Number(distanceKm).toFixed(1)} km</dd></div>
        <div><dt>Last checked</dt><dd>${escapeHtml(lastChecked)}</dd></div>
      </dl>
      <button type="button" class="fav-btn" data-action="favourite" aria-pressed="${isFavourite}">
        <span aria-hidden="true">${isFavourite ? "\u2605" : "\u2606"}</span> Favourite<span class="visually-hidden">: ${safeName}</span>
      </button>
    </article>
  `;
};

// ---------- Search, filter and sort ----------
const matchesSearch = (record, term) =>
  [record.name, record.type, record.openHours, record.area]
    .join(" ")
    .toLowerCase()
    .includes(term);

const getVisibleRecords = () => {
  const term = state.search.trim().toLowerCase();

  const filtered = state.records
    .filter((record) => state.category === "all" || record.type === state.category)
    .filter((record) => matchesSearch(record, term));

  // Copy with [...filtered] so sorting does not change the original order.
  if (state.sort === "near") {
    return [...filtered].sort((a, b) => a.distanceKm - b.distanceKm);
  }
  if (state.sort === "far") {
    return [...filtered].sort((a, b) => b.distanceKm - a.distanceKm);
  }
   if (state.sort === "name-az") {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (state.sort === "name-za") {
    return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  }
  return filtered;
};

// ---------- Summary panel (uses reduce) ----------
const summarise = (list) =>
  list.reduce(
    (totals, record) => ({
      count: totals.count + 1,
      totalKm: totals.totalKm + Number(record.distanceKm),
      openSaturday: totals.openSaturday + (record.openSaturday ? 1 : 0),
      favourites: totals.favourites + (favourites.has(String(record.id)) ? 1 : 0),
    }),
    { count: 0, totalKm: 0, openSaturday: 0, favourites: 0 }
  );

const statTemplate = (value, label) =>
  `<div class="stat"><span class="stat-value">${value}</span><span class="stat-label">${label}</span></div>`;

const renderSummary = (visible) => {
  const { count, totalKm, openSaturday, favourites: favCount } = summarise(visible);
  const average = count > 0 ? `${(totalKm / count).toFixed(1)} km` : "-";

  els.summary.innerHTML = [
    statTemplate(`${count} of ${state.records.length}`, "places shown"),
    statTemplate(`${openSaturday} of ${count}`, "open on Saturday"),
    statTemplate(average, "average distance"),
    statTemplate(favCount, "favourites shown"),
  ].join("");
};

// ---------- Rendering ----------
// The Favourites section shows every saved place, whatever the search or filter is.
const renderFavourites = () => {
  const saved = state.records.filter((record) => favourites.has(String(record.id)));
  els.favCards.innerHTML = saved.map(cardTemplate).join("");
  els.favMessage.textContent =
    saved.length === 0
      ? "You have no favourites yet. Press the Favourite button on a place and it will appear here."
      : `You have ${saved.length} favourite${saved.length === 1 ? "" : "s"}.`;
};

const render = () => {
  const visible = getVisibleRecords();
  els.cards.innerHTML = visible.map(cardTemplate).join("");
  renderSummary(visible);
  renderFavourites();

  els.message.classList.remove("is-error");
  els.message.textContent =
    visible.length === 0
      ? "No places match your search. Try a different word, or choose All types."
      : "";
};

const showLoadError = (error) => {
  els.cards.innerHTML = "";
  els.favCards.innerHTML = "";
  els.favMessage.textContent = "";
  els.summary.innerHTML = "";
  els.message.classList.add("is-error");
  els.message.textContent =
    "Sorry, the list of places could not be loaded. Please check your connection and refresh the page. " +
    "(If you opened index.html by double-clicking it, use a local server such as VS Code Live Server.)";
  console.error(error);
};

// ---------- Favourites ----------
const toggleFavourite = (id, container) => {
  if (favourites.has(id)) {
    favourites.delete(id);
  } else {
    favourites.add(id);
  }
  writeStorage(STORAGE_FAVOURITES, [...favourites]);
  render();

  // render() rebuilds the cards, so give keyboard focus back to the same button.
  // If the card was removed from the Favourites section, focus that section's heading instead.
  const button = container.querySelector(`[data-id="${id}"] [data-action="favourite"]`);
  if (button) {
    button.focus();
  } else if (container === els.favCards) {
    els.favTitle.focus();
  }
};

// ONE listener on each container handles clicks for every card inside it (event delegation).
const handleCardClick = (event) => {
  const button = event.target.closest('[data-action="favourite"]');
  if (!button) return;
  const card = button.closest(".card");
  toggleFavourite(card.dataset.id, event.currentTarget);
};

// ---------- Form validation ----------
const validateForm = (values) => {
  const errors = {};

  if (values.name.trim().length < 3) {
    errors.name = "Enter the place name (at least 3 characters).";
  }

  if (values.area.trim().length < 3) {
    errors.area = "Enter the area or tole (at least 3 characters).";
  }

  if (!TYPES.includes(values.type)) {
    errors.type = "Please choose a type of place.";
  }

  if (values.openHours.trim().length < 3) {
    errors.hours = "Enter the opening hours, for example 7 am - 8 pm.";
  }

  const distance = Number(values.distanceKm);
  if (values.distanceKm === "" || Number.isNaN(distance) || distance < 0 || distance > 50) {
    errors.distance = "Distance must be a number from 0 to 50 km.";
  }

  if (!values.lastChecked) {
    errors.date = "Choose the date you checked this place.";
  } else if (values.lastChecked > todayString()) {
    errors.date = "The date cannot be in the future.";
  }

  return errors;
};

const fieldInputs = {
  name: els.fName,
  area: els.fArea,
  type: els.fType,
  hours: els.fHours,
  distance: els.fDistance,
  date: els.fDate,
};

// Show or clear the error message next to each field.
const showErrors = (errors) => {
  FIELD_NAMES.forEach((field) => {
    const message = errors[field] || "";
    document.getElementById(`err-${field}`).textContent = message;
    fieldInputs[field].setAttribute("aria-invalid", message ? "true" : "false");
  });
};

const handleFormSubmit = (event) => {
  event.preventDefault();

  const values = {
    name: els.fName.value,
    area: els.fArea.value,
    type: els.fType.value,
    openHours: els.fHours.value,
    distanceKm: els.fDistance.value,
    lastChecked: els.fDate.value,
  };

  const errors = validateForm(values);
  showErrors(errors);

  const firstProblem = FIELD_NAMES.find((field) => errors[field]);
  if (firstProblem) {
    els.formStatus.textContent = "Please fix the errors shown above and try again.";
    fieldInputs[firstProblem].focus();
    return;
  }

  const newRecord = {
    id: `u-${Date.now()}`,
    name: values.name.trim(),
    area: values.area.trim(),
    type: values.type,
    openHours: values.openHours.trim(),
    openSaturday: els.fSaturday.checked,
    distanceKm: Number(values.distanceKm),
    lastChecked: values.lastChecked,
    userAdded: true,
  };

  state.records.push(newRecord);
  writeStorage(STORAGE_USER_RECORDS, [...getUserRecords(), newRecord]);
  render();

  els.form.reset();
  els.formStatus.textContent = `Thank you! "${newRecord.name}" was added to the list.`;
};

// ---------- Setting up the controls ----------
const fillSelects = () => {
  els.category.innerHTML =
    '<option value="all">All types</option>' +
    TYPES.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("");

  els.fType.innerHTML =
    '<option value="">Choose a type</option>' +
    TYPES.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("");

  els.fDate.max = todayString();
};

const bindEvents = () => {
  els.search.addEventListener("input", (event) => {
    state.search = event.target.value;
    render();
  });

  els.category.addEventListener("change", (event) => {
    state.category = event.target.value;
    render();
  });

  els.sort.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });

  els.cards.addEventListener("click", handleCardClick);
  els.favCards.addEventListener("click", handleCardClick);
  els.form.addEventListener("submit", handleFormSubmit);
};

// ---------- Start ----------
const init = async () => {
  fillSelects();
  favourites = new Set(readStorage(STORAGE_FAVOURITES, []).map(String));

  try {
    const baseRecords = await loadRecords();
    state.records = [...baseRecords, ...getUserRecords()];
  } catch (error) {
    showLoadError(error);
    return;
  }

  // Show the sample-data notice only while sample rows are still in data.json.
  els.notice.hidden = !state.records.some((record) => record.placeholder);

  bindEvents();
  render();
};

init();