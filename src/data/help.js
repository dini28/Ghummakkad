// Questions for the Help page. Those marked home also show on the home page.
// Text in [square brackets] is for the business to supply.

export const helpTopics = [
  {
    title: "Booking and price",
    questions: [
      {
        home: true,
        question: "Does the price change when I pay?",
        answer:
          "No. Taxes and fees are in the first price you see, and the total stays the same when you pay. Anything paid at the hotel is listed separately.",
      },
      {
        question: "Can I book without an account?",
        answer: "Yes. We send the booking to your email.",
      },
      {
        home: true,
        question: "How many rooms do I need for a family?",
        answer:
          "Plan one room for up to three guests, children included. If you need more, the search adds the rooms for you. Some hotels also have family rooms.",
      },
      {
        question: "What if my payment fails?",
        answer:
          "[Say whether the room is held and for how long, and when money that was taken comes back.] Check for a booking email before you pay again.",
      },
    ],
  },
  {
    title: "Changes and refunds",
    questions: [
      {
        home: true,
        question: "Until when can I cancel for free?",
        answer: "It depends on the room. Every room with free cancellation shows the last day and time you can cancel.",
      },
      {
        question: "How do I cancel?",
        answer: "Open My bookings, choose the stay and select Cancel booking. You see the refund before you confirm.",
      },
      {
        question: "Can I change my dates?",
        answer: "[Say whether guests can change dates themselves, and what happens if the new dates cost more.]",
      },
      {
        question: "When do I get my refund?",
        answer: "[Number of days, and whether it goes back to the same card or account.]",
      },
    ],
  },
  {
    title: "At the hotel",
    questions: [
      {
        home: true,
        question: "What ID do I need at check-in?",
        answer: "[List the ID that hotels accept from Indian guests and from visitors from abroad.]",
      },
      {
        question: "What if I arrive late?",
        answer:
          "Call the hotel as soon as you know. Its number is on your booking page. Small hotels may not have someone at the desk all night.",
      },
      {
        home: true,
        question: "Can a car reach a hotel in the old city?",
        answer:
          "Not always. Many old city lanes are narrow, and a car may stop a short walk away. Each town page says which areas are easier by car.",
      },
    ],
  },
];

export const homeQuestions = helpTopics.flatMap((topic) => topic.questions).filter((item) => item.home);
