"use client";

import { useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getArea, getTown } from "@/data/towns";
import { datesText, guestsText, placeName, readSearch, withSearch, writeSearch } from "@/lib/search";
import {
  activeFilters,
  cancelBy,
  filterStays,
  noFilters,
  readFilters,
  sorts,
  sortStays,
  staysIn,
  stayTotal,
  writeFilters,
} from "@/lib/stays";
import Button from "./Button";
import Chip from "./Chip";
import Choice from "./Choice";
import FilterPanel from "./FilterPanel";
import HotelCard from "./HotelCard";
import SearchBar from "./SearchBar";
import Sheet from "./Sheet";
import StayMap from "./StayMap";
import TextLink from "./TextLink";

const count = (number) => `${number} ${number === 1 ? "stay" : "stays"}`;

/** Search, filters, sort and view all live in the page address, so Back and shared links keep them. */
export default function ResultsView({ today }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const searchBar = useRef(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [picked, setPicked] = useState(null);

  const search = readSearch(params, today);
  const filters = readFilters(params);
  const sort = sorts.find((option) => option.value === params.get("sort")) ?? sorts[0];
  const showMap = params.get("view") === "map";

  const town = getTown(search.town);
  const place = placeName(search);
  const all = staysIn(search.town, search.area).map((hotel) => ({ hotel, total: stayTotal(hotel, search) }));
  const stays = sortStays(filterStays(all, filters), sort.value);
  const chips = activeFilters(filters);
  const highest = Math.max(20000, ...all.map(({ total }) => Math.ceil(total / 5000) * 5000));
  const selected = stays.some(({ hotel }) => hotel.slug === picked) ? picked : stays[0]?.hotel.slug;

  function update(change, addToHistory = false) {
    const next = new URLSearchParams(params);
    change(next);
    const address = `${pathname}?${next}`;
    if (addToHistory) window.history.pushState(null, "", address);
    else window.history.replaceState(null, "", address);
  }

  const setFilters = (next) => update((address) => writeFilters(address, next));
  const setSearch = (next) => update((address) => writeSearch(address, next), true);
  const setArea = (area) => update((address) => writeSearch(address, { ...search, area }));
  const clearFilters = () => setFilters(noFilters);

  function pickOnMap(slug) {
    setPicked(slug);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`stay-${slug}`)?.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
  }

  const title = stays.length === 0 && chips.length
    ? "No stays match all your filters"
    : stays.length === 0
      ? `No stays in ${place} yet`
      : chips.length
        ? `${count(stays.length)} ${stays.length === 1 ? "matches" : "match"}`
        : `${count(stays.length)} in ${place}`;

  const filterPanel = (
    <FilterPanel
      filters={filters}
      area={search.area}
      areas={town.areas}
      highest={highest}
      onChange={setFilters}
      onAreaChange={setArea}
      onClear={clearFilters}
    />
  );

  const filterChips = chips.map(({ label, after }) => (
    <Chip key={label} selected aria-label={`Remove filter: ${label}`} onClick={() => setFilters(after)}>
      {label}
    </Chip>
  ));

  const sortPanel = sortOpen && (
    <fieldset id="sort-choices" className="rounded-card border border-line-light bg-white p-5">
      <legend className="type-h3 float-left mb-1 w-full">Sort by</legend>
      <div className="clear-both">
        {sorts.map(({ value, label }) => (
          <Choice
            key={value}
            type="radio"
            name="sort"
            label={label}
            checked={sort.value === value}
            onChange={() =>
              update((address) => (value === "ours" ? address.delete("sort") : address.set("sort", value)))
            }
          />
        ))}
      </div>
    </fieldset>
  );

  const activeRow = chips.length > 0 && (
    <div className="flex flex-wrap items-center gap-3">
      {filterChips}
      <Button kind="text" className="min-h-11" onClick={clearFilters}>
        Clear all
      </Button>
    </div>
  );

  return (
    <>
      <div className="bg-tint">
        <div className="page-width py-4 lg:py-6">
          <SearchBar
            key={withSearch("", search)}
            ref={searchBar}
            search={search}
            today={today}
            compact
            onSearch={setSearch}
          />
        </div>
      </div>

      <div className="page-width flex min-h-130 flex-col gap-8 pb-16 pt-8 lg:pt-12">
        {stays.length === 0 ? (
          <>
            <h1 className="type-h1 text-maroon" role="status">
              {title}
            </h1>
            <p className="type-large text-text-muted">
              {chips.length && all.length
                ? `${place} has ${count(all.length)} for your dates. Remove a filter to see ${all.length === 1 ? "it" : "them"}.`
                : `Try the rest of ${town.name}, or another city.`}
            </p>
            {chips.length > 0 && <div className="flex flex-wrap gap-3">{filterChips}</div>}
            <div className="flex flex-wrap gap-4">
              {chips.length > 0 && <Button onClick={clearFilters}>Clear all filters</Button>}
              {search.area && (
                <Button kind={chips.length ? "secondary" : "primary"} onClick={() => setArea(null)}>
                  See all of {town.name}
                </Button>
              )}
              <Button kind="secondary" onClick={() => searchBar.current.open("dates")}>
                Change dates
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-4">
              <div className="min-w-0 flex-1 basis-full space-y-1 lg:basis-0">
                <h1 className="type-h1 text-maroon" role="status">
                  {title}
                </h1>
                <p className="text-text-muted">
                  {showMap
                    ? "Choose a price on the map or a stay in the list. Both do the same thing."
                    : `${datesText(search)}, ${guestsText(search)}. Prices are totals with taxes and fees.`}
                </p>
              </div>
              <Button
                kind="secondary"
                aria-haspopup="dialog"
                className={`max-sm:px-4 ${showMap ? "" : "desk:hidden"}`}
                onClick={() => setFiltersOpen(true)}
              >
                {chips.length ? `Filters (${chips.length})` : "Filters"}
              </Button>
              <Button
                kind="secondary"
                className="max-sm:px-4"
                aria-expanded={sortOpen}
                aria-controls={sortOpen ? "sort-choices" : undefined}
                onClick={() => setSortOpen(!sortOpen)}
              >
                <span>
                  Sort<span className="max-sm:sr-only">: {sort.label}</span>
                </span>
              </Button>
              <Button
                kind="secondary"
                className="max-sm:px-4"
                onClick={() =>
                  update((address) => (showMap ? address.delete("view") : address.set("view", "map")), true)
                }
              >
                {showMap ? "Show list" : "Show map"}
              </Button>
            </div>

            {showMap ? (
              <div className="grid items-start gap-6 lg:grid-cols-[384px_1fr]">
                <div className="order-2 flex flex-col gap-5 lg:order-1 lg:max-h-215 lg:overflow-y-auto lg:p-0.5">
                  {sortPanel}
                  {activeRow}
                  {stays.map(({ hotel }) => (
                    <HotelCard
                      key={hotel.slug}
                      id={`stay-${hotel.slug}`}
                      hotel={hotel}
                      search={search}
                      selected={hotel.slug === selected}
                      onHighlight={() => setPicked(hotel.slug)}
                      heading="h2"
                    />
                  ))}
                </div>
                <div className="order-1 lg:sticky lg:top-6 lg:order-2">
                  <StayMap stays={stays} selected={selected} onSelect={pickOnMap} />
                </div>
              </div>
            ) : (
              <div className="grid items-start gap-8 desk:grid-cols-[280px_1fr]">
                <aside aria-labelledby="filters-title" className="hidden rounded-card border border-line-light bg-white p-5 desk:block">
                  <h2 id="filters-title" className="type-h2 mb-5">
                    Filters
                  </h2>
                  {filterPanel}
                </aside>
                <div className="flex min-w-0 flex-col gap-5">
                  {sortPanel}
                  {activeRow}
                  {stays.map(({ hotel }) => (
                    <HotelCard
                      key={hotel.slug}
                      hotel={hotel}
                      search={search}
                      wide
                      heading="h2"
                      cancelBy={hotel.freeCancellation ? cancelBy(search.checkIn, today) : null}
                    />
                  ))}
                  <p className="type-caption text-text-muted">
                    How this list is ordered: [ranking rule to confirm, shown to every traveller].
                  </p>
                  {search.area && (
                    <TextLink href={withSearch("/stays", { ...search, area: null })}>
                      You are seeing {getArea(town, search.area).name} only. See all of {town.name}
                    </TextLink>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {filtersOpen && (
        <Sheet
          title="Filters"
          onClose={() => setFiltersOpen(false)}
          footer={
            <Button className="w-full" onClick={() => setFiltersOpen(false)}>
              {stays.length ? `Show ${count(stays.length)}` : "No stays match"}
            </Button>
          }
        >
          <div className="mx-auto max-w-130">{filterPanel}</div>
        </Sheet>
      )}
    </>
  );
}
