// Text for the home page. Facts come from docs/rajasthan-culture.md.
// Text in [square brackets] is for the business to supply.

// type must match a value in stayTypes, in src/lib/stays.js
export const stayKinds = [
  {
    type: "Haveli",
    text: "A townhouse built around a courtyard, often with carved windows and painted walls.",
    goodFor: "Old city streets on your doorstep",
    checkFirst: "Stairs, and how close a car can stop",
    link: "See havelis",
  },
  {
    type: "Guest house",
    text: "A small place with a few rooms, usually run by the owner.",
    goodFor: "Simple rooms and a lower price",
    checkFirst: "Breakfast, and hot water all day",
    link: "See guest houses",
  },
  {
    type: "Homestay",
    text: "A room in a family home. You may share meals and common rooms.",
    goodFor: "Home cooking and local advice",
    checkFirst: "Private bathroom, and house timings",
    link: "See homestays",
  },
  {
    type: "Desert camp",
    text: "Tents near the dunes, mostly open from October to February or March.",
    goodFor: "Sunset and a night in the desert",
    checkFirst: "Distance from town, and cold nights",
    link: "See desert camps",
  },
];

export const bookingSteps = [
  {
    title: "Search your dates",
    text: "Choose a town, your dates and who is coming. Every total is for your whole stay.",
  },
  { title: "Compare the rooms", text: "See the bed, breakfast, parking and cancellation date for each room." },
  { title: "Add guests and pay", text: "Check the total once more, then pay. It is the same total you saw first." },
  { title: "Go to the hotel", text: "Your booking page has the address, check-in time and a number to call." },
];

export const culture = [
  {
    title: "Havelis and jharokhas",
    text: "A haveli is a townhouse around a courtyard. A jharokha is its projecting window. Hawa Mahal in Jaipur has 953.",
  },
  {
    title: "Block printing",
    text: "Cloth is printed by hand with carved wooden blocks. Sanganer and Bagru, near Jaipur, each have their own style.",
  },
  {
    title: "Desert food",
    text: "Dal baati churma, gatte and ker sangri were shaped by little water and food that keeps for days.",
  },
  {
    title: "Music and dance",
    text: "Manganiyar musicians play around Jaisalmer. Kalbelia songs and dances are on a UNESCO heritage list.",
  },
];

export const seasons = [
  {
    title: "Cool season",
    lead: "October to March",
    text: "Cooler days and the busiest months. Most desert camps are open for part of this time.",
    extra: { title: "Festivals", text: "Pushkar Fair, Desert Festival in Jaisalmer" },
  },
  {
    title: "Hot season",
    lead: "April to June",
    text: "Very hot. Plan sightseeing for early morning and evening, and rest at midday.",
    extra: { title: "Festivals", text: "Gangaur, around March or April" },
  },
  {
    title: "Monsoon",
    lead: "Late June to September",
    text: "The hills and lakes are greener, and the air is more humid.",
    extra: { title: "Festivals", text: "Teej" },
  },
];

// town must match a slug in towns.js
export const townGuide = [
  { town: "jaipur", goodFor: "A first visit, bazaars and forts", arrive: "Airport and main railway station", allow: "2 to 3 nights" },
  { town: "udaipur", goodFor: "Lakes, palaces and a slower pace", arrive: "Airport and railway station", allow: "2 to 3 nights" },
  { town: "jodhpur", goodFor: "A great fort and old town food", arrive: "Airport and main railway station", allow: "1 to 2 nights" },
  { town: "jaisalmer", goodFor: "Desert camps and carved sandstone", arrive: "Railway station, and fewer flights", allow: "2 nights" },
];

export const dishes = [
  { name: "Dal baati churma", text: "Lentils, baked balls of wheat dough, and sweet crumbled wheat." },
  { name: "Gatte", text: "Gram flour dumplings in a spiced yoghurt gravy." },
  { name: "Ker sangri", text: "Desert berries and beans, dried and cooked with spices." },
  { name: "Mirchi bada", text: "A large chilli, stuffed, dipped in batter and fried. Try it in Jodhpur." },
  { name: "Makhaniya lassi", text: "A thick, sweet yoghurt drink, often with saffron and cardamom." },
  { name: "Bajra roti", text: "Flat bread made from millet, which grows well in dry land." },
];

export const words = [
  { name: "Haveli", text: "A townhouse built around a courtyard" },
  { name: "Jharokha", text: "A window that projects over the street" },
  { name: "Jali", text: "A carved stone screen that lets in air" },
  { name: "Ghat", text: "Steps that lead down to the water" },
  { name: "Khartal", text: "Wooden clappers used in folk music" },
  { name: "Kamaicha", text: "A string instrument played with a bow" },
];
