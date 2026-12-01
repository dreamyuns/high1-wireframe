# High1 OTA — Info Menu Development Spec v1.1 (CS Center · Resort Map · Shuttle Bus · FAQ · Notice · Floating Guide)

| Item | Detail |
|---|---|
| Version · Date | v1.1 · 2026-11-05 |
| Audience | Development team (Reotrip) |
| Scope | Front (PC · mobile) Info menu and its 5 screens · floating guide button · language selector · Admin Screen Mgmt > Shuttle Guide (timetable upload) |
| Supersedes | `reference/High1-OTA-Shuttle-Bus-Spec-v1.0.md` · `reference/High1_ResortMap_Spec_v1.0_EN.md` (2026-08-12) → **replaced by this document** |
| Prototype baseline | Admin v0.7.74 · PC v0.8.86 · Mobile v0.8.16 · Shuttle page v6 |

**Prototype links**

| Screen | URL |
|---|---|
| PC CS Center | https://high1-prototype.netlify.app/front/#/info/cs |
| PC Resort Map | https://high1-prototype.netlify.app/front/#/info/resort-map |
| PC Shuttle Bus | https://high1-prototype.netlify.app/front/#/info/shuttle-bus |
| PC Notice | https://high1-prototype.netlify.app/front/#/info/notices |
| Mobile | https://high1-prototype.netlify.app/mobile/ (top-right menu > Info) |
| Admin Shuttle Guide | https://high1-prototype.netlify.app/admin/#/shuttle |
| Shuttle page standalone (fixed time for demo) | https://high1-prototype.netlify.app/shuttle-prototype/index.html?now=14:05 |

> The prototype defines function and behavior. PC and mobile have **identical functions**; only the layout differs.
> The prototype's language selector includes **Korean** for internal review only. **The live site has no Korean** (English · 简体中文 · 繁體中文).

---

## 1. What changes

| # | Change | Summary |
|---|---|---|
| 1 | New GNB `Info` menu | Moves CS Center · FAQ · Notice out of My Page and adds Resort Map · Shuttle Bus into one menu |
| 2 | My Page cleanup | Remove FAQ · CS Center (· Notice) from My Page |
| 3 | Resort Map · Shuttle Bus | Open as **pages inside the site** (GNB kept, same tab). Language follows the site language |
| 4 | Shuttle departure times | After From and To are selected, show the upcoming and following departure per route (Korea time) · **[View full timetable] popup (added in v1.1)** |
| 5 | Admin Shuttle Guide | Screen Mgmt > Shuttle Guide — timetable Excel upload · download · visibility switch |
| 6 | Floating guide button | Bottom-right on every page → Resort Map · Shuttle Bus · FAQ (except booking/payment screens) |
| 7 | Language selector | English · 简体中文 · 繁體中文 |

---

## 2. Menu structure

### 2.1 GNB order

```
[Logo]  [Language]  Accommodation ▾  Ticket ▾  Tour ▾  Info ▾  Mypage ▾  [Sign in]
```

- `Info` sits **directly right of Tour**. Same hover dropdown as the other GNB menus.
- Mobile: `Info` accordion in the full menu (drawer), right after `Tour`.

### 2.2 Info sub-menu (same order on PC and mobile)

| Order | Label | Goes to | Live URL |
|---|---|---|---|
| 1 | CS Center | Customer service center | `/info/customer-center` |
| 2 | Resort Map | Resort map | `/info/resort-map` |
| 3 | Shuttle Bus | Shuttle bus guide | `/info/shuttle-bus` |
| 4 | FAQ | FAQ (existing screen, unchanged) | `/faq` |
| 5 | Notice | Notice list | `/info/notices` (detail `/info/notices/{id}`) |

- Menu labels are in English, like the other GNB menus.
- All are viewable **without login**.

### 2.3 What stays in My Page

| PC `Mypage ▾` | Mobile drawer |
|---|---|
| Profile · My Bookings · Log out | My Bookings · Profile |

### 2.4 URL change — redirects (required)

| Old URL | New URL |
|---|---|
| `/my-page/customer-center` | `/info/customer-center` |
| `/my-page/notices` | `/info/notices` |
| `/my-page/notices/{id}` (if exists) | `/info/notices/{id}` |

- Permanent (301). Visitors arriving at an old URL from external links, search results or bookmarks must land on the new screen.
- FAQ is already `/faq` — no change.

---

## 3. CS Center

Move the current live page `/my-page/customer-center` as is (no copy change).

| Element | EN copy |
|---|---|
| Title | Customer Service Center |
| Greeting | Hello, welcome to High1 CS Center. |
| Business days | Business Days: Mon ~ Fri |
| Holidays | Holidays: Closed weekends |
| Guide | If you have any questions, please contact us via email, WhatsApp, or KakaoTalk below. |
| Email | cs@high1global.com (mailto link) |
| WhatsApp | +82 10 3279 1687 |
| KakaoTalk | High1 CS |
| Bottom note | If email or WhatsApp is inconvenient, feel free to reach us via KakaoTalk. |

- 简体 · 繁體 copy: use the existing live translations.

---

## 4. Notice

### 4.1 Data — Admin Screen Mgmt > Notices (existing)

| Field | Description |
|---|---|
| title_en / title_zh | Title. EN required · ZH optional (falls back to EN) |
| body_en / body_zh | Body (rich text). EN required · ZH optional |
| published | Published flag |
| start / end | Publish start · end datetime (empty = no limit) |
| popup_enabled · target_pages · version | Popup settings — **out of scope** (popup is separate) |
| updated | Last modified (system) |

### 4.2 Display rules

- Show **live notices only**: `published = on` AND (no start or start passed) AND (no end or end not passed).
- Sort: publish start (or last modified if none), **newest first**.
- Language: 简体 · 繁體 screens use `title_zh` · `body_zh`, falling back to EN.

### 4.3 Screens

| Screen | Content |
|---|---|
| List `/info/notices` | Title "Notices" · subtitle "Check current HIGH1 announcements and service updates." · row = title + date (YYYY-MM-DD, publish start or last modified) · click row → detail · if none: "No notices yet." |
| Detail `/info/notices/{id}` | Title · date · body · [Back to list] · if the notice is not live, redirect to the list |

---

## 5. Resort Map

### 5.1 How it opens

- A page inside the site at `/info/resort-map`. **GNB (mobile: header · menu) stays; same tab.**
- **One** page scroll (no separate vertical scroll inside the map area). Site footer below.
- **Language follows the site language.** No separate language buttons inside the map.

### 5.2 Layout

1. Title "High1 Resort Full Map"
2. Map area (image base 1200×820): background illustration + absolutely positioned pins on the image (no map library)
3. Top-right card: category list (All · Hotel & Condo · Water World · Ski · Golf · Casino)
4. Info popup: on pin click — photo · name · road address · TEL · [Book Details] (accommodation only)
5. Zoom buttons (mobile only): [＋] / [−]

### 5.3 Data — 16 places

Fields: `id · cat · pin{l,t} · info{l,t} · name{en,zh,zht} · road{en,zh,zht} · tel` (lot address is not shown)

| id | Category | Pin (l,t) | Popup (l,t) | Name (EN) |
|---|---|---|---|---|
| hotel_main | hotelncondo | 792,471 | 792,471 | High1 Grand Hotel (Main Tower) |
| hotel_convetion | hotelncondo | 971,626 | 852,399 | High1 Grand Hotel (Convention Tower) |
| hotel_palace | hotelncondo | 108,264 | 108,264 | High1 Palace Hotel |
| condo_mountain | hotelncondo | 707,560 | 707,321 | Mountain Condo |
| condo_valley | hotelncondo | 457,574 | 451,331 | Valley Condo |
| condo_hill | hotelncondo | 595,631 | 591,388 | Hill Condo |
| cc | golf | 48,193 | 48,193 | High1 CC (Golf) |
| valley_top | ski | 317,151 | 317,151 | Valley Top |
| high1_top | ski | 516,80 | 516,80 | High1 Top |
| mountain_hub | ski | 701,226 | 701,226 | Mountain Hub |
| valley_hub | ski | 523,265 | 523,265 | Valley Hub |
| mountain_ski | ski | 754,407 | 754,407 | Mountain Ski House |
| valley_ski | ski | 546,500 | 546,500 | Valley Ski House |
| unamjeong | (none) | 950,491 | 779,245 | Unamjeong |
| waterworld | waterworld | 1030,536 | 878,290 | High1 Water World |
| casino | casino | 796,597 | 796,354 | Kangwon Land Casino |

- Full names and addresses (EN · 简体 · 繁體): use `PLACES` · `TABS` · `I18N` in the prototype `resort-map/index.html`.

### 5.4 Booking links (accommodation only)

| id | Link |
|---|---|
| condo_valley | `/accommodation/condominium?property=05%3A1401&variant=legacy` |
| condo_hill | `/accommodation/condominium?property=05%3A1701&variant=legacy` |
| condo_mountain | `/accommodation/condominium?property=05%3A1501&variant=legacy` |
| hotel_palace | `/accommodation/hotel?property=02%3A1201&variant=legacy` |
| hotel_convetion | `/accommodation/hotel?property=01%3A1301&variant=legacy` |
| hotel_main | none → no [Book Details] |

- Non-accommodation places (ski · golf · casino · Water World · Unamjeong) have no button.

### 5.5 Categories · colors

| Category | EN | Color |
|---|---|---|
| (all) | All | #cbd5e1 |
| hotelncondo | Hotel & Condo | #3b82f6 |
| waterworld | Water World | #22d3ee |
| ski | Ski | #a78bfa |
| golf | Golf | #f59e0b |
| casino | Casino | #f43f5e |

- Pin dot · label · category list share the same color. No greens (they clash with the map background).

### 5.6 Pins · popup · background

- **All**: the 6 accommodation places show name labels (category color background + white text); the other 10 show small dots → label on hover/click.
- **Category selected**: only that category's pins, as labels + background switches to the highlight image (`tab_hotelncondo.jpg` · `tab_waterworld.jpg` · `tab_ski.jpg` · `tab_golf.jpg` · `tab_casino.jpg`; default `fullmap.jpg`).
- Info popup: dims the map while open · close = X button + click outside the popup.
- Implementation notes: switch the background via JS `style.backgroundImage` (CSS attribute-selector switching fails to repaint in some Chromium builds) · scale with `zoom`, not `transform`.

### 5.7 Responsive

- **PC**: map scaled to fit the width (max 1×). Category card always expanded.
- **Mobile (≤700px)**: drag to pan + pinch zoom + [＋]/[−] (initial 0.85× · range 0.5–1.7×) · category card collapsed ("Menu ☰" → expanded with Menu · ✕) · info popup centered (12px side margins · max width 330px) · card and zoom buttons stay fixed while panning.

---

## 6. Shuttle Bus

### 6.1 How it opens

- A page inside the site at `/info/shuttle-bus`. GNB kept · same tab · one page scroll · site footer below.
- **Language follows the site language** (no language buttons on the page).
- Header: title "High1 Resort Shuttle Bus" · subtitle "Free circular shuttle · 3 routes · 11 stops".

### 6.2 Routes (3)

| # | id | Name (EN / 简体 / 繁體) | Color | Stop order |
|---|---|---|---|---|
| 1 | `palace` | Palace Circular / 宫殿循环 / 宮殿循環 | `#E0A400` | ms → mf → hp → cg → ww → hill → val → gh → cc → pal |
| 2 | `sabuk` | Sabuk Circular / 舍北循环 / 舍北循環 | `#D6006E` | ms → mf → hp → cg → ww → sb |
| 3 | `high1` | high1 Circular / high1循环 / high1循環 | `#7A2A8F` | ms → mf → hp → cg → ww → hill → val |

- Shared trunk: `ms → mf → hp → cg → ww`. Then Sabuk → `sb` / Palace · high1 → `hill → val` / Palace only `gh → cc → pal`.
- All routes are round-trip circulars.

### 6.3 Stops

| id | EN | 简体 | 繁體 | Note |
|---|---|---|---|---|
| ms | Mountain Ski House | 山地滑雪之家 | 山地滑雪之家 | |
| mf | Mountain Condo F | 山地公寓F栋 | 山地公寓F棟 | |
| hp | Hill Parking Lot | 山坡停车场 | 山坡停車場 | |
| cg | Casino & Grand Hotel | 赌场&大酒店 | 賭場&大酒店 | 2 boarding points |
| ww | Water World | 水上世界 | 水上世界 | |
| hill | Hill Condo | 山丘公寓 | 山丘公寓 | seasonal (when open) |
| val | Valley Condo | 溪谷公寓 | 溪谷公寓 | seasonal (when open) |
| gh | Gohan Station | 古汉站 | 古漢站 | 2 boarding points |
| cc | High1 CC (Golf) | High1高尔夫 | High1高爾夫 | 2 boarding points |
| pal | Palace Hotel | 宫殿酒店 | 宮殿酒店 | |
| sb | Sabuk Station | 舍北站 | 舍北站 | boarding point + station landmark |
| m650 | M650 Museum | — | — | **Timetable-only code** (Sabuk Circular, between ww and sb). Not on the route map or the From/To selects; used only in time calculation |

- `hill` · `val` show "＊ seasonal (when open)".

### 6.4 Boarding points · directions

| Stop | Boarding points | Direction (→ toward) |
|---|---|---|
| cg | 2 | (a) → mf · (b) → pal, sb, ww |
| gh | 2 | (a) → mf, cg · (b) → pal |
| cc | 2 | (a) → mf, cg, ww · (b) → pal |
| sb | 1 boarding + 1 landmark | boarding point + "Sabuk Station" landmark label |
| others | 1 | — |

- Boarding images: one per stop, `stops/{id}.jpg` (11 files, prototype `shuttle-prototype/stops/`).
- Translated label coordinates on the image (% of image width/height, top-left anchored) — `to` = toward, `plain` = name only:

```js
LABELS = {
  ms:[{x:18,y:45}], mf:[{x:33,y:40}], hp:[{x:56,y:21}],
  cg:[{x:61,y:37,to:["mf"]},{x:9,y:44,to:["pal","sb","ww"]}],
  ww:[{x:50,y:47}], hill:[{x:37,y:54}], val:[{x:38,y:48}],
  gh:[{x:52,y:27,to:["mf","cg"]},{x:42,y:60,to:["pal"]}],
  cc:[{x:52,y:30,to:["mf","cg","ww"]},{x:8,y:43,to:["pal"]}],
  pal:[{x:30,y:40}], sb:[{x:30,y:65},{x:72,y:73,plain:true}]
}
```

- Label style: background `#1f2a44`, white 15px text, second line 11px `#a9c7ff`, rounded, shadow, max width ~192px. Content = stop name + (`to`) "→ destinations" / (single) "Boarding point" / (`plain`) name only.

### 6.5 Layout

```
[Header]
▌Find your route
  Select From and To to see the next departure times.      ← hint (6.8)
  [From ▾]  →  [To ▾]
  Available routes  (1 Palace Circular) (3 high1 Circular)
[mobile only]  [ 🚏 Boarding & departure times ]            ← large button (6.9)
▌Route map & boarding location
  ┌ Route map (left) ───┐ ┌ Boarding card (right, PC) ─────────┐
  │ legend · vertical map│ │ stop name · EN name · route dots    │
  │                      │ │ [Departure table (6.7)]             │
  │                      │ │ [Boarding image + translated labels]│
  └──────────────────────┘ └─────────────────────────────────────┘
```

### 6.6 Route finder · route map

**Route finder**
- `From` · `To` selects (first option = "Select a stop"). A stop picked on one side is disabled on the other.
- Both selected: routes serving both stops shown as color chips under "Available routes" · if none, "No single route connects these stops. Transfer at Water World." · path highlighted on the map · boarding card = From stop.
- From only: boarding card = From stop (no highlight).

**Vertical route map (one SVG)**

| Value | Prototype |
|---|---|
| viewBox width | 410 |
| Row height · top padding | 58 · 34 |
| Route line X | sabuk 42 · palace 74 · high1 106 |
| Stop label X | 138 |
| Row order (top→bottom) | ms, mf, hp, cg, ww, sb, hill, val, gh, cc, pal |

- Lines: one colored vertical line per route (width 4). Each stop has one ring per serving route (r 6.5, white fill + route-color stroke).
- Stop labels: 15px · weight 600 (700 when selected) · click → that stop's boarding location.
- Path highlight (From + To): matched routes' From→To segment width 7 + filled rings · origin ring green (`#16a34a`) · destination ring red (`#dc2626`) · direction chevron per segment (∨/∧, `#111827` with white halo) · everything else dimmed (lines 0.16 · rings 0.22 · labels 0.34).
- Selected stop ring: dashed blue (`#2563eb`).

### 6.7 Departure times (timetable)

**Shown only when all of these hold**
1. A timetable is registered (section 7)
2. The admin visibility switch is on
3. Today (Korea time) is within the validity period (no start = immediate · no end = ongoing)
4. **Both From and To are selected**
5. The stop shown in the card (PC) / popup (mobile) is the **From stop** (hidden if another stop is clicked on the map, or Previous/Next is used on mobile)
6. At least one route connects the two stops

If any condition fails, **do not render the area at all** (no empty box, no message). Without a timetable, only the boarding map is shown.

**Position**: PC = in the boarding card below the stop name · route dots, above the image / mobile = same place in the stop popup.

**Table**

```
🕑 Departures to Casino & Grand Hotel
                          Next     Then
 (1) Palace Circular      14:26    14:46
 (2) Sabuk Circular       14:16    15:06
 (3) high1 Circular       14:36    14:56
 Korea time (KST) · Times may vary with traffic. ＊ seasonal (when open)
```

- One row **per route** that reaches the destination (route order 1·2·3). Columns = upcoming departure (`Next`) · following departure (`Then`).
- **Past times are not shown.** No countdown ("in 5 min" etc.).
- No following departure → `Then` shows "–". No departures left → both columns merged: "Service ended for today".
- If From or To is `hill` · `val`, append "＊ seasonal (when open)" to the footer.
- Time reference = **server's current Korea time (KST)**. Recalculate every minute while the page is open.

**Calculation rules**
1. The service day ends at **04:00**. Times before 04:00 (00:xx etc.) belong to the previous day's last trips (add 24 h when sorting/comparing). The service date before 04:00 is the previous day.
2. Per sheet (route · direction): take the segment from the From stop to the **first following occurrence** of the To stop. If the From stop appears again in between, skip that segment (handles loop sheets such as high1 Circular, where stops appear twice).
3. Per trip (row), use only trips with times in **both** the From and To cells (empty = trip does not stop there).
4. Merge departure times from all sheets of the same route, de-duplicate, sort → the first 2 at or after now.
5. Routes with no segment connecting the two stops produce no row.

**Examples (14:05, October 2026 timetable)**

| From → To | Result |
|---|---|
| Hill Parking Lot → Casino & Grand Hotel | Palace 14:26 / 14:46 · Sabuk 14:16 / 15:06 · high1 14:36 / 14:56 |
| Hill Parking Lot → Mountain Ski House | Palace 14:07 / 15:27 · Sabuk 14:30 / 14:50 · high1 14:21 / 15:11 |
| Water World → Sabuk Station (at 21:35) | Sabuk "Service ended for today" (night trips skip Water World) |

> Server API design is up to the development team. Example: `GET /api/shuttle/departures?from=hp&to=cg` → `[{route:"palace", times:["14:26","14:46"]}, …]` (computed with the server's current Korea time).

### 6.7.1 Full timetable popup (added in v1.1)

The departure table (6.7) shows only 2 times per route. The **full day's departures** from the From stop are shown in a popup.

**Button**
- Position: **bottom of the departure-time box** (6.7) — outlined pill button `[View full timetable ›]` (`tt_all`)
- Shown under **the same conditions as 6.7** (the button appears only when the departure-time box is shown). If From or To is missing, there is no button.

**Popup content**
- Title: `All departures: {From} → {To}` (`tt_all_h`)
- One line under the title: `Korea time (KST) · Grey = already departed · highlighted = next departure · Times may vary with traffic.` (`tt_kst` · `tt_legend` · `tt_vary`). If From or To is `hill` · `val`, append `＊ seasonal (when open)` (`cond`)
- Body: **only routes that reach the selected destination**, grouped in route order (1·2·3)
  - Route header: route number chip (route color) + route name
  - Below it a table: left = **hour** (`06`, `07` …) / right = departure times in that hour (e.g. `14:26 14:46`)
  - Hour order = **04:00 day boundary** (6.7 calculation rule 1) — the `00` hour comes last

```
 All departures: Hill Parking Lot → Casino & Grand Hotel  (at 14:05)  [×]
 Korea time (KST) · Grey = already departed · highlighted = next …
 (1) Palace Circular
   13 | 13:06                            ← grey (past)
   14 | [14:26] 14:46                    ← [ ] = highlighted (next departure)
   15 | …
 (2) Sabuk Circular
   …
```

**Calculation rules**
1. Per-route departure list = **same as 6.7 calculation rules 2 · 3 · 5** (segment detection · skip non-stopping trips · no row for unconnected routes). Merge the route's sheets, de-duplicate, sort. Rule 4's "first 2" is **not** applied (all times).
2. **Past times = grey** (earlier than the current Korea time). They are dimmed, not removed.
3. **Highlight = 1 per route** — the first departure at or after now. It **must equal** `Next` in the departure-time box (6.7).
4. If a route has no departures left, show `· Service ended for today` (`tt_end`) next to the route name; all its times are grey.
5. Time reference = server's current Korea time. **Recalculate every minute** while the popup is open (grey/highlight refresh).

**Open · close**
- **PC**: max width 600px · max height 620px (scrolls inside if longer) · background dimmed. Close = [×] · click outside · Esc.
  - In the prototype the shuttle screen is an iframe that grows to its content height, so the popup is placed **near the button**. In development it only needs to appear **within the visible viewport** (centered is fine).
- **Mobile**: **full-screen window**, opened from the button inside the stop popup (6.9). Closing it with [×]/Esc **returns to the stop popup** (the stop popup stays open).
- On open, scroll so the highlighted (next) departure is visible.
- No change to the admin screen or the Excel format — uses the existing timetable data (section 7).

> Server API design is up to the development team. Example: `GET /api/shuttle/timetable?from=hp&to=cg` → `[{route:"palace", times:["06:06", …]}, …]`. Grey/highlight can be computed on the server with Korea time, or the server time can be returned with the list and computed on screen.

### 6.8 Hint (under the route finder title)

- Copy: "Select From and To to see the next departure times."
- Position: directly under the "Find your route" title, above the selects (PC and mobile). Gray 13px.
- Shown when departure conditions 1–3 hold (timetable exists · visible · within period) and **at least one** of From/To is not yet selected. Hidden once both are selected.

### 6.9 Mobile behavior

- Mobile (≤760px) has no right-side boarding card; **only the route map** is shown. Hint above the map: "Tap a stop on the map to see its boarding location."; `›` at the end of each stop row.
- Tapping a stop opens a **centered popup**: content = same as the PC card (stop name · route dots · departure table · boarding image) · close = X + tap outside (+ESC) · bottom [‹ Previous stop] · `n / 11` · [Next stop ›] (route-map order, disabled at the ends) · background scroll locked while open · popup margin 8px · max width 560px · scrolls inside if long.
- When both From and To are selected, a **large centered button** appears below the route finder card (full width · 54px high · filled): "Boarding & departure times" when the timetable would be shown (6.7 conditions 1–3 + a connecting route), otherwise "View boarding location" → opens the From stop popup.

### 6.10 String table (shuttle)

| Key | EN | 简体 | 繁體 |
|---|---|---|---|
| title | High1 Resort Shuttle Bus | High1度假村循环巴士 | High1度假村循環巴士 |
| sub | Free circular shuttle · 3 routes · 11 stops | 免费循环巴士 · 3条线路 · 11个站点 | 免費循環巴士 · 3條線路 · 11個站點 |
| plan | Find your route | 查找您的线路 | 查找您的線路 |
| planhint | Select From and To to see the next departure times. | 选择出发站和到达站，即可查看即将发车的时间。 | 選擇出發站和到達站，即可查看即將發車的時間。 |
| from / to | From / To | 出发 / 到达 | 出發 / 到達 |
| placeholder | Select a stop | 请选择站点 | 請選擇站點 |
| avail | Available routes | 可乘线路 | 可乘線路 |
| none | No single route connects these stops. Transfer at Water World. | 没有直达线路，请在水上世界换乘。 | 沒有直達線路，請在水上世界換乘。 |
| routes | Route map & boarding location | 线路图与乘车位置 | 線路圖與乘車位置 |
| tapstop | Tap a stop on the map to see its boarding location. | 点击线路图上的站点查看乘车位置。 | 點擊線路圖上的站點查看乘車位置。 |
| cond | seasonal (when open) | 旺季经停（营业时） | 旺季經停（營業時） |
| boarding | Boarding point | 上车点 | 上車點 |
| viewboard | View boarding location | 查看乘车位置 | 查看乘車位置 |
| viewboard_tt | Boarding & departure times | 乘车位置及发车时间 | 乘車位置及發車時間 |
| tt_dep | Departures to {stop} | 前往{stop}的发车时间 | 前往{stop}的發車時間 |
| tt_next / tt_then | Next / Then | 即将发车 / 下一班 | 即將發車 / 下一班 |
| tt_kst | Korea time (KST) | 韩国时间(KST) | 韓國時間(KST) |
| tt_vary | Times may vary with traffic. | 时间可能因交通状况而变动。 | 時間可能因交通狀況而變動。 |
| tt_end | Service ended for today | 今日运营已结束 | 今日營運已結束 |
| tt_all (v1.1) | View full timetable | 查看全部时刻表 | 查看全部時刻表 |
| tt_all_h (v1.1) | All departures: {O} → {X} | 全部发车时间：{O} → {X} | 全部發車時間：{O} → {X} |
| tt_legend (v1.1) | Grey = already departed · highlighted = next departure | 灰色＝已发车 · 高亮＝即将发车 | 灰色＝已發車 · 醒目＝即將發車 |
| prev / next | Previous stop / Next stop | 上一站 / 下一站 | 上一站 / 下一站 |
| close | Close | 关闭 | 關閉 |

---

## 7. Admin — Screen Mgmt > Shuttle Guide

### 7.1 Menu

- LNB Screen Mgmt = Main Mgmt · Notices · FAQ Mgmt · **Shuttle Guide**.
- Scope = **shuttle timetable only**. Stop names, images and routes are not managed here.
- Registering a timetable is **optional**. Without one, the customer screen shows only the boarding map.

### 7.2 Principle — Excel is the source

- There is **no** cell-by-cell editing in the admin. To change: [Download timetable] → edit Excel → [Upload new Excel].
- Uploading **replaces the whole timetable**. Only one timetable at a time (no scheduled/next timetable).
- No delete button. Use the visibility switch to hide it from customers.

### 7.3 Layout

```
Shuttle Guide — Screen Mgmt > Shuttle Guide
┌ Shuttle timetable [status badge]                 [Download template] ┐
│ Customer visibility  [● ON]                                          │
│ Current timetable    file name                                       │
│ Validity             2026-10-14 ~ (no end date)                      │
│ Routes · trips       3 routes · 102 trips (sum of directions — per route)│
│ Uploaded             YYYY-MM-DD HH:MM · operator                     │
│ [Download timetable]  [Upload new Excel]                              │
│ (validation result area)                                              │
└──────────────────────────────────────────────────────────────────────┘
┌ Current timetable preview — 5 sheet tabs (row count) · table (empty = no stop) ┐
┌ Change history — datetime · operator · action · file ┐
```

| Item | Definition |
|---|---|
| Status badge | Shown to customers / Visibility OFF / Validity ended — hidden from customers / Before start — hidden from customers / No timetable (system, by Korea-time date) |
| Customer visibility | Switch with confirm dialog (on: "Show the shuttle timetable on the customer screen?" / off: "Hide the shuttle timetable from the customer screen? (The timetable stays.)"). OFF = timetable kept; only the departure area and hint are hidden on the customer screen. Disabled when no timetable |
| Current timetable | Uploaded Excel file name (read only) |
| Validity | Values from the Excel "적용기간" (validity) sheet. Empty → "(immediate)" · "(no end date)" |
| Routes · trips | Number of routes · total trips (rows) · trips per route (sum of directions) |
| Uploaded | Upload time · operator account (system) |
| Preview | Tab per sheet (sheet name + row count) → header of stop names · codes + trip table. Empty cell shown as "—" |
| Change history | Datetime (YYYY-MM-DD HH:MM) · operator · action (Upload (replace) / Visibility ON / Visibility OFF) · file name at that time. Newest first |

### 7.4 Upload flow

1. [Upload new Excel] → choose file (.xlsx)
2. **Validate** (7.6) → show result
   - **Any error blocks the upload**: red box "✖ N errors — cannot upload. Please fix the Excel and upload again." + error list (up to 50 + "and N more")
   - Pass: green box "✔ Validation passed — N route sheets · N trips · validity …" + warnings (if any, orange)
3. On pass, **always confirm**: "Replace the shuttle timetable with "{file name}"? / N route sheets · N trips / validity … / (N warnings — upload allowed) / The current timetable will be replaced by this file."
4. [OK] → save the replacement · history "Upload (replace)" · visibility switch **keeps its state** (first upload = ON) / [Cancel] → nothing changes ("Upload cancelled. The current timetable is unchanged.")

### 7.5 Excel format

[Download template] = empty form · [Download timetable] = same form filled with the current timetable (can be edited and re-uploaded as is).

| Sheet | Content |
|---|---|
| 작성안내 | How to fill in |
| 적용기간 | Column A item · **column B value** · column C note. Row 2 = start date, row 3 = end date (YYYY-MM-DD; empty = immediate · no end), row 4 source, row 5 remarks |
| 정류장코드 | Code · Korean · EN · note (reference) |
| `1_팰리스_정방향` | Mountain Ski House → Palace Hotel |
| `1_팰리스_역방향` | Palace Hotel → Mountain Ski House |
| `2_사북_정방향` | Mountain Ski House → Sabuk Station |
| `2_사북_역방향` | Sabuk Station → Mountain Ski House |
| `3_하이원_순환` | Mountain Ski House → Valley Condo → Mountain Ski House (one loop) |

**Route sheet structure** (routes are found by sheet name — do not rename)

| Row | Content |
|---|---|
| 1 | Title (reference) |
| 2 | Stop names (reference) |
| 3 | **Stop codes** (the system finds stops by these codes) |
| 4~ | One row per trip. Times `HH:MM` (24 h). **Empty = this trip does not stop there** |

Stop-code columns per sheet (current form)

| Sheet | Row 3 codes |
|---|---|
| 1_팰리스_정방향 | ms, mf, hp, cg, ww, hill, val, gh, cc, pal |
| 1_팰리스_역방향 | pal, cc, gh, val, hill, ww, cg, hp, mf, ms |
| 2_사북_정방향 | ms, mf, hp, cg, ww, m650, sb |
| 2_사북_역방향 | sb, m650, ww, cg, hp, mf, ms |
| 3_하이원_순환 | ms, mf, hp, cg, ww, hill, val, val, hill, ww, cg, hp, mf, ms |

- Time cells: text "06:00", Excel time values and date-time values are all read as `HH:MM`. Date cells accept text or Excel date values.
- Fully empty rows are ignored.

### 7.6 Validation rules

| Type | Rule | Message example |
|---|---|---|
| Error | One of the 5 route sheets missing | Sheet "2_사북_역방향" is missing. |
| Error | Fewer than 2 stop codes in row 3 | "…" row 3 has no stop codes. |
| Error | Unknown stop code | "…" row 3 col 4: unknown stop code "xx" |
| Error | Time format (`HH:MM`, 00–23 · 00–59) | "2_사북_정방향" row 11 col 3: invalid time "9시" (HH:MM) |
| Error | Row with only one time | "…" row 7: only one time (a trip needs 2+ stops). |
| Error | Times decrease within a row (before 04:00 = next day) | "2_사북_정방향" row 10: 09:50 after 11:30 — time order error |
| Error | "적용기간" sheet missing · date format error · end < start | Validity: end date is earlier than start date. |
| Error | Zero trips in total (empty form) | No trips at all — an empty form cannot be uploaded. To hide from customers, turn the visibility switch OFF. |
| Warning | Stop code not on the route map (m650) | Stop code "m650" (M650 Museum) is not on the shuttle map — it cannot be selected on the customer screen and is used for calculation only. |
| Warning | A sheet without trips (others have trips) | "…" has no trips. |

### 7.7 Data

```json
{
  "visible": true,
  "file_name": "shuttle_timetable_2026-10.xlsx",
  "uploaded_at": "2026-10-26T15:00:00+09:00",
  "uploaded_by": "admin",
  "valid_from": "2026-10-14",
  "valid_to": "",
  "sheets": [
    { "name": "1_팰리스_정방향", "route": "palace",
      "stops": ["ms","mf","hp","cg","ww","hill","val","gh","cc","pal"],
      "trips": [["06:00","06:02","06:06","06:08","","06:12","06:16","06:20","06:22","06:29"], "…"] }
  ]
}
```

- History: `[{ at, by, action: "Upload (replace)" | "Visibility ON" | "Visibility OFF", file }]`.
- Sheet → route: `1_*` = palace · `2_*` = sabuk · `3_*` = high1.
- Prototype demo data = October 2026 timetable (102 trips).

---

## 8. Floating guide button

### 8.1 Common (PC · mobile)

| Item | Spec |
|---|---|
| Position | Fixed at the bottom right. Always visible while scrolling |
| Default | **Navy (`#1a1f2e`) pill button** = compass icon + "Guide" (selected language) + `▴` — the text tells users there is a menu inside. Do not use purple (brand primary), so it stands apart from purple elements on the page |
| On tap | Three items expand upward — top to bottom **Resort Map → Shuttle Bus → FAQ**, then the button (turns into ✕) |
| Items | **Icon + text label** (label in the selected language) · tap → go to that page (same tab) + collapse |
| Close | ✕ button · click outside · ESC |
| While open | Dim the page behind (dark, 70% opacity) |
| Stacking | Modals/popups appear above it |
| First visit | On the **first visit only**, show it expanded for 3 seconds, then collapse automatically (no dim during this). Tapping within those 3 seconds works normally. Once per device (browser) |

| Item | Goes to | Label (EN / 简体 / 繁體) |
|---|---|---|
| (button) | — | Guide / 指南 / 指南 |
| Resort Map | `/info/resort-map` | Resort Map / 度假村地图 / 度假村地圖 |
| Shuttle Bus | `/info/shuttle-bus` | Shuttle Bus / 班车 / 班車 |
| FAQ | `/faq` | FAQ / FAQ / FAQ |

### 8.2 Hidden screens — booking & payment only

**Hide only on booking-information and payment screens; show everywhere else** (including completion · login · sign-up · cancellation · My Page).

| Domain | Hidden on | Prototype PC | Prototype mobile |
|---|---|---|---|
| Accommodation | Booking info · payment | `#/booking` · `#/payment` | `#/booking/…` · `#/payment/…` |
| Ticket | Checkout (order info · payment) | `#/ticket/checkout` | `#/ticket/checkout` |
| Tour | Booking info · payment | `#/tour/booking` · `#/tour/payment` | `#/tour/booking` · `#/tour/payment` |

### 8.3 Mobile rules

- Position: **20px** from the right edge of the mobile content column · **24px** from the bottom (+ device safe area). PC: 24px right · 24px bottom.
- **Float above any bottom-fixed area**: bottom offset = height of the fixed area attached to the screen bottom + 24px; it moves as the fixed area appears/disappears. Examples: bottom booking bar on detail screens, ticket cart bar, bottom buttons on completion screens.
- **Hide while a drawer, bottom sheet or modal is open.**

---

## 9. Language selector

| Item | Spec |
|---|---|
| Options | **English · 简体中文 · 繁體中文** (PC header select · mobile header select) |
| 繁體中文 | Traditional Chinese copy per the development team's translations |
| Map · shuttle | Follow the site language. No language buttons inside those pages. Changing the site language switches the open map/shuttle page immediately |
| Korean | Not on the live site (the prototype's Korean is for internal review) |

---

## 10. Acceptance criteria

1. GNB shows Info (right of Tour); its 5 items go to the right pages in order. Same in the mobile drawer.
2. My Page no longer has FAQ · CS Center.
3. Old URLs `/my-page/customer-center` · `/my-page/notices` redirect to the new ones.
4. CS Center copy matches the live site.
5. Notice: live only · newest first · EN fallback when ZH missing · back to list from detail.
6. Map · shuttle: GNB kept · same tab · one page scroll · site language followed (no separate language buttons).
7. Shuttle route map · route finder · path highlight · boarding location · translated labels work as in section 6 (EN · 简体 · 繁體).
8. Departure-time box: only with From + To selected and the From stop shown · 2 per route · no past times · no countdown · 04:00 day boundary · non-stopping trips excluded · "Service ended" shown · matches the 6.7 examples.
9. Hint and the mobile large button appear/disappear per their conditions.
10. Admin: files with errors cannot be uploaded · passing files require confirmation · cancel changes nothing · a downloaded file can be re-uploaded as is · visibility OFF hides the departure area and hint on the customer screen · history is recorded.
11. Floating: 3 items in order · hidden only on booking/payment · above bottom-fixed areas on mobile · hidden while drawer/sheet/modal is open.
12. PC and mobile functions are identical.
13. Full timetable popup (6.7.1): button only when the departure-time box is shown · only routes to the selected destination · hour rows · 04:00 day boundary (00 hour last) · past times grey · 1 highlight per route = the box's `Next` · "Service ended for today" when none left · PC within the visible viewport · mobile full-screen, returning to the stop popup on close · strings in 3 languages.

---

## Change history

| Version | Date | Changes |
|---|---|---|
| v1.1 | 2026-11-05 | **New 6.7.1 Full timetable popup** (business request — all departures from a stop) · 6.10 three strings (`tt_all` · `tt_all_h` · `tt_legend`) · section 10 criterion 13 added (8 clarified as the departure-time box) · section 1 row 4 · prototype baseline Shuttle page v6 |
| v1.0 rev1 | 2026-10-26 | Section 8 floating: navy "Guide ▴" text button · expanded once for 3 s on first visit · mobile position 20 right · 24 bottom · 70% dim |
| v1.0 | 2026-10-26 | New — Info menu · CS Center · Notice · floating button · language selector + Shuttle Bus (replaces v1.0: languages · mobile popup · departure times · admin Shuttle Guide) + Resort Map (replaces v1.0: page inside the site · language) combined |
