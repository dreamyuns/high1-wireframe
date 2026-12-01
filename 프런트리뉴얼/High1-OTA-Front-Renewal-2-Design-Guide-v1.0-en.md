# High1 OTA — Front Design Renewal ② Design Guide v1.0

- Document version: v1.0 (2026-11-30)
- Prototype baseline: Front **v0.8.130** · Resort Map v1.1 · Shuttle Bus v7
- Prototype URL: https://high1-prototype.netlify.app/front/
- Source of values: prototype stylesheet `front/design-d.css` (design variables taken from the designer's home draft)
- Related documents
  - ① Change Summary — `High1-OTA-Front-Renewal-1-Change-Summary-v1.0-en.md`
  - ③ Screen Spec — `High1-OTA-Front-Renewal-3-Screen-Spec-v1.0-en.md`

---

## 0. How to read this document

This document lists the **design rules and components** shared by all renewed screens.

- Ch.1 Foundations: color · type · radius · shadow · breakpoints
- Ch.2 Layout: top navigation · content width · footer
- Ch.3 Components: buttons · inputs · checkboxes · step indicator · summary box · badges · chips · cards · popups · mobile bottom bar, etc.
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
- FAQ: top 48 / bottom 56 (mobile 32 / 36) · small label "FAQ" 12 / 700 · tracking 0.12em · purple-light · title 32 / 40 / 800 · white search box below (height ~56 · radius 14 · shadow)
- Customer Service: card header · round icon 56 (white 10% bg · white 25% border) · title 30 / 38 / 800 (mobile 24 / 32) · subtitle 13 / 600 white 75%
- Resort Map · Shuttle Bus: top 40 / bottom 44 (mobile 28 / 30) · title 30 / 38 / 800 (mobile 24 / 32) · subtitle 15 / 22 white 78%

### 3.15 Lists · accordions

**FAQ question accordion**: white box radius 16 · question row padding 20 / 24 (mobile 16) · question 16 / 24 / 600 (mobile 15 / 22) · chevron 20 on the right · when open, question turns purple + chevron 180° · answer 15 / 26 text-secondary · top border between rows
**FAQ category card**: radius 14 · padding 18 / 20 · name 15 / 22 / 600 · question count 13 below · › on the right · PC 3 columns · tablet/mobile 2 columns (no › on mobile)
**Notice list row**: padding 18 / 4 · title 16 / 24 / 600 · date 13 below · › on the right · bottom line per row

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
| Price | comma every three digits + one space + `KRW` | `140,800 KRW` |
| Starting price | Cards · tiles: label above ("FROM", "PACKAGE FROM", etc.) + number + `KRW ~` | `FROM 46,560 KRW ~` |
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
| v1.0 | 2026-11-30 | First version (based on Front v0.8.130) |
