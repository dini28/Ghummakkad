// Facts come from docs/rajasthan-culture.md. Text in [square brackets] is for the business to supply.

export const towns = [
  {
    slug: "jaipur",
    name: "Jaipur",
    line: "Old city streets, bazaars and havelis",
    photo: "/assets/images/web/jaipur.webp",
    photoAlt: "The pink front of Hawa Mahal with its rows of small windows",
    areas: [
      {
        slug: "old-city",
        name: "Old City",
        text: "Close to Hawa Mahal and the bazaars. Lanes are busy, and some hotels have no car access.",
      },
      {
        slug: "c-scheme",
        name: "C-Scheme",
        text: "Central, with restaurants and easier parking. A short drive to the old city.",
      },
      {
        slug: "amer",
        name: "Amer",
        text: "Near Amber Fort and quieter at night. Further from the station and airport.",
      },
    ],
    knownFor: [
      {
        title: "Hawa Mahal",
        text: "A palace front with 953 jharokhas, small screened windows that project over the street.",
      },
      {
        title: "Block printing",
        text: "Sanganer prints fine flowers on white. Bagru prints bolder shapes in earth colours and indigo.",
      },
      {
        title: "Blue pottery",
        text: "Glazed pottery in blue and white, made in and around the city.",
      },
      {
        title: "A planned city",
        text: "Founded in 1727 on a grid of streets. The walled city is a UNESCO World Heritage Site.",
      },
    ],
    dayPlan: [
      {
        title: "Morning",
        lead: "Amber Fort",
        text: "Go early, before the heat and the crowds. Allow time for the drive out to Amer.",
      },
      {
        title: "Midday",
        lead: "City Palace and Jantar Mantar",
        text: "They stand close together in the Old City, so you can walk between them.",
      },
      {
        title: "Evening",
        lead: "The bazaars",
        text: "Walk past Hawa Mahal and through the markets around it as the day cools.",
      },
    ],
    gettingThere: "Jaipur has an airport and a main railway station, Jaipur Junction.",
    weather: "October to March is cooler. April to June is very hot.",
  },
  {
    slug: "udaipur",
    name: "Udaipur",
    line: "Lakes, ghats and city palaces",
    photo: "/assets/images/web/udaipur.webp",
    photoAlt: "City Palace on the bank of Lake Pichola",
    areas: [
      {
        slug: "lal-ghat",
        name: "Lal Ghat",
        text: "Lively and easy to explore on foot. Lanes are narrow, so cars may stop a short walk away.",
      },
      {
        slug: "hanuman-ghat",
        name: "Hanuman Ghat",
        text: "Calmer, with views across the water to City Palace. A walk over the bridge to the main sights.",
      },
      {
        slug: "fateh-sagar",
        name: "Fateh Sagar",
        text: "Easier by car and suits families. Further from the old city.",
      },
    ],
    knownFor: [
      {
        title: "City Palace",
        text: "Built over many years on the east bank of Lake Pichola.",
      },
      {
        title: "Mewar painting",
        text: "Miniature paintings in fine detail, from the old kingdom of Mewar.",
      },
      {
        title: "Shilpgram",
        text: "A crafts village west of Fateh Sagar lake.",
      },
      {
        title: "The lakes",
        text: "Pichola and Fateh Sagar shape the city. The ghats are the steps down to the water.",
      },
    ],
    dayPlan: [
      {
        title: "Morning",
        lead: "City Palace",
        text: "Start early and allow a few hours. It stands on the east bank of Lake Pichola.",
      },
      {
        title: "Midday",
        lead: "Shilpgram",
        text: "See the crafts village west of Fateh Sagar lake. It is a drive from the old city.",
      },
      {
        title: "Evening",
        lead: "The ghats",
        text: "Sit by Lake Pichola at sunset. Hanuman Ghat is calmer and looks across to City Palace.",
      },
    ],
    gettingThere: "Udaipur has an airport and a railway station, Udaipur City.",
    weather: "October to March is cooler. The lakes and hills are greenest in the monsoon, late June to September.",
  },
  {
    slug: "jodhpur",
    name: "Jodhpur",
    line: "The blue old town below the fort",
    photo: "/assets/images/web/jodhpur.webp",
    photoAlt: "Mehrangarh Fort on its rock at sunset",
    areas: [
      {
        slug: "navchokiya",
        name: "Navchokiya",
        text: "In the old town, and you can walk to the fort. Lanes are narrow and can be noisy.",
      },
      {
        slug: "ratanada",
        name: "Ratanada",
        text: "Quiet and near the airport. You will need a rickshaw to reach the fort.",
      },
    ],
    knownFor: [
      {
        title: "Mehrangarh Fort",
        text: "The fort stands on a rock above the blue houses of the old town.",
      },
      {
        title: "Mirchi bada",
        text: "A large chilli, stuffed, dipped in batter and fried.",
      },
      {
        title: "Makhaniya lassi",
        text: "A thick, sweet yoghurt drink, often flavoured with saffron and cardamom.",
      },
      {
        title: "Folk music",
        text: "The Rajasthan International Folk Festival is held at Mehrangarh. [Confirm dates each year.]",
      },
    ],
    dayPlan: [
      {
        title: "Morning",
        lead: "Mehrangarh Fort",
        text: "Go early, before the heat. You can walk up from Navchokiya.",
      },
      {
        title: "Midday",
        lead: "Lunch in the old town",
        text: "Try a mirchi bada and a makhaniya lassi, then rest out of the sun.",
      },
      {
        title: "Evening",
        lead: "The blue lanes",
        text: "Walk through the old town below the fort as the day cools.",
      },
    ],
    gettingThere: "Jodhpur has an airport and a main railway station, Jodhpur Junction.",
    weather: "October to March is cooler. April to June is very hot.",
  },
  {
    slug: "jaisalmer",
    name: "Jaisalmer",
    line: "Sandstone fort and desert camps",
    photo: "/assets/images/web/jaisalmer.webp",
    photoAlt: "Carved sandstone domes",
    areas: [
      {
        slug: "town",
        name: "In town",
        text: "Outside the fort walls, close to shops and the station. The dunes are a drive away.",
      },
      {
        slug: "sam",
        name: "Sam dunes",
        text: "Most desert camps are here, about 40 km from town. It is busy in winter.",
      },
      {
        slug: "khuri",
        name: "Khuri",
        text: "A village with dunes, about 47 km from town. Quieter, with fewer places to eat.",
      },
    ],
    knownFor: [
      {
        title: "A fort people live in",
        text: "Families still live inside the walls. Water seepage has damaged the fort, so think about staying outside it.",
      },
      {
        title: "Manganiyar music",
        text: "Manganiyar musicians play the kamaicha, a bowed string instrument, and khartal, wooden clappers.",
      },
      {
        title: "Carved sandstone",
        text: "Havelis with jalis, carved stone screens that let in air and keep rooms private.",
      },
      {
        title: "The desert",
        text: "Camps on the dunes mostly run from October to February or March.",
      },
    ],
    dayPlan: [
      {
        title: "Morning",
        lead: "The fort",
        text: "Walk the lanes early. Families still live inside, so keep noise low.",
      },
      {
        title: "Midday",
        lead: "The havelis",
        text: "Look for jalis, the carved stone screens, on the old merchant houses in town.",
      },
      {
        title: "Evening",
        lead: "Sam dunes",
        text: "Leave in good time for sunset. The dunes are about 40 km from town.",
      },
    ],
    gettingThere: "Jaisalmer has a railway station. Its airport has fewer flights than the larger cities.",
    weather: "October to March is cooler, and desert nights can be cold. April to June is very hot.",
  },
];

export const morePlaces = [
  { name: "Bikaner", line: "Old town havelis and a fort", photo: "/assets/images/web/bikaner.webp" },
  { name: "Pushkar", line: "A lake town with ghats", photo: "/assets/images/web/pushkar.webp" },
  { name: "Mandawa", line: "Painted merchant havelis", photo: "/assets/images/web/mandawa.webp" },
  { name: "Chittorgarh", line: "A large hill fort", photo: "/assets/images/web/chittorgarh.webp" },
  { name: "Sawai Madhopur", line: "The town for Ranthambore", photo: "/assets/images/web/sawaimadhopur.webp" },
  { name: "Bharatpur", line: "Known for its bird park", photo: "/assets/images/web/bharatpur.webp" },
];

export const localCustoms =
  "Take off your shoes before entering temples and homes. Cover shoulders and knees at temples. Ask before you photograph people.";

export function getTown(slug) {
  return towns.find((town) => town.slug === slug);
}

export function getArea(town, slug) {
  return town?.areas.find((area) => area.slug === slug);
}
