// Report page: checking and saving the form

const requiredFields = {
  "report-type": "Please choose whether the item is lost or found.",
  "item-name": "Please enter the item name.",
  "item-category": "Please choose a category.",
  "item-date": "Please select the date.",
  "item-location": "Please enter the location.",
  "item-description": "Please describe the item.",
  "contact-name": "Please enter your name.",
  "contact-info": "Please enter a contact method."
};

// Today's date as YYYY-MM-DD in local time, used to block future dates in the date picker
function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// The form turns pink for lost and yellow for found (see css/pages/report.css)
function updateFormColour() {
  const form = document.getElementById("report-form");
  const type = getValue("report-type");
  form.classList.toggle("form-lost", type === "Lost");
  form.classList.toggle("form-found", type === "Found");
}

// Shows an error under a field. An empty message clears the error.
function setError(id, message) {
  const field = document.getElementById(id);
  const hasError = message !== "";
  field.parentElement.querySelector(".field-error").textContent = message;
  field.classList.toggle("input-invalid", hasError);
  field.setAttribute("aria-invalid", hasError);
}

function checkForm() {
  let isValid = true;

  for (const id in requiredFields) {
    const isEmpty = getValue(id) === "";
    setError(id, isEmpty ? requiredFields[id] : "");
    if (isEmpty) isValid = false;
  }

  // A date is in the future if its midnight, in local time, has not happened yet
  const date = getValue("item-date");
  if (date) {
    const [year, month, day] = date.split("-").map(Number);
    if (new Date(year, month - 1, day) > new Date()) {
      setError("item-date", "Please choose today or an earlier date.");
      isValid = false;
    }
  }

  return isValid;
}

// type is "error" or "success"
function showMessage(type, message) {
  const box = document.getElementById("form-message");
  box.className = "form-message " + type;
  box.innerHTML = message;
  box.scrollIntoView();
}

function submitReport(event) {
  event.preventDefault(); // stops the page from reloading

  if (!checkForm()) {
    showMessage("error", "Some details are missing or need changing. Check the fields marked below.");
    document.querySelector(".input-invalid").focus();
    return;
  }

  const report = {
    id: Date.now(),
    type: getValue("report-type"),
    name: getValue("item-name"),
    category: getValue("item-category"),
    date: getValue("item-date"),
    location: getValue("item-location"),
    description: getValue("item-description"),
    contactName: getValue("contact-name"),
    contactInfo: getValue("contact-info"),
    imageData: photoData
  };

  try {
    saveList(REPORTS_KEY, [report, ...readList(REPORTS_KEY)]);
  } catch {
    showMessage("error", "Your browser could not save this report. Its storage may be full, so try a smaller photo or no photo.");
    return;
  }

  document.getElementById("report-form").reset();
  removePhoto();
  updateFormColour();
  showMessage("success", `Report saved in this browser. <a href="browse.html">See it on the board</a>`);
}

function setupReportPage() {
  document.getElementById("item-date").max = getTodayDate();
  document.getElementById("report-type").addEventListener("change", updateFormColour);
  document.getElementById("item-image").addEventListener("change", choosePhoto);
  document.getElementById("remove-image").addEventListener("click", removePhoto);
  document.getElementById("report-form").addEventListener("submit", submitReport);

  chooseTypeFromLink("report-type");
  updateFormColour();
}

setupReportPage();
