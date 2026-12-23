import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import ArchPhoto from "@/components/site/ArchPhoto";
import Button from "@/components/site/Button";
import DestinationCard from "@/components/site/DestinationCard";
import GoldPoint from "@/components/site/GoldPoint";
import HomeHero from "@/components/site/HomeHero";
import HotelCard from "@/components/site/HotelCard";
import Questions from "@/components/site/Questions";
import Routes from "@/components/site/Routes";
import SectionHeading from "@/components/site/SectionHeading";
import StayNeeds from "@/components/site/StayNeeds";
import TextLink from "@/components/site/TextLink";
import TintColumns from "@/components/site/TintColumns";
import { bookingSteps, culture, dishes, seasons, stayKinds, townGuide, words } from "@/data/home";
import { homeQuestions } from "@/data/help";
import { checklists, crafts, routes } from "@/data/planning";
import { hotels } from "@/data/hotels";
import { getTown, morePlaces, towns } from "@/data/towns";
import { dateRangeLong, todayInIndia } from "@/lib/dates";
import { guestsText, nightsText, readSearch, withSearch } from "@/lib/search";
import { staysIn } from "@/lib/stays";

/** Results for one kind of stay, in the searched town if it has any, otherwise in the first town that does. */
function kindHref(type, search) {
  const inTown = staysIn(search.town).some((hotel) => hotel.type === type);
  const town = inTown ? search.town : hotels.find((hotel) => hotel.type === type)?.town;
  return town && `${withSearch("/stays", { ...search, town, area: null })}&${new URLSearchParams({ type })}`;
}

export default async function HomePage() {
  await connection(); // dates depend on today, so this page is made on each visit
  const today = todayInIndia();
  const search = readSearch(new URLSearchParams(), today);

  return (
    <>
      <HomeHero search={search} today={today} />
      <div className="page-width flex flex-col gap-16 pb-16 pt-16">
        <section className="space-y-6">
          <SectionHeading>Where are you going?</SectionHeading>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:gap-6 lg:grid-cols-4">
            {towns.map((town) => (
              <DestinationCard key={town.slug} place={town} href={`/destinations/${town.slug}`} />
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading>Which town suits you?</SectionHeading>
          <ul className="border-t border-line-light">
            {townGuide.map(({ town, goodFor, arrive, allow }) => (
              <li
                key={town}
                className="grid gap-x-6 gap-y-2 border-b border-line-light py-4 md:grid-cols-[150px_1.3fr_1.3fr_1fr] md:items-center"
              >
                <h3 className="type-h2">
                  <Link
                    href={`/destinations/${town}`}
                    className="focus-ring inline-flex min-h-11 items-center text-maroon underline-offset-4 hover:underline"
                  >
                    {getTown(town).name}
                  </Link>
                </h3>
                {[
                  ["Good for", goodFor],
                  ["Getting there", arrive],
                  ["Time to allow", allow],
                ].map(([label, value]) => (
                  <p key={label} className="flex gap-3 md:block">
                    <span className="type-caption w-28 shrink-0 text-text-muted md:block md:w-auto">{label}</span>
                    <span className="block">{value}</span>
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <SectionHeading
            note={`Sample hotels. Totals for ${nightsText(search)}, ${guestsText(search)}, taxes and fees included.`}
          >
            Stays in {getTown(search.town).name}, {dateRangeLong(search.checkIn, search.checkOut)}
          </SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 desk:grid-cols-3">
            {staysIn(search.town)
              .slice(0, 3)
              .map((hotel) => (
                <HotelCard key={hotel.slug} hotel={hotel} search={search} plain />
              ))}
          </div>
          <p className="text-center">
            <TextLink href={withSearch("/stays", search)}>See all stays in {getTown(search.town).name}</TextLink>
          </p>
        </section>

        <section className="space-y-6">
          <SectionHeading>What kind of stay suits you?</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2 desk:grid-cols-4">
            {stayKinds.map(({ type, text, goodFor, checkFirst, link }) => {
              const href = kindHref(type, search);
              return (
                <div
                  key={type}
                  className="flex flex-col items-start gap-3 rounded-card border border-line-light bg-white p-6 desk:row-span-5 desk:grid desk:grid-rows-subgrid"
                >
                  <h3 className="type-h2 text-maroon">{type}</h3>
                  <p className="text-text-muted">{text}</p>
                  <div>
                    <p className="type-strong">Good for</p>
                    <p className="text-text-muted">{goodFor}</p>
                  </div>
                  <div>
                    <p className="type-strong">Check first</p>
                    <p className="text-text-muted">{checkFirst}</p>
                  </div>
                  {href && (
                    <TextLink className="mt-auto justify-self-start" href={href}>
                      {link}
                    </TextLink>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading>What do you need in {getTown(search.town).name}?</SectionHeading>
          <StayNeeds search={search} />
        </section>

        <section className="space-y-6">
          <SectionHeading>What you can check before you book</SectionHeading>
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-3">
            <GoldPoint icon="feature-success" title="The full price">
              Taxes and fees are in the first price you see. It does not go up when you pay.
            </GoldPoint>
            <GoldPoint icon="feature-calendar" title="The cancellation date">
              Every room shows the last day and time you can cancel for free.
            </GoldPoint>
            <GoldPoint icon="feature-phone" title="A person to call">
              The hotel and our support number are on your booking page.
            </GoldPoint>
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading>How booking works</SectionHeading>
          <ol className="grid gap-8 md:grid-cols-2 desk:grid-cols-4">
            {bookingSteps.map(({ title, text }, index) => (
              <li key={title} className="space-y-2 border-t border-gold pt-5">
                <p className="type-h1 text-gold" aria-hidden="true">
                  {index + 1}
                </p>
                <h3 className="type-h3">{title}</h3>
                <p className="text-text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="bg-maroon text-on-maroon">
        <div className="page-width grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,423px)_1fr] lg:gap-20 lg:py-18">
          <ArchPhoto
            photo="/assets/images/web/jaipur.webp"
            alt="Hawa Mahal in Jaipur, with rows of jharokhas"
            sizes="(min-width: 1024px) 423px, 320px"
            className="mx-auto max-w-80 lg:max-w-none"
          />
          <div className="space-y-6">
            <SectionHeading left className="text-white">
              Know Rajasthan before you go
            </SectionHeading>
            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              {culture.map(({ title, text }) => (
                <div key={title} className="space-y-2">
                  <h3 className="type-h3 text-gold-light">{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="page-width flex flex-col gap-16 py-16">
        <section className="grid gap-8 lg:grid-cols-[384px_1fr] lg:gap-16">
          <div className="space-y-5">
            <SectionHeading left>Crafts to look for</SectionHeading>
            <p className="text-text-muted">
              Ask who made it, and whether it was done by hand.
            </p>
          </div>
          <dl className="border-t border-line-light">
            {crafts.map(({ name, text, where }) => (
              <div key={name} className="grid gap-x-6 gap-y-1 border-b border-line-light py-4 md:grid-cols-[180px_1fr_200px] md:items-baseline">
                <dt className="type-h3 text-maroon">{name}</dt>
                <dd>{text}</dd>
                <dd className="text-text-muted">{where}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-6">
          <SectionHeading note="Many places cook without meat. Ask how hot a dish is before you order.">
            Dishes to try
          </SectionHeading>
          <ul className="grid gap-x-8 gap-y-5 md:grid-cols-2 lg:grid-cols-3">
            {dishes.map(({ name, text }) => (
              <li key={name} className="space-y-1 border-l-2 border-gold pl-4">
                <h3 className="type-h3">{name}</h3>
                <p className="text-text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-6">
          <SectionHeading>When to go</SectionHeading>
          <TintColumns items={seasons} />
          <p className="text-center text-text-muted">Festival dates change every year. Check them before you book.</p>
        </section>

        <section className="space-y-6">
          <SectionHeading note="Ideas to start from, not packages. Add nights where you want to slow down.">
            Trips you could take
          </SectionHeading>
          <Routes routes={routes} />
        </section>

        <section className="space-y-6">
          <SectionHeading note="We have no stays in these towns yet, but they are worth a stop on the way.">
            More places to add to your trip
          </SectionHeading>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 md:gap-6 lg:grid-cols-6">
            {morePlaces.map((place) => (
              <DestinationCard key={place.name} place={place} small />
            ))}
          </div>
        </section>

        <section className="grid overflow-hidden rounded-card border border-line-light bg-white md:grid-cols-[2fr_3fr]">
          <div className="relative min-h-56 bg-tint md:min-h-75">
            <Image
              src="/assets/images/web/jaisalmer-fort.webp"
              alt="Jaisalmer Fort and the houses inside its walls, from above"
              fill
              sizes="(min-width: 1200px) 480px, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start justify-center gap-4 p-6 md:p-10 lg:px-12">
            <SectionHeading left>Prefer a planned trip?</SectionHeading>
            <p className="type-large text-text-muted">
              Our travel packages join several towns in one trip, with stays, transport and a guide arranged for you.
            </p>
            <Button kind="secondary" href="/packages">
              See travel packages
            </Button>
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading>Words you will hear</SectionHeading>
          <dl className="grid grid-cols-2 border-l border-t border-line-light lg:grid-cols-3">
            {words.map(({ name, text }) => (
              <div key={name} className="space-y-1 border-b border-r border-line-light p-4 lg:px-6 lg:py-5">
                <dt className="type-h3 text-maroon">{name}</dt>
                <dd className="text-text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="space-y-6">
          <SectionHeading>Before you leave home</SectionHeading>
          <div className="grid gap-6 md:grid-cols-2">
            {checklists.map(({ title, items }) => (
              <div key={title} className="space-y-4 bg-tint p-6 lg:p-8">
                <h3 className="type-h2 text-maroon">{title}</h3>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 size-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[384px_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-5">
            <SectionHeading left>Questions before you book</SectionHeading>
            <p className="text-text-muted">Not here? The help page has more answers and a way to reach us.</p>
            <Button kind="secondary" href="/help">
              Help and contact
            </Button>
          </div>
          <Questions items={homeQuestions} />
        </section>
      </div>
    </>
  );
}
