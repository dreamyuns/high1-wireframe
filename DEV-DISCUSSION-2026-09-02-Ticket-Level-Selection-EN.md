# Ticket Product — "Multi-Level Selection" Composition (Discussion for Dev)

> ✅ **Implemented in the prototype 2026-09-02** (admin v0.7.39 · front v0.8.48). Additional decisions: ① level = SKU index, **adult/child badge removed** (carried in coupon_name); ② **lift off-season split (two validity windows) = two products operated by visibility**; ③ **Untangodo has no 2nd depth (single category)**; ④ **category visibility toggle (1st/2nd depth) + Cascade** (S17); ⑤ S11 ticket margin auto-saves. Canonical spec: `spec/package/DEV-HANDOFF-2026-09-02-EN.md` + Ticket Booking front spec / admin integrated spec (2026-09-02 rev).

- **Date**: 2026-09-02
- **Type**: Discussion/confirmation for the dev team (Reotrip). Implemented in the prototype — formal development after dev + business-unit final confirmation.
- **Source**: High1 original Excel `쿠폰등록 정보(외국인 전용 판매페이지 티켓).xls` (DET Lift / DEU Rental / DF4 Waterworld / DF6 Sauna, etc.)
- **Related policy**: Ticket–Coupon Integration Policy v0.13 (sections 5, 8, 11, 12)

> Summary: **The coupon-spec CSV stays unchanged.** Instead, in **S14 ticket-product registration the admin multi-selects levels** of a coupon code to compose a product, per-level validity periods are shown, and cancellation/refund is judged **per level (per coupon) by its own use-end date**.

---

## 1. Background — What was the problem

A High1 coupon file lists **multiple SKUs** as `LV.1 ~ LV.N` inside **a single coupon code (one sheet)**. The meaning of "level" differs per code:

- **Lift (DET)**: duration (4h / 7h / all-day) × season (peak / off) = 6 levels
- **Rental (DEU)**: duration (4h / 7h / all-day) × adult / child = 6 levels
- **Waterworld (DF4)**: season (peak / off / middle) × adult / child = 6 levels
- **Cable car (DER) · Sauna (DF6), etc.**: adult / child = 2 levels

Our front end has so far assumed **"coupon code = one product."** As a result, a single lift code showed 4h / 7h / all-day / peak / off **all mixed into one block.**

---

## 2. Key fact — Levels are already uniquely distinguished

Actual structure of the **DET (Lift)** sheet in the original xls. Each level has its **own coupon name, deposit price, and validity period**.

| Level | coupon_name | Deposit | Validity (use_start ~ use_end) |
|---|---|---|---|
| LV.1 | 4 hour lift pass (peak season) | 41,902 | 2026-12-18 ~ 2027-01-31 |
| LV.2 | 4 hour lift pass (off season) | 35,916 | open ~ 2026-12-17, 2027-02-01 ~ close |
| LV.3 | 7 hour lift pass (peak season) | 50,512 | 2026-12-18 ~ 2027-01-31 |
| LV.4 | 7 hour lift pass (off season) | 43,296 | open ~ 2026-12-17, 2027-02-01 ~ close |
| LV.5 | All day lift pass (peak season) | 63,714 | 2026-12-18 ~ 2027-01-31 |
| LV.6 | All day lift pass (off season) | 54,612 | open ~ 2026-12-17, 2027-02-01 ~ close |

**DEU (Rental)**: LV.1 4h Adult / LV.2 4h Child / LV.3 7h Adult / LV.4 7h Child / LV.5 All-day Adult / LV.6 All-day Child (all levels 2026-09-01 ~ 2027-03-31).

→ Thus **the level number (LV.1~N) alone fully distinguishes each SKU.** No separate "section" column is needed.

---

## 3. Proposed changes (4 items)

### 3-1. Coupon-spec upload (S13) — no change
- Upload with the existing CSV schema. The current columns already carry **level, coupon name, deposit, use-start, use-end per row**, so no extra column is needed.
- Columns: `Category | ProductType | CouponCode | PassName | Level | CouponName | Deposit | DiscountTarget | UseStartDate | UseEndDate`

### 3-2. Ticket-product registration (S14) — compose a product by multi-selecting levels **(core change)**
- Select depth-1 (category) / depth-2 (product type) → map coupon code (linked spec) (unchanged)
- From that code's **level list, the admin selects the desired levels (checkboxes)** to compose a product.
  - **At least 1** level (single-level products allowed — e.g., Snow World DEV has only LV.1)
  - e.g., "Peak Season Lift" product = LV.1/3/5 · "Off Season Lift" product = LV.2/4/6
- The selection list shows **coupon name · deposit · sell price · validity** together (so the admin clearly sees what is included).
- The admin enters the product name (EN required / ZH optional) → **this product name becomes the product (section) title on the front end.**

### 3-3. Validity period display — added
- The current S14 level table has **no validity period** (only deposit / margin / sell price). Load and display each level's `use_start ~ use_end` from the spec.
- Also expose validity on the front-end product detail (peak / off periods differ per product, so buyers must be able to check before purchase).

### 3-4. Remove the "level = adult/child" hardcoding
- The prototype previously assumed `level 1 = adult, level 2 = child`, but real level meanings differ per code (duration / season / adult-child).
- → **Use the spec's coupon_name as the level label.** The front-end option label follows the same.

---

## 4. Front-end data-mapping rules (not in policy — new)

**Display hierarchy**

```
Category (depth 1) > Product Type (depth 2) > Product (= S14 ticket product) > Option (= selected level)
```

- **Product** = one ticket product created in S14. Card/title = product name (EN·ZH), image = product thumbnail.
- **Option** = each level included in the product. **One selected level = one front-end option.**
  - Option label = the level's coupon_name
  - Option price = sell price (deposit + margin)
  - Option validity = the level's use_start ~ use_end
- On purchase, select quantity per option (level) → payment → **coupons are issued per level (coupon code + level)** (unchanged).

**Front-end example**

```
[Ski > Lift Pass]
  ● Peak Season Lift (product)     options: 4h / 7h / All-day   (LV.1/3/5)
  ● Off Season Lift (product)      options: 4h / 7h / All-day   (LV.2/4/6)

[Ski > Rental]
  ● 4-hour Rental (product)        options: Adult / Child        (LV.1/2)
  ● 7-hour Rental (product)        options: Adult / Child        (LV.3/4)
  ● All-day Rental (product)       options: Adult / Child        (LV.5/6)

[Water Park > Waterworld]
  ● Peak / Off / Middle (each a product)   options: Adult / Child

[Untangodo > Cable Car]
  ● High1 Cable car (product)      options: Adult / Child         (LV.1/2)
```

> Which levels are grouped into a product is decided **freely by the admin in S14** (not enforced by the system).

---

## 5. Cancellation / Refund — per level (coupon) by use-end date

- Basis: same as the **open-type cancellation rule** (policy v0.13, section 8.2).
  - Before use-end · unused (SOLD) → full refund
  - After use-end → no refund
  - Used (USED) → no refund
- The judgment unit is **the level (coupon), not the product.** Each coupon is issued with its own use-end date, so even if a product mixes levels with different validity (peak ends 1/31 · off ends 3/30), judging **each coupon by its own use-end date** is accurate.

---

## 6. Points to confirm with the dev team

Please review/confirm the following so we can reflect it in the prototype/development.

1. **Multi-level selection structure** — Is it feasible, given the issuance/coupon-mapping structure, for an S14 ticket product to compose itself from **a subset (1 or more) of a coupon code's levels**?
2. **Level label** — Any problem removing the "level 1 = adult / level 2 = child" hardcoding and using **coupon_name as the option label**?
3. **Validity display** — Any data issue exposing each level's use-start/end in S14 and on the front end?
4. **Cancellation unit** — Do you agree with judging cancellation/refund **per coupon (level) by its use-end date**?
5. **Barcode / issuance / settlement unchanged** — Confirm that issuance, on-site use (POS), and settlement remain **at the coupon code + level unit** as before.

---

## 7. Next steps

1. Dev team review / reply (this document)
2. Business unit final confirmation (after the owner returns from a business trip)
3. Prototype update (S14 multi-level selection · validity display · front-end option generalization) → verification
4. Sync policy & wireframe, update dev spec

> This change concerns **the front-end product grouping/display method**; barcode issuance, on-site use, and settlement logic remain unchanged.
