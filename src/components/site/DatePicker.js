"use client";

import { useEffect, useRef, useState } from "react";
import { addDays, addMonths, longDay, monthName, monthWeeks, shortDay } from "@/lib/dates";
import { nightsText } from "@/lib/search";
import IconButton from "./IconButton";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

export default function DatePicker({ today, checkIn, checkOut, onChange }) {
  const lastDay = addDays(today, 365);
  const [month, setMonth] = useState((checkIn ?? today).slice(0, 7));
  const [cursor, setCursor] = useState(checkIn ?? today);
  const moveFocus = useRef(false);
  const cursorButton = useRef(null);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    cursorButton.current?.focus();
  }, [cursor]);

  // One day per month can be reached with Tab. Arrow keys move from there.
  const firstDay = `${month}-01` < today ? today : `${month}-01`;
  const tabStop = cursor.startsWith(month) ? cursor : firstDay;

  function pick(day) {
    setCursor(day);
    if (checkIn && !checkOut && day > checkIn) onChange(checkIn, day);
    else onChange(day, null);
  }

  function onKeyDown(event) {
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    const next = addDays(tabStop, step);
    if (next < today || next > lastDay) return;
    moveFocus.current = true;
    setMonth(next.slice(0, 7));
    setCursor(next);
  }

  const summary = !checkIn
    ? "Choose a check-in date."
    : !checkOut
      ? `Check-in ${shortDay(checkIn)}. Now choose a checkout date.`
      : `Check-in ${shortDay(checkIn)}, checkout ${shortDay(checkOut)}. ${nightsText({ checkIn, checkOut })}.`;

  return (
    <div className="flex flex-col gap-2 rounded-card border border-line-light bg-white p-4">
      <div className="flex items-center gap-2">
        <IconButton
          icon="button-back"
          label="Previous month"
          disabled={month <= today.slice(0, 7)}
          onClick={() => setMonth(addMonths(month, -1))}
        />
        <p className="type-h3 flex-1 text-center" aria-live="polite">
          {monthName(month)}
        </p>
        <IconButton
          icon="button-right"
          label="Next month"
          disabled={month >= lastDay.slice(0, 7)}
          onClick={() => setMonth(addMonths(month, 1))}
        />
      </div>
      <div className="type-caption grid grid-cols-7 text-center text-text-muted" aria-hidden="true">
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="flex flex-col gap-2" onKeyDown={onKeyDown}>
        {monthWeeks(month).map((week, index) => (
          <div key={index} className="grid grid-cols-7">
            {week.map((day, column) => {
              if (!day) return <span key={column} className="h-12" />;
              const isEnd = day === checkIn || day === checkOut;
              const inRange = checkOut && day > checkIn && day < checkOut;
              const role = day === checkIn ? ", check-in" : day === checkOut ? ", checkout" : "";
              return (
                <button
                  key={day}
                  ref={day === tabStop ? cursorButton : undefined}
                  type="button"
                  tabIndex={day === tabStop ? 0 : -1}
                  disabled={day < today || day > lastDay}
                  aria-label={`${longDay(day)}${role}`}
                  aria-pressed={isEnd}
                  onClick={() => pick(day)}
                  className={`focus-ring h-12 focus-visible:z-10 disabled:text-text-muted disabled:line-through disabled:opacity-60 ${
                    isEnd
                      ? "rounded-small bg-maroon font-semibold text-white"
                      : inRange
                        ? "bg-tint"
                        : "enabled:hover:rounded-small enabled:hover:bg-tint"
                  }`}
                >
                  {Number(day.slice(8))}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex min-h-6 items-center justify-between gap-3">
        <p className="type-caption" aria-live="polite">
          {summary}
        </p>
        {checkIn && (
          <button
            type="button"
            onClick={() => onChange(null, null)}
            className="type-caption focus-ring shrink-0 rounded-small py-1 font-semibold underline underline-offset-2"
          >
            Clear dates
          </button>
        )}
      </div>
    </div>
  );
}
