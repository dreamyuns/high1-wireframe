# High1 OTA — Front Design Renewal ③ Screen Spec v1.0

- Document version: v1.0 (2026-11-30)
- Prototype baseline: Front **v0.8.130** · Resort Map v1.1 · Shuttle Bus v7
- Prototype URL: https://high1-prototype.netlify.app/front/
- Related documents
  - ① Change Summary — `High1-OTA-Front-Renewal-1-Change-Summary-v1.0-en.md` (item numbers such as C-01)
  - ② Design Guide — `High1-OTA-Front-Renewal-2-Design-Guide-v1.0-en.md` (colors · sizes · components)

---

## 0. How to read this document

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
| Price | number + one space + `KRW` (C-08) | `140,800 KRW` | Whole site |
| Short date | `MM.DD(weekday)` (C-09) | `12.07(Mon)` | Search fields · calendar summary · cards |
| Long date | `YYYY.MM.DD(weekday)` (C-09) | `2026.12.07(Mon)` | Booking · purchase · payment · done screens · cancellation text · valid periods |
| Period | `start – end · N night(s)` | `12.07(Mon) – 12.08(Tue) · 1 night` | Stay search field · calendar summary |
| Notice date | `YYYY.MM.DD` | `2026.10.26` | Notice list · detail · popup |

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
**Entry:** add quantities on the ticket list and press the purchase button

### 4.1 Login required · step indicator (T-01 · T-02)

**Login required to purchase (T-01 · policy change)**

- Users **must sign in** to buy tickets.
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

**Layout (top → bottom):** title `Booking details` · note · `Booker information` (booker cards · [+ Add booker]) · `Departure` · (customer-chosen drop-off only) `Drop-off` · `Other information` (preferred language · special requests) · `Terms` · edit notice · error message · [Continue to payment] · `‹ Back to tour`

**Input display (R-04)**

- Red `*` after required labels (booker first/last name · nationality · email · phone · messenger info when a messenger is chosen · pickup point · preferred language)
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
| Cardholder name * (pre-filled with the main booker's name in uppercase) | `Enter the cardholder name in English.` |

**Tour payment authorization consent (R-06 · new development)**

- **Add** the same checkbox as stays/tickets to the payment screen. Required.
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
- Message: `A confirmation email was sent to N booker(s).`
- Info list

| Label | Content |
|---|---|
| Tour | Product name · option name below |
| Date | Long date · operating time below |
| Pickup | Pickup point (same display as the current dev environment) |
| Drop-off | Only for customer-chosen drop-off · `Your chosen location` below |
| Guests | `name × count` per quantity type |
| Language | Preferred language |
| Bookers | One booker name per line |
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

- Small `FAQ` · title `How can we help you?`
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
| Title | `Notices` |
| Subtitle | `Check current HIGH1 announcements and service updates.` |
| Row | One row per notice · title (bold) · date `YYYY.MM.DD` below · `›` on the right |
| Show more | First 10 · if more remain, [Show more (10/N)] → 10 more each time |
| Empty | `No notices yet.` |

- Order: newest publish start date first (same as the current dev environment)
- **No pinned marks and no N (new) badge.**
- Shown: notices that are published and within their publish period

**Detail** — URL `#/info/notices/{id}`

- Small `Notice` · title · date · divider · body (as entered in admin) · [Back to list]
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

## Change history

| Version | Date | Changes |
|---|---|---|
| v1.0 | 2026-11-30 | First version (based on Front v0.8.130) |
