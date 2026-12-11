const searchInput = document.querySelector("#car-search");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const carRows = [...document.querySelectorAll("#car-list tr[data-status]")];
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const tableFooterCount = document.querySelector("#table-footer-count");
const sortButton = document.querySelector("#sort-price");
let activeFilter = "all";
let ascendingPrice = false;

function updateInventory() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const matchingRows = carRows.filter((row) => {
    const matchesSearch = `${row.dataset.brand} ${row.dataset.model}`
      .toLocaleLowerCase("fr")
      .includes(query);
    const matchesFilter = activeFilter === "all" || row.dataset.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  carRows.forEach((row) => {
    row.hidden = !matchingRows.includes(row);
  });
  emptyState.hidden = matchingRows.length !== 0;

  const count = matchingRows.length;
  resultCount.textContent = `${count} ${count === 1 ? "véhicule" : "véhicules"}`;
  tableFooterCount.textContent = `Affichage de ${count} véhicule${count === 1 ? "" : "s"} sur 24`;
}

searchInput.addEventListener("input", updateInventory);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateInventory();
  });
});

sortButton.addEventListener("click", () => {
  ascendingPrice = !ascendingPrice;
  const sortedRows = [...carRows].sort((a, b) => {
    const difference = Number(a.dataset.price) - Number(b.dataset.price);
    return ascendingPrice ? difference : -difference;
  });

  sortedRows.forEach((row) => emptyState.before(row));
  sortButton.setAttribute(
    "aria-label",
    `Trier par prix ${ascendingPrice ? "décroissant" : "croissant"}`,
  );
  updateInventory();
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();
    searchInput.focus();
  }
});

const todayLabel = document.querySelector("#today-label");
const currentDate = new Date();
todayLabel.textContent = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(currentDate);
document.querySelector("#welcome-date").textContent = new Intl.DateTimeFormat(
  "fr-FR",
  { weekday: "long", day: "numeric", month: "long" },
)
  .format(currentDate)
  .toLocaleUpperCase("fr");
