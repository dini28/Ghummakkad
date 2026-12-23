import Link from "next/link";

export default function TextLink({ className = "", ...props }) {
  return (
    <Link
      className={`type-strong focus-ring inline-flex min-h-11 items-center rounded-small text-maroon underline underline-offset-2 hover:decoration-2 ${className}`}
      {...props}
    />
  );
}
