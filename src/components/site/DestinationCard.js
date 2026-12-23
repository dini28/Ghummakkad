import Link from "next/link";
import ArchPhoto from "./ArchPhoto";

export default function DestinationCard({ place, href, note, small = false, heading: Heading = "h3" }) {
  return (
    <div className="group relative flex min-w-0 flex-col gap-3 text-center">
      <ArchPhoto
        photo={place.photo}
        alt={place.photoAlt}
        sizes={small ? "(min-width: 1024px) 180px, (min-width: 768px) 33vw, 50vw" : "(min-width: 1200px) 282px, 50vw"}
      />
      <div className="space-y-1">
        <Heading className={`${small ? "type-h3" : "type-h2"} text-maroon`}>
          {href ? (
            <Link
              href={href}
              className="outline-none after:absolute after:-inset-1 after:rounded-card focus-visible:after:outline-3 focus-visible:after:outline-ink"
            >
              {place.name}
            </Link>
          ) : (
            place.name
          )}
        </Heading>
        <p className="text-text-muted">{place.line}</p>
        {note && <p className="type-caption text-text-muted">{note}</p>}
      </div>
    </div>
  );
}
