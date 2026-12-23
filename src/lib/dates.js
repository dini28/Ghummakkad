// Dates are plain "YYYY-MM-DD" strings, handled in UTC so no time zone can shift a day.

const DAY = 24 * 60 * 60 * 1000;
const SAMPLE_CHECK_IN = "2027-01-16";

const toDate = (iso) => new Date(`${iso}T00:00:00Z`);
const toIso = (date) => date.toISOString().slice(0, 10);
const format = (iso, options) =>
  toDate(iso).toLocaleDateString("en-GB", { timeZone: "UTC", ...options }).replace(",", "");

export function isIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false;
  const date = toDate(value);
  return !Number.isNaN(date.getTime()) && toIso(date) === value;
}

/** Today in India, where every hotel is. */
export function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function addDays(iso, days) {
  return toIso(new Date(toDate(iso).getTime() + days * DAY));
}

export function addMonths(month, count) {
  const [year, index] = month.split("-").map(Number);
  return toIso(new Date(Date.UTC(year, index - 1 + count, 1))).slice(0, 7);
}

export function countNights(checkIn, checkOut) {
  return Math.round((toDate(checkOut) - toDate(checkIn)) / DAY);
}

/** The dates used in the design while they are ahead, then a weekend about three weeks away. */
export function defaultDates(today) {
  let checkIn = SAMPLE_CHECK_IN;
  if (checkIn <= today) {
    checkIn = addDays(today, 21);
    while (toDate(checkIn).getUTCDay() !== 6) checkIn = addDays(checkIn, 1);
  }
  return { checkIn, checkOut: addDays(checkIn, 2) };
}

/** Weeks of a month, Monday first, with null for the empty cells. */
export function monthWeeks(month) {
  const first = `${month}-01`;
  const blanks = (toDate(first).getUTCDay() + 6) % 7;
  const days = countNights(first, `${addMonths(month, 1)}-01`);
  const cells = [
    ...Array(blanks).fill(null),
    ...Array.from({ length: days }, (_, index) => addDays(first, index)),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
}

export const monthName = (month) => format(`${month}-01`, { month: "long", year: "numeric" });
export const shortDay = (iso) => format(iso, { weekday: "short", day: "numeric", month: "short" });
export const longDay = (iso) =>
  format(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

/** "Sat 16 to Mon 18 Jan", or with both months when they differ. */
export function dateRange(checkIn, checkOut) {
  const sameMonth = checkIn.slice(0, 7) === checkOut.slice(0, 7);
  const start = sameMonth ? format(checkIn, { weekday: "short", day: "numeric" }) : shortDay(checkIn);
  return `${start} to ${shortDay(checkOut)}`;
}

/** "16 to 18 January", for headings. */
export function dateRangeLong(checkIn, checkOut) {
  const sameMonth = checkIn.slice(0, 7) === checkOut.slice(0, 7);
  const start = format(checkIn, sameMonth ? { day: "numeric" } : { day: "numeric", month: "long" });
  return `${start} to ${format(checkOut, { day: "numeric", month: "long" })}`;
}
