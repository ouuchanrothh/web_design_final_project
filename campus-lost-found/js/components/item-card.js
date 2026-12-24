// Creates the HTML for one item card (see css/components/items.css)

// Makes typed text safe to put in the page
function escapeHTML(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Changes 2026-12-18 to 18 Dec 2026
function formatDate(date) {
  const options = { day: "numeric", month: "short", year: "numeric" };
  return new Date(date + "T00:00").toLocaleDateString("en-GB", options);
}

function createItemCard(item, showReturnButton) {
  const photo = item.imageData || item.imageUrl;

  let photoHTML = `<div class="item-photo item-no-photo">No photo added</div>`;
  if (photo) {
    photoHTML = `<img class="item-photo" src="${photo}" alt="Photo of ${escapeHTML(item.name)}" loading="lazy">`;
  }

  // A returned item shows a tick. If it is not returned yet, its owner sees the button.
  let returnHTML = "";
  if (item.returned) {
    returnHTML = `
      <p class="item-returned">
        <svg class="item-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12l4 4 8-8"/></svg>
        Returned
      </p>`;
  } else if (showReturnButton) {
    returnHTML = `<button class="button button-outline" type="button" data-id="${item.id}">Mark as returned</button>`;
  }

  return `
    <article class="item ${item.type === "Lost" ? "item-lost" : "item-found"}">
      ${photoHTML}
      <div class="item-body">
        <div class="item-top">
          <span class="item-status">${escapeHTML(item.type)}</span>
          <span>${formatDate(item.date)}</span>
        </div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <p class="item-detail"><strong>Where:</strong> ${escapeHTML(item.location)}</p>
        <p class="item-detail"><strong>Category:</strong> ${escapeHTML(item.category)}</p>
        <p class="item-detail"><strong>Contact:</strong> ${escapeHTML(item.contactName)}<br>${escapeHTML(item.contactInfo)}</p>
        ${returnHTML}
      </div>
    </article>`;
}
