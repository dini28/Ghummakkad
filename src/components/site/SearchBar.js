"use client";

import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  datesText,
  GUESTS_PER_ROOM,
  guestsText,
  nightsText,
  placeName,
  toParams,
  writeSearch,
} from "@/lib/search";
import Button from "./Button";
import Icon from "./Icon";
import Message from "./Message";
import SearchPanel from "./SearchPanel";
import Sheet from "./Sheet";

const toDraft = (search) => ({ ...search, text: placeName(search), typed: false, hotel: null });

function findErrors(draft) {
  return {
    where: !draft.town,
    dates: !draft.checkIn || !draft.checkOut,
    ages: draft.children.includes(null),
    rooms: draft.adults + draft.children.length > draft.rooms * GUESTS_PER_ROOM,
  };
}

function Field({ icon, label, value, error, ...props }) {
  return (
    <button
      type="button"
      className={`focus-ring flex min-h-16 min-w-0 flex-1 items-center gap-3 rounded-control bg-white px-4 py-3 text-left ${
        error ? "border-[2.5px] border-error" : "border border-transparent hover:border-line-light"
      }`}
      {...props}
    >
      <Icon name={icon} size={22} />
      <span className="min-w-0 flex-1">
        <span className={`type-caption block ${error ? "text-error" : "text-text-muted"}`}>{label}</span>
        <span className="type-strong block">{value}</span>
      </span>
      <Icon name="field-right" size={20} />
    </button>
  );
}

/**
 * The place, dates and guests, on every search page.
 * inline: the panel takes its own space (Home) instead of covering the page below.
 * compact: one summary row on phones and tablets (Results).
 */
export default function SearchBar({ search, today, inline = false, compact = false, onOpenChange, onSearch, ref }) {
  const router = useRouter();
  const panelId = useId();
  const root = useRef(null);
  const opener = useRef(null);
  const [draft, setDraft] = useState(() => toDraft(search));
  const [open, setOpen] = useState(null); // "where", "dates" or "guests"
  const [asSheet, setAsSheet] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const found = findErrors(draft);
  const errors = showErrors ? found : {};

  function change(section) {
    setOpen(section);
    onOpenChange?.(Boolean(section));
  }

  function show(section, event) {
    if (event) opener.current = event.currentTarget;
    setAsSheet(!window.matchMedia("(min-width: 64rem)").matches);
    change(section);
  }

  function close() {
    change(null);
    opener.current?.focus();
  }

  // Lets a page open the panel from its own button, such as "Change dates"
  useImperativeHandle(ref, () => ({ open: show }));

  const covers = open && !asSheet && !inline;
  useEffect(() => {
    if (!covers) return;
    const onPointerDown = (event) => {
      if (!root.current.contains(event.target)) change(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  });

  function submit() {
    const section = found.where ? "where" : found.dates ? "dates" : found.ages || found.rooms ? "guests" : null;
    if (section) {
      setShowErrors(true);
      // Missing dates are explained right under the bar. The rest is easier to fix in the panel.
      if (open || section !== "dates") show(section);
      return;
    }
    setShowErrors(false);
    change(null);
    const next = {
      town: draft.town,
      area: draft.area,
      checkIn: draft.checkIn,
      checkOut: draft.checkOut,
      adults: draft.adults,
      children: draft.children,
      rooms: draft.rooms,
    };
    const params = toParams({});
    writeSearch(params, next);
    if (draft.hotel) router.push(`/stays/${draft.hotel}?${params}`);
    else if (onSearch) onSearch(next);
    else router.push(`/stays?${params}`);
  }

  const place = draft.town ? draft.text : "Choose a place";
  const dates =
    draft.checkIn && draft.checkOut ? `${datesText(draft)}, ${nightsText(draft)}` : "Choose your dates";
  const field = (section) => ({
    "aria-expanded": open === section,
    "aria-controls": open ? panelId : undefined,
    onClick: (event) => (open === section ? close() : show(section, event)),
  });

  const panel = open && (
    <SearchPanel
      today={today}
      draft={draft}
      start={open}
      errors={errors}
      onChange={(changes) => setDraft((current) => ({ ...current, ...changes }))}
      onSubmit={submit}
    />
  );
  const datesMessage = errors.dates && (
    <Message title="Choose your dates to see prices">
      Pick a check-in and a checkout date. Everything else you entered is kept.
    </Message>
  );

  return (
    <div
      ref={root}
      className="relative w-full text-ink"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open && !asSheet) close();
      }}
    >
      {compact && (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => show("where", event)}
          className="focus-ring flex min-h-16 w-full items-center gap-3 rounded-control border border-gold bg-white px-4 py-3 text-left lg:hidden"
        >
          <span className="min-w-0 flex-1">
            <span className="type-strong block">{place}</span>
            <span className="type-caption block text-text-muted">
              {draft.checkIn && draft.checkOut ? datesText(draft) : "Choose your dates"}, {guestsText(draft)}
            </span>
          </span>
          <span className="type-strong underline underline-offset-2">Edit</span>
        </button>
      )}

      <div
        className={`flex-col gap-3 rounded-card border border-gold bg-white p-3 shadow-[0_10px_28px_rgb(110_21_48/0.1)] lg:flex lg:flex-row lg:items-center ${
          compact ? "hidden" : "flex"
        }`}
      >
        <Field icon="field-pin" label="Where" value={place} error={errors.where} {...field("where")} />
        <Field
          icon={errors.dates ? "field-calendar-error" : "field-calendar"}
          label="Dates"
          value={dates}
          error={errors.dates}
          {...field("dates")}
        />
        <Field icon="field-user" label="Guests" value={guestsText(draft)} error={errors.ages || errors.rooms} {...field("guests")} />
        <Button className="min-h-16" onClick={submit}>
          Search
        </Button>
      </div>

      {!open && datesMessage && <div className="mt-6">{datesMessage}</div>}

      {open && !asSheet && (
        <div
          id={panelId}
          className={`mt-6 rounded-card bg-white p-6 ${
            inline ? "border border-line-light" : "absolute inset-x-0 top-full z-30 mt-3 border border-line-light shadow-xl"
          }`}
        >
          {datesMessage && <div className="mb-6">{datesMessage}</div>}
          {panel}
        </div>
      )}

      {open && asSheet && (
        <Sheet title="Dates and guests" onClose={close}>
          {datesMessage && <div className="mb-6">{datesMessage}</div>}
          {panel}
        </Sheet>
      )}
    </div>
  );
}
