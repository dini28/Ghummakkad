import Icon from "./Icon";

/** A radio button or tick box. The whole row can be pressed. */
export default function Choice({ type = "checkbox", label, note, checked, ...props }) {
  const shape = type === "radio" ? "rounded-full" : "rounded-[6px]";
  return (
    <label className="relative flex min-h-12 items-center gap-3 py-2">
      <input
        type={type}
        checked={checked}
        className="peer absolute size-6 appearance-none opacity-0"
        {...props}
      />
      <span
        className={`flex size-6 shrink-0 items-center justify-center outline-offset-2 peer-focus-visible:outline-3 peer-focus-visible:outline-ink ${shape} ${
          checked
            ? type === "checkbox"
              ? "bg-maroon"
              : ""
            : "border-[1.5px] border-control-line bg-white"
        }`}
      >
        {checked &&
          (type === "radio" ? <Icon name="radio-selected" /> : <Icon name="check-gold" size={18} />)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="type-strong block">{label}</span>
        {note && <span className="type-caption block text-text-muted">{note}</span>}
      </span>
    </label>
  );
}
