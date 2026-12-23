import Image from "next/image";
import Link from "next/link";
import { nightsText, withSearch } from "@/lib/search";
import { hotelFacts, hotelPlace, rupees, stayTotal } from "@/lib/stays";
import Icon from "./Icon";
import SaveButton from "./SaveButton";

/** Upright by default. With plain, there is no box around it. With wide, the photo sits on the left from 768px up. On the map page, onHighlight picks its price pin. */
export default function HotelCard({
  hotel,
  search,
  wide = false,
  plain = false,
  cancelBy,
  selected = false,
  heading: Heading = "h3",
  id,
  onHighlight,
}) {
  return (
    <article
      id={id}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
      className={`relative flex shrink-0 scroll-mt-4 flex-col overflow-hidden rounded-card bg-white text-ink ${
        plain
          ? ""
          : `border transition-shadow hover:shadow-md ${selected ? "border-maroon ring-1 ring-maroon" : "border-line-light"}`
      } ${wide ? "md:flex-row" : ""}`}
    >
      <div className={`relative h-50 shrink-0 bg-tint ${wide ? "md:h-auto md:w-70" : ""}`}>
        <Image
          src={hotel.photo}
          alt="Sample photo, not the hotel"
          fill
          sizes={wide ? "(min-width: 768px) 280px, 100vw" : "(min-width: 1200px) 384px, (min-width: 768px) 50vw, 100vw"}
          className="object-cover"
        />
      </div>
      <div
        className={`flex min-w-0 flex-1 flex-col ${wide ? "gap-1 p-4 md:gap-2 md:p-6" : plain ? "gap-1 pt-3.5" : "gap-1 p-4"}`}
      >
        <Heading className="type-h3">
          <Link
            href={withSearch(`/stays/${hotel.slug}`, search)}
            className="outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-ink"
          >
            {hotel.name}
          </Link>
        </Heading>
        <p className="type-caption flex items-center gap-1">
          <Icon name="rating-star" size={16} />
          {hotel.rating}, sample rating
        </p>
        <p className="type-caption text-text-muted">{hotelPlace(hotel)}</p>
        <p className="type-caption text-text-muted">{hotelFacts(hotel)}</p>
        {cancelBy && <p className="type-caption text-success">Cancel free until {cancelBy}</p>}
        <div className={wide ? "flex items-center gap-4 pt-2 md:mt-auto md:pt-3" : "pt-2"}>
          <div className="min-w-0 flex-1">
            <p className="type-price text-maroon">{rupees(stayTotal(hotel, search))} total</p>
            <p className="type-caption text-text-muted">{nightsText(search)}, taxes and fees included</p>
          </div>
          {wide && (
            <span
              aria-hidden="true"
              className="type-button flex min-h-13 shrink-0 items-center rounded-control bg-maroon px-6 text-white py-3"
            >
              See rooms
            </span>
          )}
        </div>
      </div>
      <SaveButton hotel={hotel} className={`absolute top-3 ${wide ? "right-2.5 md:right-3" : "right-2.5"}`} />
    </article>
  );
}
