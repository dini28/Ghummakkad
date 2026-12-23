"use client";

import { useEffect, useRef } from "react";
import { matchPlaces, placeId } from "@/lib/search";
import Button from "./Button";
import Choice from "./Choice";
import DatePicker from "./DatePicker";
import GuestSelector from "./GuestSelector";
import Message from "./Message";

/** Where, when and who. Shown under the search bar, or inside a full-screen sheet on small screens. */
export default function SearchPanel({ today, draft, start, errors, onChange, onSubmit }) {
  const sections = { where: useRef(null), dates: useRef(null), guests: useRef(null) };
  const places = matchPlaces(draft.typed ? draft.text : "");
  const chosen = draft.hotel ? `hotel/${draft.hotel}` : draft.town ? placeId(draft) : null;

  useEffect(() => {
    const section = sections[start].current;
    section.focus({ preventScroll: true });
    if (window.innerWidth < 1024 && start !== "where") section.scrollIntoView({ block: "start" });
    // Only when the panel opens, or another field in the bar is pressed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  return (
    <div className="grid gap-8 text-ink lg:grid-cols-3 lg:gap-6 desk:grid-cols-[1fr_358px_358px]">
      <fieldset className="flex min-w-0 flex-col gap-1">
        <legend className="type-h3 text-maroon mb-1">Where</legend>
        <label className="type-strong flex flex-col gap-2">
          City, area or hotel
          <input
            ref={sections.where}
            type="text"
            value={draft.text}
            autoComplete="off"
            onFocus={(event) => event.target.select()}
            onChange={(event) =>
              onChange({ text: event.target.value, typed: true, town: null, area: null, hotel: null })
            }
            onKeyDown={(event) => event.key === "Enter" && onSubmit()}
            className={`focus-ring min-h-13 w-full rounded-control bg-white px-4 font-normal ${
              errors.where ? "border-[2.5px] border-error" : "border border-control-line"
            }`}
          />
        </label>
        {places.map((place) => (
          <Choice
            key={place.id}
            type="radio"
            name="place"
            label={place.label}
            note={place.note}
            checked={place.id === chosen}
            onChange={() =>
              onChange({ text: place.label, town: place.town, area: place.area, hotel: place.hotel ?? null })
            }
          />
        ))}
        <p className="type-caption text-text-muted" role="status">
          {places.length === 0 && "We have no stays there yet. Try Jaipur, Udaipur, Jodhpur or Jaisalmer."}
        </p>
        {errors.where && <Message title="Choose a place">Pick one from the list so we can find its stays.</Message>}
      </fieldset>

      <section ref={sections.dates} tabIndex={-1} aria-label="Check-in and checkout" className="flex scroll-mt-4 flex-col gap-3 outline-none">
        <h2 className="type-h3 text-maroon">Check-in and checkout</h2>
        <DatePicker
          today={today}
          checkIn={draft.checkIn}
          checkOut={draft.checkOut}
          onChange={(checkIn, checkOut) => onChange({ checkIn, checkOut })}
        />
      </section>

      <section ref={sections.guests} tabIndex={-1} aria-label="Guests and rooms" className="flex scroll-mt-4 flex-col gap-3 outline-none">
        <h2 className="type-h3 text-maroon">Guests and rooms</h2>
        <GuestSelector
          adults={draft.adults}
          childAges={draft.children}
          rooms={draft.rooms}
          showErrors={errors.ages}
          onChange={onChange}
        />
        {errors.ages && <Message title="Choose each child's age">Some hotels price by age.</Message>}
        {errors.rooms && (
          <Message title="Add another room">Up to 3 guests can stay in a room. Your guests need more rooms.</Message>
        )}
        <p className="type-caption text-text-muted">
          Adding children asks for each age, because some hotels price by age.
        </p>
        <Button className="w-full" onClick={onSubmit}>
          Show stays
        </Button>
      </section>
    </div>
  );
}
