# High1 OTA — Tour Front-end Spec (PC · Mobile) v1.1 (English)

> Date: 2026-10-13 | Audience: Development team
> Reference prototype: Front (PC) **v0.8.79** · Mobile **v0.8.10** · Admin v0.7.70
> Principle: **The prototype is the source of truth.** Data model, calculations and cancellation rules follow the admin spec `admin/High1-OTA-통합개발스펙-투어-v1.1-en.md` §2–§3.
> **Features are the same on PC and mobile.** Only the layout (UI) differs. Mobile reuses existing mobile components (accommodation detail · ticket cart bar/sheet · search/filter sheets).
> Language: customer-facing EN · ZH (EN when ZH is empty). Code labels (badges · languages · tour type) come from the glossary. All date/deadline checks use KST.
> **Thumbnail** = image #1 (main) of each slot, center-cropped — PC screens use PC #1, mobile screens use mobile #1.

---

## 1. Screens · routes

| Screen | PC | Mobile |
|---|---|---|
| Entry | GNB **Tour ▾** categories | Drawer menu **Tour ▾** categories |
| Category | `#/tour/cat/:id` — 1 visible product → **go straight to detail**, 2+ → list, 0 → notice | Same |
| Product detail | `#/tour/p/:id` | `#/tour/p/:id` |
| Booking details · payment · done | `#/tour/booking` · `#/tour/payment` · `#/tour/done` | Same |
| Search results | `#/tour/search` | `#/tour/search` |
| My Page list · detail | `#/mypage` (domain filter Tour) · `#/mypage/tour/:id` | `#/mybookings` (product filter Tour) · `#/tour-order/:id` |

### 1.1 Visibility (common)

- Product visible = category visible **AND** product visible **AND** within the sales period **AND** at least one visible option.
- Bookable date = option sale day **AND** date visible (S19-C) **AND** max pax not reached **AND** before the cutoff (**no same-day booking = until 23:59 KST the day before**).
- Date/option status shows only **Available / Sold out** (days not operated = Not available). Head counts are never shown.

### 1.2 Tour type

- **JOIN** — departs from designated spots. The customer picks one departure from the list.
- **PRIVATE** — departures/arrivals can be **customer-specified**. The customer enters the departure time, departure place (and drop-off place) on the booking page.
- Shown by the detail badges (tour type · meeting type · guide languages) and the **[JOIN]/[PRIVATE] badge on My Page list and detail** (mobile: Join-in / Private).

---

## 2. Product detail

### 2.1 PC

| Order | Area | Content |
|---|---|---|
| 1 | Hero slider | Full width. Up to 10 PC detail images (from #1 = main) · infinite left/right loop (fixed when 1 image) · no autoplay · product name inside the image (max 2 lines) + dots. Click = zoom |
| 2 | Anchor tabs | **Overview · Tours · Itinerary & Inclusions · Story · Guide · Policy** — highlighted by scroll position |
| 3 | Overview | 3 badges (guide languages · tour type · meeting type) · free-cancellation text (00:00, N days before the tour date) · instant confirmation · overview (Read more when long) |
| 4 | **Tours** — "Tour Date & Option" | **Fixed order ① date → ② option → ③ quantity.** Calendar shows **2 months** (moves one month at a time) + legend (available · sold out) + "Book by the day before the tour". Options = one row each · letter badge + option name · no price (price at ③) · sold-out / not-operated label. Before a date is chosen, options are disabled + "Select a date first". Changing the date resets the quantities; if the chosen option becomes unavailable, the option is reset too with a notice. Quantity = stepper per quantity type (**max 20 in total per booking** · cannot exceed remaining capacity · "Only a few seats left" when remaining ≤ 5 for options with max pax) · amount turns purple when selected. [Reset] · total + [Book now] |
| 5 | Sticky right card | Before selection: From price · free-cancellation text · [Select options] / after: letter badge + option name · date · operating time · **actual free-cancellation deadline** · quantity type × count · total · [Book now] |
| 6 | Itinerary & Inclusions | Option tabs (linked to the Tours selection). Left: compact timeline (time + title) → click a row to expand · [Expand all]. Departure notice under the departure row, **arrival notice** under the arrival row. Right: top 3 included/not included + View all |
| 7 | Story · Guide · Policy | Body folded at 300 px ([Read more] only when it overflows). Policy = automatic cancellation text + additional policy |

**Operating time**: `06:40–19:30`. If there is no arrival time (customer-specified arrival): **`06:00~`**.

**Customer-specified stops (PRIVATE)**

| | Itinerary | Search card · summary |
|---|---|---|
| Customer-specified departure | Time = available window `06:00–08:00` + **"You choose"** badge + display name + guidance · no map link | `06:00–08:00 · display name` |
| Customer-specified arrival | No time + "You choose" badge + display name + guidance | — |

### 2.2 Mobile

| Area | Content |
|---|---|
| Top | Sub-header (‹ Tour) → image swipe (up to 10 mobile detail images · #1 = main · PC images if none · dots) → product name → section tabs → Overview (3 badges · free cancellation · instant confirmation · overview folded at 3 lines) |
| Section tabs | **Overview · Tours · Itinerary · Info** — right under the product name, sticky under the header · scroll spy · auto horizontal scroll when the active tab is off-screen · Info → Tour story at the top |
| Tours "Tour Date & Option" | ① Calendar **1 month + ‹ ›** (no prices per date) + legend ② vertical option list — letter badge on the left + wrapped option name · selected = purple border + light purple background + filled badge · sold out = grey + Sold out · not operated = Not available ③ **quantity stepper inside the selected option card** · [Reset] (when something is selected) |
| Itinerary | Option tabs (same letter badges) + option name under the tabs (max 2 lines) · operating time · 3 itinerary rows + top 3 included preview → [View full itinerary & inclusions] = **full-screen modal** (tabs: itinerary / inclusions; itinerary fully expanded · departure/arrival notices included) · **itinerary image click = gallery** (‹ › · swipe · n/N · thumbnails) |
| Info | Tour story · Guide · Policy, 200 px preview each (fade + [Read more] only when it overflows) → full-screen modal on that tab |
| Sticky bottom bar | One line. Before selection `From ₩ · [Select options]` (scrolls to Tours) / after `⌃ [letter] date · N items · total · [Book now]` (disabled when quantity is 0) → tapping the bar opens the **selection bottom sheet** (option name · date · operating time · quantities · actual free-cancellation deadline · total · [Book now]) |

### 2.3 Book now (common)

- **Members only** — when not logged in, the user returns to the booking page after login.
- Passed values: product · option · tour date · quantity per type · total. **Selling price, deposit and margin are recalculated right before payment and stored on the reservation.**

---

## 3. Booking details · payment · done

- **Step indicator = 2 steps `Detail → Payment`** (PC · mobile). The booking pages always open at the top.

### 3.1 ① Detail — booking details

| Area | Content |
|---|---|
| Summary | Thumbnail · product name · letter badge + option name · date · operating time · quantities (PC = sticky right card / mobile = top card) |
| Bookers | **1–5** (contacts · participants = selected quantity). #1 = main contact · filled from the member profile · from #2 [+ Add booker (n/5)] · removable. Fields: first name* · last name* (English) · nationality* · email* · phone* (country code + number) · messenger (optional: WeChat · WhatsApp = phone / LINE · KakaoTalk = ID) + note "Please enter your messenger info so the on-site guide can contact you." |
| **Departure** | Pickup / meeting point* select (= option departures sorted by time · customer-specified shown as `06:00–08:00 · display name`). Selecting shows a detail box (name · departure time · guidance · map link · departure notice). **If the only departure is customer-specified, it is selected automatically and the select is hidden** |
| Departure — customer-specified | Guide box (display name · **available departure time** · guidance · departure notice) + inputs: **departure time*** (select in **10-minute steps** within the window) · **departure place*** (hotel name / address, 120 chars) — one place · no map link input |
| **Drop-off** (only options with a customer-specified arrival) | Guide box (display name + "You choose" badge · guidance · arrival notice) + input: **drop-off place*** (hotel name / address, 120 chars) — entered by the customer |
| Other | Preferred language* (one of the product's guide languages) · requests (optional, 200 chars · counter) |
| Price · cancellation | Price lines (quantity type × count · total) · cancellation policy (actual free-cancellation deadline · full refund at any time when cancelled for company reasons) |
| Terms | Agree to all · [Required] collection and use of personal information · [Required] provision to third parties and overseas transfer · [Optional] marketing — each with [View] (PC modal / mobile bottom sheet) |
| Note | "You can edit bookers, departure (drop-off), language and requests in My Page until the free-cancellation deadline." |

**Validation**: English first/last name (starts with a letter · space `'` `-` allowed) · nationality · email format · phone 6–15 digits · messenger ID/number when a messenger is chosen · departure · **customer-specified departure = departure time (within the window, 10-minute steps) and departure place** · **customer-specified arrival = drop-off place** · preferred language · 2 required terms.

- **PC**: [Continue to payment] is disabled until both required terms are accepted ("Please agree to the required terms to continue."). Other fields are validated when the button is pressed → errors shown.
- **Mobile**: sticky bar `Total ₩ · [Continue]` — enabled only when all required fields and terms are valid (live validation). Otherwise "Complete all required fields". Field errors appear only on touched fields.

### 3.2 ② Payment

- Summary · card details · price · cancellation policy. No payment-approval checkbox (terms were accepted in ①).
- **Card validation (same on PC · mobile)**: number 15–16 digits · expiry MM/YY (not a past month) · CVC 3–4 digits · cardholder name in English. Card number auto-spaced every 4 digits · expiry auto slash.
  - PC: validated when [Pay] is pressed → error shown / mobile: bottom bar `[Pay ₩total]` is enabled only when the card details are valid ("Enter your card details").
- **Final check right before payment**: product/option visible · date bookable · remaining capacity · selling price change. If not possible → notice and back to detail; if the price changed → confirm again with the new amount.
- Payment success = reservation created (`TR-YYYYMMDD-NNNNN` · `CONFIRMED` · `paid` · `pickup_custom` / `dropoff_custom` stored when customer-specified) + **booking confirmation email** (all bookers).

### 3.3 Done

- Confirmed state · booking no. · amount paid · product · option · tour date · operating time · **departure** (customer-specified = departure time · place + "Your chosen location") · **drop-off** (for customer-specified arrival) · quantities · preferred language · bookers · free-cancellation deadline · confirmation email notice · navigation buttons such as [My bookings].

---

## 4. My Page — My bookings

- **List** = the logged-in member's own reservations (`member_email`).
- Tabs: Upcoming (tour date ≥ today) · Past · Cancelled.
- **Product filter**: PC = All · Accommodation · Ticket · Tour / mobile = All · Accommodation · Ticket · Tour.

### 4.1 List card

- `Tour` badge + **[JOIN]/[PRIVATE] badge** (mobile: Join-in / Private) · status (confirmed / partially cancelled / cancelled) · booking no. · booking date · thumbnail (+ D-day) · product name · letter badge + option name (purple · bold · max 2 lines) · 🚌 departure time · place (customer's input for customer-specified) · 📅 tour date · 👥 quantity names · counts (e.g. Ski 2 · Snowboard 1).

### 4.2 Booking detail

| Order | Content |
|---|---|
| 1 | **[JOIN]/[PRIVATE] badge** next to the title · status · booking no. · booking date (· last cancellation date) |
| 2 | Product (thumbnail · product name · highlighted option name) + **[View itinerary]** — booked option only · **Your pickup** badge on the chosen departure (customer's time and place for customer-specified) · **Your drop-off** on a customer-specified arrival · departures, programs, arrivals, notices and inclusions fully expanded · image zoom |
| 3 | Booking info [Edit] — tour date · operating time · **departure** · **drop-off** (for customer-specified arrival) · pax (per quantity type) · preferred language · requests |
| 4 | Bookers [Edit] — card per booker (name · main badge · nationality · phone · email · messenger) |
| 5 | Payment — unit price × quantity per type (cancelled quantities shown) · total paid · refund · net paid · payment method |
| 6 | Customer support |
| 7 | Cancellation policy + **[Partial cancel / Cancel]** button (inside the card · not a sticky bar) |
| 8 | Change history (bottom) — datetime · actor (me/admin) · content |

- **Two edit popups** (mobile = full screen)
  - ① Bookers: same cards as the booking page · #1 cannot be removed · max 5 · validation.
  - ② Booking info: departure (changing a designated spot shows "The departure time changes to HH:MM") · **customer-specified departure = departure time · departure place** · **customer-specified arrival = drop-off place** · preferred language · requests.
  - Saving = history (before · after) + change confirmation email. If nothing changed, a notice is shown.
- **Customer cancellation**: choose quantities per type (all = whole reservation) · expected refund → confirm → **immediate refund**. Payment status = based on the refunded amount. History · cancellation email. Mobile uses a bottom sheet (changing quantities only updates the numbers, the sheet is not redrawn).
- **After the deadline** (after the free-cancellation deadline · or cancelled): no [Edit] · [Cancel] buttons + "The edit/cancellation period has ended. Please contact customer support." Blocked even when the URL is opened directly. Products without a free-cancellation rule cannot be self-edited or cancelled either.

---

## 5. Search

| Area | PC | Mobile |
|---|---|---|
| Search bar | Domain select Accommodation · Ticket · **Tour**. Tour = **single date** — design calendar popover (**2 months** · clicking a date confirms and closes · same for the ticket usage date). Changing the domain does not navigate (only [Search] does) · switching to Accommodation on the tour/ticket results keeps the results page ([Search] goes to accommodation results) | Search sheet with 3 domains · Tour = single date (design calendar **1 month + ‹ ›** · same as accommodation · same for the ticket usage date) + note · main mini search bar shows Tour · date |
| Date | Min = first bookable day (tomorrow) · **default = max(earliest sales start among visible options, first bookable day), fixed** — never moves to another date automatically | Same |
| Result unit | One card = **product × option**. Options that are not on sale or hidden that day are excluded | Same |
| Card | No thumbnail · no button · whole card clickable. Category badge (+ Sold out) · product name (black bold) · letter badge + option name (purple bold) · 🚌 earliest departure (+N · customer-specified shown as `06:00–08:00 · display name`) · ⏱ operating time · 👥 selling price per quantity type · free cancellation · lowest price of the day | Same card component as accommodation/ticket results (no image) — category badge · product name · option name (purple bold, 2 lines) · icon lines · free cancellation · price bar `from ₩ · Select →` |
| Sold out | Sold-out cards — grey cards under a "Sold out (N)" divider · "Sold out on this date" instead of the price | Same (grey price bar "Sold out on this date") |
| Sort · filter | Left panel: price low / high (lowest price of the day · sold out always last) · categories · [Reset] · N results | Filter bottom sheet: Low / High cost · categories · Reset · Show N options |
| No results | "No tours are available on the selected date." | Same + [Change date] |
| Card click | Goes to detail with **date and option preselected + auto scroll to Tours**. Sold-out card = keeps the date only · option not selected + "The selected option is sold out on this date" · all options sold out that day = date cleared too, with a notice | Same |

---

## 6. Emails

| Type | When | To |
|---|---|---|
| Booking confirmed | Right after payment | All bookers |
| Cancellation · refund | When a customer/admin cancellation is confirmed (text by reason · cancelled quantity · refund) | All bookers |
| Change confirmation | When a customer/admin edit is saved (before → after · new departure time when the departure changes) | All bookers |

## 7. How to check the prototype

| Screen | URL |
|---|---|
| PC detail (JOIN) | https://high1-prototype.netlify.app/front/#/tour/p/tprd_high1_ski_day |
| PC detail (PRIVATE) | https://high1-prototype.netlify.app/front/#/tour/p/tprd_high1_ski_private |
| Mobile detail | `/mobile/#/tour/p/tprd_high1_ski_day` · `/mobile/#/tour/p/tprd_high1_ski_private` |
| PC · mobile search | `/front/#/tour/search` · `/mobile/#/tour/search` |
| Demo data | https://high1-prototype.netlify.app/front/seed-data.html → [투어만 재주입] (reseed tours only — resets tour demo data) |

## 8. Change log

| Version | Date | Changes |
|---|---|---|
| v1.1 | 2026-10-13 | (rev2 10-14: max 20 quantities per booking stated · PC/mobile feature parity confirmed) (rev1: removed the 'Same as departure place' checkbox) PRIVATE tours (customer-specified departure = one time + place / customer-specified arrival = drop-off place entered · no map link input · operating time `06:00~`) · arrival notice · tour type badge on My Page · design calendar in the search bar (PC 2 months / mobile 1 month) · results page kept when switching domain · PC card validation · timing of stored booking values (right before payment) · text corrections |
| v1.0 | 2026-10-01 | First version |
