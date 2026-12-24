// The example reports, and the function that gets every report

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
    imageUrl: "../images/water.bottle.jpg"
  },
  {
    id: 2,
    type: "Lost",
    name: "Black wireless headphones",
    category: "Electronics",
    location: "Computer Lab 2",
    date: "2026-12-17",
    description: "Over-ear, black, with stickers on both ear cups.",
    contactName: "CampusFind demo",
    contactInfo: "Please contact the campus office.",
    imageUrl: "../images/headphones.jpg"
  },
  {
    id: 3,
    type: "Found",
    name: "A green book",
    category: "Books & Stationery",
    location: "Student lounge",
    date: "2026-12-16",
    description: "The Let Them Theory by Mel Robbins, left on a table in the lounge.",
    contactName: "CampusFind demo",
    contactInfo: "Please ask at the student support desk.",
    imageUrl: "../images/Book.jpg"
  },
  {
    id: 4,
    type: "Lost",
    name: "Grey pouch",
    category: "Bags",
    location: "Room A-203",
    date: "2026-12-15",
    description: "Small silver-grey wallet with star charms on a clip.",
    contactName: "CampusFind demo",
    contactInfo: "Please contact the campus office.",
    imageUrl: "../images/grey.pouch.jpg"
  },
  {
    id: 5,
    type: "Found",
    name: "Silver keychain",
    category: "Accessories",
    location: "Main entrance",
    date: "2026-12-14",
    description: "Star-shaped clip with a dice, an 8-ball and small silver charms.",
    contactName: "CampusFind demo",
    contactInfo: "Please ask at the reception desk.",
    imageUrl: "../images/Charms.jpg"
  },
  {
    id: 6,
    type: "Lost",
    name: "Charger",
    category: "Electronics",
    location: "Cafeteria",
    date: "2026-12-13",
    description: "White plug with cherry and flower stickers, and a coiled cable.",
    contactName: "CampusFind demo",
    contactInfo: "Please contact the campus office.",
    imageUrl: "../images/chrager.jpg"
  }
];

// All reports, newest first. Each one also gets returned: true or false
function getReports() {
  const allReports = [...readList(REPORTS_KEY), ...starterItems];
  const returnedIds = readList(RETURNED_KEY);
  return allReports.map(item => ({ ...item, returned: returnedIds.includes(item.id) }));
}
