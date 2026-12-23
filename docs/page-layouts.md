# Page layouts

What every page must contain, in order, and how it is laid out.

- **Design source:** Figma file "Toba-Tech", page "Page 2". It is the same design as "Practice" in the QuestX file. Node IDs below belong to Toba-Tech.
- **Culture content:** see [rajasthan-culture.md](rajasthan-culture.md).
- **Marks:** `F` = in the desktop Figma screen. `W` = only in the phone wireframe. `+` = added after research, no Figma design yet.
- **Text in [square brackets]** is a fact the business must supply. Never invent it.

## 1. Shared layout

Measured from the 1440px Figma frames.

| Part | Size |
|---|---|
| Content width | 1200, centred (120 side margins at 1440) |
| Header | 84 high logged out; 80 logged in and during booking |
| Search band (results pages) | 144 high, cream-2; search bar 1200 x 96 |
| Main area | starts 48 below the header or band; about 64 between sections |
| Two-column pages | content 784, gap 32, summary 384 |
| Results | filters 280, gap 32, list 888 |
| Map view | list 384, gap 24, map 792 x 860 |
| Card rows | hotels: 3 x 384, gap 24. Destinations: 4 across, gap 24 |
| Buttons and fields | about 52 high; chips 44 high |
| Footer | 332 high |
| Corners | cards 16, controls 12, small 8, chips fully round |

**Type:** Martel Bold for headings (52 / 30 / 22). Anek Latin for the rest (H3 19, large 18, body 16, caption 14, button 17, price 22).

**Headers:** logged out (Stays, Destinations, Help, Saved, My bookings, Log in), logged in (name replaces Log in), booking (logo and support number only).

**Footer:** Stay, Your trip, Company, plus the "Design sample" line until real data is used.

### Smaller screens

Figma has no finished phone design. This follows its 390px wireframes.

| Width | Rule |
|---|---|
| 1200 and up | As in Figma |
| 768 to 1199 | 24 side margins; card rows become 2 across; summary goes below the content under 1024; filters open in a panel |
| Under 768 | 16 side margins; one column; destinations 2 x 2; header collapses to logo and Menu; search opens full screen |

On phones, hotel, room and guest pages keep the total and main button in a bar fixed to the bottom. Touch targets are at least 44px.

## 2. Discover

### Home `/` (D01, node 1406:6086; D25)

| # | Section | Contents | Layout | |
|---|---|---|---|---|
| 1 | Hero | Heading, one line of text, search bar | 620 high, photo with dark overlay, text at the bottom left | F |
| 2 | Where are you going? | Jaipur, Udaipur, Jodhpur, Jaisalmer: photo, name, one line | 4 across | F |
| 3 | Which town suits you? | Good for, getting there, time to allow, for each main town | 4 rows | + |
| 4 | Stays for the chosen dates | 3 hotel cards, note on what the total includes | 3 across | F |
| 5 | What kind of stay suits you? | Haveli, guest house, homestay, desert camp: what it is, good for, check first, link to results | 4 across | F |
| 6 | What do you need in the town? | A link for each filter that a stay there meets, with a count | 3 across | + |
| 7 | What you can check before you book | Full price, cancellation date, a person to call | 3 across | F |
| 8 | How booking works | Four steps | 4 across, gold line above each | F |
| 9 | Know Rajasthan before you go | Havelis, block printing, food, music | Full-width maroon band, arch photo on the left | F |
| 10 | Crafts to look for | Five crafts: what it is, where to find it | Heading 384, list beside it | + |
| 11 | Dishes to try | Six dishes | 3 across | + |
| 12 | When to go | Cool season, hot season, monsoon, with festivals | 3 columns on one tinted panel | F |
| 13 | Trips you could take | Three routes with nights and stops | 3 across | + |
| 14 | More places to add to your trip | Six towns with no stays yet | 6 small arches across | F |
| 15 | Travel packages | Photo, one line, button | Single band | F |
| 16 | Words you will hear | Six local words | 3 across, 2 on phones | + |
| 17 | Before you leave home | What to pack, good manners | 2 tinted panels | + |
| 18 | Questions before you book | Five questions that open and close | Heading 384, list beside it | F |

States: dates missing (red outline on Dates, message under the bar).

Why: search comes first because 99% of Baymard's testers looked for it immediately on large booking and hotel sites. No banner or chat button may cover it.

### Search panel (D02, node 1406:6126)

Opens under the search bar on Home and Results. It is not a separate page.

1. **Where:** text field and town list `F`
2. **Check-in and checkout:** month calendar, range summary; past and unavailable dates disabled `F`
3. **Guests and rooms:** adults, children, rooms; ages asked when children are added; Show stays button `F`
4. **Lowest nightly price under each date**, once real rates exist `+`

### Results `/stays` (D03, node 1406:6149; D04, D05, D26, D27, D30)

| # | Section | Contents | |
|---|---|---|---|
| 1 | Search band | Current search, editable | F |
| 2 | Heading row | Number of stays, dates and guests, Sort, Show map | F |
| 3 | Filters | Total price, booking terms, useful things, guest rating, Clear | F |
| 4 | Extra filters | Area, type of stay (haveli, guest house, desert camp, homestay), bed type | + |
| 5 | Applied filters | Removable chips, Clear all | F |
| 6 | Hotel cards | Photo, name, rating, area, two facts, stay total, See rooms | F |
| 7 | Card additions | Save heart; free cancellation date | + |
| 8 | Ranking note | [How the list is ordered] | F |

- **Map view:** cards at 384 beside the map. Price pins and cards select each other, and moving the map updates the list.
- **States:** loading (6 grey cards), no match (names the filters to remove), did not load (Try again).
- Search, filters, sort and view live in the URL so Back never loses them.

**Decision to keep:** the design is list first. Baymard found 65% of users on list-first sites never opened the map, and recommends showing both. We keep the approved list-first layout, with Show map always visible in the heading row.

### Destinations `/destinations` (no Figma screen)

1. Heading and one line `+`
2. Four main towns: photo, one line, number of stays `+`
3. More places: Bikaner, Pushkar, Mandawa, Chittorgarh, Sawai Madhopur, Bharatpur. "No stays yet" where true `+`
4. Search bar `+`
5. Trips you could take, and when to go (same as Home) `+`

### Destination `/destinations/[town]` (D06, node 1406:6217)

| # | Section | Contents | Layout | |
|---|---|---|---|---|
| 1 | Hero | "Stay in Jaipur", one line, search bar | 480 high | F |
| 2 | Which area suits you? | 3 areas: what is near, the drawback, link to stays | 3 across | F |
| 3 | Stays in the town | 3 hotel cards, See all | 3 across | F |
| 4 | What do you need? | Filter links with counts. Hidden when the town has one stay | 3 across | + |
| 5 | What the town is known for | Building, craft, food, performance | 4 across on a maroon band | F |
| 6 | One day in the town | Morning, midday, evening | 3 columns on one tinted panel | F |
| 7 | Good to know | Getting there, weather, local customs | Text in 3 columns | F |
| 8 | Trips that include the town | Routes that stop there | 2 or 3 across | + |
| 9 | Where to go next | The other three towns | 3 arches, centred | F |

## 3. Decide and book

### Hotel details `/stays/[hotel]` (D07, node 1406:6253)

| # | Section | Contents | |
|---|---|---|---|
| 1 | Back link | "Back to 3 stays in Jaipur", search kept | F |
| 2 | Title | Name, area, one line, Save hotel | F |
| 3 | Photos | One large (588 x 440), four small, See all photos | F |
| 4 | What to know first | Breakfast, times, stairs and lift, parking | F |
| 5 | About this haveli | [Who runs it, how old it is, what the rooms are like] | W |
| 6 | How we checked this hotel | [Who visited, when, what they checked]. Hidden if nobody has | F |
| 7 | Rooms for your dates | Each room, bed, sleeps, total or Sold out, Compare rooms | F |
| 8 | What the hotel has | Amenities by group: room, bathroom, food, access, building | + |
| 9 | Guest reviews | Score, number of reviews, one review, Read reviews | F |
| 10 | Where it is | [Address], map, [distance to station, airport, sights] | F |
| 11 | Rules and cancellation | Times, ID, children, pets, smoking, terms for each rate | W |
| 12 | Similar stays | 3 cards in the same town | + |

**Right column (384, stays in view):** total, room and nights, dates, guests, See rooms, free cancellation date, support contact.

Opened from a saved or shared link with no dates: the right column asks for dates and shows no price.

### Photo gallery `/stays/[hotel]/photos` (D08, node 1406:6336)

1. Back, heading, group chips (All, Rooms, Bathrooms, Courtyard and breakfast, Street and entrance) `F`
2. First row 792 + 392, then rows of 3 at 280 high `F`
3. Caption on each photo: which room, when taken `F`
4. Full-screen viewer with next, previous and close, usable by keyboard `+`

### Reviews `/stays/[hotel]/reviews` (D09, node 1406:6360)

1. Topic chips and review cards: score, text, first name, month of stay `F`
2. Room type stayed in `W`
3. Right column: score, [number of reviews], who can review, See rooms `F`
4. Score by topic; sort by newest or lowest `+`
5. State: no reviews yet `+`

### Choose a room `/book/[hotel]/room` (D10, node 1406:6386; D31)

1. Back, 3 steps, heading `F`
2. Room cards: photo, bed, sleeps, size, cancellation, total, choose button `F`
3. On each card: bathroom type, window or view, floor and stairs `+`
4. Sold-out rooms, shown but not selectable `F`; Try other dates `W`
5. "When might your plans change?": free cancellation or no refund, with both prices `F`
6. Right column: stay, price lines, Continue `F`

State: chosen room just sold out. Say nothing was charged; never pick another room for the guest.

### Guest details `/book/[hotel]/guest` (D11, node 1406:6426; D32)

1. Back, steps, heading, optional log-in strip `F`
2. Main guest: first name, last name, email, mobile, booking for someone else `F`
3. If booking for someone else: the staying guest's name and mobile `+`
4. Helpful for the hotel: arrival time, request `F`
5. ID note: "Bring a photo ID for each adult. Guests from abroad need a passport and visa." `+`
6. Right column: stay, price, Review and pay `F`

State: errors listed at the top and beside each field; everything typed is kept. Accept phone numbers from other countries, not only +91.

### Review and pay `/book/[hotel]/pay` (D12, node 1406:6470; D12b, D33)

1. Back, steps, heading `F`
2. Guest, with Edit `F`
3. If your plans change: refund amount and exact deadline `F`
4. How to pay: UPI, card, net banking `F`
5. Net banking open: bank list `+`
6. Right column: stay, price lines, terms with links, "Pay ₹9,450" `F`

States: waiting for UPI approval `+`; payment failed (not booked, what happens to the money, try again).

Card details belong in the payment provider's own form. In the sample build this is a disabled stand-in that accepts no card number.

### Booking confirmed `/bookings/[id]/confirmed` (D13, node 1406:6519)

1. Black banner: booked, booking number, email used `F`
2. What happens next: cancel by, photo ID, address and check-in time, phone numbers `F`
3. See my booking, Get directions, Add to calendar `F`
4. Right column: stay, price, Total paid `F`
5. How it was paid; save the booking to an account `W`

## 4. Account and support

| Page | Contents in order | |
|---|---|---|
| **Sign up** `/signup` (D14) | Photo 560 x 600, form 592: name, email, password, offers box (off), Create account, log-in link | F |
| | Links to terms and privacy; show password; field errors | + |
| **Log in** `/login` (D15) | Email, password, Log in, forgot password, Create an account, Find a booking without an account | F |
| | Wrong email or password message | + |
| **Forgot password** `/forgot-password` (D16) | Email, Send reset link, sent message, Back to log in | F |
| **New password** `/reset-password` | New password, repeat, Save; link expired state | + |
| **Find a booking** `/find-booking` | Booking number, email, Find; not found state | + |
| **My bookings** `/bookings` (D17, D28) | Coming up / Past / Cancelled; row: photo, dates, guests, number, status, See booking; empty state | F |
| **Booking details** `/bookings/[id]` (D18) | Status, getting there, directions, receipt, change or cancel; stay and price at right | F |
| | Your request to the hotel; house rules; map | + |
| **Cancel** `/bookings/[id]/cancel` (D19) | Exact refund, optional reason, Cancel booking (red), Keep my booking | F |
| | Version for "no refund" and for after the deadline | + |
| **Cancelled** `/bookings/[id]/cancelled` (D20) | Refund started, amount, [refund time], Find another stay | F |
| **Saved hotels** `/saved` (D21, D29) | Dates used for prices, cards, sold-out card, empty state | F |
| **Profile** `/profile` (D22) | Details, email choices, change password, log out, delete account | F |
| | Confirm step before deleting | + |
| **Help** `/help` (D23) | Common questions in three topics, write to us form, already travelling? (first on phones), useful pages | F |
| | More questions: ID, late arrival, changing dates, refunds, payment failed; sent message | + |
| **Page not found** (D24) | Heading, one line, search bar, Go to home, Get help | F |

## 5. Secondary pages (no Figma screens)

These take the new colours, fonts and shared layout.

| Page | Contents in order |
|---|---|
| **Packages** `/packages` | Heading; package cards (photo, route, days, price, what is included); how to ask about one; link to stays |
| **Package** `/packages/[id]` | Photo, overview, day-by-day plan, included and not included, price, cancellation, enquiry form |
| **About** `/about` | What Ghummakkad does; [who runs it]; how hotels are checked; why the full price comes first; contact |
| **Cancellation policy** | Hotel stays first: free cancellation, no refund, not arriving, how refunds are paid. Package terms second |
| **Privacy, Terms** | Contents list, dated sections, contact. Text needs a legal check |

## 6. Rules for every page

- **Price:** always the stay total with taxes and fees. India's 2023 dark pattern guidelines cover drip pricing (hiding part of the price until late), adding items without consent, and false urgency. So no "only 1 left" unless it is true.
- **Tax:** up to ₹1,000 a night 0%, up to ₹7,500 5%, above that 18%. It is set per room per night on the price charged. The Figma prices match this: ₹4,500 x 2 + 5% = ₹9,450. Have an accountant confirm before launch.
- **Reviews and photos:** real ones only, with marked spaces until then.
- **Access:** gold is for fills with dark text; small gold text on cream uses gold-800. Every control works by keyboard with a visible focus ring.
- **Images:** the city photos are up to 3.9 MB each, so serve them through `next/image` at the size shown.

## 7. Content problems to fix

1. Hotel photos do not show the hotels. Heritage Haveli **Jaipur** uses a photo of **Mandawa**, and Garden Guest House **Jaipur** shows Mehrangarh Fort in **Jodhpur**. Fine as marked stand-ins, not for launch.
2. The current cancellation page covers tours (30, 15 days) and contradicts the hotel rates in the design.
3. The current About page calls Ghummakkad "Rajasthan's most trusted" with no evidence. Remove it.
4. The wireframes put Heritage Haveli in C-Scheme; the final screens put it in the Old City. Use the final screens.

## 8. Sources

- Baymard: [booking search](https://baymard.com/research-articles/travel-accommodations-booking-search), [list and map](https://baymard.com/blog/accommodations-split-view), [hotel site research](https://baymard.com/blog/new-research-travel-accommodations), [travel best practices](https://baymard.com/blog/travel-site-ux-best-practices). Public articles only; the full guidelines are paid.
- Confirmation contents: [Little Hotelier](https://www.littlehotelier.com/blog/running-your-property/booking-confirmation-email), [Hospitality Net](https://www.hospitalitynet.org/opinion/4103865.html). Vendor advice, not testing.
- Tax: [ClearTax](https://cleartax.in/s/impact-of-gst-hospitality-industry), [CAclubindia](https://www.caclubindia.com/news/finance-ministry-clarifies-hotels-up-to-rs-7500-tariff-to-pay-5-percent-gst-without-itc-25462.asp)
- Dark patterns: [Bar and Bench](https://www.barandbench.com/view-point/ccpa-steps-in-to-curb-dark-patterns)
- Guests from abroad: [Form C, India.gov.in](https://www.india.gov.in/online-form-c-bureau-immigration)

Rows marked `+` without a matching source are design judgement, not research findings.
