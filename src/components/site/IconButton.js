import Icon from "./Icon";

export default function IconButton({ icon, size = 22, label, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`focus-ring flex size-11 shrink-0 items-center justify-center rounded-full border border-line-light bg-white transition-colors hover:bg-tint disabled:opacity-40 disabled:hover:bg-white ${className}`}
      {...props}
    >
      <Icon name={icon} size={size} />
    </button>
  );
}
