const REPORTS_KEY = "campusFindReports";
const RETURNED_KEY = "campusFindReturnedItems";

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
