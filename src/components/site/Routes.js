import Link from "next/link";

/** Trip ideas, each with its stops on a gold line. */
export default function Routes({ routes }) {
  return (
    <div className={`grid gap-6 ${routes.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
      {routes.map(({ title, nights, text, stops }) => (
        <div key={title} className="space-y-4 rounded-card border border-line-light bg-white p-6">
          <div className="space-y-1">
            <h3 className="type-h2 text-maroon">{title}</h3>
            <p className="type-strong">{nights}</p>
          </div>
          <p className="text-text-muted">{text}</p>
          <ol>
            {stops.map(({ name, town, note }) => (
              <li
                key={name}
                className="relative pb-5 pl-7 before:absolute before:bottom-0 before:left-[5px] before:top-4 before:w-px before:bg-gold last:pb-0 last:before:hidden"
              >
                <span className="absolute left-px top-3 size-2.5 rotate-45 bg-gold" aria-hidden="true" />
                {town ? (
                  <Link
                    href={`/destinations/${town}`}
                    className="type-h3 focus-ring inline-block py-1 underline-offset-4 hover:underline"
                  >
                    {name}
                  </Link>
                ) : (
                  <p className="type-h3 py-1">{name}</p>
                )}
                <p className="text-text-muted">{note}</p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
