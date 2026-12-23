// Planning advice shared by Home, Destinations and the town pages.
// Crafts and manners come from docs/rajasthan-culture.md. Have a local check the routes before launch.

// A stop with a town links to its page. The others are places with no stays yet.
export const routes = [
  {
    title: "Forts and desert",
    nights: "6 nights",
    text: "Heads west, from city streets to the dunes. Best from October to March.",
    stops: [
      { name: "Jaipur", town: "jaipur", note: "2 nights. Amber Fort and the Old City" },
      { name: "Jodhpur", town: "jodhpur", note: "2 nights. Mehrangarh Fort and the blue lanes" },
      { name: "Jaisalmer", town: "jaisalmer", note: "2 nights. One in town, one near the dunes" },
    ],
  },
  {
    title: "Bazaars and lakes",
    nights: "5 nights",
    text: "Heads south, from the capital to the water. The lakes are greenest in the monsoon.",
    stops: [
      { name: "Jaipur", town: "jaipur", note: "2 nights. Bazaars and block printing" },
      { name: "Pushkar", note: "A stop on the way. The lake and its ghats" },
      { name: "Udaipur", town: "udaipur", note: "3 nights. Leave a day for Chittorgarh" },
    ],
  },
  {
    title: "Two cities, slowly",
    nights: "4 nights",
    text: "Only one move between hotels, so it suits families and shorter breaks.",
    stops: [
      { name: "Jodhpur", town: "jodhpur", note: "2 nights. The fort and old town food" },
      { name: "Udaipur", town: "udaipur", note: "2 nights. City Palace and the ghats" },
    ],
  },
];

export const crafts = [
  { name: "Block print", text: "Cloth printed by hand with carved wooden blocks.", where: "Sanganer and Bagru, near Jaipur" },
  { name: "Blue pottery", text: "Glazed pottery in blue and white.", where: "Jaipur" },
  { name: "Miniature painting", text: "Small paintings in very fine detail.", where: "Udaipur" },
  { name: "Bandhani", text: "Cloth tied in tiny knots before dyeing, which leaves a pattern of dots.", where: "Bazaars across Rajasthan" },
  { name: "Leheriya", text: "Cloth tied and dyed in diagonal waves.", where: "Bazaars across Rajasthan" },
];

export const checklists = [
  {
    title: "What to pack",
    items: [
      "A scarf, for sun, dust and temple visits",
      "Shoes that are easy to take off",
      "Warm layers for winter nights in the desert",
      "Sunscreen, a hat and a water bottle",
      "Light clothes that cover shoulders and knees",
    ],
  },
  {
    title: "Good manners",
    items: [
      "Take off your shoes before entering temples and homes",
      "Cover shoulders and knees at temples",
      "Ask before you photograph people",
      "Follow signs that say no photography",
      "Keep noise low in lanes where families live",
    ],
  },
];
