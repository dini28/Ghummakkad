"use client";

import { useSaved } from "@/lib/useSaved";
import IconButton from "./IconButton";

export default function SaveButton({ hotel, className }) {
  const { saved, toggle } = useSaved();
  const isSaved = saved.includes(hotel.slug);
  return (
    <IconButton
      icon={isSaved ? "saved" : "button-heart"}
      size={isSaved ? 24 : 22}
      label={`Save ${hotel.name}`}
      aria-pressed={isSaved}
      className={className}
      onClick={() => toggle(hotel.slug)}
    />
  );
}
