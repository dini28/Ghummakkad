import Image from "next/image";

/** An icon exported from Figma. Size must match the file, so shapes are never stretched. */
export default function Icon({ name, size = 24, className = "" }) {
  return (
    <Image
      src={`/assets/icons/ui/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
    />
  );
}
