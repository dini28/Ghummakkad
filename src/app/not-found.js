import { connection } from "next/server";
import Button from "@/components/site/Button";
import SearchBar from "@/components/site/SearchBar";
import { todayInIndia } from "@/lib/dates";
import { readSearch } from "@/lib/search";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  await connection();
  const today = todayInIndia();
  return (
    <div className="page-width flex min-h-155 flex-col gap-5 pb-16 pt-12">
      <h1 className="type-display text-maroon">We cannot find that page</h1>
      <p className="type-large text-text-muted">
        The link may be old or typed wrong. Search for a stay or go back to the start.
      </p>
      <SearchBar search={readSearch(new URLSearchParams(), today)} today={today} />
      <div className="flex flex-wrap gap-4">
        <Button kind="secondary" href="/">
          Go to home
        </Button>
        <Button kind="secondary" href="/help">
          Get help
        </Button>
      </div>
    </div>
  );
}
