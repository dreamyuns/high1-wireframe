# High1 OTA — Front Design Renewal: Change Log

This file lists only the changes to the front design renewal.
Newest changes are at the top.

- Prototype: https://high1-prototype.netlify.app/front/
- Source code: `prototypes/front-prototype/` · `resort-map/` · `shuttle-prototype/` in this repository
- Documents: ① Change Summary · ② Design Guide · ③ Screen Spec in this folder
- To see exactly which lines changed, open the matching commit in the repository history.

**Rule:** if the prototype and the documents differ, follow the prototype. The documents are updated in the next version.

---

## 2026-12-03 — Prototype v0.8.159

Tour detail and My bookings (list and detail) now follow the 3rd design guide. With this, all screens of the renewal are done.
Features and policies are unchanged unless listed below.

**Tour detail**

- Overview: three facts (Languages · Tour type · Meeting) + green conditions line, then the `Description` box (3 lines + Show more).
- `Tour date & options` in three steps:
  - ① Date: calendar with 2 months on PC and tablet, 1 month on mobile. Bookable days have a purple dot, sold-out days a grey dot. Booking closes the day before the tour.
  - ② Option: one row per option (letter circle + option name on one line, no price — same as live). Options stay disabled until a date is chosen. The selected option has a 2 px purple border.
  - ③ Quantity: the header shows `date · option` on a light purple background; rows per quantity type with − / +. Remaining seats and the 20 limit work as before.
- Automatic scroll to the next step, only the first time for each step on a page visit: choosing a date the first time scrolls to ② (or ③ if the option is still valid); choosing an option the first time scrolls to ③. After [Reset] it works once again. Returning to the same tour does not scroll.
- Coming from a search result card: date and option available → opens at ③; option sold out → ②; all options sold out → ①. The sold-out / reset notice is shown right above the step the page moves to.
- PC right box `Your tour`: empty = MEMBER RATE lowest price + free-cancellation line + [Select options]; filled = date · time · option, quantity lines, total, [Book now], free-cancellation deadline. Tablet · mobile: bottom bar + sheet (same as tickets).
- Itinerary: option tabs (grey bar) → vertical timeline (time | dot | content) with [Expand] / [Collapse]. No tour-type text in the itinerary header. Included / Not included in two columns.
- Story is folded (Show more). Guide and Policy are text boxes; Policy starts with the green cancellation box. Bullet lists inside these boxes have a 20 px left padding.
- Seed data (prototype only): the two tours now use the live products, options, quantity types, prices, texts and photos. Day tour option D no longer exists.

**My bookings — list**

- Head `MY PAGE` · `My bookings` → status tabs with counts (Upcoming · Past · Cancelled) → product chips (All · Stays · Tickets · Tours) → cards (2 columns on PC, 1 column on tablet and mobile).
- The whole card is a link to the detail. There is no price row and no [View details] button. On PC the card lifts 4 px with a shadow on hover.
- Card: type icon + status badge, booking/order number and booking date, photo (D-day badge on upcoming), name and option, then the information lines across the full card width under the photo.
- Ticket card: name = first product + ` +2 more`; information = `3 products · 6 tickets` (no validity period).
- Past cards keep the same colours as Upcoming. Only Cancelled cards are grey.
- No Join / Private tag and no package ticket-usage tag on the cards.

**My bookings — detail (stay · ticket · tour)**

- Common frame: [‹ Back to My bookings] → title → left boxes (summary · product · usage information · guest/buyer/travellers · notice · customer support · change history) + right boxes (Cancellation policy · Payment).
- Mobile: the Cancellation policy box moves into the body — stays: above Stay details; tickets: above Your tickets; tours: below the itinerary banner and above Booking info. Payment stays at the bottom.
- The free-cancellation line in the cancel row is green for stays, tickets and tours. The first line of the tour cancellation policy is always green.
- Ticket: the "Products in this order" box is removed. Each ticket row has two lines: number, then `Valid : start – end`. [Show barcode] opens the new barcode popup (product · ticket · Valid → barcode card with number → tip → ‹ n / N ›, swipe supported).
- Tour: an itinerary banner `View itinerary` sits below the product box and above Booking info (PC and mobile). The itinerary popup: PC centered (1040 px), tablet / mobile bottom sheet; timeline on the left with per-step fold and [Expand] / [Collapse]; Included / Not included on the right (3 items + Show all).
- Edit popups (guest info · buyer info · tour booking info · travellers): one field per row (same as live); only phone code + number and messenger app + ID stay side by side. PC centered 640 px, tablet / mobile bottom sheet. [Close] / [Save].
- Cancel popups: stay / package = product row, amount paid · cancellation fee · refund, green note, [Keep booking] / [Cancel booking]. Ticket and tour = quantity rows with − / + and the same totals, then the confirmation popup in the same design.
- Customer support box: WhatsApp `+82 10 3279 1687` · `cs@high1global.com` (same as live).
- Ticket detail breadcrumb: the first item `Tickets` is plain text and cannot be clicked.

**Wording**

- Tour "Bookers" is renamed **"Travellers"** in all English texts (tour booking page, booking confirmation, My bookings detail, edit popup, notices). Korean and Chinese texts are unchanged.

**Other**

- Ticket cart (PC, empty state): the two benefit lines are removed.

**Prototype only — do not build**

- `Mark as used on-site (prototype only)` link in the barcode popup.

**Differences from live (please apply)**

- Tour detail: three-step date → option → quantity layout with the automatic scroll rules above; itinerary timeline; Your tour box / bottom bar.
- My bookings list: status tabs + product chips, card layout, whole card clickable, no price row.
- My bookings detail: two-column frame with the right policy / payment boxes; mobile policy position; barcode, itinerary, edit and cancel popups in the new design; itinerary banner.
- English wording `Travellers` instead of `Bookers`.

**Documents:** ① ② ③ v1.1 (2026-12-03) are now in this folder and cover all changes up to v0.8.162:

- `High1-OTA-Front-Renewal-1-Change-Summary-v1.1-en.md`
- `High1-OTA-Front-Renewal-2-Design-Guide-v1.1-en.md`
- `High1-OTA-Front-Renewal-3-Screen-Spec-v1.1-en.md`

---

## 2026-12-02 — Prototype v0.8.151 (Admin v0.7.85)

Search results, stay detail, room information popup and ticket detail now follow the 3rd design guide.
Features and policies are unchanged unless listed below.

**Prices (all screens)**

- All prices are shown as `KRW 250,000` (currency first). The lowest price is shown as `KRW 250,000 ~`.
- Price label on every card is `MEMBER RATE` (stays, packages, tickets, tours). Only signed-in members can book.
- Stay cards: `KRW 250,000 / 1 night` (total for the selected nights). Ticket cards: `/ ticket`. Tour cards: `/ person`.

**Search results (stays · tickets · tours)**

- Search bar and filters stay at the top while scrolling (PC). On mobile, the search summary bar and the filter row stay at the top.
- Filter row (tablet · mobile): [Filters] button (fixed) + category chips that scroll sideways (stays = property name, tickets / tours = category). Sort is inside the Filters sheet.
- [Resort map] link is on the right of the result count. It opens the resort map popup. PC shows a map card above the filters.
- Room cards: the [Detail] button is removed. Tapping the card information area or the title opens the room information popup. Only [Booking] remains.
- Sold-out rooms are listed with `Sold out` and a [Change dates] button that opens the date picker.
- Non-refundable products show a red band.
- The big page title is removed. The member band (`Signed-in members get member-only rates. Sign in`) shows only when signed out.

**Stay detail**

- Property segment → kicker + property name + address with a [Resort map] link → photo mosaic (layout by number of photos; 2 photos = 50:50) → sticky section tabs (Overview · Rooms │ Guide › · Policy › · Location ›).
- Clicking a photo opens the photo viewer (full screen width on mobile).
- Overview: check-in / check-out box, main facilities (category icon; all categories use a check icon for now), Description box (title `Description`, 3 lines + Show more).
- Right booking box (PC): MEMBER RATE lowest price, free cancellation line, [Select room]. Mobile: bottom booking bar, hidden while the Rooms section is on screen.
- Rooms section: the same cards and filters as the search results. The count text is `n Lists`.
- Guide · Policy · Location open a side panel from the right (720 px, full screen on mobile). Location: address card with [Open in Google Maps] (dark, top) and [Copy address] (white, bottom), then the resort map (opens the map popup).

**Room information popup (room-only products)**

- Desktop: centered popup (photos on the left, information on the right). Tablet / mobile: bottom sheet.
- Description · Information table · Policy / Guide / Facilities chips. Free cancellation is shown in a green box; facilities are shown as tags.
- Bottom bar: MEMBER RATE + price + [Booking →]. Sold out: the button shows `Sold out` and cannot be pressed.
- Package products keep the previous popup (ticket selection).

**Ticket detail**

- 2nd-level tabs (e.g. Lift & Gondola Pass / Equipment Rental) remain as a segment. Breadcrumb + title + banner + sticky section tabs.
- Product cards: product name on top (light background) → photo | options. Options show the validity period on each row. Quantity ≥ 1 is shown in purple. The product [Detail] button and product detail popup are removed.
- Products are sorted by validity start date.
- Cart (PC, right): empty = MEMBER RATE lowest price + two benefit lines + [Select tickets]; filled = items grouped by product (one line each, long names end with …), [Clear all], total, [Book now].
- Cart (tablet · mobile): bottom bar (ticket count · total · `View cart` toggle · [Book now]) with a cart sheet.
- Detail · Guide · Policy are plain text (line breaks kept) in white boxes. Policy starts with the cancellation policy box.
- Location: same as the stay Location panel.

**Tour detail (first step only)**

- Breadcrumb + title + photo mosaic + sticky section tabs. Inner sections (date · options · itinerary) are unchanged for now.

**Other**

- Guide floating button: `i` icon (dark). PC shows `i Guide`.
- Mobile menu button: filled design icon.
- Admin v0.7.85: images whose path starts with `assets/` are loaded from the front folder (`../front/`) when not found.
- Seed data (prototype only): property names, descriptions, guide, policy, facilities (30, same as the live admin) and room descriptions follow the live site texts. Photos are design-guide images.

**Differences from live (please apply)**

- Price format `KRW NN` / `KRW NN ~` (live: `NN KRW`, `KRW NN / night`).
- Additional-charge note on stay cards only when guests exceed base occupancy (live: always shown).
- Stay card price is the total for the selected nights `/ N nights` (live: `/ night`).
- Room cards have no [Detail] button; the card information area opens the room popup (live: card body does nothing).
- Ticket product [Detail] button / popup removed (live: present). Ticket options show validity per row; products sorted by start date.
- Ticket cart: empty state with lowest price and benefit lines; mobile bottom bar + sheet (live: plain cart).
- Ticket Detail · Guide · Policy in boxes; cancellation policy box added.
- Room information popup layout (live: different layout).
- Stay detail: Guide · Policy · Location side panel layout; [Resort map] link opens the resort map popup.
- Mobile: no back row at the top of search results and detail pages.
- Facility category icons: one icon per category (set in the back end, not in the admin). For now all categories use the same check icon.
- Packages exist in the prototype only — not part of this delivery.

**Documents:** ① ② ③ v1.0 do not include these changes yet. They will be updated in v1.1.

---

## 2026-12-01 — Prototype v0.8.133

**Notices (③ 8.3 · 8.4)**

- The top of the notice list and detail pages is now the same dark purple banner as the FAQ page.
  - Centered title `Notices` + subtitle `Check current HIGH1 announcements and service updates.`
  - No search box.
- Notice list: rows are inside one rounded white box (same as the FAQ question list).
  - Each row: title · date below (`YYYY.MM.DD`) · `›`
  - A divider is shown only between rows.
  - Clicking a row opens the notice detail page (no change in behavior).
- Notice detail: title · date · divider · body are inside one rounded white box, with [Back to list] below.
  - Images in the body are scaled to the box width.
- The "View more ›" link in the notice popup still opens the notice detail page.

**FAQ (② 3.14 · ③ 8.2)**

- Removed the small label `FAQ` above the title in the FAQ banner.
- The notice banner has no small label either.

**Documents:** ② 3.14 and ③ 8.2 · 8.3 still describe the previous version. They will be updated in v1.1.

---

## 2026-12-01 — Prototype v0.8.130 · Documents v1.0 (first delivery)

- Delivered ① Change Summary · ② Design Guide · ③ Screen Spec (v1.0, English and Korean) with the prototype source code.
- Scope: common frame · Home · stay / ticket / tour booking and payment · sign-in and registration · My Profile · Travel info.
