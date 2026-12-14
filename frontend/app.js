const search = document.querySelector("#search");
const input = document.querySelector("#condition");
const options = document.querySelector("#conditions");
const title = document.querySelector("#results-title");
const access = document.querySelector("#access");
const status = document.querySelector("#status");
const list = document.querySelector("#result-list");
const more = document.querySelector("#more");
const pageSize = 6;
const accessLabels = {
  rx: "Prescription",
  otc: "Over the counter",
  "rx/otc": "Rx / OTC",
};

let catalog = {};
let query = "acne";
let limit = pageSize;

function displayName(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function makeEntry(entry, condition) {
  const card = document.createElement("li");
  card.className = "card";

  const label = document.createElement("span");
  label.className = "access";
  label.textContent = accessLabels[entry.access] ?? "Availability unlisted";

  const name = document.createElement("h3");
  name.textContent = displayName(entry.name);

  const detail = document.createElement("p");
  detail.textContent = displayName(condition);

  card.append(label, name, detail);
  try {
    const url = new URL(entry.url);
    if (url.protocol === "https:" && url.hostname === "www.drugs.com") {
      const reference = document.createElement("a");
      reference.href = url.href;
      reference.textContent = "View reference ↗";
      reference.setAttribute("aria-label", "View reference for " + entry.name);
      card.append(reference);
    }
  } catch {
    // A catalog entry can omit its reference URL.
  }
  return card;
}

function render() {
  const conditions = Object.hasOwn(catalog, query)
    ? [query]
    : Object.keys(catalog).filter((condition) => condition.includes(query));
  const matches = conditions.flatMap((condition) =>
    catalog[condition]
      .filter((entry) => !access.value || entry.access.split("/").includes(access.value))
      .map((entry) => ({ entry, condition }))
  );
  title.textContent = conditions.length === 1 ? displayName(conditions[0]) : "Search results";
  status.textContent = matches.length
    ? matches.length + (matches.length === 1 ? " catalog entry" : " catalog entries")
    : conditions.length
      ? "No entries match this availability filter."
      : "No conditions found for “" + query + "”. Try a condition from the search suggestions.";
  list.replaceChildren(...matches.slice(0, limit).map(({ entry, condition }) => makeEntry(entry, condition)));
  more.hidden = matches.length <= limit;
}

function updateQuery(value) {
  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    input.setCustomValidity("Enter a condition to search.");
    input.reportValidity();
    return;
  }
  query = normalized;
  limit = pageSize;
  render();
}

async function initialize() {
  try {
    const response = await fetch("catalog.json");
    if (!response.ok) throw new Error("Catalog request failed");
    catalog = await response.json();
    for (const condition of Object.keys(catalog)) {
      const option = document.createElement("option");
      option.value = displayName(condition);
      options.append(option);
    }
  } catch {
    status.textContent = "The catalog couldn’t load. Start the local server and reload this page.";
    return;
  }

  search.addEventListener("submit", (event) => {
    event.preventDefault();
    updateQuery(input.value);
  });
  input.addEventListener("input", () => input.setCustomValidity(""));
  document.querySelectorAll("[data-query]").forEach((button) => {
    button.addEventListener("click", () => {
      input.setCustomValidity("");
      input.value = button.textContent;
      updateQuery(button.dataset.query);
    });
  });
  access.addEventListener("change", () => {
    limit = pageSize;
    render();
  });
  more.addEventListener("click", () => {
    const firstNew = limit;
    limit += pageSize;
    render();
    const card = list.children[firstNew];
    if (card) {
      card.tabIndex = -1;
      card.focus();
    }
  });
  render();
}

search.addEventListener("submit", (event) => event.preventDefault());
initialize();
