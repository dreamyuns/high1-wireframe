# High1 OTA — Front Design Renewal: Change Log

This file lists only the changes to the front design renewal.
Newest changes are at the top.

- Prototype: https://high1-prototype.netlify.app/front/
- Source code: `prototypes/front-prototype/` · `resort-map/` · `shuttle-prototype/` in this repository
- Documents: ① Change Summary · ② Design Guide · ③ Screen Spec in this folder
- To see exactly which lines changed, open the matching commit in the repository history.

**Rule:** if the prototype and the documents differ, follow the prototype. The documents are updated in the next version.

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
