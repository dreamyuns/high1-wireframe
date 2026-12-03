# High1 OTA — Front Design Renewal ① Change Summary · Development Request List v1.1

- Document version: v1.1 (2026-12-03)
- Reference prototype: Front **v0.8.162** · Resort Map v1.1 · Shuttle Bus v7
- Prototype URL: https://high1-prototype.netlify.app/front/
- Related documents
  - ② Design Guide — `High1-OTA-Front-Renewal-2-Design-Guide-v1.1-en.md`
  - ③ Screen Specifications — `High1-OTA-Front-Renewal-3-Screen-Spec-v1.1-en.md`

---

## 0. How to read this document

This document lists, at a glance, **what will be different from the current development environment (high1test.reotrip.com)** after this renewal.

**Basis:** Screen look and behavior follow the prototype. Booking, payment and cancellation rules, amount calculation and data keep the current live logic as is. If this document and the prototype differ, follow the prototype.

- Chapter 1: How to open the prototype
- Chapter 2: Screens included in this delivery
- Chapter 3: Common changes applied site-wide
- Chapter 4: Changes by screen (development request units)
- Chapter 5: Items grouped by type (for scheduling)

Visual rules and components are in ② Design Guide. Fields, copy and behavior for each screen are in ③ Screen Specifications.
The number at the end of each row is the section number in ③.

**Type — compared with the current development environment**

| Type | Meaning |
|---|---|
| Design change | Only the look of an existing screen/feature changes. Behavior, copy and data stay the same |
| New design | The feature stays the same, but screen elements are newly drawn (new layout · new component) |
| Function change | The behavior, layout, copy or notation of an existing feature changes |
| New development | A screen or feature that does not exist in the current development environment |
| Policy change | A booking/purchase rule changes |
| Same as live | Listed as a change in v1.0, but it is the same as the current live site (only the look changes) |

- We set the type by comparing with the development environment screens. If an item looks different based on your code, please let us know.

---

## 1. How to open the prototype

1. Load the seed data once.
   - Open https://high1-prototype.netlify.app/front/seed-data.html and click **[전체 더미 주입]** (Load all sample data)
   - Sample stays, tickets, tours, notices and FAQ data are saved in the browser.
2. Open the site: https://high1-prototype.netlify.app/front/
3. For screens that need sign-in, use the demo account.
   - Email `demo@high1.com` · Password `demo`
4. Change the language from the selector at the top right: English / 简体中文 / 繁體中文 / 한국어.
   - English copy is the reference. The Korean screen is for our internal review.
5. Please check both PC and mobile. Narrow the browser to 767px or less to see the mobile layout.

**Prototype-only behavior (not to be developed)**

- Payment is a mock. Entering a card number does not charge anything.
- Any 6 digits pass as a verification code. A purple "Prototype: …" note is shown on screen.
- Data is stored in the browser (localStorage).

---

## 2. Screens included in this delivery

| Group | Screens | Prototype path (after the site URL) |
|---|---|---|
| Common | Top menu (GNB) · mobile menu drawer · language selector · footer · notice/confirm dialog · payment processing | All screens |
| Home | Hero · search · recommended sections · notice popup | `#/` |
| Stay booking | Guest info → Payment → Booking complete | `#/booking` → `#/payment` → `#/booking-done` |
| Ticket purchase | Buyer info → Payment → Purchase complete | `#/ticket/checkout` → `#/ticket/payment` → `#/ticket/done` |
| Tour booking | Booking details → Payment → Booking complete | `#/tour/booking` → `#/tour/payment` → `#/tour/done` |
| Sign-in | Email · password · verification code · profile entry · forgot password | `#/login` |
| My page | My Profile | `#/mypage/profile` |
| Travel info | Customer Service · FAQ · notice list/detail · Resort Map · Shuttle Bus | `#/info/cs` · `#/faq` · `#/info/notices` · `#/info/resort-map` · `#/info/shuttle-bus` |
| **Search results** (v1.1) | Stays · Tickets · Tours | `#/search` · `#/ticket/search` · `#/tour/search` |
| **Stay detail** (v1.1) | Stay detail · info panel · room info popup | `#/bridge/HOTEL` · `#/bridge/CONDO` |
| **Ticket detail** (v1.1) | Ticket detail by category · cart | `#/ticket/bridge/{category}` |
| **Tour detail** (v1.1) | Date · option · quantity · itinerary | `#/tour/p/{product}` |
| **My bookings** (v1.1) | List · stay/ticket/tour detail · barcode · itinerary · edit info · cancellation popups | `#/mypage` · `#/mypage/acc/…` · `#/mypage/ticket/…` · `#/mypage/tour/…` |

---

## 3. Common changes (site-wide)

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| C-01 | Design rules | Colors, font (Noto Sans), buttons, inputs, checkboxes, cards and popups unified to the new rules | Design change | ② all |
| C-02 | Top menu labels | Accommodation → **Stays** · Ticket → **Tickets** · Tour → **Tours** · Info → **Travel info** | Function change | 1.1 |
| C-03 | Top menu opening | Clicking a 1st-level menu opens its submenu · each submenu row has an icon and › · purple bar under the open menu | Design change | 1.1 |
| C-04 | Sign-in state | Signed out = [Sign in] only · signed in = [My page] only | Function change | 1.1 |
| C-05 | Mobile menu drawer | "⌂ Home" at the top (goes to home) · signed out: [Sign in] button · signed in: My page at the top, expanded · [Log out] at the bottom | Function change | 1.2 |
| C-06 | Language selector | PC = dropdown list · mobile = list sliding up from the bottom | Design change | 1.3 |
| C-07 | Footer | New design | Design change | 1.4 |
| C-08 | Price format | **`KRW 140,800`** (currency first · changes v1.0's `140,800 KRW` back) · lowest price `KRW 140,800 ~` · price label `MEMBER RATE` | Function change | 1.5 · 9.0 |
| C-09 | Date format | Search · cards = `12.07(Mon)` · booking/payment/complete screens = `2026.12.07(Mon)` | Function change | 1.5 |
| C-10 | Notice/confirm dialogs | Site-styled dialog instead of the browser's default alert/confirm | Function change | 1.6 |
| C-11 | Payment processing | White card + purple circular progress + one-line note | Design change | 1.7 |
| C-12 | Input validation display | Required fields: red `*` · optional fields: no mark (no "Optional" placeholder) · invalid fields: red border · button stays gray until all required fields are filled (it can still be clicked; clicking shows the invalid fields) | Function change | 1.8 |
| C-13 | Terms popup | Clicking an underlined terms name opens a popup · the checkbox does not toggle | Design change | 1.9 |
| C-14 | Mobile fixed bottom bar | "Total + next button" fixed at the bottom of booking/purchase/payment screens | New development | 1.10 |
| C-15 | Guide floating button | Black circle + `i` icon · PC shows `i Guide` | Design change | 9.0 |
| C-16 | Mobile menu button | Menu (≡) button uses a filled icon | Design change | 9.0 |

---

## 4. Changes by screen

### 4.1 Home

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| H-01 | Hero | Large photo slides · title/subtitle/button (admin hero settings, unchanged) · PC slide number / mobile dots | Design change | 2.1 |
| H-02 | Search card | Stays · Tickets · Tours tabs + dates · guests · [Search] | Design change | 2.2 |
| H-03 | Date picker | PC = calendar dropping below the field · mobile = full-screen calendar · stays show the number of nights · maximum-6-nights note | Design change | 2.3 |
| H-04 | Guest picker | PC = dropdown box · mobile = bottom sheet · 1 room | Design change | 2.4 |
| H-05 | Recommended section layout | **Layout depends on the number of products in the section**: 1 = one large tile · 2 = two large tiles · 3 or more = vertical cards scrolling sideways (with tabs, based on the selected tab) | Function change | 2.5 |
| H-06 | Large tile | Whole photo dimmed · 1st-level category (light purple) · product name (full tile width) · price · [Check] · no info line | New design | 2.5 |
| H-07 | Vertical card | 1st-level category (purple) · stays: Room Only/Package badge · product name · stay info chips (bed · size · max guests) / ticket info lines · price · [Check] | Design change | 2.5 |
| H-08 | Section tabs | The selected tab moves to the far left of the tab row | Function change | 2.5 |
| H-09 | Button label | Book now → **Check** | Function change | 2.5 |
| H-10 | Bed text | Shown in the screen language · English without "bed", e.g. "2 Twin" (shown with a bed icon) | Function change | 2.5 |
| H-11 | Notice popup | New design · several notices are shown one at a time (1 / N) | Design change | 8.4 |

### 4.2 Stay booking (Room Only · Package)

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| A-01 | Step indicator | "Step1. Detail → Step2. Final" → numbered circle + label + line (Guest · Payment · Done) · ✓ on past steps · also shown on the complete screen | New design | 3.1 |
| A-02 | Summary box | Merged into one box: room photo · property name (purple) + Room Only/Package badge · product name · room name · schedule (check-in · check-out · nights · guests) · cancellation note · price details (VAT included) · total | Design change | 3.2 |
| A-03 | Consent checkbox position | Below the button → **above the button** | Function change | 3.3 |
| A-04 | Next button | "Final step ->" → "Continue to payment" · gray until all required fields are filled | Function change | 3.3 |
| A-05 | Payment screen | Card fields · payment authorization consent · [Pay N KRW] · "← Back to guest info" | Design change | 3.4 |
| A-06 | Mobile layout | Summary box above the input fields · fixed bottom bar (total + button) | Function change | 3.5 |
| A-07 | Non-refundable band | For non-refundable bookings, when the red "Non-refundable" line in the summary scrolls out of view, the same band appears above the mobile bottom bar | New development | 3.5 |
| A-08 | Cancellation note | Shown in the screen language · free cancellation = green box · non-refundable = red box | Design change | 3.2 |
| A-09 | Booking complete | Check icon · highlighted booking number · info list · [View booking] [Home] | Design change | 3.6 |

### 4.3 Ticket purchase

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| T-01 | Sign-in required to purchase | Sign-in is required to purchase (if signed out, the user goes to the sign-in screen and returns to buyer info after signing in) — **same as the current live site** | Same as live | 4.1 |
| T-02 | Step indicator | Numbered circle + label + line (Buyer · Payment · Done) | New design | 4.1 |
| T-03 | Consent checkbox position | Below the button → **above the button** | Function change | 4.2 |
| T-04 | Next button | "Final step ->" → "Continue to payment" · gray until all required fields are filled | Function change | 4.2 |
| T-05 | Summary box | Merged into one box: photo · category + Ticket badge · grouped by product (under each product name, one line per option: "option × qty · amount" + valid period) · VAT · total · cancellation policy | Design change | 4.3 |
| T-06 | Payment screen | Same structure as stay payment | Design change | 4.4 |
| T-07 | Purchase complete | Same frame as stay complete + list of issued coupon numbers | Design change | 4.5 |

### 4.4 Tour booking

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| R-01 | Screen frame | Same step indicator as stays (Detail · Payment · Done) · summary box · mobile bottom bar | Design change | 5.1 |
| R-02 | Summary box | Photo · category + Join-in/Private badge · product name · option · date · time · guests · free cancellation note · price details (VAT included) · total | Design change | 5.2 |
| R-03 | Body cleanup | "Price details" and "Cancellation policy" sections in the body → moved into the summary box | Function change | 5.2 |
| R-04 | Input display | Required: red `*` · "(optional)" labels removed · invalid fields: red border · button gray until required fields are filled | Function change | 5.3 |
| R-05 | Consents | Same structure (agree to all · 2 required · 1 optional) · look only | Design change | 5.3 |
| R-06 | Tour payment authorization consent | "I authorize payment …" checkbox on the payment screen (same look as stays/tickets · required) — **already on the live site · processing unchanged** | Same as live | 5.4 |
| R-07 | Booking complete | Same frame as stay complete | Design change | 5.5 |
| R-08 | English "Travellers" | English label for bookers: Booker(s) → **Traveller(s)** (booking details · complete · My bookings · edit popup) · Korean and Chinese unchanged | Function change | 5.3 · 13.9 |

### 4.5 Sign-in · registration · forgot password

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| L-01 | Email screen | "New to HIGH1? Sign up" line removed · "Lost access? Forgot the password" line removed | Function change | 6.1 |
| L-02 | Terms text | Clicking Terms of Service / Privacy Policy opens the terms popup | Function change | 6.1 |
| L-03 | Step indicator | None on the email screen · existing member = Email → Password · new member = Email → Verify → Profile | New design | 6.2 |
| L-04 | Password screen | "Forgot the password?" under the password field | Function change | 6.3 |
| L-05 | Verification code screen | 6 boxes (auto-advance · paste) · button gray until 6 digits · "Request new code" after the countdown | Design change | 6.4 |
| L-06 | Typo fixes | "Verify your email address to sign" → "…to **sign in**" · "request another codein N seconds" → "…**code in** N seconds" | Function change | 6.4 |
| L-07 | Profile entry | Same fields · new design · names checked for English letters only | Design change | 6.5 |
| L-08 | Forgot password | Step indicator (Email → Code → Password) · on completion, returns to the password screen with a confirmation note | Design change | 6.6 |

### 4.6 My page — My Profile

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| P-01 | Layout | "Account" card (sign-in email · [Change password]) + "Default guest information" card | Design change | 7.1 |
| P-02 | Fields | Auto-fill switch · Nationality* · First name* · Middle name · Last name* · Email* · Phone (optional) | Design change | 7.1 |
| P-03 | Change password | Popup: 6-box code → new password · confirm (PC center / mobile bottom sheet) | Design change | 7.2 |
| P-04 | Back link | No "← My Bookings" at the top | Function change | 7.1 |

### 4.7 Travel info

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| I-01 | Customer Service | Same structure, copy and contacts · new design | Design change | 8.1 |
| I-02 | FAQ shortcut on Customer Service | "Check our FAQ first" between the intro text and the contact cards → FAQ | New development | 8.1 |
| I-03 | Mobile top back bar | No "‹ title" bar above Customer Service / FAQ (same as stays/tickets/tours) | Function change | 8.1 |
| I-04 | FAQ structure | Chip list → **help-center style**: large search → popular questions (admin "Pin to top") → category cards → category screen → Customer Service guide | Function change | 8.2 |
| I-05 | FAQ category screen | PC = category list on the left (All at the top) · mobile = category selector → list popup from the bottom (All at the top) | New development | 8.2 |
| I-06 | FAQ search | Result count · category path on each question · Customer Service guide when there are no results | Function change | 8.2 |
| I-07 | Notice list/detail | Title · date `YYYY.MM.DD` below it · › · [Show more] per 10 / detail = title · date · body · [Back to list] | Design change | 8.3 |
| I-08 | Resort Map | New design · category box stays in the same place on the map · mobile place info = card in the center of the screen · mobile [Menu] button only as wide as its text | Design change | 8.5 |
| I-09 | Shuttle Bus | New design · emojis → line icons · mobile stop popup = **full screen** · previous/next stop buttons emphasized (showing the stop they go to) | Function change | 8.6 |
| I-10 | Shuttle full timetable | Close = ‹ at the top left · one card per route + route-colored header band (shows the next departure · sticks to the top while scrolling) | Function change | 8.6 |
| I-11 | Map/shuttle popup position | When embedded in the site, popups cover the whole visible screen · the floating "Guide" button is covered while a popup is open | Function change | 8.7 |

### 4.8 Search results (Stays · Tickets · Tours)

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| S-01 | Price format | `KRW 250,000` (currency first) · lowest price `KRW N ~` · `From` removed · changes v1.0 C-08 (`NN KRW`) back | Function change | 9.0 |
| S-02 | Price label · unit | `MEMBER RATE` above every price · units `/ N night(s)` · `/ ticket` · `/ person` · private tour `/ vehicle` | Function change | 9.0 |
| S-03 | Search bar · sticky | PC: menu + search bar fixed at the top · mobile: summary bar + search edit panel dropping from the top · large title hidden | Function change | 9.1 |
| S-04 | Filters · sort | PC: left sidebar (count · Reset) + sort dropdown / 1023 or less: [Filters] sheet + chip row | Function change | 9.2 |
| S-05 | Resort map | PC: map card · 1023 or less: [Resort map] next to the result count → map popup | New development | 9.3 |
| S-06 | Stay card | Horizontal card · photo slides · `Only N rooms left` badge | New design | 9.4 |
| S-07 | Stay card price | Total amount for the selected nights `/ N nights` | Function change | 9.4 |
| S-08 | Extra charge note | Shown only when guests exceed the standard occupancy | Function change | 9.4 |
| S-09 | Where the room info popup opens | [Detail] removed · clicking the card content area or title opens the popup · [Booking →] only | Function change | 9.4 |
| S-10 | Sold-out card | Gray card at the end of the list · `Sold out` + [Change dates] (opens the date calendar) | Function change | 9.4 |
| S-11 | Non-refundable band | Cancellation line on the card = light red band `Non-refundable` | Design change | 9.4 |
| S-12 | Ticket card | Horizontal · 3 info lines (valid period `2026.12.01 – 2027.03.31`) · whole card → ticket detail (Select tickets area) | Design change | 9.5 |
| S-13 | Tour card | One card per option · photo · closed options in gray below `Sold out (N)` · unit: join-in `/ person` · private `/ vehicle` · clicking goes to the step that matches its state | Function change | 9.5 |
| S-14 | Member band · empty result | Band + `Sign in` only when signed out · empty-result message box | Function change | 9.6 |
| S-15 | Mobile top back bar | No "‹ title" bar above search result and detail screens | Function change | 9.0 |

### 4.9 Stay detail · room info popup

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| D-01 | Stay detail header | Segment · kicker · property name · address + `Resort map` (map popup) | Function change | 10.1 |
| D-02 | Photo mosaic | Layout by photo count (2 photos = 50:50) · swipe on mobile · click to enlarge | New design | 10.2 |
| D-03 | Section tabs | `Overview · Rooms │ Guide › · Policy › · Location ›` · fixed at the top | Design change | 10.3 |
| D-04 | Overview | Check-in/out box · Main facilities · Description folded to 3 lines · location box removed | Design change | 10.4 |
| D-05 | Facility category icons | One icon per category code · set in the backend (no admin) · currently all show a check icon | New development | 10.4 |
| D-06 | Booking box · bottom booking bar | PC/tablet: box on the right (MEMBER RATE lowest price · [Select room]) · mobile: bottom bar (hidden in Rooms) | New development | 10.5 |
| D-07 | Rooms | Same cards and filters as search results · count `N Lists` | Function change | 10.6 |
| D-08 | Info panel | Guide · Policy · Location = side panel on the right (720 · full screen on mobile) · Location = address box (black [Open in Google Maps] on top · white [Copy address] below) → Resort Map | New design | 10.8 |
| D-09 | Room info popup | PC: center window (photo │ info) · tablet/mobile: bottom sheet · 3 chips · bottom row MEMBER RATE + [Booking →] | New design | 10.9 |

### 4.10 Ticket detail

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| K-01 | Ticket detail header | 2-level segment · breadcrumb (`Tickets` is text only) · title · banner | Design change | 11.1 |
| K-02 | Section tabs | `Overview · Tickets · Detail · Guide · Policy · Location` · fixed at the top | Design change | 11.2 |
| K-03 | Product card · option rows | Product name row (light purple) → photo │ options · valid period `2026.12.01 – 2027.03.31` on each option row · purple when quantity is 1 or more | Function change | 11.5 |
| K-04 | Product [Detail] removed | No product [Detail] button or product detail popup | Function change | 11.5 |
| K-05 | Product order | Sorted by valid-period start date | Function change | 11.5 |
| K-06 | PC cart | Empty: MEMBER RATE lowest price + [Select tickets] (2 benefit lines removed) · one line per product group · [Clear all] | Function change | 11.6 |
| K-07 | Tablet/mobile bottom bar | Bottom bar (count · total · `View cart` · [Book now]) + cart sheet | New development | 11.6 |
| K-08 | Detail · Guide · Policy | Plain text in a white box (line breaks kept) · green cancellation policy box at the top of Policy | Function change | 11.7 |
| K-09 | Location | Address box ([Open in Google Maps] black on top · [Copy address] white below) → Resort Map (popup) | Design change | 11.8 |

### 4.11 Tour detail

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| U-01 | Tour detail header | Breadcrumb · product name · photo mosaic | New design | 12.1 |
| U-02 | Section tabs | `Overview · Tours · Itinerary · Story · Guide · Policy` · fixed at the top | Design change | 12.1 |
| U-03 | Overview | 3 info cells (Languages · Tour type · Meeting) + green condition line · Description folded to 3 lines | Design change | 12.2 |
| U-04 | Date · option · quantity | Calendar: PC/tablet 2 months / mobile 1 month · options disabled until a date is picked · no amount on option rows · quantity box header (date · option) light purple · guide text above the step it moved to | Design change | 12.3 |
| U-05 | Automatic step move | First date pick → ② · first option pick → ③ · once per step · again after Reset · not when returning to the same tour · from a search card: enters at ③/②/① | New development | 12.4 |
| U-06 | Your tour box (PC) | Empty: MEMBER RATE lowest price / after adding: Date · Time · Option · ticket types · Total · [Book now] · actual free-cancellation deadline | Function change | 12.5 |
| U-07 | Tablet/mobile bottom bar | Bottom bar + `Your tour` sheet | New development | 12.5 |
| U-08 | Itinerary | Vertical timeline · `Expand` / `Collapse` (all at once) · no tour-type text in the header | Function change | 12.6 |
| U-09 | Included · Not included | 2 columns (stacked on mobile) · all shown | Design change | 12.6 |
| U-10 | Story · Guide · Policy | Story folded at 560 (mobile 420) · green cancellation policy box at the top of Policy · list left margin 20 | Function change | 12.7 |

### 4.12 My bookings (list · detail)

| # | Item | After | Type | ③ |
|---|---|---|---|---|
| B-01 | My bookings header · tabs · chips | `MY PAGE` · `My bookings` · status tabs (count) · product chips | Function change | 13.1 |
| B-02 | List card layout | PC 2 columns · 1023 or less 1 column · whole card is a link · no amount or buttons · PC hover: lifts 4 + shadow | Function change | 13.2 |
| B-03 | List card display | Photo + name on top · info lines full width below the photo · Past = same colors as Upcoming · only Cancelled is gray · no tour-type or package usage-status badge · tickets `+n more` · `n products · n tickets` · D-day · light shadow on mobile | Function change | 13.2 |
| B-04 | Detail common frame | Back link · left box │ right cancellation policy · payment · on mobile, the cancellation policy moves into the body | New design | 13.3 |
| B-05 | Stay booking detail | Product · Stay details (cancellation line) · Guest information · booking notes · Customer Service | Design change | 13.4 |
| B-06 | Ticket order detail | No ordered-products box · coupon row = name / number / `Valid : start – end` · status chip · buyer [Edit] only when all coupons are unused (B-13) | Function change | 13.4 |
| B-07 | Barcode popup | Guide style (product · coupon · Valid · barcode card · tip · ‹ n / N ›) · PC center 480 / sheet | Design change | 13.5 |
| B-08 | Tour itinerary banner · popup | Banner above `Booking info` · popup PC 1040 / sheet · expand by step + Expand/Collapse · Not included: 3 + Show all | Function change | 13.4 · 13.6 |
| B-09 | Edit info popup | One field per row (same as live) · stay guest and ticket buyer = same fields as the booking/purchase screens (nationality select · 3 name fields · email · phone country code + number, required) · PC 640 / bottom sheet · [Close] [Save, black] | Design change | 13.7 |
| B-10 | 3 cancellation popups | Product line · amount box · green note · [Keep] [Cancel] · tickets/tours keep the 2 steps: select quantity, then confirm | Design change | 13.8 |
| B-11 | Customer Service box · cancellation line | Contacts same as live (WhatsApp +82 10 3279 1687 · cs@high1global.com) · cancellation line note in green | Design change | 13.3 |
| B-12 | Tour English `Travellers` | English Booker(s) → Traveller(s) (Korean and Chinese unchanged) | Function change | 13.9 |
| B-13 | Ticket buyer info edit period | **[Edit] only when all coupons are unused and within the valid period** · hidden once even one coupon is used or cancelled, with a note (rule confirmed on 2026-10-23) | Function change | 13.4 |

> **B-13, please confirm:** On 2026-12-03, [Edit] was shown in the development environment on a partially cancelled order (3 unused · 3 cancelled). It was not shown when we checked on 10-23. Please confirm it follows the rule above.

---

## 5. Items grouped by type (for scheduling)

All items except "Design change", grouped by type.

| Type | Items |
|---|---|
| New development (10) | C-14 Mobile fixed bottom bar · A-07 Non-refundable band · I-02 FAQ shortcut on Customer Service · I-05 FAQ category screen · S-05 Resort map · D-05 Facility category icons · D-06 Booking box · bottom booking bar · K-07 Tablet/mobile bottom bar · U-05 Automatic step move · U-07 Tablet/mobile bottom bar |
| New design (10) | H-06 Large tile · A-01 Step indicator · T-02 Step indicator · L-03 Step indicator · S-06 Stay card · D-02 Photo mosaic · D-08 Info panel · D-09 Room info popup · U-01 Tour detail header · B-04 Detail common frame |
| Function change (58) | C-02 Top menu labels · C-04 Sign-in state · C-05 Mobile menu drawer · C-08 Price format · C-09 Date format · C-10 Notice/confirm dialogs · C-12 Input validation display · H-05 Recommended section layout · H-08 Section tabs · H-09 Button label · H-10 Bed text · A-03 Consent checkbox position · A-04 Next button · A-06 Mobile layout · T-03 Consent checkbox position · T-04 Next button · R-03 Body cleanup · R-04 Input display · R-08 English "Travellers" · L-01 Email screen · L-02 Terms text · L-04 Password screen · L-06 Typo fixes · P-04 Back link · I-03 Mobile top back bar · I-04 FAQ structure · I-06 FAQ search · I-09 Shuttle Bus · I-10 Shuttle full timetable · I-11 Map/shuttle popup position · S-01 Price format · S-02 Price label · unit · S-03 Search bar · sticky · S-04 Filters · sort · S-07 Stay card price · S-08 Extra charge note · S-09 Where the room info popup opens · S-10 Sold-out card · S-13 Tour card · S-14 Member band · empty result · S-15 Mobile top back bar · D-01 Stay detail header · D-07 Rooms · K-03 Product card · option rows · K-04 Product [Detail] removed · K-05 Product order · K-06 PC cart · K-08 Detail · Guide · Policy · U-06 Your tour box (PC) · U-08 Itinerary · U-10 Story · Guide · Policy · B-01 My bookings header · tabs · chips · B-02 List card layout · B-03 List card display · B-06 Ticket order detail · B-08 Tour itinerary banner · popup · B-12 Tour English `Travellers` · B-13 Ticket buyer info edit period |
| Same as live (2) | T-01 Sign-in required to purchase · R-06 Tour payment authorization consent |

There are 50 "Design change" items (see the tables in chapters 3 and 4). 130 items in total.


---

## Change history

| Version | Date | Changes |
|---|---|---|
| v1.1 | 2026-12-03 | Based on Front v0.8.162. Added 4.8–4.12 (search results · stay detail · ticket detail · tour detail · My bookings · 56 S/D/K/U/B items) · C-08 price format: `KRW` moved to the front · C-15 and C-16 added · T-01 and R-06 corrected to "Same as live" · R-08 Travellers · basis sentence added to chapter 0 · "Same as live" type added |
| v1.0 | 2026-11-30 | First version (based on Front v0.8.130) |
