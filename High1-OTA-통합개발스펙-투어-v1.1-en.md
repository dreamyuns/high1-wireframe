# High1 OTA — Tour Domain Admin Development Spec v1.1 (English)

> Date: 2026-10-13 | Audience: Development team
> Reference prototype: Admin **v0.7.70** · Front (PC) **v0.8.79** · Mobile **v0.8.10**
> Principle: **The prototype is the source of truth.** If this document and the prototype differ, follow the prototype.
> Language: Foreign-customer service — customer-facing text is **EN required / ZH optional (EN is shown when ZH is empty)**. There are no Korean customer fields.
> For the front-end (PC · Mobile) screens, see `front/High1-OTA-투어-프런트스펙-v1.1-en.md`.

---

## 1. Overview

| Item | Description |
|---|---|
| Supply model | We operate the tours ourselves. Deposit price (cost) = actual cost of vehicles, guides, equipment, lift passes, etc. No PMS or external inventory integration |
| Product structure | Category → Product → Option → Quantity type |
| Tour type | **JOIN** — departs from designated spots, shared with other customers / **PRIVATE** — the customer enters the departure (and drop-off) place |
| Confirmation | **Confirmed immediately on payment.** No pending/approval status |
| Minimum pax | **Informational only** — does not block booking or confirmation. No under-minimum handling |
| Booking cutoff | **No same-day booking** = bookable until 23:59 (KST) the day before the tour date |
| Cancellation · refund | Cancel by quantity · **immediate PG refund on cancellation** · no transfer (move to another date/option) feature |
| Settlement | The system stores the deposit price and margin at booking time on the reservation. A settlement screen is out of scope |
| Time basis | All date and deadline checks use **KST** |

### 1.1 Screens (GNB › LNB)

| Screen | Name | Menu | Prototype route |
|---|---|---|---|
| S19-CAT | Tour category management | Tour › Categories | `#/tour-categories` |
| S19-A | Tour product list | Tour › Tour products | `#/tour-products` |
| S19-B | Tour product create/edit (5 tabs) | Tour products › [+ New] / [Edit] | `#/tour-products/new` · `#/tour-products/edit/:id` |
| S19-C | Rates & status by date | Tour › Rates by date | `#/tour-rates/:id` |
| S19-D | Tour reservations (list · detail) | Reservations › Tour | `#/tour-orders` · `#/tour-orders/:bookingNo` |

---

## 2. Data model

> The prototype uses localStorage. The real implementation replaces it with DB/API (§11 key mapping).

### 2.1 Tour category — `high1_tour_categories_v1`

| Field | Type | Description |
|---|---|---|
| `id` | string | e.g. `tcat_ski` |
| `name_en` / `name_zh` | string | Category name. EN required |
| `order` | integer | Display order |
| `visibility` | `Y` / `N` | Visibility. **When N, all products in it are force-hidden** |
| `updated` | ISO datetime | Last modified |

### 2.2 Tour product — `high1_tour_products_v1`

| Field | Type | Description |
|---|---|---|
| `id` · `code` | string | e.g. `tprd_high1_ski_day` · `TP-0001`. Assigned automatically on first save (code = current max + 1) |
| `category_id` | string | Category (required) |
| `name_en` / `name_zh` | string | Product name. EN required |
| `visibility` | `Y` / `N` | Product visibility |
| `sale_start_date` / `sale_end_date` | YYYY-MM-DD | Sales period. Hidden on the front before the start / after the end |
| `days` | integer | 1 (day tour) |
| `tour_type` | `JOIN` / `PRIVATE` | Tour type. **Cannot be changed once the product has any reservation** |
| `meeting_type` | code | **Set automatically from the tour type** (not selectable in admin): `JOIN` → `MEETING_POINT` (meet at designated spot) / `PRIVATE` → `CUSTOMER_PICKUP` (pickup at customer's location) |
| `guide_langs` | code array | At least one of `EN` · `ZH` · `KO` · `JA`. Front badge + "Preferred language" choices on the booking page |
| `free_cancel` | `{ unit: "DAY", value: N }` | **Free cancellation until 00:00 (KST), N days before the tour date** (N = 1–31, default 2) |
| `images` | object | `pc[]` · `mo[]` — PC and mobile detail images, **1 to 10 each**. **Image #1 = main image** (first slide + thumbnail). Item `{ data_url, name }` (real implementation = image URL) |
| `content` | object | `overview` · `story` · `guide` · `policy`, each `_en`/`_zh`. Overview, tour story and guide are EN required; policy is additional text (optional). story · guide · policy are HTML |
| `options` | array | §2.3 |
| `created_at` / `updated_at` | ISO datetime | |

### 2.3 Option — `product.options[]`

| Field | Type | Description |
|---|---|---|
| `id` | string | e.g. `topt_a` |
| `name_en` / `name_zh` | string | Option name. EN required. Front label = letter badge (A · B · C… = display order) + option name |
| `order` | integer | Display order (changed with ▲▼) |
| `visibility` | `Y` / `N` | Option visibility |
| `min_pax` | integer ≥ 1 | **Informational** (1 = no condition). Does not block booking |
| `max_pax` | integer or empty | Empty = unlimited. When the booked quantity for a date reaches it, that date becomes **Sold out** |
| `dates` | object | `weekdays` (0=Sun–6=Sat) · `from` · `to` · `add[]` (extra dates) · `exclude[]` (excluded dates). Sale days = weekdays within the period + extra − excluded |
| `margin` | `{ type: "rate" \| "amount", value }` | Default margin. **Rate** (%, integer −49–99) / **Amount** (KRW) |
| `qty_types[]` | array | `{ id, name_en, name_zh, base_price }` — quantity types (e.g. Ski · Snowboard / Adult · Child / Private van). `base_price` = default **deposit price** |
| `itin` | object | §2.4 itinerary |
| `included[]` / `excluded[]` | `{ en, zh }` array | Included / not included items (entered per option) |

### 2.4 Itinerary — `option.itin`

| Field | Type | Description |
|---|---|---|
| `departures[]` | stop (below) | **At least one departure required.** Multiple stops at the same time allowed. The customer picks one when booking |
| `programs[]` | `{ id, time_from, time_to, stay_min, name_en, name_zh, desc_en, desc_zh, images[] }` | Optional (0 allowed). Up to 5 images. Stay time is calculated from start/end |
| `arrivals[]` | stop (below) | **At least one arrival required.** The customer does not choose (information only) |
| `notice_en` / `notice_zh` | string | **Departure notice** (optional) |
| `arr_notice_en` / `arr_notice_zh` | string | **Arrival notice** (optional) |

**Stop fields (departures · arrivals)**

| Field | Designated spot (default) | Customer-specified (`kind: "CUSTOMER"` · PRIVATE only) |
|---|---|---|
| `kind` | none | `"CUSTOMER"` |
| `time` | Departure/arrival time (required) | **Departure** = start of the available departure window (required) / **Arrival** = empty (no arrival time) |
| `time_to` | none | **Departure only** — end of the available departure window (required, ≥ start) |
| `name_en` / `name_zh` | Spot name (EN required) | Display name (EN required) — e.g. Pickup at your hotel or address (Seoul) |
| `detail_en` / `detail_zh` | Details (HTML · images allowed) | Customer guidance (HTML) — service area, notes |
| `map_url` | Map link (optional) | none |

- **Customer-specified rules**: available only when the tour type is PRIVATE. Departures can mix designated spots and a customer-specified stop (the customer chooses). **A customer-specified arrival is limited to one per option** and cannot be combined with designated-spot arrivals.
- **Operating time** = earliest departure time (window start for customer-specified) ~ latest arrival time. If there is no arrival time (customer-specified arrival), **only the start is shown** (e.g. `06:00~`). Not related to the cancellation rule.

### 2.5 Rates by date — `high1_tour_rates_v1`

```
{ "productId|optionId": { "YYYY-MM-DD": { p: { qtyTypeId: depositPrice }, m: { t: "rate"|"amount", v }, closed: true } } }
```

- When no value exists, the option default is **inherited**. Inherited values are not stored.
- `closed: true` = the date is **hidden** (not selectable on the front · existing reservations are kept).

### 2.6 Tour reservation — `high1_tour_orders_v1`

| Field | Type | Description |
|---|---|---|
| `id` | `TR-YYYYMMDD-NNNNN` | Booking number. Date = booking date (KST), NNNNN = sequence of the day |
| `product_id` · `option_id` · `date` | | Product · option · tour date |
| `status` | `CONFIRMED` / `PARTIAL` / `CANCELLED` | Reservation status. Confirmed / partially cancelled (remaining quantity > 0) / cancelled (remaining 0) |
| `pay_status` | `paid` / `partial_refunded` / `refunded` | Payment status — **based on the refunded amount**: 0 = paid · some = partially refunded · full payment = refunded |
| `pay_method` | string | Payment method |
| `qty[]` | `{ qty_type, count, sell_price, deposit, margin{t,v} }` | **Remaining quantity**. `sell_price` · `deposit` · `margin` = **values recalculated right before payment and stored** (unchanged by later rate changes) |
| `cancelled[]` | `{ qty_type, count, sell_price, deposit, margin, refund, at, by, reason }` | Cancellation records (per quantity type). `refund` = actual refund amount, `by` = `customer` / `op`, `reason` §3.3 |
| `total` | integer | Original payment amount |
| `lang` | code | Preferred language (one of the product's `guide_langs`) |
| `pickup_id` | string | Selected departure stop id |
| `pickup_custom` | `{ time, place }` | **Only for a customer-specified departure** — departure time (within the window, 10-minute steps) · departure place (hotel name / address) |
| `dropoff_custom` | `{ place }` | **Only for options with a customer-specified arrival** — drop-off place (hotel name / address) |
| `request` | string ≤ 200 chars | Special requests |
| `bookers[]` | `{ last_name, first_name, nationality, email, phone, messenger{type,id} \| null }` | 1–5 bookers (contacts, not a participant list). **#1 = main contact**. `phone` = `"+countryCode number"` |
| `member_email` | string | Member who booked (used for My Page) |
| `marketing_agree` | boolean | Optional terms consent |
| `mails[]` | `{ type, to[], at }` | Email log: `CONFIRMED` (booking confirmed) · `CANCELLED` (cancellation/refund) · `INFO_CHANGED` (change confirmation) |
| `history[]` | `{ at, by, type, summary, before, after }` | Change history. §2.7 |
| `channel` | `"mobile"` (optional) | Created from mobile |
| `created_at` · `cancelled_at` | ISO datetime | |

- **Head count** (for the max-pax check) = sum of `qty[].count` of `CONFIRMED` · `PARTIAL` reservations for the same option and date.
- Messenger types: `WECHAT` · `WHATSAPP` (phone number) / `LINE` · `KAKAO` (ID).

### 2.7 Change history — `order.history[]`

| Field | Description |
|---|---|
| `at` | Datetime |
| `by` | `customer` / `op` (admin) / `system` |
| `type` | `EDIT_INFO` (booking info edited) · `EDIT_BOOKERS` (bookers edited) · `CANCEL` (cancellation) |
| `summary` | Change summary sentence |
| `before` / `after` | **Display strings** — e.g. `출발지: 06:40 Hongik Univ. Station Exit 8` |

- The admin processing history shows this history, the email log and the booking receipt together in time order.

---

## 3. Core calculations · rules

### 3.1 Selling price · margin amount

```
Rate:   selling price = ceil( deposit ÷ (1 − rate) ÷ 10 ) × 10      (rate −49 ~ 99 integer · rounded up to 10 KRW)
Amount: selling price = deposit + amount
Margin amount = selling price − deposit      (for rate, includes the 10 KRW round-up difference)
```

- e.g. deposit 70,000 KRW · 18% → selling price 85,370 KRW · margin amount 15,370 KRW.
- Use integer arithmetic (avoid floating-point errors): `ceil(b × 100 ÷ ((100 − r) × 10)) × 10`.
- **Selling price by date** = that date's deposit (own or inherited) + that date's margin (own or inherited).

### 3.2 Date · option status

| Order | Condition | Status |
|---|---|---|
| ① | Not a sale day, or past the booking cutoff (including today) | Not a sale day — not selectable |
| ② | Date hidden in S19-C (`closed`) | Sold out — not selectable |
| ③ | Max pax set + head count ≥ max pax | Sold out — not selectable |
| ④ | Otherwise | **Available** |

- Date level: if it is a sale day but every option is ② or ③, the date itself is sold out.
- **Never show head counts on the front.**

### 3.3 Cancellation · refund

| Cancelled by | Reason code | Refund |
|---|---|---|
| Customer (My Page self-service) | `CHANGE_OF_MIND` | Only before the free-cancellation deadline · **full** |
| Admin — customer request | `CUSTOMER_REQUEST` | Before deadline full / after deadline 0 (auto-calculated) — **admin can edit the refund amount** |
| Admin — operation not possible | `OPERATION` | **Full** regardless of timing (not editable) |
| Admin — other company fault | `OUR_FAULT` | **Full** regardless of timing (not editable) |

- **Cancel by quantity**: choose quantities per quantity type. Choosing all cancels the whole reservation.
- Confirming a cancellation = **immediate PG refund**. Remaining quantity > 0 → `PARTIAL`, 0 → `CANCELLED`. Payment status is based on the refunded amount (§2.6).
- If the admin edits the refund amount, it is split across `cancelled[].refund` per quantity type in proportion to the amount (remainder on the last row).
- On cancellation, a cancellation/refund email is sent to all bookers and a history row is added.

### 3.4 Editing information

| Who | Editable items | Period |
|---|---|---|
| Customer (My Page) | Bookers (add/remove · #1 cannot be removed · max 5) · departure · departure time/place (customer-specified) · drop-off place (customer-specified) · preferred language · requests | **Until the free-cancellation deadline** |
| Admin (S19-D) | Same items | **No time limit** |

- Product · option · tour date · quantity cannot be edited (the price would change). To change them, cancel and book again.
- Saving adds a history row (before/after) and sends a change confirmation email to all bookers. If nothing changed: "Nothing changed."
- When a designated departure spot is changed, the new departure time is announced.
- Booker phone validation is the same as on the front: 6–15 digits (country code separate).

---

## 4. S19-CAT Tour category management

- List: category name (EN/ZH) · order · number of linked products · visibility toggle · [Edit] · [Delete] / [Move & delete].
- **Delete protection**: when products are linked, [Delete] is disabled (reason in tooltip) → [Move & delete] = move the products to another category, then delete.
- Visibility OFF = products force-hidden (🔒); ON = each product's own setting applies again.

## 5. S19-A Tour product list

- Category filter at the top (All / per category). Sort = last modified, newest first.
- **Product card**: main thumbnail (PC #1) · code · product name · category · free-cancellation rule · From price (lowest selling price among visible options) · visibility badge/button · [Edit] · [Rates by date] · [Delete].
  - When the category is hidden, the product visibility button is disabled + "Force-hidden 🔒".
  - [Delete] is disabled when the product has reservations.
- **Option table (inside the card, 6 columns)**: option (letter badge) · start–end (operating time) · pax (min/max · 1 = no condition · empty = unlimited) · quantity types · selling price (one cell) · itinerary (departures N · programs N) · visibility.

## 6. S19-B Tour product create/edit (5 tabs)

> After saving, the edit screen stays open. Validation errors are shown on the related tab and nothing is saved.

| Tab | Items |
|---|---|
| **1 Basic info** | Product name EN*/ZH · category* · **detail images PC* · mobile*** (up to 10 each · #1 = main badge · others [Set as main] · uploads over 10 are trimmed with a notice) · visibility · sales period · **tour type*** (JOIN/PRIVATE) · **meeting type (automatic · not selectable)** · guide languages* (at least one) · free-cancellation rule* (N days before the tour date, 1–31) |
| **2 Options · prices** | N option accordions (all collapsed on entry · ▲▼ order) → option name EN* · visibility · bookable dates (weekdays + period* + extra/excluded calendar) · min pax* (select 1–30 + manual input · informational) · max pax (default unlimited) · margin type (rate % / amount KRW) + value · quantity-type table (name EN*/ZH · deposit* · margin amount (auto) · selling price (auto)) |
| **3 Itinerary & inclusions** | Per-option accordion → **departures*** (1+) → **departure notice** → programs (optional · up to 5 images) → **arrivals*** (1+) → **arrival notice** → included/not included · [Copy another option's itinerary] (overwrites departures, programs, arrivals, inclusions and notices from the selected option). **For PRIVATE, each departure/arrival has a type select** (designated spot / customer-specified) |
| **4 Content** | Overview EN* · Tour story EN* (HTML) |
| **5 Guide · policy** | Guide EN* (HTML) · policy (the cancellation/refund text is **generated automatically from the free-cancellation rule · not editable** + additional policy HTML) |

**Changing the tour type**

- A product with reservations cannot change its tour type (alert).
- Changing PRIVATE → JOIN turns customer-specified departures/arrivals back into designated spots (confirmation · times must be entered again).
- The meeting type is re-set from the tour type on save.

**Tab 3 customer-specified fields**

| | Departure (customer-specified) | Arrival (customer-specified) |
|---|---|---|
| Time | **Available departure window** start ~ end (required) | **None** (no arrival time is given) |
| Name | Display name EN* / ZH | Display name EN* / ZH |
| Guidance | Customer guidance EN/ZH (HTML) | Customer guidance EN/ZH (HTML) |
| Map link | none | none |

**Save validation**

- Basic: product name (EN) · category · at least one guide language · free-cancellation rule · PC and mobile detail images at least 1 each (max 10) · sales end ≥ start.
- Options: at least one · option name (EN) · min pax integer ≥ 1 · max pax empty or integer ≥ 1 · max ≥ min · rate integer −49–99 / amount integer · bookable period (start/end) required · end ≥ start · error if there are 0 sale days · at least one quantity type · quantity name (EN) · deposit integer ≥ 0.
  - Options and quantity types with reservations cannot be deleted ([Delete] disabled · guide to hide instead). At least one option and one quantity type each.
- Itinerary: at least one departure and one arrival · each time (except customer-specified arrival) and name (EN) required · customer-specified departure requires an end time ≥ start · customer-specified only for PRIVATE · customer-specified arrival only when it is the only arrival · latest arrival > earliest departure (when an arrival time exists) · program name (EN) and start time required · end > start · stay time integer ≥ 0 · no empty EN in included/not-included rows.
  - If a program time falls outside the departure–arrival range: **warning** — confirmation before saving (can still save).
- Content: overview (EN) · tour story (EN · an image alone is accepted) · guide (EN) required.

## 7. S19-C Rates & status by date

**Flow**: select product → option tab (A · B · C…) → option info card → date table.

- Option info card: option name · sales period (product) · bookable dates (option period) · default (inherited) deposit · quantity names · margin + [Edit defaults] (opens the product edit screen).
- **Rows = from today on · bookable dates only** (no rows for non-sale days). Period select at the top right of the table (default: whole period). **Changes are saved immediately.**
- **Columns**: ☑ · date (weekday · extra-date badge) · deposit (per quantity type, inherited/own) · margin type (inherited/own) · margin value · margin amount (auto) · selling price (auto) · visibility ([Show]/[Hide]) · [Reset].
- Inherited/own display: inherited = grey outline badge / own = filled badge + highlighted row. Legend + summary (own deposit N days · own margin N days · hidden N days).
- Entering a deposit equal to the default, or clearing it, makes it inherited. A margin is inherited when both type and value equal the default. Changing the type uses the default value for the default type, otherwise a suggested value (rate 18% / amount 30,000 KRW).
- **Bulk edit** (applies only to checked dates · button disabled at 0 · confirmation before applying): ① date selection (period + weekdays → [Select by condition] · [Clear]) ② deposit (all / per quantity type · direct input · [Reset]) ③ margin (type + value · [Reset]) ④ visibility ([Show]/[Hide]).

## 8. S19-D Tour reservations

### 8.1 Reservation list `#/tour-orders`

- **Filters**: period (by tour date / booking date) · **tour type (All / JOIN / PRIVATE)** · reservation status (confirmed / partially cancelled / cancelled) · payment status (paid / partially refunded / refunded) · search (booking no. · booker name · email · phone) · [Reset].
- **Columns**: booking no. · booker (main name + nationality · +N) · phone · **product · option** (line 1 = **[JOIN]/[PRIVATE] badge + product name**, line 2 = letter + option name) · tour date · quantity (per type) · reservation status · payment status · amount (net paid + refund) · booked at · [Detail].
- Sort = booked at, newest first. Row click = detail. Summary at the top = confirmed · partially cancelled · cancelled counts.

### 8.2 Reservation detail `#/tour-orders/:bookingNo`

| Order | Card | Content |
|---|---|---|
| ① | Product · tour info | Product · **tour type** (badge + JOIN = meet at designated spot / PRIVATE = customer-specified location) · option · tour date · operating time · free-cancellation deadline (open / passed) |
| ② | Bookers [Edit] | Table of 1–5 bookers (name · nationality · email · phone · messenger) |
| ③ | Booking info [Edit] | **Departure** (designated = time + spot / customer-specified = "Customer-specified · available HH:MM–HH:MM" + the customer's time and place) · **Arrival** (PRIVATE customer-specified = the customer's drop-off place / JOIN = option arrival guidance "HH:MM spot +N more") · preferred language · requests |
| ④ | Quantities | Quantity type · **deposit** · **selling price** (values at booking) · booked · cancelled · remaining. Deposit is admin-only |
| ⑤ | Payment · refund | Quantity type · quantity · deposit sum · selling-price sum → total paid / refund (partial · full) / net paid · payment method + cancellation table (datetime · by · quantity · reason · refund) |
| ⑥ | Processing history | Received · edits (before → after) · cancellations · emails — actor badge (customer/admin/system). **Latest 10**, more via [View all history (N)] popup |
| ⑦ | Admin cancellation | Description + [Partial cancel / Cancel] (disabled when nothing is left to cancel) |

- **Admin cancellation popup**: stepper per quantity type (+[All]) · reason required (§3.3) · before choosing a reason, the free-cancellation deadline status is shown; after choosing, the refund rule for that reason · refund amount (editable only for customer request, auto value shown) · [Cancel] → confirmation → immediate refund · email · history.
- **Two edit popups**
  - Bookers: 1–5 cards · validation (English first/last name · nationality · email format · phone 6–15 digits · messenger ID/number when a messenger is chosen) · #1 cannot be removed.
  - Booking info: departure select · for customer-specified, departure time (10-minute steps) and departure place · for customer-specified arrival, the drop-off place · preferred language · requests (200 chars).
  - Information changes are checked through the history only (no separate "acknowledged" handling).

---

## 9. Emails

| Type (`mails[].type`) | When | To |
|---|---|---|
| `CONFIRMED` booking confirmed | Right after payment | All bookers |
| `CANCELLED` cancellation · refund | When a customer/admin cancellation is confirmed (text by reason · cancelled quantity · refund) | All bookers |
| `INFO_CHANGED` change confirmation | When a customer/admin edit is saved (before → after · new departure time when a designated departure changes) | All bookers |

> The tour tab texts for the email templates (Screen management › Email templates) will be delivered separately.

## 10. Front integration summary

- Product visible = category visible AND product visible AND within the sales period AND at least one visible option.
- My Page tour reservations = the logged-in member's own reservations (`member_email`).
- Customer self-edit/cancel = until the free-cancellation deadline. Products without a free-cancellation rule cannot be self-edited or cancelled.

## 11. Storage keys (prototype → real mapping)

| localStorage key | Real implementation | Write / read |
|---|---|---|
| `high1_tour_categories_v1` | Tour category table | Admin writes · front reads |
| `high1_tour_products_v1` | Products · options · quantity types · itineraries | Admin writes · front reads |
| `high1_tour_rates_v1` | Rates by date (own values only) | Admin writes · front reads |
| `high1_tour_orders_v1` | Reservations · cancellations · history · email log | Front (booking · self-edit · customer cancellation) + admin (edit · admin cancellation) |
| `high1_tour_seed_ver` | (Prototype only) demo data version | — |

## 12. Change log

| Version | Date | Changes |
|---|---|---|
| v1.1 | 2026-10-13 | (rev1: removed the 'Same as departure place' checkbox → drop-off place is always entered · `dropoff_custom = { place }`) PRIVATE tours (automatic meeting type · customer-specified departure/arrival · `pickup_custom` · `dropoff_custom` · operating time without arrival time) · tab 3 departure/arrival notices · tour type lock · S19-D (product · option column · tour type filter/row · arrival row) · history format (§2.7) · email type `INFO_CHANGED` · S19-A card/option table corrections · delete protection for options/quantity types · timing of stored booking values (right before payment) |
| v1.0 | 2026-10-01 | First version |
