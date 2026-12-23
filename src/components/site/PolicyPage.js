import Ornament from "./Ornament";

/** A page of terms. Each section is { title, text, points }. */
export default function PolicyPage({ title, intro, sections }) {
  return (
    <div className="page-width pb-16 pt-12">
      <div className="mx-auto max-w-[840px] space-y-10">
        <header className="flex flex-col items-center gap-4 text-center">
          <h1 className="type-h1 text-maroon">{title}</h1>
          <Ornament />
          <p className="type-caption text-text-muted">Last updated: September 2026. Ghummakkad Travel Pvt Ltd</p>
        </header>
        <p className="type-large">{intro}</p>
        {sections.map(({ title, text, points }) => (
          <section key={title} className="space-y-3 border-t border-line-light pt-8">
            <h2 className="type-h2">{title}</h2>
            <p>{text}</p>
            {points && <ul className="list-disc space-y-2 pl-6 marker:text-gold">{points}</ul>}
          </section>
        ))}
      </div>
    </div>
  );
}
