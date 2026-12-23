import Link from "next/link";

const kinds = {
  primary: "bg-maroon px-6 text-white hover:bg-maroon-dark",
  secondary: "border-[1.5px] border-maroon bg-white px-6 text-maroon hover:bg-tint",
  text: "px-1 text-maroon underline underline-offset-2 hover:decoration-2",
};

/** A link when it has href, otherwise a button. */
export default function Button({ kind = "primary", href, className = "", ...props }) {
  const classes = `type-button focus-ring inline-flex min-h-13 items-center justify-center gap-2 rounded-control py-3 text-center transition-colors disabled:opacity-50 ${kinds[kind]} ${className}`;
  if (href) return <Link href={href} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
