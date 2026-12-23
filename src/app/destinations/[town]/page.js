import { notFound } from "next/navigation";
import { connection } from "next/server";
import Button from "@/components/site/Button";
import DestinationCard from "@/components/site/DestinationCard";
import HotelCard from "@/components/site/HotelCard";
import Icon from "@/components/site/Icon";
import PhotoHero from "@/components/site/PhotoHero";
import Routes from "@/components/site/Routes";
import SearchBar from "@/components/site/SearchBar";
import SectionHeading from "@/components/site/SectionHeading";
import StayNeeds from "@/components/site/StayNeeds";
import TextLink from "@/components/site/TextLink";
import TintColumns from "@/components/site/TintColumns";
import { routes } from "@/data/planning";
import { getTown, localCustoms, towns } from "@/data/towns";
import { todayInIndia } from "@/lib/dates";
import { guestsText, nightsText, readSearch, withSearch } from "@/lib/search";
import { staysIn } from "@/lib/stays";

export async function generateMetadata({ params }) {
  const town = getTown((await params).town);
  if (!town) return {};
  return { title: `Stay in ${town.name}`, description: `${town.line}. Compare areas and see stays in ${town.name}.` };
}

export default async function DestinationPage({ params }) {
  const town = getTown((await params).town);
  if (!town) notFound();
  await connection();
  const today = todayInIndia();
  const search = readSearch(new URLSearchParams({ town: town.slug }), today);
  const stays = staysIn(town.slug);

  return (
    <>
      <PhotoHero
        photo={town.photo}
        title={`Stay in ${town.name}`}
        text="Choose an area first. It changes how much time you spend travelling."
      >
        <SearchBar search={search} today={today} />
      </PhotoHero>

      <div className="page-width flex flex-col gap-16 pb-16 pt-16">
        <section className="space-y-6">
          <SectionHeading className="text-maroon">Which area suits you?</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {town.areas.map((area) => {
              const hasStays = staysIn(town.slug, area.slug).length > 0;
              return (
                <div
                  key={area.slug}
                  className="flex flex-col items-start gap-2 rounded-card border border-line-light bg-white p-6"
                >
                  <Icon name="feature-pin" size={28} />
                  <h3 className="type-h2">{area.name}</h3>
                  <p>{area.text}</p>
                  {hasStays ? (
                    <Button kind="text" className="mt-auto" href={withSearch("/stays", { ...search, area: area.slug })}>
                      See stays in {area.name}
                    </Button>
                  ) : (
                    <p className="mt-auto flex min-h-13 items-center text-text-muted">No stays here yet</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            className="text-maroon"
            note={`Sample hotels. Totals for ${nightsText(search)}, ${guestsText(search)}, taxes and fees included.`}
          >
            Stays in {town.name}
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 desk:grid-cols-3">
            {stays.slice(0, 3).map((hotel) => (
              <HotelCard key={hotel.slug} hotel={hotel} search={search} />
            ))}
          </div>
          <p className="text-center">
            <TextLink href={withSearch("/stays", search)}>See all stays in {town.name}</TextLink>
          </p>
        </section>

        {stays.length > 1 && (
          <section className="space-y-6">
            <SectionHeading className="text-maroon">What do you need in {town.name}?</SectionHeading>
            <StayNeeds search={search} />
          </section>
        )}
      </div>

      <section className="bg-maroon text-on-maroon">
        <div className="page-width space-y-6 py-16">
          <SectionHeading className="text-white">What {town.name} is known for</SectionHeading>
          <div className="grid gap-8 md:grid-cols-2 desk:grid-cols-4">
            {town.knownFor.map(({ title, text }) => (
              <div key={title} className="space-y-2 border-t border-gold pt-5">
                <h3 className="type-h3 text-gold-light">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="page-width flex flex-col gap-16 py-16">
        <section className="space-y-6">
          <SectionHeading className="text-maroon">One day in {town.name}</SectionHeading>
          <TintColumns items={town.dayPlan} />
        </section>

        <section className="space-y-6">
          <SectionHeading className="text-maroon">Good to know</SectionHeading>
          <dl className="grid gap-x-8 gap-y-6 md:grid-cols-3">
            {[
              ["Getting there", town.gettingThere],
              ["Weather", town.weather],
              ["Local customs", localCustoms],
            ].map(([title, text]) => (
              <div key={title} className="space-y-2">
                <dt className="type-h3">{title}</dt>
                <dd className="text-text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="text-center text-text-muted">[Check these notes with a local before launch.]</p>
        </section>

        <section className="space-y-6">
          <SectionHeading
            className="text-maroon"
            note="Ideas to start from, not packages. Add nights where you want to slow down."
          >
            Trips that include {town.name}
          </SectionHeading>
          <Routes routes={routes.filter(({ stops }) => stops.some((stop) => stop.town === town.slug))} />
        </section>

        <section className="space-y-6">
          <SectionHeading className="text-maroon">Where to go after {town.name}</SectionHeading>
          <div className="mx-auto grid max-w-[894px] grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-6">
            {towns
              .filter((other) => other.slug !== town.slug)
              .map((other) => (
                <DestinationCard key={other.slug} place={other} href={`/destinations/${other.slug}`} />
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
