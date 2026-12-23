import PolicyPage from "@/components/site/PolicyPage";

export const metadata = {
  title: "Cancellation and refund policy",
  description: "When you can cancel a tour and how much is refunded.",
};

const sections = [
  {
    title: "1. Standard Cancellation Timeline",
    text: (
      <>
        Refund deductions are calculated according to when written notification of cancellation is received prior to the
        scheduled tour start date:
      </>
    ),
    points: (
      <>
        <li>
          <strong>30+ Days Prior:</strong> 90% Refund of the total trip deposit (10% retained for administrative
          charges).
        </li>
        <li>
          <strong>15 to 29 Days Prior:</strong> 50% Refund of the total trip deposit.
        </li>
        <li>
          <strong>Less than 15 Days:</strong> Non-refundable due to non-recoverable commitments with boutique heritage
          havelis and dedicated drivers.
        </li>
      </>
    ),
  },
  {
    title: "2. Peak Holiday Seasons",
    text: (
      <>
        Bookings made for peak travel dates (October 15 to January 15, including Diwali, Pushkar Fair, Christmas, and
        New Year) are subject to strict non-refundable palace retention policies mandated by royal heritage properties
        in Rajasthan.
      </>
    ),
  },
  {
    title: "3. Processing Timelines",
    text: (
      <>
        Approved refund requests are credited directly back to the originating bank account or payment method within
        7-10 working days of formal cancellation confirmation.
      </>
    ),
  },
];

export default function CancellationPolicyPage() {
  return (
    <PolicyPage
      title="Cancellation and refund policy"
      intro={
        <>
          We understand that unforeseen circumstances may require you to reschedule or cancel your plans. Below is our
          transparent cancellation schedule and refund protocol for private heritage tours.
        </>
      }
      sections={sections}
    />
  );
}
