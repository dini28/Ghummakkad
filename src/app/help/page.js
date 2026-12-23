import Icon from "@/components/site/Icon";
import Questions from "@/components/site/Questions";
import SendForm from "@/components/site/SendForm";
import TextField from "@/components/site/TextField";
import TextLink from "@/components/site/TextLink";
import { helpTopics } from "@/data/help";

export const metadata = {
  title: "Help and contact",
  description: "Answers about booking, prices, cancelling and check-in, and how to reach us.",
};

const box = "rounded-card border border-line-light bg-white p-5 md:p-6";

export default function HelpPage() {
  return (
    <div className="page-width space-y-6 pb-16 pt-12">
      <h1 className="type-h1 text-maroon">How can we help?</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px] desk:grid-cols-[784px_1fr] desk:gap-8">
        {/* First on phones, since someone at the hotel needs it fastest */}
        <aside className="space-y-6 lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1">
          <section className={`${box} space-y-3`}>
            <h2 className="type-h2">Already travelling?</h2>
            <p>Call us if you have a problem at the hotel.</p>
            <p className="flex items-center gap-3">
              <Icon name="feature-phone" size={28} />
              [Support phone number]
            </p>
            <p className="flex items-center gap-3">
              <Icon name="feature-calendar" size={28} />
              [Opening hours]
            </p>
          </section>
          <nav aria-labelledby="useful-pages" className={`${box} hidden lg:block`}>
            <UsefulPages id="useful-pages" />
          </nav>
        </aside>

        <div className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-1">
          <section className={`${box} space-y-8`}>
            <h2 className="type-h2">Common questions</h2>
            {helpTopics.map(({ title, questions }, index) => (
              <div key={title} className="space-y-3">
                <h3 className="type-strong text-maroon">{title}</h3>
                <Questions items={questions} openFirst={index === 0} heading="h4" />
              </div>
            ))}
          </section>
          <section id="write" className={`${box} space-y-5`}>
            <h2 className="type-h2">Write to us</h2>
            <SendForm form="help">
              <TextField
                label="Booking number (optional)"
                name="booking"
                placeholder="For example, SAMPLE-1042"
                autoComplete="off"
                maxLength={200}
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                placeholder="Your email"
                autoComplete="email"
                maxLength={200}
                required
              />
              <div className="space-y-2">
                <TextField
                  label="What do you need?"
                  name="message"
                  as="textarea"
                  rows="4"
                  placeholder="Tell us what happened"
                  maxLength={5000}
                  required
                />
                <p className="type-caption text-text-muted">[Reply time to confirm]</p>
              </div>
            </SendForm>
          </section>
          <nav aria-labelledby="useful-pages-phone" className={`${box} lg:hidden`}>
            <UsefulPages id="useful-pages-phone" />
          </nav>
        </div>
      </div>
    </div>
  );
}

function UsefulPages({ id }) {
  return (
    <>
      <h2 id={id} className="type-h2 mb-2">
        Useful pages
      </h2>
      <ul>
        <li>
          <TextLink href="/bookings">My bookings</TextLink>
        </li>
        <li>
          <TextLink href="/destinations">Areas in each town</TextLink>
        </li>
        <li>
          <TextLink href="/cancellation-policy">Cancelling a travel package</TextLink>
        </li>
        <li>
          <TextLink href="/contact">Our office and email</TextLink>
        </li>
      </ul>
    </>
  );
}
