// CampusFind front-end demo. Reports are saved in this browser with localStorage.
const STORAGE_KEY = "campusFindReports";
const RETURNED_KEY = "campusFindReturnedItems";

function getReturnedIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(RETURNED_KEY) || "[]");
    return Array.isArray(ids) ? ids : [];
  } catch { return []; }
}

function markItemReturned(itemId) {
  if (!window.confirm("Has this item been safely returned to its owner? It will be removed from active listings.")) return;
  const ids = getReturnedIds();
  if (!ids.includes(itemId)) ids.push(itemId);
  localStorage.setItem(RETURNED_KEY, JSON.stringify(ids));
  renderHomeItems();
  renderBrowseItems();
}


const starterItems = [
  {
    id: 1,
    type: "Found",
    name: "Black water bottle",
    category: "Other",
    location: "Library, ground floor",
    date: "2026-12-18",
    description: "A black reusable bottle left near the reading tables.",
    contactName: "CampusFind demo",
    contactInfo: "Please ask at the library desk.",
    icon: "🧴",
    imageUrl: "/images/water.bottle.jpg"
  },
  {
    id: 2,
    type: "Lost",
    name: "Black wireless headphones",
    category: "Electronics",
    location: "Computer Lab 2",
    date: "2026-12-17",
    description: "Small black headphones.",
    contactName: "CampusFind demo",
    contactInfo: "Please contact the campus office.",
    icon: "🎧",
    imageUrl: "/images/headphones.jpg"
  },
  {
    id: 3,
    type: "Found",
    name: "A green book",
    category: "Books & Stationery",
    location: "Student lounge",
    date: "2026-12-16",
    description: "A green notebook was found on a table in the lounge.",
    contactName: "CampusFind demo",
    contactInfo: "Please ask at the student support desk.",
    icon: "📗",
    imageUrl: "/images/Book.jpg"
  },
  {
    id: 4,
    type: "Lost",
    name: "Grey pouch",
    category: "Bags",
    location: "Room A-203",
    date: "2026-12-15",
    description: "A grey fabric laptop sleeve, medium size.",
    contactName: "CampusFind demo",
    contactInfo: "Please contact the campus office.",
    icon: "💼",
    imageUrl: "/images/grey.pouch.jpg"
  },
  {
    id: 5,
    type: "Found",
    name: "Silver keychain",
    category: "Accessories",
    location: "Main entrance",
    date: "2026-12-14",
    description: "A small silver keychain with two keys.",
    contactName: "CampusFind demo",
    contactInfo: "Please ask at the reception desk.",
    icon: "🔑",
    imageUrl: "/images/Charms.jpg"
  },
  {
    id: 6,
    type: "Lost",
    name: "Charger",
    category: "Electronics",
    location: "Cafeteria",
    date: "2026-12-13",
    description: "A charger reported missing in the cafeteria.",
    contactName: "CampusFind demo",
    contactInfo: "Please contact the campus office.",
    icon: "🔌",
    imageUrl: "/images/chrager.jpg"
  }
];

function getReports() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const reports = Array.isArray(saved) ? [...saved, ...starterItems] : starterItems;
    const returnedIds = getReturnedIds();
    return reports.filter(item => !returnedIds.includes(item.id));
  } catch (error) {
    console.warn("Could not read saved reports:", error);
    return starterItems;
  }
}

function saveReport(report) {
  // Keep user-submitted reports separate from the example reports.
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  current.unshift(report);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function itemIcon(category) {
  const icons = {
    "Electronics": "🎧",
    "Bags": "🎒",
    "Books & Stationery": "📚",
    "Accessories": "🔑",
    "Other": "📦"
  };
  return icons[category] || "📦";
}

function createItemCard(item, allowReturn = false) {
  const badgeClass = item.type === "Lost" ? "badge-lost" : "badge-found";
  const safeName = escapeHTML(item.name);
  const safeLocation = escapeHTML(item.location);
  const safeDate = escapeHTML(item.date);
  const safeCategory = escapeHTML(item.category);
  const safeDescription = escapeHTML(item.description);
  const icon = item.icon || itemIcon(item.category);
  const photoSource = item.imageData || item.imageUrl;
  const photo = photoSource
    ? `<img class="item-photo" src="${photoSource}" alt="Photo of ${safeName}" loading="lazy">`
    : `<div class="item-card-top" aria-hidden="true">${icon}</div>`;
  return `
    <article class="item-card">
      ${photo}
      <div class="item-card-body">
        <div class="item-badges"><span class="badge ${badgeClass}">${escapeHTML(item.type)}</span><span class="badge badge-category">${safeCategory}</span></div>
        <h3>${safeName}</h3>
        <p class="item-meta">📍 ${safeLocation} · ${safeDate}</p>
        <p class="item-description">${safeDescription}</p>
        <p class="item-meta">Contact: ${escapeHTML(item.contactName)}</p>
        ${allowReturn ? `<button class="btn btn-returned" type="button" data-return-item="${item.id}">Mark as Returned</button>` : ""}
      </div>
    </article>`;
}

function renderHomeItems() {
  const container = document.getElementById("home-items");
  if (!container) return;
  const items = getReports().slice(0, 3);
  container.innerHTML = items.map(createItemCard).join("");
}

function renderBrowseItems() {
  const container = document.getElementById("browse-items");
  if (!container) return;
  const search = document.getElementById("search-input");
  const typeFilter = document.getElementById("type-filter");
  const categoryFilter = document.getElementById("category-filter");
  const count = document.getElementById("results-count");

  function updateList() {
    const keyword = search.value.trim().toLowerCase();
    const type = typeFilter.value;
    const category = categoryFilter.value;
    const filtered = getReports().filter(item => {
      const searchable = `${item.name} ${item.description} ${item.location} ${item.category}`.toLowerCase();
      return searchable.includes(keyword)
        && (type === "all" || item.type === type)
        && (category === "all" || item.category === category);
    });
    count.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
    container.innerHTML = filtered.length
      ? filtered.map(item => createItemCard(item, true)).join("")
      : '<p class="empty-state">No matching items found. Try another search or submit a new report.</p>';
  }
  container.onclick = event => {
    const button = event.target.closest("[data-return-item]");
    if (!button) return;
    const itemId = Number(button.dataset.returnItem);
    if (!Number.isNaN(itemId)) markItemReturned(itemId);
  };
  search.oninput = updateList;
  typeFilter.onchange = updateList;
  categoryFilter.onchange = updateList;
  updateList();
}

function setupReportForm() {
  const form = document.getElementById("report-form");
  if (!form) return;

  const imageInput = document.getElementById("item-image");
  const imagePreviewWrap = document.getElementById("image-preview-wrap");
  const imagePreview = document.getElementById("image-preview");
  const imageError = document.getElementById("image-error");
  const removeImageButton = document.getElementById("remove-image");
  let selectedImageData = "";

  imageInput.addEventListener("change", () => {
    imageError.textContent = "";
    const file = imageInput.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      imageError.textContent = "Please choose an image file.";
      imageInput.value = "";
      selectedImageData = "";
      imagePreviewWrap.hidden = true;
      return;
    }
    if (file.size > 1024 * 1024) {
      imageError.textContent = "Please choose an image smaller than 1 MB.";
      imageInput.value = "";
      selectedImageData = "";
      imagePreviewWrap.hidden = true;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      selectedImageData = reader.result;
      imagePreview.src = selectedImageData;
      imagePreviewWrap.hidden = false;
    };
    reader.onerror = () => {
      imageError.textContent = "The image could not be read. Please try another file.";
    };
    reader.readAsDataURL(file);
  });

  removeImageButton.addEventListener("click", () => {
    imageInput.value = "";
    selectedImageData = "";
    imagePreview.src = "";
    imagePreviewWrap.hidden = true;
    imageError.textContent = "";
  });

  const fields = [
    ["report-type", "type-error", "Please choose whether the item is lost or found."],
    ["item-name", "name-error", "Please enter the item name."],
    ["item-category", "category-error", "Please choose a category."],
    ["item-date", "date-error", "Please select the date."],
    ["item-location", "location-error", "Please enter the location."],
    ["item-description", "description-error", "Please describe the item."],
    ["contact-name", "contact-name-error", "Please enter your name."],
    ["contact-info", "contact-error", "Please enter a contact method."]
  ];

  form.addEventListener("submit", event => {
    event.preventDefault();
    let isValid = true;
    fields.forEach(([fieldId, errorId, message]) => {
      const field = document.getElementById(fieldId);
      const error = document.getElementById(errorId);
      const value = field.value.trim();
      error.textContent = "";
      field.removeAttribute("aria-invalid");
      if (!value) {
        error.textContent = message;
        field.setAttribute("aria-invalid", "true");
        isValid = false;
      }
    });

    const dateValue = document.getElementById("item-date").value;
    if (dateValue && dateValue > new Date().toISOString().slice(0, 10)) {
      document.getElementById("date-error").textContent = "Please choose today or an earlier date.";
      document.getElementById("item-date").setAttribute("aria-invalid", "true");
      isValid = false;
    }

    const messageBox = document.getElementById("form-message");
    if (!isValid) {
      messageBox.className = "form-message error";
      messageBox.textContent = "Please check the highlighted fields and try again.";
      return;
    }

    const report = {
      id: Date.now(),
      type: document.getElementById("report-type").value,
      name: document.getElementById("item-name").value.trim(),
      category: document.getElementById("item-category").value,
      date: dateValue,
      location: document.getElementById("item-location").value.trim(),
      description: document.getElementById("item-description").value.trim(),
      contactName: document.getElementById("contact-name").value.trim(),
      contactInfo: document.getElementById("contact-info").value.trim(),
      icon: itemIcon(document.getElementById("item-category").value),
      imageData: selectedImageData
    };

    try {
      saveReport(report);
      form.reset();
      selectedImageData = "";
      imagePreview.src = "";
      imagePreviewWrap.hidden = true;
      imageError.textContent = "";
      messageBox.className = "form-message success";
      messageBox.textContent = "Your report has been saved in this browser. You can find it on the Browse Items page.";
      window.scrollTo({ top: messageBox.getBoundingClientRect().top + window.scrollY - 110, behavior: "smooth" });
    } catch (error) {
      messageBox.className = "form-message error";
      messageBox.textContent = "Your browser could not save this report. Please check your browser storage settings.";
      console.error("Could not save report:", error);
    }
  });
}

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    toggle.textContent = isOpen ? "×" : "☰";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  renderHomeItems();
  renderBrowseItems();
  setupReportForm();
});
