import PolicyPage from "@/components/site/PolicyPage";

export const metadata = {
  title: "Privacy policy",
  description: "What personal details Ghummakkad collects and how they are used.",
};

const sections = [
  {
    title: "1. Information We Collect",
    text: <>To process your travel arrangements and itineraries, we collect:</>,
    points: (
      <>
        <li>Contact details (Full Name, email address, phone / WhatsApp number).</li>
        <li>Travel preferences (Desired locations, passenger count, travel dates, budget).</li>
        <li>
          Payment details (Processed securely via vetted third-party gateways; Ghummakkad never stores raw credit card
          credentials).
        </li>
      </>
    ),
  },
  {
    title: "2. How We Use Your Data",
    text: <>We use your personal data exclusively to:</>,
    points: (
      <>
        <li>Construct and customize your Rajasthan travel itineraries and palace reservations.</li>
        <li>Confirm verified hotel bookings, private AC vehicles, and certified local guides.</li>
        <li>Communicate trip updates, safety advisories, and concierge support while on tour.</li>
      </>
    ),
  },
  {
    title: "3. Data Security & Third-Party Sharing",
    text: (
      <>
        We implement industry-standard physical and digital security protocols to shield your information from
        unauthorized access, modification, or exposure. We do not sell or monetize personal traveler data to any
        third-party advertisers.
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy policy"
      intro={
        <>
          At <strong>Ghummakkad</strong>, we value your trust and are committed to protecting your personal information.
          This Privacy Policy details how we collect, store, share, and protect your personal data when you interact
          with our website and book our heritage travel packages.
        </>
      }
      sections={sections}
    />
  );
}
