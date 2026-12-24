// Browse page: search, filters and returned items

function showBrowseItems() {
  const keyword = getValue("search-input").toLowerCase();
  const type = getValue("type-filter");
  const category = getValue("category-filter");

  const matches = getReports().filter((item) => {
    const text =
      `${item.name} ${item.description} ${item.location} ${item.category}`.toLowerCase();
    return (
      text.includes(keyword) &&
      (type === "all" || item.type === type) &&
      (category === "all" || item.category === category)
    );
  });

  document.getElementById("results-count").textContent =
    `Showing ${matches.length} ${matches.length === 1 ? "item" : "items"}`;

  // Reports made in this browser are yours, so only those get the "Mark as returned" button
  const myIds = readList(REPORTS_KEY).map((report) => report.id);

  const list = document.getElementById("browse-items");
  if (matches.length > 0) {
    list.innerHTML = matches
      .map((item) => createItemCard(item, myIds.includes(item.id)))
      .join("");
  } else {
    list.innerHTML = `<p class="empty-state">Nothing matches yet. Try fewer words or another category, or <a href="report.html">report the item</a> so others can look out for it.</p>`;
  }
}

function markAsReturned(event) {
  const id = event.target.dataset.id;
  if (!id) return; // the click was not on a "Mark as returned" button

  if (
    confirm(
      "Has this item been safely returned to its owner? It will stay on the board with a tick.",
    )
  ) {
    saveList(RETURNED_KEY, [...readList(RETURNED_KEY), Number(id)]);
    showBrowseItems();
  }
}

function setupBrowsePage() {
  document
    .getElementById("search-input")
    .addEventListener("input", showBrowseItems);
  document
    .getElementById("type-filter")
    .addEventListener("change", showBrowseItems);
  document
    .getElementById("category-filter")
    .addEventListener("change", showBrowseItems);
  document
    .getElementById("browse-items")
    .addEventListener("click", markAsReturned);

  chooseTypeFromLink("type-filter");
  showBrowseItems();
}

setupBrowsePage();
