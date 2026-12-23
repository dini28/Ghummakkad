const box = "focus-ring w-full rounded-control border border-control-line bg-white px-4 font-normal";

/** A labelled field. Use as="select" or as="textarea" for the other kinds. */
export default function TextField({ label, as: Tag = "input", className = "", ...props }) {
  return (
    <label className={`type-strong flex min-w-0 flex-col gap-2 ${className}`}>
      {label}
      <Tag className={`${box} ${Tag === "textarea" ? "resize-y py-3" : "min-h-13"}`} {...props} />
    </label>
  );
}
