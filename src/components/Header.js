"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Sheet from "@/components/site/Sheet";

const links = [
  { href: "/stays", label: "Stays" },
  { href: "/destinations", label: "Destinations" },
  { href: "/help", label: "Help" },
  { href: "/saved", label: "Saved" },
  { href: "/bookings", label: "My bookings" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const current = (href) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="border-b border-gold bg-white">
      <div className="page-width flex min-h-16 items-center gap-8 py-2 lg:min-h-20 lg:py-4">
        <Link href="/" className="type-wordmark focus-ring mr-auto text-maroon rounded-small">
          Ghummakkad
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={current(href)}
              className="type-strong focus-ring flex h-11 items-center rounded-small underline-offset-8 decoration-gold decoration-2 hover:underline aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/login"
            className="type-button focus-ring flex min-h-13 items-center rounded-control border-[1.5px] border-maroon bg-white px-6 py-3 text-maroon transition-colors hover:bg-tint"
          >
            Log in
          </Link>
        </nav>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
          className="type-strong focus-ring min-h-11 rounded-control border-[1.5px] border-maroon px-4 text-maroon lg:hidden"
        >
          Menu
        </button>
      </div>
      {menuOpen && (
        <Sheet title="Menu" onClose={() => setMenuOpen(false)}>
          <nav aria-label="Main" className="flex flex-col">
            {[...links, { href: "/packages", label: "Travel packages" }].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={current(href)}
                onClick={() => setMenuOpen(false)}
                className="type-h3 focus-ring flex min-h-14 items-center border-b border-line-light"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="type-button focus-ring mt-6 flex min-h-13 items-center justify-center rounded-control bg-maroon px-6 py-3 text-white"
            >
              Log in
            </Link>
          </nav>
        </Sheet>
      )}
    </header>
  );
}
