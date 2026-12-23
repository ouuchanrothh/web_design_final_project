// Saves lists in the browser with localStorage

const REPORTS_KEY = "campusFindReports";
const RETURNED_KEY = "campusFindReturnedItems";

// localStorage only stores text, so lists are changed to text and back with JSON.
function readList(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}
