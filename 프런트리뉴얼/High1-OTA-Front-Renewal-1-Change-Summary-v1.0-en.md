# High1 OTA — Front-end Design Renewal ① Change Summary & Development Request List v1.0

- Document version: v1.0 (2026-11-30)
- Reference prototype: Front **v0.8.130** · Resort Map v1.1 · Shuttle Bus v7
- Prototype URL: https://high1-prototype.netlify.app/front/
- Related documents
  - ② Design Guide — `High1-OTA-Front-Renewal-2-Design-Guide-v1.0-en.md`
  - ③ Screen Specifications — `High1-OTA-Front-Renewal-3-Screen-Spec-v1.0-en.md`

---

## 0. How to read this document

This document lists, at a glance, **what will be different from the current development environment (high1test.reotrip.com)** after this renewal.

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
| C-08 | Price format | `KRW 140,800` → **`140,800 KRW`** (KRW after the number) | Function change | 1.5 |
| C-09 | Date format | Search · cards = `12.07(Mon)` · booking/payment/complete screens = `2026.12.07(Mon)` | Function change | 1.5 |
| C-10 | Notice/confirm dialogs | Site-styled dialog instead of the browser's default alert/confirm | Function change | 1.6 |
| C-11 | Payment processing | White card + purple circular progress + one-line note | Design change | 1.7 |
| C-12 | Input validation display | Required fields: red `*` · optional fields: no mark (no "Optional" placeholder) · invalid fields: red border · button stays gray until all required fields are filled (it can still be clicked; clicking shows the invalid fields) | Function change | 1.8 |
| C-13 | Terms popup | Clicking an underlined terms name opens a popup · the checkbox does not toggle | Design change | 1.9 |
| C-14 | Mobile fixed bottom bar | "Total + next button" fixed at the bottom of booking/purchase/payment screens | New development | 1.10 |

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
| T-01 | Sign-in required to purchase | **Sign-in is required to purchase** (if signed out, the user goes to the sign-in screen and returns to buyer info after signing in) | Policy change | 4.1 |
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
| R-06 | Tour payment authorization consent | "I authorize payment …" checkbox added to the payment screen (same as stays/tickets · required) | New development | 5.4 |
| R-07 | Booking complete | Same frame as stay complete | Design change | 5.5 |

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

---

## 5. Items grouped by type (for scheduling)

All items except "Design change", grouped by type.

| Type | Items |
|---|---|
| Policy change (1) | T-01 Sign-in required for ticket purchase |
| New development (5) | C-14 Mobile fixed bottom bar · A-07 Non-refundable band · R-06 Tour payment authorization consent · I-02 FAQ shortcut on Customer Service · I-05 FAQ category screen |
| New design (4) | H-06 Large tile · A-01 Stay booking step indicator · T-02 Ticket purchase step indicator · L-03 Sign-in step indicator |
| Function change (29) | C-02 Top menu labels · C-04 Sign-in state · C-05 Mobile menu drawer · C-08 Price format · C-09 Date format · C-10 Notice/confirm dialogs · C-12 Input validation display · H-05 Recommended section layout · H-08 Section tabs · H-09 Button label · H-10 Bed text · A-03 Consent checkbox position · A-04 Next button · A-06 Mobile layout · T-03 Consent checkbox position · T-04 Next button · R-03 Body cleanup · R-04 Input display · L-01 Email screen · L-02 Terms text · L-04 Password screen · L-06 Typo fixes · P-04 Back link · I-03 Mobile top back bar · I-04 FAQ structure · I-06 FAQ search · I-09 Shuttle Bus · I-10 Shuttle full timetable · I-11 Map/shuttle popup position |

There are 32 "Design change" items (see the tables in chapters 3 and 4).

---

## Change history

| Version | Date | Changes |
|---|---|---|
| v1.0 | 2026-11-30 | First version (based on Front v0.8.130) |
