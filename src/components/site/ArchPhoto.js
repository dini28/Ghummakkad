import Image from "next/image";

// The gold line around the photo. arch.svg has the same shape, 8px further in.
const archLine = "M1 315V121C1 51.4 76.14 44.2 141 1C205.86 44.2 281 51.4 281 121V315Z";

/** A photo in a pointed arch with a thin gold line. */
export default function ArchPhoto({ photo, alt = "", sizes, className = "" }) {
  return (
    <div className={`relative aspect-[282/316] w-full ${className}`}>
      <div className="absolute inset-0 overflow-hidden bg-tint mask-[url(/assets/images/arch.svg)] mask-size-[100%_100%]">
        <Image
          src={photo}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-103"
        />
      </div>
      <svg viewBox="0 0 282 316" className="absolute inset-0 size-full text-gold" aria-hidden="true">
        <path d={archLine} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
