"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Button from "@/components/site/Button";
import Chip from "@/components/site/Chip";
import Icon from "@/components/site/Icon";
import PhotoHero from "@/components/site/PhotoHero";
import SendForm from "@/components/site/SendForm";
import Sheet from "@/components/site/Sheet";
import TextField from "@/components/site/TextField";

const packages = [
  {
    id: 1,
    title: "Royal Rajasthan Heritage Grandeur",
    category: "Heritage",
    region: "Jaipur, Jodhpur & Udaipur",
    duration: "6 Days, 5 Nights",
    priceVal: 24999,
    price: "₹24,999",
    image: "/assets/images/web/jaipur.webp",
    badge: "Bestseller",
    highlights: [
      "Amber Fort Private Tour",
      "Lake Pichola Sunset Boat Cruise",
      "Mehrangarh Fort Walk",
      "Royal Heritage Haveli Stay",
    ],
    inclusions: [
      "5 Nights Heritage Stays",
      "Private AC Cab & Chauffeur",
      "English / Hindi Tour Guide",
      "Daily Royal Breakfast",
      "All Entry & Toll Permits",
    ],
    description:
      "Immerse yourself in the royal grandeur of Rajasthan's three most iconic cities. From the amber-hued palace walls of Jaipur to the cobalt alleyways of Jodhpur and the romantic waters of Lake Pichola.",
    itinerary: [
      {
        day: "Day 1-2",
        title: "Jaipur - The Pink City",
        desc: "Arrival in Jaipur, visit Amber Fort with priority pass, City Palace, Hawa Mahal, and an evening bazaar culinary walk.",
      },
      {
        day: "Day 3",
        title: "Jodhpur - The Blue City",
        desc: "Drive to Jodhpur via Ajmer. Explore Mehrangarh Fort ramparts, Jaswant Thada, and stay in a heritage courtyard haveli.",
      },
      {
        day: "Day 4-5",
        title: "Udaipur - City of Lakes",
        desc: "Arrive in Udaipur. Tour the grand City Palace, take a sunset boat on Lake Pichola, and enjoy dinner at an ancient lakeside ghat.",
      },
      {
        day: "Day 6",
        title: "Departure",
        desc: "Morning visit to Saheliyon ki Bari before private drop-off at Udaipur Airport or Railway Station.",
      },
    ],
  },
  {
    id: 2,
    title: "Golden Sands Thar Desert Safari",
    category: "Desert",
    region: "Jaisalmer & Sam Dunes",
    duration: "4 Days, 3 Nights",
    priceVal: 15499,
    price: "₹15,499",
    image: "/assets/images/web/jaisalmer.webp",
    badge: "Top Experience",
    highlights: ["Luxury Glamping Tents", "Thar Desert Dune Bashing", "Private Camel Caravan", "Kalbeliya Folk Night"],
    inclusions: [
      "2 Nights Golden Fort Hotel",
      "1 Night Swiss Glamping Tent",
      "Sunset Camel Safari",
      "Desert Bonfire & Buffet Dinner",
      "Private Transport",
    ],
    description:
      "Witness the magical dunes of the Great Indian Desert. Camp under a starlit canopy, enjoy authentic Manganiyar folk melodies, and discover the living Golden Fort of Jaisalmer.",
    itinerary: [
      {
        day: "Day 1",
        title: "Jaisalmer Arrival",
        desc: "Check in to golden sandstone hotel, stroll through Gadisar Lake, and explore the sunset viewpoint of Vyas Chhatri.",
      },
      {
        day: "Day 2",
        title: "Living Fort & Havelis",
        desc: "Explore the 12th-century living Jaisalmer Fort, Patwon Ki Haveli, and Salim Singh Ki Haveli with a local historian.",
      },
      {
        day: "Day 3",
        title: "Sam Sand Dunes Experience",
        desc: "Transfer to Swiss desert camp. Enjoy camel safari on ripples, jeep dune bashing, followed by Rajasthani dinner and folk dance.",
      },
      {
        day: "Day 4",
        title: "Desert Sunrise & Return",
        desc: "Catch the desert sunrise over ripples before departing to Jaisalmer station or onward connection.",
      },
    ],
  },
  {
    id: 3,
    title: "Lake City Romantic Palace Getaway",
    category: "Romantic",
    region: "Udaipur & Mount Abu",
    duration: "4 Days, 3 Nights",
    priceVal: 18999,
    price: "₹18,999",
    image: "/assets/images/web/udaipur.webp",
    badge: "Couples Choice",
    highlights: [
      "Lake Pichola Private Cruise",
      "Candlelight Palace Dinner",
      "Mount Abu Sunset Point",
      "Bagore Ki Haveli Folk Show",
    ],
    inclusions: [
      "3 Nights Luxury Palace Stays",
      "Private Sunset Shikara Boat",
      "Candlelight Dinner Setup",
      "Private Chauffeur Car",
      "All Sightseeing Passes",
    ],
    description:
      "Crafted exclusively for couples seeking romance, peace, and timeless elegance amidst shimmering lakes and the misty peaks of the Aravalli hills.",
    itinerary: [
      {
        day: "Day 1",
        title: "Romantic Udaipur Arrival",
        desc: "Check in to lakeside suite. Evening private shikara ride on Lake Pichola watching City Palace light up.",
      },
      {
        day: "Day 2",
        title: "Royal Palaces & Cultural Show",
        desc: "Guided tour of City Palace & Jagdish Temple. Evening front-row seats for Dharohar Folk Dance at Bagore Ki Haveli.",
      },
      {
        day: "Day 3",
        title: "Mount Abu Hill Station",
        desc: "Scenic hill drive to Mount Abu. Visit the exquisite marble Dilwara Temples and relax by Nakki Lake at sunset.",
      },
      { day: "Day 4", title: "Departure", desc: "Leisurely breakfast overlooking the hills before airport transfer." },
    ],
  },
  {
    id: 4,
    title: "Wild Ranthambore Tiger Expedition",
    category: "Wildlife",
    region: "Ranthambore & Jaipur",
    duration: "5 Days, 4 Nights",
    priceVal: 22499,
    price: "₹22,499",
    image: "/assets/images/web/sawaimadhopur.webp",
    badge: "Adventure",
    highlights: [
      "2 Guaranteed Jungle Safaris",
      "Ranthambore Fort Trek",
      "Naturalist-Led Game Drives",
      "Eco-Lodge Bonfire",
    ],
    inclusions: [
      "2 Nights Ranthambore Safari Lodge",
      "2 Nights Jaipur Haveli",
      "2 Jungle Canter / Gypsy Safaris",
      "All Forest Fees & Guides",
      "All Meals at Jungle Lodge",
    ],
    description:
      "Track the elusive Royal Bengal Tiger through ancient palace ruins engulfed by wilderness. An exhilarating blend of raw nature and regal architecture.",
    itinerary: [
      {
        day: "Day 1",
        title: "Jaipur to Ranthambore",
        desc: "Morning pickup from Jaipur, drive through rural Rajasthan to our eco-resort nestled by the national park.",
      },
      {
        day: "Day 2",
        title: "Morning & Afternoon Safaris",
        desc: "Two exhilarating game drives in different zones led by expert naturalists to spot tigers, leopards, and marsh crocs.",
      },
      {
        day: "Day 3",
        title: "Fort Hike & Return to Jaipur",
        desc: "Morning hike to the 10th-century Ranthambore Fort inside the park. Afternoon scenic drive back to Jaipur.",
      },
      {
        day: "Day 4",
        title: "Jaipur Highlights",
        desc: "Explore Nahargarh Fort ramparts overlooking the pink metropolis and experience local handicraft bazaars.",
      },
      { day: "Day 5", title: "Departure", desc: "Airport transfer with royal memories." },
    ],
  },
  {
    id: 5,
    title: "Spiritual Pushkar & Ajmer Pilgrimage",
    category: "Spiritual",
    region: "Pushkar & Ajmer",
    duration: "3 Days, 2 Nights",
    priceVal: 12999,
    price: "₹12,999",
    image: "/assets/images/web/pushkar.webp",
    badge: "Soulful",
    highlights: [
      "Holy Brahma Temple Darshan",
      "52 Ghats Aarti Ceremony",
      "Ajmer Sharif Dargah Visit",
      "Aravalli Sunset View",
    ],
    inclusions: [
      "2 Nights Pushkar Heritage Resort",
      "Special Puja & Ghat Guidance",
      "Private AC Cab Transfer",
      "Daily Traditional Meals",
      "All Local Assistance",
    ],
    description:
      "A tranquil pilgrimage through the spiritual heart of Rajasthan, honoring centuries of reverence at Pushkar Lake and the saintly peace of Khwaja Gharib Nawaz.",
    itinerary: [
      {
        day: "Day 1",
        title: "Ajmer Sharif & Pushkar",
        desc: "Visit the revered Ajmer Sharif Dargah followed by a peaceful scenic drive over the Nag Pahar pass into sacred Pushkar.",
      },
      {
        day: "Day 2",
        title: "Brahma Temple & Ghat Aarti",
        desc: "Morning visit to the world's only Lord Brahma temple, camel cart ride in countryside, and evening Maha Aarti at Varaha Ghat.",
      },
      {
        day: "Day 3",
        title: "Savitri Temple Hike & Return",
        desc: "Ropeway or hike to hill-top Savitri Temple for 360-degree views, followed by departure.",
      },
    ],
  },
  {
    id: 6,
    title: "Blue City & Bishnoi Village Immersion",
    category: "Culture",
    region: "Jodhpur & Thar Outskirts",
    duration: "3 Days, 2 Nights",
    priceVal: 14499,
    price: "₹14,499",
    image: "/assets/images/web/jodhpur.webp",
    badge: "Culture Dive",
    highlights: [
      "Bishnoi Village Jeep Safari",
      "Pottery & Weaving Workshops",
      "Toorji Ka Jhalra Stepwell",
      "Sunset Mehrangarh Rampart Walk",
    ],
    inclusions: [
      "2 Nights Boutique Haveli in Old Jodhpur",
      "Private Bishnoi Jeep Safari",
      "Local Artisan Workshops",
      "Rooftop Mehrangarh Dinners",
      "All Intercity Transfers",
    ],
    description:
      "Step off the tourist trail into the vibrant indigo streets of Jodhpur and meet the legendary Bishnoi guardians who have protected desert wildlife for centuries.",
    itinerary: [
      {
        day: "Day 1",
        title: "Old Jodhpur Blue Lanes",
        desc: "Heritage walking tour through Navchokiya blue alleys, Clock Tower market, and historic stepwells.",
      },
      {
        day: "Day 2",
        title: "Bishnoi Village Safari",
        desc: "Venture in an open 4x4 to see blackbucks, visit local potters and rug weavers in their ancestral homes.",
      },
      {
        day: "Day 3",
        title: "Mehrangarh Fort & Farewell",
        desc: "Morning private tour of Mehrangarh's museum vaults and departure.",
      },
    ],
  },
];

export default function PackagesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [inquiryData, setInquiryData] = useState({ name: "", email: "", phone: "", travelDate: "" });

  const categories = ["All", "Heritage", "Desert", "Romantic", "Wildlife", "Spiritual", "Culture"];

  const filteredPackages = useMemo(() => {
    let list = [...packages];

    if (selectedCategory !== "All") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.region.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.highlights.some((h) => h.toLowerCase().includes(query)),
      );
    }

    if (sortBy === "price-low") {
      list.sort((a, b) => a.priceVal - b.priceVal);
    } else if (sortBy === "price-high") {
      list.sort((a, b) => b.priceVal - a.priceVal);
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const field = (name) => ({
    name,
    required: true,
    maxLength: 200,
    value: inquiryData[name],
    onChange: (event) => setInquiryData({ ...inquiryData, [name]: event.target.value }),
  });

  return (
    <>
      <PhotoHero
        photo="/assets/images/web/jodhpur.webp"
        title="Travel packages"
        text="Private, bespoke journeys crafted with verified palace stays, expert local storytellers, and 24/7 dedicated travel support."
      />
      <div className="page-width flex flex-col gap-10 py-12">
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-[2fr_1fr]">
            <TextField
              label="Search packages"
              type="search"
              placeholder="A town, a sight or a tour name"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <TextField label="Sort by" as="select" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="featured">Our order</option>
              <option value="price-low">Lowest price first</option>
              <option value="price-high">Highest price first</option>
            </TextField>
          </div>
          <div role="group" aria-label="Theme" className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Chip
                key={category}
                selected={selectedCategory === category}
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Chip>
            ))}
          </div>
        </div>

        {filteredPackages.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 desk:grid-cols-3">
            {filteredPackages.map((trip) => (
              <article key={trip.id} className="flex flex-col border border-line-light bg-white">
                <div className="relative h-56 bg-tint">
                  <Image
                    src={trip.image}
                    alt=""
                    fill
                    sizes="(min-width: 1200px) 384px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h2 className="type-h3">{trip.title}</h2>
                  <p className="type-caption text-text-muted">
                    {trip.region}. {trip.duration}
                  </p>
                  <p className="line-clamp-3">{trip.description}</p>
                  <ul className="type-caption space-y-1 py-2 text-text-muted">
                    {trip.highlights.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
                    <p>
                      <span className="type-caption block text-text-muted">From, per person</span>
                      <span className="type-price text-maroon">{trip.price}</span>
                    </p>
                    <Button
                      aria-label={`See the plan for ${trip.title}`}
                      onClick={() => setSelectedPackage(trip)}
                    >
                      See the plan
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div role="status" className="space-y-2 py-12 text-center">
            <h2 className="type-h2">No packages match</h2>
            <p className="text-text-muted">Try another word or theme.</p>
          </div>
        )}

        <section className="flex flex-wrap items-center justify-between gap-6 border border-line-light p-6 md:p-8">
          <div className="max-w-xl space-y-2">
            <h2 className="type-h2 text-maroon">Need a plan made for you?</h2>
            <p>
              Have specific dates or family requests? Our Rajasthan tour curators design completely customized routes
              with private palace bookings.
            </p>
          </div>
          <Button href="/contact" kind="secondary">
            Ask for a custom plan
          </Button>
        </section>
      </div>

      {selectedPackage && (
        <Sheet title="Travel package" onClose={() => setSelectedPackage(null)}>
          <div className="mx-auto max-w-[840px] space-y-8 pb-8">
            <div className="relative h-56 bg-tint md:h-80">
              <Image src={selectedPackage.image} alt="" fill sizes="840px" className="object-cover" />
            </div>
            <div className="space-y-2">
              <h2 className="type-h1 text-maroon">{selectedPackage.title}</h2>
              <p className="text-text-muted">
                {selectedPackage.region}. {selectedPackage.duration}
              </p>
              <p>
                <span className="type-price text-maroon">{selectedPackage.price}</span> per person
              </p>
              <p>{selectedPackage.description}</p>
            </div>
            <section className="space-y-3">
              <h3 className="type-h2">What is included</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {selectedPackage.inclusions.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Icon name="feature-success" size={28} />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="space-y-3">
              <h3 className="type-h2">Day by day</h3>
              <ol className="border-t border-line-light">
                {selectedPackage.itinerary.map((item) => (
                  <li key={item.day} className="grid gap-1 border-b border-line-light py-4 sm:grid-cols-[96px_1fr]">
                    <p className="type-strong text-maroon">{item.day}</p>
                    <div>
                      <h4 className="type-strong">{item.title}</h4>
                      <p className="text-text-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section className="border border-line-light p-5 md:p-8">
              <h3 className="type-h2 mb-5">Ask for dates and a price</h3>
              <SendForm
                form="package"
                what="request"
                buttonClass="w-full"
                onSent={() => setInquiryData({ name: "", email: "", phone: "", travelDate: "" })}
              >
                <input type="hidden" name="package" value={selectedPackage.title} />
                <div className="grid gap-5 md:grid-cols-2">
                  <TextField label="Your name" autoComplete="name" {...field("name")} />
                  <TextField label="Email address" type="email" autoComplete="email" {...field("email")} />
                  <TextField label="Phone or WhatsApp" type="tel" autoComplete="tel" {...field("phone")} />
                  <TextField label="Travel date" type="date" {...field("travelDate")} />
                </div>
              </SendForm>
            </section>
          </div>
        </Sheet>
      )}
    </>
  );
}
