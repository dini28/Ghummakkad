import Icon from "@/components/site/Icon";
import PhotoHero from "@/components/site/PhotoHero";
import SendForm from "@/components/site/SendForm";
import TextField from "@/components/site/TextField";

const field = (name) => ({ name, required: true, maxLength: name === "message" ? 5000 : 200 });

export default function ContactPage() {
  return (
    <>
      <PhotoHero
        photo="/assets/images/web/udaipur.webp"
        title="Get in touch"
        text="Have questions about our itineraries or want to plan a custom Rajasthan tour? Our local travel experts are ready to assist you."
      />
      <div className="page-width grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="space-y-6">
          <h2 className="type-h1 text-maroon">Plan your Rajasthan trip</h2>
          <p>
            Every journey with Ghummakkad is crafted with authentic heritage insight. Speak directly with our dedicated
            coordinators in Jaipur to curate your route, select palace rooms, or ask anything about travelling across
            Rajasthan.
          </p>
          <dl className="space-y-5">
            <Contact icon="feature-pin" title="Office">
              123, MI Road, C-Scheme, Jaipur, Rajasthan 302001, India
            </Contact>
            <Contact icon="feature-mail" title="Email">
              <ContactLink href="mailto:hello@ghummakkad.com">hello@ghummakkad.com</ContactLink>
              <ContactLink href="mailto:support@ghummakkad.com">support@ghummakkad.com</ContactLink>
            </Contact>
            <Contact icon="feature-phone" title="Phone and WhatsApp">
              <ContactLink href="tel:+918882221111">+91 888 222 1111</ContactLink>
              <ContactLink href="tel:+919876543210">+91 98765 43210</ContactLink>
            </Contact>
          </dl>
        </div>

        <div className="border border-line-light p-5 md:p-8">
          <h2 className="type-h2 mb-5">Send a message</h2>
          <SendForm form="contact" buttonClass="w-full">
            <div className="grid gap-5 md:grid-cols-2">
              <TextField label="Full name" autoComplete="name" {...field("name")} />
              <TextField label="Email address" type="email" autoComplete="email" {...field("email")} />
              <TextField label="Phone number" type="tel" autoComplete="tel" {...field("phone")} />
              <TextField label="Subject" as="select" {...field("subject")}>
                <option value="General Inquiry">General inquiry</option>
                <option value="Package Booking">Package booking</option>
                <option value="Hotel Booking">Hotel booking</option>
                <option value="Custom Itinerary">Custom itinerary</option>
              </TextField>
            </div>
            <TextField
              label="Your message"
              as="textarea"
              rows="5"
              placeholder="Where you want to go, how many guests, or what you want to see"
              {...field("message")}
            />
          </SendForm>
        </div>
      </div>
      <div className="page-width pb-16">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113884.28822396348!2d75.71761405161477!3d26.88533838183063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1705600000000!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-105 w-full border border-line-light"
          title="Map of Jaipur"
        />
      </div>
    </>
  );
}

function Contact({ icon, title, children }) {
  return (
    <div className="flex items-start gap-4">
      <Icon name={icon} size={28} />
      <div>
        <dt className="type-strong">{title}</dt>
        <dd>{children}</dd>
      </div>
    </div>
  );
}

function ContactLink(props) {
  return (
    <a
      className="focus-ring block w-fit py-1.5 text-maroon underline underline-offset-2 hover:decoration-2"
      {...props}
    />
  );
}
