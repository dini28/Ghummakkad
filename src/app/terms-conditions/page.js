import PolicyPage from "@/components/site/PolicyPage";

export const metadata = { title: "Terms and conditions", description: "The terms for booking with Ghummakkad." };

const sections = [
  {
    title: "1. Booking Confirmation & Payments",
    text: (
      <>
        All custom tour itineraries require an advance deposit to secure palace accommodations, desert tents, and
        private chauffeur vehicle slots. The balance amount must be cleared according to the schedule specified on your
        finalized quotation invoice prior to tour commencement.
      </>
    ),
  },
  {
    title: "2. Itinerary Customization & Changes",
    text: (
      <>
        Itineraries can be freely tailored prior to departure. Any modifications requested while in active transit are
        subject to regional room availability and may incur difference costs based on individual third-party provider
        rates (hotels, desert camps, transport).
      </>
    ),
  },
  {
    title: "3. Comfort, Safety & Liability",
    text: (
      <>
        Ghummakkad inspects and vets all partner properties, vehicles, and certified guides to ensure maximum security
        and high hospitality standards. However, Ghummakkad acts as a trip curator and coordinator, and cannot be held
        liable for force majeure events including unexpected road closures, extreme weather conditions, or local
        government decrees.
      </>
    ),
  },
];

export default function TermsConditionsPage() {
  return (
    <PolicyPage
      title="Terms and conditions"
      intro={
        <>
          Welcome to <strong>Ghummakkad</strong>. By accessing our website, inquiring about travel packages, or
          confirming bookings with us, you agree to comply with and be bound by the following Terms and Conditions of
          service.
        </>
      }
      sections={sections}
    />
  );
}
