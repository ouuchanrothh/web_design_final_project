// Small functions used on more than one page

function getValue(id) {
  return document.getElementById(id).value.trim();
}

// Links such as browse.html?type=Found choose lost or found straight away
function chooseTypeFromLink(selectId) {
  const type = new URLSearchParams(location.search).get("type");
  if (type === "Lost" || type === "Found") {
    document.getElementById(selectId).value = type;
  }
}
