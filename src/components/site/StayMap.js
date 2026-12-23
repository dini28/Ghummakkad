import Image from "next/image";
import { rupees } from "@/lib/stays";
import Chip from "./Chip";

/** A drawing that stands in for a real map until a map service is chosen. */
export default function StayMap({ stays, selected, onSelect }) {
  return (
    <div className="relative h-[min(70vh,520px)] overflow-hidden rounded-card border border-line-light bg-tint lg:h-215">
      <Image src="/assets/images/map-illustration.svg" alt="" fill className="object-fill" />
      <div role="group" aria-label="Prices on the map">
        {stays.map(({ hotel, total }) => (
          <Chip
            key={hotel.slug}
            selected={hotel.slug === selected}
            aria-pressed={hotel.slug === selected}
            aria-label={`${hotel.name}, ${rupees(total)} total`}
            onClick={() => onSelect(hotel.slug)}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${hotel.pin.x}%`, top: `${hotel.pin.y}%` }}
          >
            {rupees(total)}
          </Chip>
        ))}
      </div>
      <p className="type-caption absolute bottom-4 left-4 rounded-small bg-white p-3">
        Illustration, not a real map.
      </p>
    </div>
  );
}
