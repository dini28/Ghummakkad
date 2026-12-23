import Image from "next/image";

/** A photo inside a thin gold line with scooped corners. Each layer sits a little further in. */
export default function PalaceFrame({ photo, alt = "", className = "", photoClassName = "" }) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="scooped-corners absolute inset-0 bg-gold" />
      <div className="scooped-corners absolute inset-(--inset) bg-white [--inset:1.5px]" />
      <div className="scooped-corners absolute inset-(--inset) bg-tint [--inset:9px]">
        <Image
          src={photo}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1200px) 1200px, 100vw"
          className={`object-cover ${photoClassName}`}
        />
      </div>
    </div>
  );
}
