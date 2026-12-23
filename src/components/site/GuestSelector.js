"use client";

import { GUESTS_PER_ROOM, MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS } from "@/lib/search";
import IconButton from "./IconButton";

function Stepper({ label, note, value, min, max, onChange }) {
  const name = label.toLowerCase();
  return (
    <div className="flex items-center gap-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="type-strong">{label}</p>
        <p className="type-caption text-text-muted">{note}</p>
      </div>
      <IconButton icon="button-minus" label={`Fewer ${name}`} disabled={value <= min} onClick={() => onChange(value - 1)} />
      <span className="type-strong min-w-6 text-center" aria-live="polite">
        {value}
        <span className="sr-only"> {name}</span>
      </span>
      <IconButton icon="button-plus" label={`More ${name}`} disabled={value >= max} onClick={() => onChange(value + 1)} />
    </div>
  );
}

/** A child's age is null until it has been chosen. */
export default function GuestSelector({ adults, childAges, rooms, showErrors, onChange }) {
  const setCount = (count) =>
    onChange({ children: Array.from({ length: count }, (_, index) => childAges[index] ?? null) });
  const setAge = (index, value) =>
    onChange({ children: childAges.map((age, i) => (i === index ? (value === "" ? null : Number(value)) : age)) });

  return (
    <div className="flex flex-col gap-2 rounded-card border border-line-light bg-white p-4">
      <Stepper label="Adults" note="Age 18 and over" value={adults} min={1} max={MAX_ADULTS} onChange={(value) => onChange({ adults: value })} />
      <Stepper label="Children" note="Age 0 to 17" value={childAges.length} min={0} max={MAX_CHILDREN} onChange={setCount} />
      {childAges.length > 0 && (
        <div className="grid grid-cols-2 gap-3 pb-2">
          {childAges.map((age, index) => {
            const missing = showErrors && age === null;
            return (
              <label key={index} className="type-caption block">
                <span className={missing ? "font-semibold text-error" : ""}>Age of child {index + 1}</span>
                <select
                  value={age ?? ""}
                  aria-invalid={missing || undefined}
                  onChange={(event) => setAge(index, event.target.value)}
                  className={`focus-ring mt-1 block min-h-13 w-full rounded-control bg-white px-3 text-base ${
                    missing ? "border-[2.5px] border-error" : "border border-control-line"
                  }`}
                >
                  <option value="">Choose age</option>
                  {Array.from({ length: 18 }, (_, value) => (
                    <option key={value} value={value}>
                      {value === 0 ? "Under 1" : value}
                    </option>
                  ))}
                </select>
              </label>
            );
          })}
        </div>
      )}
      <Stepper
        label="Rooms"
        note={`Up to ${GUESTS_PER_ROOM} guests in a room`}
        value={rooms}
        min={1}
        max={MAX_ROOMS}
        onChange={(value) => onChange({ rooms: value })}
      />
    </div>
  );
}
