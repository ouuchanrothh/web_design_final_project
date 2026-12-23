// Home page: the three newest reports

function showHomeItems() {
  const newest = getReports().slice(0, 3);
  document.getElementById("home-items").innerHTML = newest.map(item => createItemCard(item, false)).join("");
}

showHomeItems();
