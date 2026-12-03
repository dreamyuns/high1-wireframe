# High1 OTA — Front Design Renewal ③ Screen Spec v1.1

- Document version: v1.1 (2026-12-03)
- Prototype baseline: Front **v0.8.159** · Resort Map v1.1 · Shuttle Bus v7
- Prototype URL: https://high1-prototype.netlify.app/front/
- Related documents
  - ① Change Summary — `High1-OTA-Front-Renewal-1-Change-Summary-v1.1-en.md` (item numbers such as C-01)
  - ② Design Guide — `High1-OTA-Front-Renewal-2-Design-Guide-v1.1-en.md` (colors · sizes · components)

---

## 0. How to read this document

**Basis:** Screen look and behavior follow the prototype. Booking, payment and cancellation rules, price calculation and data use the current live logic as is.
If the document and the prototype differ, **follow the prototype.**

- Section numbers match the "③" column of the tables in ① Change Summary.
- Order inside each section
  1. **URL · entry**
  2. **Layout** — top to bottom
  3. **Fields** — required or not · validation · message when invalid
  4. **Behavior** — when a button is pressed or a value changes
  5. **How to see it in the prototype** — how to bring up that state
- UI text is quoted **in English**, which is the reference language. Simplified/Traditional Chinese can be checked in the prototype.
- "Same as the current dev environment" means the behavior does not change. Only the look follows ②.
- How to start the prototype (seed data · demo account) is in ① Ch.1.

**Prototype-only (not for development)**

- Card entry for payment is a mock. Do not build the line "Prototype only — no real charge (PG mock)."
- Any 6-digit code passes verification. Do not build the purple "Prototype: …" lines.
- Do not build the "Demo account password is pre-filled." line on the password screen.
- Data is stored in the browser (localStorage). The real site uses server data.

---

## 1. Common

### 1.1 Top navigation (PC)

**Layout (left → right)**

| # | Element | Content |
|---|---|---|
| 1 | Logo | Goes to home (`/`) |
| 2 | **Stays** | Submenu: `Hotel` → hotel list · `Condominium` → condo list |
| 3 | **Tickets** | Submenu: all visible level-1 ticket categories (admin order) → each category list |
| 4 | **Tours** | Submenu: tour categories with at least one visible product (admin order) → each category page |
| 5 | **Travel info** | Submenu: `CS Center` · `Resort Map` · `Shuttle Bus` · `FAQ` · `Notices` |
| 6 | Language | See 1.3 |
| 7 | Signed out: **[Sign in]** / signed in: **My page** | My page submenu: `Profile` · `My bookings` · `Log out` |

- Menu names change per C-02: Accommodation → Stays · Ticket → Tickets · Tour → Tours · Info → Travel info.
- Each submenu row has a line icon on the left and `›` on the right (icon set in ② 4.1).

**Behavior**

- **Clicking** a level-1 menu opens its submenu box. Only one is open at a time.
- A purple line (height 2) appears under the open menu. When another menu opens, the line slides under it.
- Clicking outside the menu or clicking the language button closes it.
- **Sign-in state (C-04)**
  - Signed out: only [Sign in] is shown; My page is hidden.
  - Signed in: only My page is shown; [Sign in] is hidden.
- `Log out` opens a confirm dialog (1.6).
  - Message "Do you want to log out?" · buttons [Cancel] [Log out]
  - [Log out] signs out and goes to home.
- At widths 768–1279, the language and My page labels are hidden and only icons are shown.

**How to see it:** click a level-1 menu on any page. Compare signed-out and signed-in states using the demo account.

### 1.2 Mobile menu drawer (767 and below)

**Header (outside the drawer):** logo · 🌐 language code (e.g. `EN`) · [Sign in] when signed out · ≡ button

**Tapping ≡ opens the drawer from the right**

| Position | Element | Behavior |
|---|---|---|
| Top left | **⌂ Home** | Goes to home and closes the drawer |
| Top right | × | Closes the drawer |
| Below (signed out) | [Sign in] | Goes to the sign-in page |
| List | Stays · Tickets · Tours · Travel info · (signed in) My page | Tapping a row expands its submenu |
| Bottom (signed in) | [Log out] | Same confirm dialog as 1.1 |

- When signed in, the drawer opens with **My page expanded at the top**. Other menus are collapsed.
- Choosing a submenu item goes to that page and closes the drawer.
- The drawer always closes when the URL changes.

**How to see it:** narrow the browser to 767px or less and tap ≡.

### 1.3 Language selection

**Language list (fixed order)**

| Name shown | Code on the right |
|---|---|
| English | EN |
| 简体中文 | ZH |
| 繁體中文 | 繁 |
| 한국어 | KO |

- **PC:** clicking the button (globe + current language name + chevron) opens a dropdown.
  - Header at the top of the list: `LANGUAGE`
  - Selected row: light purple background + bold purple text
  - Closes on outside click or Esc
- **Mobile:** tapping "🌐 code" in the header opens a list sheet from the bottom.
  - Closes on dim, ×, or Esc
- Choosing a language closes the list and switches the whole site to that language. The current page stays.

### 1.4 Footer

**Layout**

| Area | Content |
|---|---|
| Left | Logo · address `265 HIGH1-GIL, SABUK-EUP, JEONGSEON-GUN, GANGWON STATE, SOUTH KOREA` · `TEL +82-1588-7789, +82-033-590-7700` · `COPYRIGHT(C) 2019 BY KANGWON LAND,INC. ALL RIGHTS RESERVED.` |
| Middle | Vertical divider |
| Right | `Inquiries` · `We will help relieve any issues that you have when using High1.` · `CS Email : cs@high1global.com` · `WhatsApp : +82 10 3279 1687` |

- Text and contacts are the same as the current dev environment. Only the look follows ② 2.4.
- On mobile the areas are stacked and the divider is hidden.

### 1.5 Price and date notation

| Item | Rule | Example | Used on |
|---|---|---|---|
| Price | `KRW` + one space + number (C-08) | `KRW 140,800` | Whole site |
| Lowest price | ` ~` after the amount | `KRW 140,800 ~` | Price box on detail pages · bottom bar |
| Card price unit | Stays = total for the chosen nights `/ 1 night` · `/ N nights` · tickets `/ ticket` · tours `/ person` | `KRW 250,000 / 2 nights` | Search result cards |
| Short date | `MM.DD(weekday)` (C-09) | `12.07(Mon)` | Search fields · calendar summary · cards |
| Long date | `YYYY.MM.DD(weekday)` (C-09) | `2026.12.07(Mon)` | Booking · purchase · payment · done screens · cancellation text · valid periods |
| Period | `start – end · N night(s)` | `12.07(Mon) – 12.08(Tue) · 1 night` | Stay search field · calendar summary |
| Notice date | `YYYY.MM.DD` | `2026.10.26` | Notice list · detail · popup |

- The label above prices is `MEMBER RATE` for all products. Only signed-in members can book.
- Weekdays are in the screen language: English `Sun Mon Tue Wed Thu Fri Sat` · Simplified Chinese `周日 … 周六`.
- Nights: `1 night` for 1, `N nights` for 2 or more.
- Guests: `2 adults · 1 child · 1 room` (singular for 1 adult/child; the child part is omitted when 0).

### 1.6 Alert and confirm dialogs (C-10)

Replace **every** browser default dialog (`alert` · `confirm`) with the site dialog.

| Type | Buttons | Used for (examples) |
|---|---|---|
| Alert | one [OK] | "Please select all child ages." · payment hold time expired · tour price changed |
| Confirm | [Cancel] + [action name] | Log-out confirmation |

- White box in the center · centered message · look in ② 3.12.
- Closes on: a button · dim click · Esc. Enter equals the purple button.
- When the dialog opens, focus moves to the purple button.
- If a new dialog is called while one is open, the old one closes and the new one opens.

**How to see it:** sign in, then My page → Log out.

### 1.7 Processing screen (C-11)

- While processing, a dim covers the whole screen with a white card in the center.
- Card content: purple circular spinner · main message · small message "Please don't close or leave this page."
- Main message

| Situation | Message |
|---|---|
| Payment | `Processing…` |
| Stay search | `Searching…` |
| Ticket search | `Searching tickets…` |
| Tour search | `Searching tours…` |
| Room → booking | `Opening booking…` |

- This screen does not close on click or Esc. It disappears when processing ends.

### 1.8 Validation display (C-12)

The **same rules apply to every input screen**: booking, purchase, payment, sign-in, profile, etc.

**Marks**

- Required field: only a red `*` after the label.
- Optional field: no mark at all. Do not use "Optional" or "(optional)".

**Button state**

- Before all required fields are filled: the primary button is **gray**. It is **still clickable**.
- When everything is filled: it turns purple. This is re-evaluated on every input.
- The mobile bottom bar button (1.10) follows the same rule.

**When the button is pressed with invalid fields**

1. Draw a red border (2px `#e5484d`) on **all** invalid fields.
   - For a checkbox, the whole consent row gets the red border.
2. Show an error message right above the button.
   - One invalid field: that field's message (given in each screen section)
   - Two or more: `Please check the fields marked in red.`
3. Smooth-scroll so the first invalid field is in the middle of the screen.

**When fixed**

- Typing in an input, or choosing a value in a select/checkbox, removes the red border of that field only.
- When no red field remains, the error message is hidden too.

### 1.9 Terms popup (C-13)

- Terms names inside consent text are bold + underlined.
- Clicking a terms name opens the terms popup. **The checkbox does not toggle.**

| Link | Popup title | Content |
|---|---|---|
| Terms of Service | `Terms of Service` | Full Terms of Service |
| Privacy Policy | `Privacy Policy` | Full Privacy Policy |
| Cancellation & Refund Policy | `Cancellation & Refund Policy` | Full cancellation & refund policy |
| transaction notice | Transaction notice title | Full transaction notice |

- Use the original texts currently used in the dev environment. Simplified Chinese screens use the Simplified Chinese originals.
- Keep line breaks in the body; long text scrolls inside the popup.
- Close: × · dim click · Esc.
- Look in ② 3.12.

### 1.10 Mobile bottom fixed bar (C-14 · new development)

**Screens:** stay guest info · payment · ticket buyer info · payment · tour details · payment (only at widths of 767 and below)

**Layout**

| Position | Content |
|---|---|
| Left | `Total` + amount |
| Right | Primary button |

| Screen | Button label |
|---|---|
| Guest info · buyer info · details | `Continue` |
| Payment | `Pay` |

**Behavior**

- The bar button does **the same action** as the primary button in the content, including validation (1.8).
- On mobile the primary button in the content is hidden; only the bar button is shown.
- Extra bottom padding equals the device safe area.
- For non-refundable stays, a red band sits on top of the bar (3.5).

---

## 2. Home

**URL:** `/` (prototype `#/`)

### 2.1 Hero

**Layout**

- Large photo slides (rounded photo · centered title · subtitle · button)
- Title, subtitle, button label and link are **exactly the admin "Main > Hero" settings**.
- The button appears only on slides where the admin turned "Use button" on. ` →` follows the label.
  - If the link starts with `http`, it opens in a new window.

**With 2 or more slides**

| Screen | Display |
|---|---|
| PC | Glass arrows (round 48) on both sides of the photo · "‹ 1 / N ›" above the search card |
| Mobile | "1 / N" at the bottom-right inside the photo · dots above the search card |

- Autoplay follows the admin autoplay setting and interval (seconds).
- Arrows · dots · numbers jump to that slide.

**How to see it:** open home. The number of slides can be changed in the admin prototype's Main settings.

### 2.2 Search card

**Layout:** 3 tabs on top + search row below

| Tab | Search row | On [Search] |
|---|---|---|
| **Stays** | `Dates` (range) · `Guests` · [Search] | Processing screen (`Searching…`) then stay search results |
| **Tickets** | `Usage date` (one day) · [Search] | `Searching tickets…` then ticket search results |
| **Tours** | `Tour date` (one day) · [Search] | `Searching tours…` then tour search results |

- Switching tabs does not change the page. Only the search row changes.
- Field defaults

| Field | Default |
|---|---|
| Stays dates | Check-in today + 7 days · 1 night |
| Tickets date | Today + 7 days |
| Tours date | Same rule as the current dev environment (earliest bookable date is tomorrow) |
| Guests | 2 adults · 0 children · 1 room |

- Inside each field: small label on top, value below.
  - Date range value: `12.07(Mon) – 12.08(Tue) · 1 night`
  - Guests value: `2 adults · 1 room`
- On mobile, while the date or guest picker is open, the search card must come to the top layer (stacking in ② 6.2).

### 2.3 Date picker

**PC (1024 and up) — dropdown calendar under the field**

- Top: `‹` · title · `›`
  - Title: Stays `Select check-in and check-out` / Tickets·Tours `Select a date`
  - Cannot go before the current month (`‹` gray).
- Middle: two months side by side (month title e.g. `December 2026`)
- Bottom: selection summary · [Reset] · [Apply]

**Tablet · mobile (1023 and below) — full-screen calendar**

- Header: title (`Select dates` / `Select date`) + ×
- Weekday row fixed at the top
- 12 months from the current month continue vertically.
- Fixed bottom row: selection summary + [Apply]

**Selection rules (Stays · range)**

| Current state | Day tapped | Result |
|---|---|---|
| Nothing selected | Any day | Becomes check-in |
| Check-in only | After check-in · within 6 nights | Becomes check-out |
| Check-in only | Same day as check-in | Clears check-in (start over) |
| Check-in only | Before check-in | Becomes the new check-in |
| Range selected | Any day | Becomes the new check-in |

- **Max 6 nights:** with only check-in selected, days after check-in + 6 days cannot be tapped (gray).
  - At that time, show a light purple notice under the calendar:
    `Maximum stay is 6 nights. Tap the check-in date again to change it.`
- Days before today cannot be tapped.
- Tickets · Tours select one day. The tapped day is selected immediately.

**Summary text**

| State | PC summary |
|---|---|
| Nothing selected | `Select check-in date` (one-day mode `Select a date`) |
| Check-in only | `12.07(Mon) – Select check-out` |
| Range selected | `12.07(Mon) – 12.08(Tue) · 1 night` |

- The mobile summary is shorter: `Select check-in` · `12.07(Mon) – Check-out?`

**Buttons**

- [Apply]: enabled only when the range (or day) is complete. Applies to the search field and closes.
- [Reset]: clears the selection (calendar stays open).
- Close (× · outside click): **discards** the selection. The search field keeps its previous value.
- While selecting, the search field text updates live.

### 2.4 Guest picker

- **PC:** dropdown box under the field (width 360)
- **1023 and below:** bottom sheet (header `Guests` + ×)

**Layout**

| Row | Content |
|---|---|
| Adults | − number + · min 1 |
| Children | − number + · min 0 |
| Age of child N | One row per child · "Select age" select · values `Under 1`, `1 year`, `2 years` … `17 years` |
| Note | `1 room per booking · up to 8 guests` |
| Button | [Apply] |

- When adults + children = 8, both `+` buttons are disabled.
- Rooms are **fixed at 1** (same as the current dev environment). There is no room-count row.
- If [Apply] is pressed with a child age missing, show the alert `Please select all child ages.`
- Closing (× · dim · outside click) discards the changes.

### 2.5 Recommended sections

**Section header**

- Title · subtitle (admin section settings)
- Sections with "View all" on: PC = purple text `{label} →` at the right of the header / mobile = full-width white button (height 40) `{label} →` at the bottom of the section
- Sections using tabs: chip row `All` + tabs under the header (② 3.9)

**Layout — changes with the number of products (H-05)**

| Products in the section (or in the selected tab) | Layout |
|---|---|
| 0 | Section is not drawn |
| 1 | One large tile (height 440) |
| 2 | Two large tiles side by side (height 376) |
| 3 or more | Vertical cards in a horizontal scroll · PC arrows when 5 or more |

- Changing tabs re-evaluates using that tab's product count.
- On tablet/mobile, two large tiles are stacked vertically.

**Large tile (H-06 · new design)**

| Element | Content |
|---|---|
| Photo | Whole tile · darkening that gets stronger toward the bottom |
| Top-left badge | `Sold Out` when sold out |
| Level-1 row | Category name (light purple) + type badge |
| Product name | Uses **the full tile width** |
| Price | Label line above + number + `KRW ~` |
| Button | White [Check] at the bottom-right |

- Large tiles do **not** include the stay info line (bed · area · guests) (PO decision).
- Only the price line leaves room on the right for the button. The product name does not.

**Vertical card (H-07)**

| Element | Stay | Ticket | Tour |
|---|---|---|---|
| Level-1 row (purple) | Property name + `Room Only` / `Package` badge | Category `Level1 ∙ Level2` | Tour category |
| Product name | Up to 2 lines | Up to 2 lines | Up to 2 lines |
| Info | 3 chips: bed (e.g. `2 Twin`) · area (`33m²`) · max guests (`Max 4`) | 2 lines: `Open` · eligible guests | None |
| Price label | Room only `Per night` · package `Package from` | `From` | `From` |
| Button | [Check] (dark button) | [Check] | [Check] |

- On large tiles the price label is uppercase: `PER NIGHT` · `PACKAGE FROM` · `FROM`.
- With no price, show `Ask price`.
- When sold out, the button label becomes `Select Different Date`.
- **Button name (H-09):** Book now → **Check** (tiles and cards)
- **Bed notation (H-10):** in the screen language. English drops "bed", e.g. `2 Twin` (a bed icon is shown with it).
  - Multiple types are joined with commas: `1 King, 1 Sofa bed`
  - Simplified Chinese example: `2张双床`

**Section tabs (H-08)**

- Scroll the chip row so the selected tab (other than All) sits at **the left edge** of the row.

**Clicking a card/tile** (same as the current dev environment)

| Product | Goes to |
|---|---|
| Stay | That property's list page · with the "Package" filter on for package cards |
| Ticket | That level-1 category list · with the clicked product highlighted |
| Tour | Tour product page |

**How to see it:** the seed data includes several sections. Try the 1 / 2 / 3+ layouts by changing a section's products in the admin prototype's Main settings.

---

## 3. Stay booking (Room only · Package)

**URL:** `#/booking` → `#/payment` → `#/booking-done`
**Entry:** choose a product on a stay list/detail → sign-in page if signed out → back to guest info after sign-in (same as the current dev environment)

### 3.1 Step indicator (A-01 · new design)

- Top center: `① Guest — ② Payment — ③ Done`
- Current step = purple circle, done step = light purple circle + ✓, next step = gray circle (② 3.5).

| Screen | Current step |
|---|---|
| Guest info | 1 Guest |
| Payment | 2 Payment (Guest = ✓) |
| Booking done | 3 Done (Guest · Payment = ✓) |

- The done screen also shows the step indicator.

### 3.2 Summary box (A-02 · A-08)

**Position:** PC = right side (width 380 · sticks to the top while scrolling) / tablet·mobile = **above** the inputs
**The guest info and payment screens use the same box.**

| # | Element | Content |
|---|---|---|
| 1 | Photo | Room (product) main photo |
| 2 | Level-1 row | Property name (purple) + `Room Only` / `Package` badge |
| 3 | Product name | Screen language |
| 4 | Room name | Screen language |
| 5 | Info list | `Check-in` long date · `Check-out` long date · `Nights` (`1 night`) · `Guests` (`2 adults · 1 room`) |
| 6 | Cancellation box | See table below |
| 7 | Price details | `Price details` · `Room 1 × N night(s)` amount · (package) ticket rows · `VAT` `Included` |
| 8 | Total | `Total` + amount |

**Cancellation box (A-08)**

| Case | Color | Text |
|---|---|---|
| Free cancellation | Green | `Free cancellation until 2026.12.04(Fri) 23:59 (KST)` |
| Non-refundable | Red | `Non-refundable` |

- The date and calculation are the same as the current dev environment. Only the text now follows the screen language.

**Extra for packages**

- Ticket rows in price details: `🎫 {ticket name} × qty` + amount · small text below `Valid 2026.12.01(Tue) ~ 2027.03.31(Wed)`
- Note under price details:
  `Cancellation applies to the whole package. It cannot be cancelled once any ticket is used.`

### 3.3 Guest info screen

**Layout (top → bottom)**

1. Step indicator
2. (Package only) `Your tickets` — chosen tickets · [Change tickets] · note `Each ticket has its own valid period. You can use it after check-out within that period.`
3. Title `Who's staying?`
4. Note `Guest names must match the valid ID which will be used at check-in.`
5. (Members with profile auto-fill on) light purple notice `✓ Loaded default guest info from your profile. Edit if needed.`
6. Fields (table below)
7. Two consent checkboxes — **above the button** (A-03)
8. Error message area
9. Primary button **[Continue to payment]** (A-04)

**Fields**

| Field | Required | Default | Validation | Message when only this field is invalid |
|---|---|---|---|---|
| Nationality | * | Profile value / otherwise Korea | Select | — |
| First name | * | Profile value | Not empty | `Enter your first name.` |
| Middle name | | Profile value | None | — |
| Last name | * | Profile value | Not empty | `Enter your last name.` |
| Email | * | Profile value / sign-in email | Email format | Empty `Enter your email.` / wrong format `Enter a valid email.` |
| Phone number | * | Country code +82 · profile value | 4 or more digits | `Enter your phone number.` |

- Three name fields: one row on PC, stacked on mobile.
- Under the email field: `Booking confirmation will be sent to this email.`
- Nationality and country-code lists are the same as the current dev environment.

**Consent checkboxes (both required)**

1. `Passports may be checked on-site (at the front desk or ticket office). This offer is not valid for South Korean passport holders. If a customer is confirmed to be a South Korean national after booking, no refund will be provided.`
2. `I confirm that the information I provided is accurate. I have read and agree to the Terms of Service and Privacy Policy. I acknowledge the Cancellation & Refund Policy.`
   - The 3 underlined names (Terms of Service · Privacy Policy · Cancellation & Refund Policy) open the terms popup (1.9)

- Message when consent is missing (only that field invalid): `Please check both boxes to continue.`

**Button**

- Gray until all required fields are filled (1.8). For packages, at least 1 ticket must be chosen to count as filled.
- With no problems, goes to the payment screen.
- [Change tickets]: keeps all entered values and consent checks, and reopens the room detail popup.

### 3.4 Payment screen (A-05)

**Layout (top → bottom)**

1. Step indicator
2. Hold-time notice box (light purple · clock icon)
   - Text and duration are the same as the current dev environment.
   - When the time runs out, handle it as the current dev environment does. Show the notice with the site dialog (1.6).
3. Title `Payment`
4. Card fields (table below)
5. One payment authorization consent — above the button
6. Error message area
7. Primary button **[Pay 140,800 KRW]** (amount = total)
8. Link `‹ Back to guest info` → guest info screen

**Card fields**

| Field | Required | Input help | Message when only this field is invalid |
|---|---|---|---|
| Card number | * | Digits only · a space every 4 digits · up to 16 digits | `Enter a valid card number.` |
| Expiry | * | `MM/YY` · `/` added automatically after 2 digits | `Enter expiry (MM/YY).` |
| CVC | * | Digits · up to 4 | `Enter CVC.` |
| Cardholder name | * | Pre-filled with the guest name | `Enter cardholder name.` |

- Card validation follows the actual payment (PG) specification. Please match only the messages above and the display rules (1.8).

**Payment authorization consent (required)**

- `I authorize payment of the total amount shown below and understand my booking is subject to the transaction notice.`
- Underlined `transaction notice` opens the terms popup (1.9)
- Message when missing: `Please authorize the payment to continue.`

**On the pay button:** processing screen (1.7) → booking done screen

### 3.5 Mobile layout · non-refundable band (A-06 · A-07)

**Mobile layout (A-06)**

- Place the summary box **above** the inputs.
- Add the bottom fixed bar (1.10).
  - Guest info: `Total` + [Continue]
  - Payment: `Total` + [Pay]

**Non-refundable band (A-07 · new development)**

- **Condition:** mobile (767 and below) + non-refundable product
- When the red `Non-refundable` line in the summary box scrolls **out of view** at the top, show a red band with the same text directly above the bottom bar.
- When the user scrolls back up and the line is visible again, hide the band.
- Same on the guest info and payment screens.
- No band for free-cancellation products, on PC, or for tickets/tours.
- Look: ② 3.13

**How to see it in the prototype:**

1. On the seed page, press [환불불가 상품만 추가] (adds High1 Palace "Standard Twin Non-refundable").
2. At mobile width, book that product and scroll down on the guest info screen.

### 3.6 Booking done (A-09)

**Layout (top → bottom)**

1. Step indicator (3 Done)
2. Done card
   - Icon (confirmed = purple check circle / pending = orange clock circle)
   - Title: confirmed `Your booking is confirmed` / pending `Reservation received`
   - Status badge: `Confirmed` / `Pending`
   - Number box: small label `Reservation No.` + large number
   - Message: confirmed `Your reservation is confirmed. A confirmation email has been sent.` / pending: same text as the current dev environment
3. Info list

| Label | Content |
|---|---|
| Stay | Property name |
| Room · Product | Room name · product name in small text below |
| Dates | `2026.12.07(Mon) – 2026.12.08(Tue)` · `1 night` below |
| Tickets (package only) | Per row `🎫 name · level × qty` · below `Your coupons (barcodes) are in My Bookings.` |
| Guest | Name · email below |
| Paid | Amount · transaction ID below |

4. Two buttons (height 52): **[View booking]** → My bookings list · **[Home]** → home

- Confirmed/pending logic is the same as the current dev environment.

---

## 4. Ticket purchase

**URL:** `#/ticket/checkout` → `#/ticket/payment` → `#/ticket/done`
**Entry:** on the ticket detail (Ch.11), add quantities and press [Book now]

### 4.1 Login required · step indicator (T-01 · T-02)

**Login required to purchase (T-01 · same as live)**

- Users **must sign in** to buy tickets. This is the same rule as live; only the screen look changes.
- Opening the buyer info screen while signed out sends the user to the sign-in page.
- After sign-in, the user **returns to the buyer info screen**. The selected quantities are kept.
- The payment screen follows the same rule.

**Step indicator (T-02 · new design):** `① Buyer — ② Payment — ③ Done` · same look as 3.1

**When nothing is selected:** centered `No selection.` + [Tickets] button → ticket list

### 4.2 Buyer info screen (T-03 · T-04)

**Same frame** as the stay guest info screen (3.3). Only the differences are listed.

| Item | Ticket |
|---|---|
| Title | `Buyer info` |
| Note | `Buyer names must match the valid ID which will be used at the venue.` |
| Fields | Same as 3.3 (Nationality* · First name* · Middle name · Last name* · Email* · Phone*) · same validation and messages |
| Under email | `Booking confirmation will be sent to this email.` |
| Consents | Same 2 as 3.3 · **above the button** |
| Primary button | [Continue to payment] · gray until required fields are filled |
| Link below | `‹ Back to tickets` → previous page |
| Mobile | Summary box on top · bottom bar `Total` + [Continue] · no non-refundable band |

- Profile auto-fill works as for stays.

### 4.3 Summary box (T-05)

| # | Element | Content |
|---|---|---|
| 1 | Photo | First selected product that has a photo |
| 2 | Level-1 row | Category `Level1 ∙ Level2` (purple · only when all selected products share one category) + `Ticket` badge |
| 3 | Per-product groups | See below |
| 4 | VAT | `VAT` `Included` |
| 5 | Total | `Total` + amount |
| 6 | Cancellation policy | See below |

**Per-product groups**

- One group per selected product.
- Group title: product name (14 · weight 700)
- Under it, one entry per option:
  - Line 1: `{level} · {coupon name} × qty` (13 · weight 500) + amount on the right (unit × qty)
  - Line 2 (small): `Valid 2026.12.01(Tue) ~ 2027.03.31(Wed)`
- There is **no** title such as "Order" at the top of the box.

**Cancellation policy**

- Title `Cancellation policy` · subtitle `Open ticket`
- Two bullets
  - `Unused coupons can be partially cancelled by product and quantity before the valid period ends (full refund).`
  - `Used/expired are non-refundable.`

### 4.4 Payment screen (T-06)

**Same layout** as the stay payment screen (3.4).

- Four card fields · payment authorization consent · [Pay N KRW] · validation and messages all the same as 3.4.
- Link below: `‹ Back to buyer info` → buyer info
- Pay button → processing screen (1.7) → purchase done

### 4.5 Purchase done (T-07)

**Same frame** as the stay done screen (3.6).

1. Step indicator (3 Done)
2. Done card
   - Title `Your purchase is complete` · badge `Paid`
   - Number box `Order No.` + order number
   - Message `Your coupons have been issued. A confirmation email has been sent.`
3. Info list

| Label | Content |
|---|---|
| Tickets | Per row `🎫 product name · level × qty` |
| Buyer | Name · email below |
| Paid | Amount |

4. **Issued coupon list**
   - Title `Issued coupons (N)`
   - One row per coupon: coupon number (monospace) · coupon name · valid period (long dates with `~`)
   - Note below `Your coupons (barcodes) are in My Bookings.`
5. Buttons [View booking] → My bookings list · [Home]

---

## 5. Tour booking

**URL:** `#/tour/booking` → `#/tour/payment` → `#/tour/done`
**Entry:** on the tour product page, choose date · option · quantity and press book → sign-in if signed out → details (same as the current dev environment)

### 5.1 Frame (R-01)

- Step indicator: `① Detail — ② Payment — ③ Done` (same look as 3.1)
- Summary box: PC right side / mobile above the inputs (5.2)
- Mobile bottom fixed bar (1.10): details `Total` + [Continue] / payment `Total` + [Pay]
- No non-refundable band.

### 5.2 Summary box (R-02 · R-03)

| # | Element | Content |
|---|---|---|
| 1 | Photo | Product main photo (PC image #1) |
| 2 | Level-1 row | Tour category (purple) + `Join-in` / `Private` badge |
| 3 | Product name | |
| 4 | Option | Option letter (A · B …) + option name |
| 5 | Info list | `Date` long date · `Time` operating time (if any) · `Guests` one `name × count` line per quantity type |
| 6 | Free cancellation | Green box `Free cancellation until 2026.12.04(Fri) 00:00` + small note below |
| 7 | Price details | `Price details` · per quantity type `name unit × count` + amount · `VAT` `Included` |
| 8 | Total | `Total` + amount |

- Note under free cancellation: `No refund after that. If we cancel (operational reasons, weather, etc.), you get a full refund regardless of timing.`
- The free-cancellation date calculation is the same as the current dev environment.
- **Content cleanup (R-03):** remove the "Price details" and "Cancellation policy" sections from the main content. The same information is shown in the summary box.

### 5.3 Details screen (R-04 · R-05)

**Fields and rules are the same as the current dev environment.** Only the display changes below.

**Layout (top → bottom):** title `Booking details` · note · `Traveller information` (traveller cards · [+ Add traveller] · 13.9) · `Departure` · (customer-chosen drop-off only) `Drop-off` · `Other information` (preferred language · special requests) · `Terms` · edit notice · error message · [Continue to payment] · `‹ Back to tour`

**Input display (R-04)**

- Red `*` after required labels (traveller first/last name · nationality · email · phone · messenger info when a messenger is chosen · pickup point · preferred language)
- Remove **all** "(optional)" text. Optional fields (messenger app · special requests) have no mark.
- Invalid fields: red border + that field's message right under it + `Please check the fields marked in red.` above the button
- Fixing a field removes its red border and message immediately.
- The button is gray (still clickable) until required fields are filled.

**Consents (R-05 · look only)**

- Same items: `I agree to all` · `[Required] Collection and use of personal information` · `[Required] Provision to third parties and overseas transfer` · `[Optional] Use of personal information for marketing`
- [View] on the right of each row → terms popup (same frame as 1.9 · content same as the current dev environment)
- Pressing the button without the required consents puts a red border on those rows

### 5.4 Payment screen (R-06)

Same frame as the stay payment screen (3.4).

**Card fields (validation same as the current dev environment)**

| Field | Message when only this field is invalid |
|---|---|
| Card number * | `Enter a 15–16 digit card number.` |
| Expiry * | `Enter a valid expiry (MM/YY).` |
| CVC * | `Enter a 3–4 digit CVC.` |
| Cardholder name * (pre-filled with the main traveller's name in uppercase) | `Enter the cardholder name in English.` |

**Tour payment authorization consent (R-06 · same as live · look only)**

- This is the payment authorization checkbox that already exists on live. Keep its handling as is and only make its look the same as stays/tickets. Required.
  - `I authorize payment of the total amount shown below and understand my booking is subject to the transaction notice.`
  - Underlined `transaction notice` → terms popup (1.9)
  - Message when missing: `Please authorize the payment to continue.`
- Place it above the button. The pay button is gray until it is checked.

**On the pay button**

1. Validation (1.8)
2. Re-check right before payment (same as the current dev environment) — if the price changed, alert `The price has changed to N KRW. Please review.` and redraw the payment screen
3. Processing screen (1.7) → booking done

- Link below: `‹ Back to details` → details

### 5.5 Booking done (R-07)

Same frame as the stay done screen (3.6).

- Title `Your booking is confirmed` · badge `Confirmed` · number box `Booking No.`
- Message: `A confirmation email was sent to N traveller(s).`
- Info list

| Label | Content |
|---|---|
| Tour | Product name · option name below |
| Date | Long date · operating time below |
| Pickup | Pickup point (same display as the current dev environment) |
| Drop-off | Only for customer-chosen drop-off · `Your chosen location` below |
| Guests | `name × count` per quantity type |
| Language | Preferred language |
| Travellers | One traveller name per line |
| Paid | Amount |

- Buttons: [View booking] → My bookings list · [Home]

---

## 6. Sign in · register · forgot password

**URL:** dev `/sign-in` · `/forgot-password` (in the prototype, steps change within `#/login`)
**Common**

- One white card (width 440) in the center shows one step at a time.
- Every step except the email screen has this terms line under the card:
  - `By signing in or registering, you are deemed to have agreed to the high1.com Terms of Service and Privacy Policy.`
- After a successful sign-in, return to the page the user was heading to before sign-in; otherwise go home.

### 6.1 Email screen (L-01 · L-02)

| Element | Content |
|---|---|
| Title | `Sign in or create a new account` |
| Subtitle | `You can sign in using your High1.com account to access our services.` |
| Field | `Email*` · placeholder `E-mail address` |
| Button | [Continue with email] (Enter also works) |
| Terms line | Common line above · **Terms of Service · Privacy Policy open the terms popup** (L-02) |

- **Removed (L-01):** the "New to HIGH1? Sign up" line · the "Lost access? Forgot the password" line
  - One email field starts both sign-in and registration, so a sign-up link is not needed.
  - Forgot password moves to the password screen (6.3).
- Wrong email format: red border + `Enter a valid email.`
- If valid
  - Registered email → password screen (6.3)
  - Unregistered email → verification code screen (6.4)

### 6.2 Step indicator (L-03 · new design)

A step indicator sits above the card. Look in ② 3.5.

| Flow | Steps | Current step per screen |
|---|---|---|
| Email screen | **None** (not yet known whether the user is new) | — |
| Existing member | `Email — Password` | Password screen = 2 |
| New member | `Email — Verify — Profile` | Verification = 2 · profile = 3 |
| Forgot password | `Email — Code — Password` | 1 · 2 · 3 per screen (6.6) |

### 6.3 Password screen (L-04)

| Element | Content |
|---|---|
| Title | `Enter your password` |
| Email field | Email entered before · **read-only** (gray background) |
| Password field | `Password*` (Enter = sign in) |
| Right below | Link **`Forgot the password?`** → forgot password (6.6) |
| Success notice | Only when returning from forgot password, green box: `Your password has been reset. Please sign in with your new password.` |
| Button | [Sign in] |
| Link below | `Back to sign-in` → email screen |

- Empty password: `Enter your password.`
- Wrong password: `Incorrect password.` (red border on the field)

### 6.4 Verification code screen — new member (L-05 · L-06)

| Element | Content |
|---|---|
| Title | `Verify your email address to sign in` (L-06 typo fix) |
| Subtitle | `We sent a verification code to {email in bold}. Enter this code to continue.` |
| Field | `Verification code*` · **6-box input** (② 3.4) |
| Gray notice box | `If this email can be used, a verification code has been sent.` |
| Button | [Verify email] — **disabled until all 6 digits are entered** (gray) |
| Resend text | See table below |
| Link row | Left `Back to sign-in` · right `Request new code` |

**6-box input behavior**

- Digits only. One digit per box.
- Typing moves to the next box.
- Backspace in an empty box moves to the previous box and clears it.
- Pasting 6 digits fills all 6 boxes.
- Focus goes to the first box when the screen opens.

**Resend (180 seconds)**

| State | Text | `Request new code` |
|---|---|---|
| Less than 180 s since sending | `Didn't get an email? Check your spam folder or request another code in N seconds.` (L-06 typo fix · counts down every second) | Disabled |
| 180 s passed | `Didn't get an email? Check your spam folder or request another code.` | Enabled · sends again and restarts from 180 |

- **Typo fixes (L-06)**
  - `Verify your email address to sign` → `…to sign in`
  - `request another codein N seconds` → `…code in N seconds`
- With a correct code, the button goes to the profile screen (6.5).

### 6.5 Profile entry — new member (L-07)

**Fields are the same as the current dev environment.** Phone number is not collected here (it is optional in My page profile).

- **Name validation rules and error messages use the current dev environment rules as is.** The "Validation" and "Message" columns in the table below are prototype examples.

| Element | Content |
|---|---|
| Title | `Enter your password` (same as the current dev environment) |
| Subtitle | `Set a password and enter your name and nationality.` |

| Field | Required | Placeholder | Validation | Message when only this field is invalid |
|---|---|---|---|---|
| Email | * | — | Read-only | — |
| First name | * | `Use only English letters` | Starts with a Latin letter · Latin letters, spaces, `'`, `-` only | `Enter your first name in English letters.` |
| Middle name | | `Use only English letters` | Same check if entered | `Use only English letters.` |
| Last name | * | `Use only English letters` | Same as above | `Enter your last name in English letters.` |
| Nationality | * | `Select` | Selected | `Select your nationality.` |
| Password | * | `Password` | 8 or more characters | `Password must be at least 8 characters.` |
| Confirm password | * | `Confirm password` | Same as password | `Passwords do not match.` |

- Two helper lines under the password: `Please use at least 8 characters for a safer password.` · `Complete registration within about 10 minutes.`
- Button [Register and sign in] — gray until required fields are filled (1.8)
- Link below `Back to sign-in`
- After registration the user is signed in immediately. The name and nationality are saved to the profile's "Default guest information" with auto-fill turned on.

### 6.6 Forgot password (L-08)

**Common screen**

- Top: step indicator `Email — Code — Password`
- Header: small `HIGH1 RESORT` · title `Recover access to your account` · subtitle `Use email verification to set a new password for your account.`
- Card title `Reset password` · subtitle `Verify your email before creating a new password.`
- Under the card: `Remember your password? Sign in` (Sign in → email screen)

| Step | Fields · button | Validation · message | Next |
|---|---|---|---|
| 1 Email | `Email*` (pre-filled with the email from the password screen) · note `We'll send a 6-digit code if this email is registered.` · [Continue with email] | Wrong format `Enter a valid email.` | Step 2 |
| 2 Code | Subtitle `Enter the 6-digit code we sent to {email}.` · 6-box input · [Verify code] (disabled until 6 digits) | — | Step 3 |
| 3 Password | `New password*` · note `Please use at least 8 characters for a safer password.` · `Confirm new password*` · [Reset password] | `Password must be at least 8 characters.` · `Passwords do not match.` | Password screen |

- After step 3, **return to the password screen (6.3)** and show the green success notice.

**How to see it in the prototype:** a new email (e.g. `new@test.com`) starts the new-member flow; `demo@high1.com` starts the existing-member flow.

---

## 7. My page — My Profile

**URL:** `#/mypage/profile` (sign-in required) · My page → `Profile`

### 7.1 Layout (P-01 · P-02 · P-04)

- Title `My Profile`
- There is **no** "← My Bookings" back link at the top (P-04).

**Card 1 — `Account`**

- Left: small `Sign-in email` + sign-in email
- Right: [Change password] → popup 7.2

**Card 2 — `Default guest information`**

| Element | Content |
|---|---|
| Auto-fill switch | Title `Set as default guest information for reservation` · description `When on, the info below auto-fills at booking. You can still edit before submitting.` |
| Nationality * | Select (`Select`) |
| First name * · Middle name · Last name * | Placeholder `Use only English letters` · validation same as 6.5 |
| Email * | Email format · note below `Booking confirmation will be sent to this email.` |
| Phone number | **Optional** · country code + number |
| Buttons | [Cancel] · [Save] |

- Messages when only one field is invalid
  - Nationality `Select your nationality.`
  - First name `Enter your first name in English letters.`
  - Middle name `Use only English letters.`
  - Last name `Enter your last name in English letters.`
  - Email `Enter a valid email.`
- [Save]: gray until required fields are filled. Saves names in uppercase, goes to the My bookings list and shows the toast `Saved.`
- [Cancel]: goes to the My bookings list without saving.
- With auto-fill on, these values pre-fill the stay guest info (3.3) and ticket buyer info (4.2).

### 7.2 Change password popup (P-03)

**Position:** PC = center of the screen / mobile = bottom sheet

| Step | Title | Content | Button |
|---|---|---|---|
| 1 | `Verify your identity` | `Enter the 6-digit code we sent to {email}.` · `Verification code*` 6-box input (same behavior as 6.4) | [Verify] — disabled until 6 digits |
| 2 | `Set a new password` | `New password*` + note `Please use at least 8 characters for a safer password.` · `Confirm new password*` | [Update password] |

- Step 2 validation: `Password must be at least 8 characters.` · `Passwords do not match.`
- On success, the popup closes and the toast `Your password has been changed.` is shown.
- Close: × · dim · Esc.

---

## 8. Travel info

### 8.1 Customer Service (I-01 · I-02 · I-03)

**URL:** dev `/info/customer-center` (prototype `#/info/cs`)
**Structure, text and contacts are the same as the current dev environment (I-01).** One white card centered on a gray background.

| # | Element | Content |
|---|---|---|
| 1 | Card header (dark purple) | Speech bubble icon · title `Customer Service` · subtitle `Customer Service Center` |
| 2 | Greeting | `Hello, welcome to High1 CS Center.` |
| 3 | Business days (2 lines) | `Business Days` `Mon ~ Fri` · `Holidays` `Closed weekends` (red text) |
| 4 | Guide | `If you have any questions, please contact us via email, WhatsApp, or KakaoTalk below.` |
| 5 | **FAQ shortcut (I-02 · new development)** | See below |
| 6 | Three contact cards | `Email` cs@high1global.com (opens mail) · `WhatsApp` +82 10 3279 1687 (opens WhatsApp in a new window) · `KakaoTalk` (shows the ID · no tap action) |
| 7 | Closing | `If email or WhatsApp is inconvenient, feel free to reach us via KakaoTalk.` |

**FAQ shortcut (I-02)**

- Position: between the guide text (4) and the contact cards (6)
- Look: one light purple row — question-mark icon · bold `Check our FAQ first` · small text below `Find quick answers to common questions.` · `›` on the right
- Tapping it goes to the FAQ home (8.2).

**No mobile back bar at the top (I-03)**

- Do not build the "‹ title" bar at the top of the Customer Service and FAQ pages. Same as the stay/ticket/tour pages.

### 8.2 FAQ (I-04 · I-05 · I-06)

**URL:** dev `/faq` (prototype `#/faq`) · no sign-in required
**Data:** admin FAQ (level-1/2 categories · questions · answers · visibility · "Pin to top") — same as the current dev environment

**Common header (dark purple)**

- Title `How can we help you?` (no small `FAQ` text above it)
- Search box: magnifier · placeholder `Search FAQs` · clear × when text exists · [Search]

**View 1 — FAQ home (no search term · no category)**

| # | Element | Content |
|---|---|---|
| 1 | `Popular questions` | **Only questions with "Pin to top" on in admin** · category order → question order · accordion · if none are pinned, this block is not drawn |
| 2 | `Browse by category` | Cards for visible level-1 categories · each with name + `N questions` + `›` |
| 3 | Customer Service guide | `Still need help?` · `Contact our CS Center by email, WhatsApp or KakaoTalk.` · [Customer Service] → 8.1 |

- Category card columns: PC 3 · tablet/mobile 2

**View 2 — Category view (I-05 · new development)**

- Top: breadcrumb `FAQ › {category}` (FAQ goes to the home view)
- **PC:** category list on the left, questions on the right
  - Top of the left list: `All` + total question count → goes to **the FAQ home**
  - Below: each level-1 category with name + count · the current one is highlighted in purple
- **Tablet · mobile:** instead of the left list, a select box `{category} (N)` at the top
  - Tapping it opens a list sheet `Category` from the bottom.
  - Top of the sheet: `All (N)` → FAQ home
  - Below: each category with name + count · the current one has ✓
  - Choosing one closes the sheet and opens that category. Close: × · dim
- Question area (right on PC, below on mobile)
  - Title = category name
  - Questions attached directly to the level-1 category (no level 2) come first.
  - Then, for each level-2 category: subheading + questions (level-2 categories without questions are skipped)
  - Order inside a group: pinned questions first, then admin order
  - With no questions: `No questions yet.`
  - Customer Service guide at the bottom

**View 3 — Search results (I-06)**

- Results update **on every keystroke** in the search box. [Search] does the same.
- Searched: question + answer body (text without tags) · case-insensitive
- Results header: `N result(s) for “{term}”` (`result` when 1)
- Above each question, a small category path `Level1 › Level2`
- Order: category order → pinned first → question order
- With no results: `No results. Try other words or contact our CS Center.` + Customer Service guide

**Accordion (all views)**

- Tapping a question opens its answer; tapping again closes it. Several can be open at once.
- Switching views (home · category · search) collapses all and scrolls to the top.
- **Do not use** category icons/emoji (there is no data to manage them · PO decision).

**Visibility rule (same as the current dev environment):** question visible + level-1 visible + (if any) level-2 visible · questions without a category are excluded

### 8.3 Notice list · detail (I-07)

**List** — URL `#/info/notices`

| Element | Content |
|---|---|
| Header | Same dark purple header as FAQ · centered title `Notices` · subtitle `Check current HIGH1 announcements and service updates.` · no search box · no small text |
| Row | Notice rows inside one rounded white box · per row: title (bold) · date `YYYY.MM.DD` below · `›` on the right · dividers only between rows |
| Show more | First 10 · if more remain, [Show more (10/N)] → 10 more each time |
| Empty | `No notices yet.` |

- Order: newest publish start date first (same as the current dev environment)
- **No pinned marks and no N (new) badge.**
- Shown: notices that are published and within their publish period

**Detail** — URL `#/info/notices/{id}`

- Under the same dark purple header, one rounded white box holds: title · date · divider · body (as entered in admin) · [Back to list] below the box
- Body images are scaled down to fit the box width.
- An unknown notice URL redirects to the list.

### 8.4 Notice popup (H-11)

**Conditions (same as the current dev environment)**

- Published + admin "Use popup" on + the current page is in the target pages

| Target page | Screens |
|---|---|
| Main | Home |
| Search | Stay search results · stay list |
| Property detail | When the property detail layer is open |

**Layout** (② 3.12)

- Header: `Notice` + round ×
- White card: date · title · body (scrolls inside the card when long) · `View more ›`
- Bottom row: checkbox `Do not show for 24 hours` · (2 or more) pager `‹ 1 / N ›`

**Behavior**

- With several notices to show, show **one at a time**. `‹` `›` move between them; the arrow is disabled at the first/last one.
- `View more ›`: goes to that notice's detail and closes the popup.
- Close (× · dim)
  - Closed **with** the checkbox on: all notices shown this time are hidden for 24 hours.
    - If a notice is edited and its version changes, it shows again.
  - Closed **without** the checkbox: not shown again on that target page during this visit.
- PC = center of the screen · mobile = bottom sheet

**How to see it in the prototype:** two notices pop up on home (1 / 2). Reload to see them again. To clear the 24-hour hide, delete `high1_notice_popup_hide_v1` from browser storage.

### 8.5 Resort Map (I-08)

**URL:** dev Resort Map (prototype `#/info/resort-map` — the map page is embedded in the site)
**Map data, places and behavior are the same as the current dev environment.** Only the look changes.

| Element | After |
|---|---|
| Header | Dark purple · title `High1 Resort Full Map` · subtitle `Tap a place on the map to see details.` (② 3.14) |
| Map | Radius 16 (mobile 12) · shadow |
| Category box | **Same position on the map as now** · white card (width 200 · radius 14) · selected row = light purple bg + bold purple text + purple line on the left |
| Place labels | Radius 8 · white border 2 · shadow |
| Place info box (PC) | Width 280 · radius 16 · title 17 bold · booking button purple (height 44 · radius 12) · round × |
| Zoom buttons | White circles · shadow |

**Mobile (700 and below)**

- Tapping a place shows the info box as **a card in the center of the screen** (side margin 12 · photo height 200 · scrolls inside when long), with a dim behind it.
- When the category box is collapsed, the [Menu ☰] button is **only as wide as its text** (white pill · height 38).
- While the info card is open, it covers the whole screen per 8.7.

### 8.6 Shuttle Bus (I-09 · I-10)

**URL:** dev Shuttle Bus (prototype `#/info/shuttle-bus`)
**Route, stop and timetable data, route finding and timetable calculation are the same as the current dev environment.**

**Look (I-09)**

- Header: dark purple (② 3.14)
- Accent color: blue → purple (`#743ba3`). Route colors (yellow · pink · purple) are the real route colors and stay.
- Emoji → line icons (location pin · map · clock)
- From/To selects: input look of ② 3.2
- Cards: radius 16 · border · light shadow

**Stop popup — mobile (760 and below) = full screen (I-09)**

- Tapping a stop opens a popup that **covers the whole screen**.
- Round × (36) at the top right; stop content in the middle (scrolls when long).
- The previous/next row is fixed at the bottom.

| Button | Look | Text |
|---|---|---|
| Previous | White bg + purple border | `‹ Previous stop` + previous stop name in small text below |
| Middle | — | `3 / 11` (current / total) |
| Next | Purple fill + white text | `Next stop ›` + next stop name in small text below |

- Previous is disabled at the first stop; next is disabled at the last stop (gray).
- Previous/next changes the content to that stop without closing the popup.

**Full timetable popup (I-10)**

- Opened with `View full timetable ›` in the timetable box shown after choosing From/To.
- **Close = `‹` at the top left** (no × at the top right any more)
- Header: title `All departures: {from} → {to}` · subtitle `Korea time (KST) · Grey = already departed · highlighted = next departure · …`
- Body: **one white card per route**
  - Card header band = **route color background** · route number in a white circle · route name · `Next {next departure}` on the right
    - If service has ended for the day, the service-ended text
  - The header band sticks to the top of the card while scrolling.
  - Table below: one row per hour · departure times · past times dimmed · next departure highlighted in the route color
- On open, scroll so the next departure is visible.
- Mobile = full screen (8.7); PC = shown near the button.

### 8.7 Map/shuttle popup position — when embedded in the site (I-11)

Rules for when the Resort Map and Shuttle Bus pages are embedded in the site (iframe etc.).

- **On mobile, when a popup opens inside the map/shuttle page**, expand the embedded page to **the whole visible screen**.
  - Popups: map place info · shuttle stop popup · shuttle full timetable
  - While expanded, it **covers everything**: top navigation, footer and any other floating button on the screen (including the "Guide" button at the bottom right) (② 6.2).
  - While expanded, the site page behind it must not scroll.
- **When the popup closes**, return to the original position and restore the scroll position from before.
- Prototype implementation (reference)
  - When the map/shuttle page opens/closes a popup, it sends the message `{h1Pop: 1}` / `{h1Pop: 0}` to the site.
  - The site receives it and adds/removes a "full screen" state on the embedded page.
  - Any implementation is fine as long as the result is the same.
- When the embedded page is updated, load it with a version in the URL so browsers don't reuse the old file (the prototype uses `?v=…`).

**How to see it in the prototype:** at mobile width, Travel info → Shuttle Bus → tap a stop.

---

## 9. Search results (Stays · Tickets · Tours)

**URL**

| Screen | Prototype URL |
|---|---|
| Stay search results | `#/search` |
| Ticket search results | `#/ticket/search` |
| Tour search results | `#/tour/search` |

**Entry:** [Search] on the home search card · [Search] on the search bar of the search results screen
- While searching, show the processing screen (1.7): `Searching…` / `Searching tickets…` / `Searching tours…`

### 9.0 Common changes to apply to Ch.1 as well (S-01 · S-02 · S-15)

Changing these screens also changed site-wide rules. 1.5 and ① C-08 have been updated with the same content.

**Price notation (S-01 · changes C-08 again)**

| Item | Rule | Example |
|---|---|---|
| Price | `KRW` + one space + number (currency first) | `KRW 140,800` |
| Lowest price | Tilde `~` after the amount | `KRW 250,000 ~` |
| Unit | `/ unit` after the amount | `KRW 250,000 / 1 night` |

- Do not use v1.0's `140,800 KRW` (KRW after the number). Change every price on the site to the rule above.
- Do not use the word `From`. The tilde `~` means "lowest price".
- The tilde is small gray text (13 · regular weight).
- Home recommended cards and large tiles use the same order: `KRW 46,560 ~`.

**Price label (S-02)**

- Put the small label `MEMBER RATE` above every price (stays · packages · tickets · tours).
  - Reason: stays, tickets and tours can all be booked only by signed-in members.
- The unit differs by product.

| Product | Notation | Meaning |
|---|---|---|
| Stay (room only) | `KRW 250,000 / 1 night` · `KRW 440,000 / 2 nights` | Total for all chosen nights (not the price per night) |
| Stay (package) | `KRW 440,000 ~ / 2 nights` | Lowest price |
| Ticket | `KRW 6,100 ~ / ticket` | Lowest price |
| Tour | `KRW 55,000 ~ / person` · private (per vehicle) `KRW 564,710 ~ / vehicle` | Lowest price |

**Other common changes**

- **No mobile back bar at the top (S-15):** do not build the "‹ title" bar at the top of search results · stay detail · ticket detail · tour detail.
- Guide floating button: change it to a black circle + `i` icon. On PC it is `i Guide` (icon + text).
  - Position: PC right 40 · bottom 32 / tablet 24 / mobile 16
- Mobile menu button (≡): change it to a filled icon.

### 9.1 Frame · search bar (S-03)

**Layout (top → bottom)**

1. Search bar
2. Member notice band (signed out only · 9.6)
3. Results area — PC: filters on the left + list on the right / tablet·mobile: filter row + list

- The large page title ("Stays at High1 Resort" etc.) is **not visible on screen**. Keep it only for screen readers.
- There is no description line (date · guest summary) under the search bar.

**Search bar**

| Screen | Fields |
|---|---|
| Stays | `Products` · `Dates` · `Guests` · [Search] |
| Tickets | `Products` · `Usage date` · [Search] |
| Tours | `Products` · `Tour date` · [Search] |

- `Products` field: current product icon + name (Stays / Tickets / Tours)
  - PC: dropdown list (width 240) · tablet·mobile: bottom sheet (header `Products`)
  - Changing it does not change the page. Only the search bar fields change; the page moves only when [Search] is pressed.
- Date and guest pickers are the same as on home (2.3 · 2.4).
- While dates or guests are being changed, **only the search bar is redrawn.** The list does not flicker.
- The card appear animation is used only for a new search. Changing filters or sorting has no animation.

**Sticky elements by width**

| Width | What sticks |
|---|---|
| PC (1024 and up) | Top navigation + search bar stick to the top · the left filters stick below them and scroll inside if taller than the screen |
| Mobile (767 and below) | Search summary bar sticks to the top · the filter row sticks below it (white background when stuck) · the top navigation scrolls away |

**Mobile search summary bar**

- 2 lines: top = dates (stays `12.07(Mon) – 12.08(Tue) · 1 night` / tickets·tours `12.07(Mon)`) · bottom = guests (stays) or `Tickets` / `Tours`
- Tapping it slides down the "edit search panel" from the top.
  - Header `Edit search` + ×
  - Inside: the search bar (stacked vertically)
  - Dates use the full-screen calendar; guests and products use bottom sheets.
  - While it is open, the page behind does not scroll.

**How to see it in the prototype:** press [Search] on home. At mobile width, tap the summary bar.

### 9.2 Filters · sort (S-04)

**Filter groups**

| Screen | Groups (top → bottom) | Filter row chips |
|---|---|---|
| Stays | `Product type` (choose one: All · Room only · Package) · `Property` (multiple) · `Room type` (multiple) | Property (property name) |
| Tickets | `Category` (multiple · level-1 categories) | Category |
| Tours | `Category` (multiple) | Category |

- Each item shows, on the right, the number of results if that item is chosen.
- Items with 0 results are gray and cannot be tapped (except items already chosen).
- Multi-select groups have `All` at the top. Tapping `All` clears all choices in that group.
- `Package`: Prototype only — not in this scope.

**Sort:** `Price: low to high` (default) · `Price: high to low`

**PC (1024 and up)**

- Left sidebar: (Resort map card · 9.3) → filter groups → [Reset filters]
  - [Reset filters] can be pressed only when a filter is chosen.
- One results header line: result count on the left · sort button on the right (opens a dropdown list)

**Tablet · mobile (1023 and below)**

- Hide the sidebar and the sort button.
- Filter row: [Filters] on the left (fixed) · vertical divider · chip row (`All` + chips · swipe left/right)
  - [Filters] has a badge with the number of chosen filters.
  - Several chips can be chosen; chips use the same values as the filter sheet.
  - Tapping a chip does not change the horizontal scroll position of the chip row.
- Tapping [Filters] opens the bottom sheet `Filters`
  - Top: `Sort by` (sort) → filter groups
  - Fixed at the bottom: [Reset] · [Show N stays] (tickets `Show N tickets` / tours `Show N options`)
  - Pressing [Show …] closes the sheet and goes to the top of the list.

**Result count text**

| Screen | Text |
|---|---|
| Stays | `N stays` (sold out included · no "n sold out" text) |
| Tickets | `N ticket(s)` |
| Tours | `N tour option(s)` |

### 9.3 Resort map (S-05)

- PC: map card at the top of the left sidebar (map image + `Resort map` text styled as a button)
- Tablet · mobile: [Resort map] on the right of the result count line
- Tapping it opens the Resort map popup (the map page of 8.5 embedded in a popup)
  - PC: center of the screen · max 1200 × 840 · header `Resort map` + ×
  - 1023 and below: full screen
  - Close: × · dim click
- Stay detail and ticket detail use the same popup (10.1 · 11.8).

### 9.4 Stay cards (S-06 ~ S-11)

**What is shown (same as the current dev environment)**

- For each visible room of each visible property, 1 card for the cheapest bookable product (one each for room only and package)
- A room with no bookable product gets 1 sold-out card
- If the requested guests exceed the room's max guests, that room is left out.
- Order: bookable cards (by sort) → sold-out cards (at the end)

**Layout (S-06 · new design)**

| Width | Layout |
|---|---|
| 1280 and up | Photo (280) │ content │ price (240) in one row |
| 768–1279 | Photo on the left (240) · content top right · price row bottom right |
| 767 and below | Photo → content → price stacked |

**Photo**

- With several photos: swipe (tablet·mobile) · left/right arrows (PC · on hover) · dots below
- Badge at the top left of the photo
  - Sold out: `Sold Out`
  - 3 or fewer rooms left: `Only 1 room left` / `Only N rooms left` (rooms left = the lowest stock across the stay dates)
  - The "3 or fewer" threshold is a prototype assumption. If the current dev environment uses a different threshold, follow the development site.

**Content (top → bottom)**

| # | Element | Content |
|---|---|---|
| 1 | Level-1 row (purple · uppercase) | Property name + (package) `Package` badge |
| 2 | Small text | Room name |
| 3 | Title | Product name — tapping opens the room info popup |
| 4 | Info row | Bed (e.g. `2 Twin`) · area `33 m²` · `Base 2 / Max 4` (with icons) |
| 5 | Amenities row | The room's featured facility names joined with ` · ` |
| 6 | (Package) ticket row | Prototype only — not in this scope |
| 7 | Extra charge notice (S-08) | `Additional per-person charges may apply.` **only when the requested guests exceed the base occupancy** |
| 8 | Cancellation row | Free cancellation = green check + `Free cancellation until 2026.12.04(Fri) 23:59 (KST)` / non-refundable = red band (S-11) |

- Extra charge notice: the current dev environment always shows it. After the renewal, show it only when the base occupancy is exceeded (S-08 · behavior change).
- Non-refundable red band: light red background `#FFF2F0` · red text 14 bold · warning icon · text `Non-refundable`

**Price column (S-07)**

- `MEMBER RATE`
- Amount: the **total** for the chosen nights + `/ N night(s)` (9.0) · packages get `~`
- One button [Booking →]
  - Pressing it shows `Opening booking…` (1.7), then the stay guest info (Ch.3)
  - Package [Booking]: Prototype only — not in this scope
- **There is no [Detail] button (S-09).**

**Where the room info popup opens (S-09 · behavior change)**

- Tapping the card's **content area** (not the photo or price column) or the title opens the room info popup (10.9).
  - Current dev environment: tapping the card body does nothing; the popup opens with the [Detail] button.
- On PC, hovering over the content area turns the title purple + underlined.

**Sold-out card (S-10)**

- Draw the whole card in gray. No cancellation row or extra charge notice.
- Price column: `Sold out` + [Change dates]
- Pressing [Change dates]
  - PC·tablet: opens the date calendar of the search bar and briefly highlights the search bar (tablet scrolls to the top).
  - Mobile: opens the edit search panel (9.1) and shows the date calendar.

**How to see it in the prototype:** the demo stock in the seed data (Palace Standard Twin 2 · Valley Standard 1 · Convention Twin 0) shows "Only N rooms left" and sold-out cards.

### 9.5 Ticket cards · tour cards (S-12 · S-13)

**Ticket card (S-12)** — only visible products usable on the chosen usage date

| Part | Content |
|---|---|
| Photo | Product photo (swipes if several) |
| Level-1 row | Category `Level1 › Level2` (English names) |
| Title | Product name |
| 3 info rows | `Valid 2026.12.01 – 2027.03.31` · `Adult·Child available` · `Open ticket` |
| Cancellation row | Green check `Free cancel before end date` |
| Price column | `MEMBER RATE` · `KRW 6,100 ~ / ticket` · [Select →] |

- Tapping **anywhere** on the card goes to that category's ticket detail (Ch.11) (Enter also works). The photo arrows and dots are exceptions.
  - On arrival, the tapped product card gets a purple border, and the page scrolls so the `Select tickets` area is at the top.
- [Select →] only looks like a button (same action as tapping the card).
- There is no [Detail] button on the card.
- Valid period notation: `YYYY.MM.DD – YYYY.MM.DD` (no weekday · same as ticket detail 11.5)

**Tour card (S-13)** — 1 card = 1 option of 1 product

| Part | Content |
|---|---|
| Photo | Product photo |
| Level-1 row | Tour category |
| Title | Product name |
| Option row | Option letter circle (A · B …) + option name |
| Info row | Bus icon `08:00~ · first departure point name +N more` · calendar icon operating time `08:00–18:00` |
| Cancellation row | Green check `Free cancellation until 00:00, 3 days before the tour date` (bookable cards only) |
| Price column | `MEMBER RATE` · `KRW 55,000 ~ / person` (private `/ vehicle`) · [Select →] |

- No card is made for an option not sold on that date or whose date is not visible.
- Options that are full are grouped as gray cards at the bottom of the list under the heading `Sold out (N)`.
  - Photo badge `Sold out` · price column `Sold out` · no cancellation row
- Price unit: join-in tour `/ person` · private tour (per vehicle) `/ vehicle`
- Default tour date: the later of "earliest sale start date" and "tomorrow" (if the current dev environment rule differs, follow the development site rule)

**Tapping a tour card** — goes to the tour detail (Ch.12) with the date and option pre-selected.

| Card tapped | Pre-selected | Step shown on detail | Notice text |
|---|---|---|---|
| Bookable | Date + option | ③ Quantity | None |
| Only this option sold out (other options available that day) | Date | ② Option | `The selected option is sold out on this date. Please choose another option.` |
| All options sold out that day | None | ① Date | `All options are sold out on {date}. Please choose another date.` |

- Detailed movement rules are in 12.4.

### 9.6 Member notice band · empty results (S-14)

**Member notice band**

- Shown **only when signed out.** When signed in, the band is not drawn.
- Text: `Signed-in members get member-only rates.` + link `Sign in`
  - [Sign in] goes to the sign-in page → after sign-in, returns to this screen.
- Look: light purple background · purple border · member icon

**Empty results**

| Screen | Title | Description | Button |
|---|---|---|---|
| Stays | `No stays match your filters` | `Try removing a property or room type.` | [Reset filters] |
| Tickets | `No tickets match.` | `Try removing a filter or choosing another date.` | [Reset filters] |
| Tours | `No tours are available on the selected date.` | `Try choosing another date.` | None |

- If the user enters stays with no dates set: `Set your search and press Search.`

---

## 10. Stay detail

**URL:** `#/bridge/HOTEL` · `#/bridge/CONDO`
**Entry:** top navigation Stays › `Hotel` / `Condominium` · home recommended cards (2.5)

- If there are no searched dates, open it already searched with "check-in today + 7 days · 1 night".
- The data behind the room list (visible · bookable · sold out) is the same as 9.4. Only the rooms of the chosen property are shown.

### 10.1 Header (D-01)

**Layout (top → bottom)**

1. Property selector (segment) — only when that type (hotel/condo) has 2 or more visible properties
   - One segment = property name · the chosen segment has a white background + bold
   - Choosing another property resets the room filters and redraws for that property.
   - On mobile, long names wrap inside the segment.
2. Kicker (small purple uppercase): `Stays · Hotel` / `Stays · Condo`
3. Property name (PC 36 · tablet 28 · mobile 24)
4. Address row: pin icon · address · text link `Resort map` on the right
   - Even if the address wraps, `Resort map` stays at the top right.
   - Tapping `Resort map` opens the Resort map popup (9.3)
   - Difference from the current dev environment: [Resort map] opens the map popup (D-01).

- The "location box" that was inside the overview is removed (it duplicated the address at the top).

### 10.2 Photo mosaic (D-02 · new design)

**Layout by photo count (PC · height 440)**

| Photos | Layout |
|---|---|
| 1 | One photo fills the area |
| 2 | **50 : 50** side by side (PO decision) |
| 3 | 1 large on the left + 2 stacked on the right |
| 4 | 1 large + 1 tall in the middle + 2 stacked on the right |
| 5 or more | 1 large (left · spans 2 rows) + 4 small · the 6th and later are not drawn |

- With more than 5 photos, `See all N photos` is overlaid (darkened) on the 5th photo.

**Tablet (768–1023 · height 360)**

- Show only 1 large + 2 stacked on the right.
- With more than 3 photos, `See all N photos` on the 3rd photo
- With 2 photos, 50 : 50

**Mobile (767 and below · height 260)**

- One photo at a time, swiped horizontally. `1 / N` at the bottom right (hidden with 1 photo)
- No `See all` text.

**Tapping a photo** — photo viewer

- × at the top · ‹ › on both sides · `n / N` · thumbnail row at the bottom
- Keyboard ← → · Esc
- Mobile: the photo fills the screen width and is swiped with a finger.
- Tapping "See all N photos" opens the same viewer from that photo.

### 10.3 Section tabs (D-03)

- Tab row under the photos: `Overview` · `Rooms` │ `Guide ›` · `Policy ›` · `Location ›`
  - `Overview` · `Rooms`: smooth-scroll to that section
  - `Guide` · `Policy` · `Location`: open the right-side info panel (10.8) on that tab. `›` follows the name.
- On scroll, it sticks right below the top navigation. When stuck, add a shadow below.
- A purple underline marks the section currently in view (Overview or Rooms).
- Height: PC·tablet 56 · mobile 48

### 10.4 Overview (D-04 · D-05)

**Left info boxes (top → bottom)**

| # | Box | Content |
|---|---|---|
| 1 | Check-in·out | `Check-in` `From 15:00` │ `Check-out` `Until 11:00` (times = property data) · stacked in two rows on tablet·mobile |
| 2 | `Main facilities` | Link `All →` at the top right (opens the Guide panel) · the property's featured facilities · icon + name · PC 3 columns / tablet·mobile 2 columns · if none, `No featured facilities` |
| 3 | `Description` | See below |

**Description box**

- The title is always `Description`.
- The first line of the body (the first paragraph of the property description) is shown in bold.
- At first, show **up to 3 lines** and cut off the rest. [Show more ˅] at the bottom right
  - Pressing it expands everything and shows [Show less ˄]
  - Bulleted lists (•) are shown only when expanded.
  - If the text is 3 lines or fewer and has no list, hide [Show more].
- If the property description is empty, the box is not drawn.

**Facility category icons (D-05 · new development)**

- Facility icons are **one per facility category**. Each facility uses its category's icon.
- The category code → icon mapping is a **backend (vendor) setting**. Do not build an admin screen for it.
- Categories not in the mapping use the default icon.
- **For now, every category uses a single check (✓) icon** (PO decision 12-02). Per-category icons will be decided later.

### 10.5 Booking box · mobile booking bar (D-06)

**PC·tablet — right booking box** (PC width 362 · 1279 and below 300 · tablet 280 · sticks below the tab row on scroll)

| # | Element | Content |
|---|---|---|
| 1 | Price | `MEMBER RATE` + the price of the cheapest bookable product at this property `KRW 250,000 ~ / 1 night` |
| 2 | Cancellation row | If that product has free cancellation, green check + free cancellation text (no row if non-refundable) |
| 3 | Button | [Select room] → scrolls to the Rooms section |
| 4 | Member notice | Signed out only: `Member-only rates · Sign in` |

- If no room is bookable, show `No rooms available` in place of the price.
- The prototype shows the cheapest price across room only and package. Packages are not in this scope, so build it **based on room only**.

**Mobile (767 and below) — bottom booking bar**

- Hide the right booking box and add a fixed bar at the bottom of the screen.
  - Left `MEMBER RATE` + price · right [Select room]
- **When the Rooms section comes into view, hide the bar.** It appears again when scrolling back up.
- Move the guide floating button above the bar.

### 10.6 Rooms (D-07)

- Gray-background section · title `Select your room`
- Room search bar: `Dates` · `Guests` · [Search] (no `Products` field · full content width)
  - On mobile, fields are stacked and [Search] is full width
  - [Search] → `Searching…` (1.7), then the list is redrawn
- Below it are **the same cards and filters as the stay search results (9.2 · 9.4).** Only the differences are listed.

| Item | Stay detail Rooms |
|---|---|
| Filter groups | `Product type` · `Room type` (no Property) |
| Filter row chips | Room type |
| Resort map card·button | None |
| Result count | `N Lists` (`1 List` when 1) — so it is not confused with "rooms left" |
| Sheet button | `Show N lists` |
| Sticky filter row | No |
| Empty result | `No rooms match your filters` · `Try other dates or remove a room type.` · [Reset filters] |

- Sold-out card [Change dates]: opens the date calendar of the room search bar and scrolls to the Rooms section.

### 10.7 How to see it in the prototype

- Top navigation Stays › Hotel. Change the property in the segment to see the mosaic for each photo count.
- At mobile width, scroll down and check that the bottom booking bar disappears at Rooms.

### 10.8 Info panel — Guide · Policy · Location (D-08 · new design)

**Opened from:** `Guide ›` `Policy ›` `Location ›` in the tab row · `All →` in Main facilities (Guide)

**Frame**

- Panel that slides in from the right (0.4 s · 0.26 s when closing)
- Width: PC·tablet `min(720, screen − 64)` · mobile full screen
- Gray background · content in white boxes
- Header (height 64 · mobile 56): 3 tabs on the left `Guide` · `Policy` · `Location` (chosen tab has a purple underline) · × on the right
- Close: × · dim click
- While it is open, the page behind does not scroll.

| Tab | Content |
|---|---|
| Guide | Title `Good to know` + white box (property guide) · title `Facilities & services` + white box (property facilities by category · category icon + category name + facility list · 2 columns) |
| Policy | Title `Policy` + white box (property policy) |
| Location | See below |

- When there is no content: `No guide` · `No facilities` · `No policy`

**Location tab (top → bottom)**

1. Address box: pin icon (light purple tile) · small `ADDRESS` · address (bold)
   - [Open in Google Maps] — **black · top** · opens a Google Maps search in a new window
   - [Copy address] — **white · bottom** · copies the address and shows `Copied` for 1.6 seconds
   - The button layout is a PO decision (the design mockup has white and black side by side).
2. Resort map image — `Resort map` at the top left · tapping it closes the panel and opens the Resort map popup (9.3)
3. (If the property data has location directions) the directions text in a white box

- Same order as the ticket detail Location (11.8).

### 10.9 Room info popup (D-09 · new design)

**Applies to:** room-only products. (The popup opened for package products and from [Change tickets] on the booking screen is the existing popup · Prototype only — not in this scope)
**Opened from:** the content area · title of a stay card (9.4 · 10.6)

**PC (1024 and up) — window in the center of the screen**

- Size: `min(1040, screen − 64)` × `min(762, screen height − 64)`
- Header: small purple uppercase property name · room name (22) · ×
- Body: photos on the left │ info on the right (width 400 · gray background · scrolls inside)
- Bottom row (fixed): price · button

**Tablet·mobile (1023 and below) — sheet from the bottom**

- Height: screen − 24 · handle at the top
- Photos → info continue vertically and scroll inside the sheet
- Photos swipe horizontally (one photo = 72% of the width · mobile 86%) · no arrows or thumbnails

**Photos (PC)**

- Large photo 4:3 · left/right arrows · `n / N` at the bottom right · thumbnail row below (72 × 54 · chosen thumbnail has a purple border)
- With 1 photo, hide the arrows, number and thumbnails.

**Info (top → bottom)**

| # | Element | Content |
|---|---|---|
| 1 | `DESCRIPTION` | Room description (omitted if empty) |
| 2 | `INFORMATION` table | `Type` room type · `Occupancy` `Base 2 / Max 4` · `Bed type` bed · `Size` `33m²` |
| 3 | 3 chips | `Policy` · `Guide` · `Facilities` (first = Policy · chosen chip is black) |
| 4 | White box | Content of the chosen chip (table below) |

| Chip | Box title | Content |
|---|---|---|
| Policy | `Room policy` | Room policy text + cancellation info: free cancellation = green box (`✓ Cancellation policy` + free cancellation text) / non-refundable = red band `Non-refundable` |
| Guide | `Room guide` | Room guide text (`-` if none) |
| Facilities | `Room facilities` | Room facilities by category · category name + gray tags |

- The last chosen chip is remembered the next time the popup opens (prototype behavior · within the same visit).

**Bottom row**

- Left: `MEMBER RATE` + the total for the chosen nights `KRW 250,000 / 1 night` (no tilde)
  - Sold out: `Sold out` (gray) · with no dates, `-`
- Right: [Booking →] → `Opening booking…`, then the stay guest info (Ch.3)
  - When sold out, the button label is `Sold out` · gray · cannot be pressed
- Do not add a date/guest summary line.

**Close:** × · dim click · Esc

**How to see it in the prototype:** in the stay search results, tap the content area of a room-only card. At tablet width (1023 and below) it opens as a sheet.

---

## 11. Ticket detail

**URL:** `#/ticket/bridge/{level-1 category}`
**Entry:** top navigation Tickets › category · ticket search result cards (9.5) · home recommended cards (2.5)

- The cart works per level-1 category. Going to another level-1 category empties the cart (same as the current dev environment).

### 11.1 Header (K-01)

**Layout (top → bottom)**

1. **Level-2 segment** — only when there are level-2 categories (e.g. `Lift & Gondola Pass` · `Equipment Rental`)
   - The chosen segment has a white background + bold · tapping one redraws with that level-2's products and info
2. **Breadcrumb** (small uppercase): `Tickets › Level1 › Level2`
   - **The first item "Tickets" is text only. It is not a link and cannot be tapped.** (gray text)
   - The level-1 and level-2 items are not links either.
3. Title: `Level1 · Level2` (level 1 only if there is no level 2)
4. Banner
   - The level-1 category's banner photo · rounded box
   - PC: height 440 · cropped from the top (so text is not cut off)
   - Tablet·mobile: not cropped, original ratio
   - If admin has tablet and mobile images, switch by screen width.

### 11.2 Section tabs (K-02)

- `Overview` · `Tickets` · `Detail` · `Guide` · `Policy` · `Location`
- Tapping smooth-scrolls to that section · sticks below the top navigation on scroll · purple underline on the current section
- When scrolled to the very bottom of the page, `Location` is marked.

### 11.3 Body layout

| Width | Layout |
|---|---|
| PC (1024 and up) | Sections on the left │ cart on the right (width 362 · sticks below the tab row on scroll) |
| 1023 and below | Sections only, one column · bottom bar instead of the cart (11.6) |

**Section order:** Overview → Tickets (`Select tickets`) → Detail → Guide → Policy → Location

### 11.4 Overview

- White box titled `Description` · body = category overview
- Shows up to 3 lines with [Show more] / [Show less] (same rule as stays 10.4 · button hidden if 3 lines or fewer)

### 11.5 Product cards · option rows (K-03 · K-04 · K-05)

**Section title:** `Select tickets`

**Product order (K-05):** by the **valid period start date** of each product's first option

- This differs from the current dev environment (12-02 handoff "Differences from live").

**Product card (K-03)**

| Width | Layout |
|---|---|
| PC | Product name row at the top (light purple background · left-aligned) → photo (280) │ option rows |
| Tablet | Same · photo 240 |
| Mobile | Product name → photo (10:7 · not cropped) → option rows |

- The light purple background of the product name row separates products from each other.
- A product reached from the search results gets a purple border on its card.
- With no products: `No tickets on sale.`

**Option row**

| Part | Content |
|---|---|
| Name | Coupon name (if none, level `Adult` / `Child`) · bold |
| Valid period | Small gray text under the name · calendar icon `2026.12.01 – 2027.03.31` (**on every option row**) |
| Amount | `KRW 6,100` (black · not purple) |
| Quantity | Round [−] number [+] |

- Tablet·mobile: line 1 = name · valid period / line 2 = amount (left) · quantity (right)
- Quantity = cart quantity. Pressing [+] adds it right away (same as the current dev environment).
  - 0–20 per row · [−] cannot be pressed at 0
- **When the quantity is 1 or more, the number is purple bold.**
- There is no "Prices per person" line.

**[Detail] button removed (K-04 · behavior change)**

- Do not build the [Detail] button on the product card or the product detail popup.
  - The current dev environment has them.

### 11.6 Cart (K-06 · K-07)

**PC — right cart (K-06)**

Header: ticket icon + `Cart` · (2 or more rows) [Clear all] on the right

| State | Content |
|---|---|
| Empty | `MEMBER RATE` + lowest price of this category `KRW 6,100 ~` · notice `Your cart is empty. Use + to add tickets.` · [Select tickets] |
| With items | Per-product groups → `Total N ticket(s)` + total → [Book now] → (signed out only) `✓ Sign in to book · Sign in` |

- **The 2 benefit lines were removed (12-03).** Do not put benefit lines in the empty state.
- [Select tickets]: scrolls to the `Select tickets` section
- Per-product groups
  - Group title = product name on **one line** · cut with `…` if long
  - Each row: option name + `× qty` on **one line** (long option names cut with `…` · `× n` does not wrap) · amount on the right (unit × qty) · × (removes that row)
  - Groups do not show the valid period.
- [Clear all]: empties the whole cart.
- [Book now]: ticket buyer info (Ch.4 · sign-in required T-01)

**Tablet·mobile — bottom bar + sheet (K-07 · new development)**

- Hide the right cart and add a fixed bar at the bottom of the screen.

| State | Left | Right |
|---|---|---|
| Empty | `MEMBER RATE` + `KRW 6,100 ~` | [Select tickets] (scrolls to the section) |
| With items | `N ticket(s)` + `KRW 12,200` + purple text `View cart ˅` | [Book now] |

- With items, tapping the left side slides up the **cart sheet** above the bar.
  - Header `Cart` · (2 or more rows) [Clear all]
  - Content = same per-product groups as the PC cart
  - While open, the text is `Hide ˄` · the page behind does not scroll
  - Close: `Hide` · dim click
- Move the guide floating button above the bar.

### 11.7 Detail · Guide · Policy (K-08)

- Each section = title + one white box
- The text in the box is **plain text (string).** Keep the entered line breaks.
  - If the text comes in as HTML, show the HTML as is.
  - Inner padding left/right 28 (mobile 20) · bulleted lists stay inside the box
- When there is no content: `No detail` · `No guide`
- **Put the green cancellation policy box at the top of the Policy box.**
  - `✓ Cancellation policy`
  - `Full refund if unused before end date; otherwise no refund`
  - Below it, the category policy text

### 11.8 Location (K-09)

Same content and same order as the stay info panel Location (10.8).

1. Address box: pin · `ADDRESS` · address · [Open in Google Maps] (black · top) · [Copy address] (white · bottom · shows `Copied` when tapped)
2. Resort map image → tapping it opens the Resort map popup (9.3)

- Address = category address data. If it is empty, the prototype fills in the resort's default address. In development, follow the current dev environment handling.

**How to see it in the prototype:** tap a card in the ticket search results. At mobile width, add with [+] and tap `View cart` on the bottom bar.

---

## 12. Tour detail

**URL:** `#/tour/p/{product id}`
**Entry:** tour search result cards (9.5) · top navigation Tours › category (1 visible product goes straight to detail, 2 or more go to the list — same as the current dev environment) · home recommended cards

**Features and policies are the same as the current dev environment.** Date chosen first · operating days per option · remaining seats · max 20 · changing the date shows a notice and resets · booking until the day before the tour date · members only · photo viewer. Only the look and the behaviors written below change.

### 12.1 Header · section tabs (U-01 · U-02)

**Header (U-01)**

1. Breadcrumb: `Tours › category` — "Tours" is a link (→ tour search results)
2. Product name
3. Photo mosaic — same rules as stays 10.2 (layout by photo count · mobile swipe + `1 / N`)
   - Tapping a photo opens the photo viewer (10.2)
   - On mobile, only the cursor shape is the default one (tapping still opens the viewer).

**Section tabs (U-02):** `Overview` · `Tours` · `Itinerary` · `Story` · `Guide` · `Policy`

- Tapping scrolls to that section · sticks to the top · purple underline on the current section · the last tab at the very bottom

**Body layout:** same frame as ticket detail — PC sections on the left │ "Your tour" box on the right (12.5) / 1023 and below sections only + bottom bar

### 12.2 Overview (U-03)

**Info box**

| Cell | Label | Value (example) |
|---|---|---|
| 1 | `Languages` | `English · Chinese` |
| 2 | `Tour type` | `Join-in group` / `Private tour` |
| 3 | `Meeting` | `Meet at designated spot` / `Hotel pickup` / `Pickup at your location` |

- PC: 3 cells side by side (vertical dividers) · tablet·mobile: one row each, label on the left · value on the right
- **Green condition rows** at the bottom of the box (below a divider)
  - `✓ Free cancellation until 00:00, 3 days before the tour date` (when free cancellation is set)
  - `✓ Instant confirmation`

**Description box:** product overview · collapsed to 3 lines + [Show more] (same rule as stays 10.4)

### 12.3 Date · option · quantity (U-04)

**Section title:** `Tour date & options` · once anything is chosen, a text button [Reset] on the right

- [Reset]: clears the date, option, quantity and notice text, and also resets the auto-scroll record (12.4).

Three steps follow from top to bottom. Each step has a number circle + title.

**① `Select a date` — calendar**

- Calendar inside a white box. **PC·tablet (768 and up) two months side by side · mobile one month**
  - When the screen width crosses 768, redraw as 1 month ↔ 2 months.
- Top row: `‹` · chosen date in the middle (`Mon, Dec 7, 2026` bold) or `Select a date` · `›`
  - Cannot go to months outside the sale period (arrow gray).
- Date cells
  - Bookable: purple dot under the number · can be tapped
  - Sale day but all options sold out: gray dot · cannot be tapped
  - Not a sale day · today/tomorrow or earlier: no dot · cannot be tapped
  - Chosen day: purple fill
- Legend below: `● Available` · `● Sold out` · on the right `Book by the day before the tour`
- With no bookable dates: `No dates available.`

**② `Select an option` — option rows**

- Each row: letter circle (A · B …) + option name on one line · **no price** (same as the current dev environment)
- **Before a date is chosen, no option can be tapped.** Small text next to the title `Select a date first`
- After a date is chosen, options not bookable that day are gray + on the right `Sold out` (full) / `Not available` (not operating that day)
- Chosen option: purple 2px border + letter circle filled purple

**③ `Select quantity` — quantity box**

- Before an option is chosen: `Select an option first` in the center of the box
- After an option is chosen
  - **Box header** = `{date} · {option}` (e.g. `Mon, Dec 7, 2026 · Option A · Day Tour`) + below `Price per person` / `Price per vehicle`
  - **The header background is pale purple.** It separates the header from the quantity rows below (same color as the ticket product name row).
  - Each quantity row: quantity type name + below `per person` / `per vehicle` · amount · round [−] number [+]
  - When the quantity is 1 or more, the number is purple bold
  - With 5 or fewer spots left, orange text below `Only a few spots left for this date.`
- Quantity limit (same as the current dev environment): [+] cannot be pressed when the total would exceed the remaining spots or reaches 20

**When the date changes (same as the current dev environment)**

- If the chosen option is not available on the new date: clear option and quantity and show `The selected option is not available on this date, so the option and quantity were reset.`
- If the option is available on the new date: keep the option and clear only the quantity.

**Notice text position:** put notice text **right above the title of the step to choose now.**

| State | Step the notice goes above |
|---|---|
| No date chosen yet | Above ① |
| Only a date chosen | Above ② |
| Date and option chosen | Above ③ |

### 12.4 Auto-scroll to the next step (U-05)

**Basic rule**

| What the user did | Movement |
|---|---|
| Chose a date for the first time | Scroll to the top of step ② option (to ③ if an option is already chosen) |
| Chose an option for the first time | Scroll to the top of step ③ quantity |

- It moves **only once per step.** Only on the first choice after entering that product page.
  - Changing the date or option after that does not move the page.
- Pressing [Reset] starts over, so each step moves once again.
- When the user goes to another page and **comes back to the same tour, it does not move** (the choices are kept).
- Scrolling stops so the step title sits below the top navigation + tab row.

**When entering from a search result card** (same as the 9.5 table)

| Card state | Step shown right away |
|---|---|
| That option bookable that day | ③ Quantity (date and option chosen) |
| Only that option sold out | ② Option (only date chosen · notice text above ②) |
| All options sold out that day | ① Date (nothing chosen · notice text above ①) |

- In these cases, the steps already passed count as "moved". Example: entering at ③, changing the date or option afterward does not move the page.

### 12.5 "Your tour" box · bottom bar (U-06 · U-07)

**PC (1024 and up) — right box (U-06)** — sticks below the tab row on scroll

Header: icon + `Your tour`

| State | Content |
|---|---|
| Quantity 0 | `MEMBER RATE` + product lowest price `KRW 55,000 ~` · green cancellation row · notice (below) · [Select options] |
| Quantity 1 or more | Summary (`Date` · `Time` · `Option` text) → group → `Total N people` / `Total N vehicles` + total → [Book now] → green cancellation row → (signed out only) `✓ Sign in to book` |

- Notice at quantity 0
  - No date or option chosen: `Choose a date and an option.`
  - Either one chosen: `Choose a quantity to see the total.`
- Green cancellation row
  - Before a date is chosen: `Free cancellation until 00:00, 3 days before the tour date`
  - After a date is chosen: **the actual free cancellation deadline** `Free cancellation until Dec 4, 2026, 00:00`
- Group: title = option (`Option A · name`) · each row quantity type `× qty` · amount · × (sets that quantity type to 0)
- [Select options]: scrolls to the `Tour date & options` section
- [Book now]: if date, option or quantity is missing, scrolls to that section / if all chosen, sign-in check → tour details (Ch.5)

**Tablet·mobile (1023 and below) — bottom bar + sheet (U-07)**

| State | Left | Right |
|---|---|---|
| Quantity 0 | `MEMBER RATE` + `KRW 55,000 ~` | [Select options] |
| Quantity 1 or more | `N people` (private `N vehicles`) + total + purple `View ˅` | [Book now] |

- Tapping the left side slides up the sheet `Your tour` above the bar: `Date` · `Time` · group · green cancellation row
  - While open, `Hide ˄` · close: `Hide` · dim
- Same look as the ticket bottom bar (11.6). Only the text is `View` instead of `View cart`.

### 12.6 Itinerary & inclusions (U-08 · U-09)

**Section title:** `Itinerary & inclusions`

**Option selector** — only when there are 2 or more options

- A button per option inside a gray-background box: `Option A` on top · option name in small text below (`…` if long)
- Chosen option: white background · purple name
- At first, show the itinerary of the option chosen in ② (the first option if none). Choosing an option in ② also switches the itinerary to that option.

**Itinerary box (U-08 · behavior change)**

- Header: operating time `08:00–18:00` (bold) · text button on the right **`Expand`** / **`Collapse`**
  - **Do not put tour type text (`Join-in group` etc.) in the header.**
  - The button text is exactly `Expand` · `Collapse`.
  - If there is nothing to expand, hide the button.
- **Vertical timeline**: each row `time │ dot │ content`
  - Dots are joined by a vertical line. The last step (arrival) has a filled dot.
  - Mobile: the time moves above the content as small gray text (`dot │ time + content`).

| Step | Time | Title | Shown by default | Shown when expanded |
|---|---|---|---|---|
| Departure | First departure `08:00~` | `Departure` | `time name` per departure point · `You choose` mark if customer-chosen | Details text and photos per departure point · `Open map` link (except customer-chosen) · departure notes |
| Program | `09:30–11:00` | Program name | Stay time `1 hr 30 min stay` | Description · photo thumbnails (tap to view large) |
| Arrival | First arrival `18:00~` (empty if customer-chosen) | `Arrival` | Name per arrival point | Arrival point details · arrival notes |

- `Expand` opens **all steps at once.** `Collapse` closes them all.
  - Difference from the current dev environment: everything expands at once, not step by step.
- With no itinerary data: `No itinerary.`

**Included · not included box (U-09)**

- PC: 2 columns (`Included` │ `Not included`) · tablet·mobile: stacked
- `Included`: green check + item / `Not included`: red × + item (gray text)
- **Show all items** (no collapsing). If none, `-`

### 12.7 Story · Guide · Policy (U-10)

**Story**

- White box · photos make it long, so **collapse at 560 (mobile 420)**. Fade out the bottom.
- [Show more] / [Show less]
- If shorter than the collapse height, hide the button (re-checked after all photos load).

**Guide · Policy** — plain-text white boxes (inner padding 24 · 28 / mobile 20)

- **Put the green cancellation policy box first at the top of the Policy box**, with the product policy text below it.
  - `✓ Cancellation policy`
  - `Change of mind: full refund until 00:00, 3 days before the tour date. No refund after that.`
  - `Cancelled by us (operational reasons, weather, etc.): full refund regardless of timing.`
  - Difference from the current dev environment: the cancellation policy box is new.
- The old "collapse at 300px" is removed. Guide · Policy are shown in full.

**Plain text common**

- Lists in the text (`•` · `1.`) get **left padding 20**, so the bullet marks do not go outside the box.
  - 4 between list rows
  - Same for Story · Guide · Policy · departure point details text.
- Hide the empty lines of the live text (`<div><br></div>`) and set the space between paragraphs to 12.
- Photos in departure point details text are shown small (max width 320); tapping opens the photo viewer.

**How to see it in the prototype:** the day tour (`p/2`) and private tour (`p/3`) in the seed data copy the live product text, options and itinerary. In the tour search results, tap a sold-out option card and check that it goes to ②.

---

## 13. My bookings (list · detail)

**URL:** list `#/mypage` · detail `#/mypage/acc/{booking no.}` · `#/mypage/ticket/{order no.}` · `#/mypage/tour/{booking no.}` (sign-in required)
**Entry:** top navigation My page › `My bookings` · [View booking] on the booking/purchase done screens

**Features and policies are the same as the current dev environment.** Cancellation · ticket partial cancellation · barcodes · info editing · itinerary · D-day. Only the look and the items written below change.
Package bookings (`Package` mark on the list · package ticket box · package cancellation): Prototype only — not in this scope.

### 13.1 List — header · tabs · chips (B-01)

**Layout (top → bottom)**

1. Header: small gray uppercase `MY PAGE` · title `My bookings`
2. **Status tabs** (line below · chosen tab has a purple underline): `Upcoming N` · `Past N` · `Cancelled N`
   - Number = bookings in that tab (based on the chosen product chip)
3. **Product chips**: `All` · `Stays` · `Tickets` · `Tours` (choose one · `All` at first)
4. Card list

**Tab rules** (prototype basis · if the current dev environment rules differ, follow the development site rules)

| Product | Upcoming | Past | Cancelled |
|---|---|---|---|
| Stay | Check-out date ≥ today | Otherwise | Cancelled |
| Ticket | Has usable unused coupons | Otherwise | All coupons cancelled |
| Tour | Tour date ≥ today | Otherwise | Cancelled · transferred |

- Order: most recently booked first

**Empty state**

- Icon · `No upcoming bookings` / `No past bookings` / `No cancelled bookings` · `Try another tab or product filter.`
- Only the Upcoming tab has [Find stays] → home

### 13.2 List — cards (B-02 · B-03)

**Layout (B-02)**

- PC: **2 columns** (gap 24) · tablet·mobile: **1 column**
- **The whole card is a link.** Tapping it goes to that booking's detail.
- Cards have **no amount row and no [View details] button.**
- On PC hover, the card **lifts by 4 with a shadow.** The name turns purple.
- On mobile (767 and below), cards always have a **light shadow** (`0 2px 8px rgba(22,27,37,.08)`) to separate them. On tap, the card shrinks slightly to 0.98 (PO 12-03).

**Card layout**

| Area | Content |
|---|---|
| Header (left) | Product mark (icon + `Stay` / `Ticket` / `Tour`) · status badge |
| Header (right) | `Booking no. {number}` (tickets `Order no.`) · `Booked {date, time}` |
| Body top | Photo on the left (104 · mobile 80) + name group on the right |
| Body bottom | Info row — **full card width under the photo** (divider above) |

**Name group · info row (B-03)**

| Product | Small text | Name | Below | Info row |
|---|---|---|---|---|
| Stay | Property name | Room name | Product name | Calendar `check-in – check-out · N night(s)` · guests `2 adults · 1 child` |
| Ticket | Category | **First product name + ` +n more`** (when there are 2 or more products) | — | Ticket icon **`n products · n tickets`** (no valid period) |
| Tour | Category | Product name | Option letter + option name | Calendar `tour date · 08:00~` · pin departure point · guests `Adult 2 · Child 1` |

**Status badges**

| Product | Badges |
|---|---|
| Stay | `Confirmed` · `Pending` · `Cancelled` |
| Ticket | `Paid` · `Partly cancelled` · `Cancelled` |
| Tour | `Confirmed` · `Partly cancelled` · `Cancelled` · `Transferred` |

**Color rules (B-03)**

- **The Past tab uses the same colors as the Upcoming tab.**
- **Only the Cancelled tab is gray:** faded card · black-and-white photo · gray badge
- **Do not add** tour type badges (`Join-in` / `Private`).
- Do not add the package ticket usage status badge (packages are not in this scope).

**D-day badge:** `D-3` / `D-DAY` (purple) at the top left of the photo on stay and tour cards in the Upcoming tab

**Date notation:** My bookings list and detail use the design mockup format `Dec 7, 2026` · `Sat, Dec 12, 2026` (PO decision 12-03 · this is the only screen that differs from 1.5).

### 13.3 Detail — common frame (B-04 · new design)

**Layout**

- Top: purple link `‹ Back to My bookings` · title (stays·tours `Booking details` / tickets `Order details`)
- Body: boxes on the left │ on the right (width 362 · tablet 280 · sticks to the top on scroll) `Cancellation policy` box + `Payment` box

**Left box order**

| Stay | Ticket | Tour |
|---|---|---|
| Summary | Summary | Summary |
| Product | Order notice | Product |
| (Mobile) Cancellation policy | (Mobile) Cancellation policy | **Itinerary banner** |
| Stay details | Your tickets | (Mobile) Cancellation policy |
| Guest information | Buyer info | Booking info |
| Booking notice | Customer support | Travellers |
| Customer support | | Customer support |
| | | Change history (if any) |

**Mobile (767 and below)**

- Stack everything in one column.
- Move the `Cancellation policy` box **into the body.**
  - Stays: above `Stay details`
  - Tickets: above `Your tickets`
  - Tours: below the itinerary banner · above `Booking info`
- Put the `Payment` box at the very bottom.

**Common boxes**

- Summary: product mark + status badge · `Booking no.` (tickets `Order no.`) · `Booked on` · (if cancelled) `Cancelled on`
- `Cancellation policy`: each row is an icon + text
  - Free cancellation row currently in effect = green check · cancelled or past bookings = gray check · non-refundable = bold text · notes = gray ⓘ
- `Payment`: item rows → `Total` → (if refunded) `Refunded (full/partial)` −amount · `Net paid` → `Payment method · …`
  - `Credit card (mock)` on screen: Prototype only — do not build. Show the actual payment method.
- **Customer support box (B-11)** — contacts are the same as live.
  - Title `Customer support`
  - `Contact number` `+82 10 3279 1687` · small text below `WhatsApp` (opens WhatsApp in a new window)
  - `Email` `cs@high1global.com` (opens mail)
  - Notice `Contact support for payment confirmation, booking changes, or cancellation.`

**Cancellation row (all products)**

- While cancellation is possible, put a "notice text + cancel button" row at the bottom inside the product's box.
- The notice text is **green.**
  - Stays: free cancellation shows green `Free cancellation until Dec 4, 2026, 23:59 (KST)` · non-refundable shows gray `Non-refundable rate — no refund if you cancel.`
  - Tickets: green `Unused tickets can be cancelled by product and quantity.`
  - Tours: green `Free cancellation by quantity until Dec 4, 2026, 00:00 (KST)`

### 13.4 Detail — boxes per product (B-05 · B-06 · B-08)

**Stay (B-05)**

| Box | Content |
|---|---|
| Product | Photo (+ D-day) · property name · room name · product name · guests · `N night(s)` |
| `Stay details` | `Check-in` · `Check-out` (with weekday) · cancellation row [Cancel booking] |
| `Guest information` | [Edit] (until the day before check-in) · `Name` · `Email` · `Phone` · `Nationality` · edit deadline notice |
| `Booking notice` | One line per status + description (confirmed `Your stay is confirmed` · pending `Your booking is pending` · past `Thank you for staying with us` · cancelled `This booking was cancelled`) |
| Cancellation policy | Free cancellation: `Free cancellation until …, 23:59 (KST)` + `After that: non-refundable` / non-refundable: `Non-refundable` + `No refund if you cancel this booking.` |
| Payment | `1 room × N night(s)` amount · `VAT` `Included` · `Total` |

- Cancellable: not cancelled + before the check-in day (same as the current dev environment)
- Package rows · `Your tickets` box: Prototype only — not in this scope

**Ticket (B-06)**

- **There is no "Products in this order" box.**
- `Order notice`: one line per status (`Your tickets are ready` · `Some tickets were cancelled` · `This order was cancelled` · `This order has been completed`)
- `Your tickets`
  - Status chips: `Unused N` · `Used N` · `Cancelled N`
  - Per-product groups: header = product name + `N tickets`
  - **Coupon row** (left)
    1. Level · coupon name (bold)
    2. Coupon number
    3. `Valid : Dec 1, 2026 – Mar 31, 2027` (if used, followed by ` · Used {date, time}`)
  - Right: unused = [Show barcode] / otherwise = status (`Used` · `Cancelled`)
  - Notice under the unused list `Tap Show barcode and scan it at the on-site POS or kiosk. One ticket = one person, one venue.`
  - Cancellation row [Cancel tickets]
- `Buyer info`: [Edit] · `Name` · `Email` · `Phone` · `Nationality`
  - **[Edit] is shown only when all coupons are unused and within the valid period.** If even 1 is used or cancelled, hide it and show `Buyer info can't be changed once a ticket has been used or cancelled. Please contact customer support.` (PO decision 10-23)
  - If all valid periods have ended: `The edit period has ended. Please contact customer support.`
- Cancellation policy: `Unused tickets can be cancelled by product and quantity before the valid period ends (full refund).` · `Used or expired tickets are non-refundable.`
- Payment: subheading per product + `level · coupon × N` amount (cancelled rows show `(n cancelled)`)

**Tour (B-08)**

| Box | Content |
|---|---|
| Product | Photo · category · product name · option letter + name · quantity (vehicle icon for private) |
| **Itinerary banner** | See below · **above `Booking info` on both PC and mobile** |
| `Booking info` | [Edit] · `Tour date` (weekday · operating time) · `Pickup` · (customer-chosen drop-off) `Drop-off` + `Your chosen location` · `Participants` `3 (Adult 2 · Child 1)` · `Language` · `Request` · cancellation row [Cancel booking] |
| `Travellers N` | [Edit] · one card per person: name · `Main contact` / `Traveller n` · `Nationality` · `Phone` · `Email` · `Messenger` · edit deadline notice |
| `Change history` | Only if any · newest first · `date, time · You / High1 CS` + content |
| Cancellation policy | `Free cancellation until …, 00:00 (KST)` (green) · `After that: non-refundable` · `Cancelled by us (operational reasons, weather, etc.): full refund regardless of timing.` |
| Payment | `quantity type × N` amount per quantity type (cancelled part `(n cancelled)`) · Total · refund |

- Editable·cancellable: confirmed or partly cancelled status + before the free cancellation deadline (same as the current dev environment)

**Itinerary banner**

- One row with light purple background · purple border: calendar icon · bold purple `View itinerary` · below `Check departure times, pickup points, schedule and inclusions` · `›` on the right
- Tapping it opens the itinerary popup (13.6)

### 13.5 Barcode popup (B-07)

**Opened from:** [Show barcode] in `Your tickets`

**Position:** PC = center of the screen (width 480) / tablet·mobile = bottom sheet (handle)

**Layout (top → bottom)**

| # | Element | Content |
|---|---|---|
| 1 | Header | `Ticket barcode` + × |
| 2 | Product · coupon · period | Small product name · bold `level · coupon name` · `Valid : Dec 1, 2026 – Mar 31, 2027` (centered) |
| 3 | Barcode card | Barcode in a white box (CODE128 · height 96) + coupon number below |
| 4 | Tip | Gray box `Show this barcode at the ticket counter, POS or kiosk. One ticket = one person, one venue. Turn up your screen brightness if it does not scan.` |
| 5 | Pager | Only with 2 or more coupons `‹  n / N  ›` (the arrow at the first/last end is gray) |
| 6 | Small link | `Mark as used on-site (prototype only)` — **Prototype only — do not build** |

- Paged items: **only unused coupons of the same product as the tapped coupon** (same as the current dev environment · prevents misuse at another venue)
- Can be swiped left/right with a finger or mouse. Keyboard ← → works the same.
- Close: × · dim click · Esc

### 13.6 Itinerary popup (B-08)

**Position:** PC = center of the screen (width `min(1040, screen − 64)`) / tablet·mobile = bottom sheet (height screen − 24)

**Header:** `Itinerary & Inclusions` + ×

**Body:** PC itinerary on the left │ inclusions on the right (width 360) · tablet·mobile stacked

**Left — itinerary**

- Header: calendar icon + `Mon, Dec 7, 2026 · 08:00–18:00` · on the right `Expand` / `Collapse`
- Each step row: dot · time · title · (if it has content) ˅
  - **Tapping a step row expands/collapses only that step.**
  - `Expand` = expand all · `Collapse` = collapse all
- Expanded content
  - Departure: `time name` per departure point · `Your pickup` mark on the booked departure point · `Map ↗` link (except customer-chosen) · customer-chosen departure info · departure point details · departure notes
  - Program: stay time · description · photo thumbnails (tap to view large)
  - Arrival: arrival point · `Your drop-off` mark for customer-chosen drop-off · arrival notes

**Right — inclusions**

- `Included`: green check + item · **all shown**
- `Not included`: red × + item · **first 3 only** · if more, `Show all (N)` → when expanded, `Show less`

**Close:** × · dim click · Esc (if the photo viewer is open, Esc closes only that viewer)

### 13.7 Info edit popups (B-09)

**4 types**

| Popup | Opened from | Title | Notice (under the title) |
|---|---|---|---|
| Stay guest | `Guest information` [Edit] | `Edit guest info` | `Editable until the day before check-in. Use English as on your passport.` |
| Ticket buyer | `Buyer info` [Edit] | `Edit buyer info` | `You can edit this only while all tickets are unused and valid. Changing the email resends your tickets to the new address.` |
| Tour booking info | `Booking info` [Edit] | `Edit booking info` | `Tour, option, date and quantity cannot be changed.` |
| Tour travellers | `Travellers` [Edit] | `Edit travellers` | `Up to 5 travellers. The main contact cannot be removed.` |

**Frame**

- PC: center of the screen · width `min(640, screen − 64)` · max height 840
- Tablet·mobile: bottom sheet (height screen − 24)
- Header: title (22 · mobile 18) + notice · × on the right
- Bottom row: [Close] (white) · [Save] (**black** · purple on PC hover) — right-aligned on PC · on mobile the two buttons take half the width each
- On open: tablet·mobile slide up from the bottom (same as other sheets); PC rises slightly.
- Close: × · [Close] · dim click

**Field layout — one field per row (same as live)**

- Place every field on its own row, vertically.
- Exceptions — only two pairs sit **side by side.**
  - Phone number: country code select (136 · mobile 112) + number (all four popups)
  - Messenger: messenger app + messenger ID (tour travellers)
- The fields in the stay guest and ticket buyer popups are **the same fields, same order and same validation as the stay guest info (3.3) and ticket buyer info (4.2) screens** (PO 12-03).

**Field list**

| Popup | Fields |
|---|---|
| Stay guest · ticket buyer | Nationality * (select) · First name * · Middle name · Last name * · Email * (below `Booking confirmation will be sent to this email.`) · Phone number * (country code select + number) |
| Tour booking info | Pickup / meeting point * · (customer-chosen departure) departure time·place · (customer-chosen drop-off) Drop-off · Preferred language * · Special requests (200 characters · character count shown) |
| Tour travellers | Per traveller card: First name * · Last name * · Nationality * · Email * · Phone * (country code + number) · Messenger app + ID · [+ Add traveller (n/5)] |

- Tour booking info: the customer-chosen departure time and place are also one per row. Changing the pickup point shows `Changing the pickup point changes the departure time to {time}.`
- Tour travellers: card 1 = `Main contact · from your account` (cannot be removed) · [Remove] from card 2 on

**Save (same as the current dev environment)**

- If any field is invalid, an error message below the body (stays·tickets `Enter your first name.` · `Enter your last name.` · `Enter a valid email.` · `Enter your phone number.` / tours `Please check the highlighted fields.`)
- If nothing changed, alert `Nothing changed.`
- On save, the popup closes and a short toast is shown (e.g. `Saved. A confirmation email was sent.`)
  - `(mock)` at the end of the on-screen toast: Prototype only — do not build

### 13.8 Cancel popups (B-10)

**Frame:** same as the barcode popup (13.5) — PC center of the screen (stays 480 · ticket/tour quantity selection 560) / tablet·mobile bottom sheet · header title + ×

**Stay (room only)**

| # | Element | Content |
|---|---|---|
| 1 | Header | `Cancel this reservation?` |
| 2 | Product row | Photo (72) · property name · room name · `check-in – check-out` |
| 3 | Amount box (gray) | `Amount paid` · `Cancellation fee` · divider · `Refund` (bold) |
| 4 | Notice | With a refund, green `Within the free-cancellation period — full refund to your original payment method.` / without, gray `Non-refundable — no refund.` |
| 5 | Small text | `Once cancelled, this can't be restored.` |
| 6 | Buttons | [Keep booking] (white) · [Cancel booking] (black · purple on PC hover) |

- Package cancellation (`Cancel this package?`): Prototype only — not in this scope.

**Ticket — 2 steps**

1. **Choose quantity** `Cancel tickets`
   - Notice `Choose how many unused tickets to cancel. Used or expired tickets can't be cancelled.`
   - Per-product groups → each row: `level · coupon name` · below `KRW 6,100 · unused N` · on the right [−] number [+] (0 ~ unused count)
   - Amount box: `Tickets to cancel` · `Cancellation fee` `KRW 0` · `Refund`
   - Green notice `Unused tickets get a full refund to your original payment method.`
   - Buttons: [Keep tickets] · the right button is `Select tickets` (cannot be pressed) at 0 / `Cancel N ticket(s)` once chosen
2. **Confirm** — same confirm popup as stays
   - Title `Cancel N ticket(s)?` · `Tickets to cancel` · `Cancellation fee` · `Refund` · notice `Only unused coupons are cancelled. This cannot be undone.`
   - [Keep tickets] · [Cancel N ticket(s)]
   - On confirm, toast `Cancelled. Refund KRW 12,200`

**Tour — 2 steps**

1. **Choose quantity** `Cancel booking`
   - Product row: photo · product name · `option name · tour date`
   - Notice `Choose the quantity to cancel. Cancelling all cancels the whole booking.`
   - Per quantity type: name · below `KRW 55,000 · booked N` · [−] number [+]
   - Amount box: `Quantity to cancel` · `Cancellation fee` `KRW 0` · `Refund`
   - Green notice `Within the free-cancellation period — full refund to your original payment method.`
   - Buttons: [Keep booking] · `Select quantity` (cannot be pressed at 0) / `Cancel N`
2. **Confirm** — title `Cancel the whole booking?` if all are chosen / `Cancel N item(s)?` if some · [Keep booking] · [Cancel booking]

- Keep the two-step confirmation, same as the current dev environment.
- Refund calculation and status changes (partial cancellation · full cancellation) are the same as the current dev environment.

### 13.9 Tour English wording "Travellers" (B-12)

- Change **every English word for tour bookers to `Travellers`** (previously `Booker` / `Bookers`).
- Korean `예약자` and Chinese `预订人` stay as they are.

| Screen | Changed English |
|---|---|
| Tour details (③ 5.3) | Notice `Travellers are contact persons (up to 5). … Notices are emailed to all travellers.` · section title `Traveller information` · card `Traveller 1` · button `+ Add traveller` · `Up to 5 travellers.` · edit notice `You can edit travellers, pickup point, …` |
| Tour booking done (③ 5.5) | `A confirmation email was sent to N traveller(s).` · info list label `Travellers` |
| My bookings detail | Box title `Travellers` · card `Traveller n` |
| Edit popup | `Edit travellers` · `+ Add traveller` · notice `Up to 5 travellers. …` · save toast `… emailed to all travellers.` |

- `Booker information` · `[+ Add booker]` · `Bookers` written in ③ 5.3 · 5.5 are also changed per this table.

**How to see it in the prototype:** sign in with the demo account (`demo@high1.com` / `demo`) → My page › My bookings. Demo stay, ticket and tour bookings are included. On the ticket detail, press [Show barcode] → [Cancel tickets]; on the tour detail, press `View itinerary` → [Edit] → [Cancel booking] in turn.

---

## Change history

| Version | Date | Changes |
|---|---|---|
| v1.1 | 2026-12-03 | Based on Front v0.8.159. New Ch.9–13 (search results · stay detail · ticket detail · tour detail · my bookings). 1.5 price notation (`KRW` first) · 4.1 ticket login = same as live · 5.4 tour payment authorization = same as live · 6.5 name validation = dev environment rules · 8.2 FAQ header small text removed · 8.3 notice header and white box corrected · Ch.0 basis sentence added |
| v1.0 | 2026-11-30 | First version (based on Front v0.8.130) |
