# High1 OTA — Accommodation Guest · Ticket Buyer Information Edit Spec v1.0 (English)

> Date: 2026-10-13 | Audience: Development team
> Reference prototype: Front (PC) **v0.8.79** · Mobile **v0.8.10** · Admin v0.7.70
> Principle: **The prototype is the source of truth.** Features are the same on PC and mobile; only the layout differs. All date checks use **KST**.
> Scope: customers edit the **guest information of an accommodation reservation** and the **buyer information of a ticket order** themselves in My Page. It works the same way as editing tour bookers.

---

## 1. Summary

| | Accommodation guest info | Ticket buyer info |
|---|---|---|
| Location | My Page › accommodation booking detail › **Guest info [Edit]** | My Page › ticket order detail › **Buyer info [Edit]** |
| Editable fields | Nationality · first name · middle name · last name (English) · email · country code · mobile | First name · last name · email · phone · nationality |
| **Edit period** | **Until the day before check-in** (today < check-in date) · not for cancelled reservations | **While cancellable** = at least one unused coupon whose usage end date has not passed |
| On save | Change history + change confirmation email | Change history + change confirmation email · **coupon email resent when the email changes** |
| Admin display | Accommodation reservation detail **change history** | Ticket order detail **processing history** |
| External | **PMS-linked reservations must update the guest in PMS (API 12)** | — |

---

## 2. Accommodation — guest information

### 2.1 Screens

| | PC | Mobile |
|---|---|---|
| Entry | Booking detail › **[Edit]** on the right of "Guest info" | Booking detail › **[Edit]** on the Guest info card |
| Input | Popup (2 columns) | Full-screen sheet |
| Period passed | No [Edit] + "The edit period (until the day before check-in) has ended. Please contact customer support." | No [Edit] + same notice |

### 2.2 Fields · validation

| Field | Required | Type · validation |
|---|---|---|
| Nationality | — | Select (same list as the booking page) |
| First name (English) | Required | Text |
| Middle name | Optional | Text |
| Last name (English) | Required | Text |
| Email | Required | Email format. If empty, prefilled with the member email |
| Country code · mobile | Optional | Country-code select + number |

- Uses the same validation as the booking page (guest information).
- If nothing changed, "Nothing changed." is shown and nothing is saved.

### 2.3 Saving

1. Replace the reservation's `guest` with the new values.
2. Add one row to the **change history** — shown as-is in the admin accommodation reservation detail "Change history" table.

   | Field | Value |
   |---|---|
   | `dt` | Saved at |
   | `type` | `투숙자 정보 변경` (guest information changed) |
   | `detail` | `field old → new` per changed field, joined with ` · ` |
   | `by` | `고객` (customer) |

3. Send a **change confirmation email** to the new email (log `{ type: "INFO_CHANGED", to, at }` in `mails[]`).
4. **PMS-linked reservations** (`source_mode` other than manual) must also update the guest in PMS — call **Kangwon Land OTA API 12 (change reservation guest information)**. The prototype marks this in the history text as "PMS 반영 필요(API 12 투숙객 정보 변경)" (PMS update required). Manual-product reservations are not sent to PMS.

### 2.4 Data

```
reservation.guest = { nationality, firstName, middleName, lastName, email, phoneCc, phone }
reservation.history[] = { dt, type, detail, by }      // newest first (unshift)
reservation.mails[] = { type: "INFO_CHANGED", to: [email], at }
```

---

## 3. Ticket — buyer information

### 3.1 Screens

| | PC | Mobile |
|---|---|---|
| Entry | Order detail › **[Edit]** on the right of "Buyer info" | Order detail › **[Edit]** on the Buyer card |
| Input | Popup (2 columns) | Full-screen sheet |
| Period passed | No [Edit] | No [Edit] |

- Popup note: "Editable while unused coupons are valid. Changing the email resends your coupons to the new address."

### 3.2 Fields · validation

| Field | Required | Type · validation |
|---|---|---|
| First name | Required | Text |
| Last name | Required | Text |
| Email | Required | Email format |
| Phone | Optional | Text |
| Nationality | Optional | Text (same as the purchase page) |

- The buyer name is stored as a single `buyer.name`, so the popup splits it (first word = first name, the rest = last name) and joins it back as `first last` on save.
- If nothing changed: "Nothing changed."

### 3.3 Saving

1. Replace the order's `buyer`: `{ name: "first last", phone, email, nationality }`.
2. Add to the **processing history** — shown in the admin ticket order detail "Processing history" as `[고객] 구매자 정보 변경 — …` (customer · buyer information changed).
   - `history[]` = `{ at, by: "customer", type: "EDIT_BUYER", summary: "구매자 정보 변경 — field old → new · …" }`
3. **Change confirmation email** — `mails[]` gets `{ type: "INFO_CHANGED", to: [new email], at }`.
4. **When the email changed — resend the coupon email**
   - Resend the unused coupons (barcodes) to the new email. `mails[]` gets `{ type: "COUPON_RESEND", to: [new email], at }`.
   - Add one history row `[시스템] 쿠폰 메일 재발송 → new email` (system · coupon email resent; `by: "system"`, `type: "COUPON_RESEND"`).
   - Completion message: "Saved. Coupons were resent to the new email."

### 3.4 Edit period check

```
editable = any coupon of this order with (status = SOLD) AND (today ≤ use_end_date)
```

- Same condition as the ticket partial-cancel/cancel button. When all coupons are used or every usage period has ended, editing is not possible.

---

## 4. Admin display

| Screen | Display |
|---|---|
| Accommodation reservation detail › **Change history** | Datetime · type (`투숙자 정보 변경`) · content (before → after · PMS update mark) · by (`고객` customer) |
| Ticket order detail › **Processing history** | In time order with the existing rows (order received · used · cancelled) — `[고객] 구매자 정보 변경 — …` · `[시스템] 쿠폰 메일 재발송 → …` |

- Editing guest/buyer information from the admin is not in this scope (display only).

## 5. How to check the prototype

1. https://high1-prototype.netlify.app/front/seed-data.html → [전체 더미 주입] (inject all demo data) · [데모 티켓 주문 생성] (create demo ticket orders)
2. PC My Page `https://high1-prototype.netlify.app/front/#/mypage` → accommodation booking / ticket order detail → [Edit]
3. Admin `https://high1-prototype.netlify.app/admin/#/reservations` · `#/ticket-orders` → check the history in the detail

## 6. Change log

| Version | Date | Changes |
|---|---|---|
| v1.0 | 2026-10-13 | First version |
