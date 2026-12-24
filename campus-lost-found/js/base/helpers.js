function getValue(id) {
  return document.getElementById(id).value.trim();
}

function chooseTypeFromLink(selectId) {
  const type = new URLSearchParams(location.search).get("type");
  if (type === "Lost" || type === "Found") {
    document.getElementById(selectId).value = type;
  }
}
