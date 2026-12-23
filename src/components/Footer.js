import Link from "next/link";

const columns = [
  {
    title: "Stay",
    links: [
      { href: "/stays", label: "Find a hotel" },
      { href: "/destinations", label: "Destinations" },
      { href: "/packages", label: "Travel packages" },
    ],
  },
  {
    title: "Your trip",
    links: [
      { href: "/bookings", label: "My bookings" },
      { href: "/saved", label: "Saved hotels" },
      { href: "/help", label: "Help and contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms-conditions", label: "Terms" },
      { href: "/cancellation-policy", label: "Cancellation policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-maroon text-white">
      <div className="page-width flex flex-col gap-8 pb-8 pt-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-[1fr_200px_200px_200px] lg:gap-12">
          <div className="col-span-full space-y-2 lg:col-span-1">
            <p className="type-wordmark">Ghummakkad</p>
            <p className="text-on-maroon">Hotels across Rajasthan, with the full price shown before you pay.</p>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="type-strong text-gold-light">{column.title}</p>
              <ul>
                {column.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="focus-ring-light flex h-11 items-center rounded-small underline-offset-4 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="type-caption text-on-maroon">
          Design sample. Hotels, prices, ratings and terms are examples, not real offers.
        </p>
      </div>
    </footer>
  );
}
