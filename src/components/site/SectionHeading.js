import Ornament from "./Ornament";

/** A heading with the gold ornament, and a line of text if there is one. Centred unless left is set. */
export default function SectionHeading({ children, note, left = false, className = "" }) {
  return (
    <div className={`flex flex-col gap-4 ${left ? "items-start" : "items-center text-center"}`}>
      <h2 className={`type-h1 ${className}`}>{children}</h2>
      <Ornament />
      {note && <p className="text-text-muted">{note}</p>}
    </div>
  );
}
