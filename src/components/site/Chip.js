import Icon from "./Icon";

export default function Chip({ selected, className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={`type-strong focus-ring inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 ${
        selected ? "border-maroon bg-maroon text-white" : "border-control-line bg-white text-ink hover:bg-tint"
      } ${className}`}
      {...props}
    >
      {selected && <Icon name="check-gold" size={18} />}
      {children}
    </button>
  );
}
