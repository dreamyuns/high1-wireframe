# High1 OTA — Front Design Renewal ② Design Guide v1.1

- Document version: v1.1 (2026-12-03)
- Prototype baseline: Front **v0.8.162** · Resort Map v1.1 · Shuttle Bus v7
- Prototype URL: https://high1-prototype.netlify.app/front/
- Source of values: prototype stylesheet `front/design-d.css` (design variables taken from the designer's home draft)
- Related documents
  - ① Change Summary — `High1-OTA-Front-Renewal-1-Change-Summary-v1.1-en.md`
  - ③ Screen Spec — `High1-OTA-Front-Renewal-3-Screen-Spec-v1.1-en.md`

---

## 0. How to read this document

This document lists the **design rules and components** shared by all renewed screens.

- Ch.1 Foundations: color · type · radius · shadow · breakpoints
- Ch.2 Layout: top navigation · content width · footer
- Ch.3 Components: buttons · inputs · checkboxes · step indicator · summary box · badges · chips · cards · popups · mobile bottom bar, etc.
  - 3.16–3.32 (added in v1.1): components used in Search results · Stay detail · Ticket detail · Tour detail · My bookings
- Ch.4 Icons · images
- Ch.5 Notation rules (price · date · required mark)
- Ch.6 Motion · stacking order

All values are **the same as the prototype**. Sizes are in px.
Which component is used where on each screen is described in ③ Screen Spec.

---

## 1. Foundations

### 1.1 Color

**Brand · text · background**

| Name | Value | Used for |
|---|---|---|
| purple-700 (brand) | `#743ba3` | Primary buttons · selected state · links · emphasis text |
| purple-800 | `#5e2f85` | Primary button hover · notice text |
| purple-600 (focus) | `#8b4bc1` | Input focus border · open menu chevron |
| purple-200 | `#e7d6fa` | Calendar in-range day hover |
| purple-100 | `#f3ebfc` | Package badge background · completed step circle · calendar range background |
| purple-50 | `#f9f6fd` | Light purple notice box (max 6 nights · payment time left) |
| purple-light | `#d8b4fe` | Level-1 category text on dark photos/headers |
| text-primary | `#161b25` | Body · titles |
| text-secondary | `#5e636f` | Descriptions |
| text-tertiary | `#7b808b` | Secondary text · labels · inactive icons |
| bg-default | `#ffffff` | Default background |
| bg-subtle | `#f8f9fb` | Footer background · list hover |
| bg-muted | `#f1f2f6` | Chip/small badge background · default step circle |
| bg-inverse | `#161b25` | Selected section chip · dark button |
| border-default | `#e3e6ec` | Card/box borders · dividers |
| border-strong | `#d1d4dc` | Input borders · white button borders |

**Status colors**

| Name | Value | Used for |
|---|---|---|
| Required mark · invalid border | `#e5484d` | `*` after labels · 2px border on invalid inputs · invalid consent rows |
| Error message | `#c0392b` | Error text under inputs / above buttons |
| Gray (required not complete) button | `#c9ccd3` | Primary button background before all required fields are filled |
| Free cancellation box | bg `#ecfdf5` · text `#047857` | Summary box free cancellation notice |
| Non-refundable box · band | bg `#fef2f2` · text `#b91c1c` · band top line `#fbd5d5` | Summary box non-refundable notice · mobile bottom band |
| Success notice | bg `#ecfdf3` · text `#067647` | Password reset complete notice |
| Pending badge | bg `#fff7ed` · text `#c2410c` | Booking pending badge |
| Sold out | `#7b808b` | Sold-out badge · sold-out card button |

**Dark header · dim**

| Name | Value | Used for |
|---|---|---|
| Dark purple header | `linear-gradient(160deg, #0f0f14 0%, #241433 45%, #5e2f85 100%)` | FAQ · Customer Service card header · Resort Map · Shuttle Bus header |
| Popup dim | `rgba(10,12,20,.55)` | Terms / notice / dialog popups · bottom sheets · behind payment processing |
| Date / guest dim | `rgba(22,27,37,.45)` | Behind date/guest pickers on mobile and tablet |
| Popup outer box | `#f2f2f4` | Gray outer box of terms popup and notice popup |

### 1.2 Typography

- Font: **Noto Sans** (Google Fonts, weights 400 · 500 · 600 · 700 · 800)
- Fallback: `"Noto Sans", "Noto Sans KR", system-ui, -apple-system, "Segoe UI", sans-serif`
- Resort Map · Shuttle Bus use the same family: `'Noto Sans','Noto Sans KR','Noto Sans SC','Noto Sans TC',sans-serif`

**Type sizes (size / line height / weight)**

| Usage | PC | Tablet (768–1023) | Mobile (≤767) |
|---|---|---|---|
| Hero title | 36 / 44 / 600 · tracking -0.02em | 28 / 36 | 24 / 32 |
| Hero subtitle | 16 / 26 | 16 / 26 | 14 / 22 |
| Home section title | 32 / 40 / 700 · tracking -0.04em | 26 / 34 | 22 / 30 |
| Home section subtitle | 16 / 26 | 16 / 26 | 14 / 22 |
| Dark header title (FAQ) | 32 / 40 / 800 | 32 / 40 | 24 / 32 |
| Page title (login card) | 24 / 32 / 700 | 24 / 32 | 22 / 30 |
| Page title (profile) | 28 / 36 / 700 | 28 / 36 | 24 / 32 |
| Booking screen title | 22 / 30 / 700 · tracking -0.02em | 22 / 30 | 20 / 28 |
| Done screen title | 24 / 32 / 700 | 24 / 32 | 24 / 32 |
| Card product name | 18 / 26 / 600 · max 2 lines | 18 / 26 | 16 / 24 |
| Large tile product name | 22 / 30 / 600 (single tile 28 / 36) | 22 / 30 | 18 / 26 |
| Body | 15–16 / 24–26 / 400 | same | 14–15 / 22–24 |
| Input text | 15 / 400 | 15 | 15 |
| Input label | 13 / 20 / 600 | same | same |
| Helper text (under input) | 12 / 18 / 400 · text-tertiary | same | same |
| Error message | 13 / 500 · `#c0392b` | same | same |
| Level-1 category (overline) | 12 / 16 / 600 · uppercase · tracking 0.08em | same | same |
| Card price number | 22 / 30 / 600 + "KRW" 13 / 600 | same | same |
| Large tile price number | 28 / 36 / 600 + "KRW ~" 14 | same | 22 / 30 |
| Summary box total | 22 / 30 / 700 | same | same |

### 1.3 Radius

| Value | Used for |
|---|---|
| 4 | Small badges (Room only · Package · badges on photos) · stay info chips |
| 8 | Small buttons (height 40) · small mobile buttons · top nav row hover |
| 10–12 | Large buttons (height 48) · inputs · vertical cards · date cells · notice boxes |
| 16 | Summary box · content box · popups · large tiles · hero · search card |
| 20 | Top corners of mobile bottom sheets (date · guests · language) |
| 999 | Chips · round buttons · step circles |

### 1.4 Shadow

| Name | Value | Used for |
|---|---|---|
| shadow-sm | `0 2px 8px rgba(22,27,37,.08)` | Cards · boxes |
| shadow-md | `0 4px 16px rgba(22,27,37,.12)` | Search card |
| shadow-lg | `0 8px 32px rgba(22,27,37,.16)` | Dropdown menu · dropdown calendar · guest box · language list |
| Popup | `0 20px 60px rgba(0,0,0,.28)` | Notice / dialog / password popups · payment processing |
| Card hover | `0 8px 24px rgba(22,27,37,.14)` | Vertical card on hover |
| Mobile bottom bar | `0 -4px 16px rgba(22,27,37,.08)` | Bottom fixed bar |

### 1.5 Breakpoints

| Name | Width | Characteristics |
|---|---|---|
| PC | 1024 and up | Dropdown calendar / guest box · summary box on the right |
| Compact PC · tablet | 768–1279 | Language and My page in top nav show icons only |
| Tablet | 768–1023 | Date/guests open full screen / as bottom sheet · summary box above inputs · FAQ category becomes a select |
| Mobile | 767 and below | Top nav = menu drawer · bottom fixed bar · popups as bottom sheets |

---

## 2. Layout

### 2.1 Top navigation

- Height: PC 80 · mobile 56
- Side padding: `max(40px, (viewport width − 1360px) ÷ 2)` → on wide screens the content stops at 1360 and is centered (aligned with the hero photo edges)
- Logo height: PC 40 · tablet 34 · mobile 28
- Level-1 menu: 16 / 24 / 600 · horizontal padding 14 · down chevron (16) on the right · when open, text turns purple and the chevron rotates 180°
- Purple line under the open menu: height 2 · purple-700
- Submenu box: width 300 (My page 240) · padding 8 · only bottom corners rounded 12 · shadow-lg
  - Row: padding 10 / 12 · 15 / 22 / 600 · 20 icon on the left · › on the right · hover = bg-subtle background + purple text
- Language button: globe icon 20 + "English" 14 / 600 + chevron · dropdown width 200 · radius 16
  - List header "LANGUAGE" 12 / 600 uppercase · rows 15 / 22 + language code on the right (EN · ZH · 繁 · KO) · selected row = purple-50 background + bold purple text
- [Sign in] button: height 40 · radius 8 · purple-700 · 14 / 600

### 2.2 Mobile menu drawer

- White panel sliding in from the right · width = viewport width − 50
- Top 56: "⌂ Home" on the left (purple house icon 20 + "Home" 18 / 600) · close × on the right (round 40)
- Signed out: [Sign in] below it (height 48 · radius 12 · side margin 20)
- Level-1 row: height 56 · side padding 20 · 16 / 600 · chevron 20 on the right
- Expanded submenu: bg-subtle background · row padding 12 / 20 / 12 / 36 · 15 / 400
- Signed in: My page is expanded at the top · [Log out] row at the bottom (height 56 · top border · 16 / 600 · icon on the left)
- Header (outside the drawer): logo · 🌐 EN (globe + code) · [Sign in] (height 32 · 13) · ≡ button

### 2.3 Content width

| Screen | Max width |
|---|---|
| Home content | `min(1280px, viewport width − 80px)` centered |
| Home hero photo | `min(1392px, viewport width − 48px)` · mobile `viewport width − 32px` |
| Home search card | 1200 |
| Booking · purchase · payment | 1120 (content + summary box 380 · gap 32) |
| Done screen | 640 |
| Login card | 440 |
| Profile | 720 |
| FAQ content | 1040 · inside dark header 860 · search box 640 |
| Notices | 860 |
| Customer Service card | 510 |

### 2.4 Footer

- bg-subtle background · padding top 56 / bottom 64 · side padding same as home content
- Left: logo (width 100) + address · phone · copyright (13 / 20) · vertical divider (1 × 96) · right: "Inquiries" (16 / 600) + text + contact (width 320)
- Mobile: stacked · padding top 32 / sides 16 / bottom 96 · logo width 70

---

## 3. Components

### 3.1 Buttons

| Type | Size | Look | Used for |
|---|---|---|---|
| Primary S | height 40 · padding 16 · radius 8 · 14 / 600 | purple-700 bg · white text · hover purple-800 | Small confirm |
| Primary M | height 48 · padding 20 · radius 12 · 16 / 600 | same | Next · Pay · Save · Sign in · popup confirm |
| Primary L | height 56 · full width · radius 12 · 16 | same | Large confirm |
| White S/M | height 40 / 48 · radius 8 / 12 | white bg · border-strong 1 · hover bg-subtle | Cancel · Back · Home · Customer Service |
| Dark | height 48 · radius 12 · 16 / 600 (mobile 40 · 8 · 14) | `#161b25` bg · hover purple-700 | Vertical card [Check] |
| White (on photo) | height 48 · radius 12 (mobile 40 · 8 · 14) | white bg · black text | Large tile [Check] |
| Glass | height 48 · radius 12 (mobile 40 · 8) | black 16% translucent · white 32% border · blur 4 | Hero button · hero arrows (round 48) |
| Text | height 24 · 14 / 600 | purple text · underline on hover | Calendar "Reset" etc. · "All tickets →" |
| Done screen buttons | height **52** | Primary M · White M | Done screen [View booking] [Home] |

**States**

| State | Look | Behavior |
|---|---|---|
| Gray (required not complete) | bg `#c9ccd3` · white text · no shadow | **Still clickable.** On click: red border on invalid fields + error message · scrolls to the first invalid field |
| Disabled | bg `#c9ccd3` (login verify button) / 40% opacity (calendar) | Not clickable — before 6 code digits are entered · no date selected in the calendar |
| Focus | 2px purple-700 outline · offset 2 | When reached by keyboard |

### 3.2 Inputs

| Item | Value |
|---|---|
| Height | 48 |
| Padding | 16 left/right |
| Radius | 12 |
| Border | 1px border-strong `#d1d4dc` |
| Text | 15 · text-primary · placeholder text-tertiary |
| Focus | 2px `#8b4bc1` (padding reduced to 15 to keep the size) |
| Invalid | 2px `#e5484d` · returns to normal as soon as it is fixed (typing / selecting a value) |
| Read-only | bg `#f4f4f5` · text text-tertiary (e.g. login email) |
| Label | top 20 · bottom 8 · 13 / 20 / 600 |
| Required mark | `*` after the label · `#e5484d` · 600 · left 3 |
| Optional field | no mark · no "Optional" placeholder |
| Helper text | 6 below the input · 12 / 18 · text-tertiary |
| Error message | above the button · 13 / 500 · `#c0392b` · if one field is invalid, that field's message; if several, "Please check the fields marked in red." |

**Select**: same look as inputs · down chevron (20, `#7b808b`) 14 from the right · right padding 44.
**Phone number**: country code select (width 104) + number input · gap 8.
**Three name fields**: PC one row of 3 (gap 12) · mobile stacked.

### 3.3 Checkbox · consent row

- Checkbox 20 × 20 · check color purple-700
- Consent row: checkbox + text (14 / 22) · gap 10 · 14 between rows · 24 above
- Terms name: bold (600) + underline (offset 2) · click opens the terms popup (3.12) · the checkbox does not toggle
- Invalid: 2px `#e5484d` outline around the whole row (offset 6 · radius 6) + 2px outline on the checkbox

### 3.4 Six-digit code input

- 6 equal-width boxes · gap 8
- Box: height 56 (mobile 50) · radius 12 · border `#d6d8de` · text 22 (mobile 20) / 700 · centered
- Focus: 2px `#8b4bc1`
- Digits only · 1 digit per box · typing moves to the next box · deleting moves back · pasting 6 digits fills all 6 boxes

### 3.5 Step indicator

- Centered · 12 between steps · bottom margin 32 (mobile 20)
- Step: circle (28) + name (14 / 20)
  - Current: purple-700 circle · white number · name text-primary 600
  - Done: purple-100 circle · purple check (✓) · name text-secondary
  - Next: bg-muted circle · gray number · name text-tertiary
- Line between steps: width 40 (mobile 16) · height 1 · border-strong

### 3.6 Summary box (right side of booking · purchase · payment)

- Width 380 · border-default · radius 16 · shadow-sm · on PC sticks at 104 from the top while scrolling
- Photo at the top: height 200 (mobile 160) · cover
- Body padding 20
  - Level-1 row: category (overline · purple) + type badge (3.8)
  - Product name 18 / 26 / 600 · sub line below 13 / 20 text-secondary
  - Info list: top border · 10 between rows · label on the left 13 text-tertiary · value on the right 14 / 600
  - Cancellation box (3.7)
  - Price details: top border · title 14 / 600 · rows 13 / 20 (label text-secondary · amount 600) · "VAT · Included" row
  - Total: top border · "Total" 14 / 600 · amount 22 / 30 / 700
- Tablet · mobile: placed **above** the inputs

### 3.7 Notice boxes

| Type | Look | Used for |
|---|---|---|
| Free cancellation | bg `#ecfdf5` · text `#047857` · padding 10 / 12 · radius 8 · 13 / 20 / 500 | Summary box |
| Non-refundable | bg `#fef2f2` · text `#b91c1c` · rest the same | Summary box |
| Light purple | bg purple-50 · text purple-800 · radius 8–12 | Max 6 nights notice · payment time left · auto-fill notice |
| Gray | bg `#fafafb` · border-default · radius 12 · 13 / 20 | Login code notice |
| Success | bg `#ecfdf3` · text `#067647` · radius 10 | Password reset complete |

### 3.8 Badges

| Type | Look | Used for |
|---|---|---|
| Badge on photo | height 24 · padding 8 · radius 4 · 12 / 600 · purple-700 bg white text (sold out `#7b808b`) | Top-left of card photo (rooms left · sold out) |
| Type badge | 11 / 16 / 600 · padding 1 / 7 · radius 4 | Room only = bg-muted bg · text-secondary text / Package = purple-100 bg · purple text / Ticket · Join-in · Private = same as Room only |
| Type badge on photo | white 18% bg · white text (Package: light purple 28%) | Large tiles |
| Status badge | 12 / 600 · padding 4 / 10 · radius 4 | Confirmed = purple-100 · purple / Pending = `#fff7ed` · `#c2410c` |

### 3.9 Chips (section tabs)

- Height 32 · padding 14 · radius 999 · border-default · 14 / 500 · text-secondary
- Selected chip: bg-inverse background · white text 600
- One row with horizontal scroll (no scrollbar) · the selected chip moves to the left edge of the row

### 3.10 Cards

**Vertical card (home · 3 or more products)**

- Width: PC `max(260, (content width − 72) ÷ 4)` · tablet 300 · mobile 280 · gap 24 (tablet 16 · mobile 12)
- Radius 12 · shadow-sm · photo height 242 (tablet 225 · mobile 210)
- Body padding 16 · gap 10: level-1 row → product name (max 2 lines) → info line → price + [Check]
- Stay info chip: height 26 · padding 6 · radius 4 · bg-muted · 12 / 500 · icon 14
- Hover: moves up 4 · larger shadow · photo 1.05× · product name purple
- PC left/right arrows: round 48 · white bg · at the vertical middle of the card photo

**Large tile (home · 1–2 products)**

- Height: 2 tiles 376 · 1 tile 440 · tablet 360 · mobile 268 · radius 16
- Darkening over the whole photo: 28% at the top → 88% at the bottom (based on `#161b25`)
- Text 32 (mobile 20) from the bottom: level-1 category (purple-light) + type badge → product name (full tile width) → price ("FROM" on its own line + number + "KRW ~")
- [Check] (white button) is fixed bottom-right · only the price line leaves space for the button (PC 132 · mobile 112)
- Tablet · mobile: tiles are stacked vertically

### 3.11 Date · guest pickers

**PC date dropdown (1024 and up)**: width 704 · radius 16 · two months side by side (gap 40) · day cell 44 (circle 44) · selected range summary + [Reset] [Apply] at the bottom

**Tablet · mobile date (1023 and below)**: full screen · header 56 · weekday row fixed · months continue vertically · day cell 44 (52 at 744 and up) · fixed bottom row (summary + [Apply] width 160)

**Day states**: selected = purple-700 circle white text · in range = purple-100 background · unavailable = `#a0a5af` · max 6 nights notice = light purple notice box

**Guests (PC)**: width 360 dropdown box · rows (14 top/bottom) · round stepper buttons 36 · child age select 48 / dropdown rows 40
**Guests (1023 and below)**: bottom sheet · stepper buttons 40

### 3.12 Popups

| Type | Look | Position |
|---|---|---|
| **Terms popup** | outer box `#f2f2f4` · radius 16 · max width 560 · max height 82% (mobile 88%) · header = title 22 / 700 (mobile 18) + round × 40 (white bg · border) · body = white box radius 10 · padding 18 / 20 · 14 / 1.6 · line breaks kept · scrolls | Screen center |
| **Notice popup** | same outer box as terms popup · header "Notice" 22 / 700 + round × · white card (date 13 · title 19 / 27 / 700 · body 15 / 25 max height 260 · "View more ›" purple) · bottom row = "Do not show for 24 hours" checkbox (18) + ‹ 1 / N › (round 32) when there are several | PC center (max width 560) · **mobile bottom sheet** (top corners 16) |
| **Dialog (alert · confirm)** | white box · max width 400 · radius 16 · padding 26 / 22 / 20 · message 16 / 25 centered · button row (gap 8): alert = [OK] primary / confirm = [Cancel] white + [action] primary | Screen center |
| **Change password popup** | white box · max width 440 · radius 16 · header title 20 / 700 + round × | PC center · **mobile bottom sheet** |
| **List sheet** | white panel · top corners 16 (language sheet 20) · header title 18 / 700 + round × (36) · row height 52–56 · selected row = light purple bg + bold purple text + ✓ on the right | Slides up from the bottom · on tablet 480 wide centered |
| **Payment processing** | white card · max width 320 · radius 16 · spinner 44 (border 4 · light purple `#eee4f7` + purple top · 0.8 s rotation) · message 17 / 700 · helper 13 | Screen center |

- Common: dim behind `rgba(10,12,20,.55)` · closes on dim click, ×, or Esc (payment processing does not close)
- Dialog: Enter = primary button

### 3.13 Mobile bottom fixed bar

- Only at 767 and below · fixed at the bottom · white bg · upward shadow · padding 12 / 16 (plus device safe area at the bottom)
- Left: "Total" 12 / 500 text-tertiary + amount 18 / 26 / 700
- Right: Primary M button (min width 150) — same action and same gray rule as the button in the content
- The same button in the content is hidden on mobile
- **Non-refundable band**: directly above the bar · bg `#fef2f2` · text `#b91c1c` 13 / 20 / 600 · top line `#fbd5d5` · padding 8 / 16

### 3.14 Dark purple header

- Background: dark purple header gradient from 1.1 · white text · centered
- FAQ: top 48 / bottom 56 (mobile 32 / 36) · title 32 / 40 / 800 · white search box below (height ~56 · radius 14 · shadow) · (the small "FAQ" label from v1.0 is removed)
- Notice list · detail: the same dark purple band · top 40 / bottom 44 (mobile 28 / 30) · title + subtitle 15 / 22 / 500 white 78% · no search box · no small label
- Customer Service: card header · round icon 56 (white 10% bg · white 25% border) · title 30 / 38 / 800 (mobile 24 / 32) · subtitle 13 / 600 white 75%
- Resort Map · Shuttle Bus: top 40 / bottom 44 (mobile 28 / 30) · title 30 / 38 / 800 (mobile 24 / 32) · subtitle 15 / 22 white 78%

### 3.15 Lists · accordions

**FAQ question accordion**: white box radius 16 · question row padding 20 / 24 (mobile 16) · question 16 / 24 / 600 (mobile 15 / 22) · chevron 20 on the right · when open, question turns purple + chevron 180° · answer 15 / 26 text-secondary · top border between rows
**FAQ category card**: radius 14 · padding 18 / 20 · name 15 / 22 / 600 · question count 13 below · › on the right · PC 3 columns · tablet/mobile 2 columns (no › on mobile)
**Notice list**: inside a rounded white box (radius 16 · border) · row padding 20 / 24 (mobile 16) · title 16 / 24 / 600 (mobile 15 / 22) · date 13 below · › on the right · lines only **between** rows
**Notice detail**: inside a white box · header padding 28 / 32 / 20 · title 24 / 32 / 700 (mobile 19 / 27) · body padding 28 / 32 / 32 · 16 / 28 (mobile 15 / 26) · photos fit the box width

> 3.16–3.32 are components added on the screens renewed after 2026-12-01 (Search results · Stay detail · Room info popup · Ticket detail · Tour detail · My bookings list · detail · popups).
> Values are the same as the prototype stylesheet `front/design-d.css`. Sizes are in px.
> Breakpoints are the same as 1.5 — mobile 767 and below · tablet 768–1023 · PC 1024 and up.
> Some components change once more at **1279 and below** (including compact PC). Those cases are listed separately in the tables.

### 3.16 Colors · dim · shadows used on the new screens

**Colors (values without a token name)**

| Name (as used in this document) | Value | Used for |
|---|---|---|
| Green text | `#007433` | Free cancellation line · tour condition line · included item check · confirmed badge · first line of cancellation policy |
| Green background | `#edf9ef` | Confirmed badge · free cancellation box in the room info popup |
| Red text | `#d02b31` | Non-refundable band · excluded item × · refund amount in the payment box · invalid fields in the edit popup |
| Red background | `#fff2f0` | Non-refundable band |
| Orange text | `#b25e09` | Tour few seats left notice |
| Faded text (unavailable) | `#a0a5af` | Unavailable filters · text of sold-out / disabled buttons |
| Disabled button background | `#e3e6ec` | Sold-out button in the room info popup |
| Light purple line | purple-200 `#e7d6fa` | Member notice band border · itinerary banner border |

**Dim · shadows**

| Name | Value | Used for |
|---|---|---|
| New popup dim | `rgba(22,27,37,.45)` | Room info popup · side panel · barcode / itinerary / edit / cancel popups · cart sheet · filter sheet · mobile search edit panel |
| Center popup shadow | shadow-lg `0 8px 32px rgba(22,27,37,.16)` | Center popups above · side panel |
| Bottom sheet shadow | `0 -8px 32px rgba(22,27,37,.16)` | Room info popup (1023 and below) · cart sheet |
| Right price box | shadow-md `0 4px 16px rgba(22,27,37,.12)` | Stay booking box · ticket cart · tour Your tour |
| Bottom bar (ticket · tour) | `0 -4px 16px rgba(22,27,37,.06)` | Tablet · mobile bottom bar |
| Bottom bar (stay) | `0 -4px 16px rgba(22,27,37,.08)` | Mobile stay bottom booking bar |
| Booking card hover | `0 8px 24px rgba(22,27,37,.16)` | My bookings list card (PC) |

**Common easing curves**

- Accordion · underline · card: `cubic-bezier(.22,1,.36,1)`
- Bottom sheet · side panel open: `cubic-bezier(.32,.72,0,1)`
- Side panel · room info sheet close: `cubic-bezier(.4,0,1,1)`
- When the reduce motion setting is on, the entry motion of sheets · panels · cards is turned off.

### 3.17 Page section tab bar · booking status tabs

**Section tab bar (`.st-tabs` · `.st-tab`) — tabs that stick to the top**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Position | Sticks right below the top nav (top 80) | same (top 80) | top 56 |
| Height | 56 | 56 | 48 |
| Gap below photos | 24 | 24 | 16 |
| Tab horizontal padding | 16 | 16 | 12 |
| Gap between tabs | 4 | 4 | 0 |
| Text | 16 / 24 / 500 · text-tertiary | same | 14 / 20 |

- White background · bottom line 1 border-default · z-index 40
- When it is stuck to the screen: shadow-sm
- Selected tab: text-primary · 600 + purple underline below (height 2 · purple-700)
  - The underline is as wide as the text (inside the 16 horizontal padding, mobile 12) · expands from the center 0.2 s
- Hover: text-primary
- The first tab is pulled left by 16 (mobile 12) so the text lines up with the left edge of the content
- With many tabs, scrolls horizontally · no scrollbar
- Stay detail: `Overview · Rooms │ Guide › · Policy › · Location ›`
  - Vertical divider: 1 × 20 · border-default · horizontal margin 8 (mobile 4)
  - Tabs that open a panel have a › chevron after the text (16 · text-tertiary) — click opens the side panel (3.25)
- Clicking a tab moves to that section; the top of the section stops below the tab bar (top nav height + tab height)
- Used on: Stay detail · Ticket detail · Tour detail

**Booking status tabs (`.mb-tabs` · `.mb-tab`) — tabs that do not stick**

- Same look as section tabs: height 56 (mobile 48) · tab horizontal padding 16 (mobile 12) · 16 / 24 / 500 (mobile 14 / 20) · selected tab 600 + purple underline 2
- **Does not stick to the top while scrolling**
- Count after the tab name: 4 gap on the left · 500 · text-tertiary (e.g. `Upcoming 3`)
- Bottom line 1 border-default · side margins same as the detail screens (3.19 table)
- Used on: My bookings list (Upcoming · Past · Cancelled)

### 3.18 Segmented control (single-row selection)

A component for selecting one item inside a gray bar.

**Basic segmented control (`.st-seg`)**

- Background bg-muted · radius 12 · padding 4 · gap 4 between segments
- Segment: equal width · height 40 · horizontal padding 16 · radius 8 · 14 / 20 / 500 · text-secondary
- Selected segment: white background · text-primary · 600 · shadow-sm
- Hover: text-primary
- Top margin 16 (mobile 8)
- Mobile: long text wraps · min height 40 · padding 8
- Used on: top of Stay detail (when there are 2 or more properties) · Ticket detail level-2 tabs (e.g. Lift & Gondola Pass / Equipment Rental)

**Two-line segmented control (`.szs` · `.sz`)**

- Background bg-muted · radius 12 · padding 4 · gap 4 between segments · equal width per segment count
- Segment: min height 56 · padding 8 / 12 · radius 8 · centered
  - Top line (option name): 15 / 24 / 600 · no wrapping
  - Bottom line (description): 12 / 16 / 500 · text-tertiary · overflow shows "…"
- Selected segment: white background · text-primary · shadow-sm · bottom line purple (text-brand) 600
- Hover: white 60% background
- Mobile: segment padding 8 / 4 · top line 13 / 18
- Used on: Tour detail Itinerary option segments (when there are 2 or more options)

### 3.19 Breadcrumb · large title · address line

**Detail screen side margins (common to Stay · Ticket · Tour detail · My bookings)**

| PC | Tablet | Mobile |
|---|---|---|
| `max(40px, (viewport width − 1280px) ÷ 2)` → content max 1280 | 24 | 16 |

**Header group (`.st-head`)**

- Stacked vertically · 8 between lines · 24 top/bottom (mobile 16)
- Breadcrumb / overline (`.st-kick` · `.tk-crumb`)
  - 12 / 16 / 600 · uppercase · tracking 0.08em · purple (text-brand)
  - Between items: › chevron 16 · text-tertiary · gap 4 · wraps when long
  - Link items: hover = underline (offset 2)
  - Ticket detail: the first item `Tickets` is **plain text, not clickable** · text-secondary
  - Tour detail: the first item `Tours` is a link to tour search
- Large title (`.st-h1`)

| PC | Tablet | Mobile |
|---|---|---|
| 36 / 44 / 600 · tracking -0.02em | 28 / 36 | 24 / 32 |

- Address line (`.st-addr`) — Stay detail
  - Location icon 16 + address 14 / 20 · text-secondary · gap 4
  - Followed by [Resort map] text link: 14 / 20 / 600 · purple · underline (offset 3)
  - Even when the address wraps, [Resort map] stays at the top right
  - Click opens the Resort Map popup

**Section title (`.st-h2`)**

| PC | Tablet | Mobile |
|---|---|---|
| 28 / 36 / 600 · tracking -0.02em | 22 / 30 | 20 / 28 |

- Ticket · Tour detail: 48 above each section (first section 32) · mobile 32 (first section 24) · 16 below the title
- If there is helper text on the right of the title row: 14 / 20 · text-secondary (on mobile it moves below the title)

**My bookings header (`.mb-head`)**

- Overline `MY PAGE`: 12 / 16 / 600 · uppercase · tracking 0.08em · **text-tertiary** (gray)
- Title: same size as the large title (36 / 44 → 28 / 36 → 24 / 32)
- [‹ Back to My bookings] on the detail: height 24 · 14 / 20 / 600 · purple · hover purple-800 + chevron moves 2 left

### 3.20 Photo mosaic · banner · photo viewer

**Photo mosaic (`.st-gal`) — Stay · Tour detail**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Height | 440 | 360 | 260 |
| Grid | 1 large + 4 small (`2fr 1fr 1fr` · 2 rows) | 1 large + 2 small (`2fr 1fr`) | Swipe one photo at a time |
| Gap between photos | 8 | 8 | 0 |

- Radius 16 · photos cover-fit and cropped · empty cells bg-muted
- Layout by photo count (tablet and up)
  - 1 photo: the whole area
  - 2 photos: 50 : 50 (768 and up)
  - 3 photos: 1 large + 2 stacked on the right
  - 4 photos: 1 large + 1 tall + 2 small
  - 5 or more: 1 large + 4 small
- Remaining photos overlay "See all N photos"
  - PC: on the 5th cell when there are 6 or more photos · tablet: on the 3rd cell when there are 4 or more
  - Overlay `rgba(22,27,37,.45)` · white text 14 / 20 / 600 · centered
- Hover: photo 1.04× 0.4 s
- Mobile: horizontal swipe (snaps one photo at a time) · "1 / N" at 12 from the bottom right
  - "1 / N": padding 4 / 12 · radius 999 · `#161b25` background · white 12 / 16 / 500 · hidden when there is only 1 photo
- Clicking a photo opens the photo viewer (on Tour the cursor is a zoom-in magnifier)

**Ticket banner (`.tk-banner`)**

- Radius 16 · height PC 440 · tablet 360 · mobile 260 · cover-fit and cropped
- On PC it is cropped from the upper area (horizontal 50% · vertical 30%) so the banner text is not cut

**Photo viewer (lightbox · `.tr-lb`)** — Source of values: `front/styles.css` (only the mobile adjustments are in design-d.css)

| Item | PC · Tablet | Mobile |
|---|---|---|
| Background | full screen `rgba(10,12,20,.92)` | same |
| Photo area padding | top 50 · sides 80 · bottom 10 | top 56 · sides 0 · bottom 8 |
| Photo | aspect ratio kept · radius 6 | full screen width · radius 0 |
| Left/right arrows | round 46 · white 14% bg · glyph 28 · 20 from the sides | round 36 · `rgba(22,27,37,.45)` · glyph 22 · 8 from the sides |

- Close ×: top 14 · right 18 · white glyph 24
- "n / N": 13 · `#ccc`
- Thumbnail row at the bottom: 76 × 52 · radius 4 · 50% opacity · current photo has a white 2 border · gap 6
- Closes on Esc · background click · ← → keys move between photos · a finger swipe of 40 or more moves
- z-index 400
- Used on: Stay detail photos · Tour detail photos · Tour itinerary photos

> The "View all photos" grid popup (`.st-ppop`) is not used (nothing in the prototype opens it · do not build). All photos open in the photo viewer.

### 3.21 Detail content boxes

**White box (`.st-box`)**

- Padding 24 (mobile 20) · border border-default · radius 16 · white background
- Box title 18 / 26 / 600 (1023 and below 16 / 24)
- Text boxes (Ticket Detail · Guide · Policy, Tour Guide · Policy): padding 24 / 28 (mobile 20)
  - Text 15 / 24 · text-secondary (mobile 14 / 22) · line breaks kept
  - Bulleted list: left 20 · 8 between items (Tour 4) · bullet color `#d1d4dc`
  - Empty lines are hidden and paragraphs are spaced 12 (Tour)

**Fact columns (`.st-facts` · `.tr-facts`)**

- Stay: 2 columns (Check-in · Check-out) / Tour: 3 columns (Languages · Tour type · Meeting)
- Vertical line 1 border-default between columns · column horizontal padding 24
- Label 13 / 20 · text-secondary · value: Stay 20 / 28 / 600 · Tour 16 / 24 / 600
- Tour condition line: top line · top 16 · check icon 16 + 14 / 20 / 500 · green `#007433`
- 1023 and below: one per row (label left · value right) · top line + 12 between rows

**Key facilities (`.st-fgrid`)**: 3 columns (1023 and below 2 columns) · gap 12 / 16 · icon 20 + 15 / 24 (mobile 14 / 20)

**Description box (`.st-desc`)**

- Title `Description` 18 / 26 / 600 (1023 and below 16 / 24)
- Body 16 / 26 · text-secondary (mobile 14 / 22) · first paragraph 600 · text-primary
- Collapsed: 3 lines "…" · bulleted lists show only when expanded
- [Show more]: height 24 · 14 / 20 / 600 · purple · down chevron 16 · 180° when expanded · hover purple-800 + underline
- Tour Story: collapses at 560 (mobile 420) and the bottom 120 fades out to white

**Table (`.tk-kv`)**: label column 160 on the left · row padding 12 top/bottom · bottom line per row · 15 / 24 · label text-secondary · value 500 · on mobile the label is above and the value below

**Included / Not included (`.incx`)**: 2 columns · vertical line between · title 16 / 24 · items 15 / 24 · check 16 green `#007433` / × 16 red `#d02b31` · excluded text text-secondary · 1023 and below stacked vertically

**Text link (`.st-lnk` · `.lnk`)**: 14 / 20 / 600 · purple · chevron 16 on the right · on hover the chevron moves 2 right (Reset · Expand all · View all, etc.)

### 3.22 Detail right price box · bottom bar · sheet

**Content + right box layout**

| Screen | PC (1280 and up) | 1024–1279 | Tablet | Mobile |
|---|---|---|---|---|
| Stay detail Overview | content + 362 · gap 32 | content + 300 · gap 24 | content + 280 | single column · box hidden → bottom booking bar |
| Ticket · Tour detail | content + 362 · gap 32 | same | single column · box hidden → bottom bar + sheet | same |

**Common box look**

- Padding 24 · border border-default · radius 16 · white background · shadow-md
- Follows while scrolling: top = top nav + section tabs + 24
- Ticket · Tour boxes have 32 space above
- Price label `MEMBER RATE`: 12 / 16 / 600 · uppercase · tracking 0.08em · text-tertiary
- Price: `KRW` 13 / 18 / 600 + number **28 / 36 / 600** + `~` 13 / 20 · text-tertiary (same group as the 3.23 card)
- Free cancellation line: check 16 + 13 / 20 · green `#007433`
- Primary button: full width · height 56 · radius 12 · 16 / 24 / 600
- Member notice (`.st-mem` · `.tkc-mem`): 13 / 20 · text-secondary · link purple-700 600 underline (offset 3)

**Stay booking box (`.st-bk`)**

- Order: MEMBER RATE + lowest price → free cancellation line → [Select room] → member notice
- 16 between rows
- Tablet: padding 20 · price number 24 / 32 · button height 48

**Ticket cart (`.tkc`)**

- Header: cart icon 20 + title 18 / 26 / 600 · [Clear all] on the right (13 / 20 / 600 · text-secondary · underline)
- Empty state: MEMBER RATE + lowest price + [Select tickets]
- With items
  - Group per product: top line between groups · 12 top/bottom
  - Group title (product name) 14 / 20 / 600 · one line "…" · right side 12 / 16 · text-tertiary
  - Ticket type row: `name × n | amount | ×` · name 14 / 20 ("…" when long, `× n` does not wrap · text-tertiary) · amount 14 / 20 / 600 · remove × round 24 (icon 16 · text-tertiary · hover bg-subtle)
  - Long lists scroll inside the box (max height `100dvh − 420`)
  - Total: top line · top 16 · "Total" 14 / 20 · text-secondary · amount 24 / 32 / 600
  - [Book now]: height 56 · radius 12

**Tour Your tour box (`.tr-cart`)**

- Same frame as the ticket cart · title `Your tour`
- Empty state: MEMBER RATE + lowest price + free cancellation line + [Select options]
- Selected state: date · time · option rows (`.tr-tsum`) → quantity rows → total → [Book now] → free cancellation deadline line
  - Summary rows: 14 / 20 · label text-secondary · value 600 on the right · 8 between rows · bottom line + 16
  - Free cancellation deadline line (`.tr-cnote`): icon 16 + 13 / 20 · green `#007433`

**Mobile stay bottom booking bar (`.st-mbar`) — 767 and below only**

- Fixed at the bottom · white background · top line 1 · shadow `0 -4px 16px rgba(22,27,37,.08)` · z-index 55
- Padding 12 / 16 (plus device safe area at the bottom)
- Left: MEMBER RATE + price number 20 / 28 · right: [Select room] height 48 · horizontal padding 20
- **Slides down and hides while the Rooms section is on screen** (0.25 s)
- 80 left empty below the content · the Guide button moves up to 96 from the bottom

**Tablet · mobile bottom bar (`.tkc-bar`) — Ticket · Tour · 1023 and below**

- Fixed at the bottom · white background · top line 1 · shadow `0 -4px 16px rgba(22,27,37,.06)` · z-index 1210
- Padding 12 / 24 (mobile 12 / 16) · plus device safe area at the bottom
- Left (click opens / closes the sheet): count · total number 20 / 28 + "View cart" pill
  - Pill: height 24 · horizontal padding 8 · radius 999 · purple-100 background · purple-700 12 / 16 / 600 · chevron 14 (closed = up ˄ · open = down)
- Right: [Book now] height 48 · horizontal padding 20
- When the sheet is open, the bar has no shadow
- 80 left empty below the content · Guide button at 96 from the bottom

**Cart sheet (`.tkc-sheet`)**

- Slides up from **directly above** the bottom bar (bottom 72) · max height `100dvh − 24 − 73`
- Top corners 16 · shadow `0 -8px 32px rgba(22,27,37,.16)` · z-index 1205 · dim behind 1200 `rgba(22,27,37,.45)`
- Opening: rises from 40 below while appearing 0.36 s
- Handle: 36 × 4 · radius 2 · `#d1d4dc` · top 8
- Header: padding 8 / 24 / 12 (mobile sides 16) · title 18 / 26 / 600
- List: padding 0 / 24 / 16 (mobile sides 16) · helper text on the right of the group title (validity period) is hidden
- Tour sheet: date · time · option summary at the top → quantity rows → free cancellation deadline line (top 12)

### 3.23 Search result horizontal card · filters

**Screen frame (`.srx`)**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Background | bg-subtle | same | same |
| Side margin | 40 | 24 | 16 |
| Content max width | 1280 | same | same |
| Search band | white band · padding 24 · bottom line · **fixed below the top nav** (z-index 60) | white band · scrolls up with the page | no band → search summary bar |
| Top margin of content | 24 | 16 | 4 |
| Layout | filters 280 + results · gap 24 | results in a single column | results in a single column |

- The large title is hidden on screen (kept only for screen readers)
- Member notice band (`.sr-band`, signed out only): padding 12 / 16 · border purple-200 · radius 12 · purple-50 background · icon 20 + 14 / 20 · link purple 600 underline · mobile 13 / 20 · full width

**PC left filters (`.sr-side`)**

- Follows while scrolling (top = top nav + search band + 24) · scrolls inside the filter area when taller than the screen · 16 between groups
- Map card (`.sr-mapc`): height 120 · border · radius 12 · [Resort map] button in the center (height 32 · horizontal padding 12 · radius 8 · border-strong · shadow-sm · 13 / 18 / 600) · hover map 1.04×
- Filter box (`.sr-fbox`): padding 8 / 20 · border · radius 16 · white background
  - Group: 16 top/bottom · top line between groups · title 16 / 24 / 600
  - Option row: min height 40 · gap 12 · name 15 / 24 · count on the right 12 / 16 / 500 · text-tertiary
  - Checkbox 20 · radius 4 · border-strong → when checked, purple-700 background + white check
  - Radio (sort): circle 20 → when selected, white background + inner 5 purple-700 border
  - Unavailable row: text `#a0a5af` · box bg-subtle
  - [Reset] at the bottom: right aligned · top line · 12 top/bottom · text button (height 24 · 14 / 600 · purple) · `#a0a5af` when nothing is selected

**Result header (`.sr-rhead`)**

- Result count: 18 / 26 (number 600) · helper after it 14 / 20 · text-secondary · 1023 and below 16 / 24
- PC sort button on the right (`.sr-pill`): height 32 · horizontal padding 12 · radius 999 · border-strong · 14 / 20 / 600 · chevron 16 (180° when open) · hover bg-subtle
  - Dropdown list: width 220 · padding 8 · radius 16 · shadow-lg · row padding 10 / 12 · 15 / 24 · selected row purple-50 + purple 600
- 1023 and below: [Resort map] text link on the right of the result count row (height 32 · 14 / 20 / 600 · purple underline) · on PC the map card replaces it

**Tablet · mobile filter row (`.sr-tools`)**

- `[Filters] │ chip chip chip …` — [Filters] is fixed, only the chips scroll horizontally (no scrollbar)
  - [Filters]: same look as the sort button · selected filter count badge (min 20 × 20 · radius 999 · purple-700 · white 12 / 20 / 600)
  - Divider 1 × 20 · border-strong
  - Chip (`.sr-chip`): height 32 · horizontal padding 12 · radius 999 · border-default · 14 / 20 / 500 · text-secondary · selected chip bg-inverse + white 600 · disabled 40% opacity · 0.97× while pressed
  - Chip types: Stay = property name · Ticket · Tour = category
- Mobile: the filter row sticks below the search summary bar (top 81) · z-index 45 · padding 12 / 16 · bg-subtle → when stuck, white background + bottom line
- The filter row inside Stay detail Rooms does not stick

**Mobile search summary bar · edit panel**

- The top nav scrolls up; only the summary bar sticks to the top (z-index 50) · padding 12 / 16 · white background · bottom line
- Summary button (`.sr-sum`): height 56 · horizontal padding 16 · border-strong · radius 12 · top line 14 / 20 / 600 · bottom line 12 / 16 / 500 · text-tertiary · both one line "…"
- Click: the search edit panel slides down from the top: z-index 1150 · dim 1140 · bottom corners 16 · header 56 (title 18 / 26 / 600) · field group border border-strong radius 12 · [Search] full width height 40 · radius 8 · 0.4 s

**Filter sheet (1023 and below)**

- Bottom sheet · height `100dvh − 24` · top corners 20 · shadow-lg · z-index 1200 · dim 1190
- Header 56: title `Filters` 18 / 26 / 600 + close round 40 (text-tertiary · hover bg-muted)
- Body sides 20 · top group = sort (Sort by) · option row min height 48 · name 16 / 24
- Bottom row: top line · padding 12 / 20 / 24 · [Reset] (text button) + [Show n lists] (Primary L · height 56 · radius 12 · fills the remaining width) · gap 12

**Resort Map popup (`.sr-mpop`)**: PC center `min(1200, viewport width − 80)` × `min(840, viewport height − 80)` · radius 16 · shadow-lg · header 64 / 1023 and below full screen · header 56

**No results (`.sr-empty`)**: padding 48 / 24 · border · radius 16 · centered · icon 32 · title 18 / 26 / 600 · text 14 / 22 · white button (height 48 · radius 12 · 16 · min width 240)

**Horizontal card (`.lc`)**

| Item | 1280 and up | 768–1279 | Mobile |
|---|---|---|---|
| Grid | photo 280 │ content │ price 240 | photo 240 │ content / price in a row below the content | photo → content → price stacked |
| Photo height | min 256 | min 300 | 16 : 10 ratio |
| Content padding | 20 / 24 | 16 / 20 | 16 |
| Product name | 22 / 30 / 600 | same | 18 / 26 |
| Primary button | full width · height 48 · radius 12 · 16 | height 40 · radius 8 · 14 | Stay = full width / Ticket · Tour = right of the price |

- Card: border 1 border-default · radius 16 · **no shadow** · white background · 16 between cards · vertical lines between columns
- Photo carousel: snaps one photo at a time
  - Left/right arrows: round 32 · white background · shadow-sm · icon 16 · 12 from the sides · **PC (devices with a mouse) only**
  - Dots: bottom 12 · 6 × 6 · gap 4 · white 56% / current photo width 16 · white
- Badge on photo (`.lc-badge`): top · left 12 · height 24 · horizontal padding 8 · radius 4 · purple-100 background · purple-700 12 / 16 / 600 · gray type = bg-muted · text-secondary
- Content order: overline (level-1 category · 12 / 16 / 600 · uppercase · purple) + type tag → product name → info line → facility line → cancellation line
  - Type tag (`.lc-tag`): height 20 · horizontal padding 6 · radius 4 · purple-100 · purple-700 · tracking 0 · not uppercase
  - Info line: icon 16 + 14 / 20 · gap 8 / 16
  - Facility line: 13 / 20 · text-secondary · one line "…" (mobile 2 lines)
  - Free cancellation line: check 16 + 13 / 20 · `#007433`
  - **Non-refundable band** (`.lc-cxl.no`): padding 8 / 12 · radius 8 · `#fff2f0` background · `#d02b31` 14 / 20 / 600 · icon 16
  - Tour option line (`.lc-opt`): letter box 20 (radius 4 · purple-700 · white 12 / 16 / 600) + 15 / 24 / 600 · purple
- Price column: aligned bottom right · padding 20 / 24
  - `MEMBER RATE` 12 / 16 / 600 · uppercase · tracking 0.08em · text-tertiary
  - `KRW` 13 / 18 / 600 + number 24 / 32 / 600 + `~` 13 / 20 / 400 · text-tertiary + `/ 1 night` · `/ ticket` · `/ person` 13 / 18 · text-tertiary
  - Helper text 12 / 16 / 500 · text-tertiary
  - Button row top 12 · gap 8 between buttons · button chevron moves 2 right on hover
- Hover (PC): product name purple-700 + underline (thickness 1 · offset 3) · photo 1.05× 0.4 s
- Sold out: photo grayscale + 70% opacity · product name text-secondary · a notice in place of the price 16 / 24 / 600 · text-secondary
- Only on a new search, cards rise from 8 below while appearing (0.3 s · each card 0.04 s later)

### 3.24 Room card · ticket product card

**Room card (Stay detail Rooms · search results)**

- Same look as the 3.23 horizontal card
- No [Detail] button · **clicking the info area to the right of the photo or the room name opens the room info popup (3.26)**
- Hover: room name purple-700 + underline
- One button only, [Booking] · min width 200 at 768–1279
- Sold-out room: `Sold out` + [Change dates] (click opens the date picker) — behavior source: CHANGELOG 12-02
- Stay detail Rooms section: bg-subtle background · 64 top/bottom (tablet 48 · mobile 32) · title "Select your room" · room search bar (full content width · tablet [Search] height 40 · mobile fields stacked + [Search] full width) · result count text `n Lists`

**Ticket product card (`.tkf-pcard`)**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Product name row padding | 20 / 24 | 16 / 20 | 16 |
| Product name | 22 / 30 / 600 | same | 18 / 26 |
| Photo │ options | 280 │ rest | 240 │ rest | photo above · options below |
| Options area padding | 8 / 24 / 12 | 4 / 20 / 12 | 4 / 16 / 12 |
| ± buttons | round 32 | round 40 | round 40 |

- Card: border · radius 16 · white background · 16 between cards
- Product name row at the top: purple-50 background · bottom line · left aligned
- Photo: 10 : 7 ratio (not cropped)
- Ticket type row: top line between rows (none on the first row) · 12 top/bottom · `name · validity period │ amount │ − n +` (1023 and below: name takes the full top line · amount left · ± right)
  - Name 15 / 24 / 600 · validity period icon 16 + 13 / 20 · text-secondary
  - Amount 16 / 24 / 600 · text-primary (not purple)
  - ± buttons: border-strong · white background · disabled = `#d1d4dc` glyph + border-default
  - Quantity number 16 / 24 / 600 · purple-700 · 700 when 1 or more
- Card highlighted after arriving from another page: border purple-700 + outer 1 purple-700

### 3.25 Side panel (Guide · Policy · Location)

| Item | PC · Tablet | Mobile |
|---|---|---|
| Position · width | right side · `min(720, viewport width − 64)` · full height | full screen |
| Header height | 64 | 56 |
| Header padding | left 24 · right 12 | left 16 · right 8 |
| Tab text | 16 / 24 / 500 · tab padding 16 | 14 / 20 · padding 12 |
| Body padding | 24 | 16 |
| Section title | 22 / 30 / 600 | 18 / 26 |
| White box | padding 24 · 15 / 24 | padding 20 · 14 / 22 |

- Background bg-subtle · shadow-lg · z-index 1300 · dim 1290 `rgba(22,27,37,.45)` (appears in 0.26 s)
- Open: slides in from the right 0.4 s / close 0.26 s
- Header: white background · bottom line · tabs on the left (same look as the section tab bar · underline 2 purple-700) · close on the right (40 · radius 8 · hover bg-muted)
- When the tab changes, the content rises from 8 below while appearing 0.28 s
- White box (`.pl-box`): border · radius 16 · text-secondary · bullets left 20 · 8 between items · bullet color `#d1d4dc`
- Facilities (Guide): 2 columns · gap 32 / 24 (mobile 24 / 16) · category title 16 / 24 / 600 + icon · items 15 / 24 (mobile 14 / 20)
- Location
  - Address card: location pin box 48 (radius 12 · purple-50 · icon 24) + address 16 / 24 / 600
  - 2 buttons stacked · gap 8 · full width · height 48 · radius 12 · 16 / 24 / 600 (1023 and below 40 · radius 8 · 14 / 20)
    - Top [Open in Google Maps]: bg-inverse background white text · hover purple-700
    - Bottom [Copy address]: white background · border-strong · hover bg-subtle
  - Resort map card: border · radius 16 · label button at 16 from the top left (height 40 · horizontal padding 16 · radius 8 · shadow-sm · 14 / 20 / 600 · purple) · click opens the Resort Map popup
- Used on: Guide › · Policy › · Location › in the Stay detail section tabs
- The Ticket detail Location section also uses the same address card · buttons · map card inside the content

### 3.26 Center popup · bottom sheet (new popups)

All popups follow the same rules.

- **PC (1024 and up)**: a box in the center of the screen
- **1023 and below**: a sheet that slides up from the bottom · full width · top corners 16 · handle 36 × 4 (radius 2 · `#d1d4dc` · top 8)
- Dim behind `rgba(22,27,37,.45)`
- 3 parts: header (title + close) / body (scrolls) / bottom button row · header and bottom row are fixed
- Close ×: 40 · no border · hover bg-muted

**Size per popup**

| Popup | PC width · height | Height at 1023 and below | z-index (dim / box) |
|---|---|---|---|
| Room info popup `.rmodal` | `min(1040, width − 64)` × `min(762, height − 64)` | `100dvh − 24` | 1390 / 1400 |
| Barcode `.mbbc` | `min(480, width − 64)` · max height `100dvh − 64` | max `100dvh − 24` | 1000 (box inside the dim) |
| Itinerary `.mbbc.mbit` | `min(1040, width − 64)` | `100dvh − 24` | 1000 |
| Edit `.my-modal.mbm` | `min(640, width − 64)` · max height `min(840, height − 64)` | `100dvh − 24` | 1000 |
| Cancel (stay) `.mbbc.mbcx` | 480 | max `100dvh − 24` | 1000 |
| Cancel (ticket · tour quantity) `.mbcx.tpc-modal` | 560 | max `100dvh − 24` | 1000 |

**Header · body · bottom row padding**

| Popup | Header | Title | Body padding | Bottom row padding |
|---|---|---|---|---|
| Room info | min 64 · 12 / 12 / 12 / 24 → 1023 and below 8 / 12 / 12 / 24 → mobile 8 / 8 / 12 / 16 | 22 / 30 / 600 (1023 and below 18 / 26) | photos on the left 24 · info on the right 24 (mobile 16) | 16 / 24 → 1023 and below 12 / 24 / 24 → mobile 12 / 16 / 24 |
| Barcode · Cancel · Itinerary | 64 · 12 / 12 / 12 / 24 → 1023 and below 56 · 8 / 8 / 8 / 24 → mobile left 16 | 18 / 26 / 600 | 24 (mobile 16 · barcode bottom 24) | Cancel: 16 / 24 / 24 (mobile 12 / 16 / 24) |
| Edit | 16 / 12 / 16 / 24 (mobile 12 / 8 / 12 / 16) | 22 / 30 / 600 (mobile 18 / 26) + helper 14 / 20 · text-secondary | 24 (mobile 16) | 16 / 24 / 24 (mobile 12 / 16 / 24) |

- Line 1 border-default below the header · above the bottom row
- The edit popup has no handle (not in the CSS)

**Room info popup (`.rmodal`) — Room only rooms**

- PC: photos on the left │ info on the right 400 · the right side has a bg-subtle background · vertical line between · each side scrolls separately
- Opening: from the center 0.98× → 1× · 0.3 s
- Photos
  - Large photo 4 : 3 · radius 12 · one photo at a time
  - Left/right arrows round 32 (white · shadow-sm · icon 16 · 16 from the sides)
  - "n / N" at 16 from the bottom right · padding 4 / 12 · `#161b25` · white 12 / 16 / 500
  - Thumbnail row: 72 × 54 · radius 8 · gap 8 · top 12 · 60% opacity → current photo 100% + inner 2 purple-700 border
  - With only 1 photo, the arrows · thumbnails · counter are hidden
- Info (24 between sections · 12 inside a section)
  - Section name (`Description` · `Information`): 12 / 16 / 600 · uppercase · tracking 0.08em · text-tertiary
  - Overline above the header: same text style · purple (gray types text-tertiary)
  - Description 15 / 24 · text-primary
  - Info table: border · radius 12 · white background · row padding 12 / 16 · 14 / 20 · label text-secondary · value 600 on the right · lines between rows
  - Policy / Guide / Facilities chips: height 32 · horizontal padding 12 · radius 999 · border-default · 14 / 20 / 500 → selected chip bg-inverse white 600 · gap 8
  - Box below the chips: padding 20 · border · radius 12 · white · title 16 / 24 / 600 · text 14 / 22 · text-secondary
  - Free cancellation box: padding 12 / 16 · radius 8 · `#edf9ef` · title 600 `#007433` + icon 16 · text 14 / 20 · text-primary
  - Facilities: category title 14 / 20 / 600 · tags height 32 · horizontal padding 12 · radius 8 · bg-muted · text-secondary 14 / 20 / 500 · gap 8
- Bottom row: MEMBER RATE + price number 20 / 28 · on the right [Booking →] height 56 · horizontal padding 24 · min width 240 · radius 12 · 16 / 24 / 600 · chevron 16
  - 1023 and below: button height 48 · horizontal padding 20 · no min width
  - Sold out: button text `Sold out` · `#e3e6ec` background · `#a0a5af` text · not clickable
- 1023 and below: single column · photos on a white background with padding 16 / 24 (mobile 16) · photos 72% wide (mobile 86%) swiped horizontally · radius 8 · no arrows · no thumbnails
- Package rooms keep using the old popup (with ticket selection) — "Not in this scope"

**Barcode popup (`.mbbc`)**

- Opening: PC rises from 8 below 0.26 s · 1023 and below slides up as a sheet
- 16 between body rows
  - Product group (centered): product 13 / 20 · text-secondary → ticket name 18 / 26 / 600 → `Valid : …` 13 / 20 · text-tertiary
  - Barcode card: padding 24 / 20 / 16 · border · radius 16 · barcode height 96 · number 16 / 24 / 600 · tracking 0.08em · centered · top 12
  - Notice: padding 12 / 16 · radius 12 · bg-subtle · icon 16 + 14 / 20 · text-secondary
  - Paging: ‹ round 40 (border-strong · icon 24 · disabled 40% opacity) · `n / N` (min width 48 · 14 / 20 · current number 600) · › · gap 16 · finger swipe also moves
- `Mark as used on-site (prototype only)` text link (12 / 16 · underline) — "Prototype only — do not build"

**Itinerary popup (`.mbbc.mbit`)**

- PC: itinerary on the left │ 360 on the right (Included · Not included) · gap 16 · 1023 and below single column
- Itinerary box · included box: border · radius 16 · padding 20 (mobile 16)
- Box header: 15 / 24 + text link on the right 14 / 20 / 600 · purple ([Expand] / [Collapse])
- For the timeline, see 3.28
- Included · Not included: title 16 / 24 / 600 · items 14 / 20 · gap 8 · excluded × `#d02b31` · up to 3 shown, then [Show all] (CHANGELOG 12-03)

**Edit popup (`.my-modal.mbm`) — guest · buyer · tour booking info · travelers**

- **One field per row** · 16 between fields · 20 between group labels
- Fields in the stay guest · ticket buyer popups = same fields and order as the booking · purchase screens (nationality select → three name fields → email + helper 12 / 16 text-tertiary → mobile country code + number)
  - Exceptions: phone country code 136 (mobile 112) + number · messenger app + ID — side by side · gap 8
- Label 14 / 20 / 600 · 8 below
- Input: height 48 · horizontal padding 16 · border-strong · radius 12 · 16 / 24
  - Focus: border `#8b4bc1` + inner 1 (looks like 2 in total)
  - Invalid: border `#d02b31` + inner 1
  - Select: chevron 16 (`#7b808b`) at 16 from the right · right padding 40
  - Multi-line field: min height 96 · padding 12 / 16
- Person card (`.trb-card`): padding 20 (mobile 16) · border · radius 16 · 16 between cards · title 16 / 24 (name 600) · lead badge (height 24 · horizontal padding 8 · radius 4 · purple-100 · purple 12 / 16 / 600)
- Messenger helper: 12 / 16 · text-tertiary · top 8
- [+ Add] button: height 48 · dashed border-strong · radius 12 · purple 16 / 24 / 600 · hover purple-50 + purple-700 border
- Bottom button row: right aligned · gap 8 · [Close] white (border-strong) / [Save] **bg-inverse black** (hover purple-700) — same color as the primary button of the cancel popup
- Opening: 1023 and below slides up from the bottom 0.44 s `cubic-bezier(.32,.72,0,1)` · PC floats up from 8 below 0.26 s · dim 0.2 s
  - Buttons: min width 120 · height 48 · horizontal padding 20 · radius 12 · 16 / 24 / 600
  - Mobile: the two buttons share the width equally

**Cancel popup (`.mbbc.mbcx`)**

- 16 between body rows
  - Notice 14 / 20 · text-secondary
  - Product row: photo 72 (radius 8) + overline 13 / 20 · name 16 / 24 / 600 · helper 13 / 20
  - Quantity rows (ticket · tour): group name 14 / 20 / 600 → rows (padding 12 / 16 · border · radius 12 · name 15 / 24 / 600 · unit price 13 / 20 · text-tertiary · ± round 32 (1023 and below 40) · quantity 16 / 24 / 600)
  - Amount box: padding 16 · radius 12 · bg-subtle · rows 14 / 20 (label text-secondary · amount 500) · 8 between rows
    - Refund total: top line · top 12 · label 16 / 24 / 600 · amount 18 / 26 / 600
  - Notice line: free = icon 16 + 14 / 20 / 500 · `#007433` / others = text-secondary · small notice 13 / 20 · text-tertiary
- 2 buttons at the bottom, equal width · gap 8 · height 48 · horizontal padding 20 · radius 12 · 16 / 24 / 600
  - [Keep booking]: white · border-strong · hover bg-subtle
  - [Cancel booking]: **bg-inverse** white text · hover purple-700 · disabled = border-default background · `#a0a5af` text
  - 0.97× while pressed
- For Ticket · Tour, after choosing the quantity, a confirmation popup with the same look opens once more (CHANGELOG 12-03)

### 3.27 Tour date · option · quantity

**Step groups**

- ① Date → ② Option → ③ Quantity · 24 between steps · 12 inside a step
- Step title 18 / 26 / 600 + helper after it 13 / 20 / 400 · text-tertiary
- On auto scroll, the top of the step stops 16 below the top nav + section tabs
- Notices (sold out · reset) appear directly above the step being scrolled to

**① Calendar (`.tcal`)**

- Box: padding 16 / 24 / 20 (mobile 12 / 12 / 16) · border · radius 16 · white · 12 between inner rows
- 48 between the two months · weekday row height 32 · 12 / 16 / 500 · text-tertiary
- Day cell: same as the home calendar cell (3.11) — height 44 · circle 44 · 14 / 20
- Available day: dot 4 at 6 below the number · purple-700
- Closed day: same dot · border-strong (gray)
- Selected day: no dot · selected day look is the same as 3.11
- Selected date summary 14 / 20 · text-secondary (date 600)
- Legend: 13 / 20 · dot 8 · closed notice at the right end (text-tertiary · on mobile the next line)
- PC · tablet two months · mobile one month (CHANGELOG 12-03)

**② Option row (`.topt`)**

- 8 between rows · one row: letter circle 32 │ name │ notice on the right · gap 12
- Padding 16 · border border-default · radius 12 · white
- Letter circle: 32 · bg-muted · text-secondary 14 / 20 / 600
- Name 16 / 24 / 600 · no price
- Selected row: border **2 purple-700** (padding reduced to 15 to keep the size) · letter circle purple-700 white text
- Unavailable (before choosing a date · sold out): bg-subtle · name text-tertiary · notice on the right 13 / 20 / 600 · text-tertiary
- Hover: border border-strong
- Mobile: the notice moves below the name

**③ Quantity box (`.passbox` · `.tqty`)**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Box padding | 4 / 24 / 8 | 4 / 20 / 8 | 0 / 16 / 4 |
| Header padding | 16 / 24 | 16 / 20 | 16 / 16 |
| ± buttons | round 32 | round 40 | round 40 |

- Box: border · radius 16 · white
- Header (`.tqty > .pass-h`): **purple-50 background** · bottom line purple-100 · top corners 15 · fills to the box edges
  - Selected date · option: 16 / 24 / 600 + helper 14 / 20 · text-secondary
  - Mobile: stacked vertically · gap 4
- Nothing selected yet: centered 14 / 20 · text-tertiary · 20 top/bottom
- Ticket type row: top line (no line on the row right below the header) · 12 top/bottom · `name │ amount │ − n +` · 1023 and below name takes the full top line
  - Name 15 / 24 / 600 · helper 13 / 20 · text-secondary
  - Amount 16 / 24 / 600
  - ± buttons: border-strong · white · icon 16 · hover purple-50 background + purple-200 border + purple-700 icon · disabled `#d1d4dc`
  - Quantity 16 / 24 / 600 · purple-700 · 700 when 1 or more
- Few seats left: 13 / 20 · `#b25e09` · 12 below

### 3.28 Vertical itinerary timeline

**Tour detail Itinerary (`.tl`)**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Grid | time 96 │ dot 24 │ content | time 80 │ dot 24 │ content | dot 24 │ content (time above the content) |
| Time text | 14 / 24 / 600 · text-primary | same | 13 / 20 / 500 · text-secondary |
| Photos | 120 × 90 | same | 96 × 72 |

- 12 between columns · 24 between steps
- Dot: 12 · border 2 purple-700 · white fill · the last step is filled purple-700 · top 6
- Connecting line: width 2 · border-default · from below the dot to the next dot
- Content: title 16 / 24 / 600 · place 14 / 20 · text-secondary (leading text 600 · text-primary) · gap 4
- Expanded content: 14 / 22 · text-secondary · top 4 · hidden before [Expand]
- Photos: radius 8 · gap 8 · horizontal scroll · click opens the photo viewer
- Departure point guide: title 14 / 20 / 600 · photo max width 320 · radius 8
- Header: option name 16 / 24 / 600 + helper 14 / 20 · text-secondary · [Expand] / [Collapse] text link on the right

**Itinerary popup timeline (`.mbit-*`)**

- Step header in one row: dot 12 │ time 96 │ title │ chevron 16 · gap 12 · min height 44 · 8 top/bottom
  - Time 14 / 20 / 600 · title 15 / 24 / 600 · chevron text-tertiary (180° when expanded · 0.24 s)
- Dot: same as Tour detail above (12 · border 2 · last one filled)
- Connecting line: width 2 · border-default · down from the center of the dot (left 5)
- Expanded content: indented 132 from the left (mobile 24) · 14 / 22 · text-secondary · bold text 600 · text-primary
- Customer-specified mark (`.mbit-mine`): height 20 · horizontal padding 6 · radius 4 · purple-100 · purple 12 / 16 / 600
- Departure point photo: max width 320 · radius 8 / thumbnails 96 × 72 · radius 8
- Mobile: dot 12 │ content │ chevron 16 · time (13 · text-secondary) above the title

### 3.29 Booking status badge · type label

**Status badge (`.mb-st`)**

- Height 24 · horizontal padding 8 · radius 4 · 12 / 16 / 600 · no wrapping

| Type | Look | Used for (prototype) |
|---|---|---|
| ok | background `#edf9ef` · text `#007433` | Confirmed · Paid |
| off | background bg-muted · text text-secondary | Cancelled · cards in the Cancelled tab · used / expired coupon status |
| part | white background · inner 1 border-strong border · text text-primary | Partly cancelled — ticket |
| wait | background purple-50 · text purple-700 | Pending |

- Badges on Past tab cards use the same colors as Upcoming · **only Cancelled tab cards are gray**

**Type label (`.mb-ty`)**

- Icon 16 + text · gap 4
- 12 / 16 / 600 · uppercase · tracking 0.08em · purple (text-brand)
- e.g. `STAY` · `TICKET` · `TOUR` (actual text follows the screen code)

### 3.30 Booking card · detail boxes

**List layout**

- Chips (`.mb-chip`, All · Stays · Tickets · Tours): same look as the 3.23 chips (height 32 · horizontal padding 12) · 24 below the chip row (mobile 16)
- List top/bottom: 24 / 64 · tablet bottom 48 · mobile 16 / 32
- Cards: PC 2 columns · gap 24 / tablet · mobile 1 column · gap 16 (mobile 12)

**Booking card (`.mb-bkc`)**

| Item | PC · Tablet | Mobile |
|---|---|---|
| Header padding | 16 / 20 | 12 / 16 |
| Body padding | 20 | 16 |
| Photo | 104 × 104 | 80 × 80 |
| Name | 18 / 26 / 600 | 16 / 24 |

- The whole card is a link to the detail · no amount row · no [View details] button
- Border 1 border-default · radius 16 · white · no shadow on PC · tablet
- **Mobile (767 and below): light shadow `0 2px 8px rgba(22,27,37,.08)`** (same value as the home card shadow-sm) to separate cards · 0.98× while pressed + shadow `0 1px 4px` (PO 12-03)
- Header: bottom line · type label + status badge on the left (gap 8) · booking number · booking date in two lines on the right (12 / 16 / 500 · text-tertiary)
  - Mobile: number · booking date move to the left of the row below
- Body: photo │ name group (vertically centered) · gap 12 / 16 (mobile 12)
  - Photo radius 8 · D-day badge (6 from the top left · height 20 · horizontal padding 6 · radius 4 · purple-700 · white 11 / 20 / 700)
  - Name group: small text above 13 / 20 · text-secondary → name → helper (plan 13 / 20 · text-secondary / ` +2 more` 13 / 20 / 600 · purple / tour option = letter box 20 (purple-100 · 12 / 16) + 14 / 20 / 600 · purple)
  - **The info rows span the full card width below the photo**: top line · top 12 · 4 between rows · icon 16 + 14 / 20 · text-secondary · bold values 600 · text-primary
- Hover (PC): moves up 4 · shadow `0 8px 24px rgba(22,27,37,.16)` · border border-strong · name purple-700 · 0.2 s
- While pressed: border border-strong
- Cancelled tab cards: photo grayscale + 70% opacity
- Empty list: padding 48 / 24 · border · radius 16 · centered · icon 32 · title 18 / 26 / 600 · text 15 / 24 (1023 and below 14 / 22) · button top 16

**Detail layout**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Grid | content + right 362 · gap 24 | content + 280 | single column · gap 12 |
| Right box | follows (top = top nav + 24) | same | not sticky · at the very bottom |
| Bottom margin | 64 | 48 | 32 |

- 16 between left boxes (mobile 12)
- On mobile the cancellation policy box moves into the content (Stay = above Stay details · Ticket = above Your tickets · Tour = below the itinerary banner) · the payment box goes to the very bottom — CHANGELOG 12-03

**Detail box (`.mb-box`)**

- Border · radius 16 · white · padding 24 (tablet 20 · mobile 16)
- Box title 22 / 30 / 600 (1023 and below 18 / 26) · 16 below · count after the title 500 · text-tertiary
- Summary box: badge row (gap 8) → number row (top 16 · top line + 16 · gap 4 / 24 (mobile 12 / 24) · label 12 / 16 / 500 · text-tertiary · value 14 / 20 / 600)
- Product box (`.mb-prod`): padding 16 · photo 160 × 120 → tablet photo on top (full width × 180) → mobile horizontal again (88 × 88 · padding 12)
  - Product link (`.mb-lk`): 14 / 20 / 600 · purple · hover purple-800 underline
  - Info chip (`.mb-spec`): min height 24 · padding 2 / 8 · radius 4 · bg-muted · 12 / 16 / 500 · text-secondary
- Two date columns (`.mb-when`): gap 16 · label 12 / 16 / 600 · uppercase · text-tertiary · value 18 / 26 / 600 (tablet 16 / 24 · mobile 15 / 22)

**Label–value list (`.mb-kv`)**

- Label column 160 (tablet 120) · rows 12 top/bottom · bottom line per row (no space above the first row · below the last row)
- 15 / 24 (1023 and below 14 / 22) · label text-secondary · value 600
- Helper row 13 / 20 · text-tertiary · links purple
- Mobile: label above · value below (top 2)

**Gray notice (`.mb-note`)**: top 16 · padding 12 / 16 · radius 12 · bg-subtle · icon 16 + 14 / 20 · text-secondary

**Cancel row (`.mb-cxl-row`)**

- Top 16 · top line + 16 · text on the left · [Cancel] button on the right · gap 16
- Text 14 / 20 · text-secondary
- Free cancellation text (`.mb-okt`): **green `#007433` · 500** — same for Stay · Ticket · Tour
- Mobile: stacked vertically and the button is full width

**Itinerary banner (`.mb-itin`)** — Tour detail

- The whole box is a button · padding 16 / 20 (mobile 14 / 16) · border purple-200 · purple-50 background
- Calendar icon 24 · title `View itinerary` 16 / 24 / 600 · purple · helper 13 / 20 · text-secondary · chevron 20 on the right · purple-700
- Hover: border purple-700 · chevron moves 2 right
- Position: below the product box · above Booking info

**Other components inside boxes**

- Button (`.mb-btn`): height 40 · horizontal padding 16 · radius 8 · border-strong · white · 14 / 20 / 600 · hover bg-subtle + text-tertiary border · 0.97× while pressed
  - Dark button (`.mb-btn-d`, [Show barcode]): bg-inverse white text · hover purple-700
- Coupon row (`.mb-cp`): padding 16 · border · radius 12 · name 16 / 24 / 600 · two helper lines 13 / 20 · text-secondary (number / `Valid : start – end`) · used coupon bg-subtle + name text-tertiary · on mobile the button is full width
  - Group header: 14 / 20 / 600 + right side 12 / 16 / 500 · text-tertiary
  - No coupons: padding 24 / 16 · radius 12 · bg-subtle · 14 / 20 · text-tertiary
- Person card (`.mb-psn`): border · radius 12 · padding 16 · name 16 / 24 / 600 · role 12 / 16 / 500 · text-tertiary · lead = badge (height 24 · purple-100 · purple 600)
  - Items in 2 columns (1023 and below 1 column) · gap 8 / 24 · label column 96 · 14 / 20 · label text-tertiary · value 600
- Change history (`.mb-hist`): rows 12 top/bottom · top line between rows · date 12 / 16 / 500 · text-tertiary · content 14 / 20
- Notice text (`.mb-notice`): 15 / 24 · text-secondary · first line 16 / 24 / 600 · text-primary

### 3.31 Cancellation policy box · payment box

Placed on the right of the My bookings detail (on mobile, the 3.30 position rule applies). The frame is the same as the detail box (`.mb-box`).

**Cancellation policy box (`.mb-pol`)**

- 12 below the title
- Row: icon 16 + 14 / 20 · text-secondary · gap 4 · 4 between rows
- Free cancellation row: **green `#007433` · 500** (for Tour the first row is always green — CHANGELOG 12-03)
- Non-refundable row: text-primary · 600

**Payment box (`.mb-pay`)**

- Row: 15 / 24 (1023 and below 14 / 22) · label text-secondary · amount 500 on the right · 8 between rows
- Group (per product): 16 between groups · group title 14 / 20 / 600 · 8 below · rows inside a group 14 / 20 · 4 between rows
- Total: top 16 · top line + 16 · "Total" 16 / 24 / 600 · amount 20 / 28 / 600 (1023 and below 18 / 26)
- Refund row: label and amount both `#d02b31` · emphasized text inside the row also `#d02b31`
- Actual paid amount row: label 600 · text-primary · amount 600
- Payment method: top 16 · 13 / 20 · text-tertiary

### 3.32 Guide button · stacking order for the new screens

**Guide button (`.ifab`)**

| Item | PC | Tablet | Mobile |
|---|---|---|---|
| Shape | `i Guide` pill · left 16 / right 20 | round 48 · i icon 24 | same |
| Position (right · bottom) | 40 · 32 | 24 · 24 | 16 · 16 |

- bg-inverse background · height 48 · shadow `0 4px 16px rgba(22,27,37,.12)` · text 16 / 24 / 600
- Hover: moves up 2 · shadow `0 8px 24px rgba(22,27,37,.24)` · 0.95× while pressed
- On screens with a bottom bar it moves up to 96 from the bottom

**Stacking order for the new screens** (added to the 6.2 table · a larger number is on top)

| Value | Target |
|---|---|
| 1400 / 1390 | Room info popup (box / dim) |
| 1300 / 1290 | Side panel (panel / dim) |
| 1210 | Ticket · Tour bottom bar |
| 1205 / 1200 | Cart sheet (sheet / dim) |
| 1200 / 1190 | Filter sheet · sort sheet · Resort Map popup (box / dim) |
| 1150 / 1140 | Mobile search edit panel (panel / dim) |
| 1000 | Barcode · itinerary · edit · cancel popups (dim and box are one block) |
| 400 | Photo viewer (`styles.css`) |
| 60 | PC search results search band |
| 55 | Mobile stay bottom booking bar |
| 50 | Mobile search summary bar |
| 45 | Mobile filter row |
| 40 | Section tab bar · sort dropdown list |

---

**Values changed from v1.0**

| v1.0 location | v1.0 value | Current prototype | Source |
|---|---|---|---|
| Ch.5 Price | `140,800 KRW` (number first) | **`KRW 140,800`** (currency first) · starting price `KRW 250,000 ~` · unit `KRW 250,000 ~ / 1 night` · `/ ticket` · `/ person` | app.js `formatWon` · search card price group · CHANGELOG 12-02 |
| Ch.5 Starting price | `FROM 46,560 KRW ~` | Card label is `MEMBER RATE` · price same as above | CHANGELOG 12-02 |
| 3.14 FAQ header | Small "FAQ" label 12 / 700 | **Removed** — title (`How can we help you?`) + search box only · the `.fq2-kicker` rule remains only in the CSS | app.js FAQ screen · CHANGELOG 12-01 |
| 3.14 (added) | No notice header | Notice list · detail also use the same dark purple band · top 40 / bottom 44 (mobile 28 / 30) · subtitle 15 / 22 / 500 white 78% · no search box · no small label | `.nt2-hero` · CHANGELOG 12-01 |
| 3.15 Notice list row | padding 18 / 4 · bottom line per row | Inside a rounded white box (radius 16 · border) · row padding 20 / 24 (mobile 16) · lines only **between** rows · title 16 / 24 / 600 (mobile 15 / 22) · date 13 | `.nt2-row` |
| 3.15 (added) Notice detail | None | Inside a white box · header padding 28 / 32 / 20 · title 24 / 32 / 700 (mobile 19 / 27) · body padding 28 / 32 / 32 · 16 / 28 (mobile 15 / 26) | `.nt2-head` · `.nt2-body` |
| 3.12 Common popup dim | `rgba(10,12,20,.55)` | New popups use `rgba(22,27,37,.45)` (terms · notice · dialog · payment processing unchanged) | 3.26 |
| 3.12 Popup shadow | `0 20px 60px rgba(0,0,0,.28)` | New popups use shadow-lg `0 8px 32px rgba(22,27,37,.16)` | 3.26 |
| 3.12 Close button | round 40 · white bg · border | New popups: 40 · **no border** · hover bg-muted | 3.26 |
| 1.3 · 3.12 Bottom sheet top corners | Mobile date · guests · language 20 | New sheets (room info · barcode · itinerary · edit · cancel · cart) are **16** · filter sheet stays 20 | 3.22 · 3.26 |
| 3.12 Bottom sheet breakpoint | Mobile (767 and below) | New popups become sheets at **1023 and below** | 3.26 |
| 3.2 Inputs (edit popup) | Label 13 / 20 / 600 · text 15 · invalid `#e5484d` | Label **14 / 20 / 600** · text **16 / 24** · invalid **`#d02b31`** · focus uses the same purple (border 1 + inner 1) | `.mbm .bk-*` |
| 3.8 Badge on photo | purple-700 bg · white text | Search result cards use **purple-100 bg · purple-700 text** (home cards unchanged) | `.lc-badge` |
| 3.8 Type badge | 11 / 16 / 600 · padding 1 / 7 | Search result card tag: height 20 · horizontal padding 6 · 12 / 16 / 600 · purple-100 | `.lc-tag` |
| 3.8 Status badge | 12 / 600 · padding 4 / 10 · Confirmed = purple-100 | My bookings: height 24 · horizontal padding 8 · Confirmed (ok) = **green** · Pending = **purple-50 · purple-700** (booking done screen badge `.bk-badge` unchanged) | 3.29 |
| 3.9 Chips | horizontal padding 14 | New chips (search filters · room info · My bookings) use **horizontal padding 12** · line height 20 (home chips stay 14) | `.sr-chip` · `.rm-chip` · `.mb-chip` |
| 3.7 Free cancellation · non-refundable colors | `#ecfdf5`/`#047857` · `#fef2f2`/`#b91c1c` | New screens use green `#edf9ef`/`#007433` · red `#fff2f0`/`#d02b31` (summary box on booking · payment screens unchanged) | 3.16 |
| 3.13 Bottom fixed bar | 767 and below only | Ticket · Tour detail bottom bar at **1023 and below** (tablet included) · shadow `.06` | 3.22 |
| 1.5 Breakpoints | 768–1279 shows nav icons only | Search cards · Stay Overview change once more at **1279 and below** (card photo 240 · price in the row below / booking box 300) | 3.22 · 3.23 |
| 2.2 Mobile ≡ button | ≡ text button | Filled menu icon 24 (`assets/d3/ic/fill_menu.png`) · 1023 and below | `.m-nav-btn` |
| 6.2 Floating Guide button | (no look values) | Black round 48 + i · PC `i Guide` (3.32) | `.ifab-btn` |

---

**Results checked at the draft stage**

- Home card · large tile prices were also changed to `KRW 46,560 ~` (currency first) (Front v0.8.160).
- Card hover shadow: the My bookings card `0 8px 24px rgba(22,27,37,.16)` is the same as the card value in the design draft. The difference from the home card (`.14`) is small, so it is kept as is.
- The cancellation policy box at the top of Tour Policy (`.tk-cx`) has the same look as the free cancellation box of the room info popup (`.rm-callout`) — padding 12 / 16 · radius 8 · `#edf9ef` · title 600 `#007433` · text 14 / 20.
- The included check icon in the itinerary popup is a green image icon (`fillgreen_check`), the same color as `#007433`.

---

## 4. Icons · images

### 4.1 Line icons (SVG)

- Stroke 1.5 · round caps · size 16–24 · color follows the text color
- Top nav submenu rows: bed · hotel · ticket · ski · wave (water) · bus · car · speech bubble · map · question mark · info (i) · person · log out · calendar · right chevron (›)
- Booking screens: ticket · clock · check (done circle 56 · light purple bg purple check) · back (‹)
- Shuttle Bus: location pin · map · clock (instead of emoji)
- Customer Service: speech bubble · mail · WhatsApp · KakaoTalk · question mark (FAQ shortcut)
- The SVG paths are in `GNB_IC` and in each screen's code in the prototype `front/app.js`.

### 4.2 Image icons (PNG · `front/assets/d/`)

| File | Used for |
|---|---|
| `ic-globe.png` | Language button |
| `ic-cal.png` · `ic-users.png` | Search field date · guests |
| `ic-tab-stay.png` · `ic-bookings.png` · `ic-tab-ticket.png` | Home search tabs Stays · Tickets · Tours |
| `icon-fill_bed-sm.png` · `icon-fill_area-sm.png` · `icon-fill_users-sm.png` · `icon-fill_ticket-sm.png` | Card info chips / lines (14) |
| `logo.svg` | Logo |

### 4.3 Photos

- Card · tile · summary box photos are **shown cover-fit and cropped** (aspect ratio kept)
- When there is no photo: bg-muted background + "No Image" 12

---

## 5. Notation rules

| Item | Rule | Example |
|---|---|---|
| Price | `KRW` + one space + number (comma every three digits) — currency moved to the front in v1.1 | `KRW 140,800` |
| Lowest price | ` ~` after the price · label `MEMBER RATE` above (home large tiles keep the "FROM" label) | `KRW 46,560 ~` |
| Unit | `/ unit` after the price (stay total for the selected nights · ticket · join-in tour · private tour vehicle) | `/ 2 nights` · `/ ticket` · `/ person` · `/ vehicle` |
| Ticket validity period | `YYYY.MM.DD – YYYY.MM.DD` | `2026.12.01 – 2027.03.31` |
| My bookings date | Design draft notation (this screen only) | `Dec 7, 2026` · `Sat, Dec 12, 2026` |
| Date (short) | `MM.DD(weekday)` · weekday in the screen language | `12.07(Mon)` |
| Date (with year) | `YYYY.MM.DD(weekday)` | `2026.12.07(Mon)` |
| Period | start – end · nights | `12.07(Mon) – 12.08(Tue) · 1 night` |
| Notice date | `YYYY.MM.DD` | `2026.10.26` |
| Beds | count + type (no "bed" in English) · multiple types separated by commas | `2 Twin` · `1 King, 1 Sofa bed` |
| Required field | red `*` after the label | `Email*` |
| Optional field | no mark | `Middle name` |
| English name | Latin letters · space · `'` · `-` only | `Gildong` |

---

## 6. Motion · stacking order

### 6.1 Motion

| Target | Motion |
|---|---|
| Menu / select chevron | rotates 180° when opened · 0.25 s · `cubic-bezier(.22,1,.36,1)` |
| Purple line under the open menu | slides when moving between menus · 0.28 s |
| Vertical card hover | moves up 4 · 0.2 s · photo 1.05× 0.4 s |
| Large tile hover | photo 1.05× 0.4 s |
| Payment processing | spinner one turn per 0.8 s, repeated |

### 6.2 Stacking order

A larger number is on top. These are the prototype's `z-index` values.

| Value | Target |
|---|---|
| 10000 | Map / shuttle screen while a map or shuttle popup is open (covers the whole screen · see ③ 8.7) |
| 9999 | Payment processing |
| 9500 / 9501 | Dialog (dim / box) |
| 9000 / 9001 | Notice popup · change password popup · FAQ category bottom sheet (dim / box) |
| 2000 | Terms popup |
| 1200 | Search box while the date/guest picker is open |
| 1090 / 1100 | Mobile language bottom sheet (dim / sheet) |
| 1001 / 1002 | Mobile menu drawer / top nav while the drawer is open |
| 149 / 150 | Floating "Guide" button (dim when expanded / button) — hidden on booking · purchase · payment screens |
| 100 | Top nav (sticky) · full-screen date picker · guest bottom sheet (dim 90) |
| 80 | Mobile bottom fixed bar |
| 60 | Top nav submenu box · language dropdown |
| 40 | PC date dropdown · guest dropdown box |

---

## Change history

| Version | Date | Changes |
|---|---|---|
| v1.1 | 2026-12-03 | Based on Front v0.8.162. Added 3.16–3.32 (components for Search results · Stay detail · Room info popup · Ticket detail · Tour detail · My bookings) · "Values changed from v1.0" table · 3.14 FAQ small label removed · notice header · 3.15 notice list · detail · Ch.5 `KRW` first · unit · ticket validity period · My bookings date |
| v1.0 | 2026-11-30 | First version (based on Front v0.8.130) |
