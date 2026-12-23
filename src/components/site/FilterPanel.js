"use client";

import { useId } from "react";
import { bedTypes, ratings, rupees, stayTypes, termFilters, usefulFilters } from "@/lib/stays";
import Button from "./Button";
import Choice from "./Choice";

function PriceField({ label, value, fallback, onCommit }) {
  function commit(event) {
    const number = Number.parseInt(event.target.value.replace(/\D/g, ""), 10);
    const next = number > 0 && number !== fallback ? number : null;
    event.target.value = rupees(next ?? fallback);
    if (next !== value) onCommit(next);
  }
  return (
    <label className="type-strong flex min-w-0 flex-1 flex-col gap-2">
      {label}
      <input
        key={`${value}-${fallback}`}
        type="text"
        inputMode="numeric"
        defaultValue={rupees(value ?? fallback)}
        onFocus={(event) => event.target.select()}
        onBlur={commit}
        onKeyDown={(event) => event.key === "Enter" && commit(event)}
        className="focus-ring min-h-13 w-full rounded-control border border-control-line bg-white px-4 font-normal"
      />
    </label>
  );
}

function Group({ title, children }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-1">
      <legend className="type-strong mb-1">{title}</legend>
      {children}
    </fieldset>
  );
}

/** Results change as soon as an option does. */
export default function FilterPanel({ filters, area, areas, highest, onChange, onAreaChange, onClear }) {
  const name = useId();
  const toggle = (key, item) => {
    const list = filters[key];
    onChange({ ...filters, [key]: list.includes(item) ? list.filter((other) => other !== item) : [...list, item] });
  };
  const boxes = (key, options) =>
    options.map(({ value, label }) => (
      <Choice key={value} label={label} checked={filters[key].includes(value)} onChange={() => toggle(key, value)} />
    ));
  const fromKeys = (options) => options.map(({ key, label }) => ({ value: key, label }));
  const fromNames = (options) => options.map((label) => ({ value: label, label }));

  return (
    <div className="flex flex-col gap-5">
      <Group title="Total price for your stay">
        <div className="flex gap-3">
          <PriceField label="Lowest" value={filters.min} fallback={0} onCommit={(min) => onChange({ ...filters, min })} />
          <PriceField label="Highest" value={filters.max} fallback={highest} onCommit={(max) => onChange({ ...filters, max })} />
        </div>
      </Group>
      <Group title="Booking terms">{boxes("on", fromKeys(termFilters))}</Group>
      <Group title="Useful things">{boxes("on", fromKeys(usefulFilters))}</Group>
      <Group title="Guest rating">
        {ratings.map(({ value, label }) => (
          <Choice
            key={value}
            type="radio"
            name={`${name}-rating`}
            label={label}
            checked={filters.rating === value}
            onChange={() => onChange({ ...filters, rating: value })}
          />
        ))}
      </Group>
      <Group title="Area">
        {[{ slug: null, name: "All areas" }, ...areas].map((option) => (
          <Choice
            key={option.name}
            type="radio"
            name={`${name}-area`}
            label={option.name}
            checked={area === option.slug}
            onChange={() => onAreaChange(option.slug)}
          />
        ))}
      </Group>
      <Group title="Type of stay">{boxes("types", fromNames(stayTypes))}</Group>
      <Group title="Bed type">{boxes("beds", fromNames(bedTypes))}</Group>
      <Button kind="text" className="w-full" onClick={onClear}>
        Clear filters
      </Button>
    </div>
  );
}
