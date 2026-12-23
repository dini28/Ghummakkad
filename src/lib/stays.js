import { hotels } from "@/data/hotels";
import { getArea, getTown } from "@/data/towns";
import { addDays, countNights, shortDay } from "./dates";

export const rupees = (amount) => `₹${Math.round(amount).toLocaleString("en-IN")}`;

/** GST on hotel rooms, set by the price of one room for one night. Confirm with an accountant. */
export function taxRate(nightly) {
  if (nightly <= 1000) return 0;
  return nightly <= 7500 ? 0.05 : 0.18;
}

export function stayTotal(hotel, search) {
  const nights = countNights(search.checkIn, search.checkOut);
  return Math.round(hotel.nightly * nights * search.rooms * (1 + taxRate(hotel.nightly)));
}

export function hotelPlace(hotel) {
  const town = getTown(hotel.town);
  return `${getArea(town, hotel.area).name}, ${town.name}`;
}

export function hotelFacts(hotel) {
  const facts = [
    hotel.breakfast && "breakfast",
    hotel.parking && "parking",
    hotel.familyRoom && "family room",
    hotel.freeCancellation && "free cancellation",
  ].filter(Boolean);
  const text = facts.join(", ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Sample rule from the design: free until 2 pm, two days before check-in. */
export function cancelBy(checkIn, today) {
  const lastDay = addDays(checkIn, -2);
  return lastDay > today ? `${shortDay(lastDay)}, 2 pm` : null;
}

export const staysIn = (town, area) =>
  hotels.filter((hotel) => hotel.town === town && (!area || hotel.area === area));

/* Filters and sort. The keys are also the names used in the page address. */

export const termFilters = [
  { key: "freeCancellation", label: "Free cancellation" },
  { key: "breakfast", label: "Breakfast included" },
];

export const usefulFilters = [
  { key: "parking", label: "Parking" },
  { key: "familyRoom", label: "Family room" },
  { key: "stepFree", label: "Step-free entrance" },
  { key: "hotWater", label: "Hot water all day" },
];

const yesNoFilters = [...termFilters, ...usefulFilters];

/** The yes or no filters that at least one stay in a town meets, with how many do. */
export const needsIn = (town) =>
  yesNoFilters
    .map((filter) => ({ ...filter, count: staysIn(town).filter((hotel) => hotel[filter.key]).length }))
    .filter(({ count }) => count > 0);

export const stayTypes = ["Haveli", "Guest house", "Desert camp", "Homestay"];
export const bedTypes = ["Double bed", "Twin beds"];

export const ratings = [
  { value: 0, label: "Any" },
  { value: 4, label: "4 and above" },
  { value: 4.5, label: "4.5 and above" },
];

export const sorts = [
  { value: "ours", label: "Our order" },
  { value: "price", label: "Lowest total price" },
  { value: "rating", label: "Highest guest rating" },
];

export const noFilters = { min: null, max: null, on: [], types: [], beds: [], rating: 0 };

const amount = (value) => {
  const number = Number.parseInt(value ?? "", 10);
  return number > 0 ? number : null;
};
const listOf = (value, allowed) => (value ?? "").split(",").filter((item) => allowed.includes(item));

export function readFilters(params) {
  const rating = Number(params.get("rating"));
  return {
    min: amount(params.get("min")),
    max: amount(params.get("max")),
    on: listOf(params.get("with"), yesNoFilters.map((filter) => filter.key)),
    types: listOf(params.get("type"), stayTypes),
    beds: listOf(params.get("bed"), bedTypes),
    rating: ratings.some((option) => option.value === rating) ? rating : 0,
  };
}

export function writeFilters(params, filters) {
  const set = (key, value) => (value ? params.set(key, value) : params.delete(key));
  set("min", filters.min);
  set("max", filters.max);
  set("with", filters.on.join(","));
  set("type", filters.types.join(","));
  set("bed", filters.beds.join(","));
  set("rating", filters.rating);
}

const without = (list, item) => list.filter((other) => other !== item);

/** Every filter in use, each with the filters that are left once it is removed. */
export function activeFilters(filters) {
  const { min, max, on, types, beds, rating } = filters;
  const chips = [];
  if (min || max) {
    const label =
      min && max ? `${rupees(min)} to ${rupees(max)}` : min ? `From ${rupees(min)}` : `Up to ${rupees(max)}`;
    chips.push({ label, after: { ...filters, min: null, max: null } });
  }
  for (const { key, label } of yesNoFilters) {
    if (on.includes(key)) chips.push({ label, after: { ...filters, on: without(on, key) } });
  }
  for (const type of types) chips.push({ label: type, after: { ...filters, types: without(types, type) } });
  for (const bed of beds) chips.push({ label: bed, after: { ...filters, beds: without(beds, bed) } });
  if (rating) {
    chips.push({
      label: ratings.find((option) => option.value === rating).label,
      after: { ...filters, rating: 0 },
    });
  }
  return chips;
}

export function filterStays(stays, filters) {
  return stays.filter(
    ({ hotel, total }) =>
      total >= (filters.min ?? 0) &&
      total <= (filters.max ?? Infinity) &&
      filters.on.every((key) => hotel[key]) &&
      (!filters.types.length || filters.types.includes(hotel.type)) &&
      (!filters.beds.length || filters.beds.some((bed) => hotel.beds.includes(bed))) &&
      hotel.rating >= filters.rating
  );
}

export function sortStays(stays, sort) {
  if (sort === "price") return [...stays].sort((a, b) => a.total - b.total);
  if (sort === "rating") return [...stays].sort((a, b) => b.hotel.rating - a.hotel.rating);
  return stays;
}
