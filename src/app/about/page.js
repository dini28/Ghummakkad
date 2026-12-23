import Image from "next/image";
import Button from "@/components/site/Button";
import GoldPoint from "@/components/site/GoldPoint";
import PhotoHero from "@/components/site/PhotoHero";
import SectionHeading from "@/components/site/SectionHeading";

export const metadata = {
  title: "About us",
  description: "How Ghummakkad began, and what we promise travellers in Rajasthan.",
};

const numbers = [
  ["10k+", "Happy travellers"],
  ["50+", "Curated itineraries"],
  ["100%", "Private and verified"],
];

const promises = [
  ["Local Rajasthan experts", "Born and raised guides"],
  ["Verified hotels and guides", "100% vetted properties"],
  ["Custom private tours", "Tailored to your pace"],
  ["Transparent pricing", "No hidden charges"],
  ["24/7 travel support", "Always by your side"],
];

export default function AboutPage() {
  return (
    <>
      <PhotoHero
        photo="/assets/images/web/jaisalmer.webp"
        title="Crafting timeless travel stories"
        text="We don't just show you Rajasthan; we invite you to live its legacy, breathe its history, and become part of its royal tale."
      />
      <div className="page-width flex flex-col gap-16 py-16">
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative h-72 bg-tint md:h-120">
            <Image
              src="/assets/images/web/mandawa.webp"
              alt="Painted walls and small windows of a haveli"
              fill
              sizes="(min-width: 1024px) 568px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5">
            <h2 className="type-h1 text-maroon">Where tradition meets wanderlust</h2>
            <p>
              <strong>Ghummakkad</strong> was born from a simple yet profound realization: travel is not simply arriving
              at a landmark, but the stories you gather along the way.
            </p>
            <p>
              Deeply rooted in the soil of Rajasthan, we started as a small circle of heritage enthusiasts passionate
              about sharing the unseen side of this majestic land. From the hidden alleyways of Jodhpur to the silent
              dunes of Jaisalmer, we curated experiences that go beyond the guidebooks.
            </p>
            <p>
              Today, we are proud to be Rajasthan’s most trusted bespoke travel companion, bridging the gap between the
              modern traveler and the ancient soul of Rajputana.
            </p>
            <dl className="flex flex-wrap gap-x-10 gap-y-4 border-t border-line-light pt-5">
              {numbers.map(([number, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="type-caption text-text-muted">{label}</dt>
                  <dd className="type-price text-maroon">{number}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            className="text-maroon"
            note="Every element of our journeys is governed by five foundational pillars of hospitality."
          >
            The Ghummakkad difference
          </SectionHeading>
          <div className="grid gap-8 md:grid-cols-3 desk:grid-cols-5">
            {promises.map(([title, text]) => (
              <GoldPoint key={title} title={title}>
                {text}
              </GoldPoint>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            className="text-maroon"
            note="Let our local curators craft a personalized itinerary just for you. No stress, fully private, unforgettable memories."
          >
            Ready to start your royal journey?
          </SectionHeading>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/contact">Plan my trip</Button>
            <Button href="/packages" kind="secondary">
              Browse all packages
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
