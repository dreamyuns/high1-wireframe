# High1 OTA — Front Design Renewal: Change Log

This file lists only the changes to the front design renewal.
Newest changes are at the top.

- Prototype: https://high1-prototype.netlify.app/front/
- Source code: `prototypes/front-prototype/` · `resort-map/` · `shuttle-prototype/` in this repository
- Documents: ① Change Summary · ② Design Guide · ③ Screen Spec in this folder
- To see exactly which lines changed, open the matching commit in the repository history.

**Rule:** if the prototype and the documents differ, follow the prototype. The documents are updated in the next version.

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
