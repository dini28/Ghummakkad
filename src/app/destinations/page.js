import { connection } from "next/server";
import DestinationCard from "@/components/site/DestinationCard";
import Ornament from "@/components/site/Ornament";
import Routes from "@/components/site/Routes";
import SearchBar from "@/components/site/SearchBar";
import SectionHeading from "@/components/site/SectionHeading";
import TintColumns from "@/components/site/TintColumns";
import { seasons } from "@/data/home";
import { routes } from "@/data/planning";
import { morePlaces, towns } from "@/data/towns";
import { todayInIndia } from "@/lib/dates";
import { readSearch } from "@/lib/search";
import { staysIn } from "@/lib/stays";

export const metadata = {
  title: "Destinations",
  description: "Towns in Rajasthan where you can find a stay on Ghummakkad.",
};

export default async function DestinationsPage() {
  await connection();
  const today = todayInIndia();

  return (
    <div className="page-width flex flex-col gap-16 pb-16 pt-12">
      <section className="space-y-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="type-display text-maroon">Where to stay in Rajasthan</h1>
          <Ornament />
          <p className="type-large text-text-muted">Pick a town to compare its areas and see its stays.</p>
        </div>
        <SearchBar search={readSearch(new URLSearchParams(), today)} today={today} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 pt-4 md:gap-6 lg:grid-cols-4">
          {towns.map((town) => {
            const stays = staysIn(town.slug).length;
            return (
              <DestinationCard
                key={town.slug}
                place={town}
                href={`/destinations/${town.slug}`}
                heading="h2"
                note={`${stays} sample ${stays === 1 ? "stay" : "stays"}`}
              />
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          className="text-maroon"
          note="Ideas to start from, not packages. Add nights where you want to slow down."
        >
          Trips you could take
        </SectionHeading>
        <Routes routes={routes} />
      </section>

      <section className="space-y-6">
        <SectionHeading className="text-maroon">When to go</SectionHeading>
        <TintColumns items={seasons} />
        <p className="text-center text-text-muted">Festival dates change every year. Check them before you book.</p>
      </section>

      <section className="space-y-6">
        <SectionHeading className="text-maroon" note="We have no stays in these towns yet.">
          More places to visit
        </SectionHeading>
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-6">
          {morePlaces.map((place) => (
            <DestinationCard key={place.name} place={place} />
          ))}
        </div>
      </section>
    </div>
  );
}
