import { hotels } from "@/data/hotels";
import { getArea, getTown, towns } from "@/data/towns";
import { countNights, dateRange, defaultDates, isIsoDate } from "./dates";

export const GUESTS_PER_ROOM = 3;
export const MAX_ADULTS = 12;
export const MAX_CHILDREN = 6;
export const MAX_ROOMS = 6;

const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;
const whole = (value, min, max, fallback) => {
  const number = Number(value);
  return value && Number.isInteger(number) && number >= min && number <= max ? number : fallback;
};

/** Reads a search from the page address. Anything missing or impossible falls back to a default. */
export function readSearch(params, today) {
  const town = getTown(params.get("town")) ?? towns[0];
  const checkIn = params.get("in");
  const checkOut = params.get("out");
  const datesFit = isIsoDate(checkIn) && isIsoDate(checkOut) && checkIn >= today && checkOut > checkIn;
  const children = (params.get("children") ?? "")
    .split(",")
    .filter((age) => /^\d+$/.test(age) && Number(age) <= 17)
    .map(Number)
    .slice(0, MAX_CHILDREN);
  const adults = whole(params.get("adults"), 1, MAX_ADULTS, 2);
  const roomsNeeded = Math.ceil((adults + children.length) / GUESTS_PER_ROOM);

  return {
    town: town.slug,
    area: getArea(town, params.get("area"))?.slug ?? null,
    ...(datesFit ? { checkIn, checkOut } : defaultDates(today)),
    adults,
    children,
    rooms: Math.max(whole(params.get("rooms"), 1, MAX_ROOMS, 1), roomsNeeded),
  };
}

export function writeSearch(params, search) {
  params.set("town", search.town);
  if (search.area) params.set("area", search.area);
  else params.delete("area");
  params.set("in", search.checkIn);
  params.set("out", search.checkOut);
  params.set("adults", search.adults);
  if (search.children.length) params.set("children", search.children.join(","));
  else params.delete("children");
  params.set("rooms", search.rooms);
}

export function withSearch(path, search) {
  const params = new URLSearchParams();
  writeSearch(params, search);
  return `${path}?${params}`;
}

/** Turns the searchParams object a page receives into URLSearchParams. */
export function toParams(searchParams) {
  return new URLSearchParams(
    Object.entries(searchParams).flatMap(([key, value]) =>
      value === undefined ? [] : [[key, Array.isArray(value) ? value[0] : value]]
    )
  );
}

export const nightsText = (search) =>
  plural(countNights(search.checkIn, search.checkOut), "night", "nights");
export const datesText = (search) => dateRange(search.checkIn, search.checkOut);

export function guestsText({ adults, children, rooms }) {
  return [
    plural(adults, "adult", "adults"),
    children.length > 0 && plural(children.length, "child", "children"),
    plural(rooms, "room", "rooms"),
  ]
    .filter(Boolean)
    .join(", ");
}

export function placeName({ town, area }) {
  const place = getTown(town);
  return area ? `${getArea(place, area).name}, ${place.name}` : place.name;
}

/* Everything the "City, area or hotel" field can find */

const townPlaces = towns
  .map((town) => ({ id: town.slug, label: town.name, note: "City", town: town.slug, area: null }))
  .sort((a, b) => a.label.localeCompare(b.label));
const allPlaces = [
  ...townPlaces,
  ...towns.flatMap((town) =>
    town.areas.map((area) => ({
      id: `${town.slug}/${area.slug}`,
      label: `${area.name}, ${town.name}`,
      note: "Area",
      town: town.slug,
      area: area.slug,
    }))
  ),
  ...hotels.map((hotel) => ({
    id: `hotel/${hotel.slug}`,
    label: hotel.name,
    note: `Hotel in ${getTown(hotel.town).name}`,
    town: hotel.town,
    area: null,
    hotel: hotel.slug,
  })),
];

export const placeId = ({ town, area }) => (area ? `${town}/${area}` : town);
export const findPlace = (id) => allPlaces.find((place) => place.id === id);

/** The four cities when nothing is typed, else up to six matches with names that start with the text first. */
export function matchPlaces(text) {
  const words = text.trim().toLowerCase();
  if (!words) return townPlaces;
  const starts = (place) => place.label.toLowerCase().startsWith(words);
  return allPlaces
    .filter((place) => place.label.toLowerCase().includes(words))
    .sort((a, b) => starts(b) - starts(a))
    .slice(0, 6);
}
