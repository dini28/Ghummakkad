import Link from "next/link";
import { withSearch } from "@/lib/search";
import { needsIn } from "@/lib/stays";
import Icon from "./Icon";

/** Links to results in the searched town, one for each thing at least one stay there has. */
export default function StayNeeds({ search }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {needsIn(search.town).map(({ key, label, count }) => (
        <li key={key}>
          <Link
            href={`${withSearch("/stays", search)}&with=${key}`}
            className="focus-ring flex h-full items-center gap-4 rounded-card border border-line-light bg-white px-5 py-4 transition-colors hover:border-gold hover:bg-tint"
          >
            <span className="min-w-0 flex-1">
              <span className="type-strong block text-maroon">{label}</span>
              <span className="type-caption block text-text-muted">
                {count} sample {count === 1 ? "stay" : "stays"}
              </span>
            </span>
            <Icon name="field-right" size={20} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
