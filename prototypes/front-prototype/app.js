/**
 * High1 Front Bridge v0.5
 * - admin-prototype localStorage와 동일 키 사용 (읽기 전용)
 * - 비즈니스 로직(evaluateProductForStay, cancelSummaryLine 등) 유지
 * - 렌더링 구조 전면 개선: 풀와이드 히어로 · 스티키 내비 탭 · 3컬럼 카드
 */

/* ─── Storage keys ─── */
const STORAGE_PLACES     = "high1_places_v1";
const STORAGE_FACILITY_CATEGORIES = "high1_facility_categories_v1";
const STORAGE_FACILITIES = "high1_facilities_v2";
const STORAGE_ROOMS      = "high1_rooms_v1";
const STORAGE_PRODUCTS   = "high1_products_v1";
const STORAGE_ROOM_TYPES = "high1_room_master_room_type_v1";
const STORAGE_BED_TYPES  = "high1_room_master_bed_type_v1";
const STORAGE_MAIN_HERO     = "high1_main_hero_v1";
const STORAGE_MAIN_HERO_CFG = "high1_main_hero_cfg_v1";
const STORAGE_MAIN_SECTION  = "high1_main_section_v1";
/* 티켓 도메인 (어드민과 공유) */
const STORAGE_TICKET_CATEGORIES = "high1_ticket_categories_v1";
const STORAGE_COUPON_SPECS      = "high1_coupon_specs_v1";
const STORAGE_TICKET_PRODUCTS   = "high1_ticket_products_v1";
const STORAGE_TICKET_MARGIN     = "high1_ticket_margin_master_v1";
const STORAGE_TICKET_ORDERS     = "high1_ticket_orders_v1";   // 구매 주문(프런트 쓰기)
const STORAGE_TICKET_COUPONS    = "high1_coupons_v1";          // 발급 쿠폰(프런트 쓰기)
const STORAGE_FAQ_CATEGORIES    = "high1_faq_categories_v1";   // FAQ 카테고리(어드민 write → 프런트 read)
const STORAGE_FAQ_ITEMS         = "high1_faq_items_v1";        // FAQ Q&A(어드민 write → 프런트 read)
const DEFAULT_TICKET_MARGIN_FRONT = { type: "amount", value: "30000" }; // 전역 디폴트 (정책 v0.11 §11)
/* 로그인/회원 (프로토타입 목업) */
const STORAGE_MEMBERS = "high1_members_v1";   // [{email, password}]
const DEMO_LOGIN = { email: "demo@high1.com", password: "demo" }; // 로그인 화면 기본 프리필(데모 계정)
const STORAGE_SESSION = "high1_session_v1";    // { email } 로그인 세션
const STORAGE_RESV    = "high1_reservations_v1"; // 숙소 예약(프런트 쓰기)
const STORAGE_PROFILE = "high1_profile_v1";      // 회원 프로필(이메일별)

const PRODUCT_CANCEL_POLICY = {
  FREE_N_DAYS:    "FREE_N_DAYS",
  NON_REFUNDABLE: "NON_REFUNDABLE",
};

/* 서브 구역 순서 정의 */
const SUBS = {
  HOTEL: [
    { value: "grand_main",       label: { ko: "그랜드 메인",      en: "Grand Main" } },
    { value: "grand_convention", label: { ko: "그랜드 컨벤션",    en: "Grand Convention" } },
    { value: "palace",           label: { ko: "팰리스",           en: "Palace" } },
  ],
  CONDO: [
    { value: "valley",   label: { ko: "밸리",   en: "Valley" } },
    { value: "hill",     label: { ko: "힐",     en: "Hill" } },
    { value: "mountain", label: { ko: "마운틴", en: "Mountain" } },
  ],
};

const CATEGORY_LABEL = {
  HOTEL: { ko: "호텔", en: "Hotel" },
  CONDO: { ko: "콘도", en: "Condo" },
};

/* ─── i18n ─── */
const I18N = {
  ko: {
    homeTitle: "high1 resort",
    homeDesc: "숙소 정보 및 상품을 확인하고 예약하세요.",
    open: "둘러보기",
    noVisibleData: "노출 가능한 숙소가 없습니다.",
    noData: "데이터가 없습니다.",
    backHome: "홈으로",
    select: "선택",
    openLayer: "숙소 안내 ↗",
    checkinOut: "체크인 / 체크아웃",
    featured: "대표 시설",
    noFeatured: "대표 시설 없음",
    tabDetail: "안내정보",
    tabPolicy: "정책정보",
    tabLocation: "장소정보",
    navOverview: "Overview",
    navRooms: "Rooms",
    navDetail: "Detail",
    navPolicies: "Policies",
    navLocation: "Location",
    guideTitle: "숙소 안내",
    noGuide: "안내 없음",
    facilityTitle: "숙소 시설",
    noFacility: "시설 없음",
    policyTitle: "정책 안내",
    noPolicy: "정책 없음",
    locationTitle: "위치",
    address: "주소",
    noLocation: "위치 상세 없음",
    searchCheckin: "체크인",
    searchCheckout: "퇴실일",
    searchApply: "검색",
    searchNeedCheckout: "체크인·퇴실일을 선택하면 가격과 예약 가능 여부를 확인할 수 있습니다.",
    productListTitle: "Rooms",
    noProductsPlace: "이 숙소에 노출된 상품이 없습니다.",
    noProductsSearch: "해당 날짜에 예약 가능한 상품이 없습니다. 다른 날짜로 검색해 보세요.",
    roomDetail: "Detail",
    selectRoom: "Select Rooms",
    memberRate: "회원가",
    saleClosed: "판매 기간 외",
    noInv: "예약 불가 (일자 요금 없음)",
    closed: "예약 불가 (체크인 불가)",
    cutoff: "예약 불가 (컷오프)",
    soldout: "예약마감",
    badDates: "체크인·퇴실일을 확인해 주세요.",
    hotelCount: "{count}개 숙소",
  },
  en: {
    homeTitle: "high1 resort",
    homeDesc: "Find and book your perfect stay.",
    open: "Explore",
    noVisibleData: "No visible places.",
    noData: "No data.",
    backHome: "Home",
    select: "Select",
    openLayer: "Place Info ↗",
    checkinOut: "Check-in / Check-out",
    featured: "Featured",
    noFeatured: "No featured facilities",
    tabDetail: "Guide",
    tabPolicy: "Policy",
    tabLocation: "Location",
    navOverview: "Overview",
    navRooms: "Rooms",
    navDetail: "Detail",
    navPolicies: "Policies",
    navLocation: "Location",
    guideTitle: "Guide",
    noGuide: "No guide",
    facilityTitle: "Facilities",
    noFacility: "No facilities",
    policyTitle: "Policy",
    noPolicy: "No policy",
    locationTitle: "Location",
    address: "Address",
    noLocation: "No location detail",
    searchCheckin: "Check-in",
    searchCheckout: "Check-out",
    searchApply: "Search",
    searchNeedCheckout: "Select check-in and check-out to see prices and availability.",
    productListTitle: "Rooms",
    noProductsPlace: "No visible products for this property.",
    noProductsSearch: "No available rooms for the selected dates. Try different dates.",
    roomDetail: "Detail",
    selectRoom: "Select Rooms",
    memberRate: "Member Rate",
    saleClosed: "Outside sale period",
    noInv: "Not available (missing rate)",
    closed: "Not available (check-in not allowed)",
    cutoff: "Not available (cutoff)",
    soldout: "Fully booked",
    badDates: "Please check check-in and check-out dates.",
    hotelCount: "{count} properties",
  },
};

/* ─── UI state ─── */
const uiState = {
  selectedPlaceByCategory: {},   // category -> placeId (v0.3: flat place selection)
  heroIndexByPlace: {},
  lang: ["en", "zh", "ko"].includes(localStorage.getItem("high1_front_v02_lang")) ? localStorage.getItem("high1_front_v02_lang") : "ko",
  searchCheckin: "",
  searchCheckout: "",
  cardImgIdx: {},
  placeLayer: { open: false, placeId: "", tab: "detail" },
  roomDetail: { open: false, productId: "" },
  searchDomain: "acc",       // acc | ticket (검색바 도메인 토글)
  ticketUseDate: "",          // 티켓 검색 사용일(하루)
  ticketDetailTab: "select",  // 티켓 상세 탭
  ticketQty: {},              // 상세: coupon level별 수량 { level: n }
  auth: { step: "email", email: DEMO_LOGIN.email, isNew: false, next: "", err: "" }, // 로그인 흐름 상태(데모 계정 기본 프리필)
  booking: null,              // 숙소 예약 진행 컨텍스트 {productId,ci,co,pax,guest,agree,holdUntil,result}
  myFilter: { domain: "all", tab: "current" }, // 마이페이지 목록 필터
  pwVerified: false,          // 비밀번호 변경 세션 인증 여부
  faq: { cat: "", q: "", open: {} },  // FAQ: cat=1뎁스 필터(""=전체 기본), q=검색어, open=아코디언 펼침 {itemId:true}
};

/* ─── 로그인/회원 (프로토타입 목업) ─── */
function loadMembers() { return ldJson(STORAGE_MEMBERS, []); }
function saveMembers(v) { localStorage.setItem(STORAGE_MEMBERS, JSON.stringify(v || [])); }
function findMember(email) { const e = String(email || "").trim().toLowerCase(); return loadMembers().find((m) => String(m.email || "").toLowerCase() === e) || null; }
function currentUser() { const s = ldJson(STORAGE_SESSION, null); return s && s.email ? s : null; }
function setSession(email) { localStorage.setItem(STORAGE_SESSION, JSON.stringify({ email })); }
function logout() { localStorage.removeItem(STORAGE_SESSION); }
/** 로그인 필요 화면 진입 시 호출 — 미로그인이면 로그인으로 유도(next 저장) */
function requireLogin(nextHash) {
  if (currentUser()) return true;
  uiState.auth = { step: "email", email: DEMO_LOGIN.email, isNew: false, next: nextHash || location.hash, err: "" };
  location.hash = "#/login";
  return false;
}

/* ─── i18n helpers ─── */
function t(key, vars = {}) {
  const dict = I18N[uiState.lang] || I18N.ko;
  let msg = dict[key] || I18N.ko[key] || key;
  Object.entries(vars).forEach(([k, v]) => { msg = msg.replace(`{${k}}`, String(v)); });
  return msg;
}

function localizeField(obj, keyBase) {
  if (!obj) return "";
  const v = obj[keyBase];
  if (v && typeof v === "object" && !Array.isArray(v)) return v[uiState.lang] || v.ko || v.en || "";
  if (uiState.lang === "en") {
    const legacy = obj[`${keyBase}_en`];
    if (legacy) return legacy;
  }
  if (uiState.lang === "zh" && obj[`${keyBase}_zh`]) return obj[`${keyBase}_zh`]; // 간체 칸 (11-27 어드민 4개 언어)
  return v || "";
}

/* ─── Utility ─── */
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

function escapeHtml(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseHash() {
  const h = (location.hash || "#/").replace(/^#\//, "");
  const parts = h.split("/");
  return { path: h, parts };
}

function todayKstYmd() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === "year")?.value;
  const m = parts.find((p) => p.type === "month")?.value;
  const d = parts.find((p) => p.type === "day")?.value;
  return `${y}-${m}-${d}`;
}

function parseYmd(s) {
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  return new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
}

function ymdFromDate(d) {
  const y = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${y}-${mo}-${da}`;
}

function addCalendarDaysYmd(ymd, delta) {
  const d = parseYmd(ymd);
  if (!d) return null;
  d.setDate(d.getDate() + delta);
  return ymdFromDate(d);
}

function stayNightsYmd(checkin, checkout) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkin) || !/^\d{4}-\d{2}-\d{2}$/.test(checkout)) return [];
  const out = [];
  let cur = checkin;
  let guard = 0;
  while (cur < checkout) {
    out.push(cur);
    cur = addCalendarDaysYmd(cur, 1);
    if (!cur || ++guard > 400) break;
  }
  return out;
}

/* ─── Data helpers ─── */
function visiblePlacesByCategory(category) {
  const places = loadJson(STORAGE_PLACES, []);
  return places
    .filter((p) => p.category === category && p.visibility !== "HIDE")
    .sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""));
}

function subLabel(category, subValue) {
  const list = SUBS[category] || [];
  const item = list.find((x) => x.value === subValue);
  if (!item) return subValue || "-";
  if (typeof item.label === "string") return item.label;
  return item.label?.[uiState.lang] || item.label?.ko || item.label?.en || subValue || "-";
}

function facilityMaps() {
  const categories = loadJson(STORAGE_FACILITY_CATEGORIES, []);
  const facilities  = loadJson(STORAGE_FACILITIES, []);
  return {
    catById: new Map(categories.map((c) => [c.id, c])),
    facById: new Map(facilities.map((f) => [f.id, f])),
  };
}

function localizeFacilityName(fac) {
  return localizeField(fac, "name") || fac?.name || "-";
}

function featuredChipHtml(place, maps) {
  const ids = Array.isArray(place.featured_facility_ids) ? place.featured_facility_ids : [];
  if (!ids.length) return `<span class="empty">${escapeHtml(t("noFeatured"))}</span>`;
  return ids
    .map((id) => {
      const fac = maps.facById.get(id);
      if (!fac) return "";
      return `<span class="chip">${escapeHtml(localizeFacilityName(fac))}</span>`;
    })
    .filter(Boolean)
    .join("");
}

function settlementLabel(code) {
  if (code === "AT_BOOKING") return "예약 시 결제";
  if (code === "ON_SITE")    return "현장 결제";
  return String(code || "-");
}

function groupedFacilitiesHtml(facilityIds, maps) {
  const ids = Array.isArray(facilityIds) ? facilityIds : [];
  if (!ids.length) return `<p class="empty">${escapeHtml(t("noFacility"))}</p>`;
  const grouped = new Map();
  ids.forEach((id) => {
    const fac = maps.facById.get(id);
    if (!fac) return;
    const cat = maps.catById.get(fac.category_id) || { id: "_", name: "-" };
    const key = cat.id || "_";
    if (!grouped.has(key)) grouped.set(key, { cat, facs: [] });
    grouped.get(key).facs.push(fac);
  });
  return [...grouped.values()]
    .map(({ cat, facs }) => {
      const items = facs.map((f) => `<li>${escapeHtml(localizeFacilityName(f))}</li>`).join("");
      return `<section class="fac-group">
        <h4>${escapeHtml(localizeField(cat, "name") || cat.name || "-")}</h4>
        <ul>${items}</ul>
      </section>`;
    })
    .join("");
}

function placeImages(place) {
  const list = Array.isArray(place.image_meta) ? place.image_meta : [];
  return list.filter((x) => x?.data_url && typeof x.data_url === "string");
}

function roomImages(room) {
  const list = Array.isArray(room?.image_meta) ? room.image_meta : [];
  return list.filter((x) => x?.data_url && typeof x.data_url === "string");
}

function richTextOrParagraph(raw, emptyText) {
  const txt = String(raw || "").trim();
  if (!txt) return `<p class="empty">${escapeHtml(emptyText)}</p>`;
  if (/<[a-z][\s\S]*>/i.test(txt)) return txt;
  return `<p>${escapeHtml(txt).replace(/\n/g, "<br>")}</p>`;
}

function formatWon(n) {
  const v = Math.max(0, Number(n) || 0);
  return uiState.lang === "ko"
    ? `${v.toLocaleString("ko-KR")}원`
    : `KRW ${v.toLocaleString("en-US")}`; // 12-02 PO: 모든 금액 「KRW NN」 (구 11-27 「NN KRW」)
}

function loadBedMap() {
  const beds = loadJson(STORAGE_BED_TYPES, []);
  return new Map(beds.map((b) => [b.id, b]));
}

/** 침대 종류 표기 [영문, 간체] — 영문은 「bed」 없이 (침대 아이콘과 함께 씀 · PO 11-30) */
const BED_LABEL_F = { 싱글: ["Single", "单人床"], 더블: ["Double", "双人床"], 트윈: ["Twin", "双床"], 퀸: ["Queen", "大床"], 킹: ["King", "特大床"], 트리플: ["Triple", "三人床"], 온돌: ["Ondol", "韩式地暖"], 소파베드: ["Sofa bed", "沙发床"], 스위트: ["Suite", "套房床"], 패밀리: ["Family", "家庭床"] };
function bedLine(room, bedById) {
  const rows = Array.isArray(room?.bed_rows) ? room.bed_rows : [];
  if (!rows.length) return "-";
  return rows
    .map((r) => {
      const bt = bedById.get(r.bed_type_id);
      const c = Math.max(1, parseInt(r.count, 10) || 1);
      const ko = bt?.name || "?";
      if (uiState.lang === "ko") return `${ko} ${c}개`;
      // 영문·간체 — 어드민 침대 문구 미리보기와 같은 예시 표기(글로서리 확정 전) · 침대 아이콘이 있어 영문은 「bed」 빼고 「2 Twin」 (PO 11-30)
      const lb = BED_LABEL_F[ko];
      if (uiState.lang === "zh") return `${c}张${(bt && bt.name_zh) || (lb ? lb[1] : ko)}`;
      return `${c} ${(bt && bt.name_en) || (lb ? lb[0] : ko)}`;
    })
    .join(uiState.lang === "zh" ? "，" : ", ");
}

function roomFeaturedChips(room, maps) {
  const ids = Array.isArray(room?.featured_facility_ids) ? room.featured_facility_ids : [];
  if (!ids.length) return "";
  return ids
    .map((id) => {
      const fac = maps.facById.get(id);
      if (!fac) return "";
      return `<span class="pc-chip">${escapeHtml(localizeFacilityName(fac))}</span>`;
    })
    .filter(Boolean)
    .join("");
}

/* ─── 인벤토리 / 예약 가능 여부 (비즈니스 로직 — 변경 없음) ─── */
/* 판매가 공통 계산 — 어드민 calcSellPrice()와 같은 코드 (통합정책서 4.1 · PO 11-27). 숙소 · 티켓 · 투어 · 패키지 공통
 *  마진율: 입금가 ÷ (1 − 마진율), 10원 단위 올림 · -49 ~ +99 정수 (밖이면 null) / 마진금액: 입금가 + 금액 / 미설정: 전역 기본 30,000원 */
const MARGIN_RATE_MIN_F = -49, MARGIN_RATE_MAX_F = 99, DEFAULT_MARGIN_AMOUNT_F = 30000;
function marginEntryOkF(type, value) { return (type === "rate" || type === "amount") && String(value ?? "").trim() !== "" && !Number.isNaN(parseFloat(value)); }
function calcSellPriceF(basePrice, marginType, marginValue) {
  const b = Math.max(0, parseInt(String(basePrice ?? "").replace(/[^\d]/g, ""), 10) || 0);
  if (!marginEntryOkF(marginType, marginValue)) return b + DEFAULT_MARGIN_AMOUNT_F;
  const v = parseFloat(marginValue);
  if (marginType === "rate") {
    const r = Math.round(v);
    if (r < MARGIN_RATE_MIN_F || r > MARGIN_RATE_MAX_F) return null;
    return Math.ceil((b * 100) / ((100 - r) * 10)) * 10;
  }
  return Math.max(0, b + Math.floor(v));
}
/** 숙소 날짜 1박을 팔 수 있는 마진인지 — 마진 0원(4.1-05) · 계산 불가(범위 밖)는 그날 예약 불가 */
function roomMarginSellableF(type, value) {
  if (calcSellPriceF(0, type, value) == null) return false;
  if (!marginEntryOkF(type, value)) return true;
  const v = parseFloat(value); return type === "rate" ? Math.round(v) !== 0 : Math.floor(v) !== 0;
}
function computeSellPriceFront(basePrice, marginType, marginValue) { const x = calcSellPriceF(basePrice, marginType, marginValue); return x == null ? 0 : x; }

function inventoryRow(product, ymd) {
  const prodInv = Array.isArray(product.inventory) ? product.inventory : [];
  const prodRow = prodInv.find((r) => String(r.date || "").trim() === ymd) || null;
  // 재고·요금·마감(closed)은 객실(room.inventory)에서 실시간 참조, 예약조건은 상품에서
  const rooms = loadJson(STORAGE_ROOMS);
  const room = (Array.isArray(rooms) ? rooms : []).find((r) => r.id === product.room_id);
  const roomInv = Array.isArray(room?.inventory) ? room.inventory : [];
  const roomRow = roomInv.find((r) => String(r.date || "").trim() === ymd) || null;
  if (!roomRow) return prodRow; // 객실 재고·요금 미동기화 시 하위호환(상품 스냅샷)
  const avlb = roomRow.avlb_cnt != null ? roomRow.avlb_cnt : roomRow.stock != null ? roomRow.stock : 0;
  return {
    date: ymd,
    price: roomRow.price,
    stock: avlb,
    closed: roomRow.closed === true,
    checkin_allowed: prodRow ? prodRow.checkin_allowed : true,
    cutoff_days_before_checkin: prodRow ? prodRow.cutoff_days_before_checkin : 0,
    min_stay_nights: prodRow ? prodRow.min_stay_nights : 1,
    max_stay_nights: prodRow ? prodRow.max_stay_nights : 30,
    pkg_sale: prodRow && prodRow.pkg_sale === "N" ? "N" : "Y", // 패키지 날짜별 판매 ON/OFF
    margin_type: prodRow ? prodRow.margin_type : "", // 일자별 마진(상품 inventory)
    margin_value: prodRow ? prodRow.margin_value : "",
  };
}

/** 무료취소 마지막 날 (없으면 "" = 환불불가) */
function cancelLastFreeYmd(product, firstNightYmd, todayStr) {
  const pol = product.cancel_policy_type;
  if (pol === PRODUCT_CANCEL_POLICY.NON_REFUNDABLE || !pol) return "";
  const N = Math.max(0, parseInt(product.cancel_free_days_before, 10) || 0);
  const firstBlocked = addCalendarDaysYmd(firstNightYmd, -N);
  if (!firstBlocked || todayStr >= firstBlocked) return "";
  return addCalendarDaysYmd(firstBlocked, -1) || "";
}
/** 취소 문구 — 화면 언어로 (11-27: 영문 화면에 한국어가 나오던 버그 수정) */
function cancelSummaryLine(product, firstNightYmd, todayStr) {
  const last = cancelLastFreeYmd(product, firstNightYmd, todayStr);
  const lang = uiState.lang;
  if (!last) return lang === "en" ? "Non-refundable" : lang === "zh" ? "不可取消 · 不退款" : "취소 및 환불불가";
  const d = fmtYMDw(last);
  return lang === "en" ? `Free cancellation until ${d} 23:59 (KST)` : lang === "zh" ? `${d} 23:59（韩国时间）前可免费取消` : `${d} 23:59까지 무료취소 가능`;
}

function cutoffBlocksBooking(stayNightYmd, cutoffDays, todayStr) {
  const C = Math.max(0, parseInt(cutoffDays, 10) || 0);
  if (C === 0) return false;
  const blockStart = addCalendarDaysYmd(stayNightYmd, -C);
  if (!blockStart) return false;
  return todayStr >= blockStart;
}

function evaluateProductForStay(product, checkin, checkout) {
  const todayStr = todayKstYmd();
  const nights = stayNightsYmd(checkin, checkout);
  const first = nights[0] || "";
  const base = { nights, state: "need_dates", totalPrice: 0, cancelLine: "", priceLabel: "" };
  if (!nights.length) { base.state = "bad_dates"; return base; }
  base.cancelLine = cancelSummaryLine(product, first, todayStr);
  base.cancelFree = !!cancelLastFreeYmd(product, first, todayStr);

  const s0 = String(product.sale_start_date || "").slice(0, 10);
  const s1 = String(product.sale_end_date   || "").slice(0, 10);
  const saleOk = /^\d{4}-\d{2}-\d{2}$/.test(s0) && /^\d{4}-\d{2}-\d{2}$/.test(s1)
    && todayStr >= s0 && todayStr <= s1;
  if (!saleOk) { base.state = "sale_out"; return base; }

  // 투숙 가능 기간: 체크인일(first)이 stay 범위를 벗어나면 예약 불가
  const stayS = String(product.stay_start_date || "").slice(0, 10);
  const stayE = String(product.stay_end_date || "").slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(stayS) && first < stayS) { base.state = "no_inv"; return base; }
  if (/^\d{4}-\d{2}-\d{2}$/.test(stayE) && first > stayE) { base.state = "no_inv"; return base; }

  let sum = 0;
  for (const ymd of nights) {
    const row = inventoryRow(product, ymd);
    if (!row) { base.state = "no_inv"; return base; }
    if (row.checkin_allowed === false || row.checkin_allowed === "N" || row.checkin_allowed === "n") {
      base.state = "closed"; return base;
    }
    if (row.closed === true) { base.state = "soldout"; return base; } // 객실 재고·요금 강제 마감(CLSE_YN)
    if (isPkgProduct(product) && row.pkg_sale === "N") { base.state = "closed"; return base; } // 패키지 날짜 OFF — 연박 중 하루라도 OFF면 예약 불가 (PO 11-25)
    if (cutoffBlocksBooking(ymd, row.cutoff_days_before_checkin, todayStr)) {
      base.state = "cutoff"; return base;
    }
    const stock = Math.max(0, parseInt(String(row.stock).replace(/\D/g, ""), 10) || 0);
    if (stock <= 0) { base.state = "soldout"; return base; }
    if (!roomMarginSellableF(row.margin_type, row.margin_value)) { base.state = "closed"; return base; } // 마진 0원 = 그날 예약 불가 (통합정책서 4.1-05)
    sum += computeSellPriceFront(row.price, row.margin_type, row.margin_value);
  }
  base.totalPrice = sum;
  base.state = "ok";
  base.priceLabel = `${t("memberRate")} ${formatWon(sum)}`;
  return base;
}

function productsForPlace(placeId) {
  const rooms    = loadJson(STORAGE_ROOMS, []);
  const products = loadJson(STORAGE_PRODUCTS, []);
  const roomIds  = new Set(
    rooms.filter((r) => r.place_id === placeId && r.visibility !== "HIDE").map((r) => r.id)
  );
  // 패키지: 고를 수 있는 티켓이 하나도 없으면 미노출 (PO 11-25)
  return products.filter((p) => roomIds.has(p.room_id) && p.visibility !== "N" && (!isPkgProduct(p) || pkgOptionsF(p).length > 0));
}

/* ─── Hero (full width) ─── */
function heroFullwidthHtml(place) {
  const images  = placeImages(place);
  const current = Math.min(uiState.heroIndexByPlace[place.id] || 0, Math.max(0, images.length - 1));
  uiState.heroIndexByPlace[place.id] = current;

  const placeName = escapeHtml(localizeField(place, "place_name") || place.place_name || "");
  // 부제 = 어드민 Subtitle(4개 언어 · 11-27) · 없으면 예전 2차 구역 값
  const sub       = escapeHtml(localizeField(place, "subtitle") || subLabel(String(place.category || "HOTEL").toUpperCase(), place.sub_place));

  const imgHtml = images.length
    ? `<img src="${escapeHtml(images[current].data_url)}" alt="${placeName}" />`
    : `<div class="hero-placeholder"></div>`;

  const arrows = images.length > 1
    ? `<button type="button" class="hero-arrow left" data-hero-dir="-1" aria-label="이전">&#8249;</button>
       <button type="button" class="hero-arrow right" data-hero-dir="1" aria-label="다음">&#8250;</button>`
    : "";

  return `<div class="hero-fullwidth" data-hero-place="${escapeHtml(place.id)}">
    ${imgHtml}
    <div class="hero-overlay">
      <div class="hero-text">
        <div class="hero-place-name">${placeName}</div>
        <div class="hero-sub-name">${sub}</div>
        <button type="button" class="hero-open-layer-btn js-open-place-layer" data-place="${escapeHtml(place.id)}">
          ${escapeHtml(t("openLayer"))}
        </button>
      </div>
    </div>
    ${arrows}
  </div>`;
}

function wireHero(place) {
  const images = placeImages(place);
  if (images.length <= 1) return;
  const root = document.querySelector(`[data-hero-place="${place.id}"]`);
  if (!root) return;
  const img = root.querySelector("img");
  const move = (delta) => {
    const cur  = uiState.heroIndexByPlace[place.id] || 0;
    const next = (cur + delta + images.length) % images.length;
    uiState.heroIndexByPlace[place.id] = next;
    if (img) img.src = images[next].data_url;
  };
  root.querySelectorAll("[data-hero-dir]").forEach((btn) => {
    btn.addEventListener("click", () => move(parseInt(btn.getAttribute("data-hero-dir"), 10)));
  });
}

/** 객실 1개의 예약 가능한 상품 중 최저가 — 룸온리 1장 + 패키지 1장(가장 싼 패키지)을 따로 고른다.
 *  (11-26 결함 수정: 예전에는 객실당 최저가 1장만 골라 패키지가 목록에 나오지 않았음 · 패키지-정책서 1.2)
 *  price = 정렬용 가격(패키지는 숙소 + 가장 싼 티켓 1장) */
function roomBestProductsF(products, ci, co) {
  const best = {};
  for (const p of products) {
    const ev = evaluateProductForStay(p, ci, co);
    if (ev.state !== "ok") continue;
    const pkg = isPkgProduct(p);
    let price = ev.totalPrice;
    if (pkg) { const o = pkgOptionsF(p, ci, co); if (!o.length) continue; price += pkgMinTicketF(o); }
    const k = pkg ? "PACKAGE" : "ROOM_ONLY";
    if (!best[k] || price < best[k].price) best[k] = { product: p, ev, price, ptype: k };
  }
  return ["ROOM_ONLY", "PACKAGE"].map((k) => best[k]).filter(Boolean);
}
/** 검색결과 · 숙소 목록 필터 '상품 유형' (전체 / 룸온리 / 패키지) */
function ptypePanelF(cur, cls, L) {
  return `<div style="margin-bottom:22px">
      <div style="font-size:13px;font-weight:700;margin-bottom:8px">${L("상품 유형", "Product type")}</div>
      ${[["", L("전체", "All")], ["ROOM_ONLY", L("룸온리", "Room only")], ["PACKAGE", L("패키지", "Package")]]
        .map(([v, lb]) => `<label style="display:flex;align-items:center;gap:7px;font-size:12.5px;margin-bottom:6px;cursor:pointer"><input type="radio" name="${cls}" class="${cls}" value="${v}" ${(cur || "") === v ? "checked" : ""}>${lb}</label>`).join("")}
    </div>`;
}
/** 카드 이미지 — 패키지는 [썸네일] + 객실 사진, 썸네일이 없으면 객실 사진만 (PO 11-26) */
function cardImagesF(product, room) {
  const th = isPkgProduct(product) && (product.pkg_thumb || []).find((m) => m && m.data_url);
  return th ? [th].concat(roomImages(room)) : roomImages(room);
}

/* ─── Product card (3-column) ─── */
function productCardHtml(place, room, product, maps, bedById) {
  const lang = uiState.lang;
  const nameLocal = (obj, base) => (obj ? ((lang === "zh" && obj[base + "_zh"]) || obj[base + "_en"] || obj[base] || "") : "");
  const ci = uiState.searchCheckin;
  const co = uiState.searchCheckout;
  const hasDates = /^\d{4}-\d{2}-\d{2}$/.test(ci) && /^\d{4}-\d{2}-\d{2}$/.test(co) && ci < co;
  const ev = hasDates
    ? evaluateProductForStay(product, ci, co)
    : { state: "need_dates", cancelLine: "", totalPrice: 0 };

  /* Thumbnail */
  const imgs = cardImagesF(product, room);
  let imgIdx = uiState.cardImgIdx[product.id] || 0;
  if (imgIdx >= imgs.length) imgIdx = 0;
  uiState.cardImgIdx[product.id] = imgIdx;

  const thumbHtml = imgs.length === 0
    ? `<div class="pc-thumb pc-no-image">No Image</div>`
    : `<div class="pc-thumb" data-pc-thumb="${escapeHtml(product.id)}">
        <img src="${escapeHtml(imgs[imgIdx].data_url)}" alt="" />
        ${imgs.length > 1
          ? `<div class="pc-thumb-nav">
              <button type="button" data-pc-prev="${escapeHtml(product.id)}">&#8249;</button>
              <button type="button" data-pc-next="${escapeHtml(product.id)}">&#8250;</button>
             </div>`
          : ""}
       </div>`;

  /* 인원추가요금: 검색 요청 객실 중 최대 인원 > 객실 기준 인원 */
  const reqMax = paxTotals(uiState.search || {}).maxRoom;
  const overStd = reqMax > 0 && room.standard_occupancy != null && reqMax > Number(room.standard_occupancy);
  const extraWarn = overStd
    ? `<div class="pc-extra-warn">⚠ ${escapeHtml(lang === "en" ? "Additional per-person charges may apply." : "인원추가요금이 발생할 수 있습니다.")}</div>`
    : "";

  /* Content — 뱃지=숙소명 / 객실명 / 상품명 / 데이터(📐크기·🛏침대·👥인원) / 대표시설 */
  const placeName = nameLocal(place, "place_name") || place.place_name || "-";
  const roomName = nameLocal(room, "room_name") || room.rm_typ_cd || "-";
  const productName = nameLocal(product, "name") || "-";
  const sizeLine = room.room_size_sqm
    ? `<div class="pc-info-line">📐 ${escapeHtml(lang === "en" ? "Size" : "객실크기")} ${escapeHtml(String(room.room_size_sqm))}㎡</div>`
    : "";
  const bedLineHtml = `<div class="pc-info-line">🛏 ${escapeHtml(lang === "en" ? "Bed" : "침대")} ${escapeHtml(bedLine(room, bedById))}</div>`;
  const occLineHtml = `<div class="pc-info-line">👥 ${escapeHtml(lang === "en" ? "Guests" : "인원")} ${escapeHtml(lang === "en" ? "Base" : "기준")} ${escapeHtml(String(room.standard_occupancy ?? "-"))} / ${escapeHtml(lang === "en" ? "Max" : "최대")} ${escapeHtml(String(room.max_occupancy ?? "-"))}</div>`;

  const pkgOpts = isPkgProduct(product) ? pkgOptionsF(product, hasDates ? ci : "", hasDates ? co : "") : null;
  const Lp = (ko, en) => (lang === "en" ? en : ko);
  // 패키지 티켓 구성 — 객실 정보 아래 한 줄. 1종이면 티켓 이름, 2종 이상이면 「티켓 N종 중 선택」
  // 11-27 PO (가): 카드 아래 티켓 목록 · [펼치기] 버튼 삭제 — 티켓은 상세(예약 화면)에서 확인·선택
  const pkgLine = !pkgOpts ? "" : pkgOpts.length <= 1
    ? `<div class="pc-pkg">🎫 ${escapeHtml(pkgOpts[0] ? pkgOptNameF(pkgOpts[0], Lp) : "")}</div>`
    : `<div class="pc-pkg pc-pkg-multi">
        <div class="pc-pkg-head">🎫 ${escapeHtml(Lp(`티켓 ${pkgOpts.length}종 중 선택`, `Choose from ${pkgOpts.length} tickets`))}</div>
      </div>`;
  const contentHtml = `<div class="pc-content">
    <div class="pc-badges"><div class="pc-place-badge">${escapeHtml(placeName)}</div>${pkgOpts ? `<span class="pc-pkg-badge">${escapeHtml(Lp("패키지", "Package"))}</span>` : ""}</div>
    <div class="pc-room-name">${escapeHtml(roomName)}</div>
    <div class="pc-product-name">${escapeHtml(productName)}</div>
    <div class="pc-data">
      ${sizeLine}
      ${bedLineHtml}
      ${occLineHtml}
    </div>
    <div class="pc-chips">${roomFeaturedChips(room, maps)}</div>
    ${pkgLine}
    ${extraWarn}
  </div>`;

  /* Price panel — 상세보기 / 취소정책(무료=파랑·불가=빨강) / 회원가 */
  const cancelText = ev.cancelLine || "";
  const isFree = !!ev.cancelFree;
  const cancelHtml = cancelText
    ? `<div class="pc-cancel ${isFree ? "pc-cancel-free" : "pc-cancel-no"}">${escapeHtml(cancelText)}</div>`
    : "";
  let priceHtml;
  if (!hasDates) {
    priceHtml = `<div class="pc-state muted">${escapeHtml(t("searchNeedCheckout"))}</div>`;
  } else if (ev.state === "ok" && pkgOpts) {
    // [가정] 목록 가격 = 숙소 + 가장 싼 티켓 1장, "~부터" (P-2 미결)
    priceHtml = `<div class="pc-price-box"><div class="pc-member-label">${escapeHtml(Lp("패키지 · 부터", "Package from"))}</div><div class="pc-price">${escapeHtml(formatWon(ev.totalPrice + pkgMinTicketF(pkgOpts)))}~</div><div class="pc-pkg-note">${escapeHtml(Lp("객실 + 티켓 1장 기준 · 예약 시 티켓 선택", "Room + 1 ticket · choose tickets when booking"))}</div></div>`;
    if ((normalizePax().rooms || []).length > 1) priceHtml += `<div class="pc-pkg-1room">${escapeHtml(Lp("패키지는 객실 1개만 예약 가능 · 객실 수를 1로 바꿔 주세요", "1 room per package booking · set rooms to 1"))}</div>`; // 2객실 이상 검색 시 미리 안내 (PO 11-26)
  } else if (ev.state === "ok") {
    priceHtml = `<div class="pc-price-box"><div class="pc-member-label">${escapeHtml(t("memberRate"))}</div><div class="pc-price">${escapeHtml(formatWon(ev.totalPrice))}</div></div>`;
  } else {
    const label = {
      sale_out:  t("saleClosed"),
      no_inv:    t("noInv"),
      closed:    t("closed"),
      cutoff:    t("cutoff"),
      soldout:   t("soldout"),
      bad_dates: t("badDates"),
    }[ev.state] || "";
    priceHtml = `<div class="pc-state">${escapeHtml(label)}</div>`;
  }

  const pricePanelHtml = `<div class="pc-price-panel">
    <button type="button" class="btn-room-detail js-open-rd" data-product-id="${escapeHtml(product.id)}">${escapeHtml(t("roomDetail"))} →</button>
    ${cancelHtml}
    ${priceHtml}
  </div>`;

  return `<article class="product-card js-book-card" id="pcard-${escapeHtml(product.id)}" data-product-id="${escapeHtml(product.id)}">
    ${thumbHtml}
    ${contentHtml}
    ${pricePanelHtml}
  </article>`;
}

/* 적응형 — 모바일에서 필터는 [필터 ▾]로 접고 펼침 (PC는 늘 펼침 · 버튼 숨김) */
let lsFilterOpen = false;
function lsFilterOpenCls() { return lsFilterOpen ? " open" : ""; }
function lsFilterTgHtml() { const en = uiState.lang === "en"; return `<button type="button" class="ls-filter-tg">${en ? "Filter" : "필터 · 정렬"} <span>${lsFilterOpen ? "▲" : "▼"}</span></button><div class="ls-filter-body">`; }
if (!window.__lsFilterWired) {
  window.__lsFilterWired = true;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".ls-filter-tg"); if (!b) return;
    lsFilterOpen = !lsFilterOpen;
    const a = b.closest(".ls-filter"); a.classList.toggle("open", lsFilterOpen); b.querySelector("span").textContent = lsFilterOpen ? "▲" : "▼";
  });
}

/* ─── Product cards block ─── */
function productCardsHtml(place, maps, bedById) {
  const list = productsForPlace(place.id);
  if (!list.length) {
    return `<div class="empty-state">${escapeHtml(t("noProductsPlace"))}</div>`;
  }
  const rooms   = loadJson(STORAGE_ROOMS, []);
  const roomById = new Map(rooms.map((r) => [r.id, r]));
  const ci = uiState.searchCheckin;
  const co = uiState.searchCheckout;
  const hasDates = /^\d{4}-\d{2}-\d{2}$/.test(ci) && /^\d{4}-\d{2}-\d{2}$/.test(co) && ci < co;

  const cards = list
    .map((p) => {
      const room = roomById.get(p.room_id);
      if (!room) return "";
      return productCardHtml(place, room, p, maps, bedById);
    })
    .join("");

  const allUnavailable = hasDates && list.every((p) => {
    const room = roomById.get(p.room_id);
    if (!room) return true;
    return evaluateProductForStay(p, ci, co).state !== "ok";
  });

  const notice = allUnavailable
    ? `<div class="search-notice">${escapeHtml(t("noProductsSearch"))}</div>`
    : "";

  return notice + cards;
}

/* ─── Main (히어로 + 서치바 + 추천 섹션) ─── */
function heroOn(h, todayStr) {
  if (h.force_off) return false;
  const s = String(h.period_start || "").slice(0, 10);
  const e = String(h.period_end || "").slice(0, 10);
  if (s && todayStr < s) return false;
  if (e && todayStr > e) return false;
  return true;
}

/* ─── 메인 추천 섹션 ─── */
function sectionOn(s, todayStr) {
  if (s.visible === false) return false;
  const st = String(s.period_start || "").slice(0, 10);
  const en = String(s.period_end || "").slice(0, 10);
  if (st && todayStr < st) return false;
  if (en && todayStr > en) return false;
  return true;
}

/** 객실의 '최저가부터' 판매가 + 대표 상품 id (재고 있고 마감 아닌 최저 판매가) */
function roomStartingPrice(room, allProducts) {
  const products = allProducts.filter((p) => p.room_id === room.id && p.visibility !== "N");
  const roomInv = Array.isArray(room.inventory) ? room.inventory : [];
  const byDate = new Map(roomInv.map((r) => [String(r.date || "").trim(), r]));
  let min = null;
  let productId = products[0] ? products[0].id : null;
  for (const p of products) {
    const pinv = Array.isArray(p.inventory) ? p.inventory : [];
    for (const pr of pinv) {
      const rr = byDate.get(String(pr.date || "").trim());
      if (!rr || rr.closed === true) continue;
      const stockRaw = rr.avlb_cnt != null ? rr.avlb_cnt : rr.stock;
      if ((parseInt(String(stockRaw).replace(/\D/g, ""), 10) || 0) <= 0) continue;
      if (!roomMarginSellableF(pr.margin_type, pr.margin_value)) continue; // 마진 0원 날 제외
      const price = computeSellPriceFront(rr.price, pr.margin_type, pr.margin_value);
      if (price > 0 && (min === null || price < min)) { min = price; productId = p.id; }
    }
  }
  return { min, productId, hasProduct: products.length > 0 };
}

/** 섹션 대상 객실 목록 (필터·정렬 반영) */
function sectionRooms(section, tabKey, placeById, allRooms, allProducts) {
  const catOf = (p) => (String(p?.category || "").toUpperCase() === "CONDO" ? "condo" : "hotel");
  const visibleRoom = (r) => {
    if (r.visibility === "HIDE") return false;
    const pl = placeById.get(r.place_id);
    return pl && pl.visibility !== "HIDE";
  };
  if (section.room_mode === "manual") {
    // 수동 선택: 지정 순서 유지
    const order = section.room_ids || [];
    const roomById = new Map(allRooms.map((r) => [r.id, r]));
    return order.map((id) => roomById.get(id)).filter((r) => r && visibleRoom(r));
  }
  // 자동: 카테고리·숙소 필터 + 정렬
  const cats = Array.isArray(section.cat_1depth) && section.cat_1depth.length ? section.cat_1depth : ["hotel", "condo"];
  const activeCats = tabKey && tabKey !== "__all__" && cats.includes(tabKey) ? [tabKey] : cats;
  const placeIds = section.place_ids && section.place_ids.length ? new Set(section.place_ids) : null;
  let rooms = allRooms.filter((r) => {
    if (!visibleRoom(r)) return false;
    const pl = placeById.get(r.place_id);
    if (!activeCats.includes(catOf(pl))) return false;
    if (placeIds && !placeIds.has(r.place_id)) return false;
    return true;
  });
  const priceOf = (r) => { const s = roomStartingPrice(r, allProducts); return s.min == null ? Infinity : s.min; };
  const nameOf = (r) => (r.room_name_en || r.room_name || r.rm_typ_cd || "").toLowerCase();
  if (section.sort_type === "price") rooms.sort((a, b) => priceOf(a) - priceOf(b));
  else if (section.sort_type === "az") rooms.sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
  else if (section.sort_type === "za") rooms.sort((a, b) => nameOf(b).localeCompare(nameOf(a)));
  // popular: 등록 순 유지
  return rooms.slice(0, 12);
}

function roomCardHtml(room, placeById, allProducts, L) {
  const pl = placeById.get(room.place_id);
  const placeName = pl ? (localizeField(pl, "place_name") || pl.place_name || "") : "";
  const roomName = room.room_name_en || room.room_name || room.rm_typ_cd || "Room";
  const imgs = roomImages(room);
  const thumb = imgs.length
    ? `<img src="${escapeHtml(imgs[0].data_url)}" alt="" style="width:100%;height:100%;object-fit:cover">`
    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#bbb;font-size:12px;background:#f1f1ee">No Image</div>`;
  const occ = room.standard_occupancy != null
    ? `${L("기준", "Base")} ${room.standard_occupancy} / ${L("최대", "Max")} ${room.max_occupancy ?? "?"}`
    : "";
  const size = room.room_size_sqm ? `${room.room_size_sqm}m²` : "";
  const sp = roomStartingPrice(room, allProducts);
  const priceHtml = sp.min != null
    ? `<span style="font-size:15px;font-weight:800;color:#161b25">${formatWon(sp.min)} ~</span>`
    : `<span style="font-size:12px;color:#aaa">${L("요금 문의", "Ask price")}</span>`;
  const canOpen = sp.hasProduct && sp.productId;
  return `<div class="rec-card" style="flex:0 0 240px;width:240px;border:1px solid #ececec;border-radius:10px;overflow:hidden;background:#fff;display:flex;flex-direction:column">
      <div style="width:100%;aspect-ratio:4/3;background:#f1f1ee">${thumb}</div>
      <div style="padding:11px 12px 13px;display:flex;flex-direction:column;gap:5px;flex:1">
        <div style="font-size:11px;color:#8a8a8a">${escapeHtml(placeName)}</div>
        <div style="font-size:14px;font-weight:700;color:#222;line-height:1.35;min-height:38px">${escapeHtml(roomName)}</div>
        <div style="font-size:11px;color:#666;display:flex;flex-direction:column;gap:2px">
          ${occ ? `<span>👥 ${escapeHtml(occ)}</span>` : ""}
          ${size ? `<span>▭ ${escapeHtml(size)}</span>` : ""}
        </div>
        <div style="text-align:right;margin-top:auto;padding-top:6px">${priceHtml}</div>
        <button class="rec-cta" ${canOpen ? `data-open-product="${escapeHtml(sp.productId)}"` : "disabled"} style="width:100%;margin-top:6px;background:${canOpen ? "#161b25" : "#ccc"};color:#fff;border:none;border-radius:6px;padding:9px;font-size:12.5px;font-weight:600;cursor:${canOpen ? "pointer" : "not-allowed"}">${L("예약 확인", "Check Availability")}</button>
      </div>
    </div>`;
}

/* 티켓 추천 섹션 — 대상 상품 (수동/자동) */
function ticketSectionProducts(s, gmap) {
  let list = loadTicketProducts().filter((p) => ticketVisibleNow(p, gmap));
  if (s.ticket_mode === "manual") {
    const ids = Array.isArray(s.ticket_product_ids) ? s.ticket_product_ids : [];
    const byId = new Map(list.map((p) => [p.id, p]));
    return ids.map((id) => byId.get(id)).filter(Boolean); // 지정 순서 유지
  }
  const cats = Array.isArray(s.ticket_cats) ? s.ticket_cats : [];
  if (cats.length) list = list.filter((p) => cats.includes(p.category_1));
  if (s.ticket_sort === "name") list.sort((a, b) => a.name_en.localeCompare(b.name_en));
  else list.sort((a, b) => ticketMinPrice(a, gmap) - ticketMinPrice(b, gmap));
  return list.slice(0, 12);
}
/* 티켓 추천 카드 — 숙소 추천 카드(.rec-card)와 동일 규격 */
function ticketRecCardHtml(p, gmap, L) {
  const img = ticketImg(p);
  const thumb = img
    ? `<img src="${escapeHtml(img)}" alt="" style="width:100%;height:100%;object-fit:cover">`
    : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#bbb;font-size:12px;background:#f1f1ee">No Image</div>`;
  const min = ticketMinPrice(p, gmap);
  const g = gmap.get(p.spec_coupon_id);
  const cat = ticketCatByKo(p.category_1) || {};
  const catLabel = ticketCatEnLabel(p);
  const priceHtml = `<span style="font-size:15px;font-weight:800;color:#161b25">${formatWon(min)} ~</span>`;
  return `<div class="rec-card js-tkrec-card" data-cat="${escapeHtml(p.category_1)}" data-pid="${escapeHtml(p.id)}" style="flex:0 0 240px;width:240px;border:1px solid #ececec;border-radius:10px;overflow:hidden;background:#fff;display:flex;flex-direction:column;cursor:pointer">
      <div style="width:100%;aspect-ratio:4/3;background:#f1f1ee">${thumb}</div>
      <div style="padding:11px 12px 13px;display:flex;flex-direction:column;gap:5px;flex:1">
        <div style="font-size:11px;color:#8a8a8a">${escapeHtml(catLabel)}</div>
        <div style="font-size:14px;font-weight:700;color:#222;line-height:1.35;min-height:38px">${escapeHtml(p.name_en)}</div>
        <div style="font-size:11px;color:#666;display:flex;flex-direction:column;gap:2px"><span>🎫 ${L("오픈형", "Open")}</span><span>👥 ${ticketPaxLabel(productRows(p, gmap), L)}</span></div>
        <div style="text-align:right;margin-top:auto;padding-top:6px"><span style="font-size:11px;color:#888">${L("최저", "From")}</span> ${priceHtml}</div>
        <button class="rec-cta" style="width:100%;margin-top:6px;background:#161b25;color:#fff;border:none;border-radius:6px;padding:9px;font-size:12.5px;font-weight:600;cursor:pointer">${L("예약하기", "Book")}</button>
      </div>
    </div>`;
}

/* ═══ 메인 추천 섹션 v2 — 숙소(상품 단위 · 룸온리/패키지) · 티켓 · 투어를 한 섹션에 (PO 11-26 · 라이브 Recommendation v2 기준) ═══
 *  카드 한도 = 한 줄 8장, 탭을 켜면 탭마다 8장 · 매진된 숙소·투어는 예약 가능한 카드 뒤로 · 카드 0장이면 섹션 자체를 그리지 않음
 *  이전 방식 섹션(숙소형 room_ids · 티켓형)은 읽을 때만 v2 모양으로 바꿔 그대로 보여 준다(저장소는 그대로) */
const REC_LIMIT_F = 8;
function recNormF(s) {
  if (!s) return null;
  if (s.v === 2) return { ...s, scope: { stay: (s.scope && s.scope.stay) || [], ticket: (s.scope && s.scope.ticket) || [], tour: (s.scope && s.scope.tour) || [] }, place_ids: s.place_ids || [], ticket_types: s.ticket_types || [], items: s.items || [] };
  const base = { ...s, v: 2, viewall_use: !!s.viewall_use };
  if (s.type === "ticket") {
    const cats = (s.ticket_cats || []).length ? s.ticket_cats : null;
    return { ...base, scope: { stay: [], ticket: cats || [], tour: [] }, ticket_all: !cats, place_ids: [], ticket_types: [], mode: s.ticket_mode === "manual" ? "manual" : "auto", sort_type: s.ticket_sort === "name" ? "az" : "price", items: (s.ticket_product_ids || []).map((id) => ({ k: "ticket", id })), tab_enabled: false, viewall_url: s.viewall_url || "#/ticket/search" };
  }
  return { ...base, scope: { stay: s.cat_1depth || [], ticket: [], tour: [] }, place_ids: s.place_ids || [], ticket_types: [], mode: s.room_mode === "manual" ? "manual" : "auto", sort_type: s.sort_type || "price", items: (s.room_ids || []).map((id) => ({ k: "room", id })), tab_enabled: !!s.tab_enabled };
}
function recTicketTopsF() { return loadTicketCategories().filter((c) => !c.parent_id).sort((a, b) => (a.order || 0) - (b.order || 0)); }
function recTicketScopeF(n) { return n.ticket_all ? recTicketTopsF().map((c) => c.name_ko) : n.scope.ticket; }
/** 숙소 상품 최저 판매가 — 오늘 이후 · 재고 있고 마감 아닌 날 · 패키지 판매 OFF 날 제외 */
function recStayMinF(p, room) {
  const today = todayKstYmd();
  const byDate = new Map((Array.isArray(room.inventory) ? room.inventory : []).map((r) => [String(r.date || "").trim(), r]));
  let min = null;
  (Array.isArray(p.inventory) ? p.inventory : []).forEach((pr) => {
    const d = String(pr.date || "").trim();
    if (d < today || pr.pkg_sale === "N") return;
    const rr = byDate.get(d); if (!rr || rr.closed === true) return;
    const stock = parseInt(String(rr.avlb_cnt != null ? rr.avlb_cnt : rr.stock).replace(/\D/g, ""), 10) || 0;
    if (stock <= 0) return;
    if (!roomMarginSellableF(pr.margin_type, pr.margin_value)) return; // 마진 0원 날 제외
    const price = computeSellPriceFront(rr.price, pr.margin_type, pr.margin_value);
    if (price > 0 && (min === null || price < min)) min = price;
  });
  return min;
}
/** 투어 — 홈 기준일(오늘+7일 KST)의 상태. 매진 = 그날 운영 옵션이 있고 전부 최대 인원 */
function recTourDayF(p) {
  const ds = addCalendarDaysYmd(todayKstYmd(), 7);
  const ctx = tourCtxF(p);
  const st = tourVisibleOptionsF(p).filter((o) => ctx.sale[o.id] && ctx.sale[o.id].has(ds)).map((o) => tourDayStateF(p, o, ds, ctx));
  return { ds, sold: st.length > 0 && st.every((x) => x.st === "full"), ok: st.some((x) => x.ok) };
}
function recPoolF() {
  const places = loadJson(STORAGE_PLACES, []), rooms = loadJson(STORAGE_ROOMS, []), prods = loadJson(STORAGE_PRODUCTS, []);
  const plById = new Map(places.map((p) => [p.id, p])), rmById = new Map(rooms.map((r) => [r.id, r]));
  const catOf = (pl) => (String((pl && pl.category) || "").toUpperCase() === "CONDO" ? "condo" : "hotel");
  const gmap = specGroupsMap();
  const out = [];
  prods.forEach((p) => {
    const rm = rmById.get(p.room_id); if (!rm) return;
    const pl = plById.get(rm.place_id);
    if (p.visibility === "N" || rm.visibility === "HIDE" || !pl || pl.visibility === "HIDE") return;
    const pkg = isPkgProduct(p);
    let add = 0;
    if (pkg) { const o = pkgOptionsF(p, "", ""); if (!o.length) return; add = pkgMinTicketF(o); } // 고를 티켓이 없는 패키지는 프런트에서 숨김(기존 규칙)
    const base = recStayMinF(p, rm);
    out.push({ k: "stay", id: p.id, p, rm, pl, pkg, cat: catOf(pl), place_id: rm.place_id, price: base == null ? null : base + add, sold: base == null, nm: String(p.name_en || p.name_ko || "").toLowerCase(), created: p.created_at || "" });
  });
  rooms.forEach((r) => {
    const pl = plById.get(r.place_id);
    if (r.visibility === "HIDE" || !pl || pl.visibility === "HIDE") return;
    out.push({ k: "room", id: r.id, rm: r, pl, cat: catOf(pl), place_id: r.place_id, price: roomStartingPrice(r, prods).min, sold: false, nm: String(r.room_name_en || r.room_name || "").toLowerCase(), created: r.created_at || "" });
  });
  loadTicketProducts().forEach((p) => {
    if (!ticketVisibleNow(p, gmap)) return;
    out.push({ k: "ticket", id: p.id, p, cat1: p.category_1 || "", cat2: p.category_2 || "", price: ticketMinPrice(p, gmap), sold: false, nm: String(p.name_en || "").toLowerCase(), created: p.created_at || "" });
  });
  loadTourProductsF().forEach((p) => {
    if (!tourProductVisibleF(p)) return;
    const d = recTourDayF(p);
    out.push({ k: "tour", id: p.id, p, cat: p.category_id, price: tourFromPriceF(p), sold: d.sold, ds: d.ds, ok: d.ok, nm: String(p.name_en || p.name_zh || "").toLowerCase(), created: p.created_at || p.updated || "" });
  });
  return { out, gmap, prods, plById };
}
function recInScopeF(n, it) {
  if (it.k === "stay" || it.k === "room") return n.scope.stay.includes(it.cat) && (!n.place_ids.length || n.place_ids.includes(it.place_id));
  if (it.k === "ticket") {
    if (!recTicketScopeF(n).includes(it.cat1)) return false;
    const ts = n.ticket_types.filter((t) => t.startsWith(it.cat1 + ">"));
    return !ts.length || ts.includes(it.cat1 + ">" + it.cat2);
  }
  return it.k === "tour" && n.scope.tour.includes(it.cat);
}
function recSlotsF(n, L, plById) {
  const out = [];
  if (n.place_ids.length) n.place_ids.forEach((pid) => { const pl = plById.get(pid); out.push({ key: "pl:" + pid, label: pl ? localizeField(pl, "place_name") || pl.place_name : pid }); });
  else n.scope.stay.forEach((c) => out.push({ key: "sc:" + c, label: c === "condo" ? L("콘도", "Condo") : L("호텔", "Hotel") }));
  const cats = loadTicketCategories();
  recTicketScopeF(n).forEach((c1) => {
    const top = cats.find((c) => c.name_ko === c1 && !c.parent_id);
    const ts = n.ticket_types.filter((t) => t.startsWith(c1 + ">"));
    if (ts.length) ts.forEach((t) => { const sub = top && cats.find((c) => c.parent_id === top.id && c.name_ko === t.split(">")[1]); out.push({ key: "tt:" + t, label: L(t.split(">")[1], (sub && sub.name_en) || t.split(">")[1]) }); });
    else out.push({ key: "tc:" + c1, label: L(c1, (top && top.name_en) || c1) });
  });
  const tcs = loadTourCatsF();
  n.scope.tour.forEach((id) => { const c = tcs.find((x) => x.id === id); out.push({ key: "to:" + id, label: c ? tourL(c.name_ko || c.name_en, c.name_en, c.name_zh) : id }); });
  return out;
}
function recSlotOfF(n, it) {
  if (it.k === "stay" || it.k === "room") return n.place_ids.length ? "pl:" + it.place_id : "sc:" + it.cat;
  if (it.k === "ticket") { const t = it.cat1 + ">" + it.cat2; return n.ticket_types.includes(t) ? "tt:" + t : "tc:" + it.cat1; }
  return "to:" + it.cat;
}
/** 섹션 카드 고르기 — 수동: 정한 순서 / 자동: 정렬 → 매진(숙소·투어)은 뒤로 → 8장(탭이면 탭마다) */
function recSelectF(n, pool, L) {
  let list;
  if (n.mode === "manual") {
    const by = new Map(pool.out.map((x) => [x.k + ":" + x.id, x]));
    list = n.items.map((x) => by.get(x.k + ":" + x.id)).filter((it) => it && recInScopeF(n, it));
  } else {
    list = pool.out.filter((it) => it.k !== "room" && recInScopeF(n, it));
    const pr = (x) => (x.price == null ? Infinity : x.price);
    if (n.sort_type === "az") list.sort((a, b) => a.nm.localeCompare(b.nm));
    else if (n.sort_type === "za") list.sort((a, b) => b.nm.localeCompare(a.nm));
    else if (n.sort_type === "popular") list.sort((a, b) => String(b.created).localeCompare(String(a.created))); // 라이브: 투어 인기순 = 최신 등록순
    else list.sort((a, b) => pr(a) - pr(b));
  }
  const back = (arr) => arr.filter((x) => !(x.sold && x.k !== "ticket")).concat(arr.filter((x) => x.sold && x.k !== "ticket"));
  const slots = recSlotsF(n, L, pool.plById);
  if (n.tab_enabled && slots.length >= 2) {
    const per = new Map(slots.map((s) => [s.key, []]));
    list.forEach((it) => { const k = recSlotOfF(n, it); if (per.has(k)) per.get(k).push(it); });
    const tabs = slots.filter((s) => per.get(s.key).length).map((s) => ({ ...s, cards: back(per.get(s.key)).slice(0, REC_LIMIT_F) }));
    const inc = new Set(tabs.flatMap((t) => t.cards));
    return { tabs, all: back(list.filter((x) => inc.has(x))) };
  }
  return { tabs: null, all: back(list).slice(0, REC_LIMIT_F) };
}
const REC_CARD_CSS = "flex:0 0 240px;width:240px;border:1px solid #ececec;border-radius:10px;overflow:hidden;background:#fff;display:flex;flex-direction:column;cursor:pointer";
function recImgF(url) {
  return url ? `<img src="${escapeHtml(url)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#bbb;font-size:12px;background:#f1f1ee">No Image</div>`;
}
function recCardShellF(o, L) {
  return `<div class="rec-card js-rec-go" ${o.attr} style="${REC_CARD_CSS}">
      <div style="position:relative;width:100%;aspect-ratio:4/3;background:#f1f1ee">${recImgF(o.img)}${o.sold ? `<span class="rec-sold">${escapeHtml(L("매진", "Sold Out"))}</span>` : ""}</div>
      <div style="padding:11px 12px 13px;display:flex;flex-direction:column;gap:5px;flex:1">
        <div style="font-size:11px;color:#8a8a8a">${escapeHtml(o.label)}${o.badge || ""}</div>
        <div style="font-size:14px;font-weight:700;color:#222;line-height:1.35;min-height:38px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${escapeHtml(o.title)}</div>
        ${o.sub ? `<div style="font-size:11px;color:#666">${o.sub}</div>` : ""}
        <div style="text-align:right;margin-top:auto;padding-top:6px">${o.price != null ? `<span style="font-size:11px;color:#888">${escapeHtml(o.from || L("최저", "From"))}</span> <span style="font-size:15px;font-weight:800;color:#161b25">${formatWon(o.price)} ~</span>` : ""}</div>
        <button class="rec-cta" style="width:100%;margin-top:6px;background:${o.sold ? "#6b7280" : "#161b25"};color:#fff;border:none;border-radius:6px;padding:9px;font-size:12.5px;font-weight:600;cursor:pointer">${escapeHtml(o.cta)}</button>
      </div>
    </div>`;
}
function recStayCardF(it, L) {
  const nl = (obj, b) => (obj ? ((uiState.lang === "zh" && obj[b + "_zh"]) || (uiState.lang === "ko" && obj[b + "_ko"]) || obj[b + "_en"] || obj[b] || "") : "");
  const img = (cardImagesF(it.p, it.rm)[0] || {}).data_url || "";
  return recCardShellF({
    attr: `data-rec-stay="${escapeHtml(it.id)}" data-place="${escapeHtml(it.pl.id)}" data-pcat="${escapeHtml(String(it.pl.category || "HOTEL").toUpperCase() === "CONDO" ? "CONDO" : "HOTEL")}" data-pkg="${it.pkg ? "1" : ""}"`, img, sold: it.sold,
    label: localizeField(it.pl, "place_name") || it.pl.place_name || "",
    badge: ` <span class="rec-kind ${it.pkg ? "pkg" : ""}">${escapeHtml(it.pkg ? L("패키지", "Package") : L("룸온리", "Room Only"))}</span>`,
    title: nl(it.p, "name") || nl(it.rm, "room_name") || "-",
    sub: recRoomInfoF(it.rm, L),
    price: it.sold ? null : it.price, from: it.pkg ? L("패키지 · 부터", "Package from") : L("최저", "From"),
    cta: it.sold ? L("다른 날짜 선택", "Select Different Date") : L("예약 확인", "Check Availability"),
  }, L);
}
/** 추천 카드 객실 정보 — 라이브 카드와 같은 3줄(침대 · 크기 · 인원) */
function recRoomInfoF(rm, L) {
  const rows = [`<span>🛏 ${escapeHtml(bedLine(rm, loadBedMap()))}</span>`];
  if (rm.room_size_sqm) rows.push(`<span>▭ ${escapeHtml(String(rm.room_size_sqm))}m²</span>`);
  rows.push(`<span>👥 ${escapeHtml(L("기준", "Base"))} ${escapeHtml(String(rm.standard_occupancy ?? "-"))} / ${escapeHtml(L("최대", "Max"))} ${escapeHtml(String(rm.max_occupancy ?? "-"))}</span>`);
  return `<div class="rec-rinfo">${rows.join("")}</div>`;
}
function recTourCardF(it, L) {
  const c = loadTourCatsF().find((x) => x.id === it.cat);
  return recCardShellF({
    attr: `data-rec-tour="${escapeHtml(it.id)}" data-ds="${escapeHtml(it.ok ? it.ds : "")}"`, img: tourThumbF(it.p) || (((it.p.images || {}).mo || [])[0] || {}).data_url || "", sold: it.sold,
    label: c ? tourL(c.name_ko || c.name_en, c.name_en, c.name_zh) : "",
    badge: ` <span class="rec-kind tour">${escapeHtml(L("투어", "Tour"))}</span>`,
    title: tourTx(it.p, "name") || (c ? c.name_en : "") || "-",
    price: it.price, cta: it.sold ? L("다른 날짜 선택", "Select Different Date") : L("예약하기", "Book Now"),
  }, L);
}
function recCardF(it, pool, L) {
  if (it.k === "stay") return recStayCardF(it, L);
  if (it.k === "tour") return recTourCardF(it, L);
  if (it.k === "ticket") return ticketRecCardHtml(it.p, pool.gmap, L);
  return roomCardHtml(it.rm, pool.plById, pool.prods, L); // 이전 방식(객실 단위)으로 고른 항목
}

/* ═══ 홈 D안 카드 (디자이너 홈 D안 · PO 11-27) ═══
 *  상품 수 기준(모든 섹션 · 탭이면 보는 탭): 1개 = 큰 타일 1장 · 2개 = 큰 타일 2장 · 3개 이상 = 세로형 카드 가로 넘김
 *  큰 타일 = 사진 전체 딤 · 1뎁스는 상품명 위 연보라 (PO 11-27 (가)) · 세로형 카드 = 1뎁스 보라 */
const D_IC = (n) => `<img src="assets/d/icon-fill_${n}-sm.png" alt="">`;
const dAmt = (n) => Number(n || 0).toLocaleString("en-US");
/** 카드 최저가 날짜의 남은 객실 수 (오늘 이후 · 판매 가능한 날 중 판매가가 가장 낮은 날) */
function recStayLeftF(p, room) {
  const today = todayKstYmd();
  const byDate = new Map((Array.isArray(room.inventory) ? room.inventory : []).map((r) => [String(r.date || "").trim(), r]));
  let best = null;
  (Array.isArray(p.inventory) ? p.inventory : []).forEach((pr) => {
    const d = String(pr.date || "").trim();
    if (d < today || pr.pkg_sale === "N") return;
    const rr = byDate.get(d); if (!rr || rr.closed === true) return;
    const stock = parseInt(String(rr.avlb_cnt != null ? rr.avlb_cnt : rr.stock).replace(/\D/g, ""), 10) || 0;
    if (stock <= 0 || !roomMarginSellableF(pr.margin_type, pr.margin_value)) return;
    const price = computeSellPriceFront(rr.price, pr.margin_type, pr.margin_value);
    if (price > 0 && (!best || price < best.price)) best = { price, stock };
  });
  return best ? best.stock : null;
}
const REC_LOW_STOCK_F = 3; // [가정] 남은 객실 3개 이하면 「Only N rooms left」 — 라이브 기준 미확인 (PO 확인 필요 · 11-27)
function recViewF(it, pool, L) {
  if (it.k === "stay") {
    const nl = (obj, b) => (obj ? ((uiState.lang === "zh" && obj[b + "_zh"]) || (uiState.lang === "ko" && obj[b + "_ko"]) || obj[b + "_en"] || obj[b] || "") : "");
    const rm = it.rm;
    const specs = [`<span class="d-spec">${D_IC("bed")}${escapeHtml(bedLine(rm, loadBedMap()))}</span>`];
    if (rm.room_size_sqm) specs.push(`<span class="d-spec">${D_IC("area")}${escapeHtml(String(rm.room_size_sqm))}m²</span>`);
    specs.push(`<span class="d-spec">${D_IC("users")}${escapeHtml(L("최대", "Max"))} ${escapeHtml(String(rm.max_occupancy ?? "-"))}</span>`);
    return {
      cls: "js-rec-go", attr: `data-rec-stay="${escapeHtml(it.id)}" data-place="${escapeHtml(it.pl.id)}" data-pcat="${escapeHtml(String(it.pl.category || "HOTEL").toUpperCase() === "CONDO" ? "CONDO" : "HOTEL")}" data-pkg="${it.pkg ? "1" : ""}"`,
      img: (cardImagesF(it.p, rm)[0] || {}).data_url || "", sold: it.sold,
      ovl: localizeField(it.pl, "place_name") || it.pl.place_name || "",
      kind: `<span class="rec-kind ${it.pkg ? "pkg" : ""}">${escapeHtml(it.pkg ? L("패키지", "Package") : L("룸온리", "Room Only"))}</span>`,
      title: nl(it.p, "name") || nl(rm, "room_name") || "-",
      badge: (() => { if (it.sold) return ""; const left = recStayLeftF(it.p, rm); return left != null && left <= REC_LOW_STOCK_F ? (left === 1 ? L("1실 남음", "Only 1 room left") : L(`${left}실 남음`, `Only ${left} rooms left`)) : ""; })(),
      mid: `<div class="d-specs">${specs.join("")}</div>`,
      tsub: `${bedLine(rm, loadBedMap())}${rm.room_size_sqm ? " · " + rm.room_size_sqm + "m²" : ""} · ${L("최대", "Max")} ${rm.max_occupancy ?? "-"}`,
      pl: it.pkg ? L("패키지 · 부터", "Package from") : L("1박", "Per night"), price: it.sold ? null : it.price,
    };
  }
  if (it.k === "ticket") {
    const p = it.p;
    return {
      cls: "js-tkrec-card", attr: `data-cat="${escapeHtml(p.category_1)}" data-pid="${escapeHtml(p.id)}"`,
      img: ticketImg(p), sold: false, ovl: ticketCatEnLabel(p).replace(" › ", " ∙ "), title: p.name_en || "-", badge: "",
      mid: `<div style="display:flex;flex-direction:column;gap:2px"><span class="d-usage">${D_IC("ticket")}${escapeHtml(L("오픈형", "Open"))}</span><span class="d-usage">${D_IC("users")}${escapeHtml(ticketPaxLabel(productRows(p, pool.gmap), L))}</span></div>`,
      tsub: L("오픈형", "Open"), pl: L("최저", "From"), price: it.price,
    };
  }
  if (it.k === "tour") {
    const c = loadTourCatsF().find((x) => x.id === it.cat);
    return {
      cls: "js-rec-go", attr: `data-rec-tour="${escapeHtml(it.id)}" data-ds="${escapeHtml(it.ok ? it.ds : "")}"`,
      img: tourThumbF(it.p) || (((it.p.images || {}).mo || [])[0] || {}).data_url || "", sold: it.sold,
      ovl: c ? tourL(c.name_ko || c.name_en, c.name_en, c.name_zh) : "", title: tourTx(it.p, "name") || (c ? c.name_en : "") || "-", badge: "",
      mid: "", tsub: "", pl: L("최저", "From"), price: it.price,
    };
  }
  return null; // 이전 방식(객실 단위) 항목 — 예전 카드로 그림
}
function dPriceHtml(v, L) {
  if (v.price == null) return `<div class="d-price"><span class="pl">${escapeHtml(v.pl)}</span><span class="amount"><span class="til">${escapeHtml(L("요금 문의", "Ask price"))}</span></span></div>`;
  return `<div class="d-price"><span class="pl">${escapeHtml(v.pl)}</span><span class="amount"><span class="cur">KRW</span><span class="amt">${dAmt(v.price)}</span><span class="til">~</span></span></div>`;
}
function dCardF(it, pool, L) {
  const v = recViewF(it, pool, L);
  if (!v) return recCardF(it, pool, L);
  const ctaTxt = v.sold ? L("다른 날짜 선택", "Select Different Date") : L("확인하기", "Check");
  return `<article class="d-card rec-card ${v.cls}" ${v.attr}>
    <div class="media">${v.img ? `<img src="${escapeHtml(v.img)}" alt="" loading="lazy">` : `<span class="noimg">No Image</span>`}${v.sold ? `<span class="d-badge sold">${escapeHtml(L("매진", "Sold Out"))}</span>` : v.badge ? `<span class="d-badge">${escapeHtml(v.badge)}</span>` : ""}</div>
    <div class="body">
      <div style="display:flex;flex-direction:column;gap:6px">${v.ovl || v.kind ? `<div class="d-ovl-row">${v.ovl ? `<span class="d-ovl">${escapeHtml(v.ovl)}</span>` : ""}${v.kind || ""}</div>` : ""}<h3 class="ttl">${escapeHtml(v.title)}</h3></div>
      ${v.mid}
      <div class="d-price-row">${dPriceHtml(v, L)}<span class="d-btn-dark ${v.sold ? "sold" : ""}">${escapeHtml(ctaTxt)}</span></div>
    </div></article>`;
}
function dTileF(it, pool, L) {
  const v = recViewF(it, pool, L);
  if (!v) return recCardF(it, pool, L);
  const ctaTxt = v.sold ? L("다른 날짜 선택", "Select Different Date") : L("확인하기", "Check");
  return `<article class="d-tile rec-card ${v.cls}" ${v.attr}>${v.img ? `<img src="${escapeHtml(v.img)}" alt="" loading="lazy">` : ""}<div class="scrim"></div>
    ${v.sold ? `<span class="d-badge sold badge-k">${escapeHtml(L("매진", "Sold Out"))}</span>` : v.badge ? `<span class="d-badge badge-k">${escapeHtml(v.badge)}</span>` : ""}
    <div class="bottom"><div class="copy">${v.ovl || v.kind ? `<div class="d-ovl-row">${v.ovl ? `<span class="d-ovl ovl">${escapeHtml(v.ovl)}</span>` : ""}${v.kind || ""}</div>` : ""}<span class="name">${escapeHtml(v.title)}</span>
      ${v.price != null ? `<span class="tp"><span class="from">${escapeHtml(String(v.pl).toUpperCase())}</span><span class="cur">KRW</span><span class="amt">${dAmt(v.price)}</span><span class="cur">~</span></span>` : `<span class="tp tp-empty"></span>`}</div>
      <span class="d-btn-white">${escapeHtml(ctaTxt)}</span></div></article>`;
}

function mainSectionsHtml(app, L, todayStr) {
  const sections = loadJson(STORAGE_MAIN_SECTION, [])
    .filter((s) => sectionOn(s, todayStr))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  if (!sections.length) return "";
  const pool = recPoolF();
  if (!uiState.sectionTab) uiState.sectionTab = {};
  const T = (o, k) => (uiState.lang === "en" ? o[k + "_en"] || o[k + "_ko"] || o[k + "_zh"] : uiState.lang === "zh" ? o[k + "_zh"] || o[k + "_en"] || o[k + "_ko"] : o[k + "_ko"] || o[k + "_en"] || o[k + "_zh"]) || "";
  const arrowCss = "position:absolute;top:38%;z-index:3;width:34px;height:34px;border-radius:50%;border:1px solid #e2e2e2;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);cursor:pointer;font-size:16px";
  const blocks = sections.map((s) => {
    const n = recNormF(s);
    const sel = recSelectF(n, pool, L);
    if (!sel.all.length) return ""; // 카드 0장 → 섹션 없음(라이브 규칙)
    let active = "__all__", tabsHtml = "", cardsList = sel.all;
    if (sel.tabs) {
      active = uiState.sectionTab[s.id] && sel.tabs.some((t) => t.key === uiState.sectionTab[s.id]) ? uiState.sectionTab[s.id] : "__all__";
      if (active !== "__all__") cardsList = sel.tabs.find((t) => t.key === active).cards;
      const tb = (key, label) => `<button class="d-chip rec-tab ${key === active ? "on" : ""}" data-section="${escapeHtml(s.id)}" data-tab="${escapeHtml(key)}">${escapeHtml(label)}</button>`;
      tabsHtml = `<div class="d-chips">${tb("__all__", L("전체", "All"))}${sel.tabs.map((t) => tb(t.key, t.label)).join("")}</div>`;
    }
    const title = T(s, "title") || L("추천", "Recommended");
    const subtitle = T(s, "subtitle");
    const vurl = String(s.viewall_url || "");
    const vlabel = T(s, "viewall_label") || L("전체 보기", "View all");
    const vattr = vurl ? `href="${escapeHtml(vurl)}" ${/^https:\/\//.test(vurl) ? `target="_blank" rel="noopener"` : ""}` : "";
    const viewAll = s.viewall_use && vurl ? `<a class="d-ghost" ${vattr}>${escapeHtml(vlabel)} →</a>` : "";
    const moreM = s.viewall_use && vurl ? `<a class="d-more-m" ${vattr}>${escapeHtml(vlabel)} →</a>` : "";
    const cnt = cardsList.length;
    const body = cnt <= 2
      ? `<div class="d-tiles ${cnt === 1 ? "one" : "two"}">${cardsList.map((it) => dTileF(it, pool, L)).join("")}</div>`
      : `<div class="d-rail-box">${cnt > 4 ? `<button class="d-arrow prev rec-arrow" data-dir="-1" aria-label="Previous"><svg width="24" height="24" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.0833 5L7.08325 10L12.0833 15"/></svg></button><button class="d-arrow next rec-arrow" data-dir="1" aria-label="Next"><svg width="24" height="24" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9165 5L12.9165 10L7.9165 15"/></svg></button>` : ""}
          <div class="d-rail rec-strip">${cardsList.map((it) => dCardF(it, pool, L)).join("")}</div></div>`;
    return `<section class="d-sec rec-sec" data-sec="${escapeHtml(s.id)}" data-layout="${cnt === 1 ? "one" : cnt === 2 ? "two" : "rail"}">
        <div class="d-sec-head"><div class="d-sec-title"><h2>${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div>${viewAll}</div>
        ${tabsHtml}
        ${body}
        ${moreM}
      </section>`;
  });
  return `<div class="d-home">${blocks.join("")}</div>`;
}

function wireMainSections(app) {
  // 고른 칩(탭)이 칩 줄 맨 왼쪽에 오게 (PO 11-27)
  app.querySelectorAll(".d-chips").forEach((row) => { const on = row.querySelector(".d-chip.on"); if (on && on.dataset.tab !== "__all__") row.scrollLeft += on.getBoundingClientRect().left - row.getBoundingClientRect().left - parseFloat(getComputedStyle(row).paddingLeft || 0); });
  // 탭 전환
  app.querySelectorAll(".rec-tab").forEach((btn) => btn.addEventListener("click", () => {
    uiState.sectionTab[btn.dataset.section] = btn.dataset.tab;
    renderMain(app);
  }));
  // 좌우 스크롤
  app.querySelectorAll(".rec-arrow").forEach((btn) => btn.addEventListener("click", () => {
    const strip = btn.closest(".d-rail-box, div").querySelector(".rec-strip");
    if (strip) { const c = strip.querySelector(".d-card, .rec-card"); strip.scrollBy({ left: (parseInt(btn.dataset.dir, 10) || 1) * (c ? c.offsetWidth + 24 : 300), behavior: "smooth" }); }
  }));
  // 이전 방식(객실) 카드 → 객실 상세
  app.querySelectorAll(".rec-cta[data-open-product]").forEach((btn) => btn.addEventListener("click", () => {
    openRoomDetail(btn.dataset.openProduct);
  }));
  // 숙소 상품(룸온리·패키지) 카드 → 상품 상세 / 투어 카드 → 상품 페이지(날짜 = 오늘+7, 옵션 미선택)
  app.querySelectorAll(".js-rec-go").forEach((c) => c.addEventListener("click", () => {
    if (c.dataset.recStay) { // 라이브와 같게 숙소 상세로 이동 · 패키지 카드면 「패키지」 필터 (PO 11-26)
      if (!uiState.selectedPlaceByCategory) uiState.selectedPlaceByCategory = {};
      uiState.selectedPlaceByCategory[c.dataset.pcat] = c.dataset.place;
      uiState.bridgeFilter = { order: "low", roomTypes: [], ptype: c.dataset.pkg ? "PACKAGE" : "" };
      location.hash = "#/bridge/" + c.dataset.pcat;
      return;
    }
    if (c.dataset.recTour) {
      const S = tourStateF(c.dataset.recTour);
      S.date = c.dataset.ds || ""; S.optId = ""; S.qty = {};
      location.hash = "#/tour/p/" + encodeURIComponent(c.dataset.recTour);
    }
  }));
  // 티켓 추천 카드 → 해당 카테고리 브릿지
  app.querySelectorAll(".js-tkrec-card").forEach((c) => c.addEventListener("click", () => {
    uiState.ticketFocusId = c.dataset.pid;
    location.hash = "#/ticket/bridge/" + encodeURIComponent(c.dataset.cat);
  }));
}

/* ─── 인원(객실별) 모델 ─── */
function defaultPax() { return { rooms: [{ adults: 2, children: 0, childAges: [] }] }; }
function normalizePax() {
  if (!uiState.pax || !Array.isArray(uiState.pax.rooms) || !uiState.pax.rooms.length) uiState.pax = defaultPax();
  return uiState.pax;
}
/** 총 인원·최대 객실 인원(가장 인원 많은 객실)·객실 수 */
function paxTotals(pax) {
  const rooms = (pax && pax.rooms) || [];
  let total = 0, maxRoom = 0;
  rooms.forEach((r) => { const g = (r.adults || 0) + (r.children || 0); total += g; if (g > maxRoom) maxRoom = g; });
  return { total, maxRoom, roomCount: rooms.length };
}

/* ─── 날짜 선택 (디자인 D안 · PO 11-27) ───
 *  PC(1024 이상) = 2달 팝오버 · 태블릿·모바일 = 전체 화면 12달 · 숙소 = 기간 / 티켓·투어 = 하루
 *  고르는 동안은 임시값(uiState.calTmp) · [Apply]를 눌러야 반영 · 닫으면 취소
 *  숙소 최대 6박 — 체크인 + 6박을 넘는 날은 누를 수 없고 안내 문구 · 체크인을 다시 누르면 처음부터 (통합정책서 3.7-06 · 라이브 기준) */
const MAX_STAY_NIGHTS_F = 6;
const D_SVG = (d, s, cls) => `<svg class="si ${cls || ""}" width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d.map((p) => `<path d="${p}"/>`).join("")}</svg>`;
const D_CHEV_D = (s) => `<svg class="si d-fchev" width="${s || 16}" height="${s || 16}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.33331 6.33398L7.99998 10.0007L11.6666 6.33398"/></svg>`;
const D_CHEV_L = D_SVG(["M12.0833 5L7.08325 10L12.0833 15"], 20), D_CHEV_R = D_SVG(["M7.9165 5L12.9165 10L7.9165 15"], 20);
const D_CLOSE = `<svg class="si" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"/></svg>`;
const D_MINUS = `<svg class="si" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3.75 9H14.25"/></svg>`;
const D_PLUS = `<svg class="si" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M9 3.75V14.25M3.75 9H14.25"/></svg>`;
function calYmdParts(ymd) { const p = String(ymd || "").split("-"); return { y: +p[0], m: +p[1], d: +p[2] }; }
function calFirstOfMonth(ymd) { const { y, m } = calYmdParts(ymd); return `${y}-${String(m).padStart(2, "0")}-01`; }
function calAddMonths(ymd, delta) { const { y, m } = calYmdParts(ymd); const dt = new Date(y, (m - 1) + delta, 1); return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-01`; }
const dNights = (a, b) => (a && b ? Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5) : 0);
const dNightsTxt = (n, L) => (n ? L(`${n}박`, `${n} night${n > 1 ? "s" : ""}`) : "");
/** 날짜 표기(연도 포함) = YYYY.MM.DD(요일) — 예약 · 결제 · 완료 · 취소 문구 */
function fmtYMDw(ymd) { return /^\d{4}-\d{2}-\d{2}$/.test(String(ymd || "")) ? `${ymd.slice(0, 4)}.${fmtMD(ymd)}` : String(ymd || ""); }
/** 날짜 표기 = MM.DD(요일) — 연도는 달력 제목에만 (PO 11-27 · 숙소·티켓·투어 공통) */
function fmtMD(ymd) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ""))) return String(ymd || "");
  const dt = new Date(ymd + "T00:00:00"), w = dt.getDay();
  const wd = uiState.lang === "ko" ? "일월화수목금토"[w] : uiState.lang === "zh" ? ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][w] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][w];
  return `${ymd.slice(5, 7)}.${ymd.slice(8, 10)}(${wd})`;
}
const isWebW = () => window.matchMedia("(min-width: 1024px)").matches;
/** 한 달 그리기 — 디자인 monthHTML · full = 전체 화면용 */
function dMonthHtml(monthFirstYmd, t, minYmd, maxYmd, L, full) {
  const { y, m } = calYmdParts(monthFirstYmd);
  const first = new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate();
  const title = uiState.lang === "ko" ? `${y}년 ${m}월` : new Date(y, m - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
  const cells = [];
  for (let i = 0; i < first; i++) cells.push("<span></span>");
  for (let d = 1; d <= n; d++) {
    const ymd = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    let c = "day";
    if (ymd === t.ci || ymd === t.co) c += " sel";
    if (t.ci && t.co && ymd > t.ci && ymd < t.co) c += " in";
    if (t.ci && t.co && ymd === t.ci) c += " rs";
    if (t.ci && t.co && ymd === t.co) c += " re";
    const dis = (minYmd && ymd < minYmd) || (maxYmd && ymd > maxYmd);
    cells.push(`<button type="button" class="${c} cal-day" data-day="${ymd}" ${dis ? "disabled" : ""}><span>${d}</span></button>`);
  }
  while (cells.length % 7) cells.push("<span></span>");
  const weeks = []; for (let i = 0; i < cells.length; i += 7) weeks.push(`<div class="wk">${cells.slice(i, i + 7).join("")}</div>`);
  const wds = (uiState.lang === "ko" ? ["일", "월", "화", "수", "목", "금", "토"] : ["S", "M", "T", "W", "T", "F", "S"]).map((w) => `<span>${w}</span>`).join("");
  return full ? `<div class="fm"><h3>${title}</h3><div class="dm-days">${weeks.join("")}</div></div>`
    : `<div class="dm"><div class="dm-t">${title}</div><div class="wds">${wds}</div><div class="dm-days">${weeks.join("")}</div></div>`;
}
/** 날짜 선택 창 — mode "range"(숙소) / "single"(티켓·투어) */
function dDatePickerHtml(mode, minYmd, L) {
  const t = uiState.calTmp || { ci: "", co: "" };
  const st = mode === "single" ? (t.ci ? "single" : "none") : !t.ci ? "none" : !t.co ? "ci" : "range";
  const maxYmd = mode === "range" && st === "ci" ? addCalendarDaysYmd(t.ci, MAX_STAY_NIGHTS_F) : "";
  const nn = dNights(t.ci, t.co);
  const sumTxt = st === "single" ? fmtMD(t.ci) : mode === "single" ? L("날짜를 고르세요", "Select a date") : st === "none" ? L("체크인 날짜를 고르세요", "Select check-in date") : st === "ci" ? `${fmtMD(t.ci)} – ${L("체크아웃을 고르세요", "Select check-out")}` : `${fmtMD(t.ci)} – ${fmtMD(t.co)} · ${dNightsTxt(nn, L)}`;
  const note = mode === "range" && st === "ci" ? `<div class="d-maxstay" role="note">${escapeHtml(L(`최대 ${MAX_STAY_NIGHTS_F}박까지 예약할 수 있습니다. 체크인 날짜를 다시 누르면 바꿀 수 있습니다.`, `Maximum stay is ${MAX_STAY_NIGHTS_F} nights. Tap the check-in date again to change it.`))}</div>` : "";
  const canApply = st === "range" || st === "single";
  if (isWebW()) {
    const left = uiState.calMonth || calFirstOfMonth(t.ci || minYmd);
    const canPrev = left > calFirstOfMonth(minYmd);
    return `<div class="dpop" role="dialog" aria-label="${mode === "single" ? "Select date" : "Select dates"}">
      <div class="dnav"><button type="button" class="dnav-b cal-prev" ${canPrev ? "" : "disabled"} aria-label="Previous month">${D_CHEV_L}</button><span class="dnav-t">${escapeHtml(mode === "single" ? L("날짜 선택", "Select a date") : L("체크인 · 체크아웃 선택", "Select check-in and check-out"))}</span><button type="button" class="dnav-b cal-next" aria-label="Next month">${D_CHEV_R}</button></div>
      <div class="dmonths">${dMonthHtml(left, t, minYmd, maxYmd, L)}${dMonthHtml(calAddMonths(left, 1), t, minYmd, maxYmd, L)}</div>
      ${note}
      <div class="dfoot-w"><span class="dsum${st === "none" ? " ph" : ""}">${escapeHtml(sumTxt)}</span><div class="dact"><button type="button" class="btn-ghost-d" id="calReset">${escapeHtml(L("초기화", "Reset"))}</button><button type="button" class="d-btn-primary" id="calDone" ${canApply ? "" : "disabled"}>${escapeHtml(L("적용", "Apply"))}</button></div></div>
    </div>`;
  }
  const start = calFirstOfMonth(minYmd);
  const wds = (uiState.lang === "ko" ? ["일", "월", "화", "수", "목", "금", "토"] : ["S", "M", "T", "W", "T", "F", "S"]).map((w) => `<span>${w}</span>`).join("");
  const fsum = st === "single" ? fmtMD(t.ci) : mode === "single" ? L("날짜를 고르세요", "Select a date") : st === "none" ? L("체크인을 고르세요", "Select check-in") : st === "ci" ? `${fmtMD(t.ci)} – ${L("체크아웃?", "Check-out?")}` : `${fmtMD(t.ci)} – ${fmtMD(t.co)} · ${dNightsTxt(nn, L)}`;
  return `<div class="d-ov-dim open" data-cal-close></div><div class="dfull open" role="dialog" aria-label="${mode === "single" ? "Select date" : "Select dates"}">
      <div class="ov-head"><h2>${escapeHtml(mode === "single" ? L("날짜 선택", "Select date") : L("날짜 선택", "Select dates"))}</h2><button type="button" class="ov-close" data-cal-close aria-label="Close">${D_CLOSE}</button></div>
      <div class="wds">${wds}</div>
      <div class="fmonths">${Array.from({ length: 12 }, (_, i) => dMonthHtml(calAddMonths(start, i), t, minYmd, maxYmd, L, true)).join("")}</div>
      ${note}
      <div class="dfoot-f"><span class="dsum${st === "none" ? " ph" : ""}">${escapeHtml(fsum)}</span><button type="button" class="d-btn-primary btn-m" id="calDone" ${canApply ? "" : "disabled"}>${escapeHtml(L("적용", "Apply"))}</button></div>
    </div>`;
}
/** 날짜 고르기 — 체크인을 다시 누르면 처음부터 · 체크인보다 앞 날짜 = 새 체크인 · 최대 6박 */
function dPickDay(mode, day) {
  const t = uiState.calTmp || (uiState.calTmp = { ci: "", co: "" });
  if (mode === "single") { t.ci = day; t.co = ""; return; }
  if (t.ci && !t.co && day === t.ci) { t.ci = ""; return; } // 「Tap the check-in date again to change it」
  if (!t.ci || t.co || day <= t.ci) { t.ci = day; t.co = ""; return; }
  if (dNights(t.ci, day) > MAX_STAY_NIGHTS_F) return; // 막힌 날짜(화면에서도 누를 수 없음)
  t.co = day;
}

/* ─── 인원 선택 (디자인 D안 · 객실 1개 고정 — 라이브 정책 · 통합정책서 3.7-07) ─── */
const D_AGES = (L) => [L("1세 미만", "Under 1"), ...Array.from({ length: 17 }, (_, i) => L(`${i + 1}세`, `${i + 1} year${i ? "s" : ""}`))];
const D_ROOM_MAX = 8; // 1객실 최대 8명 (기존 규칙)
function dGuestText(r, L) {
  const a = r.adults || 0, c = r.children || 0;
  return uiState.lang === "ko" ? `성인 ${a}${c ? ` · 아동 ${c}` : ""} · 객실 1` : `${a} adult${a > 1 ? "s" : ""}${c ? ` · ${c} child${c > 1 ? "ren" : ""}` : ""} · 1 room`;
}
function dGuestBodyHtml(L, s) {
  const r = uiState.paxTmp || { adults: 2, children: 0, childAges: [] };
  const g = r.adults + r.children;
  const row = (k, lbl, min) => `<div class="g-row"><span class="g-lbl">${escapeHtml(lbl)}</span><div class="stp"><button type="button" class="pax-step" data-field="${k}" data-dir="-1" aria-label="Decrease ${lbl}" ${r[k] <= min ? "disabled" : ""}>${D_MINUS}</button><b>${r[k]}</b><button type="button" class="pax-step" data-field="${k}" data-dir="1" aria-label="Increase ${lbl}" ${g >= D_ROOM_MAX ? "disabled" : ""}>${D_PLUS}</button></div></div>`;
  const ages = D_AGES(L);
  const ageRows = r.childAges.map((v, i) => {
    const open = uiState.paxAgeOpen === i;
    return `<div class="ages" data-age="${i}"><span class="age-l">${escapeHtml(L(`아동 ${i + 1} 나이`, `Age of child ${i + 1}`))}</span>
      <button type="button" class="age-sel${v === "" || v == null ? " ph" : ""}" data-age-sel="${i}" aria-expanded="${open}"><span>${escapeHtml(v === "" || v == null ? L("나이 선택", "Select age") : ages[+v])}</span>${D_CHEV_D(20)}</button>
      ${open ? `<div class="age-list"><div class="age-scroll">${ages.map((a, j) => `<button type="button" class="age-opt" data-age-i="${i}" data-v="${j}" aria-selected="${String(v) === String(j)}">${escapeHtml(a)}</button>`).join("")}</div><div class="age-more">${escapeHtml(L("… 아래로 더 있음", "… scroll for more"))}</div></div>` : ""}</div>`;
  }).join("");
  return `${row("adults", L("성인", "Adults"), 1)}<div class="g-div"></div>${row("children", L("아동", "Children"), 0)}${ageRows}
    <p class="g-note">${escapeHtml(L("예약 1건 = 객실 1개 · 최대 8명", "1 room per booking · up to 8 guests"))}</p>`;
}
function dGuestPickerHtml(L) {
  if (isWebW()) return `<div class="gpop" role="dialog" aria-label="Guests">${dGuestBodyHtml(L)}<div class="g-sp"></div><button type="button" class="d-btn-primary btn-m" id="paxDone">${escapeHtml(L("적용", "Apply"))}</button></div>`;
  return `<div class="d-ov-dim open" data-pax-close></div><div class="sheet sh-guest open" role="dialog" aria-label="Guests"><div class="sh-handle"><i></i></div>
      <div class="ov-head"><h2>${escapeHtml(L("인원", "Guests"))}</h2><button type="button" class="ov-close" data-pax-close aria-label="Close">${D_CLOSE}</button></div>
      <div class="sh-body">${dGuestBodyHtml(L)}</div><div class="sh-foot"><button type="button" class="d-btn-primary btn-l" id="paxDone">${escapeHtml(L("적용", "Apply"))}</button></div></div>`;
}
/** 단일 날짜 칸 (티켓 사용일 · 투어일) — 디자인 검색 칸 */
function singleDateFieldHtml(label, sel, minYmd, L) {
  return `<div class="cal-wrap d-fwrap"><button type="button" class="d-field${uiState.calOpen ? " on" : ""}" id="sDateBtn"><img src="assets/d/ic-cal.png" alt="" class="d-fic"><span class="txt"><span class="lbl">${escapeHtml(label)}</span><span class="val${sel ? "" : " ph"}">${escapeHtml(sel ? fmtMD(sel) : L("날짜 선택", "Select a date"))}</span></span>${D_CHEV_D()}</button>
        ${uiState.calOpen ? dDatePickerHtml("single", minYmd, L) : ""}</div>`;
}

/* ─── 로딩 오버레이 ─── */
/* ═══ 안내·확인 팝업 (PO 11-30) — 브라우저 기본 알림 창(alert·confirm) 대신 사이트 디자인 · 공지 팝업 틀 ═══ */
function uiDialog(msg, buttons) {
  document.getElementById("uiDlg")?.remove();
  const ko = uiState.lang === "ko", zh = uiState.lang === "zh";
  const el = document.createElement("div"); el.id = "uiDlg";
  el.innerHTML = `<div class="uid-dim"></div><div class="uid" role="alertdialog" aria-modal="true"><p class="uid-msg"></p><div class="uid-act">${buttons.map((b, i) => `<button type="button" class="${b.primary ? "d-btn-primary" : "d-btn-outline"} btn-m" data-i="${i}">${escapeHtml(b.label || (ko ? "확인" : zh ? "确定" : "OK"))}</button>`).join("")}</div></div>`;
  el.querySelector(".uid-msg").textContent = String(msg == null ? "" : msg);
  const close = () => { el.remove(); document.removeEventListener("keydown", key); };
  const key = (e) => { if (e.key === "Escape") close(); if (e.key === "Enter") { const pb = buttons.findIndex((b) => b.primary); if (pb >= 0) { e.preventDefault(); close(); buttons[pb].onClick && buttons[pb].onClick(); } } };
  el.querySelectorAll(".uid-act button").forEach((btn) => btn.addEventListener("click", () => { close(); const b = buttons[Number(btn.dataset.i)]; b.onClick && b.onClick(); }));
  el.querySelector(".uid-dim").addEventListener("click", close);
  document.addEventListener("keydown", key);
  document.body.appendChild(el);
  setTimeout(() => el.querySelector(".uid-act .d-btn-primary")?.focus(), 0);
}
function uiAlert(msg) { uiDialog(msg, [{ primary: true }]); }
function uiConfirm(msg, okLabel, onOk) { const ko = uiState.lang === "ko"; uiDialog(msg, [{ label: ko ? "취소" : "Cancel" }, { label: okLabel, primary: true, onClick: onOk }]); }
/* 결제 처리 중 (PO 11-30 · 새 디자인) — 흰 카드 + 보라 원형 진행 표시 */
function showLoadingOverlay(text) {
  let ov = document.getElementById("loadingOverlay");
  if (!ov) { ov = document.createElement("div"); ov.id = "loadingOverlay"; document.body.appendChild(ov); }
  ov.className = "ldo";
  ov.innerHTML = `<div class="ldo-card" role="status" aria-live="polite"><div class="ldo-spin"></div><div class="ldo-t">${escapeHtml(text)}</div><div class="ldo-s">${escapeHtml(uiState.lang === "ko" ? "창을 닫거나 뒤로 가지 마세요." : uiState.lang === "zh" ? "请勿关闭或返回此页面。" : "Please don't close or leave this page.")}</div></div>`;
}
function hideLoadingOverlay() { const ov = document.getElementById("loadingOverlay"); if (ov) ov.remove(); }

/* 검색바 「Products」 칸 — 디자인 3차 (12-01): PC = 폭 240 드롭다운 / 1023 이하 = 바텀시트 · 고르면 검색바만 바뀜(이동은 [Search]) — 기존 동작 그대로 */
const D_PRODS = (L) => [["acc", L("숙소", "Stays"), "fill_bed"], ["ticket", L("티켓", "Tickets"), "fill_ticket"], ["tour", L("투어", "Tours"), "fill_bus"]];
function dProdFieldHtml(dom, L) {
  const list = D_PRODS(L); const cur = list.find((x) => x[0] === dom) || list[0];
  const rows = list.map(([v, lb, ic]) => `<button type="button" class="pd-row" data-dom="${v}" aria-selected="${v === dom}"><img src="assets/d3/ic/${ic}.png" alt=""><span>${escapeHtml(lb)}</span>${v === dom ? SR_CHECK : ""}</button>`).join("");
  const pop = !uiState.prodOpen ? "" : isWebW() ? `<div class="pdd" role="listbox">${rows}</div>`
    : `<div class="d-ov-dim open" data-prod-close></div><div class="sheet sh-prod open" role="dialog" aria-label="Products"><div class="sh-handle"><i></i></div><div class="ov-head"><h2>${escapeHtml(L("상품", "Products"))}</h2><button type="button" class="ov-close" data-prod-close aria-label="Close">${D_CLOSE}</button></div><div class="sh-body">${rows}</div></div>`;
  return `<div class="d-fwrap d-prod-wrap"><button type="button" class="d-field${uiState.prodOpen ? " on" : ""}" id="domBtn" aria-expanded="${!!uiState.prodOpen}"><img src="assets/d3/ic/${cur[2]}.png" alt="" class="d-fic"><span class="txt"><span class="lbl">${escapeHtml(L("상품", "Products"))}</span><span class="val">${escapeHtml(cur[1])}</span></span>${D_CHEV_D()}</button>${pop}</div><span class="sdiv sdiv-prod" aria-hidden="true"></span>`;
}
/* ─── 공용 검색바 (메인·검색결과 공유 · 디자인 D안 sbar) ─── */
function renderSearchBar(pax, draft, minYmd, L, topMargin, opts) {
  const r0 = pax.rooms[0] || { adults: 2, children: 0, childAges: [] };
  const isTicket = uiState.searchDomain === "ticket";
  const isTour = uiState.searchDomain === "tour"; // 투어(2026-09-30) — 티켓과 같이 날짜 하루 선택
  // 홈은 검색 카드 탭으로 고른다 → 숨은 선택 상자 / 다른 화면은 칸 하나로 보임
  const domainSel = (opts && opts.hideDomain) ? "" : dProdFieldHtml(isTicket ? "ticket" : isTour ? "tour" : "acc", L); // 디자인 3차 상품 칸 (12-01 · 구 select)
  const wrapOpen = `<div class="sbar d-sbar${isTicket || isTour ? " single" : ""}" style="margin:${topMargin}">`;
  const btn = `<button type="button" id="mainSearch" class="d-search-btn">${escapeHtml(L("검색", "Search"))}</button>`;
  if (isTour) {
    const tMin = tourMinBookableF(); // 예약 마감 = 이용일 전날 23:59 → 내일부터
    if (!uiState.tourSearchDate || uiState.tourSearchDate < tMin) uiState.tourSearchDate = tourDefaultSearchDateF();
    return `${wrapOpen}${domainSel}${singleDateFieldHtml(L("투어일", "Tour date"), uiState.tourSearchDate, tMin, L)}${btn}</div>`;
  }
  if (isTicket) {
    if (!uiState.ticketUseDate) uiState.ticketUseDate = addCalendarDaysYmd(minYmd, 7) || minYmd; // 사용일 디폴트 = 오늘+7일
    return `${wrapOpen}${domainSel}${singleDateFieldHtml(L("사용일", "Usage date"), uiState.ticketUseDate, minYmd, L)}${btn}</div>`;
  }
  const dv = uiState.calOpen && uiState.calTmp ? uiState.calTmp : draft; // 고르는 동안 칸 글자도 바로 바뀜 (디자인)
  const nn = dNights(dv.ci, dv.co);
  const dateVal = dv.ci && dv.co ? `${fmtMD(dv.ci)} – ${fmtMD(dv.co)} · ${dNightsTxt(nn, L)}` : dv.ci ? `${fmtMD(dv.ci)} – ${L("체크아웃 선택", "Select check-out")}` : L("날짜 선택", "Select dates");
  return `${wrapOpen}${domainSel}
      <div class="cal-wrap d-fwrap"><button type="button" class="d-field${uiState.calOpen ? " on" : ""}" id="dateBtn"><img src="assets/d/ic-cal.png" alt="" class="d-fic"><span class="txt"><span class="lbl">${escapeHtml(L("일정", "Dates"))}</span><span class="val">${escapeHtml(dateVal)}</span></span>${D_CHEV_D()}</button>
        ${uiState.calOpen ? dDatePickerHtml("range", minYmd, L) : ""}</div>
      <span class="sdiv" aria-hidden="true"></span>
      <div class="pax-wrap d-fwrap"><button type="button" class="d-field${uiState.paxOpen ? " on" : ""}" id="paxBtn"><img src="assets/d/ic-users.png" alt="" class="d-fic"><span class="txt"><span class="lbl">${escapeHtml(L("인원", "Guests"))}</span><span class="val">${escapeHtml(dGuestText(r0, L))}</span></span>${D_CHEV_D()}</button>
        ${uiState.paxOpen ? dGuestPickerHtml(L) : ""}</div>
      ${btn}
    </div>`;
}

function commitSearch(pax, draft) {
  uiState.search = { ci: draft.ci, co: draft.co, rooms: pax.rooms.map((r) => ({ adults: r.adults, children: r.children, childAges: [...r.childAges] })) };
  uiState.searchCheckin = draft.ci;
  uiState.searchCheckout = draft.co;
}

function wireSearchBar(app, ctx) {
  const { pax, draft, minYmd, L, rerender, onSearch } = ctx;
  // 상품 칸(Stays/Tickets/Tours) — 디자인 3차 (12-01). 바꿔도 화면 이동 없음 — 검색바만 전환, [검색]으로만 이동(2026-10-01 PO)
  const plock = (on) => { const m = on && !isWebW(); document.documentElement.style.overflow = m ? "hidden" : ""; document.body.classList.toggle("d-ov-open", m); };
  app.querySelector("#domBtn")?.addEventListener("click", (e) => { e.stopPropagation(); uiState.prodOpen = !uiState.prodOpen; uiState.calOpen = false; uiState.paxOpen = false; plock(uiState.prodOpen); rerender(); });
  app.querySelectorAll("[data-dom]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation(); const v = b.dataset.dom;
    uiState.searchDomain = v === "ticket" ? "ticket" : v === "tour" ? "tour" : "acc";
    uiState.prodOpen = false; uiState.calOpen = false; uiState.paxOpen = false; plock(false); rerender();
  }));
  app.querySelectorAll("[data-prod-close]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); uiState.prodOpen = false; plock(false); rerender(); }));
  const single = uiState.searchDomain === "ticket" || uiState.searchDomain === "tour";
  const key = uiState.searchDomain === "tour" ? "tourSearchDate" : "ticketUseDate";
  const sMin = uiState.searchDomain === "tour" ? tourMinBookableF() : minYmd;
  const mode = single ? "single" : "range";
  // 전체 화면·바텀시트가 검색 카드(겹침 순서 20) 안에 갇히지 않게 — 열려 있는 동안 body 표시로 위로 올림
  const lock = (on) => { const m = on && !isWebW(); document.documentElement.style.overflow = m ? "hidden" : ""; document.body.classList.toggle("d-ov-open", m); };
  // 날짜 칸 — 열 때 지금 값을 임시값으로 복사 · [Apply]로 반영 · 닫으면 취소
  app.querySelector(single ? "#sDateBtn" : "#dateBtn")?.addEventListener("click", () => {
    uiState.calOpen = !uiState.calOpen; uiState.paxOpen = false; uiState.prodOpen = false;
    if (uiState.calOpen) {
      uiState.calTmp = single ? { ci: uiState[key] || "", co: "" } : { ci: draft.ci || "", co: draft.co || "" };
      uiState.calMonth = calFirstOfMonth(uiState.calTmp.ci || (single ? sMin : minYmd));
    }
    lock(uiState.calOpen); rerender();
  });
  app.querySelector(".cal-prev")?.addEventListener("click", (e) => { e.stopPropagation(); uiState.calMonth = calAddMonths(uiState.calMonth, -1); rerender(); });
  app.querySelector(".cal-next")?.addEventListener("click", (e) => { e.stopPropagation(); uiState.calMonth = calAddMonths(uiState.calMonth, 1); rerender(); });
  app.querySelectorAll(".cal-day").forEach((el) => el.addEventListener("click", (e) => {
    e.stopPropagation(); if (el.disabled) return;
    const fm = app.querySelector(".fmonths"), keep = fm ? fm.scrollTop : 0;
    dPickDay(mode, el.dataset.day); rerender();
    const fm2 = app.querySelector(".fmonths"); if (fm2) fm2.scrollTop = keep; // 전체 화면 스크롤 위치 유지
  }));
  app.querySelector("#calReset")?.addEventListener("click", (e) => { e.stopPropagation(); uiState.calTmp = { ci: "", co: "" }; rerender(); });
  app.querySelectorAll("[data-cal-close]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); uiState.calOpen = false; uiState.calTmp = null; lock(false); rerender(); }));
  app.querySelector("#calDone")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const t = uiState.calTmp || {};
    if (single) { if (!t.ci) return; uiState[key] = t.ci; }
    else { if (!t.ci || !t.co) return; draft.ci = t.ci; draft.co = t.co; }
    uiState.calOpen = false; uiState.calTmp = null; lock(false); rerender();
  });
  if (single) {
    app.querySelector("#mainSearch")?.addEventListener("click", () => {
      uiState.calOpen = false; uiState.prodOpen = false; uiState.srEdit = false; lock(false);
      const tour = uiState.searchDomain === "tour";
      showLoadingOverlay(tour ? L("투어 검색 중…", "Searching tours…") : L("티켓 검색 중…", "Searching tickets…"));
      setTimeout(() => { hideLoadingOverlay(); location.hash = tour ? "#/tour/search" : "#/ticket/search"; render(); }, 400);
    });
    return;
  }
  // 인원 — 객실 1개 고정 (라이브 정책) · 임시값 · [Apply]로 반영
  const r0 = () => (pax.rooms[0] || (pax.rooms[0] = { adults: 2, children: 0, childAges: [] }));
  app.querySelector("#paxBtn")?.addEventListener("click", () => {
    uiState.paxOpen = !uiState.paxOpen; uiState.calOpen = false; uiState.prodOpen = false; uiState.paxAgeOpen = null;
    if (uiState.paxOpen) { const r = r0(); uiState.paxTmp = { adults: r.adults, children: r.children, childAges: [...(r.childAges || [])] }; }
    lock(uiState.paxOpen); rerender();
  });
  app.querySelectorAll(".pax-step").forEach((btn) => btn.addEventListener("click", (e) => {
    e.stopPropagation(); if (btn.disabled) return;
    const t = uiState.paxTmp; const field = btn.dataset.field; const dir = parseInt(btn.dataset.dir, 10);
    const g = t.adults + t.children;
    if (field === "adults") { if (dir > 0) { if (g < D_ROOM_MAX) t.adults++; } else if (t.adults > 1) t.adults--; }
    else { if (dir > 0) { if (g < D_ROOM_MAX) { t.children++; t.childAges.push(""); } } else if (t.children > 0) { t.children--; t.childAges.pop(); } }
    rerender();
  }));
  app.querySelectorAll("[data-age-sel]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); const i = +b.dataset.ageSel; uiState.paxAgeOpen = uiState.paxAgeOpen === i ? null : i; rerender(); }));
  app.querySelectorAll(".age-opt").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); uiState.paxTmp.childAges[+b.dataset.ageI] = b.dataset.v; uiState.paxAgeOpen = null; rerender(); }));
  app.querySelectorAll("[data-pax-close]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); uiState.paxOpen = false; uiState.paxTmp = null; lock(false); rerender(); }));
  app.querySelector("#paxDone")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const t = uiState.paxTmp;
    if (t && t.childAges.some((a) => a === "" || a == null)) { uiAlert(L("아동 나이를 모두 선택하세요.", "Please select all child ages.")); return; }
    if (t) pax.rooms = [{ adults: t.adults, children: t.children, childAges: [...t.childAges] }]; // 객실 1개만
    uiState.paxOpen = false; uiState.paxTmp = null; lock(false); rerender();
  });
  app.querySelector("#mainSearch")?.addEventListener("click", () => {
    uiState.prodOpen = false;
    pax.rooms = [r0()]; // 예전에 여러 객실로 저장된 값이 있어도 1객실로 (라이브 정책)
    const badAges = pax.rooms.some((r) => r.children > 0 && r.childAges.some((a) => a === "" || a == null));
    if (badAges) { uiAlert(L("아동 나이를 모두 선택하세요.", "Please select all child ages.")); uiState.paxOpen = true; rerender(); return; }
    if (!draft.co) draft.co = addCalendarDaysYmd(draft.ci, 1) || draft.ci;
    onSearch();
  });
}

function renderMain(app) {
  if (window.__heroTimer) { clearInterval(window.__heroTimer); window.__heroTimer = null; }
  const today = todayKstYmd();
  const L = (ko, en) => (uiState.lang === "en" ? en || ko || "" : ko || en || "");
  const pax = normalizePax();
  if (!uiState.searchDraft) {
    const ci0 = addCalendarDaysYmd(today, 7) || today;
    uiState.searchDraft = { ci: ci0, co: addCalendarDaysYmd(ci0, 1) || ci0 }; // 최초 1회만 기본 1박
  }
  const minYmd = today;
  const heroes = loadJson(STORAGE_MAIN_HERO, [])
    .filter((h) => h.media_type !== "video" && heroOn(h, today)) // 동영상은 프런트 미연동
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const cfg = loadJson(STORAGE_MAIN_HERO_CFG, { autoplay: true, interval_sec: 5 });
  if (typeof uiState.heroIdx !== "number") uiState.heroIdx = 0;
  if (uiState.heroIdx >= heroes.length) uiState.heroIdx = 0;
  const cur = heroes[uiState.heroIdx];

  // 히어로 (D안 — 둥근 사진 · 가운데 문구 · 유리 화살표 · 검색 카드 위 「1 / N」)
  const heroMedia = cur
    ? `${cur.pc_image ? `<img src="${escapeHtml(cur.pc_image)}" alt="" onerror="this.style.display='none'">` : ""}<div class="d-hero-ov"></div>
       <div class="d-hcopy">
         <div style="display:flex;flex-direction:column;gap:12px;width:100%">${L(cur.title_ko, cur.title_en) ? `<h1 class="d-ht">${escapeHtml(L(cur.title_ko, cur.title_en))}</h1>` : ""}${cur.subtitle_ko || cur.subtitle_en ? `<p class="d-hs">${escapeHtml(L(cur.subtitle_ko, cur.subtitle_en))}</p>` : ""}</div>
         ${cur.cta_use && (cur.cta_label_ko || cur.cta_label_en) ? `<a class="d-btn-glass" href="${escapeHtml(cur.cta_url || "#")}" ${String(cur.cta_url || "").startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${escapeHtml(L(cur.cta_label_ko, cur.cta_label_en))} →</a>` : ""}
       </div>
       ${heroes.length > 1 ? `<div class="d-slide-ctl in-hero"><span class="cnt">${uiState.heroIdx + 1} / ${heroes.length}</span></div>` : ""}
       ${heroes.length > 1 ? `<button class="d-glass prev hero-prev" aria-label="Previous slide"><svg width="24" height="24" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.0833 5L7.08325 10L12.0833 15"/></svg></button><button class="d-glass next hero-next" aria-label="Next slide"><svg width="24" height="24" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9165 5L12.9165 10L7.9165 15"/></svg></button>` : ""}`
    : `<div class="d-hero-empty">등록된 히어로 슬라이드가 없습니다 — 어드민 &gt; 화면관리 &gt; 메인관리</div>`;
  const dom = uiState.searchDomain === "ticket" ? "ticket" : uiState.searchDomain === "tour" ? "tour" : "acc";
  const itab = (v, label, icon) => `<button type="button" class="d-itab ${dom === v ? "on" : ""}" data-dom="${v}" role="tab" aria-selected="${dom === v}"><span class="box">${icon}</span>${label}</button>`;
  const searchBar = `<div class="d-search-wrap"><div class="d-search-box">
      ${heroes.length > 1 ? `<div class="d-slide-ctl"><button class="hero-prev" aria-label="Previous slide"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.0833 5L7.08325 10L12.0833 15"/></svg></button><span class="cnt">${uiState.heroIdx + 1} / ${heroes.length}</span><span class="dots" aria-hidden="true">${heroes.map((_, i) => `<i class="${i === uiState.heroIdx ? "on" : ""}" data-hero-go="${i}"></i>`).join("")}</span><button class="hero-next" aria-label="Next slide"><svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9165 5L12.9165 10L7.9165 15"/></svg></button></div>` : ""}
      <div class="d-search">
        <div class="d-itabs" role="tablist">${itab("acc", "Stays", `<img src="assets/d/ic-tab-stay.png" alt="">`)}${itab("ticket", "Tickets", `<img src="assets/d/ic-bookings.png" alt="">`)}${itab("tour", "Tours", `<img src="assets/d/ic-tab-ticket.png" alt="">`)}</div>
        <div class="d-sbody">${renderSearchBar(pax, uiState.searchDraft, minYmd, L, "0", { hideDomain: true })}</div>
      </div></div></div>`;
  const heroHtml = `<section class="d-hero"><div class="d-hero-media main-hero" style="${cur ? "" : "height:220px"}">${heroMedia}</div>`;

  const sectionsHtml = mainSectionsHtml(app, L, today);

  app.innerHTML = heroHtml + searchBar + `</section>` + sectionsHtml;
  wireMainSections(app);
  // 검색 카드 탭 (Stays · Tickets · Tours) — 기존 도메인 선택과 같은 동작
  app.querySelectorAll(".d-itab").forEach((b) => b.addEventListener("click", () => {
    const v = b.dataset.dom; // 홈은 탭으로 상품을 고름 — Products 칸 없음 (PO 12-02 · 12-01 select 교체 때 탭이 안 바뀌던 문제 수정)
    uiState.searchDomain = v === "ticket" ? "ticket" : v === "tour" ? "tour" : "acc";
    uiState.calOpen = false; uiState.paxOpen = false; uiState.prodOpen = false;
    document.documentElement.style.overflow = ""; document.body.classList.remove("d-ov-open");
    renderMain(app);
  }));

  // 히어로 슬라이더 이벤트
  app.querySelectorAll("[data-hero-go]").forEach((b) => b.addEventListener("click", () => { uiState.heroIdx = +b.dataset.heroGo; renderMain(app); }));
  app.querySelectorAll(".hero-prev").forEach((b) => b.addEventListener("click", () => { uiState.heroIdx = (uiState.heroIdx - 1 + heroes.length) % heroes.length; renderMain(app); }));
  app.querySelectorAll(".hero-next").forEach((b) => b.addEventListener("click", () => { uiState.heroIdx = (uiState.heroIdx + 1) % heroes.length; renderMain(app); }));
  if (cfg.autoplay && heroes.length > 1) {
    window.__heroTimer = setInterval(() => { uiState.heroIdx = (uiState.heroIdx + 1) % heroes.length; renderMain(app); }, Math.max(1, cfg.interval_sec) * 1000);
  }

  // 검색바 (공용) — 검색 시 로딩 2초 후 검색결과로 이동
  wireSearchBar(app, {
    pax, draft: uiState.searchDraft, minYmd, L,
    rerender: () => renderMain(app),
    onSearch: () => {
      commitSearch(pax, uiState.searchDraft);
      showLoadingOverlay(L("검색 중…", "Searching…"));
      setTimeout(() => { location.hash = "#/search"; hideLoadingOverlay(); }, 2000);
    },
  });
}

/** 공용 리스팅 — 검색결과(mode="search") / 전체 둘러보기(mode="bridge") */
/* ═══════════════════════════════════════════════════════════════════════
 *  검색 결과 3종 (숙소 · 티켓 · 투어) — 디자인 3차 시안 화면 (PO 12-01)
 *  · 기능·정책은 그대로: 필터 · 정렬 · 상품 단위 카드 · 가격 계산 · 예약 흐름 (프로토타입이 기준, 시안은 디자인 가이드)
 *  · 바뀐 것(화면): 가로형 목록 카드 · PC 왼쪽 필터 사이드바(개수 표시) · 정렬 드롭다운 · 모바일 요약 바(위에 고정) + 위에서 내려오는 검색 수정 창
 *  · PO 12-01 결정
 *    - 매진 객실도 회색 카드로 맨 뒤 (라이브와 같게)
 *    - 추가 요금 안내 = 기준 인원을 넘을 때만 (우리 기준 · 라이브는 항상 표시 → 개발사에 차이 전달)
 *    - 가격 = 「210,230 KRW / 6 nights」 (객실 1개 기준 전체 박 합계 — 계산은 그대로)
 *    - 숙소 = [Detail] 상세 팝업 + [Booking] 예약 · 상품명 = Detail 팝업 · 카드 빈 곳은 반응 없음 (PO 12-02 확정 · 버튼만)
 *    - 티켓 · 투어 = 카드를 누르면 지금처럼 이동 (Detail 버튼 없음)
 *    - 남은 객실 배지(3개 이하 · REC_LOW_STOCK_F) · 투어 카드 사진 · Resort map 팝업(우리 Resort Map 화면) · Show more 없음
 *    - 모바일: 메뉴바는 스크롤하면 올라가고 검색 요약 바 + 필터 줄([Filters] · 정렬 · Resort map)이 위에 붙음 (PO 12-02) · 뒤로가기 줄 없음
 *  · PO 12-02 피드백: 날짜 고를 때 목록 깜빡임 → 검색바만 다시 그림 · 카드 등장 효과는 새 검색 때만 · 제목 아래 설명 줄 삭제 · 「· n sold out」 삭제(개수엔 매진 포함)
 *    매진 카드 = 「Sold out」 + [Change dates](날짜 달력 열림 · 검색바 강조) · PC 검색 띠 고정 · 왼쪽 필터 안 스크롤 · 사진 확대 시 옆 사진 비침 수정 · 환불 불가 강조
 * ═══════════════════════════════════════════════════════════════════════ */
const SR_IC = (n, cls) => `<img src="assets/d3/ic/${n}.png" alt="" class="${cls || "sr-ic"}">`;
const SR_SEARCH_SVG = `<svg class="si" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2L17 17"/></svg>`;
const SR_ARROW = `<svg class="si" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8h9M8.5 4l4 4-4 4"/></svg>`;
const SR_FILTER_SVG = `<svg class="si" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3"/></svg>`;
const SR_SORT_SVG = `<svg class="si" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v10M2.5 10.5L5 13l2.5-2.5M11 13V3M8.5 5.5L11 3l2.5 2.5"/></svg>`;
const SR_CHECK = `<svg class="si" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>`;
const SR_MAP_SVG = `<svg class="si" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 4l4-1.6 4.4 1.6 4-1.6v9.6l-4 1.6-4.4-1.6-4 1.6z"/><path d="M5.8 2.4v9.6M10.2 4v9.6"/></svg>`;
/** 숫자 + 통화 + 단위 — 「320,000 KRW / 1 night」 · 최저가는 「6,100 ~ KRW / ticket」 (물결 = 최저가 · From 삭제 PO 12-02 3차) */
const SR_WARN = `<svg class="si" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.8v3.6M8 11h.01"/></svg>`;
function srAmtHtml(n, unit, from) {
  const ko = uiState.lang === "ko";
  const num = (Math.max(0, Number(n) || 0)).toLocaleString(ko ? "ko-KR" : "en-US");
  return ko ? `<div class="lc-amt"><b>${num}</b>${from ? `<span class="tl">~</span>` : ""}<span class="cur">원</span>${unit ? `<span class="unit">/ ${escapeHtml(unit)}</span>` : ""}</div>`
    : `<div class="lc-amt"><span class="cur">KRW</span><b>${num}</b>${from ? `<span class="tl">~</span>` : ""}${unit ? `<span class="unit">/ ${escapeHtml(unit)}</span>` : ""}</div>`; // 「KRW 250,000 ~ / 1 night」 (PO 12-02)
}
/** 사진 넘김 — 밀어서(모바일·태블릿) · 화살표(PC) · 점 */
function lcPhotoHtml(imgs, badge) {
  if (!imgs.length) return `<div class="lc-ph lc-noimg"><span>No Image</span>${badge || ""}</div>`;
  const many = imgs.length > 1;
  return `<div class="lc-ph"><div class="lc-track">${imgs.map((u) => `<span class="lc-sl"><img src="${escapeHtml(u)}" alt="" loading="lazy" draggable="false"></span>`).join("")}</div>
    ${many ? `<button type="button" class="lc-arr prev" data-lc-step="-1" aria-label="Previous photo">${D_CHEV_L}</button><button type="button" class="lc-arr next" data-lc-step="1" aria-label="Next photo">${D_CHEV_R}</button><div class="lc-dots">${imgs.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>` : ""}
    ${badge || ""}</div>`;
}
/** 검색바만 다시 그림 — 날짜·인원·상품 칸을 바꿀 때 목록은 그대로 (PO 12-02 「날짜 고를 때 목록 깜빡임」) */
function srBarSwap(app, makeHtml, wire) {
  const sb = app.querySelector(".srx .sr-bar .sbar");
  if (!sb) { render(); return; }
  const w = document.createElement("div"); w.innerHTML = String(makeHtml()).trim();
  sb.replaceWith(w.firstElementChild);
  wire(app.querySelector(".srx .sr-bar"));
  if (uiState.srEdit) document.documentElement.style.overflow = "hidden"; // 모바일 검색 수정 창이 열려 있으면 뒤 화면 고정 유지
}
/** 카드 등장 효과는 새 검색(조건이 바뀐 첫 화면)에서만 — 필터·정렬로 다시 그릴 때는 없음 */
function srAnimOnce(key) { const on = uiState.srAnimKey !== key; uiState.srAnimKey = key; return on; }
/** 모바일 요약 바 글자 2줄 */
function srSumLines(kind, L) {
  if (kind === "ticket") return [uiState.ticketUseDate ? fmtMD(uiState.ticketUseDate) : L("날짜 선택", "Select a date"), L("티켓", "Tickets")];
  if (kind === "tour") return [uiState.tourSearchDate ? fmtMD(uiState.tourSearchDate) : L("날짜 선택", "Select a date"), tourL("투어", "Tours", "旅游")];
  const s = uiState.search || {};
  const r0 = (s.rooms && s.rooms[0]) || (normalizePax().rooms[0]);
  return [s.ci && s.co ? `${fmtMD(s.ci)} – ${fmtMD(s.co)} · ${dNightsTxt(dNights(s.ci, s.co), L)}` : L("날짜 선택", "Select dates"), dGuestText(r0, L)];
}
/** 검색 띠(PC·태블릿 그대로 · 모바일은 요약 바 → 위에서 내려오는 수정 창) */
function srTopHtml(kind, bar, L) {
  const s = srSumLines(kind, L);
  return `<div class="sr-sumw"><button type="button" class="sr-sum" id="srSum"><span class="sr-sum-ic">${SR_SEARCH_SVG}</span><span class="sr-sum-t"><b>${escapeHtml(s[0])}</b><small>${escapeHtml(s[1])}</small></span>${D_CHEV_D(16)}</button></div>
    <div class="sr-top${uiState.srEdit ? " edit" : ""}">
      ${uiState.srEdit ? `<div class="sr-edim" data-sr-edit-close></div>` : ""}
      <div class="sr-bar"><div class="sr-edit-h"><h2>${escapeHtml(L("검색 조건 바꾸기", "Edit search"))}</h2><button type="button" class="ov-close" data-sr-edit-close aria-label="Close">${D_CLOSE}</button></div>${bar}</div>
    </div>`;
}
/** 필터 묶음 — groups: [{ key, title, type: "radio"|"check", all, opts: [{ v, label, n }], sel }] */
function srGroupsHtml(groups, L) {
  return groups.map((g) => {
    const row = (type, attrs, checked, label, n, off) => `<label class="sr-opt${off ? " off" : ""}"><input type="${type}" class="sr-in" ${attrs} ${checked ? "checked" : ""} ${off && !checked ? "disabled" : ""}><span class="sr-box${type === "radio" ? " rd" : ""}"></span><span class="sr-ol">${escapeHtml(label)}</span>${n != null ? `<span class="sr-on">${n}</span>` : ""}</label>`;
    const body = g.type === "radio"
      ? g.opts.map((o) => row("radio", `name="srg-${g.key}" data-fg="${g.key}" data-v="${escapeHtml(o.v)}"`, g.sel === o.v, o.label, o.n, o.n === 0)).join("")
      : (g.all ? row("checkbox", `data-fg="${g.key}" data-all="1"`, !g.sel.length, L("전체", "All"), null, false) : "")
        + g.opts.map((o) => row("checkbox", `data-fg="${g.key}" data-v="${escapeHtml(o.v)}"`, g.sel.includes(o.v), o.label, o.n, o.n === 0)).join("");
    return `<div class="sr-fg"><div class="sr-fg-t">${escapeHtml(g.title)}</div>${body}</div>`;
  }).join("");
}
/** 결과 머리 + 필터(PC 사이드바 · 1023 이하 바텀시트) + 정렬 + 지도 */
function srLayoutHtml(o) {
  const { L, groups, sortOpts, sortSel, count, cards, showMap, active, showN, empty } = o;
  const cg = groups.find((g) => g.key === o.chipKey); // 칩 = 숙소명(Property) · 티켓·투어 카테고리 (PO 12-02 3차)
  const chips = cg ? `<span class="sr-vd"></span><div class="sr-chips"><button type="button" class="sr-chip" data-sr-chip="" aria-pressed="${!cg.sel.length}">${escapeHtml(L("전체", "All"))}</button>${cg.opts.map((x) => `<button type="button" class="sr-chip" data-sr-chip="${escapeHtml(x.v)}" aria-pressed="${cg.sel.includes(x.v)}" ${x.n === 0 && !cg.sel.includes(x.v) ? "disabled" : ""}>${escapeHtml(x.label)}</button>`).join("")}</div>` : "";
  const sortLabel = (sortOpts.find((x) => x.v === sortSel) || sortOpts[0]).label;
  const sortDd = uiState.srSortOpen ? `<div class="sr-catch" data-sr-sort-close></div><div class="sr-sdd" role="listbox">${sortOpts.map((x) => `<button type="button" class="sr-srow" data-sort="${x.v}" aria-selected="${x.v === sortSel}"><span>${escapeHtml(x.label)}</span>${x.v === sortSel ? SR_CHECK : ""}</button>`).join("")}</div>` : "";
  const mapCard = showMap ? `<button type="button" class="sr-mapc" data-sr-map><img src="assets/d3/resort-map.jpg" alt=""><span class="sr-mapc-b">${SR_MAP_SVG}${escapeHtml(L("리조트 지도", "Resort map"))}</span></button>` : "";
  const side = `<aside class="sr-side">${mapCard}<div class="sr-fbox">${srGroupsHtml(groups, L)}<div class="sr-freset"><button type="button" class="btn-ghost-d" data-sr-reset ${active ? "" : "disabled"}>${escapeHtml(L("필터 초기화", "Reset filters"))}</button></div></div></aside>`;
  const sheet = uiState.srSheet === "filter" ? `<div class="d-ov-dim open sr-sdim" data-sr-sheet-close></div><div class="sheet sh-filter open" role="dialog" aria-label="Filters"><div class="sh-handle"><i></i></div>
      <div class="ov-head"><h2>${escapeHtml(L("필터", "Filters"))}</h2><button type="button" class="ov-close" data-sr-sheet-close aria-label="Close">${D_CLOSE}</button></div>
      <div class="sh-body">${srGroupsHtml([{ key: "__sort", title: L("정렬", "Sort by"), type: "radio", opts: sortOpts.map((x) => ({ v: x.v, label: x.label })), sel: sortSel }].concat(groups), L)}</div>
      <div class="sh-foot sr-ffoot"><button type="button" class="btn-ghost-d" data-sr-reset>${escapeHtml(L("초기화", "Reset"))}</button><button type="button" class="d-btn-primary btn-l" data-sr-sheet-close>${escapeHtml(showN)}</button></div></div>` : "";
  const map = uiState.srMap ? `<div class="d-ov-dim open sr-mdim" data-sr-map-close></div><div class="sr-mpop" role="dialog" aria-label="Resort map"><div class="ov-head"><h2>${escapeHtml(L("리조트 지도", "Resort map"))}</h2><button type="button" class="ov-close" data-sr-map-close aria-label="Close">${D_CLOSE}</button></div><iframe class="sr-mframe" src="${infoPageUrl("resort-map")}?embed=1&lang=${uiState.lang === "zh" && localStorage.getItem("high1_front_lang_opt") === "zht" ? "zht" : uiState.lang}&v=${INFO_FRAME_VER}" title="Resort map"></iframe></div>` : "";
  const sortSheet = uiState.srSheet === "sort" ? `<div class="d-ov-dim open sr-sdim" data-sr-sheet-close></div><div class="sheet sh-sort open" role="dialog" aria-label="Sort by"><div class="sh-handle"><i></i></div>
      <div class="ov-head"><h2>${escapeHtml(L("정렬", "Sort by"))}</h2><button type="button" class="ov-close" data-sr-sheet-close aria-label="Close">${D_CLOSE}</button></div>
      <div class="sh-body">${sortOpts.map((x) => `<button type="button" class="sr-srow" data-sort="${x.v}" aria-selected="${x.v === sortSel}"><span>${escapeHtml(x.label)}</span>${x.v === sortSel ? SR_CHECK : ""}</button>`).join("")}</div></div>` : "";
  return `<div class="sr-lay">${side}
      <div class="sr-res">
        <div class="sr-tools">
          <button type="button" class="sr-pill sr-fbtn" data-sr-filter>${SR_FILTER_SVG}<span>${escapeHtml(L("필터", "Filters"))}</span>${active ? `<i class="sr-badge">${active}</i>` : ""}</button>${chips}
        </div>
        <div class="sr-rhead"><div class="sr-cnt">${count}</div>${showMap ? `<button type="button" class="sr-pill sr-mapbtn" data-sr-map>${SR_MAP_SVG}<span>${escapeHtml(L("리조트 지도", "Resort map"))}</span></button>` : ""}
          <div class="sr-sortw"><button type="button" class="sr-pill" data-sr-sort aria-expanded="${!!uiState.srSortOpen}">${SR_SORT_SVG}<span>${escapeHtml(sortLabel)}</span>${D_CHEV_D(16)}</button>${sortDd}</div>
        </div>
        <div class="sr-list${o.anim ? " sr-anim" : ""}">${cards || empty}</div>
      </div>
    </div>${sheet}${sortSheet}${map}`;
}
/** 공통 연결 — 요약 바 · 수정 창 · 정렬 · 필터 시트 · 지도 · 사진 넘김 */
function srWire(app, o) {
  const { rerender, onGroup, onSort, onReset } = o; // o.chipKey = 필터 줄 칩 묶음
  const scrollLock = () => { const on = !!(uiState.srEdit || uiState.srSheet || uiState.srMap || (!isWebW() && (uiState.calOpen || uiState.paxOpen || uiState.prodOpen))); document.documentElement.style.overflow = on ? "hidden" : ""; };
  document.body.classList.add("sr-page");
  scrollLock();
  app.querySelector("#srSum")?.addEventListener("click", () => { uiState.srEdit = true; rerender(); });
  app.querySelectorAll("[data-sr-edit-close]").forEach((b) => b.addEventListener("click", () => { uiState.srEdit = false; uiState.calOpen = false; uiState.paxOpen = false; uiState.prodOpen = false; document.body.classList.remove("d-ov-open"); rerender(); }));
  app.querySelector("[data-sr-sort]")?.addEventListener("click", () => { uiState.srSortOpen = !uiState.srSortOpen; rerender(); });
  app.querySelector("[data-sr-sort-close]")?.addEventListener("click", () => { uiState.srSortOpen = false; rerender(); });
  app.querySelectorAll("[data-sort]").forEach((b) => b.addEventListener("click", () => { uiState.srSortOpen = false; uiState.srSheet = null; onSort(b.dataset.sort); rerender(); }));
  app.querySelector("[data-sr-sortsheet]")?.addEventListener("click", () => { uiState.srSheet = "sort"; rerender(); });
  app.querySelector("[data-sr-filter]")?.addEventListener("click", () => { uiState.srSheet = "filter"; rerender(); });
  app.querySelectorAll("[data-sr-sheet-close]").forEach((b) => b.addEventListener("click", () => { uiState.srSheet = null; rerender(); if (b.classList.contains("d-btn-primary")) app.querySelector(".sr-res")?.scrollIntoView({ block: "start" }); }));
  app.querySelectorAll("[data-sr-reset]").forEach((b) => b.addEventListener("click", () => { onReset(); rerender(); }));
  app.querySelectorAll("[data-sr-map]").forEach((b) => b.addEventListener("click", () => { uiState.srMap = true; rerender(); }));
  // 필터 줄 칩 — [All] = 선택 모두 풀기 · 나머지는 여러 개 선택 (필터 시트와 같은 값)
  app.querySelectorAll("[data-sr-chip]").forEach((b) => b.addEventListener("click", () => {
    const v = b.dataset.srChip, sc = app.querySelector(".sr-chips"), x = sc ? sc.scrollLeft : 0;
    onGroup(o.chipKey, v || null, b.getAttribute("aria-pressed") !== "true");
    rerender();
    const sc2 = document.querySelector(".sr-chips"); if (sc2) sc2.scrollLeft = x; // 칩 줄 가로 위치 유지
  }));
  app.querySelectorAll("[data-sr-map-close]").forEach((b) => b.addEventListener("click", () => { uiState.srMap = false; rerender(); }));
  app.querySelector("#srSignIn")?.addEventListener("click", (e) => { e.preventDefault(); requireLogin(location.hash); });
  app.querySelectorAll(".sr-in").forEach((el) => el.addEventListener("change", () => {
    const key = el.dataset.fg;
    if (key === "__sort") onSort(el.dataset.v);
    else onGroup(key, el.dataset.all ? null : el.dataset.v, el.checked);
    const sb = app.querySelector(".sh-filter .sh-body"), keep = sb ? sb.scrollTop : 0;
    rerender();
    const sb2 = app.querySelector(".sh-filter .sh-body"); if (sb2) sb2.scrollTop = keep; // 시트 스크롤 위치 유지
  }));
  // PC: 고정된 검색 띠 높이 → 왼쪽 필터 위치·높이 (12-02)
  const top = app.querySelector(".srx .sr-top"), srx = app.querySelector(".srx");
  if (top && srx && isWebW()) srx.style.setProperty("--sr-toph", top.offsetHeight + "px");
  // 모바일: 필터 줄이 위에 붙으면 흰 바탕 (디자인 11-5)
  if (!window.__srStuck) { window.__srStuck = true; window.addEventListener("scroll", () => { const t = document.querySelector(".sr-tools"); if (!t) return; const st = parseFloat(getComputedStyle(t).top) || 0; t.classList.toggle("stuck", getComputedStyle(t).position === "sticky" && t.getBoundingClientRect().top <= st + 1); }, { passive: true }); }
  // 사진 넘김
  app.querySelectorAll(".lc-ph").forEach((ph) => {
    const tr = ph.querySelector(".lc-track"); if (!tr) return;
    const dots = [...ph.querySelectorAll(".lc-dots i")];
    tr.addEventListener("scroll", () => { const i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)); dots.forEach((d, k) => d.classList.toggle("on", k === i)); }, { passive: true });
    ph.querySelectorAll("[data-lc-step]").forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation();
      const n = tr.children.length, i = Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth));
      tr.scrollTo({ left: (((i + Number(b.dataset.lcStep)) % n + n) % n) * tr.clientWidth, behavior: "smooth" });
    }));
  });
}
/** 검색 결과 쪽 머리 (제목 · 요약 · 회원가 안내) */
function srHeadHtml(title, sub, L, band) {
  const bandHtml = band && !currentUser() ? `<div class="sr-band">${SR_IC("fill_member", "sr-band-ic")}<span>${escapeHtml(L("로그인 회원은 회원 전용가로 예약할 수 있습니다.", "Signed-in members get member-only rates."))} <a href="#/login" id="srSignIn">${escapeHtml(L("로그인", "Sign in"))}</a></span></div>` : ""; // 로그인하면 띠 없음 (PO 12-02 3차)
  return `<div class="sr-head${bandHtml ? "" : " empty"}"><h1 class="sr-h1 sr-vh">${escapeHtml(title)}</h1>${sub ? `<p class="sr-subt">${escapeHtml(sub)}</p>` : ""}${bandHtml}</div>`;
}
/** 남은 객실 = 숙박 날짜 중 가장 적은 잔여 재고 (객실 재고 avlb_cnt) */
function srStayLeftF(room, ci, co) {
  const nights = stayNightsYmd(ci, co); if (!nights.length) return null;
  const byDate = new Map((Array.isArray(room.inventory) ? room.inventory : []).map((r) => [String(r.date || "").trim(), r]));
  let min = null;
  for (const d of nights) { const r = byDate.get(d); if (!r) return null; const st = parseInt(String(r.avlb_cnt != null ? r.avlb_cnt : r.stock).replace(/\D/g, ""), 10) || 0; min = min == null ? st : Math.min(min, st); }
  return min;
}
/** 숙소 목록 카드 (가로형) — 내용은 기존 productCardHtml과 같은 항목 */
function srStayCardHtml(r, maps, bedById, L, ci, co) {
  const { place, room, product, sold } = r;
  const lang = uiState.lang;
  const nl = (obj, base) => (obj ? ((lang === "zh" && obj[base + "_zh"]) || obj[base + "_en"] || obj[base] || "") : "");
  const ev = r.ev || evaluateProductForStay(product, ci, co);
  const nights = dNights(ci, co);
  const pkgOpts = isPkgProduct(product) ? pkgOptionsF(product, ci, co) : null;
  const imgs = cardImagesF(product, room).map((m) => m && m.data_url).filter(Boolean);
  const left = sold ? null : srStayLeftF(room, ci, co);
  const badge = sold ? `<span class="lc-badge mute">${escapeHtml(L("매진", "Sold Out"))}</span>`
    : left != null && left > 0 && left <= REC_LOW_STOCK_F ? `<span class="lc-badge">${escapeHtml(left === 1 ? L("1실 남음", "Only 1 room left") : L(`${left}실 남음`, `Only ${left} rooms left`))}</span>` : "";
  const reqMax = paxTotals(uiState.search || {}).maxRoom;
  const overStd = reqMax > 0 && room.standard_occupancy != null && reqMax > Number(room.standard_occupancy);
  const amen = (Array.isArray(room.featured_facility_ids) ? room.featured_facility_ids : []).map((id) => maps.facById.get(id)).filter(Boolean).map((f) => localizeFacilityName(f)).join(" · ");
  const Lp = (ko, en) => (lang === "en" ? en : ko);
  const pkgLine = !pkgOpts ? "" : `<div class="lc-line">${SR_IC("fillgray_ticket")}<span>${escapeHtml(pkgOpts.length <= 1 ? (pkgOpts[0] ? pkgOptNameF(pkgOpts[0], Lp) : "") : Lp(`티켓 ${pkgOpts.length}종 중 선택`, `Choose from ${pkgOpts.length} tickets`))}</span></div>`;
  const cxl = !sold && ev.cancelLine ? `<div class="lc-cxl ${ev.cancelFree ? "ok" : "no"}">${ev.cancelFree ? SR_CHECK : SR_WARN}<span>${escapeHtml(ev.cancelLine)}</span></div>` : "";
  const stateLbl = { sale_out: t("saleClosed"), no_inv: t("noInv"), closed: t("closed"), cutoff: t("cutoff"), soldout: t("soldout"), bad_dates: t("badDates") }[ev.state] || t("soldout");
  const priceCol = sold
    ? `<div class="lc-pr"><p class="lc-na" title="${escapeHtml(stateLbl)}">${escapeHtml(L("매진", "Sold out"))}</p><div class="lc-btns"><button type="button" class="d-btn-outline lc-cta" data-sr-chgdate>${escapeHtml(L("날짜 바꾸기", "Change dates"))}</button></div></div>`
    : `<div class="lc-pr"><div class="lc-pk">${escapeHtml(t("memberRate"))}</div>${srAmtHtml(r.price, dNightsTxt(nights, L), !!pkgOpts)}
        <div class="lc-btns lc-one"><button type="button" class="d-btn-primary lc-cta js-book" data-product-id="${escapeHtml(product.id)}">${escapeHtml(L("예약하기", "Booking"))}${SR_ARROW}</button></div></div>`; // 패키지 = [Booking]만 — 티켓을 고르기 전이면 상세 팝업이 열림(기존 동작) · PO 12-02
  return `<article class="lc${sold ? " sold" : ""}" id="pcard-${escapeHtml(product.id)}">
    ${lcPhotoHtml(imgs, badge)}
    <div class="lc-body lc-rd" data-rd="${escapeHtml(product.id)}">
      <div class="lc-kick"><span>${escapeHtml(nl(place, "place_name") || place.place_name || "-")}</span>${pkgOpts ? `<span class="lc-tag">${escapeHtml(Lp("패키지", "Package"))}</span>` : ""}</div>
      <div class="lc-subn">${escapeHtml(nl(room, "room_name") || room.rm_typ_cd || "")}</div>
      <h3 class="lc-t"><button type="button" class="lc-tbtn js-open-rd" data-product-id="${escapeHtml(product.id)}">${escapeHtml(nl(product, "name") || "-")}</button></h3>
      <div class="lc-specs"><span>${SR_IC("fillgray_bed")}${escapeHtml(bedLine(room, bedById))}</span>${room.room_size_sqm ? `<span>${SR_IC("fillgray_area")}${escapeHtml(String(room.room_size_sqm))} m²</span>` : ""}<span>${SR_IC("fillgray_users")}${escapeHtml(L("기준", "Base"))} ${escapeHtml(String(room.standard_occupancy ?? "-"))} / ${escapeHtml(L("최대", "Max"))} ${escapeHtml(String(room.max_occupancy ?? "-"))}</span></div>
      ${amen ? `<div class="lc-amen">${SR_IC("fillgray_hotel")}<span>${escapeHtml(amen)}</span></div>` : ""}
      ${pkgLine}
      ${overStd && !sold ? `<div class="lc-warn">${SR_IC("fillgray_info")}<span>${escapeHtml(lang === "en" ? "Additional per-person charges may apply." : "인원추가요금이 발생할 수 있습니다.")}</span></div>` : ""}
      ${cxl}
    </div>
    ${priceCol}
  </article>`;
}

function renderListing(app, mode) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko || "" : ko || en || "");
  const today = todayKstYmd();
  const minYmd = today;
  const pax = normalizePax();
  if (!uiState.searchDraft) uiState.searchDraft = { ci: addCalendarDaysYmd(today, 7) || today, co: "" };
  const f = uiState.searchFilter || (uiState.searchFilter = { order: "low", places: [], roomTypes: [], ptype: "" });
  const rerender = () => renderListing(app, mode);
  const doSearch = () => {
    commitSearch(pax, uiState.searchDraft);
    uiState.calOpen = false; uiState.paxOpen = false; uiState.srEdit = false;
    showLoadingOverlay(L("검색 중…", "Searching…"));
    setTimeout(() => { hideLoadingOverlay(); renderListing(app, mode); }, 2000);
  };
  const bar = renderSearchBar(pax, uiState.searchDraft, minYmd, L, "0");
  const barRe = () => srBarSwap(app, () => renderSearchBar(pax, uiState.searchDraft, minYmd, L, "0"), (scope) => wireSearchBar(scope, { pax, draft: uiState.searchDraft, minYmd, L, rerender: barRe, onSearch: doSearch }));
  const wireTop = () => wireSearchBar(app, { pax, draft: uiState.searchDraft, minYmd, L, rerender: barRe, onSearch: doSearch });

  const isValid = (x) => /^\d{4}-\d{2}-\d{2}$/.test(x.ci || "") && /^\d{4}-\d{2}-\d{2}$/.test(x.co || "") && (x.ci || "") < (x.co || "");
  const s = uiState.search || {};
  const ci = s.ci || "", co = s.co || "";
  const reqMax = paxTotals(s).maxRoom;
  if (!isValid(s)) {
    app.innerHTML = `<div class="srx">${srTopHtml("stay", bar, L)}<div class="sr-main"><div class="sr-in-w"><p class="sr-empty-t">${escapeHtml(L("검색 조건을 선택하고 검색을 눌러 주세요.", "Set your search and press Search."))}</p></div></div></div>`;
    wireTop(); srWire(app, { rerender, onGroup() {}, onSort() {}, onReset() {} });
    return;
  }

  // 대상: 노출 숙소의 노출 객실 → 예약 가능 상품(룸온리·패키지 각 최저가) / 예약 가능 상품이 없는 객실은 매진 카드 1장 (PO 12-01 라이브와 같게)
  const allPlaces = loadJson(STORAGE_PLACES, []);
  const placeById = new Map(allPlaces.map((p) => [p.id, p]));
  const allRooms = loadJson(STORAGE_ROOMS, []);
  const allProducts = loadJson(STORAGE_PRODUCTS, []);
  const roomTypes = loadJson(STORAGE_ROOM_TYPES, []);
  const roomTypeName = new Map(roomTypes.map((rt) => [rt.id, localizeField(rt, "name") || rt.name]));
  const results = [];
  for (const room of allRooms) {
    if (room.visibility === "HIDE") continue;
    const pl = placeById.get(room.place_id);
    if (!pl || pl.visibility === "HIDE") continue;
    if (reqMax > 0 && room.max_occupancy != null && reqMax > Number(room.max_occupancy)) continue; // 수용 인원 초과 = 제외(기존)
    const products = allProducts.filter((p) => p.room_id === room.id && p.visibility !== "N");
    if (!products.length) continue;
    const best = roomBestProductsF(products, ci, co);
    if (best.length) best.forEach((b) => results.push({ room, place: pl, product: b.product, price: b.price, ptype: b.ptype, ev: b.ev, sold: false }));
    else {
      const p0 = products.find((p) => !isPkgProduct(p)) || products[0];
      results.push({ room, place: pl, product: p0, price: 0, ptype: isPkgProduct(p0) ? "PACKAGE" : "ROOM_ONLY", ev: evaluateProductForStay(p0, ci, co), sold: true });
    }
  }
  const pass = (r, skip) => (skip === "ptype" || !f.ptype || r.ptype === f.ptype) && (skip === "places" || !f.places.length || f.places.includes(r.place.id)) && (skip === "roomTypes" || !f.roomTypes.length || f.roomTypes.includes(r.room.room_type_id));
  const filtered = results.filter((r) => pass(r));
  const avail = filtered.filter((r) => !r.sold).sort((a, b) => (f.order === "high" ? b.price - a.price : a.price - b.price));
  const soldL = filtered.filter((r) => r.sold);
  const cnt = (skip, fn) => results.filter((r) => pass(r, skip) && fn(r)).length;
  const placeOpts = [...new Map(results.map((r) => [r.place.id, r.place])).values()].map((p) => ({ v: p.id, label: localizeField(p, "place_name") || p.place_name || "", n: cnt("places", (r) => r.place.id === p.id) }));
  const typeOpts = [...new Set(results.map((r) => r.room.room_type_id).filter(Boolean))].map((tid) => ({ v: tid, label: roomTypeName.get(tid) || tid, n: cnt("roomTypes", (r) => r.room.room_type_id === tid) }));
  const groups = [
    { key: "ptype", title: L("상품 유형", "Product type"), type: "radio", sel: f.ptype || "", opts: [["", L("전체", "All")], ["ROOM_ONLY", L("룸온리", "Room only")], ["PACKAGE", L("패키지", "Package")]].map(([v, lb]) => ({ v, label: lb, n: cnt("ptype", (r) => !v || r.ptype === v) })) },
    { key: "places", title: L("숙소", "Property"), type: "check", all: true, sel: f.places, opts: placeOpts },
    { key: "roomTypes", title: L("객실 유형", "Room type"), type: "check", all: true, sel: f.roomTypes, opts: typeOpts },
  ];
  const active = (f.ptype ? 1 : 0) + f.places.length + f.roomTypes.length;
  const maps = facilityMaps(); const bedById = loadBedMap();
  const cards = avail.concat(soldL).map((r) => srStayCardHtml(r, maps, bedById, L, ci, co)).join("");
  const nn = dNights(ci, co); const r0 = (s.rooms && s.rooms[0]) || pax.rooms[0];
  const count = `<b>${escapeHtml(L(`객실 ${avail.length + soldL.length}개`, `${avail.length + soldL.length} stays`))}</b>`; // 매진 포함 개수 · 「n sold out」 표시 없음 (PO 12-02)
  app.innerHTML = `<div class="srx">${srTopHtml("stay", bar, L)}
    <div class="sr-main"><div class="sr-in-w">
      ${srHeadHtml(L("하이원 리조트 숙소", "Stays at High1 Resort"), "", L, true)}
      ${srLayoutHtml({ L, anim: srAnimOnce(`stay|${ci}|${co}|${JSON.stringify(s.rooms || [])}`), groups, sortOpts: [{ v: "low", label: L("낮은 가격순", "Price: low to high") }, { v: "high", label: L("높은 가격순", "Price: high to low") }], sortSel: f.order, count, cards, showMap: true, active, chipKey: "places",
        showN: L(`${avail.length + soldL.length}개 보기`, `Show ${avail.length + soldL.length} stays`),
        empty: `<div class="sr-empty">${SR_IC("fillgray_info", "sr-empty-ic")}<h3>${escapeHtml(L("조건에 맞는 객실이 없습니다", "No stays match your filters"))}</h3><p>${escapeHtml(L("숙소나 객실 유형 조건을 줄여 보세요.", "Try removing a property or room type."))}</p><button type="button" class="d-btn-outline" data-sr-reset>${escapeHtml(L("필터 초기화", "Reset filters"))}</button></div>` })}
    </div></div></div>`;
  wireTop();
  srWire(app, {
    chipKey: "places",
    rerender,
    onSort: (v) => { f.order = v === "high" ? "high" : "low"; },
    onReset: () => { uiState.searchFilter = { order: f.order, places: [], roomTypes: [], ptype: "" }; },
    onGroup: (key, v, on) => {
      if (key === "ptype") { f.ptype = v || ""; return; }
      if (v == null) { f[key] = []; return; }
      f[key] = on ? [...new Set([...f[key], v])] : f[key].filter((x) => x !== v);
    },
  });
  app.querySelectorAll(".js-open-rd").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openRoomDetail(b.getAttribute("data-product-id")); }));
  app.querySelectorAll(".lc-rd[data-rd]").forEach((b) => b.addEventListener("click", (e) => { if (e.target.closest("button, a, input")) return; openRoomDetail(b.dataset.rd); })); // 정보 영역 = 상세 창 (PO 12-02)
  app.querySelectorAll(".js-book").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); startBooking(b.getAttribute("data-product-id"), { loading: true }); }));
  // 매진 카드 [Change dates] — 날짜 달력 열기 + 검색바 강조 (PO 12-02) · 모바일은 검색 수정 창 위로
  app.querySelectorAll("[data-sr-chgdate]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation(); // 화면 바깥 클릭 닫기 처리가 방금 연 달력을 닫지 않게
    const d = uiState.searchDraft;
    uiState.calOpen = true; uiState.paxOpen = false; uiState.prodOpen = false; uiState.calTmp = { ci: d.ci || "", co: d.co || "" }; uiState.calMonth = calFirstOfMonth(d.ci || minYmd);
    if (!isWebW()) { document.documentElement.style.overflow = "hidden"; document.body.classList.add("d-ov-open"); }
    if (window.matchMedia("(max-width: 767px)").matches) { uiState.srEdit = true; rerender(); }
    else { if (window.matchMedia("(max-width: 1023px)").matches) window.scrollTo({ top: 0, behavior: "smooth" }); barRe(); }
    const sb = app.querySelector(".srx .sr-bar .sbar"); if (sb) { sb.classList.add("sr-hl"); setTimeout(() => sb.classList.remove("sr-hl"), 1600); }
  }));
}

function renderSearch(app) { renderListing(app, "search"); }

/* ─── 숙소 상세 (#/bridge/:category) — 디자인 3차 숙소 상세 리뉴얼 (12-02)
 *  기능·정책은 기존 그대로: 숙소 탭 · Overview · Rooms(검색바 + 정렬 · 상품 유형 · 객실 유형 필터) · Guide/Policy/Location 창(기존 숙소 안내 창) · 객실 상세 팝업 · 예약
 *  모양만 디자인을 따름: 세그먼트 · 이름/주소 · 사진 모자이크 · 섹션 탭 · 정보 상자 + 예약 상자 · 객실 목록 = 검색 결과 카드(srStayCardHtml)·필터(srLayoutHtml)와 같음 */
const SR_CHEV_R = `<svg class="si st-chev" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4l4 4-4 4"/></svg>`;
/** 숙소 시설 분류 아이콘 — 백엔드(개발사) 설정값 · 어드민에서 관리하지 않음 (PO 12-02)
 *  키 = 시설 분류 코드(라이브 어드민 공통 시설관리) · 시설은 자기 분류의 아이콘을 씀 · 대응표에 없는 분류 = 기본 아이콘
 *  운동 · 요가 · ATM · 발바닥 = 제작 아이콘(디자인 시안 아님 · 디자이너 최종본으로 교체 권장) */
const FAC_CAT_ICON = {}; // 12-02 PO: 지금은 모든 분류 = 체크(✓) 하나로 통일 · 분류별 아이콘은 나중에 다시 정함 (이전 안: 벨·컵·운동·요가·ATM·발바닥)
const facCatIconF = (cat) => FAC_CAT_ICON[(cat && cat.code) || ""] || "fill_check";
const facIconF = (fac, maps) => facCatIconF(maps.catById.get(fac && fac.category_id));
const ST_FAC_IC_OLD = (n) => /front|concierge|luggage|desk|프런트/i.test(n) ? "fill_bell" : /breakfast|restaurant|caf|bakery|store|bar|lounge|식당|카페|편의점|조식|레스토랑/i.test(n) ? "fill_cup" : /pool|slide|water|수영|워터/i.test(n) ? "fill_wave" : /spa|sauna|fitness|wellness|사우나|피트니스|스파/i.test(n) ? "fill_wellness" : /ski|스키/i.test(n) ? "fill_ski" : /cable|곤돌라/i.test(n) ? "fill_cable-car" : /parking|주차/i.test(n) ? "fill_car" : "fill_hotel";
function renderBridge(app, category) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko || "" : ko || en || "");
  const L2 = (ko, en) => escapeHtml(L(ko, en));
  const today = todayKstYmd();
  const minYmd = today;
  const pax = normalizePax();
  if (!uiState.searchDraft) { const ci0 = addCalendarDaysYmd(today, 7) || today; uiState.searchDraft = { ci: ci0, co: addCalendarDaysYmd(ci0, 1) || ci0 }; }
  const isValid = (x) => /^\d{4}-\d{2}-\d{2}$/.test(x.ci || "") && /^\d{4}-\d{2}-\d{2}$/.test(x.co || "") && (x.ci || "") < (x.co || "");
  if (!isValid(uiState.search || {})) commitSearch(pax, uiState.searchDraft);
  const s = uiState.search;
  const ci = s.ci, co = s.co;
  const rerender = () => renderBridge(app, category);

  const places = visiblePlacesByCategory(category);
  if (!places.length) {
    app.innerHTML = `<div class="home-wrap"><p class="home-desc">${escapeHtml(t("noData"))}</p><a href="#/" style="color:var(--link);font-size:14px">${escapeHtml(t("backHome"))}</a></div>`;
    return;
  }
  if (!uiState.selectedPlaceByCategory) uiState.selectedPlaceByCategory = {};
  const sp = places.find((p) => p.id === uiState.selectedPlaceByCategory[category]) || places[0];
  uiState.selectedPlaceByCategory[category] = sp.id;
  const maps = facilityMaps();
  const bedById = loadBedMap();
  const pname = localizeField(sp, "place_name") || sp.place_name || "";
  const addr = localizeField(sp, "address") || sp.address_en || sp.address || "";
  const catLb = String(category).toUpperCase() === "CONDO" ? L("콘도", "Condo") : L("호텔", "Hotel");

  // 객실 목록 — 검색 결과와 같은 방식(예약 가능 상품 룸온리·패키지 각 최저가 / 예약 가능 상품이 없는 객실은 매진 카드) · 선택 숙소만
  const bf = uiState.bridgeFilter || (uiState.bridgeFilter = { order: "low", roomTypes: [], ptype: "" });
  const roomTypes = loadJson(STORAGE_ROOM_TYPES, []);
  const roomTypeName = new Map(roomTypes.map((rt) => [rt.id, localizeField(rt, "name") || rt.name]));
  const allRooms = loadJson(STORAGE_ROOMS, []);
  const allProducts = loadJson(STORAGE_PRODUCTS, []);
  const reqMax = paxTotals(s).maxRoom;
  const results = [];
  for (const room of allRooms) {
    if (room.place_id !== sp.id || room.visibility === "HIDE") continue;
    if (reqMax > 0 && room.max_occupancy != null && reqMax > Number(room.max_occupancy)) continue; // 수용 인원 초과 = 제외(기존)
    const products = allProducts.filter((p) => p.room_id === room.id && p.visibility !== "N");
    if (!products.length) continue;
    const best = roomBestProductsF(products, ci, co);
    if (best.length) best.forEach((b) => results.push({ room, place: sp, product: b.product, price: b.price, ptype: b.ptype, ev: b.ev, sold: false }));
    else {
      const p0 = products.find((p) => !isPkgProduct(p)) || products[0];
      results.push({ room, place: sp, product: p0, price: 0, ptype: isPkgProduct(p0) ? "PACKAGE" : "ROOM_ONLY", ev: evaluateProductForStay(p0, ci, co), sold: true });
    }
  }
  const pass = (r, skip) => (skip === "ptype" || !bf.ptype || r.ptype === bf.ptype) && (skip === "roomTypes" || !bf.roomTypes.length || bf.roomTypes.includes(r.room.room_type_id));
  const filtered = results.filter((r) => pass(r));
  const avail = filtered.filter((r) => !r.sold).sort((a, b) => (bf.order === "high" ? b.price - a.price : a.price - b.price));
  const soldL = filtered.filter((r) => r.sold);
  const cnt = (skip, fn) => results.filter((r) => pass(r, skip) && fn(r)).length;
  const groups = [
    { key: "ptype", title: L("상품 유형", "Product type"), type: "radio", sel: bf.ptype || "", opts: [["", L("전체", "All")], ["ROOM_ONLY", L("룸온리", "Room only")], ["PACKAGE", L("패키지", "Package")]].map(([v, lb]) => ({ v, label: lb, n: cnt("ptype", (r) => !v || r.ptype === v) })) },
    { key: "roomTypes", title: L("객실 유형", "Room type"), type: "check", all: true, sel: bf.roomTypes, opts: [...new Set(results.map((r) => r.room.room_type_id).filter(Boolean))].map((tid) => ({ v: tid, label: roomTypeName.get(tid) || tid, n: cnt("roomTypes", (r) => r.room.room_type_id === tid) })) },
  ];
  const active = (bf.ptype ? 1 : 0) + bf.roomTypes.length;
  const cards = avail.concat(soldL).map((r) => srStayCardHtml(r, maps, bedById, L, ci, co)).join("");
  const nAll = avail.length + soldL.length;

  // 예약 상자 = 이 숙소에서 예약 가능한 가장 싼 상품 (룸온리·패키지 모두)
  const cheap = results.filter((r) => !r.sold).sort((a, b) => a.price - b.price)[0];
  const nights = dNights(ci, co);
  const priceHtml = cheap ? srAmtHtml(cheap.price, dNightsTxt(nights, L), true) : `<div class="lc-amt"><b class="st-na">${L2("예약 가능한 객실 없음", "No rooms available")}</b></div>`;
  const cxlHtml = cheap && cheap.ev && cheap.ev.cancelFree && cheap.ev.cancelLine ? `<div class="lc-cxl ok">${SR_CHECK}<span>${escapeHtml(cheap.ev.cancelLine)}</span></div>` : "";
  const memHtml = currentUser() ? "" : `<div class="st-mem">${SR_IC("fill_member", "sr-ic")}<span>${L2("회원 전용가", "Member-only rates")} · <a href="#/login" class="js-st-signin">${L2("로그인", "Sign in")}</a></span></div>`;

  // 사진 모자이크 (PC·태블릿 최대 5장 · 모바일 전부 넘기기)
  const imgs = placeImages(sp).map((m) => m.data_url);
  const nImg = imgs.length;
  const galHtml = nImg ? `<div class="st-galw"><div class="st-gal n${Math.min(nImg, 5)}" id="stGal">${imgs.map((u, i) => `<button type="button" class="st-ph${i >= 5 ? " xtra" : ""}" data-st-ph="${i}" aria-label="Photo ${i + 1}"><img src="${escapeHtml(u)}" alt="" ${i ? 'loading="lazy"' : ""}>${(i === 2 && nImg > 3) || (i === 4 && nImg > 5) ? `<span class="st-all">${escapeHtml(L(`사진 ${nImg}장 모두 보기`, `See all ${nImg} photos`))}</span>` : ""}</button>`).join("")}</div><span class="st-gcnt" id="stGcnt">1 / ${nImg}</span></div>` : "";

  // 대표 시설 · 소개
  const facs = (Array.isArray(sp.featured_facility_ids) ? sp.featured_facility_ids : []).map((id) => maps.facById.get(id)).filter(Boolean);
  const facHtml = facs.length ? facs.map((f) => `<span class="st-fi">${SR_IC(facIconF(f, maps), "st-fi-ic")}<span>${escapeHtml(localizeFacilityName(f))}</span></span>`).join("") : `<span class="st-empty">${escapeHtml(t("noFeatured"))}</span>`;
  const desc = String(localizeField(sp, "description") || sp.description || "").trim();
  const descOpen = !!(uiState.stDescOpen && uiState.stDescOpen[sp.id]);
  // 소개 글 나누기: 첫 줄(p.lead) = 상자 제목 · 문단 = 본문 · 글머리 목록 = 펼쳤을 때만 (디자인 .desc)
  const dParts = (() => { const tmp = document.createElement("div"); tmp.innerHTML = desc ? richTextOrParagraph(desc, "") : ""; const lead = tmp.querySelector("p.lead"); const head = lead ? lead.textContent.trim() : ""; if (lead) lead.remove(); const list = [...tmp.querySelectorAll("ul, ol")].map((u) => { u.remove(); return u.outerHTML; }).join(""); return { head, body: tmp.innerHTML, list }; })();

  app.innerHTML = `<div class="stx">
    <div class="st-w">
      ${places.length > 1 ? `<div class="st-seg" role="group" aria-label="Property">${places.map((p) => `<button type="button" class="place-tab-btn" data-place="${escapeHtml(p.id)}" aria-pressed="${p.id === sp.id}">${escapeHtml(localizeField(p, "place_name") || p.place_name || "-")}</button>`).join("")}</div>` : ""}
      <div class="st-head">
        <span class="st-kick">${L2("숙소", "Stays")} · ${escapeHtml(catLb)}</span>
        <h1 class="st-h1">${escapeHtml(pname)}</h1>
        ${addr ? `<p class="st-addr">${SR_IC("fillgray_pin", "sr-ic")}<span>${escapeHtml(addr)}</span><button type="button" class="st-mapl" data-sr-map>${L2("리조트 지도", "Resort map")}</button></p>` : ""}
      </div>
      ${galHtml}
    </div>
    <nav class="st-tabs" id="stTabs" aria-label="Sections"><div class="st-w st-tabs-in">
      <button type="button" class="st-tab" data-st-sec="overview" aria-current="true">${L2("개요", "Overview")}</button>
      <button type="button" class="st-tab" data-st-sec="rooms" aria-current="false">${L2("객실", "Rooms")}</button>
      <span class="st-tdiv" aria-hidden="true"></span>
      <button type="button" class="st-tab" data-st-pane="detail">${L2("안내", "Guide")}${SR_CHEV_R}</button>
      <button type="button" class="st-tab" data-st-pane="policy">${L2("정책", "Policy")}${SR_CHEV_R}</button>
      <button type="button" class="st-tab" data-st-pane="location">${L2("위치", "Location")}${SR_CHEV_R}</button>
    </div></nav>
    <section class="st-sec st-w" id="sec-overview">
      <div class="st-ovw">
        <div class="st-col">
          <div class="st-box st-facts"><div><span class="k">${L2("체크인", "Check-in")}</span><span class="v">${escapeHtml(L(`${sp.check_in_time || "-"}부터`, `From ${sp.check_in_time || "-"}`))}</span></div><div><span class="k">${L2("체크아웃", "Check-out")}</span><span class="v">${escapeHtml(L(`${sp.check_out_time || "-"}까지`, `Until ${sp.check_out_time || "-"}`))}</span></div></div>
          <div class="st-box"><div class="st-bh"><h3>${L2("주요 시설", "Main facilities")}</h3><button type="button" class="st-lnk" data-st-pane="detail">${L2("전체", "All")}${SR_ARROW}</button></div><div class="st-fgrid">${facHtml}</div></div>
          ${desc ? `<div class="st-box st-desc${descOpen ? "" : " clamp"}"><h3>Description</h3><div class="st-dbody">${dParts.head ? `<p class="lead">${escapeHtml(dParts.head)}</p>` : ""}${dParts.body}</div>${dParts.list ? `<div class="st-dfold">${dParts.list}</div>` : ""}<button type="button" class="st-more" data-st-more>${escapeHtml(descOpen ? L("접기", "Show less") : L("더 보기", "Show more"))}${D_CHEV_D(16)}</button></div>` : ""}
          ${"" /* 위치 상자 삭제 — 맨 위 주소와 겹침 (PO 12-02) */}
        </div>
        <aside class="st-bk" aria-label="Booking">
          <div class="st-pv"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${priceHtml}</div>
          ${cxlHtml}
          <button type="button" class="d-btn-primary st-cta" data-st-sec="rooms">${L2("객실 선택", "Select room")}</button>
          ${memHtml}
        </aside>
      </div>
    </section>
    <section class="st-rooms" id="sec-rooms"><div class="st-w">
      <h2 class="st-h2">${L2("객실 선택", "Select your room")}</h2>
      <div class="st-sbar">${renderSearchBar(pax, uiState.searchDraft, minYmd, L, "0", { hideDomain: true })}</div>
      ${srLayoutHtml({ L, anim: srAnimOnce(`bridge|${sp.id}|${ci}|${co}|${JSON.stringify(s.rooms || [])}`), groups, sortOpts: [{ v: "low", label: L("낮은 가격순", "Price: low to high") }, { v: "high", label: L("높은 가격순", "Price: high to low") }], sortSel: bf.order, count: `<b>${escapeHtml(L(`목록 ${nAll}개`, `${nAll} List${nAll === 1 ? "" : "s"}`))}</b>`, cards, showMap: false, active, chipKey: "roomTypes",
        showN: L(`${nAll}개 보기`, `Show ${nAll} list${nAll === 1 ? "" : "s"}`),
        empty: `<div class="sr-empty">${SR_IC("fillgray_info", "sr-empty-ic")}<h3>${L2("조건에 맞는 객실이 없습니다", "No rooms match your filters")}</h3><p>${L2("날짜나 객실 유형 조건을 바꿔 보세요.", "Try other dates or remove a room type.")}</p><button type="button" class="d-btn-outline" data-sr-reset>${L2("필터 초기화", "Reset filters")}</button></div>` })}
    </div></section>
    <div class="st-mbar"><div class="st-pv"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${priceHtml}</div><button type="button" class="d-btn-primary st-cta" data-st-sec="rooms">${L2("객실 선택", "Select room")}</button></div>
    ${uiState.stPhotos ? `<div class="d-ov-dim open sr-mdim" data-st-ph-close></div><div class="sr-mpop st-ppop" role="dialog" aria-label="Photos"><div class="ov-head"><h2>${escapeHtml(L(`사진 ${nImg}장`, `${nImg} photos`))}</h2><button type="button" class="ov-close" data-st-ph-close aria-label="Close">${D_CLOSE}</button></div><div class="st-pgrid">${imgs.map((u) => `<img src="${escapeHtml(u)}" alt="" loading="lazy">`).join("")}</div></div>` : ""}
  </div>`;

  /* 이벤트 */
  const goSec = (id) => {
    const el = document.getElementById("sec-" + id), tb = document.getElementById("stTabs"), top = document.querySelector(".topbar");
    if (!el) return;
    const topH = top && getComputedStyle(top).position !== "relative" && getComputedStyle(top).position !== "static" ? top.offsetHeight : 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (tb ? tb.offsetHeight : 0) - topH + 1, behavior: "smooth" });
  };
  app.querySelectorAll(".place-tab-btn").forEach((b) => b.addEventListener("click", () => { if (b.dataset.place === sp.id) return; uiState.selectedPlaceByCategory[category] = b.dataset.place; uiState.bridgeFilter = { order: "low", roomTypes: [], ptype: "" }; rerender(); }));
  app.querySelectorAll("[data-st-sec]").forEach((b) => b.addEventListener("click", () => goSec(b.dataset.stSec)));
  app.querySelectorAll("[data-st-pane]").forEach((b) => b.addEventListener("click", () => { uiState.placeLayer.open = true; uiState.placeLayer.placeId = sp.id; uiState.placeLayer.tab = b.dataset.stPane; renderPlaceLayer(); }));
  app.querySelector("[data-st-more]")?.addEventListener("click", () => { uiState.stDescOpen = Object.assign({}, uiState.stDescOpen, { [sp.id]: !descOpen }); const y = window.scrollY; rerender(); window.scrollTo(0, y); });
  const db = app.querySelector(".st-desc.clamp .st-dbody"); // 소개가 3줄 이하면 [더 보기] 숨김
  if (db && !dParts.list && db.scrollHeight <= db.clientHeight + 2) { app.querySelector("[data-st-more]")?.remove(); app.querySelector(".st-desc")?.classList.remove("clamp"); }
  app.querySelectorAll("[data-st-ph]").forEach((b) => b.addEventListener("click", () => trLightbox(imgs, Number(b.dataset.stPh) || 0))); // 객실 상세와 같은 사진 크게 보기 (PO 12-02)
  app.querySelectorAll("[data-st-ph-close]").forEach((b) => b.addEventListener("click", () => { uiState.stPhotos = false; document.documentElement.style.overflow = ""; rerender(); }));
  if (uiState.stPhotos) document.documentElement.style.overflow = "hidden";
  const gal = app.querySelector("#stGal"), gc = app.querySelector("#stGcnt");
  gal?.addEventListener("scroll", () => { if (gc) gc.textContent = `${Math.round(gal.scrollLeft / Math.max(1, gal.clientWidth)) + 1} / ${nImg}`; }, { passive: true });
  app.querySelector(".js-st-signin")?.addEventListener("click", (e) => { e.preventDefault(); requireLogin(location.hash); });
  // 객실 검색바 (기존 동작)
  wireSearchBar(app, {
    pax, draft: uiState.searchDraft, minYmd, L, rerender,
    onSearch: () => { commitSearch(pax, uiState.searchDraft); uiState.calOpen = false; uiState.paxOpen = false; showLoadingOverlay(L("검색 중…", "Searching…")); setTimeout(() => { hideLoadingOverlay(); rerender(); }, 2000); },
  });
  // 필터 · 정렬 · 칩 (검색 결과와 같은 묶음)
  srWire(app, {
    chipKey: "roomTypes",
    rerender,
    onSort: (v) => { bf.order = v === "high" ? "high" : "low"; },
    onReset: () => { uiState.bridgeFilter = { order: bf.order, roomTypes: [], ptype: "" }; },
    onGroup: (key, v, on) => {
      if (key === "ptype") { bf.ptype = v || ""; return; }
      if (v == null) { bf[key] = []; return; }
      bf[key] = on ? [...new Set([...bf[key], v])] : bf[key].filter((x) => x !== v);
    },
  });
  document.body.classList.remove("sr-page"); // 상세는 메뉴바 동작을 기존대로 (검색 결과 모바일 전용 동작 제외)
  document.body.classList.add("st-page");
  // 카드 (검색 결과와 같은 동작)
  app.querySelectorAll(".js-open-rd").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openRoomDetail(b.getAttribute("data-product-id")); }));
  app.querySelectorAll(".lc-rd[data-rd]").forEach((b) => b.addEventListener("click", (e) => { if (e.target.closest("button, a, input")) return; openRoomDetail(b.dataset.rd); })); // 정보 영역 = 상세 창 (PO 12-02)
  app.querySelectorAll(".js-book").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); startBooking(b.getAttribute("data-product-id"), { loading: true }); }));
  app.querySelectorAll("[data-sr-chgdate]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    const d = uiState.searchDraft;
    uiState.calOpen = true; uiState.paxOpen = false; uiState.calTmp = { ci: d.ci || "", co: d.co || "" }; uiState.calMonth = calFirstOfMonth(d.ci || minYmd);
    if (!isWebW()) { document.documentElement.style.overflow = "hidden"; document.body.classList.add("d-ov-open"); }
    rerender(); goSec("rooms");
    const sb = app.querySelector(".st-sbar .sbar"); if (sb) { sb.classList.add("sr-hl"); setTimeout(() => sb.classList.remove("sr-hl"), 1600); }
  }));
  // 섹션 탭: 지금 보는 섹션 표시 · 위에 붙으면 그림자
  if (!window.__stSpy) {
    window.__stSpy = true;
    window.addEventListener("scroll", () => {
      const tb = document.getElementById("stTabs"); if (!tb) return;
      const r = document.getElementById("sec-rooms");
      const cur = r && r.getBoundingClientRect().top <= tb.getBoundingClientRect().bottom + 80 ? "rooms" : "overview";
      tb.querySelectorAll(".st-tab[data-st-sec]").forEach((a) => a.setAttribute("aria-current", String(a.dataset.stSec === cur)));
      document.querySelector(".st-mbar")?.classList.toggle("st-hide", cur === "rooms"); // Rooms에 들어서면 하단 예약바 숨김 (PO 12-02)
      const tp = document.querySelector(".topbar");
      tb.classList.toggle("stuck", tb.getBoundingClientRect().top <= (tp ? Math.max(0, tp.getBoundingClientRect().bottom) : 0) + 1);
    }, { passive: true });
  }
}

/* ─── Home ─── */
function renderHome(app) {
  const hotel = visiblePlacesByCategory("HOTEL");
  const condo = visiblePlacesByCategory("CONDO");

  const catCard = (category, places) => {
    const catLabel = CATEGORY_LABEL[category]?.[uiState.lang] || category;
    if (!places.length) {
      return `<article class="home-card">
        <div class="home-card-category">${escapeHtml(catLabel)}</div>
        <h2>${escapeHtml(catLabel)}</h2>
        <p class="home-card-count">${escapeHtml(t("noVisibleData"))}</p>
      </article>`;
    }
    return `<article class="home-card">
      <div class="home-card-category">${escapeHtml(catLabel)}</div>
      <h2>${escapeHtml(catLabel)}</h2>
      <p class="home-card-count">${escapeHtml(t("hotelCount", { count: places.length }))}</p>
      <a class="btn-cta" href="#/bridge/${category}">${escapeHtml(t("open"))}</a>
    </article>`;
  };

  app.innerHTML = `<div class="home-wrap">
    <div class="home-hero">
      <h1 class="home-title">high<span>1</span></h1>
      <p class="home-desc">${escapeHtml(t("homeDesc"))}</p>
    </div>
    <div class="home-grid">
      ${catCard("HOTEL", hotel)}
      ${catCard("CONDO", condo)}
    </div>
  </div>`;
}


/* ─── Place Layer ─── */
function renderPlaceLayer() {
  const layer   = document.getElementById("placeLayer");
  const backdrop = document.getElementById("placeLayerBackdrop");
  const title   = document.getElementById("placeLayerTitle");
  const tabsHost = document.getElementById("placeLayerTabs");
  const body    = document.getElementById("placeLayerBody");
  if (!layer || !backdrop || !title || !tabsHost || !body) return;

  if (!uiState.placeLayer.open) {
    layer.classList.remove("pl-open"); backdrop.classList.remove("pl-open");
    layer.setAttribute("aria-hidden", "true"); document.documentElement.style.overflow = "";
    clearTimeout(window.__plT); window.__plT = setTimeout(() => { if (!uiState.placeLayer.open) { layer.classList.add("hidden"); backdrop.classList.add("hidden"); } }, 260);
    return;
  }

  const places = loadJson(STORAGE_PLACES, []);
  const place  = places.find((p) => p.id === uiState.placeLayer.placeId);
  if (!place) {
    uiState.placeLayer.open = false;
    renderPlaceLayer();
    return;
  }

  const maps = facilityMaps();
  title.textContent = localizeField(place, "place_name") || place.place_name || "";

  const tabs = [
    { id: "detail",   label: t("tabDetail") },
    { id: "policy",   label: t("tabPolicy") },
    { id: "location", label: t("tabLocation") },
  ];

  tabsHost.innerHTML = tabs
    .map((x) => `<button type="button" class="layer-tab ${uiState.placeLayer.tab === x.id ? "active" : ""}" data-pltab="${x.id}">${escapeHtml(x.label)}</button>`)
    .join("");

  const Lp = (ko, en) => escapeHtml(uiState.lang === "en" ? en : ko);
  const plAddr = localizeField(place, "address") || place.address_en || place.address || "";
  if (uiState.placeLayer.tab === "detail") {
    const grouped = new Map();
    (Array.isArray(place.facility_ids) ? place.facility_ids : []).forEach((id) => { const f = maps.facById.get(id); if (!f) return; const c = maps.catById.get(f.category_id) || { id: "_", name: "-" }; if (!grouped.has(c.id)) grouped.set(c.id, { c, fs: [] }); grouped.get(c.id).fs.push(f); });
    const fcat = [...grouped.values()].map(({ c, fs }) => `<div><h3>${SR_IC(facCatIconF(c), "st-fi-ic")}${escapeHtml(localizeField(c, "name") || c.name || "-")}</h3><ul>${fs.map((f) => `<li>${escapeHtml(localizeFacilityName(f))}</li>`).join("")}</ul></div>`).join("");
    body.innerHTML = `<section class="pl-pane"><h2>${Lp("이용 안내", "Good to know")}</h2><div class="pl-box tkf-detail-html">${richTextOrParagraph(localizeField(place, "guide_html") || place.guide_html, t("noGuide"))}</div>
      <h2>${Lp("시설 · 서비스", "Facilities & services")}</h2><div class="pl-box">${fcat ? `<div class="pl-fcat">${fcat}</div>` : `<p class="empty">${escapeHtml(t("noFacility"))}</p>`}</div></section>`;
  } else if (uiState.placeLayer.tab === "policy") {
    body.innerHTML = `<section class="pl-pane"><h2>${Lp("정책", "Policy")}</h2><div class="pl-box tkf-detail-html">${richTextOrParagraph(localizeField(place, "policy_html") || place.policy_html, t("noPolicy"))}</div></section>`;
  } else {
    const ld = String(localizeField(place, "location_detail") || "").trim();
    body.innerHTML = `<section class="pl-pane"><h2>${Lp("위치", "Location")}</h2>
      <div class="pl-box pl-addr"><span class="pl-pin">${SR_IC("fill_pin", "pl-pin-ic")}</span><div class="pl-addr-t"><span class="lc-pk">${Lp("주소", "Address")}</span><p>${escapeHtml(plAddr || "-")}</p></div>
        <div class="pl-btns"><a class="d-btn-primary pl-gmap" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(plAddr)}" target="_blank" rel="noopener">${Lp("구글 지도에서 보기", "Open in Google Maps")}</a><button type="button" class="d-btn-outline pl-copy" data-pl-copy>${Lp("주소 복사", "Copy address")}</button></div></div>
      <button type="button" class="pl-map" data-pl-map aria-label="Resort map"><img src="assets/d3/resort-map.jpg" alt=""><span class="pl-map-b">${Lp("리조트 지도", "Resort map")}</span></button>
      ${ld ? `<div class="pl-box tkf-detail-html">${richTextOrParagraph(ld, "")}</div>` : ""}</section>`;
    body.querySelector("[data-pl-copy]")?.addEventListener("click", (e) => { try { navigator.clipboard.writeText(plAddr); } catch (er) {} const b = e.currentTarget; b.textContent = uiState.lang === "en" ? "Copied" : "복사했습니다"; setTimeout(() => { b.textContent = uiState.lang === "en" ? "Copy address" : "주소 복사"; }, 1600); });
    body.querySelector("[data-pl-map]")?.addEventListener("click", () => { uiState.placeLayer.open = false; renderPlaceLayer(); uiState.srMap = true; render(); });
  }
  body.scrollTop = 0;

  tabsHost.querySelectorAll("[data-pltab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.placeLayer.tab = btn.getAttribute("data-pltab");
      renderPlaceLayer();
    });
  });

  clearTimeout(window.__plT);
  const wasOpen = layer.classList.contains("pl-open");
  layer.classList.remove("hidden");
  backdrop.classList.remove("hidden");
  layer.setAttribute("aria-hidden", "false");
  document.documentElement.style.overflow = "hidden";
  if (!wasOpen) { void layer.offsetWidth; requestAnimationFrame(() => { layer.classList.add("pl-open"); backdrop.classList.add("pl-open"); }); }
}

/* ─── Room Detail Modal ─── */
/* ─── 객실 상세 창 (룸온리) — 디자인 3차 「Room information 모달」 그대로 (PO 12-02 「객실 상세는 디자인 그대로」)
 *  Desktop: 가운데 창 min(1040, 화면−64) × min(762, 화면−64) · 왼쪽 사진(큰 4:3 + 화살표 + 1/n + 썸네일) | 오른쪽 정보 400(회색 바탕)
 *  Tablet · Mobile: 아래에서 올라오는 시트(화면 − 24 · 손잡이) · 사진 가로 넘기기(72% / 86%)
 *  아래 줄: MEMBER RATE + 가격 + [Booking →] (예약 흐름은 기존 그대로 · 매진이면 Sold out · 누를 수 없음) */
function openRoomInfoD(productId) {
  const product = loadJson(STORAGE_PRODUCTS, []).find((p) => p.id === productId); if (!product) return;
  const room = loadJson(STORAGE_ROOMS, []).find((r) => r.id === product.room_id); if (!room) return;
  const place = loadJson(STORAGE_PLACES, []).find((p) => p.id === room.place_id) || {};
  const L = (ko, en) => escapeHtml(uiState.lang === "en" ? en : ko);
  const lang = uiState.lang;
  const tx = (o, b) => (lang === "zh" && o[b + "_zh"]) || o[b + "_en"] || o[b + "_zh"] || o[b] || "";
  const maps = facilityMaps(); const bedById = loadBedMap();
  const rtObj = loadJson(STORAGE_ROOM_TYPES, []).find((rt) => rt.id === room.room_type_id) || {};
  const imgs = cardImagesF(product, room).map((m) => m && m.data_url).filter(Boolean);
  const n = imgs.length;
  const sd = (uiState.search && uiState.search.ci && uiState.search.co) ? uiState.search : (uiState.searchDraft || {});
  const ev = sd.ci && sd.co ? evaluateProductForStay(product, sd.ci, sd.co) : null;
  const sold = !!(ev && ev.state !== "ok" && ev.state !== "need_dates");
  const nights = ev ? dNights(sd.ci, sd.co) : 0;
  const Lr = (ko, en) => (uiState.lang === "en" ? en : ko);
  const desc = String(tx(room, "description") || "").trim();
  const cxl = ev && ev.cancelLine ? ev.cancelLine : (sd.ci ? cancelSummaryLine(product, sd.ci, todayKstYmd()) : "");
  const nonRef = !/^\s*(free|무료)/i.test(String(cxl));
  const pol = String(tx(room, "policy_html") || "").trim(), gd = String(tx(room, "guide_html") || "").trim();
  const facIds = Array.isArray(room.facility_ids) ? room.facility_ids : [];
  const fg = new Map(); facIds.forEach((id) => { const f = maps.facById.get(id); if (!f) return; const c = maps.catById.get(f.category_id) || { id: "_", name: "-" }; if (!fg.has(c.id)) fg.set(c.id, { c, fs: [] }); fg.get(c.id).fs.push(f); });
  const tab = window.__rmTab || "policy";
  const box = (k) => k === "policy"
    ? `<div class="rm-box"><h4>${L("객실 정책", "Room policy")}</h4>${pol ? `<div class="rm-rich">${richTextOrParagraph(pol, "")}</div>` : ""}
        ${cxl ? (nonRef ? `<div class="nr-band">${SR_WARN}<span>${escapeHtml(cxl)}</span></div>` : `<div class="rm-callout"><b>${SR_CHECK}${L("취소 정책", "Cancellation policy")}</b><span>${escapeHtml(cxl)}</span></div>`) : ""}</div>`
    : k === "guide" ? `<div class="rm-box"><h4>${L("객실 안내", "Room guide")}</h4><div class="rm-rich">${richTextOrParagraph(gd, "-")}</div></div>`
    : `<div class="rm-box"><h4>${L("객실 시설", "Room facilities")}</h4>${[...fg.values()].map(({ c, fs }) => `<div class="rm-fgrp"><h5>${escapeHtml(localizeField(c, "name") || c.name || "-")}</h5><div class="rm-tags">${fs.map((f) => `<span class="rm-tag">${escapeHtml(localizeFacilityName(f))}</span>`).join("")}</div></div>`).join("") || `<p class="rm-empty">-</p>`}</div>`;
  const tabs = [["policy", "Policy"], ["guide", "Guide"], ["facilities", "Facilities"]];
  const rows = [[L("객실유형", "Type"), escapeHtml(localizeField(rtObj, "name") || rtObj.name || "-")], [L("인원", "Occupancy"), escapeHtml(Lr(`기준 ${room.standard_occupancy ?? "-"}명 / 최대 ${room.max_occupancy ?? "-"}명`, `Base ${room.standard_occupancy ?? "-"} / Max ${room.max_occupancy ?? "-"}`))], [L("침대", "Bed type"), escapeHtml(bedLine(room, bedById) || "-")], [L("크기", "Size"), room.room_size_sqm || room.size ? `${escapeHtml(String(room.room_size_sqm || room.size))}m²` : "-"]];
  document.getElementById("stRm")?.remove(); document.getElementById("stRmDim")?.remove();
  const dim = document.createElement("div"); dim.id = "stRmDim"; dim.className = "rm-dim";
  const el = document.createElement("div"); el.id = "stRm"; el.className = "rmodal"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Room information");
  el.innerHTML = `<span class="rm-grab" aria-hidden="true"></span>
    <div class="rm-head"><div class="rm-ttl"><span class="rm-ovl">${escapeHtml(localizeField(place, "place_name") || place.place_name || "")}</span><h2>${escapeHtml((lang === "zh" && room.room_name_zh) || (lang !== "ko" && room.room_name_en) || room.room_name || "")}</h2></div><button type="button" class="rm-x" data-rm-close aria-label="Close">${D_CLOSE}</button></div>
    <div class="rm-body">
      <div class="rm-photos"><div class="rm-gal${n < 2 ? " one" : ""}"><div class="rm-hero"><div class="rm-track">${imgs.map((u) => `<img src="${escapeHtml(u)}" alt="">`).join("")}</div>
        <button type="button" class="rm-pa p" aria-label="Previous photo">${SR_CHEV_R}</button><button type="button" class="rm-pa n" aria-label="Next photo">${SR_CHEV_R}</button>
        <span class="rm-cnt" aria-live="polite">1 / ${n}</span></div>
        <div class="rm-thumbs">${imgs.map((u, k) => `<button type="button" aria-label="Photo ${k + 1}" aria-current="${k === 0}"><img src="${escapeHtml(u)}" alt=""></button>`).join("")}</div></div></div>
      <div class="rm-info"><div class="rm-scroll">
        ${desc ? `<div class="rm-sec rm-desc"><span class="rm-ovl gray">Description</span><div class="rm-dtx">${richTextOrParagraph(desc, "")}</div></div>` : ""}
        <div class="rm-sec"><span class="rm-ovl gray">Information</span><dl class="rm-itable">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl></div>
        <div class="rm-sec"><div class="rm-tabs">${tabs.map(([k, lb]) => `<button type="button" class="rm-chip" data-rmt="${k}" aria-pressed="${k === tab}">${lb}</button>`).join("")}</div><div class="rm-boxw">${box(tab)}</div></div>
      </div></div>
    </div>
    <div class="rm-foot"><div class="rm-pv"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${sold ? `<div class="lc-amt"><b class="rm-so">${L("매진", "Sold out")}</b></div>` : ev && ev.totalPrice ? srAmtHtml(ev.totalPrice, dNightsTxt(nights, Lr), false) : `<div class="lc-amt"><b class="rm-so">-</b></div>`}</div>
      <button type="button" class="d-btn-primary rm-go" id="rmBook" ${sold ? "disabled" : ""}>${sold ? L("매진", "Sold out") : L("예약하기", "Booking") + SR_ARROW}</button></div>`;
  document.body.appendChild(dim); document.body.appendChild(el);
  document.documentElement.style.overflow = "hidden";
  requestAnimationFrame(() => requestAnimationFrame(() => { dim.classList.add("open"); el.classList.add("open"); }));
  const close = () => { el.classList.remove("open"); dim.classList.remove("open"); document.documentElement.style.overflow = ""; document.removeEventListener("keydown", onKey); setTimeout(() => { el.remove(); dim.remove(); }, 300); };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  dim.addEventListener("click", close);
  el.querySelector("[data-rm-close]").addEventListener("click", close);
  el.querySelector("#rmBook").addEventListener("click", () => { if (sold) return; close(); startBooking(product.id, { loading: true }); });
  el.querySelectorAll("[data-rmt]").forEach((b) => b.addEventListener("click", () => {
    window.__rmTab = b.dataset.rmt; el.querySelectorAll("[data-rmt]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    el.querySelector(".rm-boxw").innerHTML = box(b.dataset.rmt);
  }));
  // 사진: 화살표 · 썸네일 · 넘기기 → 카운터 · 썸네일 표시
  const tr = el.querySelector(".rm-track");
  const idx = () => { const im = tr.children; if (!im.length) return 0; if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 2) return im.length - 1; const step = im.length > 1 ? im[1].offsetLeft - im[0].offsetLeft : tr.clientWidth; return Math.round(tr.scrollLeft / Math.max(1, step)); };
  const sync = (k) => { el.querySelector(".rm-cnt").textContent = `${k + 1} / ${n}`; el.querySelectorAll(".rm-thumbs button").forEach((b, j) => b.setAttribute("aria-current", String(j === k))); };
  const goImg = (k) => { const im = tr.children; if (!im.length) return; k = (k + im.length) % im.length; tr.scrollTo({ left: im[k].offsetLeft - im[0].offsetLeft, behavior: "smooth" }); sync(k); tr._lock = Date.now(); };
  el.querySelector(".rm-pa.p").addEventListener("click", () => goImg(idx() - 1));
  el.querySelector(".rm-pa.n").addEventListener("click", () => goImg(idx() + 1));
  el.querySelectorAll(".rm-thumbs button").forEach((b, k) => b.addEventListener("click", () => goImg(k)));
  tr.addEventListener("scroll", () => { if (!(tr._lock && Date.now() - tr._lock < 600)) sync(idx()); }, { passive: true });
}
function openRoomDetail(productId, opt) {
  { const pr = loadJson(STORAGE_PRODUCTS, []).find((p) => p.id === productId); // 룸온리 = 디자인 객실 상세 창 (12-02) · 패키지·예약 페이지에서 연 창은 기존 창
    if (pr && !isPkgProduct(pr) && !(opt && opt.fromBooking)) { openRoomInfoD(productId); return; } }
  uiState.roomDetail.open = true;
  uiState.roomDetail.productId = productId || "";
  uiState.roomDetail.pkgQty = Object.assign({}, (opt && opt.pkgQty) || {}); // 패키지 티켓 선택(팝업 안)
  uiState.roomDetail.fromBooking = !!(opt && opt.fromBooking); // 예약 페이지 [티켓 변경]에서 열었는지
  uiState.roomDetail.gIdx = 0; uiState.roomDetail.tab = ""; uiState.roomDetail.barOpen = false;
  renderRoomDetailModal();
}
const PKG_NO_LIMIT_MAX_F = 20;
/** 패키지 상세 팝업 사진 — 썸네일 → 객실 사진 → 결합 티켓 사진 (중복 제거 · 장수 제한 없음 · PO 11-26) */
function rdPkgImagesF(product, room) {
  const out = [];
  const add = (m) => { const u = m && (m.data_url || m.url); if (u && !out.includes(u)) out.push(u); };
  (product.pkg_thumb || []).forEach(add);
  roomImages(room).forEach(add);
  const tps = loadTicketProducts();
  [...new Set((product.pkg_tickets || []).map((it) => it.ticket_product_id))].forEach((id) => {
    const tp = tps.find((x) => x.id === id); if (!tp) return;
    ["thumb_meta", "hero_meta", "image_meta", "hero_image_meta"].forEach((k) => (tp[k] || []).forEach(add));
  });
  return out;
}
/** 패키지 상세 팝업 하단 고정 — 선택 내역(객실 고정 + 티켓) · 합계 · 예약 버튼 */
function rdPkgBarHtml(product, L) {
  const ci = uiState.searchDraft && uiState.searchDraft.ci, co = uiState.searchDraft && uiState.searchDraft.co;
  const opts = pkgOptionsF(product, ci || "", co || "");
  const q = uiState.roomDetail.pkgQty || {};
  const ev = ci && co ? evaluateProductForStay(product, ci, co) : null;
  const room = ev && ev.state === "ok" ? ev.totalPrice : null;
  const nights = ev && ev.nights ? ev.nights.length : 0;
  const lines = opts.filter((o) => (q[o.idx] || 0) > 0);
  const n = lines.reduce((s, o) => s + q[o.idx], 0);
  const tk = lines.reduce((s, o) => s + o.sell * q[o.idx], 0);
  const open = !!uiState.roomDetail.barOpen;
  // 검색 조건 (PO 11-26) — 펼친 목록 객실 줄 아래 + 접힌 요약 줄 앞
  const rms = (uiState.search && uiState.search.rooms) || [];
  const ad = rms.reduce((a, r) => a + (r.adults || 0), 0), chd = rms.reduce((a, r) => a + (r.children || 0), 0);
  const wd = (y) => { const d = new Date(y + "T00:00:00"); return isNaN(d) ? "" : (uiState.lang === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["일", "월", "화", "수", "목", "금", "토"])[d.getDay()]; };
  const nTx = `${nights}${L("박", nights > 1 ? " nights" : " night")}`;
  const condFull = ci && co ? `${ci} (${wd(ci)}) → ${co.slice(5)} (${wd(co)}) · ${nTx} · ${L("성인", "Adults")} ${ad} · ${L("아동", "Children")} ${chd}${rms.length > 1 ? ` · ${L("객실", "Rooms")} ${rms.length}` : ""}` : "";
  const condShort = ci && co ? `📅 ${ci.slice(5)} → ${co.slice(5)} · ${nTx} · ` : "";
  return `<div class="rd-pkg-bar ${open ? "open" : ""}">
      ${open ? `<div class="rd-bar-list">
        <div class="rd-bar-line fixed"><span>🏨 ${L("객실", "Room")} 1 × ${nights || "-"}${L("박", " night(s)")} <em>${L("고정", "fixed")}</em>${condFull ? `<small class="rd-bar-cond">${escapeHtml(condFull)}</small>` : ""}</span><b>${room != null ? formatWon(room) : "-"}</b></div>
        ${lines.map((o) => `<div class="rd-bar-line"><span>🎫 ${escapeHtml(pkgOptNameF(o, L))} × ${q[o.idx]}</span><b>${formatWon(o.sell * q[o.idx])}</b><button type="button" data-bar-del="${o.idx}" aria-label="삭제">✕</button></div>`).join("") || `<div class="rd-bar-line muted"><span>🎫 ${L("티켓을 1장 이상 골라 주세요", "Choose at least 1 ticket")}</span></div>`}
      </div>` : ""}
      <div class="rd-bar-main">
        <button type="button" class="rd-bar-tg">${L("선택 내역", "Selections")} ${open ? "▼" : "▲"}</button>
        <div class="rd-bar-sum">${escapeHtml(condShort)}${L("객실", "Room")} ${room != null ? formatWon(room) : L("날짜 선택 필요", "set dates")} · ${L("티켓", "Tickets")} ${n}${L("장", "")} ${formatWon(tk)}</div>
        <div class="rd-bar-sum2">
          <div><span>${gnbIco("cal", 16)}${ci && co ? `${ci.slice(5).replace("-", ".")} ~ ${co.slice(5).replace("-", ".")}` : L("날짜 선택 필요", "Set dates")}</span><b>${room != null ? formatWon(room) : "-"}</b></div>
          <div><span>${gnbIco("ticket", 16)}${L(`티켓 ${n}장`, `${n} Ticket${n === 1 ? "" : "s"}`)}</span><b>${formatWon(tk)}</b></div>
        </div>
        <div class="rd-bar-total"><span>${L("합계", "Total")}</span><b>${room != null ? formatWon(room + tk) : formatWon(tk)}</b></div>
      </div>
    </div>`;
}
/** 객실 상세 팝업 — 패키지 티켓 고르기 영역 */
function rdPkgPickHtml(product, L) {
  const ci = uiState.searchDraft && uiState.searchDraft.ci, co = uiState.searchDraft && uiState.searchDraft.co;
  const opts = pkgOptionsF(product, ci || "", co || "");
  const q = uiState.roomDetail.pkgQty || {};
  const max = (o) => (o.limit == null ? PKG_NO_LIMIT_MAX_F : o.limit);
  const ev = ci && co ? evaluateProductForStay(product, ci, co) : null;
  const room = ev && ev.state === "ok" ? ev.totalPrice : null;
  const tk = opts.reduce((s, o) => s + o.sell * (q[o.idx] || 0), 0);
  const n = opts.reduce((s, o) => s + (q[o.idx] || 0), 0);
  return `<section class="rd-sec rd-pkg" id="rd-sec-pkg">
      <h4 class="rd-pkg-title">🎫 ${L("티켓 선택", "Choose your tickets")}</h4>
      <p class="rd-pkg-note">${L("티켓을 1장 이상 골라야 예약할 수 있습니다. 티켓 없이 묵으려면 룸온리 상품을 선택해 주세요.", "Choose at least 1 ticket. To stay without tickets, choose a room-only rate.")}</p>
      <div class="pkg-pick">${(() => { // 티켓 상품 단위로 묶음 (프런트 티켓 상세와 같은 방식 · PO 11-26) — 경고 문구 삭제(정책서 안내로)
        if (!opts.length) return `<p class="rd-pkg-note">${L("지금 고를 수 있는 티켓이 없습니다.", "No tickets are available now.")}</p>`;
        const order = [], by = new Map();
        opts.forEach((o) => { if (!by.has(o.tp.id)) { by.set(o.tp.id, []); order.push(o.tp.id); } by.get(o.tp.id).push(o); });
        const vl = (o) => `${o.spec.use_start_date || "-"} ~ ${o.spec.use_end_date || "-"}`;
        return order.map((tid) => {
          const g = by.get(tid), same = g.every((o) => vl(o) === vl(g[0]));
          return `<div class="pkg-grp">
            <div class="pkg-grp-h"><span class="pkg-grp-nm">${escapeHtml((uiState.lang === "zh" && g[0].tp.name_zh) || g[0].tp.name_en || "")}</span>${same ? `<span class="pkg-grp-vl">${L("사용기간", "Valid")} ${escapeHtml(vl(g[0]))}</span>` : ""}</div>
            ${g.map((o) => { const v = q[o.idx] || 0; return `<div class="pkg-pick-row" data-pkg-i="${o.idx}">
              <div class="pkg-pick-info">
                <div class="pkg-pick-name">${escapeHtml(pkgOptNameF(o, L))}${o.limit != null ? ` <span class="pkg-pick-lim">${L("최대", "Max")} ${o.limit}${L("장", "")}</span>` : ""}</div>
                ${same ? "" : `<div class="pkg-pick-meta">${L("사용기간", "Valid")} ${escapeHtml(vl(o))}</div>`}
              </div>
              <div class="pkg-pick-price">${formatWon(o.sell)}</div>
              <div class="pkg-step"><button type="button" data-pkg-d="-1" ${v <= 0 ? "disabled" : ""}>−</button><span class="pkg-q${v > 0 ? " on" : ""}">${v}</span><button type="button" data-pkg-d="1" ${v >= max(o) ? "disabled" : ""}>+</button></div>
            </div>`; }).join("")}
          </div>`;
        }).join("");
      })()}</div>
      <p class="rd-pkg-err" id="rdPkgErr" style="display:none"></p>
    </section>`;
}

function renderRoomDetailModal() {
  const modal   = document.getElementById("roomDetailModal");
  const backdrop = document.getElementById("roomDetailBackdrop");
  if (!modal || !backdrop) return;

  if (!uiState.roomDetail.open) {
    modal.classList.add("hidden");
    backdrop.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    return;
  }

  const products = loadJson(STORAGE_PRODUCTS, []);
  const rooms    = loadJson(STORAGE_ROOMS, []);
  const product  = products.find((p) => p.id === uiState.roomDetail.productId);
  const room     = product ? rooms.find((r) => r.id === product.room_id) : null;

  if (!product || !room) {
    uiState.roomDetail.open = false;
    renderRoomDetailModal();
    return;
  }

  const bedById = loadBedMap();
  const maps    = facilityMaps();

  const isPkgP = isPkgProduct(product);
  const Lr = (ko, en) => (uiState.lang === "en" ? en : ko);
  const pName = (uiState.lang === "zh" && product.name_zh) || product.name_en || product.name || "";
  const rn = document.getElementById("rdRoomName");
  rn.textContent = isPkgP ? "" : ((uiState.lang === "zh" && room.room_name_zh) || (uiState.lang !== "ko" && room.room_name_en) || room.room_name || room.room_code || ""); // 영어 화면 = 영어 객실명 (12-02) // 패키지 = 상품명 한 줄 + [패키지] (객실명 줄 삭제 · PO 11-26)
  rn.style.display = isPkgP ? "none" : "";
  document.getElementById("rdProductName").innerHTML = escapeHtml(pName) + (isPkgP ? ` <span class="rd-pkg-badge">${Lr("패키지", "Package")}</span>` : "");
  document.getElementById("roomDetailModal").classList.toggle("rd-is-pkg", isPkgP);
  document.getElementById("roomDetailModal").classList.toggle("rd-is-room", !isPkgP); // 룸온리 = 라이브 모양 (PO 11-26)

  /* 갤러리: 큰 사진 1장 + 작은 사진 줄(좌우 넘김) · 누르면 전체 화면 — 패키지 · 룸온리 공통 (룸온리 통일 PO 11-26 (가)) */
  const imgs = roomImages(room);
  const gal  = document.getElementById("rdGallery");
  const pkgImgs = isPkgP ? rdPkgImagesF(product, room) : imgs.map((im) => im.data_url).filter(Boolean);
  {
    if (uiState.roomDetail.gIdx == null || uiState.roomDetail.gIdx >= pkgImgs.length) uiState.roomDetail.gIdx = 0;
    const gi = uiState.roomDetail.gIdx;
    gal.innerHTML = pkgImgs.length ? `<div class="rdg">
        <div class="rdg-main" id="rdgMain"><img src="${escapeHtml(pkgImgs[gi])}" alt=""><span class="rdg-cnt">${gi + 1} / ${pkgImgs.length}</span><span class="rdg-zoom">⤢ ${Lr("크게 보기", "View")}</span></div>
        <div class="rdg-strip"${pkgImgs.length < 2 ? ' style="display:none"' : ""}><button type="button" class="rdg-arr" data-gdir="-1">‹</button><div class="rdg-thumbs" id="rdgThumbs">${pkgImgs.map((u, i) => `<img src="${escapeHtml(u)}" data-gi="${i}" class="${i === gi ? "on" : ""}" alt="">`).join("")}</div><button type="button" class="rdg-arr" data-gdir="1">›</button></div>
      </div>` : `<div class="rd-gallery-empty">No Image</div>`;
  }

  /* 기본 정보 (Information) — 객실유형 · 인원 · 크기 · 침대 (객실특징·엑스트라베드 폐기) */
  const info = document.getElementById("rdInfo");
  const sizeText = room.room_size_sqm != null && room.room_size_sqm !== ""
    ? `${room.room_size_sqm}㎡`
    : "-";
  const rtObj = loadJson(STORAGE_ROOM_TYPES, []).find((rt) => rt.id === room.room_type_id) || {};
  const rtName = localizeField(rtObj, "name") || rtObj.name || ""; // 영어 화면 = 영어 객실 유형 (12-02)
  info.innerHTML = `
    ${rtName ? `<li>
      <span class="rd-info-label">객실유형</span>
      ${escapeHtml(rtName)}
    </li>` : ""}
    <li>
      <span class="rd-info-label">인원</span>
      기준 ${escapeHtml(String(room.standard_occupancy ?? "-"))}명 / 최대 ${escapeHtml(String(room.max_occupancy ?? "-"))}명
    </li>
    <li>
      <span class="rd-info-label">크기</span>
      ${escapeHtml(sizeText)}
    </li>
    <li>
      <span class="rd-info-label">침대</span>
      ${escapeHtml(bedLine(room, bedById))}
    </li>
  `;

  /* ─ 객실 설명 (최상단, 콘텐츠=객실 통일 v1.3) — INFORMATION 위에 렌더 · 패키지는 패키지 설명(관리자 입력) ─ */
  const roomDescHtml = isPkgP
    ? ((uiState.lang === "zh" && product.pkg_desc_zh) || product.pkg_desc_en || "")
    : ((uiState.lang === "zh" && room.description_zh) || room.description_en || room.description_zh || "");
  const descEl = document.getElementById("rdDesc");
  if (descEl) {
    if (isPkgP) { // 패키지 = 설명 영역 항상 맨 위 (PO 11-26)
      descEl.innerHTML = `<h3 class="rd-section-title">${Lr("패키지 설명", "Package Description")}</h3><div class="rd-desc-body">${String(roomDescHtml).trim() ? richTextOrParagraph(roomDescHtml, "") : "-"}</div>`;
      descEl.style.display = "";
    } else if (String(roomDescHtml).trim()) {
      descEl.innerHTML = `<h3 class="rd-section-title">${isPkgP ? "Package Description" : "Room Description"}</h3><div class="rd-desc-body">${richTextOrParagraph(roomDescHtml, "")}</div>`;
      descEl.style.display = "";
    } else { descEl.innerHTML = ""; descEl.style.display = "none"; }
  }

  const infoTitle = document.getElementById("rdInfoTitle");
  if (infoTitle) infoTitle.textContent = isPkgP ? Lr("객실 정보", "Room Info") : "Information"; // 패키지 = Room Info (PO 11-26)
  /* 룸온리 = 사진 아래에 객실 설명 · Information (오른쪽 = 객실 정책 · 안내 · 시설) — PO 11-26 (가) */
  const infoBox = document.querySelector("#roomDetailModal .rd-aside > .rd-info-box");
  if (!isPkgP) {
    const dRaw = (uiState.lang === "zh" && room.description_zh) || room.description_en || room.description_zh || "";
    const rows = [[Lr("객실유형", "Type"), rtName || "-"], [Lr("인원", "Occupancy"), Lr(`기준 ${room.standard_occupancy ?? "-"}명 / 최대 ${room.max_occupancy ?? "-"}명`, `Base ${room.standard_occupancy ?? "-"} / Max ${room.max_occupancy ?? "-"}`)], [Lr("침대", "Bed type"), bedLine(room, bedById)], [Lr("크기", "Size"), sizeText]];
    gal.insertAdjacentHTML("beforeend", `<div class="rd-left-info rd-live-info">${String(dRaw).trim() ? `<div class="rd-live-blk"><h3 class="rd-live-h">Description</h3><div class="rd-live-desc">${richTextOrParagraph(dRaw, "")}</div></div>` : ""}<div class="rd-live-blk"><h3 class="rd-live-h">Information</h3><dl class="rd-live-kv">${rows.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join("")}</dl></div></div>`);
    if (descEl) descEl.style.display = "none";
    if (infoBox) infoBox.style.display = "none";
  } else if (infoBox) infoBox.style.display = "";

  /* ─ 섹션 목록 구성 (데이터 없으면 섹션 자체 미생성) — 상품 콘텐츠 폐지, 모두 객실에서 ─ */
  const rdSections = [];

  // ① 객실정책 (국문 미사용 — 중문 접속 시 중문, 없으면 영문. 구버전 policy_html 폴백)
  const roomPolicyHtml =
    (uiState.lang === "zh" && room.policy_html_zh) || room.policy_html_en || room.policy_html_zh || room.policy_html || "";
  if (String(roomPolicyHtml || "").trim()) {
    rdSections.push({
      id: "rd-sec-room-policy",
      label: "객실정책",
      html: richTextOrParagraph(roomPolicyHtml, ""),
    });
  }

  // ③ 객실안내 (국문 미사용 · 영문 우선)
  const roomGuideHtml =
    (uiState.lang === "zh" && room.guide_html_zh) || room.guide_html_en || room.guide_html_zh || room.guide_html || "";
  if (String(roomGuideHtml || "").trim()) {
    rdSections.push({
      id: "rd-sec-room-guide",
      label: "객실안내",
      html: richTextOrParagraph(roomGuideHtml, ""),
    });
  }

  // ④ 객실시설정보
  const roomFacIds = Array.isArray(room.facility_ids) ? room.facility_ids : [];
  if (roomFacIds.length) {
    rdSections.push({
      id: "rd-sec-facilities",
      label: "객실시설정보",
      html: groupedFacilitiesHtml(roomFacIds, maps),
    });
  }

  /* ─ 섹션 콘텐츠 ─ (섹션 점프 내비게이션은 제거 — 콘텐츠가 아래 전부 노출됨) */
  const svc = document.getElementById("rdServices");
  if (isPkgP) gal.insertAdjacentHTML("beforeend", rdPkgPickHtml(product, Lr)); // 티켓 선택 = 왼쪽 사진 아래(넓은 칸) · PO 11-26
  if (isPkgP) { // 오른쪽 = 패키지 안내 · 패키지 정책(관리자 입력). 시설 탭 삭제 · 원래 객실·티켓 안내 글은 보여 주지 않음 (PO 11-26)
    const tx = (k) => (uiState.lang === "zh" && product[`pkg_${k}_html_zh`]) || product[`pkg_${k}_html_en`] || "";
    const tabs = [["guide", Lr("패키지 안내", "Package Guide"), richTextOrParagraph(tx("guide"), "-")], ["policy", Lr("패키지 정책", "Package Policy"), richTextOrParagraph(tx("policy"), "-")]];
    const cur = tabs.some((t) => t[0] === uiState.roomDetail.tab) ? uiState.roomDetail.tab : "guide";
    rdSections.length = 0;
    svc.innerHTML = `<div class="rd-tabs">${tabs.map((t) => `<button type="button" class="rd-tab ${t[0] === cur ? "on" : ""}" data-rdtab="${t[0]}">${escapeHtml(t[1])}</button>`).join("")}</div>
      <div class="rd-tab-body">${(tabs.find((t) => t[0] === cur) || tabs[0])[2]}</div>`;
  } else { // 룸온리 = 라이브와 같은 탭 카드 (PO 11-26)
    const ci0 = uiState.searchDraft && uiState.searchDraft.ci;
    const cxl = ci0 ? cancelSummaryLine(product, ci0, todayKstYmd())
      : (product.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS ? Lr(`체크인 ${(parseInt(product.cancel_free_days_before, 10) || 0) + 1}일 전 23:59까지 무료취소 · 이후 환불불가`, `Free cancellation until 23:59, ${(parseInt(product.cancel_free_days_before, 10) || 0) + 1} days before check-in. Non-refundable after.`) : Lr("취소 및 환불불가", "Non-refundable"));
    const pick = (id) => (rdSections.find((x) => x.id === id) || {}).html || "";
    const nonRef = !/^\s*(free|무료)/i.test(String(cxl)); // 환불 불가 = 띠로 강조 (PO 12-02 「중요」)
    const tabs = [["policy", "Policy", `${pick("rd-sec-room-policy") ? `<h4 class="rd-live-th">Room Policy</h4>${pick("rd-sec-room-policy")}<hr class="rd-live-hr">` : ""}${nonRef ? `<h4 class="rd-live-th">Cancellation policy</h4><div class="nr-band">${SR_WARN}<span>${escapeHtml(cxl)}</span></div>` : `<div class="rd-callout"><b>${SR_CHECK}Cancellation policy</b><span>${escapeHtml(cxl)}</span></div>`}`]];
    if (pick("rd-sec-room-guide")) tabs.push(["guide", "Guide", `<h4 class="rd-live-th">Room Guide</h4>${pick("rd-sec-room-guide")}`]);
    if (pick("rd-sec-facilities")) tabs.push(["fac", "Facilities", pick("rd-sec-facilities")]);
    const cur = tabs.some((t) => t[0] === uiState.roomDetail.tab) ? uiState.roomDetail.tab : "policy";
    svc.innerHTML = `<div class="rd-tabs">${tabs.map((t) => `<button type="button" class="rd-tab ${t[0] === cur ? "on" : ""}" data-rdtab="${t[0]}">${t[1]}</button>`).join("")}</div>
      <div class="rd-tab-body rd-live-card">${(tabs.find((t) => t[0] === cur) || tabs[0])[2]}</div>`;
    svc.querySelectorAll("[data-rdtab]").forEach((b) => (b.onclick = () => { uiState.roomDetail.tab = b.getAttribute("data-rdtab"); renderRoomDetailModal(); }));
  }

  modal.classList.remove("hidden");
  backdrop.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");

  const close = () => {
    uiState.roomDetail.open = false;
    renderRoomDetailModal();
  };
  document.getElementById("rdClose").onclick   = close;
  backdrop.onclick = close;
  const foot = document.querySelector("#roomDetailModal .rd-foot");
  foot.querySelector(".rd-pkg-bar")?.remove();
  foot.classList.toggle("rd-foot-pkg", isPkgP);
  if (isPkgP) {
    foot.insertAdjacentHTML("afterbegin", rdPkgBarHtml(product, Lr));
    foot.querySelector(".rd-bar-tg").onclick = () => { uiState.roomDetail.barOpen = !uiState.roomDetail.barOpen; renderRoomDetailModal(); };
    foot.querySelectorAll("[data-bar-del]").forEach((b) => (b.onclick = () => { (uiState.roomDetail.pkgQty || {})[b.getAttribute("data-bar-del")] = 0; renderRoomDetailModal(); }));
    svc.querySelectorAll("[data-rdtab]").forEach((b) => (b.onclick = () => { uiState.roomDetail.tab = b.getAttribute("data-rdtab"); renderRoomDetailModal(); }));
  }
  if (pkgImgs.length) {
    const go = (i) => { uiState.roomDetail.gIdx = (i + pkgImgs.length) % pkgImgs.length; const m = gal.querySelector("#rdgMain img"); if (m) m.src = pkgImgs[uiState.roomDetail.gIdx]; const c = gal.querySelector(".rdg-cnt"); if (c) c.textContent = `${uiState.roomDetail.gIdx + 1} / ${pkgImgs.length}`; gal.querySelectorAll("#rdgThumbs img").forEach((t) => t.classList.toggle("on", Number(t.dataset.gi) === uiState.roomDetail.gIdx)); gal.querySelector(`#rdgThumbs img[data-gi="${uiState.roomDetail.gIdx}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" }); };
    gal.querySelectorAll("#rdgThumbs img").forEach((t) => (t.onclick = () => go(Number(t.dataset.gi))));
    gal.querySelectorAll("[data-gdir]").forEach((b) => (b.onclick = () => go(uiState.roomDetail.gIdx + Number(b.dataset.gdir))));
    const mainImg = gal.querySelector("#rdgMain");
    if (mainImg) mainImg.onclick = () => trLightbox(pkgImgs, uiState.roomDetail.gIdx);
  }
  const condEl = document.getElementById("rdCond");
  if (condEl) {
    if (isPkgP) { condEl.innerHTML = ""; condEl.style.display = "none"; }
    else {
      const sd = uiState.searchDraft && uiState.searchDraft.ci ? uiState.searchDraft : (uiState.search || {});
      const rms = (uiState.search && uiState.search.rooms) || [];
      const ad = rms.reduce((a, r) => a + (r.adults || 0), 0), ch = rms.reduce((a, r) => a + (r.children || 0), 0);
      const wd = (y) => { const d = new Date(y + "T00:00:00"); return isNaN(d) ? "" : (uiState.lang === "en" ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] : ["일", "월", "화", "수", "목", "금", "토"])[d.getDay()]; };
      const nights = sd.ci && sd.co ? Math.round((new Date(sd.co) - new Date(sd.ci)) / 86400000) : 0;
      condEl.innerHTML = sd.ci && sd.co
        ? `<div class="rd-cond-l">📅 ${escapeHtml(sd.ci)} (${wd(sd.ci)}) → ${escapeHtml(sd.co)} (${wd(sd.co)}) · ${nights}${Lr("박", nights > 1 ? " nights" : " night")}</div>
           <div class="rd-cond-l">👥 ${Lr("성인", "Adults")} ${ad} · ${Lr("아동", "Children")} ${ch} &nbsp;·&nbsp; 🛏 ${Lr("객실", "Rooms")} ${rms.length || 1}</div>`
        : `<div class="rd-cond-l rd-cond-none">📅 ${Lr("날짜를 선택해 주세요", "Please select your dates")}</div>`;
      condEl.style.display = "";
    }
  }
  const selBtn = document.getElementById("rdSelectRoom");
  // 매진 상품 = 버튼 「Sold out」 · 누를 수 없음 (PO 12-02) — 검색한 날짜 기준
  const sdS = (uiState.search && uiState.search.ci && uiState.search.co) ? uiState.search : (uiState.searchDraft || {});
  const evS = sdS.ci && sdS.co ? evaluateProductForStay(product, sdS.ci, sdS.co) : null;
  const soldS = !!(evS && evS.state !== "ok" && evS.state !== "need_dates");
  selBtn.disabled = soldS; selBtn.classList.toggle("rd-sold", soldS);
  if (soldS) selBtn.textContent = Lr("매진", "Sold out");
  else if (isPkgP && uiState.roomDetail.fromBooking) selBtn.textContent = Lr("티켓 변경 적용", "Apply tickets");
  else selBtn.innerHTML = escapeHtml(Lr("예약하기", "Booking")) + SR_ARROW; // 「Select Room」·「Select」 → 「Booking →」 (같은 동작 · PO 12-02 4차)
  if (isPkgP) {
    gal.querySelectorAll(".rd-pkg .pkg-pick-row").forEach((row) => row.querySelectorAll("[data-pkg-d]").forEach((btn) => btn.addEventListener("click", () => {
      const ci = uiState.searchDraft && uiState.searchDraft.ci, co = uiState.searchDraft && uiState.searchDraft.co;
      const o = pkgOptionsF(product, ci || "", co || "").find((x) => String(x.idx) === row.getAttribute("data-pkg-i"));
      const q = uiState.roomDetail.pkgQty || (uiState.roomDetail.pkgQty = {});
      const mx = o.limit == null ? PKG_NO_LIMIT_MAX_F : o.limit;
      q[o.idx] = Math.max(0, Math.min(mx, (q[o.idx] || 0) + parseInt(btn.getAttribute("data-pkg-d"), 10)));
      const sc = gal.closest(".rd-left") || gal.parentElement; const top = sc ? sc.scrollTop : 0; renderRoomDetailModal(); if (sc) sc.scrollTop = top;
    })));
  }
  selBtn.onclick = () => {
    if (selBtn.disabled) return;
    if (isPkgP) {
      const q = uiState.roomDetail.pkgQty || {};
      if (!Object.values(q).some((v) => v > 0)) { const er = document.getElementById("rdPkgErr"); er.textContent = Lr("티켓을 1장 이상 골라 주세요.", "Choose at least 1 ticket."); er.style.display = "block"; er.scrollIntoView({ block: "nearest" }); return; }
      if (uiState.roomDetail.fromBooking && uiState.booking && uiState.booking.productId === product.id) { // 예약 페이지에서 연 경우 — 입력한 투숙자 정보는 그대로, 티켓만 바꿈
        uiState.booking.pkgQty = Object.assign({}, q); close(); render(); return;
      }
      const qq = Object.assign({}, q); close(); startBooking(product.id, { pkgQty: qq }); return;
    }
    close();
    startBooking(product.id);
  };
}

/* ═══════════════════ 티켓 도메인 (프런트) ═══════════════════ */
function ldJson(k, f) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : f; } catch { return f; } }
function loadTicketCategories() { return ldJson(STORAGE_TICKET_CATEGORIES, []); }
function loadCouponSpecs() { return ldJson(STORAGE_COUPON_SPECS, []); }
function loadTicketProducts() { return ldJson(STORAGE_TICKET_PRODUCTS, []); }
function normalizeTicketMarginF(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  if (r.categories || r.overrides) return { categories: r.categories || {}, overrides: r.overrides || {} };
  return { categories: {}, overrides: { ...r } }; // 레거시 flat → overrides
}
function loadTicketMargin() { return normalizeTicketMarginF(ldJson(STORAGE_TICKET_MARGIN, {})); }
function loadTicketOrders() { return ldJson(STORAGE_TICKET_ORDERS, []); }
function saveTicketOrders(v) { localStorage.setItem(STORAGE_TICKET_ORDERS, JSON.stringify(v || [])); }
function loadTicketCoupons() { return ldJson(STORAGE_TICKET_COUPONS, []); }
function saveTicketCoupons(v) { localStorage.setItem(STORAGE_TICKET_COUPONS, JSON.stringify(v || [])); }

const isMarginEntryF = (e) => e && (e.type === "amount" || e.type === "rate");
/** 쿠폰ID 적용 마진 (우선순위: 쿠폰ID 개별 > 2뎁스 > 1뎁스 > 전역) — 어드민 getTicketMargin과 동일 (정책 v0.11 §11.3) */
function getTicketMarginFront(couponId) {
  const m = loadTicketMargin();
  const ov = couponId && m.overrides[couponId];
  if (isMarginEntryF(ov)) return { type: ov.type, value: String(ov.value ?? "") };
  const g = specGroupsMap().get(couponId);
  const cat1 = g ? g.category || "" : "", cat2 = g ? g.product_type || "" : "";
  const k2 = cat1 && cat2 ? `${cat1}>${cat2}` : "";
  if (k2 && isMarginEntryF(m.categories[k2])) return { type: m.categories[k2].type, value: String(m.categories[k2].value ?? "") };
  if (cat1 && isMarginEntryF(m.categories[cat1])) return { type: m.categories[cat1].type, value: String(m.categories[cat1].value ?? "") };
  return { ...DEFAULT_TICKET_MARGIN_FRONT };
}
/** 프런트 단독 데모용 티켓 더미 시드 — 어드민 데이터가 없을 때만 주입(어드민과 동일 셋). */
function svgPh(label, bg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="384"><rect width="640" height="384" fill="${bg}"/><text x="320" y="205" font-family="sans-serif" font-size="30" fill="#fff" text-anchor="middle">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function ensureTicketFrontSeed() {
  if (localStorage.getItem(STORAGE_TICKET_PRODUCTS) || localStorage.getItem(STORAGE_TICKET_CATEGORIES)) return; // 어드민/기존 데이터 보존
  const T = "2026-07-09T00:00:00.000Z";
  const ADDR = "265, High1-gil, Gohan-eup, Jeongseon-gun, Gangwon-do, Korea";
  const catC = (label, color, ov) => ({
    hero_image_meta: [{ data_url: svgPh(label, color) }], overview_en: ov, overview_zh: "",
    detail_html_en: `<h3>${label}</h3><p>${label} 상세 소개(프로토타입 더미).</p><img src="${svgPh(label + " Detail", color)}" style="max-width:100%;height:auto;display:block;border-radius:8px;margin-top:8px" />`, detail_html_zh: "",
    guide_html_en: `<ul><li>Show the issued 12-digit coupon barcode at the on-site POS/KIOSK.</li><li>Open ticket — free entry within the valid period.</li><li>One coupon per person.</li></ul>`, guide_html_zh: "",
    policy_html_en: `<ul><li>Cancellation follows the valid end date — full refund if unused before the end date.</li><li>No refund after on-site use.</li></ul>`, policy_html_zh: "",
    address_en: ADDR, address_zh: "",
  });
  localStorage.setItem(STORAGE_TICKET_CATEGORIES, JSON.stringify([
    { id: "tc_ski", code: "TC-001", name_ko: "스키", name_en: "Ski", name_zh: "滑雪", parent_id: null, order: 1, hero_image_meta: [{ data_url: svgPh("Ski", "#6366f1") }] },
    { id: "tc_ski_lift", code: "TC-002", name_ko: "리프트권", name_en: "Lift Pass", name_zh: "缆车票", parent_id: "tc_ski", order: 1, ...catC("Ski Lift Pass", "#6366f1", "High1 ski resort lift pass. Peak / off season, 4-hour / 7-hour / all-day.") },
    { id: "tc_ski_rental", code: "TC-003", name_ko: "렌탈", name_en: "Equipment Rental", name_zh: "器材租赁", parent_id: "tc_ski", order: 2, ...catC("Ski Equipment Rental", "#8b5cf6", "Ski/board equipment rental. 4-hour / 7-hour / all-day, adult / child.") },
    { id: "tc_waterpark", code: "TC-004", name_ko: "워터파크", name_en: "Water Park", name_zh: "水上乐园", parent_id: null, order: 2, ...catC("Water Park", "#38bdf8", "High1 Waterworld — peak / off / middle season.") },
    { id: "tc_facility", code: "TC-005", name_ko: "부대시설", name_en: "Facilities", name_zh: "附属设施", parent_id: null, order: 3, ...catC("Facilities", "#f59e0b", "Resort facilities — Korean sauna & jjimjilbang.") },
    { id: "tc_untango", code: "TC-006", name_ko: "운탄고도", name_en: "Untangodo", name_zh: "运炭高道", parent_id: null, order: 4, ...catC("High1 Cable Car", "#10b981", "Untangodo High1 Cable Car — round trip.") },
  ]));
  const specs = [];
  const addSpec = (cid, pass, cat, ptype, rows) => rows.forEach((r) => specs.push(
    { id: "s_" + cid + "_" + r.level, coupon_id: cid, pass_name: pass, category: cat, product_type: ptype, level: r.level, level_name: r.pt, coupon_name: r.name, price: r.price, discount_target: "", use_start_date: r.us, use_end_date: r.ue, active: true }));
  // 리프트(DET) — level=코드 내 상품 구분 인덱스(성인/아동 아님). 성수기 LV.1~3 / 비수기 전반 LV.4~6 / 비수기 후반 LV.7~9.
  addSpec("DET", "OAT_외국인_리프트", "스키", "리프트권", [
    { level: 1, pt: "", name: "4 hour lift pass (peak season)", price: 41902, us: "2026-12-18", ue: "2027-01-31" },
    { level: 2, pt: "", name: "7 hour lift pass (peak season)", price: 50512, us: "2026-12-18", ue: "2027-01-31" },
    { level: 3, pt: "", name: "All day lift pass (peak season)", price: 63714, us: "2026-12-18", ue: "2027-01-31" },
    { level: 4, pt: "", name: "4 hour lift pass (off season)", price: 35916, us: "2026-11-15", ue: "2026-12-17" },
    { level: 5, pt: "", name: "7 hour lift pass (off season)", price: 43296, us: "2026-11-15", ue: "2026-12-17" },
    { level: 6, pt: "", name: "All day lift pass (off season)", price: 54612, us: "2026-11-15", ue: "2026-12-17" },
    { level: 7, pt: "", name: "4 hour lift pass (off season)", price: 35916, us: "2027-02-01", ue: "2027-03-31" },
    { level: 8, pt: "", name: "7 hour lift pass (off season)", price: 43296, us: "2027-02-01", ue: "2027-03-31" },
    { level: 9, pt: "", name: "All day lift pass (off season)", price: 54612, us: "2027-02-01", ue: "2027-03-31" },
  ]);
  addSpec("DEU", "OAT_외국인_렌탈", "스키", "렌탈", [
    { level: 1, pt: "", name: "4-hour equipment rental (Adult)", price: 14391, us: "2026-09-01", ue: "2027-03-31" },
    { level: 2, pt: "", name: "4-hour equipment rental (Child)", price: 11193, us: "2026-09-01", ue: "2027-03-31" },
    { level: 3, pt: "", name: "7-hour equipment rental (Adult)", price: 19721, us: "2026-09-01", ue: "2027-03-31" },
    { level: 4, pt: "", name: "7-hour equipment rental (Child)", price: 14391, us: "2026-09-01", ue: "2027-03-31" },
    { level: 5, pt: "", name: "All-day equipment rental (Adult)", price: 28782, us: "2026-09-01", ue: "2027-03-31" },
    { level: 6, pt: "", name: "All-day equipment rental (Child)", price: 21853, us: "2026-09-01", ue: "2027-03-31" },
  ]);
  addSpec("DF4", "OAT_외국인_워터월드", "워터파크", "", [
    { level: 1, pt: "", name: "Waterworld (Adult / winter peak)", price: 26568, us: "2026-12-18", ue: "2027-03-01" },
    { level: 2, pt: "", name: "Waterworld (Child / winter peak)", price: 22632, us: "2026-12-18", ue: "2027-03-01" },
    { level: 3, pt: "", name: "Waterworld (Adult / off season)", price: 22632, us: "2026-10-19", ue: "2026-12-17" },
    { level: 4, pt: "", name: "Waterworld (Child / off season)", price: 19188, us: "2026-10-19", ue: "2026-12-17" },
    { level: 5, pt: "", name: "Waterworld (Adult / middle season)", price: 31488, us: "2026-09-01", ue: "2026-10-18" },
    { level: 6, pt: "", name: "Waterworld (Child / middle season)", price: 26076, us: "2026-09-01", ue: "2026-10-18" },
  ]);
  addSpec("DF6", "OAT_외국인_사우나", "부대시설", "", [
    { level: 1, pt: "", name: "Valley Condo Korean Sauna (Adult)", price: 6150, us: "2026-09-01", ue: "2027-03-31" },
    { level: 2, pt: "", name: "Valley Condo Korean Sauna (Child)", price: 4100, us: "2026-09-01", ue: "2027-03-31" },
  ]);
  addSpec("DER", "OAT_외국인_케이블카", "운탄고도", "", [
    { level: 1, pt: "", name: "High1 Cable car (Adult)", price: 9922, us: "2026-09-01", ue: "2027-03-31" },
    { level: 2, pt: "", name: "High1 Cable car (Child)", price: 7938, us: "2026-09-01", ue: "2027-03-31" },
  ]);
  localStorage.setItem(STORAGE_COUPON_SPECS, JSON.stringify(specs));
  localStorage.setItem(STORAGE_TICKET_MARGIN, JSON.stringify({
    categories: {
      "스키>리프트권": { type: "rate", value: "10" },
      "스키>렌탈": { type: "amount", value: "3000" },
      "워터파크": { type: "amount", value: "4000" },
      "부대시설": { type: "amount", value: "2000" },
      "운탄고도": { type: "amount", value: "2000" },
    },
    overrides: {},
  }));
  // 상품 이미지 = 썸네일만. 히어로·상세는 뎁스(S17) 소유. 오픈형 취소=레벨별 사용종료일 기준.
  const pimg = (label, color) => ({ thumb_meta: [{ data_url: svgPh(label, color) }] });
  const mk = (o) => Object.assign({ id: "p_" + o.product_code, visibility: "Y", date_mode: "open", cutoff: { n: 0, unit: "day", time: "23:59" }, cancel_policy: [{ base: "end", penalty: 0 }], created_at: T, updated_at: T }, o);
  localStorage.setItem(STORAGE_TICKET_PRODUCTS, JSON.stringify([
    mk({ product_code: "PR-T0001", name_en: "Ski Lift Pass (Peak Season)", name_zh: "滑雪缆车票（旺季）", category_1: "스키", category_2: "리프트권", spec_coupon_id: "DET", spec_levels: [1, 2, 3], sale_start_date: "2026-09-01", sale_end_date: "2027-01-31", ...pimg("Peak Season Lift", "#6366f1") }),
    mk({ product_code: "PR-T0002", name_en: "Ski Lift Pass (Off Season · Early)", name_zh: "滑雪缆车票（平季·前段）", category_1: "스키", category_2: "리프트권", spec_coupon_id: "DET", spec_levels: [4, 5, 6], sale_start_date: "2026-09-01", sale_end_date: "2026-12-17", ...pimg("Off Season Lift (Early)", "#818cf8") }),
    mk({ product_code: "PR-T0003", name_en: "Ski Lift Pass (Off Season · Late)", name_zh: "滑雪缆车票（平季·后段）", category_1: "스키", category_2: "리프트권", spec_coupon_id: "DET", spec_levels: [7, 8, 9], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("Off Season Lift (Late)", "#a5b4fc") }),
    mk({ product_code: "PR-T0004", name_en: "Ski Equipment Rental (4-Hour)", name_zh: "滑雪装备租赁（4小时）", category_1: "스키", category_2: "렌탈", spec_coupon_id: "DEU", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("4-Hour Rental", "#8b5cf6") }),
    mk({ product_code: "PR-T0005", name_en: "Ski Equipment Rental (7-Hour)", name_zh: "滑雪装备租赁（7小时）", category_1: "스키", category_2: "렌탈", spec_coupon_id: "DEU", spec_levels: [3, 4], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("7-Hour Rental", "#a78bfa") }),
    mk({ product_code: "PR-T0006", name_en: "Ski Equipment Rental (All-Day)", name_zh: "滑雪装备租赁（全日）", category_1: "스키", category_2: "렌탈", spec_coupon_id: "DEU", spec_levels: [5, 6], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("All-Day Rental", "#743ba3") }),
    mk({ product_code: "PR-T0007", name_en: "Waterworld (Winter Peak)", name_zh: "水世界（冬季旺季）", category_1: "워터파크", category_2: "", spec_coupon_id: "DF4", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-01", ...pimg("Waterworld Peak", "#38bdf8") }),
    mk({ product_code: "PR-T0008", name_en: "Waterworld (Off Season)", name_zh: "水世界（平季）", category_1: "워터파크", category_2: "", spec_coupon_id: "DF4", spec_levels: [3, 4], sale_start_date: "2026-09-01", sale_end_date: "2026-12-17", ...pimg("Waterworld Off", "#0ea5e9") }),
    mk({ product_code: "PR-T0009", name_en: "Waterworld (Middle Season)", name_zh: "水世界（中间季）", category_1: "워터파크", category_2: "", spec_coupon_id: "DF4", spec_levels: [5, 6], sale_start_date: "2026-09-01", sale_end_date: "2026-10-18", ...pimg("Waterworld Middle", "#0284c7") }),
    mk({ product_code: "PR-T0010", name_en: "Valley Condo Korean Sauna", name_zh: "溪谷公寓韩式桑拿", category_1: "부대시설", category_2: "", spec_coupon_id: "DF6", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("Korean Sauna", "#f59e0b") }),
    mk({ product_code: "PR-T0011", name_en: "High1 Cable Car", name_zh: "High1 缆车", category_1: "운탄고도", category_2: "", spec_coupon_id: "DER", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("High1 Cable Car", "#10b981") }),
  ]));
  // 데모 티켓 추천 섹션(메인) — 티켓 섹션이 없을 때만
  try {
    const secs = JSON.parse(localStorage.getItem(STORAGE_MAIN_SECTION) || "[]");
    if (!secs.some((s) => s.type === "ticket")) {
      secs.push({ id: "sec_ticket_demo", type: "ticket", title_ko: "인기 티켓", title_en: "Popular Tickets", subtitle_ko: "워터파크·스키 추천 상품", subtitle_en: "Water Park & Ski picks", visible: true, viewall_use: true, ticket_mode: "auto", ticket_sort: "price", ticket_cats: [], ticket_product_ids: [], order: 90 });
      localStorage.setItem(STORAGE_MAIN_SECTION, JSON.stringify(secs));
    }
  } catch (e) {}
}

/* 데모 티켓 주문 1건 — 티켓 주문이 없을 때만 생성(숙소 데모 예약과 형평). PC·모바일 동일 데이터·공유 localStorage. */
function ensureDemoTicketOrder() {
  try {
    if (loadTicketCoupons().length) return; // 발급쿠폰이 하나라도 있으면 스킵(멱등). 주문만 있고 쿠폰 없는 stale 상태는 자가복구(데모 발급)
    const prods = loadTicketProducts(); if (!prods.length) return;
    const gmap = specGroupsMap();
    const pick = (code) => prods.find((p) => p.product_code === code);
    const cart = [];
    const p1 = pick("PR-T0001"); if (p1) { const r = productRows(p1, gmap); if (r.length) cart.push({ product_id: p1.id, level: r[0].level, qty: 2 }); }
    const p2 = pick("PR-T0007"); if (p2) { const r = productRows(p2, gmap); if (r.length) cart.push({ product_id: p2.id, level: r[0].level, qty: 1 }); }
    if (!cart.length) return;
    const res = createTicketOrder(cart, { first: "Sophie", last: "Martin", email: "demo@high1.com", phone: "010-1234-5678", nationality: "KR" });
    const orders = loadTicketOrders(); const o = orders.find((x) => x.order_no === res.order.order_no); if (o) { o.demo = true; saveTicketOrders(orders); } // 로그인 이메일 무관 노출(마이페이지 필터 o.demo)
  } catch (e) {}
}

/** coupon_id별 스펙 묶음 */
function specGroupsMap() {
  const map = new Map();
  loadCouponSpecs().forEach((s) => {
    if (!map.has(s.coupon_id)) map.set(s.coupon_id, { coupon_id: s.coupon_id, pass_name: s.pass_name, category: s.category, product_type: s.product_type, active: s.active !== false, rows: [] });
    const g = map.get(s.coupon_id); g.rows.push(s); if (s.active === false) g.active = false;
  });
  map.forEach((g) => g.rows.sort((a, b) => (a.level || 0) - (b.level || 0)));
  return map;
}
/** 티켓 사용기간 표기 — 사이트 날짜 규칙(2026.12.01 – 2027.03.31 · PO 12-03) */
function tkValidF(r) { const d = (x) => (x ? String(x).replace(/-/g, ".") : "-"); return `${d(r && r.use_start_date)} – ${d(r && r.use_end_date)}`; }
function ticketTopCats() { return loadTicketCategories().filter((c) => !c.parent_id).sort((a, b) => (a.order || 0) - (b.order || 0)); }
function ticketCatByKo(ko) { return loadTicketCategories().find((c) => c.name_ko === ko && !c.parent_id); }
/** 카테고리 체인 노출 여부 — 1뎁스 미노출 시 하위 2뎁스·상품 강제 미노출(Cascade) */
function ticketCatChainVisible(p) {
  const cats = loadTicketCategories();
  const c1 = cats.find((c) => !c.parent_id && c.name_ko === p.category_1);
  if (c1 && c1.visibility === "N") return false;
  if (p.category_2) { const c2 = cats.find((c) => c.parent_id === (c1 && c1.id) && c.name_ko === p.category_2); if (c2 && c2.visibility === "N") return false; }
  return true;
}
/** 판매기간·노출·스펙·카테고리 Cascade 기준 노출 여부 (오늘 기준) */
function ticketVisibleNow(p, gmap) {
  const g = gmap.get(p.spec_coupon_id); if (!g || !g.active) return false;
  if (p.visibility === "N") return false;
  if (!ticketCatChainVisible(p)) return false;
  const today = todayKstYmd();
  if (p.sale_start_date && today < p.sale_start_date) return false;
  if (p.sale_end_date && today > p.sale_end_date) return false;
  return true;
}
/** 상품에 선택된 레벨(spec_levels) 행만 반환. 레거시(미지정)면 코드 전체 레벨. 이 행들이 프런트 옵션이 된다. */
function productRows(p, gmap) {
  const g = (gmap || specGroupsMap()).get(p.spec_coupon_id);
  if (!g || !g.rows.length) return [];
  if (Array.isArray(p.spec_levels) && p.spec_levels.length) return g.rows.filter((r) => p.spec_levels.includes(r.level));
  return g.rows;
}
/** 선택 사용일이 상품 사용기간에 포함되는지 (사용일 미선택이면 통과) — 선택 레벨 중 하나라도 포함 가능하면 통과 */
function ticketUsableOn(p, gmap, date) {
  if (!date) return true;
  const rows = productRows(p, gmap); if (!rows.length) return false;
  return rows.some((r) => (!r.use_start_date || date >= r.use_start_date) && (!r.use_end_date || date <= r.use_end_date));
}
/** 레벨별 판매가 = 입금가 + 쿠폰ID 마진 */
function ticketLevelSell(spec, margin) { return computeSellPriceFront(spec.price, margin.type, margin.value); }
function ticketMinPrice(p, gmap) {
  const rows = productRows(p, gmap); if (!rows.length) return 0;
  const margin = getTicketMarginFront(p.spec_coupon_id);
  return Math.min(...rows.map((r) => ticketLevelSell(r, margin)));
}
function ticketImg(p) { const pk = (a) => (a && a[0] && a[0].data_url) || ""; return pk(p.thumb_meta) || pk(p.hero_meta) || pk(p.hero_image_meta) || pk(p.image_meta) || ""; }

/* ═══ 패키지 (룸온리 + 티켓 결합) — 2026-11-25 · 패키지-정책서 v0.1 + PO 11-25 결정 ═══
 * 숙소 = 룸온리와 같은 재고·요금·취소 규정 / 티켓 = 어드민 상품.pkg_tickets (원래 티켓 상품 상태를 따름)
 * 티켓 마진: 상품 개별 > 패키지 마스터(2뎁스 > 1뎁스) > [가정] 티켓 마진 */
const STORAGE_PKG_MARGIN_F = "high1_pkg_margin_master_v1";
function isPkgProduct(p) { return !!p && p.product_type === "PACKAGE"; }
/** 티켓 마진 — 상품 개별 > 패키지 쿠폰ID > 패키지 2뎁스 > 1뎁스 > 일반 티켓 마진 (어드민 getPkgTicketMargin과 동일 · 11-25 구조) */
function pkgTicketMarginF(it) {
  if (it.margin_source === "manual" && (it.margin_type === "amount" || it.margin_type === "rate")) return { type: it.margin_type, value: String(it.margin_value ?? "") };
  const raw = (ldJson(STORAGE_PKG_MARGIN_F, {}) || {}).tickets || {};
  const t = raw.categories || raw.overrides ? { categories: raw.categories || {}, overrides: raw.overrides || {} } : { categories: raw, overrides: {} };
  if (isMarginEntryF(t.overrides[it.coupon_id])) return { type: t.overrides[it.coupon_id].type, value: String(t.overrides[it.coupon_id].value ?? "") };
  const k2 = it.cat1 && it.cat2 ? `${it.cat1}>${it.cat2}` : "";
  if (k2 && isMarginEntryF(t.categories[k2])) return { type: t.categories[k2].type, value: String(t.categories[k2].value ?? "") };
  if (it.cat1 && isMarginEntryF(t.categories[it.cat1])) return { type: t.categories[it.cat1].type, value: String(t.categories[it.cat1].value ?? "") };
  return getTicketMarginFront(it.coupon_id);
}
/** 패키지에서 고를 수 있는 티켓 — 티켓 상품이 노출·판매 중이고 한도 0이 아닌 것. fits = 숙박 기간과 사용기간이 겹치는지(안 겹치면 경고만) */
function pkgOptionsF(product, ci, co) {
  if (!isPkgProduct(product)) return [];
  const gmap = specGroupsMap();
  const tps = loadTicketProducts();
  return (product.pkg_tickets || []).map((it, idx) => {
    const tp = tps.find((x) => x.id === it.ticket_product_id);
    if (!tp || !ticketVisibleNow(tp, gmap)) return null;
    if (String(it.limit) === "0") return null;
    const g = gmap.get(it.coupon_id);
    const spec = g && g.rows.find((r) => r.level === it.level);
    if (!spec) return null;
    const m = pkgTicketMarginF(it);
    const lim = String(it.limit ?? "") === "" ? null : parseInt(it.limit, 10);
    const fits = !ci || !co || ((!spec.use_end_date || spec.use_end_date >= ci) && (!spec.use_start_date || spec.use_start_date <= co));
    return { idx, it, tp, spec, sell: computeSellPriceFront(spec.price, m.type, m.value), deposit: Number(spec.price) || 0, limit: lim, fits };
  }).filter(Boolean);
}
/** 패키지 티켓 표시 이름 — 쿠폰명(예: High1 Cable car (Adult)) 우선, 없으면 상품명 · 레벨 */
function pkgOptNameF(o, L) { return (o.spec && o.spec.coupon_name) || pkgOptLabelF(o, L); }
function pkgMinTicketF(opts) { return opts.length ? Math.min(...opts.map((o) => o.sell)) : 0; }
function pkgOptLabelF(o, L) { const lv = ticketLevelLabel(o.it.level, o.spec.level_name, L); return `${(uiState.lang === "zh" && o.tp.name_zh) || o.tp.name_en || ""}${lv ? " · " + lv : ""}`; }
/** 패키지 예약의 쿠폰 (order_no = 숙소 예약번호) */
function pkgCouponsF(code) { return loadTicketCoupons().filter((c) => c.pkg_resv_code === code); }
/** 티켓 사용 상태 — 미사용 / 일부사용 / 사용완료 (취소 쿠폰 제외) */
function pkgUseStateF(code, L) {
  const act = pkgCouponsF(code).filter((c) => c.status !== "CANCELLED");
  if (!act.length) return { key: "cx", label: L("티켓 취소", "Tickets cancelled") };
  const used = act.filter((c) => c.status === "USED").length;
  if (!used) return { key: "none", label: L("티켓 미사용", "Tickets unused") };
  if (used === act.length) return { key: "all", label: L("티켓 사용완료", "Tickets all used") };
  return { key: "part", label: L("티켓 일부사용", "Tickets partly used") };
}
/** 예약 가능 인원 라벨 — 선택 레벨의 구분(level_name 성인/아동)으로 판단. 성인 전용 티켓도 있음. */
function ticketPaxLabel(rows, L) {
  const set = new Set((rows || []).map((r) => r.level_name));
  const parts = [];
  if (set.has("성인") || set.has("대인")) parts.push(L("성인", "Adult"));
  if (set.has("아동") || set.has("소인")) parts.push(L("아동", "Child"));
  return parts.length ? `${parts.join("·")} ${L("예약가능", "available")}` : L("예약가능", "Available");
}
function ticketGallery(p) { const a = []; (p.hero_meta || []).forEach((m) => m.data_url && a.push(m.data_url)); (p.thumb_meta || []).forEach((m) => m.data_url && a.push(m.data_url)); (p.image_meta || []).forEach((m) => m.data_url && a.push(m.data_url)); return a.length ? a : ((p.hero_image_meta || []).map((m) => m.data_url).filter(Boolean)); }
function ticketCatImgFront(c) { return (c && c.hero_image_meta && c.hero_image_meta[0] && c.hero_image_meta[0].data_url) || ""; }
/** 뎁스 콘텐츠 localized (EN 우선, ko는 en fallback) */
function catField(c, base) { if (!c) return ""; return (uiState.lang === "en" ? c[base + "_en"] : (c[base + "_en"] || c[base + "_zh"])) || c[base + "_en"] || c[base + "_zh"] || ""; }
/** 카드 카테고리 뱃지 라벨 — 숙소 카드와 동일하게 항상 영어(name_en) 표기 (외국인 전용) */
function ticketCatEnLabel(p) {
  const cats = loadTicketCategories();
  const c1 = cats.find((c) => !c.parent_id && c.name_ko === p.category_1);
  const cat1en = (c1 && c1.name_en) || p.category_1 || "";
  if (!p.category_2) return cat1en;
  const c2 = cats.find((c) => c.parent_id === (c1 && c1.id) && c.name_ko === p.category_2);
  return cat1en + " › " + ((c2 && c2.name_en) || p.category_2);
}
/** 상품 상세 소개(리치 HTML) — 상세보기 모달용. 상품 소유(S14 탭4) */
function ticketProductDetail(p) { if (!p) return ""; return (uiState.lang === "en" ? p.detail_html_en : (p.detail_html_en || p.detail_html_zh)) || p.detail_html_en || p.detail_html_zh || ""; }

/** 가로형 canonical 티켓 카드 (숙소 검색결과·브릿지 카드와 유사) */
function ticketCardHtml(p, gmap, L) {
  const g = gmap.get(p.spec_coupon_id);
  const cat = (ticketCatByKo(p.category_1) || {});
  const catLabel = cat.name_en || p.category_1;
  const img = ticketImg(p);
  const min = ticketMinPrice(p, gmap);
  const rows = productRows(p, gmap);
  const useP = rows.length ? `${tkValidF(rows[0])}` : "";
  const lvls = rows.map((r) => escapeHtml(r.coupon_name)).join(" · ");
  return `<article class="tkf-hcard" data-tid="${escapeHtml(p.id)}">
    <div class="tkf-hcard-img">${img ? `<img src="${escapeHtml(img)}" alt="">` : `<div class="tkf-noimg">No Image</div>`}</div>
    <div class="tkf-hcard-body">
      <div class="tkf-card-cat">${escapeHtml(catLabel)}${p.category_2 ? " › " + escapeHtml(p.category_2) : ""}</div>
      <div class="tkf-hcard-title">${escapeHtml(p.name_en)}</div>
${/* ZH(name_zh) 미노출 — 개발단계 KO-EN. 추후 EN-ZH 전환 시 name_zh 노출로 복원 */ ""}
      ${useP ? `<div class="tkf-card-use">🗓 ${L("사용기간", "Valid")} ${escapeHtml(useP)}</div>` : ""}
      ${lvls ? `<div class="tkf-card-use">🎫 ${lvls}</div>` : ""}
    </div>
    <div class="tkf-hcard-price">
      <button type="button" class="tkf-hcard-detail">${L("상세보기", "Detail")} →</button>
      <div><span class="tkf-hcard-from">${L("최저", "from")}</span> <strong class="tkf-hcard-amt">${formatWon(min)}</strong></div>
    </div>
  </article>`;
}

/* ═══ GNB (디자인 D안 · PO 11-27) — 아이콘 원본 = 디자인 HTML의 선 아이콘 · 1뎁스 클릭으로 열기 · 열린 메뉴 아래 보라 2px ═══ */
const GNB_IC = {
  cal: [20, ["M6.667 2.5v2.5", "M13.333 2.5v2.5", "M3.333 6.667h13.334", "M4.167 4.167h11.666c.46 0 .834.373.834.833v10.833c0 .46-.373.834-.834.834H4.167a.833.833 0 0 1-.834-.834V5c0-.46.373-.833.834-.833z"]],
  "chevron-right": [20, ["M7.9165 5L12.9165 10L7.9165 15"]],
  bed: [20, ["M2.5 15.4167V11.6667M2.5 11.6667V5M2.5 11.6667H9.16667M9.16667 11.6667H17.5M9.16667 11.6667V7.08333H15C15.663 7.08333 16.2989 7.34673 16.7678 7.81557C17.2366 8.28441 17.5 8.92029 17.5 9.58333V11.6667M17.5 11.6667V15.4167", "M7.33334 9.16602C7.33334 9.99444 6.66177 10.666 5.83334 10.666C5.00492 10.666 4.33334 9.99444 4.33334 9.16602C4.33334 8.33759 5.00492 7.66602 5.83334 7.66602C6.66177 7.66602 7.33334 8.33759 7.33334 9.16602Z"]],
  ticket: [20, ["M2.91669 7.08268V5.41602C2.91669 5.0845 3.04838 4.76655 3.2828 4.53213C3.51722 4.29771 3.83517 4.16602 4.16669 4.16602H15.8334C16.1649 4.16602 16.4828 4.29771 16.7172 4.53213C16.9517 4.76655 17.0834 5.0845 17.0834 5.41602V7.08268C16.3098 7.08268 15.5679 7.38997 15.021 7.93695C14.474 8.48394 14.1667 9.2258 14.1667 9.99935C14.1667 10.7729 14.474 11.5148 15.021 12.0617C15.5679 12.6087 16.3098 12.916 17.0834 12.916V14.5827C17.0834 14.9142 16.9517 15.2321 16.7172 15.4666C16.4828 15.701 16.1649 15.8327 15.8334 15.8327H4.16669C3.83517 15.8327 3.51722 15.701 3.2828 15.4666C3.04838 15.2321 2.91669 14.9142 2.91669 14.5827V12.916C3.69024 12.916 4.4321 12.6087 4.97908 12.0617C5.52606 11.5148 5.83335 10.7729 5.83335 9.99935C5.83335 9.2258 5.52606 8.48394 4.97908 7.93695C4.4321 7.38997 3.69024 7.08268 2.91669 7.08268Z", "M11.6667 4.16602V6.24935M11.6667 8.74935V11.2493M11.6667 13.7493V15.8327"]],
  bus: [20, ["M6.25 2.91602H13.75C15.1307 2.91602 16.25 4.0353 16.25 5.41602V12.0827C16.25 13.4634 15.1307 14.5827 13.75 14.5827H6.25C4.86929 14.5827 3.75 13.4634 3.75 12.0827V5.41602C3.75 4.0353 4.86929 2.91602 6.25 2.91602Z", "M3.75 9.16602H16.25M6.66667 14.5827V16.666M13.3333 14.5827V16.666"]],
  hotel: [20, ["M3.75 17.084V4.58398C3.75 4.25246 3.8817 3.93452 4.11612 3.7001C4.35054 3.46568 4.66848 3.33398 5 3.33398H11.6667C11.9982 3.33398 12.3161 3.46568 12.5506 3.7001C12.785 3.93452 12.9167 4.25246 12.9167 4.58398V17.084M12.9167 8.33398H15.4167C15.7482 8.33398 16.0661 8.46568 16.3005 8.7001C16.535 8.93452 16.6667 9.25246 16.6667 9.58398V17.084M2.5 17.084H17.5", "M6.6665 6.66797H7.49984M9.1665 6.66797H9.99984M6.6665 9.58464H7.49984M9.1665 9.58464H9.99984M6.6665 12.5013H7.49984M9.1665 12.5013H9.99984"]],
  ski: [20, ["M14.4167 3.75C14.4167 4.57843 13.7452 5.25 12.9167 5.25C12.0883 5.25 11.4167 4.57843 11.4167 3.75C11.4167 2.92157 12.0883 2.25 12.9167 2.25C13.7452 2.25 14.4167 2.92157 14.4167 3.75Z", "M5.83341 7.49935L9.58342 8.74935M9.58342 8.74935L11.2501 6.66602L13.3334 9.58268H15.8334M9.58342 8.74935L8.33342 12.4993L11.6667 14.5827M2.91675 12.916L15.8334 17.4993C16.1535 17.6127 16.5007 17.6256 16.8283 17.5362C17.156 17.4469 17.4485 17.2596 17.6667 16.9993"]],
  wave: [20, ["M2.5 12.5C3.75 12.5 3.75 11.25 5 11.25C6.25 11.25 6.25 12.5 7.5 12.5C8.75 12.5 8.75 11.25 10 11.25C11.25 11.25 11.25 12.5 12.5 12.5C13.75 12.5 13.75 11.25 15 11.25C16.25 11.25 16.25 12.5 17.5 12.5M2.5 15.8333C3.75 15.8333 3.75 14.5833 5 14.5833C6.25 14.5833 6.25 15.8333 7.5 15.8333C8.75 15.8333 8.75 14.5833 10 14.5833C11.25 14.5833 11.25 15.8333 12.5 15.8333C13.75 15.8333 13.75 14.5833 15 14.5833C16.25 14.5833 16.25 15.8333 17.5 15.8333", "M6.66675 11.25V4.16667C6.66675 3.72464 6.84234 3.30072 7.1549 2.98816C7.46746 2.67559 7.89139 2.5 8.33341 2.5C8.77544 2.5 9.19937 2.67559 9.51193 2.98816C9.82449 3.30072 10.0001 3.72464 10.0001 4.16667M6.66675 7.5H12.0834M12.0834 11.25V4.16667"]],
  "cable-car": [20, ["M2.08325 3.75L17.9166 6.66667M9.99992 5.25V7.5", "M7.49984 7.5H12.4998C13.6504 7.5 14.5832 8.43274 14.5832 9.58333V13.75C14.5832 14.9006 13.6504 15.8333 12.4998 15.8333H7.49984C6.34924 15.8333 5.4165 14.9006 5.4165 13.75V9.58333C5.4165 8.43274 6.34924 7.5 7.49984 7.5Z", "M5.4165 11.25H14.5832M8.33317 7.5V11.25M11.6665 7.5V11.25"]],
  car: [20, ["M2.91675 13.7495V10.4162L4.58341 6.24949C4.70357 5.9278 4.92017 5.65108 5.20358 5.45717C5.48699 5.26326 5.82338 5.16162 6.16675 5.16616H13.8334C14.1768 5.16162 14.5132 5.26326 14.7966 5.45717C15.08 5.65108 15.2966 5.9278 15.4167 6.24949L17.0834 10.4162V13.7495", "M4.16675 10.416H15.8334C16.5238 10.416 17.0834 10.9757 17.0834 11.666V13.3327C17.0834 14.023 16.5238 14.5827 15.8334 14.5827H4.16675C3.47639 14.5827 2.91675 14.023 2.91675 13.3327V11.666C2.91675 10.9757 3.47639 10.416 4.16675 10.416Z", "M5 14.582V16.2487M15 14.582V16.2487"]],
  chat: [20, ["M3.3335 15.4161L4.3335 12.4995C3.57644 11.2106 3.30637 9.69314 3.57225 8.22224C3.83813 6.75133 4.62237 5.42443 5.78272 4.48218C6.94307 3.53993 8.4027 3.04474 9.89686 3.08642C11.391 3.1281 12.8208 3.70389 13.9268 4.70936C15.0328 5.71483 15.7418 7.0834 15.9253 8.56683C16.1088 10.0503 15.7545 11.5503 14.9268 12.795C14.0991 14.0396 12.8527 14.9464 11.4137 15.3508C9.97473 15.7553 8.43845 15.6306 7.0835 14.9995L3.3335 15.4161Z", "M7.5 9.58203H7.50833M10 9.58203H10.0083M12.5 9.58203H12.5083"]],
  map: [20, ["M7.49984 3.75L2.9165 5.41667V16.25L7.49984 14.5833L12.4998 16.25L17.0832 14.5833V3.75L12.4998 5.41667L7.49984 3.75Z", "M7.5 3.75V14.5833M12.5 5.41667V16.25"]],
  help: [20, ["M17.0832 9.99935C17.0832 13.9114 13.9119 17.0827 9.99984 17.0827C6.08782 17.0827 2.9165 13.9114 2.9165 9.99935C2.9165 6.08733 6.08782 2.91602 9.99984 2.91602C13.9119 2.91602 17.0832 6.08733 17.0832 9.99935Z", "M8 7.91565C8.1856 7.47851 8.51497 7.1179 8.93356 6.89357C9.35215 6.66923 9.83481 6.59465 10.3016 6.68217C10.7684 6.76969 11.1912 7.01406 11.5001 7.37479C11.809 7.73553 11.9854 8.19096 12 8.66565C12 10.0823 10 10.4156 10 11.6656M10 14.1656V14.174"]],
  info: [20, ["M17.0832 9.99935C17.0832 13.9114 13.9119 17.0827 9.99984 17.0827C6.08782 17.0827 2.9165 13.9114 2.9165 9.99935C2.9165 6.08733 6.08782 2.91602 9.99984 2.91602C13.9119 2.91602 17.0832 6.08733 17.0832 9.99935Z", "M10 9.16602V13.3327M10 6.66602V6.67435"]],
  user: [20, ["M13.3337 6.66732C13.3337 8.50827 11.8413 10.0007 10.0003 10.0007C8.15938 10.0007 6.66699 8.50827 6.66699 6.66732C6.66699 4.82637 8.15938 3.33398 10.0003 3.33398C11.8413 3.33398 13.3337 4.82637 13.3337 6.66732Z", "M3.75 17.0846C4.41667 13.918 6.91667 11.668 10 11.668C13.0833 11.668 15.5833 13.918 16.25 17.0846"]],
  logout: [20, ["M8.33333 17.0833H5C4.33696 17.0833 3.70107 16.8199 3.23223 16.3511C2.76339 15.8822 2.5 15.2464 2.5 14.5833V5.41667C2.5 4.75363 2.76339 4.11774 3.23223 3.64889C3.70107 3.18005 4.33696 2.91667 5 2.91667H8.33333", "M13.3333 14.1667L17.5 10L13.3333 5.83333M17.5 10H7.5"]], // 디자인에 없음 — 같은 선 굵기로 추가
};
function gnbIco(n, s, cls) { const d = GNB_IC[n] || GNB_IC.ticket; return `<svg class="si ${cls || ""}" width="${s}" height="${s}" viewBox="0 0 ${d[0]} ${d[0]}" aria-hidden="true">${d[1].map((p) => `<path d="${p}"/>`).join("")}</svg>`; }
/** 하위 메뉴 줄 = 아이콘 + 이름 + › (디자인 dd-item) */
function gnbDecorate(root) {
  (root || document).querySelectorAll(".gnb-acc-menu a[data-ic]:not([data-deco])").forEach((a) => {
    a.setAttribute("data-deco", "1");
    a.innerHTML = `${gnbIco(a.getAttribute("data-ic"), 20)}<span>${a.innerHTML}</span>${gnbIco("chevron-right", 16, "go")}`;
  });
}
/** 티켓 1뎁스 아이콘 — 이름으로 짝짓고, 없으면 티켓 아이콘 (PO 11-27) */
function gnbTicketIcon(c) {
  const t = `${c.name_ko || ""} ${c.name_en || ""}`;
  if (/스키|ski/i.test(t)) return "ski";
  if (/워터|water|wave|수영/i.test(t)) return "wave";
  if (/케이블|cable|곤돌라|gondola|운탄/i.test(t)) return "cable-car";
  return "ticket";
}
/** 1뎁스 클릭 = 하위 메뉴 열기/닫기 · 다른 곳 클릭·Esc = 닫기 · 열린 메뉴 아래 보라 2px (디자인 gm-bar) */
function wireGnbD() {
  if (window.__gnbDWired) return; window.__gnbDWired = true;
  const bar = document.querySelector(".gm-bar");
  const closeAll = () => {
    document.querySelectorAll(".topbar .gnb-acc.open").forEach((x) => { x.classList.remove("open"); x.querySelector(".gnb-acc-btn")?.setAttribute("aria-expanded", "false"); });
    bar?.classList.remove("on");
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".topbar .gnb-acc-btn");
    if (btn) {
      e.preventDefault();
      const acc = btn.closest(".gnb-acc"), wasOpen = acc.classList.contains("open"), prevOpen = !!document.querySelector(".topbar .gnb-acc.open");
      closeAll();
      if (!wasOpen) {
        acc.classList.add("open"); btn.setAttribute("aria-expanded", "true");
        if (bar && window.matchMedia("(min-width: 768px)").matches) {
          const ib = document.querySelector(".topbar-inner").getBoundingClientRect(), r = btn.getBoundingClientRect();
          bar.classList.toggle("slide", prevOpen);
          bar.style.left = (r.left - ib.left + 14) + "px"; bar.style.width = Math.max(0, r.width - 28) + "px"; bar.classList.add("on");
        }
      }
      return;
    }
    if (e.target.closest(".gnb-acc-menu a")) { closeAll(); return; }
    if (!e.target.closest(".topbar .gnb-acc-menu")) closeAll();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
  window.addEventListener("hashchange", closeAll);
  gnbDecorate(document);
}

/* 언어 선택 (디자인 ldd · sh-lang) — 고르면 숨은 #langSelect를 바꿔 기존 동작 그대로 */
const D_LANGS = [["en", "English", "EN"], ["zh", "简体中文", "ZH"], ["zht", "繁體中文", "繁"], ["ko", "한국어", "KO"]];
function renderLangUi() {
  const cur = document.getElementById("langSelect")?.value || "en";
  const c = D_LANGS.find((x) => x[0] === cur) || D_LANGS[0];
  const nm = document.querySelector("#langBtn .lang-name"); if (nm) nm.textContent = c[1];
  const cd = document.querySelector("#langBtnM .lang-code"); if (cd) cd.textContent = c[2];
  const rows = D_LANGS.map(([v, n, k]) => `<button type="button" class="lrow" role="option" data-lang="${v}" aria-selected="${v === cur}"><span>${n}</span><span class="code">${k}</span></button>`).join("");
  const dd = document.getElementById("langDd"); if (dd) dd.innerHTML = `<div class="ldd-h">Language</div>${rows}`;
  const sb = document.getElementById("langSheetBody"); if (sb) sb.innerHTML = rows;
}
function wireLangUi() {
  if (window.__langWired) return; window.__langWired = true;
  const wrap = document.querySelector(".lang-wrap"), btn = document.getElementById("langBtn");
  const sheet = document.getElementById("langSheet"), dim = document.getElementById("langDim");
  const openSheet = (on) => { if (sheet) sheet.hidden = !on; if (dim) dim.hidden = !on; document.documentElement.style.overflow = on ? "hidden" : ""; };
  const closeDd = () => { wrap?.classList.remove("open"); btn?.setAttribute("aria-expanded", "false"); };
  btn?.addEventListener("click", (e) => { e.stopPropagation(); const on = !wrap.classList.contains("open"); document.querySelectorAll(".topbar .gnb-acc.open").forEach((x) => x.classList.remove("open")); document.querySelector(".gm-bar")?.classList.remove("on"); wrap.classList.toggle("open", on); btn.setAttribute("aria-expanded", String(on)); });
  document.getElementById("langBtnM")?.addEventListener("click", () => openSheet(true));
  document.getElementById("langSheetClose")?.addEventListener("click", () => openSheet(false));
  dim?.addEventListener("click", () => openSheet(false));
  document.addEventListener("click", (e) => {
    const row = e.target.closest(".lrow");
    if (row) {
      const sel = document.getElementById("langSelect");
      if (sel && sel.value !== row.dataset.lang) { sel.value = row.dataset.lang; sel.dispatchEvent(new Event("change")); }
      closeDd(); setTimeout(() => openSheet(false), 140); renderLangUi(); return;
    }
    if (!e.target.closest(".lang-wrap")) closeDd();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDd(); openSheet(false); } });
}

/** GNB Ticket 드롭다운 — 1뎁스 카테고리 목록 */
function renderTicketGnb() {
  const menu = document.getElementById("ticketNavMenu"); if (!menu) return;
  const cats = ticketTopCats().filter((c) => c.visibility !== "N"); // 미노출 1뎁스 제외
  menu.innerHTML = cats.map((c) => `<a href="#/ticket/bridge/${encodeURIComponent(c.name_ko)}" data-ic="${gnbTicketIcon(c)}">${escapeHtml(c.name_en || c.name_ko)}</a>`).join("");
  gnbDecorate(menu); // 1뎁스 「Tickets」는 누르면 하위 메뉴가 열린다 (PO 11-27 · 라이브 동일)
}

/** 티켓·투어 검색결과 서치바 — 숙소로 바꾸면 숙소 일정·인원을 쓰고 [검색] 시 숙소 검색결과(#/search)로 이동 */
function crossBarCtx(L) {
  const today = todayKstYmd();
  if (!uiState.searchDraft) uiState.searchDraft = { ci: addCalendarDaysYmd(today, 7) || today, co: "" };
  const pax = normalizePax();
  return {
    pax, draft: uiState.searchDraft, minYmd: today, L, rerender: () => render(),
    onSearch: () => {
      commitSearch(pax, uiState.searchDraft); uiState.calOpen = false; uiState.paxOpen = false;
      showLoadingOverlay(L("검색 중…", "Searching…"));
      setTimeout(() => { hideLoadingOverlay(); location.hash = "#/search"; }, 2000);
    },
  };
}
function ticketSearchBarTop(L, note) {
  uiState.searchDomain = "ticket";
  const minYmd = todayKstYmd();
  const bar = renderSearchBar(defaultPax(), { ci: "", co: "" }, minYmd, L, "24px auto 8px");
  return `<div style="background:#0f1220;padding:26px 16px 18px">${bar}${note ? `<div style="max-width:1100px;margin:6px auto 0;color:rgba(255,255,255,.6);font-size:12px;text-align:center">${note}</div>` : ""}</div>`;
}
function wireTicketSearchBar(app) {
  wireSearchBar(app, crossBarCtx((ko, en) => (uiState.lang === "en" ? en : ko)));
}

/* ─── 티켓 검색결과 (#/ticket/search) — 숙소 검색결과와 100% 동일 UI (좌 필터 + canonical 카드) ─── */
/** 티켓 canonical 카드 — 숙소 productCardHtml과 동일한 .product-card 구조 */
function ticketProductCardHtml(p, gmap, L) {
  const lang = uiState.lang;
  const g = gmap.get(p.spec_coupon_id);
  const rows = productRows(p, gmap);
  const margin = getTicketMarginFront(p.spec_coupon_id);
  const cat = ticketCatByKo(p.category_1) || {};
  const catLabel = ticketCatEnLabel(p);
  const useP = rows.length ? `${tkValidF(rows[0])}` : "-";
  // 썸네일 (이미지 여러 장이면 이전/다음)
  const imgs = ticketGallery(p);
  let idx = uiState.cardImgIdx[p.id] || 0; if (idx >= imgs.length) idx = 0; uiState.cardImgIdx[p.id] = idx;
  const thumbHtml = imgs.length === 0
    ? `<div class="pc-thumb pc-no-image">No Image</div>`
    : `<div class="pc-thumb"><img src="${escapeHtml(imgs[idx])}" alt="" />${imgs.length > 1 ? `<div class="pc-thumb-nav"><button type="button" data-tpc-prev="${escapeHtml(p.id)}">&#8249;</button><button type="button" data-tpc-next="${escapeHtml(p.id)}">&#8250;</button></div>` : ""}</div>`;
  const optLines = rows.map((r) => `<div class="pc-info-line">🎫 ${escapeHtml(r.coupon_name)} ${formatWon(ticketLevelSell(r, margin))}</div>`).join("");
  const contentHtml = `<div class="pc-content">
    <div class="pc-place-badge">${escapeHtml(catLabel)}</div>
    <div class="pc-room-name">${escapeHtml(p.name_en)}</div>
    <div class="pc-product-name">${/* ZH(name_zh) 미노출 — 개발단계 KO-EN. 추후 EN-ZH 시 복원 */ ""}</div>
    <div class="pc-data">
      <div class="pc-info-line">🗓 ${L("사용기간", "Valid")} ${escapeHtml(useP)}</div>
      <div class="pc-info-line">👥 ${ticketPaxLabel(rows, L)}</div>
      ${optLines}
    </div>
    <div class="pc-chips"><span class="pc-chip">${L("오픈형 · 사용기간 내 자유이용", "Open ticket")}</span></div>
  </div>`;
  const min = ticketMinPrice(p, gmap);
  const pricePanelHtml = `<div class="pc-price-panel">
    <button type="button" class="btn-room-detail js-tk-detail" data-pid="${escapeHtml(p.id)}">${L("상세보기", "Detail")} →</button>
    <div class="pc-cancel pc-cancel-free">${L("사용종료일 이전 무료취소", "Free cancel before end date")}</div>
    <div class="pc-price-box"><div class="pc-member-label">${L("최저가", "From")}</div><div class="pc-price">${formatWon(min)}</div></div>
  </div>`;
  return `<article class="product-card js-tk-card" data-cat="${escapeHtml(p.category_1)}" data-pid="${escapeHtml(p.id)}">${thumbHtml}${contentHtml}${pricePanelHtml}</article>`;
}

/** 티켓 목록 카드 (가로형) — 내용은 기존 ticketProductCardHtml과 같은 항목 · 카드를 누르면 카테고리 화면(지금 동작) */
function srTicketCardHtml(p, gmap, L) {
  const rows = productRows(p, gmap);
  const margin = getTicketMarginFront(p.spec_coupon_id);
  const useP = rows.length ? `${tkValidF(rows[0])}` : "-";
  const imgs = ticketGallery(p);
  const min = ticketMinPrice(p, gmap);
  return `<article class="lc lc-go js-tk-card" data-cat="${escapeHtml(p.category_1)}" data-pid="${escapeHtml(p.id)}" tabindex="0">
    ${lcPhotoHtml(imgs, "")}
    <div class="lc-body">
      <div class="lc-kick"><span>${escapeHtml(ticketCatEnLabel(p))}</span></div>
      <h3 class="lc-t">${escapeHtml(p.name_en)}</h3>
      <div class="lc-facts">
        <div class="lc-line">${SR_IC("fillgray_calendar")}<span>${escapeHtml(L("사용기간", "Valid"))} ${escapeHtml(useP)}</span></div>
        <div class="lc-line">${SR_IC("fillgray_users")}<span>${ticketPaxLabel(rows, L)}</span></div>
        <div class="lc-line">${SR_IC("fillgray_ticket")}<span>${escapeHtml(L("오픈형 · 사용기간 내 자유이용", "Open ticket"))}</span></div>
      </div>
      <div class="lc-cxl ok">${SR_CHECK}<span>${escapeHtml(L("사용종료일 이전 무료취소", "Free cancel before end date"))}</span></div>
    </div>
    <div class="lc-pr lc-pr1"><div class="lc-pv"><div class="lc-pk">${escapeHtml(t("memberRate"))}</div>${srAmtHtml(min, L("매", "ticket"), true)}</div>
      <div class="lc-btns"><span class="d-btn-primary lc-cta lc-cta-go">${escapeHtml(L("선택", "Select"))}${SR_ARROW}</span></div></div>
  </article>`;
}

function renderTicketSearch(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko || "" : ko || en || "");
  if (uiState._routeEntered) uiState.searchDomain = "ticket"; // 진입 시에만 — 이후 도메인 변경은 유지
  const gmap = specGroupsMap();
  const minYmd = todayKstYmd();
  if (!uiState.ticketUseDate) uiState.ticketUseDate = addCalendarDaysYmd(minYmd, 7) || minYmd; // 사용일 디폴트 = 오늘+7일
  const date = uiState.ticketUseDate;
  const f = uiState.ticketFilter || (uiState.ticketFilter = { order: "price_asc", cats: [] });
  const base = loadTicketProducts().filter((p) => ticketVisibleNow(p, gmap) && ticketUsableOn(p, gmap, date));
  let list = (f.cats.length ? base.filter((p) => f.cats.includes(p.category_1)) : base).map((p) => ({ p, min: ticketMinPrice(p, gmap) }));
  if (f.order === "price_desc") list.sort((a, b) => b.min - a.min);
  else if (f.order === "name") list.sort((a, b) => a.p.name_en.localeCompare(b.p.name_en));
  else list.sort((a, b) => a.min - b.min);
  const cats = ticketTopCats();
  const cb = crossBarCtx(L);
  const bar = renderSearchBar(cb.pax, cb.draft, cb.minYmd, L, "0");
  const groups = [{ key: "cats", title: L("카테고리", "Category"), type: "check", all: true, sel: f.cats,
    opts: cats.map((c) => ({ v: c.name_ko, label: uiState.lang === "en" ? (c.name_en || c.name_ko) : c.name_ko, n: base.filter((p) => p.category_1 === c.name_ko).length })) }];
  const rerender = () => render();
  app.innerHTML = `<div class="srx">${srTopHtml("ticket", bar, L)}
    <div class="sr-main"><div class="sr-in-w">
      ${srHeadHtml(L("하이원 리조트 티켓", "Tickets at High1 Resort"), "", L, true)}
      ${srLayoutHtml({ L, anim: srAnimOnce(`ticket|${date}`), groups, sortOpts: [{ v: "price_asc", label: L("낮은 가격순", "Price: low to high") }, { v: "price_desc", label: L("높은 가격순", "Price: high to low") }], sortSel: f.order === "price_desc" ? "price_desc" : "price_asc",
        count: `<b>${escapeHtml(L(`티켓 ${list.length}개`, `${list.length} ticket${list.length === 1 ? "" : "s"}`))}</b>`, cards: list.map((r) => srTicketCardHtml(r.p, gmap, L)).join(""), showMap: true, active: f.cats.length, chipKey: "cats",
        showN: L(`${list.length}개 보기`, `Show ${list.length} tickets`),
        empty: `<div class="sr-empty">${SR_IC("fillgray_info", "sr-empty-ic")}<h3>${escapeHtml(L("조건에 맞는 티켓이 없습니다", "No tickets match."))}</h3><p>${escapeHtml(L("카테고리 조건을 줄이거나 다른 날짜를 골라 보세요.", "Try removing a filter or choosing another date."))}</p><button type="button" class="d-btn-outline" data-sr-reset>${escapeHtml(L("필터 초기화", "Reset filters"))}</button></div>` })}
    </div></div></div>`;
  const barRe = () => srBarSwap(app, () => renderSearchBar(cb.pax, cb.draft, cb.minYmd, L, "0"), (scope) => wireSearchBar(scope, Object.assign({}, cb, { rerender: barRe })));
  wireSearchBar(app, Object.assign({}, cb, { rerender: barRe }));
  srWire(app, {
    chipKey: "cats",
    rerender,
    onSort: (v) => { f.order = v; },
    onReset: () => { uiState.ticketFilter = { order: f.order, cats: [] }; },
    onGroup: (key, v, on) => { if (v == null) f.cats = []; else f.cats = on ? [...new Set([...f.cats, v])] : f.cats.filter((x) => x !== v); },
  });
  // 카드를 누르면 카테고리 화면 (지금 동작 그대로 · Detail 버튼 없음 — PO 12-01)
  const go = (c) => { uiState.ticketFocusId = c.dataset.pid; uiState.ticketScrollSel = true; location.hash = "#/ticket/bridge/" + encodeURIComponent(c.dataset.cat); }; // 선택 영역이 위에 오게 (PO 12-02 4차)
  app.querySelectorAll(".js-tk-card").forEach((c) => {
    c.addEventListener("click", (e) => { if (e.target.closest(".lc-arr,.lc-dots")) return; go(c); });
    c.addEventListener("keydown", (e) => { if (e.key === "Enter") go(c); });
  });
}

/* ─── 티켓 브릿지 (#/ticket/bridge/:catKo) — 숙소식 리치 랜딩 ─── */
function ticketLevelLabel(level, name, L) { return (name === "아동" || name === "소인") ? L("아동", "Child") : (name === "성인" || name === "대인") ? L("성인", "Adult") : (name || ""); }
/* ─ 장바구니 수량 헬퍼 (스테퍼 = 장바구니, 단일 소스) ─ */
function tkfCartQty(pid, level) {
  const items = (uiState.ticketCart && uiState.ticketCart.items) || [];
  const it = items.find((x) => x.product_id === pid && x.level === level);
  return it ? it.qty : 0;
}
function tkfSetQty(pid, level, delta) {
  if (!uiState.ticketCart) return;
  const items = uiState.ticketCart.items;
  const it = items.find((x) => x.product_id === pid && x.level === level);
  const cur = it ? it.qty : 0;
  const next = Math.max(0, Math.min(20, cur + delta));
  if (next === 0) { if (it) items.splice(items.indexOf(it), 1); }
  else if (it) it.qty = next;
  else items.push({ product_id: pid, level, qty: next });
}
/** 브릿지 상품 행 — Add 버튼 없음. +/- 스테퍼가 곧 장바구니 수량(자동 담기) */
function ticketBridgeProductRow(p, gmap, L) {
  const g = gmap.get(p.spec_coupon_id); const margin = getTicketMarginFront(p.spec_coupon_id);
  const img = ticketImg(p); const rows = productRows(p, gmap);
  const useP = rows.length ? `${tkValidF(rows[0])}` : "";
  const opt = rows.map((r) => {
    const sell = ticketLevelSell(r, margin); const q = tkfCartQty(p.id, r.level);
    const _lbl = ticketLevelLabel(r.level, r.level_name, L);
    return `<div class="tkf-optrow${q > 0 ? " in-cart" : ""}"><span class="tkf-optlabel"><b>${escapeHtml(r.coupon_name || _lbl)}</b>${r.use_start_date ? `<span class="tko-vd">${SR_IC("fillgray_calendar", "tko-ic")}${escapeHtml(tkValidF(r))}</span>` : ""}</span><span class="tkf-optprice">${formatWon(sell)}</span><span class="tkf-step"><button type="button" class="tkf-pqbtn" data-pid="${escapeHtml(p.id)}" data-lv="${r.level}" data-d="-1" ${q <= 0 ? "disabled" : ""}>−</button><span>${q}</span><button type="button" class="tkf-pqbtn" data-pid="${escapeHtml(p.id)}" data-lv="${r.level}" data-d="1">+</button></span></div>`;
  }).join("");
  return `<div class="tkf-pcard" data-pid="${escapeHtml(p.id)}">
    <div class="tkf-hcard-title">${escapeHtml(p.name_en)}</div>
    <div class="tkf-pc-row">
      <div class="tkf-pcard-img">${img ? `<img src="${escapeHtml(img)}" alt="">` : `<div class="tkf-noimg">No Image</div>`}</div>
      <div class="tkf-pcard-main">
        <div class="tkf-optbox">${opt || `<div class="tkf-empty" style="padding:10px 0">${L("연결 스펙 없음", "No spec")}</div>`}</div>
      </div>
    </div>
  </div>`; // 상품명 맨 위 한 줄 → 사진 | 옵션 (모바일 = 상품명 → 사진 → 옵션) · [Detail]·상품 상세 팝업 삭제 (PO 12-02)
}
/** 우측 선택 내역(장바구니) — 상품별 그룹, 라인=단가×수량=금액 + [✕] */
function ticketCartData(gmap, L) {
  const items = (uiState.ticketCart && uiState.ticketCart.items) || [];
  const order = []; const byP = new Map();
  items.forEach((it) => { if (!byP.has(it.product_id)) { byP.set(it.product_id, []); order.push(it.product_id); } byP.get(it.product_id).push(it); });
  let total = 0, cnt = 0, nLines = 0;
  const groups = order.map((pid) => {
    const p = loadTicketProducts().find((x) => x.id === pid); if (!p) return "";
    const g = gmap.get(p.spec_coupon_id); const margin = getTicketMarginFront(p.spec_coupon_id);
    const rows0 = productRows(p, gmap); const r0 = rows0[0] || {};
    const lines = byP.get(pid).slice().sort((a, b) => a.level - b.level).map((it) => {
      const r = g && g.rows.find((x) => x.level === it.level); if (!r) return "";
      const unit = ticketLevelSell(r, margin); const sum = unit * it.qty; total += sum; cnt += it.qty; nLines++;
      return `<div class="tkc-ci"><span class="n"><span class="nm">${escapeHtml(r.coupon_name || ticketLevelLabel(it.level, r.level_name, L))}</span><small>× ${it.qty}</small></span><span class="p">${formatWon(sum)}</span><button type="button" class="tkf-cart-x tkc-x" data-pid="${escapeHtml(pid)}" data-lv="${it.level}" aria-label="Remove">${D_CLOSE}</button></div>`;
    }).join("");
    return `<div class="tkc-grp"><div class="tkc-gh"><b>${escapeHtml(p.name_en)}</b></div>${lines}</div>`;
  }).join("");
  return { items, groups, total, cnt, nLines };
}
/** 리조트 지도 창 — 검색 결과 지도 창(.sr-mpop)과 같은 모양 · srLayout이 없는 화면에서 씀 */
function openResortMapPopF(L) {
  document.getElementById("rmapDim")?.remove(); document.getElementById("rmapPop")?.remove();
  const lang = uiState.lang === "zh" && localStorage.getItem("high1_front_lang_opt") === "zht" ? "zht" : uiState.lang;
  document.body.insertAdjacentHTML("beforeend", `<div class="d-ov-dim open sr-mdim" id="rmapDim"></div><div class="sr-mpop" id="rmapPop" role="dialog" aria-label="Resort map"><div class="ov-head"><h2>${escapeHtml(L("리조트 지도", "Resort map"))}</h2><button type="button" class="ov-close" id="rmapX" aria-label="Close">${D_CLOSE}</button></div><iframe class="sr-mframe" src="${infoPageUrl("resort-map")}?embed=1&lang=${lang}&v=${INFO_FRAME_VER}" title="Resort map"></iframe></div>`);
  document.documentElement.style.overflow = "hidden";
  const close = () => { document.getElementById("rmapDim")?.remove(); document.getElementById("rmapPop")?.remove(); document.documentElement.style.overflow = ""; };
  document.getElementById("rmapDim").addEventListener("click", close); document.getElementById("rmapX").addEventListener("click", close);
}
/** 상품의 첫 권종 줄 (사용기간 정렬용 · renderTicketBridge 안의 지역 변수 productRows와 이름이 겹치지 않게) */
function tkFirstRowF(p, gmap) { const g = gmap.get(p.spec_coupon_id); const rows = g ? g.rows : []; const r = Array.isArray(p.spec_levels) && p.spec_levels.length ? rows.filter((x) => p.spec_levels.includes(x.level)) : rows; return r[0] || {}; }
/** 장바구니 (PC 오른쪽) — 디자인 3차 .cart (PO 12-02) */
function ticketCartHtml(gmap, L, minPrice) {
  const d = ticketCartData(gmap, L);
  const head = `<div class="tkc-h"><h3>${SR_IC("fill_ticket", "tkc-hic")}${L("장바구니", "Cart")}</h3>${d.nLines > 1 ? `<button type="button" class="tkc-clr" data-tk-clear>${L("모두 지우기", "Clear all")}</button>` : ""}</div>`;
  if (!d.items.length) return `<div class="tkf-cart tkc">${head}
    <div class="tkc-pv"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${srAmtHtml(minPrice || 0, "", true)}</div>
    <p class="tkc-empty">${L("장바구니가 비었습니다. + 로 티켓을 담으세요.", "Your cart is empty. Use + to add tickets.")}</p>
    <button type="button" class="d-btn-primary tkc-go" data-tk-go>${L("티켓 선택", "Select tickets")}</button></div>`;
  return `<div class="tkf-cart tkc">${head}<div class="tkc-items">${d.groups}</div>
    <div class="tkc-tot"><span>${L(`총 ${d.cnt}매`, `Total ${d.cnt} ticket${d.cnt === 1 ? "" : "s"}`)}</span><b>${formatWon(d.total)}</b></div>
    <button type="button" id="tkfReserve" class="d-btn-primary tkc-go">${L("예약하기", "Book now")}</button>
    ${currentUser() ? "" : `<p class="tkc-mem">${SR_CHECK}<span>${L("로그인 후 예약", "Sign in to book")} · <a href="#/login" data-tk-signin>${L("로그인", "Sign in")}</a></span></p>`}</div>`;
}
/** 태블릿·모바일 하단 바 + 장바구니 시트 (디자인 .cbar · .sh-cart) */
function ticketCartBarHtml(gmap, L, minPrice) {
  const d = ticketCartData(gmap, L); const open = !!uiState.tkSheet && d.items.length;
  const bar = d.items.length
    ? `<div class="tkc-bar${open ? " lift" : ""}"><button type="button" class="tkc-sum" data-tk-sheet aria-expanded="${open}"><span class="lc-pk">${escapeHtml(L(`${d.cnt}매`, `${d.cnt} ticket${d.cnt === 1 ? "" : "s"}`))}</span><span class="tkc-sum-r"><span class="lc-amt"><span class="cur">KRW</span><b>${(d.total).toLocaleString("en-US")}</b></span><span class="tkc-view">${L(open ? "닫기" : "담은 목록", open ? "Hide" : "View cart")}${D_CHEV_D(16)}</span></span></button><button type="button" class="d-btn-primary tkc-go" data-tk-book>${L("예약하기", "Book now")}</button></div>`
    : `<div class="tkc-bar"><div class="tkc-sum"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${srAmtHtml(minPrice || 0, "", true)}</div><button type="button" class="d-btn-primary tkc-go" data-tk-go>${L("티켓 선택", "Select tickets")}</button></div>`;
  const sheet = open ? `<div class="tkc-dim" data-tk-sheet-close></div><div class="tkc-sheet" role="dialog" aria-label="Cart"><div class="sh-handle"><i></i></div><div class="tkc-sh-h"><h2>${L("장바구니", "Cart")}</h2>${d.nLines > 1 ? `<button type="button" class="tkc-clr" data-tk-clear>${L("모두 지우기", "Clear all")}</button>` : ""}</div><div class="tkc-items">${d.groups}</div></div>` : "";
  return sheet + bar;
}

/* ─── 티켓 브릿지 (#/ticket/bridge/:catKo) — 뎁스 콘텐츠 + 상품선택(담기·장바구니) + 2뎁스 서브탭 ─── */
function renderTicketBridge(app, catKo) {
  const L = (ko, en) => (uiState.lang === "en" ? en : ko);
  const gmap = specGroupsMap();
  const cat = ticketCatByKo(catKo);
  const catLabel = cat ? (cat.name_en || cat.name_ko) : catKo;
  const allCats = loadTicketCategories();
  const subs = cat ? allCats.filter((c) => c.parent_id === cat.id && c.visibility !== "N").sort((a, b) => (a.order || 0) - (b.order || 0)) : [];
  // 활성 서브탭(2뎁스). 없으면 1뎁스가 콘텐츠 소유.
  let activeSub = null;
  if (subs.length) { activeSub = subs.find((s) => s.name_ko === uiState.ticketSubTab) || subs[0]; }
  const contentCat = activeSub || cat; // 콘텐츠 소유 뎁스
  // 장바구니 범위 = 1뎁스 브릿지(catKo). 다른 1뎁스로 오면 초기화.
  if (!uiState.ticketCart || uiState.ticketCart.deptKey !== catKo) { uiState.ticketCart = { deptKey: catKo, items: [] }; uiState.ticketPending = {}; }
  // 상품 = 1뎁스 일치 AND (서브탭 있으면 2뎁스 일치)
  const list = loadTicketProducts().filter((p) => ticketVisibleNow(p, gmap) && p.category_1 === catKo && (activeSub ? p.category_2 === activeSub.name_ko : true))
    .sort((a, b) => String(tkFirstRowF(a, gmap).use_start_date || "9").localeCompare(String(tkFirstRowF(b, gmap).use_start_date || "9"))); // 사용기간 시작일 순 (라이브와 같게 · PO 12-02)
  const tkMin = list.reduce((m, p) => { const v = ticketMinPrice(p, gmap); return v > 0 && (!m || v < m) ? v : m; }, 0);
  const tkText = (v) => { const x = String(v || "").trim(); if (!x) return ""; return /<[a-z][\s\S]*>/i.test(x) ? x : `<div class="tk-str">${escapeHtml(x)}</div>`; }; // Detail·Guide·Policy = 줄글(문자열) · 줄바꿈 그대로 (PO 12-02)
  const heroImg = ticketCatImgFront(cat) || ticketCatImgFront(contentCat) || (list.map((p) => ticketImg(p)).find(Boolean) || "");
  const localizedC = (base) => catField(contentCat, base);
  const addr = localizedC("address") || "265, High1-gil, Gohan-eup, Jeongseon-gun, Gangwon-do, Korea";
  const productRows = list.length ? list.map((p) => ticketBridgeProductRow(p, gmap, L)).join("") : `<div class="tkf-empty">${L("판매중인 티켓이 없습니다.", "No tickets on sale.")}</div>`;
  // 2뎁스 = 숙소 place-selector 동일 클래스(우측 정렬은 CSS로). 없으면 미표시.
  const subTabBar = subs.length ? `<div class="place-selector"><div class="place-selector-inner">${subs.map((s) => `<button type="button" class="place-tab-btn ${activeSub && activeSub.id === s.id ? "active" : ""}" data-sub="${escapeHtml(s.name_ko)}">${escapeHtml(uiState.lang === "en" ? (s.name_en || s.name_ko) : s.name_ko)}</button>`).join("")}</div></div>` : "";
  const heroName = escapeHtml(uiState.lang === "en" ? catLabel : (cat ? cat.name_ko : catKo)) + (activeSub ? " · " + escapeHtml(uiState.lang === "en" ? (activeSub.name_en || activeSub.name_ko) : activeSub.name_ko) : "");
  // 히어로 서브 = 숙소식(보조 라벨). KO일 때만 영문 액센트, EN일 때 생략. (중국어 고정 제거)
  const heroSub = uiState.lang === "en" ? "" : escapeHtml(cat && cat.name_en ? cat.name_en : "");
  const heroHtml = `<div class="hero-fullwidth">
    ${heroImg ? `<img src="${escapeHtml(heroImg)}" alt="" />` : `<div class="hero-placeholder"></div>`}
    <div class="hero-overlay"><div class="hero-text">
      <div class="hero-place-name">${heroName}</div>
      <div class="hero-sub-name">${heroSub}</div>
      <button type="button" class="hero-open-layer-btn js-tk-hero-detail">${L("상세 안내", "Details")} ↗</button>
    </div></div>
  </div>`;

  // 디자인 3차 티켓 상세 틀 (12-02) — 구조·기능은 그대로(2뎁스 탭 · 상품 카드 · 수량 = 장바구니 · Detail 팝업 · 예약), 모양만 디자인
  const subName = activeSub ? (uiState.lang === "en" ? (activeSub.name_en || activeSub.name_ko) : activeSub.name_ko) : "";
  const catName = uiState.lang === "en" ? catLabel : (cat ? cat.name_ko : catKo);
  const tabs = [["overview", "Overview"], ["select", L("티켓", "Tickets")], ["detail", "Detail"], ["guide", "Guide"], ["policy", "Policy"], ["loc", "Location"]];
  const ovHtml = localizedC("overview") || escapeHtml(catLabel + " — open ticket.");
  const ovOpen = !!(uiState.tkOvOpen && uiState.tkOvOpen[catKo]);
  app.innerHTML = `<div class="stx tkx">
    <div class="st-w">
      ${subs.length ? `<div class="st-seg" role="group" aria-label="Ticket type">${subs.map((s) => `<button type="button" class="place-tab-btn" data-sub="${escapeHtml(s.name_ko)}" aria-pressed="${!!(activeSub && activeSub.id === s.id)}">${escapeHtml(uiState.lang === "en" ? (s.name_en || s.name_ko) : s.name_ko)}</button>`).join("")}</div>` : ""}
      <div class="st-head">
        <nav class="st-kick tk-crumb" aria-label="Breadcrumb"><span>${escapeHtml(L("티켓", "Tickets"))}</span>${SR_CHEV_R}<span>${escapeHtml(catName)}</span>${subName ? `${SR_CHEV_R}<span>${escapeHtml(subName)}</span>` : ""}</nav>
        <h1 class="st-h1">${escapeHtml(subName ? `${catName} · ${subName}` : catName)}</h1>
      </div>
      ${heroImg ? `<div class="tk-banner"><picture>${(() => { const m = ((cat && cat.hero_image_meta) || [])[0] || {}; return `${m.data_url_m ? `<source media="(max-width:767px)" srcset="${escapeHtml(m.data_url_m)}">` : ""}${m.data_url_t ? `<source media="(max-width:1023px)" srcset="${escapeHtml(m.data_url_t)}">` : ""}`; })()}<img src="${escapeHtml(heroImg)}" alt=""></picture></div>` : ""}
    </div>
    <nav class="st-tabs" id="stTabs" aria-label="Sections"><div class="st-w st-tabs-in">${tabs.map(([k, lb], i) => `<button type="button" class="st-tab place-nav-btn" data-sec="${k}" aria-current="${i === 0}">${escapeHtml(lb)}</button>`).join("")}</div></nav>
    <div class="st-w tk-layout">
      <div class="tk-main">
        <section id="sec-overview" class="st-sec tkd-sec"><div class="st-box st-desc${ovOpen ? "" : " clamp"}"><h3>Description</h3><div class="st-dbody tkf-detail-html">${ovHtml}</div><button type="button" class="st-more" data-tk-more>${escapeHtml(ovOpen ? L("접기", "Show less") : L("더 보기", "Show more"))}${D_CHEV_D(16)}</button></div></section>
        <section id="sec-select" class="st-sec tkd-sec"><div class="tk-sh"><h2 class="st-h2">${escapeHtml(L("티켓 선택", "Select tickets"))}</h2></div><div class="tk-list">${productRows}</div></section>
        <section id="sec-detail" class="st-sec tkd-sec"><h2 class="st-h2">Detail</h2><div class="st-box tk-rich tkf-detail-html">${tkText(localizedC("detail_html")) || `<div class="tkf-empty">${L("상세설명 없음", "No detail")}</div>`}</div></section>
        <section id="sec-guide" class="st-sec tkd-sec"><h2 class="st-h2">Guide</h2><div class="st-box tk-rich tkf-detail-html">${tkText(localizedC("guide_html")) || `<div class="tkf-empty">${L("이용안내 없음", "No guide")}</div>`}</div></section>
        <section id="sec-policy" class="st-sec tkd-sec"><h2 class="st-h2">Policy</h2><div class="st-box tk-rich">
          <div class="rm-callout tk-cx"><b>${SR_CHECK}${L("취소 정책", "Cancellation policy")}</b><span>${L("사용종료일 이전 미사용=전액환불 / 이후·사용완료=환불불가", "Full refund if unused before end date; otherwise no refund")}</span></div>
          <div class="tkf-detail-html">${tkText(localizedC("policy_html"))}</div></div></section>
        <section id="sec-loc" class="st-sec tkd-sec"><h2 class="st-h2">Location</h2><div class="pl-pane tk-locpane">

          <div class="pl-box pl-addr"><span class="pl-pin">${SR_IC("fill_pin", "pl-pin-ic")}</span><div class="pl-addr-t"><span class="lc-pk">${escapeHtml(L("주소", "Address"))}</span><p>${escapeHtml(addr)}</p></div>
            <div class="pl-btns"><a class="d-btn-primary pl-gmap" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}" target="_blank" rel="noopener">${escapeHtml(L("구글 지도에서 보기", "Open in Google Maps"))}</a><button type="button" class="d-btn-outline pl-copy" data-tk-copy>${escapeHtml(L("주소 복사", "Copy address"))}</button></div></div>
          <button type="button" class="pl-map" data-tk-map aria-label="Resort map"><img src="assets/d3/resort-map.jpg" alt=""><span class="pl-map-b">${escapeHtml(L("리조트 지도", "Resort map"))}</span></button>
          </div></section>
      </div>
      <aside class="tk-cart" id="tkfCartWrap">${ticketCartHtml(gmap, L, tkMin)}</aside>
    </div>
  </div>    <div class="tkc-barw">${ticketCartBarHtml(gmap, L, tkMin)}</div>
`;
  document.body.classList.add("st-page");
  const tkGo = () => { uiState.tkSheet = false; const el = document.getElementById("sec-select"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const keepY = (fn) => { const y = window.scrollY; fn(); render(); window.scrollTo(0, y); };
  app.querySelectorAll("[data-tk-go]").forEach((b) => b.addEventListener("click", () => { if (uiState.tkSheet) keepY(() => {}); tkGo(); }));
  app.querySelectorAll("[data-tk-clear]").forEach((b) => b.addEventListener("click", () => keepY(() => { uiState.ticketCart.items = []; uiState.tkSheet = false; })));
  app.querySelectorAll("[data-tk-sheet]").forEach((b) => b.addEventListener("click", () => keepY(() => { uiState.tkSheet = !uiState.tkSheet; })));
  app.querySelectorAll("[data-tk-sheet-close]").forEach((b) => b.addEventListener("click", () => keepY(() => { uiState.tkSheet = false; })));
  app.querySelectorAll("[data-tk-book]").forEach((b) => b.addEventListener("click", () => { uiState.tkSheet = false; document.getElementById("tkfReserve") ? document.getElementById("tkfReserve").click() : (location.hash = "#/ticket/checkout"); }));
  app.querySelector("[data-tk-signin]")?.addEventListener("click", (e) => { e.preventDefault(); requireLogin(location.hash); });
  app.querySelector("[data-tk-map]")?.addEventListener("click", () => openResortMapPopF(L)); // 리조트 지도 창 (검색 결과와 같은 창)
  document.documentElement.style.overflow = uiState.tkSheet ? "hidden" : "";
  app.querySelector("[data-tk-more]")?.addEventListener("click", () => { uiState.tkOvOpen = Object.assign({}, uiState.tkOvOpen, { [catKo]: !ovOpen }); const y = window.scrollY; render(); window.scrollTo(0, y); });
  const tdb = app.querySelector(".tkx .st-desc.clamp .st-dbody"); if (tdb && tdb.scrollHeight <= tdb.clientHeight + 2) { app.querySelector("[data-tk-more]")?.remove(); app.querySelector(".tkx .st-desc")?.classList.remove("clamp"); }
  app.querySelector("[data-tk-copy]")?.addEventListener("click", (e) => { try { navigator.clipboard.writeText(addr); } catch (er) {} const b = e.currentTarget; b.textContent = L("복사했습니다", "Copied"); setTimeout(() => { b.textContent = L("주소 복사", "Copy address"); }, 1600); });
  if (!window.__tkSpy) {
    window.__tkSpy = true;
    window.addEventListener("scroll", () => {
      const tb = document.querySelector(".tkx #stTabs"); if (!tb) return;
      const line = tb.getBoundingClientRect().bottom + 80; let cur = "overview";
      ["overview", "select", "detail", "guide", "policy", "loc"].forEach((k) => { const s = document.getElementById("sec-" + k); if (s && s.getBoundingClientRect().top <= line) cur = k; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = "loc";
      tb.querySelectorAll(".st-tab[data-sec]").forEach((a) => a.setAttribute("aria-current", String(a.dataset.sec === cur)));
    }, { passive: true });
  }
  app.querySelectorAll(".place-tab-btn").forEach((b) => b.addEventListener("click", () => { uiState.ticketSubTab = b.dataset.sub; render(); }));
  app.querySelectorAll(".place-nav-btn[data-sec]").forEach((a) => a.addEventListener("click", () => {
    app.querySelectorAll(".place-nav-btn").forEach((x) => x.setAttribute("aria-current", String(x === a)));
    document.getElementById("sec-" + a.dataset.sec)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  app.querySelector(".js-tk-hero-detail")?.addEventListener("click", () => document.getElementById("sec-detail")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  // 수량 스테퍼 = 장바구니 직접 반영 (자동 담기)
  app.querySelectorAll(".tkf-pqbtn").forEach((b) => b.addEventListener("click", () => {
    tkfSetQty(b.dataset.pid, parseInt(b.dataset.lv, 10), parseInt(b.dataset.d, 10));
    render();
  }));
  app.querySelectorAll(".tkf-detailbtn").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openTicketModal(b.dataset.pid); }));
  // 장바구니 라인 삭제(✕) — 상품+레벨 기준
  app.querySelectorAll(".tkf-cart-x").forEach((b) => b.addEventListener("click", () => {
    tkfSetQty(b.dataset.pid, parseInt(b.dataset.lv, 10), -9999);
    render();
  }));
  app.querySelector("#tkfReserve")?.addEventListener("click", () => {
    if (!uiState.ticketCart.items.length) { uiAlert(L("담긴 상품이 없습니다.", "Cart is empty.")); return; }
    location.hash = "#/ticket/checkout";
  });
  if (uiState.ticketFocusId) { const el = app.querySelector(`.tkf-pcard[data-pid="${uiState.ticketFocusId}"]`); if (el) el.classList.add("tkf-focus"); uiState.ticketFocusId = ""; }
  if (uiState.ticketScrollSel) { uiState.ticketScrollSel = false; requestAnimationFrame(() => document.getElementById("sec-select")?.scrollIntoView({ block: "start" })); } // 검색 결과에서 진입 = Select tickets 영역부터
}

/* ─── 상세보기 모달 (A안) — 이미지 갤러리 + 기본정보만 ─── */
function openTicketModal(id) { uiState.ticketModal = { open: true, productId: id }; renderTicketModal(); }
function closeTicketModal() { uiState.ticketModal = { open: false, productId: "" }; renderTicketModal(); }
function renderTicketModal() {
  let root = document.getElementById("tkfModalRoot");
  const st = uiState.ticketModal || { open: false };
  if (!st.open) { if (root) root.remove(); return; }
  if (!root) { root = document.createElement("div"); root.id = "tkfModalRoot"; document.body.appendChild(root); }
  const L = (ko, en) => (uiState.lang === "en" ? en : ko);
  const gmap = specGroupsMap();
  const p = loadTicketProducts().find((x) => x.id === st.productId);
  if (!p) { root.remove(); return; }
  const g = gmap.get(p.spec_coupon_id); const margin = getTicketMarginFront(p.spec_coupon_id);
  const cat = ticketCatByKo(p.category_1) || {};
  const rows = productRows(p, gmap);
  const useP = rows.length ? `${tkValidF(rows[0])}` : "-";
  const gallery = ticketGallery(p);
  const priceRows = rows.map((r) => { const lbl = ticketLevelLabel(r.level, r.level_name, L); return `<tr><td>${escapeHtml(r.coupon_name)}${lbl ? ` <span style="color:#999">· ${lbl}</span>` : ""}</td><td style="text-align:right">${formatWon(ticketLevelSell(r, margin))}</td><td style="text-align:right;color:#888;font-size:12px;white-space:nowrap">${escapeHtml(r.use_start_date)} ~ ${escapeHtml(r.use_end_date)}</td></tr>`; }).join("");
  root.innerHTML = `
    <div class="tkf-modal-backdrop"></div>
    <div class="tkf-modal" role="dialog" aria-modal="true">
      <div class="tkf-modal-head">
        <div><div class="tkf-detail-cat">${escapeHtml(cat.name_en || p.category_1)}${p.category_2 ? " › " + escapeHtml(p.category_2) : ""}</div><div class="tkf-modal-title">${escapeHtml(p.name_en)}</div></div>
        <button type="button" class="tkf-modal-close" aria-label="close">✕</button>
      </div>
      <div class="tkf-modal-body">
        <table class="tkf-info"><tr><th>${L("사용기간", "Valid")}</th><td>${escapeHtml(useP)}</td></tr><tr><th>${L("유형", "Type")}</th><td>${L("오픈형 (사용기간 내 자유 이용)", "Open ticket")}</td></tr></table>
        <table class="tkf-info" style="margin-top:8px"><thead><tr><th>${L("옵션", "Option")}</th><th style="text-align:right">${L("판매가", "Price")}</th><th style="text-align:right">${L("사용기간", "Valid")}</th></tr></thead><tbody>${priceRows}</tbody></table>
        <p style="color:#888;font-size:12px;margin-top:10px">${L("상세설명·이용안내·정책·위치는 브릿지 페이지에서 확인하세요. 수량 +/- 를 올리면 바로 장바구니에 담깁니다.", "See detail/guide/policy/location on the bridge page; use +/- to add to the cart instantly.")}</p>
      </div>
    </div>`;
  root.querySelector(".tkf-modal-backdrop").addEventListener("click", closeTicketModal);
  root.querySelector(".tkf-modal-close").addEventListener("click", closeTicketModal);
}

/* ─── 구매 → 주문 생성 + 12자리 쿠폰 발급 (결제 목업) ─── */
function genCouponNo(couponId, level, serialInt) {
  const cid = (couponId + "XXX").slice(0, 3).toUpperCase();
  const serial = String(serialInt).padStart(6, "0").slice(-6);
  const rand = String(Math.floor(Math.random() * 100)).padStart(2, "0");
  return `${cid}${level}${serial}${rand}`;
}
/* ═══ 티켓 구매 (PO 11-30 · 숙소 예약 흐름 기준) — ① 구매자 정보 #/ticket/checkout → ② 결제 #/ticket/payment → 완료 #/ticket/done ═══
 *  로그인 필수 · 필수 칸 빨간 * · 동의 2개(숙소와 같은 문구·같은 약관 원문 · PO 11-30) · 필수 다 채우기 전 버튼 회색 · 휴대폰 하단 고정 바 · 요약 상자 */
function tkCartLinesF(items, L) {
  const gmap = specGroupsMap(); const prods = loadTicketProducts();
  return items.map((it) => {
    const p = prods.find((x) => x.id === it.product_id); const g = p && gmap.get(p.spec_coupon_id); const r = g && g.rows.find((x) => x.level === it.level);
    if (!p || !r) return null;
    const sell = ticketLevelSell(r, getTicketMarginFront(p.spec_coupon_id));
    const lv = ticketLevelLabel(it.level, r.level_name, L);
    return { p, r, qty: it.qty, sell, sum: sell * it.qty, name: p.name_en || p.name_ko || "", opt: [lv, r.coupon_name].filter(Boolean).join(" · "), img: ticketImg(p), cat: ticketCatEnLabel(p).replace(" › ", " ∙ ") };
  }).filter(Boolean);
}
/** 티켓 요약 상자 (PO 11-30 · 개발환경 구성) — 사진 · Order(상품별 묶음: 옵션 × 수량 · 금액 / 사용기간) · VAT · 총액 · Cancellation policy(오픈형) */
function tkSummaryHtml(lines, total, L) {
  const img = (lines.find((l) => l.img) || {}).img || "";
  const cats = [...new Set(lines.map((l) => l.cat))];
  const groups = [];
  lines.forEach((l) => { let g = groups.find((x) => x.id === l.p.id); if (!g) groups.push(g = { id: l.p.id, name: l.name, rows: [] }); g.rows.push(l); });
  return `<div class="bk-summary">
    ${img ? `<div class="bk-sum-img"><img src="${escapeHtml(img)}" alt=""></div>` : ""}
    <div class="bk-sum-body">
      <div class="d-ovl-row">${cats.length === 1 ? `<span class="d-ovl">${escapeHtml(cats[0])}</span>` : ""}<span class="rec-kind">${escapeHtml(L("티켓", "Ticket"))}</span></div>
      <div class="tk-sum-grps">${groups.map((g) => `<div class="tk-sum-grp">
        <div class="tk-sum-gh">${escapeHtml(g.name)}</div>
        ${g.rows.map((l) => `<div class="tk-sum-line"><div class="tk-sum-l1"><span>${escapeHtml(l.opt)} <i class="tk-sum-q">× ${l.qty}</i></span><b>${formatWon(l.sum)}</b></div>
          <div class="tk-sum-valid">${L("사용기간", "Valid")} ${escapeHtml(fmtYMDw(l.r.use_start_date))} ~ ${escapeHtml(fmtYMDw(l.r.use_end_date))}</div></div>`).join("")}
      </div>`).join("")}</div>
      <div class="bk-price"><div class="bk-price-row"><span>${L("부가세", "VAT")}</span><b class="bk-vat">${L("포함", "Included")}</b></div></div>
      <div class="bk-total"><span>${L("결제 금액", "Total")}</span><strong>${formatWon(total)}</strong></div>
      <div class="tk-sum-cxl">
        <div class="bk-price-h">${L("취소 규정", "Cancellation policy")}</div>
        <div class="tk-sum-cxl-t">${L("오픈형 티켓", "Open ticket")}</div>
        <ul>
          <li>${L("사용기간 종료 전 미사용 쿠폰은 상품·수량 단위로 부분 취소할 수 있습니다(전액 환불).", "Unused coupons can be partially cancelled by product and quantity before the valid period ends (full refund).")}</li>
          <li>${L("사용했거나 기간이 지난 쿠폰은 환불되지 않습니다.", "Used/expired are non-refundable.")}</li>
        </ul>
      </div>
    </div>
  </div>`;
}

const TK_STEPS = (L) => [L("구매자 정보", "Buyer"), L("결제", "Payment"), L("완료", "Done")];
function tkEmptyHtml(L) { return `<div class="bk-wrap"><div class="tkf-empty">${L("선택된 상품이 없습니다.", "No selection.")}</div><div class="bk-done-actions" style="max-width:320px;margin:16px auto 0"><a href="#/ticket/search" class="d-btn-primary btn-m">${L("티켓 목록", "Tickets")}</a></div></div>`; }
/** ① 구매자 정보 */
function renderTicketCheckout(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const items = (uiState.ticketCart && uiState.ticketCart.items) || [];
  if (!items.length) { app.innerHTML = tkEmptyHtml(L); return; }
  if (!requireLogin("#/ticket/checkout")) return;
  const lines = tkCartLinesF(items, L); const total = lines.reduce((s, l) => s + l.sum, 0);
  window.scrollTo(0, 0);
  const u = currentUser(); const prof = (u && loadProfile(u.email)) || null; const auto = prof && prof.useAsDefault ? prof : null;
  let g = uiState.ticketBuyer;
  if (!g || g.v !== 2) g = uiState.ticketBuyer = { v: 2, nationality: (auto && auto.nationality) || "Korea", firstName: (auto && auto.firstName) || "", middleName: (auto && auto.middleName) || "", lastName: (auto && auto.lastName) || "",
    email: (auto && auto.email) || (u && u.email) || "", phoneCc: (auto && auto.phoneCc) || "+82", phone: (auto && auto.phone) || "", agree1: false, agree2: false };
  const natOpts = NATIONALITIES.map((n) => `<option value="${escapeHtml(n)}" ${g.nationality === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");
  const ccOpts = PHONE_CCS.map((c) => `<option value="${escapeHtml(c)}" ${g.phoneCc === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("");
  const ctx = { total, ev: { cancelFree: true } };
  app.innerHTML = `<div class="bk-wrap">
    ${bkStepsHtml(1, L, TK_STEPS(L))}
    <div class="bk-grid">
      <div class="bk-main">
        <h2 class="bk-title">${L("구매자 정보", "Buyer info")}</h2>
        <p class="bk-note">${L("구매자 이름은 현장에서 사용할 유효한 신분증과 같아야 합니다.", "Buyer names must match the valid ID which will be used at the venue.")}</p>
        <label class="bk-label">${L("국적", "Nationality")}${REQ}</label>
        <select id="tk_nat" class="bk-input bk-select">${natOpts}</select>
        <div class="bk-row3">
          <div><label class="bk-label">${L("영문 이름 (First)", "First name")}${REQ}</label><input id="tk_first" class="bk-input" value="${escapeHtml(g.firstName)}" placeholder="GILDONG"></div>
          <div><label class="bk-label">${L("미들네임", "Middle name")}</label><input id="tk_middle" class="bk-input" value="${escapeHtml(g.middleName || "")}"></div>
          <div><label class="bk-label">${L("영문 성 (Last)", "Last name")}${REQ}</label><input id="tk_last" class="bk-input" value="${escapeHtml(g.lastName)}" placeholder="HONG"></div>
        </div>
        <label class="bk-label">${L("이메일", "Email")}${REQ}</label>
        <input id="tk_email" class="bk-input" type="email" value="${escapeHtml(g.email)}" placeholder="you@example.com">
        <p class="bk-help">${L("예약 확인 메일이 이 주소로 발송됩니다.", "Booking confirmation will be sent to this email.")}</p>
        <label class="bk-label">${L("휴대폰 번호", "Phone number")}${REQ}</label>
        <div class="bk-phone"><select id="tk_cc" class="bk-input bk-select bk-cc">${ccOpts}</select><input id="tk_phone" class="bk-input" inputmode="tel" value="${escapeHtml(g.phone)}" placeholder="10-0000-0000"></div>
        <label class="bk-agree"><input type="checkbox" id="tk_agree1" ${g.agree1 ? "checked" : ""}> <span>${L("여권은 현장(프런트 데스크 또는 매표소)에서 확인할 수 있습니다. 이 상품은 대한민국 여권 소지자는 이용할 수 없습니다. 예약 후 대한민국 국적으로 확인되면 환불되지 않습니다.", "Passports may be checked on-site (at the front desk or ticket office). This offer is not valid for South Korean passport holders. If a customer is confirmed to be a South Korean national after booking, no refund will be provided.")}</span></label>
        <label class="bk-agree"><input type="checkbox" id="tk_agree2" ${g.agree2 ? "checked" : ""}> <span>${L(`입력한 정보가 정확함을 확인합니다. ${bkTermLink("tos", "이용약관")} 및 ${bkTermLink("privacy", "개인정보처리방침")}을 읽고 동의합니다. ${bkTermLink("refund", "취소 및 환불 규정")}을 확인했습니다.`, `I confirm that the information I provided is accurate. I have read and agree to the ${bkTermLink("tos", "Terms of Service")} and ${bkTermLink("privacy", "Privacy Policy")}. I acknowledge the ${bkTermLink("refund", "Cancellation &amp; Refund Policy")}.`)}</span></label>
        <p class="bk-err" id="tk_err" style="display:none"></p>
        <button id="tk_next" class="d-btn-primary btn-m bk-btn">${L("결제하기", "Continue to payment")}</button>
        <div class="bk-links"><a href="javascript:history.back()">${BK_IC.back} ${L("티켓 선택으로", "Back to tickets")}</a></div>
      </div>
      <aside class="bk-side">${tkSummaryHtml(lines, total, L)}</aside>
    </div>
    ${bkMobileBarHtml(ctx, L("결제하기", "Continue"), L)}
  </div>`;
  app.querySelector("[data-mbar-go]")?.addEventListener("click", () => app.querySelector("#tk_next").click());
  bkWireTerms(app);
  const v = (id) => ((app.querySelector("#" + id) || {}).value || "").trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  bkWireReady(app, "#tk_next", () => !!(v("tk_first") && v("tk_last") && emailRe.test(v("tk_email")) && v("tk_phone").replace(/\D/g, "").length >= 4 && app.querySelector("#tk_agree1").checked && app.querySelector("#tk_agree2").checked));
  app.querySelector("#tk_next").addEventListener("click", () => {
    Object.assign(g, { nationality: v("tk_nat"), firstName: v("tk_first"), middleName: v("tk_middle"), lastName: v("tk_last"), email: v("tk_email"), phoneCc: v("tk_cc"), phone: v("tk_phone"),
      agree1: app.querySelector("#tk_agree1").checked, agree2: app.querySelector("#tk_agree2").checked });
    const bad = [];
    if (!g.firstName) bad.push(["tk_first", L("영문 이름을 입력하세요.", "Enter your first name.")]);
    if (!g.lastName) bad.push(["tk_last", L("영문 성을 입력하세요.", "Enter your last name.")]);
    if (!emailRe.test(g.email)) bad.push(["tk_email", g.email ? L("올바른 이메일을 입력하세요.", "Enter a valid email.") : L("이메일을 입력하세요.", "Enter your email.")]);
    if (g.phone.replace(/\D/g, "").length < 4) bad.push(["tk_phone", L("휴대폰 번호를 입력하세요.", "Enter your phone number.")]);
    if (!g.agree1) bad.push(["tk_agree1", L("두 항목 모두 동의해 주세요.", "Please check both boxes to continue.")]);
    if (!g.agree2) bad.push(["tk_agree2", L("두 항목 모두 동의해 주세요.", "Please check both boxes to continue.")]);
    if (bkShowInvalid(app, bad, "#tk_err", L)) return;
    location.hash = "#/ticket/payment";
  });
}
/** ② 결제 (목업) */
function renderTicketPayment(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const items = (uiState.ticketCart && uiState.ticketCart.items) || [];
  const g = uiState.ticketBuyer;
  if (!items.length) { app.innerHTML = tkEmptyHtml(L); return; }
  if (!g || g.v !== 2 || !g.agree1 || !g.agree2) { location.hash = "#/ticket/checkout"; return; }
  if (!requireLogin("#/ticket/payment")) return;
  const lines = tkCartLinesF(items, L); const total = lines.reduce((s, l) => s + l.sum, 0);
  window.scrollTo(0, 0);
  const ctx = { total, ev: { cancelFree: true } };
  app.innerHTML = `<div class="bk-wrap">
    ${bkStepsHtml(2, L, TK_STEPS(L))}
    <div class="bk-grid">
      <div class="bk-main">
        <h2 class="bk-title">${L("결제", "Payment")}</h2>
        <div class="bk-note">${L("프로토타입입니다. 실제로 결제되지 않습니다 (PG 목업).", "Prototype only — no real charge (PG mock).")}</div>
        <label class="bk-label">${L("카드 번호", "Card number")}${REQ}</label>
        <input id="pay_card" class="bk-input" inputmode="numeric" placeholder="0000 0000 0000 0000" maxlength="19">
        <div class="bk-row2">
          <div><label class="bk-label">${L("유효기간", "Expiry")}${REQ}</label><input id="pay_exp" class="bk-input" placeholder="MM/YY" maxlength="5"></div>
          <div><label class="bk-label">CVC${REQ}</label><input id="pay_cvc" class="bk-input" inputmode="numeric" placeholder="000" maxlength="4"></div>
        </div>
        <label class="bk-label">${L("카드 소유자명", "Cardholder name")}${REQ}</label>
        <input id="pay_name" class="bk-input" placeholder="GILDONG HONG" value="${escapeHtml(guestFullName(g))}">
        <label class="bk-agree"><input type="checkbox" id="pay_agree"> <span>${L(`아래 표시된 총액의 결제를 승인하며, 이 예약에 ${bkTermLink("txn", "거래 안내")}가 적용됨을 이해합니다.`, `I authorize payment of the total amount shown below and understand my booking is subject to the ${bkTermLink("txn", "transaction notice")}.`)}</span></label>
        <p class="bk-err" id="pay_err" style="display:none"></p>
        <button id="pay_do" class="d-btn-primary btn-m bk-btn">${L("결제하기", "Pay")} ${formatWon(total)}</button>
        <div class="bk-links"><a href="javascript:void(0)" id="pay_back">${BK_IC.back} ${L("구매자 정보로", "Back to buyer info")}</a></div>
      </div>
      <aside class="bk-side">${tkSummaryHtml(lines, total, L)}</aside>
    </div>
    ${bkMobileBarHtml(ctx, L("결제하기", "Pay"), L)}
  </div>`;
  app.querySelector("[data-mbar-go]")?.addEventListener("click", () => app.querySelector("#pay_do").click());
  bkWireTerms(app);
  const pv = (id) => ((app.querySelector("#" + id) || {}).value || "").trim();
  bkWireReady(app, "#pay_do", () => pv("pay_card").replace(/\s/g, "").length >= 15 && /^\d{2}\/\d{2}$/.test(pv("pay_exp")) && pv("pay_cvc").length >= 3 && !!pv("pay_name") && app.querySelector("#pay_agree").checked);
  app.querySelector("#pay_card").addEventListener("input", (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 16); e.target.value = d.replace(/(.{4})/g, "$1 ").trim(); });
  app.querySelector("#pay_exp").addEventListener("input", (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); e.target.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; });
  app.querySelector("#pay_back").addEventListener("click", () => { location.hash = "#/ticket/checkout"; });
  app.querySelector("#pay_do").addEventListener("click", () => {
    const bad = [];
    if (pv("pay_card").replace(/\s/g, "").length < 15) bad.push(["pay_card", L("카드 번호를 입력하세요.", "Enter a valid card number.")]);
    if (!/^\d{2}\/\d{2}$/.test(pv("pay_exp"))) bad.push(["pay_exp", L("유효기간(MM/YY)을 입력하세요.", "Enter expiry (MM/YY).")]);
    if (pv("pay_cvc").length < 3) bad.push(["pay_cvc", L("CVC를 입력하세요.", "Enter CVC.")]);
    if (!pv("pay_name")) bad.push(["pay_name", L("카드 소유자명을 입력하세요.", "Enter cardholder name.")]);
    if (!app.querySelector("#pay_agree").checked) bad.push(["pay_agree", L("결제 승인에 동의해 주세요.", "Please authorize the payment to continue.")]);
    if (bkShowInvalid(app, bad, "#pay_err", L)) return;
    showLoadingOverlay(L("결제 처리 중…", "Processing…"));
    setTimeout(() => {
      hideLoadingOverlay();
      const res = createTicketOrder(items, { first: [g.firstName, g.middleName].filter(Boolean).join(" "), last: g.lastName, email: g.email, phone: `${g.phoneCc} ${g.phone}`, nationality: g.nationality });
      uiState.ticketCart = null; uiState.ticketBuyer = null;
      uiState.ticketLastOrder = res;
      location.hash = "#/ticket/done"; render();
    }, 700);
  });
}

/* ─── 주문 생성 + 12자리 쿠폰 발급 (다상품 장바구니) ─── */
function createTicketOrder(cartItems, buyer) {
  const gmap = specGroupsMap();
  const orders = loadTicketOrders(); const coupons = loadTicketCoupons();
  const ymd = todayKstYmd().replace(/-/g, "");
  const orderNo = `ORD-${ymd}-${String(orders.length + 1).padStart(5, "0")}`;
  const nowIso = new Date().toISOString();
  const orderItems = []; const issued = []; let total = 0;
  cartItems.forEach((it) => {
    const p = loadTicketProducts().find((x) => x.id === it.product_id); const g = gmap.get(p.spec_coupon_id); const r = g.rows.find((x) => x.level === it.level);
    const margin = getTicketMarginFront(p.spec_coupon_id); const sell = ticketLevelSell(r, margin);
    total += sell * it.qty;
    orderItems.push({ product_id: p.id, product_name: p.name_en, coupon_id: p.spec_coupon_id, level: it.level, level_name: r.level_name, coupon_name: r.coupon_name, qty: it.qty, unit_deposit: r.price, unit_sell: sell, use_start_date: r.use_start_date, use_end_date: r.use_end_date });
    for (let i = 0; i < it.qty; i++) {
      const serialSeed = coupons.filter((c) => c.coupon_id === p.spec_coupon_id && c.level === it.level).length + issued.filter((x) => x.coupon_id === p.spec_coupon_id && x.level === it.level).length + 1;
      issued.push({ id: "id_" + Math.random().toString(36).slice(2, 10), coupon_no: genCouponNo(p.spec_coupon_id, it.level, serialSeed), order_no: orderNo, product_id: p.id, product_name: p.name_en, coupon_id: p.spec_coupon_id, level: it.level, level_name: r.level_name, coupon_name: r.coupon_name, deposit: r.price, sell, status: "SOLD", use_start_date: r.use_start_date, use_end_date: r.use_end_date, created_at: nowIso });
    }
  });
  const order = { id: "id_" + Math.random().toString(36).slice(2, 10), order_no: orderNo, items: orderItems, total, pay_method: "CARD(mock)", status: "결제완료", buyer: { name: `${buyer.first} ${buyer.last}`, phone: buyer.phone, email: buyer.email, nationality: buyer.nationality }, use_date: uiState.ticketUseDate || "", created_at: nowIso };
  orders.push(order); saveTicketOrders(orders);
  coupons.push(...issued); saveTicketCoupons(coupons);
  return { order, issued };
}

/* ─── 구매 완료 (#/ticket/done) — 숙소 완료 화면과 같은 틀 (PO 11-30) ─── */
function renderTicketDone(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const res = uiState.ticketLastOrder;
  if (!res) { location.hash = "#/ticket/search"; return; }
  const { order, issued } = res;
  window.scrollTo(0, 0);
  const row = (k, v) => `<div><dt>${escapeHtml(k)}</dt><dd>${v}</dd></div>`;
  app.innerHTML = `<div class="bk-wrap bk-done">
    ${bkStepsHtml(3, L, TK_STEPS(L))}
    <div class="bk-done-card ok">
      <div class="bk-done-ic">${BK_IC.check}</div>
      <h2>${L("구매가 완료되었습니다", "Your purchase is complete")}</h2>
      <span class="bk-badge ok">${L("결제 완료", "Paid")}</span>
      <div class="bk-done-code"><span>${L("주문번호", "Order No.")}</span><strong>${escapeHtml(order.order_no)}</strong></div>
      <p class="bk-done-note">${L("쿠폰이 발급되었습니다. 확인 메일을 보내 드렸습니다.", "Your coupons have been issued. A confirmation email has been sent.")}</p>
    </div>
    <dl class="bk-sum-dl bk-done-dl">
      ${row(L("티켓", "Tickets"), order.items.map((x) => `<span class="bk-tk">${BK_IC.ticket()} ${escapeHtml([x.product_name, ticketLevelLabel(x.level, x.level_name, L)].filter(Boolean).join(" · "))} × ${x.qty}</span>`).join("<br>"))}
      ${row(L("구매자", "Buyer"), `${escapeHtml(order.buyer.name)}<br><span class="sub">${escapeHtml(order.buyer.email)}</span>`)}
      ${row(L("결제 금액", "Paid"), `<strong>${formatWon(order.total)}</strong>`)}
    </dl>
    <div class="bk-done-coupons">
      <div class="bk-price-h">${L("발급된 쿠폰", "Issued coupons")} (${issued.length})</div>
      ${issued.map((c) => `<div class="bk-cp-row"><span class="mono">${escapeHtml(c.coupon_no)}</span><span>${escapeHtml(c.coupon_name)}</span><span class="sub">${escapeHtml(fmtYMDw(c.use_start_date))} ~ ${escapeHtml(fmtYMDw(c.use_end_date))}</span></div>`).join("")}
      <p class="sub">${L("쿠폰(바코드)은 나의 예약 상세에서 볼 수 있습니다.", "Your coupons (barcodes) are in My Bookings.")}</p>
    </div>
    <div class="bk-done-actions">
      <a href="#/mypage" class="d-btn-primary btn-m">${L("예약 확인", "View booking")}</a>
      <a href="#/" class="d-btn-outline btn-m">${L("홈으로", "Home")}</a>
    </div>
  </div>`;
}

/* ═══ 로그인 · 회원가입 · 비밀번호 찾기 (PO 11-30 · 개발환경 /sign-in · /forgot-password 구성 + 새 디자인 규격) ═══
 *  ① 이메일 → 기존 회원 = ④ 비밀번호(아래 「Forgot the password」) / 새 회원 = ② 인증번호 6칸 → ③ 프로필 입력(이름·미들·성·국적·비밀번호·확인) → 가입·로그인
 *  ⑤ 비밀번호 찾기 = EMAIL → CODE → PASSWORD 3단계
 *  - 「New to HIGH1? Sign up」 없음(이메일 한 칸으로 로그인·가입 함께 · PO) · 개발환경 오타 2곳은 바른 문구로(「to sign in」 「code in」)
 *  - 휴대폰 번호는 가입에서 받지 않음 — 마이페이지 프로필에서(선택) · 프로토타입: 인증번호는 아무 6자리 숫자 */
const LG_RESEND_SEC = 180;
function lgCodeBoxesHtml() { return `<div class="lg2-code">${[0, 1, 2, 3, 4, 5].map((i) => `<input class="lg2-cbox" inputmode="numeric" maxlength="1" aria-label="digit ${i + 1}" data-i="${i}">`).join("")}</div>`; }
function lgWireCodeBoxes(root, onChange) {
  const boxes = [...root.querySelectorAll(".lg2-cbox")];
  const val = () => boxes.map((b) => b.value).join("");
  boxes.forEach((b, i) => {
    b.addEventListener("input", () => { b.value = b.value.replace(/\D/g, "").slice(-1); if (b.value && boxes[i + 1]) boxes[i + 1].focus(); onChange(val()); });
    b.addEventListener("keydown", (e) => { if (e.key === "Backspace" && !b.value && boxes[i - 1]) { boxes[i - 1].focus(); boxes[i - 1].value = ""; onChange(val()); } });
    b.addEventListener("paste", (e) => { const t = ((e.clipboardData || window.clipboardData).getData("text") || "").replace(/\D/g, "").slice(0, 6); if (!t) return; e.preventDefault(); t.split("").forEach((c, k) => { if (boxes[k]) boxes[k].value = c; }); (boxes[Math.min(t.length, 5)]).focus(); onChange(val()); });
  });
  return val;
}
function renderLogin(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const a = uiState.auth || (uiState.auth = { step: "email", email: DEMO_LOGIN.email, isNew: false, next: "", err: "" });
  if (window.__lgTimer) { clearInterval(window.__lgTimer); window.__lgTimer = null; }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const enRe = /^[A-Za-z][A-Za-z\s'-]*$/;
  const terms = `<p class="lg2-terms">${L(`로그인 또는 가입하면 high1.com ${bkTermLink("tos", "이용약관")} 및 ${bkTermLink("privacy", "개인정보처리방침")}에 동의한 것으로 봅니다.`, `By signing in or registering, you are deemed to have agreed to the high1.com ${bkTermLink("tos", "Terms of Service")} and ${bkTermLink("privacy", "Privacy Policy")}.`)}</p>`;
  // 단계 표시 (PO 11-30 A안) — 첫 화면(이메일)은 없음(기존·새 회원을 아직 모름) · 이후 화면 맨 위
  const STEP_IN = [L("이메일", "Email"), L("비밀번호", "Password")];
  const STEP_UP = [L("이메일", "Email"), L("인증", "Verify"), L("프로필", "Profile")];
  const page = (inner, steps) => `<div class="lg2-wrap">${steps ? `<div class="lg2-steps">${steps}</div>` : ""}<div class="lg2-card">${inner}</div></div>`;
  const backLink = `<div class="lg2-links"><a href="javascript:void(0)" class="js-lg-back">${L("로그인으로 돌아가기", "Back to sign-in")}</a></div>`;
  const okMsg = a.msg ? `<div class="lg2-ok">${escapeHtml(a.msg)}</div>` : "";
  const toEmail = () => { Object.assign(a, { step: "email", err: "", msg: "", f: null }); render(); };
  const after = () => { bkWireTerms(app); app.querySelectorAll(".js-lg-back").forEach((x) => x.addEventListener("click", toEmail)); window.scrollTo(0, 0); };

  /* ② 인증번호 (새 회원) */
  if (a.step === "verify") {
    if (!a.sentAt) a.sentAt = Date.now();
    app.innerHTML = page(`
      <h1 class="lg2-title">${L("이메일 주소를 인증해 주세요", "Verify your email address to sign in")}</h1>
      <p class="lg2-sub">${L(`${escapeHtml(a.email)} 으로 인증번호를 보냈습니다. 인증번호를 입력해 주세요.`, `We sent a verification code to <b>${escapeHtml(a.email)}</b>. Enter this code to continue.`)}</p>
      <label class="bk-label">${L("인증번호", "Verification code")}${REQ}</label>
      ${lgCodeBoxesHtml()}
      <div class="lg2-info">${L("사용할 수 있는 이메일이면 인증번호가 발송됩니다.", "If this email can be used, a verification code has been sent.")}</div>
      <p class="lg2-proto">${L("프로토타입: 아무 6자리 숫자나 입력하면 통과합니다.", "Prototype: enter any 6 digits.")}</p>
      <button id="lg_verify" class="d-btn-primary btn-m lg2-btn" disabled>${L("이메일 인증", "Verify email")}</button>
      <p class="lg2-resend" id="lg_resend_t"></p>
      <div class="lg2-links two"><a href="javascript:void(0)" class="js-lg-back">${L("로그인으로 돌아가기", "Back to sign-in")}</a><button type="button" id="lg_resend" class="lg2-linkbtn" disabled>${L("인증번호 다시 받기", "Request new code")}</button></div>
      ${terms}`, bkStepsHtml(2, L, STEP_UP));
    const btn = app.querySelector("#lg_verify");
    const getCode = lgWireCodeBoxes(app, (v) => { btn.disabled = !/^\d{6}$/.test(v); });
    const tick = () => {
      const left = Math.max(0, LG_RESEND_SEC - Math.floor((Date.now() - a.sentAt) / 1000));
      const t = app.querySelector("#lg_resend_t"); if (!t) { clearInterval(window.__lgTimer); return; }
      t.textContent = left > 0 ? L(`메일이 오지 않았나요? 스팸함을 확인하거나 ${left}초 후 인증번호를 다시 요청하세요.`, `Didn't get an email? Check your spam folder or request another code in ${left} seconds.`) : L("메일이 오지 않았나요? 스팸함을 확인하거나 인증번호를 다시 요청하세요.", "Didn't get an email? Check your spam folder or request another code.");
      app.querySelector("#lg_resend").disabled = left > 0;
    };
    tick(); window.__lgTimer = setInterval(tick, 1000);
    app.querySelector("#lg_resend").addEventListener("click", () => { a.sentAt = Date.now(); tick(); });
    btn.addEventListener("click", () => { if (!/^\d{6}$/.test(getCode())) return; Object.assign(a, { step: "profile", err: "", sentAt: 0 }); render(); });
    after(); app.querySelector(".lg2-cbox").focus();
    return;
  }

  /* ③ 프로필 입력 (새 회원) — 개발환경 항목 그대로 */
  if (a.step === "profile") {
    const f = a.f || (a.f = { first: "", middle: "", last: "", nat: "" });
    const natOpts = `<option value="">${L("선택", "Select")}</option>` + NATIONALITIES.map((n) => `<option value="${escapeHtml(n)}" ${f.nat === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");
    const ph = L("영문만 입력", "Use only English letters");
    app.innerHTML = page(`
      <h1 class="lg2-title">${L("비밀번호 설정", "Enter your password")}</h1>
      <p class="lg2-sub">${L("비밀번호를 정하고 이름과 국적을 입력해 주세요.", "Set a password and enter your name and nationality.")}</p>
      <label class="bk-label">${L("이메일", "Email")}${REQ}</label>
      <input class="bk-input lg2-ro" value="${escapeHtml(a.email)}" readonly>
      <label class="bk-label">${L("이름 (First name)", "First name")}${REQ}</label><input id="lg_first" class="bk-input" placeholder="${ph}" value="${escapeHtml(f.first)}">
      <label class="bk-label">${L("미들네임", "Middle name")}</label><input id="lg_middle" class="bk-input" placeholder="${ph}" value="${escapeHtml(f.middle)}">
      <label class="bk-label">${L("성 (Last name)", "Last name")}${REQ}</label><input id="lg_last" class="bk-input" placeholder="${ph}" value="${escapeHtml(f.last)}">
      <label class="bk-label">${L("국적", "Nationality")}${REQ}</label><select id="lg_nat" class="bk-input bk-select">${natOpts}</select>
      <label class="bk-label">${L("비밀번호", "Password")}${REQ}</label><input id="lg_pw" class="bk-input" type="password" placeholder="${L("비밀번호", "Password")}" autocomplete="new-password">
      <p class="bk-help">${L("안전을 위해 8자 이상으로 정해 주세요.", "Please use at least 8 characters for a safer password.")}</p>
      <p class="bk-help">${L("약 10분 안에 가입을 마쳐 주세요.", "Complete registration within about 10 minutes.")}</p>
      <label class="bk-label">${L("비밀번호 확인", "Confirm password")}${REQ}</label><input id="lg_pw2" class="bk-input" type="password" placeholder="${L("비밀번호 확인", "Confirm password")}" autocomplete="new-password">
      <p class="bk-err" id="lg_err" style="display:none"></p>
      <button id="lg_reg" class="d-btn-primary btn-m lg2-btn">${L("가입하고 로그인", "Register and sign in")}</button>
      ${backLink}
      ${terms}`, bkStepsHtml(3, L, STEP_UP));
    const v = (id) => ((app.querySelector("#" + id) || {}).value || "").trim();
    const pwOk = () => (app.querySelector("#lg_pw").value || "").length >= 8;
    bkWireReady(app, "#lg_reg", () => enRe.test(v("lg_first")) && enRe.test(v("lg_last")) && (!v("lg_middle") || enRe.test(v("lg_middle"))) && !!v("lg_nat") && pwOk() && app.querySelector("#lg_pw").value === app.querySelector("#lg_pw2").value);
    app.querySelector("#lg_reg").addEventListener("click", () => {
      Object.assign(f, { first: v("lg_first"), middle: v("lg_middle"), last: v("lg_last"), nat: v("lg_nat") });
      const pw = app.querySelector("#lg_pw").value || "", pw2 = app.querySelector("#lg_pw2").value || "";
      const bad = [];
      if (!enRe.test(f.first)) bad.push(["lg_first", L("이름을 영문으로 입력하세요.", "Enter your first name in English letters.")]);
      if (f.middle && !enRe.test(f.middle)) bad.push(["lg_middle", L("미들네임은 영문만 입력하세요.", "Use only English letters.")]);
      if (!enRe.test(f.last)) bad.push(["lg_last", L("성을 영문으로 입력하세요.", "Enter your last name in English letters.")]);
      if (!f.nat) bad.push(["lg_nat", L("국적을 선택하세요.", "Select your nationality.")]);
      if (pw.length < 8) bad.push(["lg_pw", L("비밀번호는 8자 이상이어야 합니다.", "Password must be at least 8 characters.")]);
      if (!pw2 || pw2 !== pw) bad.push(["lg_pw2", L("비밀번호가 일치하지 않습니다.", "Passwords do not match.")]);
      if (bkShowInvalid(app, bad, "#lg_err", L)) return;
      const members = loadMembers(); members.push({ email: a.email, password: pw }); saveMembers(members);
      saveProfile(a.email, Object.assign({}, loadProfile(a.email) || {}, { email: a.email, firstName: f.first.toUpperCase(), middleName: f.middle.toUpperCase(), lastName: f.last.toUpperCase(), nationality: f.nat, useAsDefault: true }));
      loginSuccess(a.email);
    });
    after();
    return;
  }

  /* ④ 비밀번호 (기존 회원) — 「Forgot the password」는 여기 (PO) */
  if (a.step === "password") {
    app.innerHTML = page(`
      <h1 class="lg2-title">${L("비밀번호 입력", "Enter your password")}</h1>
      <label class="bk-label">${L("이메일", "Email")}${REQ}</label>
      <input class="bk-input lg2-ro" value="${escapeHtml(a.email)}" readonly>
      <label class="bk-label">${L("비밀번호", "Password")}${REQ}</label>
      <input id="lg_pw" class="bk-input" type="password" placeholder="${L("비밀번호", "Password")}" autocomplete="current-password" value="${a.email === DEMO_LOGIN.email ? DEMO_LOGIN.password : ""}">
      <div class="lg2-forgot"><a href="javascript:void(0)" class="js-lg-forgot">${L("비밀번호를 잊으셨나요?", "Forgot the password?")}</a></div>
      ${a.email === DEMO_LOGIN.email ? `<p class="lg2-proto">${L("데모 계정 비밀번호가 입력되어 있습니다.", "Demo account password is pre-filled.")}</p>` : ""}
      ${okMsg}
      <p class="bk-err" id="lg_err" style="${a.err ? "" : "display:none"}">${escapeHtml(a.err || "")}</p>
      <button id="lg_submit" class="d-btn-primary btn-m lg2-btn">${L("로그인", "Sign in")}</button>
      ${backLink}
      ${terms}`, bkStepsHtml(2, L, STEP_IN));
    app.querySelector("#lg_submit").addEventListener("click", () => {
      const pw = app.querySelector("#lg_pw").value || "";
      const m = findMember(a.email);
      if (!pw) { bkShowInvalid(app, [["lg_pw", L("비밀번호를 입력하세요.", "Enter your password.")]], "#lg_err", L); return; }
      if (m && m.password && m.password !== pw) { bkShowInvalid(app, [["lg_pw", L("비밀번호가 일치하지 않습니다.", "Incorrect password.")]], "#lg_err", L); return; }
      a.msg = ""; loginSuccess(a.email);
    });
    app.querySelector("#lg_pw").addEventListener("keydown", (e) => { if (e.key === "Enter") app.querySelector("#lg_submit").click(); });
    app.querySelector(".js-lg-forgot").addEventListener("click", () => { Object.assign(a, { step: "forgot", fstep: "email", femail: a.email, err: "", msg: "" }); render(); });
    after();
    return;
  }

  /* ⑤ 비밀번호 찾기 — EMAIL → CODE → PASSWORD (개발환경 /forgot-password 구성) */
  if (a.step === "forgot") {
    const fs = a.fstep || "email";
    const fsteps = bkStepsHtml(fs === "email" ? 1 : fs === "code" ? 2 : 3, L, [L("이메일", "Email"), L("코드", "Code"), L("새 비밀번호", "Password")]);
    let body = "";
    if (fs === "email") body = `<label class="bk-label">${L("이메일", "Email")}${REQ}</label><input id="fp_email" class="bk-input" type="email" placeholder="${L("이메일 주소", "E-mail address")}" value="${escapeHtml(a.femail || "")}">
        <p class="bk-help">${L("가입된 이메일이면 6자리 코드를 보내 드립니다.", "We'll send a 6-digit code if this email is registered.")}</p>
        <p class="bk-err" id="fp_err" style="display:none"></p>
        <button id="fp_go" class="d-btn-primary btn-m lg2-btn">${L("이메일로 계속하기", "Continue with email")}</button>`;
    else if (fs === "code") body = `<p class="lg2-sub">${L(`${escapeHtml(a.femail)} 으로 보낸 6자리 코드를 입력해 주세요.`, `Enter the 6-digit code we sent to <b>${escapeHtml(a.femail)}</b>.`)}</p>
        <label class="bk-label">${L("인증번호", "Verification code")}${REQ}</label>${lgCodeBoxesHtml()}
        <p class="lg2-proto">${L("프로토타입: 아무 6자리 숫자나 입력하면 통과합니다.", "Prototype: enter any 6 digits.")}</p>
        <button id="fp_go" class="d-btn-primary btn-m lg2-btn" disabled>${L("코드 확인", "Verify code")}</button>`;
    else body = `<label class="bk-label">${L("새 비밀번호", "New password")}${REQ}</label><input id="fp_pw" class="bk-input" type="password" autocomplete="new-password">
        <p class="bk-help">${L("안전을 위해 8자 이상으로 정해 주세요.", "Please use at least 8 characters for a safer password.")}</p>
        <label class="bk-label">${L("새 비밀번호 확인", "Confirm new password")}${REQ}</label><input id="fp_pw2" class="bk-input" type="password" autocomplete="new-password">
        <p class="bk-err" id="fp_err" style="display:none"></p>
        <button id="fp_go" class="d-btn-primary btn-m lg2-btn">${L("비밀번호 재설정", "Reset password")}</button>`;
    app.innerHTML = `<div class="lg2-wrap fp">
      <div class="lg2-steps">${fsteps}</div>
      <div class="lg2-fp-head"><span class="lg2-kicker">HIGH1 RESORT</span><h1>${L("계정 접근 복구", "Recover access to your account")}</h1><p>${L("이메일 인증으로 새 비밀번호를 설정합니다.", "Use email verification to set a new password for your account.")}</p></div>
      <div class="lg2-card"><h2 class="lg2-title sm">${L("비밀번호 재설정", "Reset password")}</h2><p class="lg2-sub">${L("새 비밀번호를 만들기 전에 이메일을 인증해 주세요.", "Verify your email before creating a new password.")}</p>
        ${body}
        <div class="lg2-links">${L("비밀번호가 기억나셨나요?", "Remember your password?")} <a href="javascript:void(0)" class="js-lg-back"><b>${L("로그인", "Sign in")}</b></a></div>
      </div></div>`;
    const go = app.querySelector("#fp_go");
    if (fs === "email") {
      go.addEventListener("click", () => { const e = (app.querySelector("#fp_email").value || "").trim(); if (bkShowInvalid(app, emailRe.test(e) ? [] : [["fp_email", L("올바른 이메일을 입력하세요.", "Enter a valid email.")]], "#fp_err", L)) return; Object.assign(a, { femail: e, fstep: "code" }); render(); });
    } else if (fs === "code") {
      const getCode = lgWireCodeBoxes(app, (v) => { go.disabled = !/^\d{6}$/.test(v); });
      go.addEventListener("click", () => { if (/^\d{6}$/.test(getCode())) { a.fstep = "password"; render(); } });
      app.querySelector(".lg2-cbox").focus();
    } else {
      go.addEventListener("click", () => {
        const pw = app.querySelector("#fp_pw").value || "", pw2 = app.querySelector("#fp_pw2").value || "";
        const bad = []; if (pw.length < 8) bad.push(["fp_pw", L("비밀번호는 8자 이상이어야 합니다.", "Password must be at least 8 characters.")]); if (!pw2 || pw2 !== pw) bad.push(["fp_pw2", L("비밀번호가 일치하지 않습니다.", "Passwords do not match.")]);
        if (bkShowInvalid(app, bad, "#fp_err", L)) return;
        const ms = loadMembers(); const m = ms.find((x) => String(x.email || "").toLowerCase() === String(a.femail).toLowerCase()); if (m) { m.password = pw; saveMembers(ms); }
        Object.assign(a, { step: "password", email: a.femail, isNew: false, fstep: "email", msg: L("비밀번호를 다시 설정했습니다. 새 비밀번호로 로그인해 주세요.", "Your password has been reset. Please sign in with your new password.") }); render();
      });
    }
    after();
    return;
  }

  /* ① 이메일 */
  app.innerHTML = page(`
    <h1 class="lg2-title">${L("로그인 또는 새 계정 만들기", "Sign in or create a new account")}</h1>
    <p class="lg2-sub">${L("High1.com 계정으로 로그인해 서비스를 이용할 수 있습니다.", "You can sign in using your High1.com account to access our services.")}</p>
    <label class="bk-label">${L("이메일", "Email")}${REQ}</label>
    <input id="lg_email" class="bk-input" type="email" value="${escapeHtml(a.email)}" placeholder="${L("이메일 주소", "E-mail address")}" autocomplete="email">
    <p class="bk-err" id="lg_err" style="display:none"></p>
    <button id="lg_continue" class="d-btn-primary btn-m lg2-btn">${L("이메일로 계속하기", "Continue with email")}</button>
    ${terms}`);
  const go = () => {
    const email = (app.querySelector("#lg_email").value || "").trim();
    if (bkShowInvalid(app, emailRe.test(email) ? [] : [["lg_email", L("올바른 이메일을 입력하세요.", "Enter a valid email.")]], "#lg_err", L)) return;
    Object.assign(a, { email, err: "", msg: "", isNew: !findMember(email), f: null, sentAt: 0 });
    a.step = a.isNew ? "verify" : "password";
    render();
  };
  app.querySelector("#lg_continue").addEventListener("click", go);
  app.querySelector("#lg_email").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  after();
}

function loginSuccess(email) {
  if (window.__lgTimer) { clearInterval(window.__lgTimer); window.__lgTimer = null; }
  setSession(email);
  const next = (uiState.auth && uiState.auth.next) || "#/";
  uiState.auth = { step: "email", email: DEMO_LOGIN.email, isNew: false, next: "", err: "" };
  location.hash = next && next !== "#/login" ? next : "#/";
  render();
}

/** GNB 상태 반영 — 비로그인 = Sign in만 · 로그인 = My page만 (PO 11-27) */
function renderAuthGnb() {
  const u = currentUser();
  const btn = document.getElementById("signinBtn");
  if (btn) btn.style.display = u ? "none" : "";           // 로그인 완료 시 버튼 미노출
  const my = document.getElementById("myNav");
  if (my) my.style.display = u ? "" : "none";             // 비로그인 시 My page 숨김
  const logoutItem = document.getElementById("myLogout");
  if (logoutItem) logoutItem.style.display = u ? "" : "none"; // Log out은 로그인 시만 (""= 다른 줄과 같은 모양 · 11-27 겹침 수정)
  ["signinBtnM", "signinBtnD"].forEach((id) => { const b = document.getElementById(id); if (b) b.style.display = u ? "none" : ""; }); // 모바일 상단 · 메뉴판 맨 위
  const lo = document.getElementById("logoutBtnD"); if (lo) lo.style.display = u ? "" : "none"; // 모바일 메뉴판 맨 아래 Log out (PO 11-27)
}

/* ═══════════════════ 숙소 예약 흐름 (프런트) — 로그인 필수 ═══════════════════ */
const NATIONALITIES = ["Korea", "China", "Japan", "United States", "Taiwan", "Hong Kong", "Singapore", "Thailand", "Vietnam", "Philippines", "Malaysia", "Indonesia", "Other"];
const PHONE_CCS = ["+82", "+86", "+81", "+886", "+852", "+65", "+66", "+84", "+63", "+60", "+62", "+1", "+44"];
const RESV_HOLD_MINUTES = 10;

/* 회원 프로필(이메일별) */
function loadProfiles() { return ldJson(STORAGE_PROFILE, {}); }
function loadProfile(email) { const all = loadProfiles(); return (email && all[email]) || null; }
function saveProfile(email, p) { const all = loadProfiles(); all[email] = p; localStorage.setItem(STORAGE_PROFILE, JSON.stringify(all)); }
/** 투숙자 전체 이름 (First Middle Last) */
function guestFullName(g) { return [g && g.firstName, g && g.middleName, g && g.lastName].filter(Boolean).join(" "); }

/** 예약 컨텍스트(상품/객실/숙소/요금/취소정책) 계산 */
function bookingContext(b) {
  if (!b || !b.productId) return null;
  const products = loadJson(STORAGE_PRODUCTS, []);
  const rooms    = loadJson(STORAGE_ROOMS, []);
  const places   = loadJson(STORAGE_PLACES, []);
  const product  = products.find((p) => p.id === b.productId);
  if (!product) return null;
  const room  = rooms.find((r) => r.id === product.room_id) || null;
  const place = room ? places.find((pl) => pl.id === room.place_id) : null;
  const ev = evaluateProductForStay(product, b.ci, b.co);
  let deposit = 0; // 입금가(원가) 합계 — 판매가와 별도 집계
  for (const ymd of (ev.nights || [])) {
    const row = inventoryRow(product, ymd);
    if (row) deposit += Math.max(0, parseInt(String(row.price).replace(/\D/g, ""), 10) || 0);
  }
  // 패키지 — 고른 티켓(b.pkgQty: { 결합티켓 idx: 장수 })
  let pkg = null;
  if (isPkgProduct(product)) {
    const opts = pkgOptionsF(product, b.ci, b.co);
    const q = b.pkgQty || {};
    const lines = opts.filter((o) => (q[o.idx] || 0) > 0).map((o) => Object.assign({}, o, { qty: q[o.idx] }));
    pkg = { opts, lines, qty: lines.reduce((s, l) => s + l.qty, 0), sell: lines.reduce((s, l) => s + l.sell * l.qty, 0), deposit: lines.reduce((s, l) => s + l.deposit * l.qty, 0) };
  }
  return { product, room, place, ev, deposit, nights: (ev.nights || []).length, pkg, total: ev.totalPrice + (pkg ? pkg.sell : 0) };
}

/** 카드/[Select Room] → 예약 진입(날짜·재고 확인 + 로그인 필수 + 선택적 로딩) */
function startBooking(productId, opts) {
  const ci = uiState.searchDraft && uiState.searchDraft.ci;
  const co = uiState.searchDraft && uiState.searchDraft.co;
  if (!ci || !co) { uiAlert("체크인·체크아웃 날짜를 먼저 선택해 주세요."); return; }
  const pax = JSON.parse(JSON.stringify(normalizePax()));
  const b = { productId, ci, co, pax, guest: null, agree: false, holdUntil: null, result: null };
  const ctx = bookingContext(b);
  if (!ctx) { uiAlert("상품 정보를 찾을 수 없습니다."); return; }
  if (ctx.ev.state !== "ok") { uiAlert("현재 예약할 수 없는 상품입니다. (마감·재고·판매기간 확인)"); return; }
  if (isPkgProduct(ctx.product)) {
    if ((pax.rooms || []).length > 1) { uiAlert(uiState.lang === "en" ? "Packages can be booked for 1 room per reservation. Please set rooms to 1." : "패키지는 예약 1건에 객실 1개만 예약할 수 있습니다. 객실 수를 1로 바꿔 주세요."); return; }
    if (!ctx.pkg.opts.length) { uiAlert(uiState.lang === "en" ? "No tickets are available for this package." : "이 패키지에서 고를 수 있는 티켓이 없습니다."); return; }
    // 티켓은 객실 상세 팝업에서 고른다 (PO 11-26). 카드를 바로 누른 경우 등 티켓이 없으면 팝업을 연다
    const q = (opts && opts.pkgQty) || {};
    if (!Object.values(q).some((v) => v > 0)) { openRoomDetail(productId); return; }
    b.pkgQty = Object.assign({}, q);
  }
  uiState.booking = b;
  if (!requireLogin("#/booking")) return; // 미로그인 → 로그인 후 #/booking 복귀
  if (opts && opts.loading) {
    const L = (ko, en) => (uiState.lang === "en" ? en : ko);
    showLoadingOverlay(L("예약 페이지로 이동 중…", "Opening booking…"));
    setTimeout(() => { hideLoadingOverlay(); location.hash = "#/booking"; }, 1000);
  } else {
    location.hash = "#/booking";
  }
}

/** 예약 요약 카드 (booking / payment 공용 · 디자인 D안 · 11-27) */
const BK_IC = {
  ticket: () => gnbIco("ticket", 16),
  check: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#f3ebfc"/><path d="M18 28.5l6.5 6.5L38 21.5" stroke="#743ba3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  wait: `<svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#fff7ed"/><circle cx="28" cy="28" r="12" stroke="#c2410c" stroke-width="2.5"/><path d="M28 21v7l4.5 3" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  clock: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.1"/><path d="M10 6.5V10l2.5 1.7"/></svg>`,
  back: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.0833 5L7.08325 10L12.0833 15"/></svg>`,
};
function bkStepsHtml(cur, L, names) {
  names = names || [L("투숙자 정보", "Guest"), L("결제", "Payment"), L("완료", "Done")];
  const ck = `<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-5"/></svg>`;
  return `<ol class="bk-steps d">${names.map((n, i) => { const st = i + 1 < cur ? "done" : i + 1 === cur ? "on" : ""; return `<li class="${st}"><i>${st === "done" ? ck : i + 1}</i><span>${escapeHtml(n)}</span></li>`; }).join('<li class="bar" aria-hidden="true"></li>')}</ol>`;
}
function bkGuestText(pax, L) {
  const r = (pax && pax.rooms && pax.rooms[0]) || { adults: 2, children: 0 };
  return dGuestText({ adults: (pax.rooms || []).reduce((s, x) => s + (x.adults || 0), 0) || r.adults, children: (pax.rooms || []).reduce((s, x) => s + (x.children || 0), 0) }, L);
}
function bookingSummaryHtml(ctx, b, L) {
  const placeName = escapeHtml(ctx.place ? (localizeField(ctx.place, "place_name") || ctx.place.place_name || "") : "");
  const roomName = escapeHtml(ctx.room ? (localizeField(ctx.room, "room_name") || ctx.room.room_name || ctx.room.room_code || "") : "");
  const prodName = escapeHtml((uiState.lang === "zh" && ctx.product.name_zh) || (uiState.lang === "ko" && ctx.product.name_ko) || ctx.product.name_en || ctx.product.name || "");
  const img = (cardImagesF(ctx.product, ctx.room)[0] || {}).data_url || "";
  const pkg = !!ctx.pkg;
  const cancel = ctx.ev.cancelLine || "";
  return `<div class="bk-summary">
    ${img ? `<div class="bk-sum-img"><img src="${escapeHtml(img)}" alt=""></div>` : ""}
    <div class="bk-sum-body">
      <div class="d-ovl-row"><span class="d-ovl">${placeName}</span><span class="rec-kind ${pkg ? "pkg" : ""}">${escapeHtml(pkg ? L("패키지", "Package") : L("룸온리", "Room Only"))}</span></div>
      <div class="bk-sum-prod">${prodName}</div>
      <div class="bk-sum-room">${roomName}</div>
      <dl class="bk-sum-dl">
        <div><dt>${L("체크인", "Check-in")}</dt><dd>${escapeHtml(fmtYMDw(b.ci))}</dd></div>
        <div><dt>${L("체크아웃", "Check-out")}</dt><dd>${escapeHtml(fmtYMDw(b.co))}</dd></div>
        <div><dt>${L("숙박", "Nights")}</dt><dd>${escapeHtml(dNightsTxt(ctx.nights, L))}</dd></div>
        <div><dt>${L("인원", "Guests")}</dt><dd>${escapeHtml(bkGuestText(b.pax || {}, L))}</dd></div>
      </dl>
      <div class="bk-cancel ${ctx.ev.cancelFree ? "free" : "no"}">${escapeHtml(cancel || L("취소 및 환불불가", "Non-refundable"))}</div>
      <div class="bk-price">
        <div class="bk-price-h">${L("요금 상세", "Price details")}</div>
        <div class="bk-price-row"><span>${L("객실", "Room")} 1 × ${escapeHtml(dNightsTxt(ctx.nights, L))}</span><b>${formatWon(ctx.ev.totalPrice)}</b></div>
        ${pkg ? (ctx.pkg.lines.length ? ctx.pkg.lines.map((l) => `<div class="bk-price-row"><span>${BK_IC.ticket()} ${escapeHtml(pkgOptNameF(l, L))} × ${l.qty}<small>${L("사용기간", "Valid")} ${escapeHtml(fmtYMDw(l.spec.use_start_date) || "-")} ~ ${escapeHtml(fmtYMDw(l.spec.use_end_date) || "-")}</small></span><b>${formatWon(l.sell * l.qty)}</b></div>`).join("") : `<div class="bk-price-row muted"><span>${L("티켓을 1장 이상 골라 주세요", "Choose at least 1 ticket")}</span><b>—</b></div>`) : ""}
        <div class="bk-price-row"><span>${L("부가세", "VAT")}</span><b class="bk-vat">${L("포함", "Included")}</b></div>
        ${pkg ? `<div class="bk-pkg-note">${L("패키지 전체로만 취소할 수 있습니다. 티켓을 1장이라도 사용하면 취소할 수 없습니다.", "Cancellation applies to the whole package. It cannot be cancelled once any ticket is used.")}</div>` : ""}
      </div>
      <div class="bk-total"><span>${L("결제 금액", "Total")}</span><strong>${formatWon(ctx.total)}</strong></div>
    </div>
  </div>`;
}
/** 휴대폰 하단 고정 — 총액 + 다음 버튼 (PO 11-27 · 누르면 본문 버튼과 같은 동작) */
function bkMobileBarHtml(ctx, label, L) {
  // 환불불가 띠 (PO 11-30 · 휴대폰만) — 요약 상자의 빨간 「환불불가」 줄이 위로 스크롤되어 사라지면 하단 바 위에 붙음
  const nr = ctx.ev && !ctx.ev.cancelFree ? `<div class="bk-mbar-nr" aria-hidden="true">${escapeHtml(ctx.ev.cancelLine || L("취소 및 환불불가", "Non-refundable"))}</div>` : "";
  return `<div class="bk-mbar">${nr}<div class="bk-mbar-t"><span>${L("결제 금액", "Total")}</span><strong>${formatWon(ctx.total)}</strong></div><button type="button" class="d-btn-primary btn-m" data-mbar-go>${escapeHtml(label)}</button></div>`;
}

/** 예약 약관 팝업 원문 (context/약관/ · 영문·간체 원문 그대로 · 한국어 원문 없음 → 한국어 화면은 영문 표시) — PO 11-30 */
const BK_TERMS = {"tos": {"en": ["Terms of Service", "1. General\n\nWelcome to the High1 Resort Foreign Reservation Website (“Website”). By accessing or using this Website, you agree to these Terms of Service.\n\n2. Eligibility\n\n* This Website is exclusively for international (non-Korean) guests.\n* The Company reserves the right to request passport or identification for verification.\n* Reservations made by guests who do not meet the eligibility requirements may be cancelled.\n\n3. Reservation\n\n* Reservations are subject to room availability.\n* A reservation is confirmed only after full payment has been successfully processed and a confirmation email or voucher has been issued.\n* Guests are responsible for ensuring that all reservation information is accurate.\n\n4. Check-in & Check-out\n\n* Guests must present a valid passport and reservation confirmation upon check-in.\n* Standard check-in and check-out times are subject to the resort’s operating policy.\n* Early check-in and late check-out are subject to availability and may incur additional charges.\n\n5. Payment\n\n* All prices are shown in Korean Won (KRW) unless otherwise stated.\n* Taxes and service charges are included unless specified otherwise.\n* Additional charges incurred during the stay shall be paid at check-out.\n\n6. Guest Responsibilities\n\nGuests agree to:\n\n* Comply with all resort rules and regulations.\n* Respect other guests and resort property.\n* Be responsible for any damage caused during their stay.\n\n7. Limitation of Liability\n\nHigh1 Resort shall not be liable for:\n\n* Loss or damage caused by force majeure, including natural disasters.\n* Delays caused by weather, transportation disruption, or government restrictions.\n* Loss of personal belongings unless required by applicable law.\n\n8. Modification\n\nHigh1 Resort reserves the right to modify these Terms at any time. Updated Terms become effective immediately upon publication.\n\n9. Governing Law\n\nThese Terms shall be governed by the laws of the Republic of Korea."], "zh": ["服务条款", "1. 总则\n\n欢迎使用 High1 Resort 外国旅客预订网站（“本网站”）。访问或使用本网站，即表示您同意本服务条款。\n\n2. 使用资格\n\n* 本网站仅供国际旅客（非韩国籍旅客）使用。\n* 公司保留要求提供护照或身份证明文件以进行核验的权利。\n* 不符合使用资格要求的旅客所作预订可能会被取消。\n\n3. 预订\n\n* 所有预订均视客房供应情况而定。\n* 仅在全额付款成功处理且确认邮件或凭证已发出后，预订方视为确认。\n* 旅客有责任确保所有预订信息准确无误。\n\n4. 入住与退房\n\n* 旅客办理入住时须出示有效护照及预订确认信息。\n* 标准入住及退房时间以度假村运营政策为准。\n* 提前入住及延迟退房须视客房供应情况而定，并可能产生额外费用。\n\n5. 付款\n\n* 除非另有说明，所有价格均以韩元（KRW）显示。\n* 除非另有注明，税费及服务费均已包含在内。\n* 入住期间产生的额外费用应于退房时支付。\n\n6. 旅客责任\n\n旅客同意：\n\n* 遵守度假村的所有规则及规定。\n* 尊重其他旅客及度假村财产。\n* 对其入住期间造成的任何损坏承担责任。\n\n7. 责任限制\n\nHigh1 Resort 对以下事项不承担责任：\n\n* 因自然灾害等不可抗力造成的损失或损害。\n* 因天气、交通中断或政府限制导致的延误。\n* 个人物品遗失，但适用法律另有要求的除外。\n\n8. 修改\n\nHigh1 Resort 保留随时修改本条款的权利。更新后的条款自发布之日起立即生效。\n\n9. 适用法律\n\n本条款受大韩民国法律管辖。"]}, "privacy": {"en": ["Privacy Policy", "1. Personal Information Collected\n\nWe may collect:\n\n* Full Name\n* Nationality\n* Passport Number (if required)\n* Date of Birth\n* Email Address\n* Phone Number\n* Payment Information\n* Reservation Details\n\n2. Purpose of Collection\n\nYour personal information is collected to:\n\n* Process reservations\n* Verify guest identity\n* Provide customer support\n* Send reservation confirmations\n* Comply with applicable legal obligations\n* Improve our services\n\n3. Information Sharing\n\nYour information may be shared only with:\n\n* High1 Resort operating departments\n* Authorized payment processors\n* Government authorities where required by law\n\nWe do not sell or rent your personal information.\n\n4. Data Security\n\nWe implement reasonable administrative, technical, and physical safeguards to protect your personal information.\n\n5. Data Retention\n\nPersonal information is retained only for the period necessary to fulfill the purposes described above or as required by applicable law.\n\n6. Your Rights\n\nYou may request:\n\n* Access to your personal information\n* Correction of inaccurate information\n* Deletion of personal information where legally permitted\n* Withdrawal of consent where applicable\n\n7. Contact\n\nFor privacy-related inquiries, please contact:\n\nHigh1 Resort Customer Service\nTel: +82-1588-7789"], "zh": ["隐私政策", "1. 收集的个人信息\n\n我们可能会收集以下信息：\n\n* 姓名\n* 国籍\n* 护照号码（如有需要）\n* 出生日期\n* 电子邮箱地址\n* 电话号码\n* 付款信息\n* 预订详情\n\n2. 收集目的\n\n我们收集您的个人信息用于以下目的：\n\n* 处理预订\n* 核实旅客身份\n* 提供客户支持\n* 发送预订确认信息\n* 遵守适用的法律义务\n* 改进我们的服务\n\n3. 信息共享\n\n您的信息仅可能与以下对象共享：\n\n* High1 Resort 运营部门\n* 经授权的付款处理机构\n* 法律要求情况下的政府机关\n\n我们不会出售或出租您的个人信息。\n\n4. 数据安全\n\n我们采取合理的管理、技术及物理保护措施，以保护您的个人信息。\n\n5. 数据保留\n\n个人信息仅在实现上述目的所需期间内保留，或根据适用法律要求保留。\n\n6. 您的权利\n\n您可以请求：\n\n* 查阅您的个人信息\n* 更正不准确的信息\n* 在法律允许的范围内删除个人信息\n* 在适用情况下撤回同意\n\n7. 联系方式\n\n如有隐私相关咨询，请联系：\n\nHigh1 Resort 客户服务\n电话：+82-1588-7789"]}, "refund": {"en": ["Cancellation & Refund Policy", "Cancellation Policy\n\nReservations may be cancelled free of charge until 72 hours prior to 12:00 AM (00:00) on the scheduled check-in date, based on Korea Standard Time (KST, UTC+9).\n\nThe following cancellation policy applies to cancellations made within 72 hours prior to 12:00 AM (00:00 KST) on the scheduled check-in date.\n\nCancellation Timing   Cancellation Fee\nMore than 72 hours before 12:00 AM (00:00 KST) on the scheduled check-in date   Free Cancellation\nWithin 72 hours before 12:00 AM (00:00 KST) on the scheduled check-in date   100% of the reservation amount (Non-refundable)\nNo-show   100% of the reservation amount (Non-refundable)\n\nRefund Policy\n\nEligible refunds will be processed to the original payment method.\nProcessing time may vary depending on the payment provider or card issuer.\nNo refund will be provided for cancellations made within 72 hours prior to 12:00 AM (00:00 KST) on the scheduled check-in date or for no-shows.\n\nReservation Changes\n\nReservation changes are subject to room availability and applicable rate differences. Any change request made within 72 hours prior to 12:00 AM (00:00 KST) on the scheduled check-in date may be treated as a cancellation followed by a new reservation.\n\nForce Majeure\n\nIn the event of natural disasters, government restrictions, or other force majeure circumstances, High1 Resort reserves the right to review refund requests on a case-by-case basis in accordance with applicable laws and internal policies.\n\nImportant Notes\n\nAll cancellation deadlines are calculated based on 12:00 AM (00:00) on the scheduled check-in date in Korea Standard Time (KST, UTC+9), regardless of the guest’s local time zone.\nFree cancellation is available until 72 hours before 12:00 AM (00:00 KST) on the scheduled check-in date.\nCancellations made within this 72-hour period are non-refundable, and a cancellation fee equal to 100% of the reservation amount will apply.\nPromotional rates, special packages, or event products may be subject to separate cancellation policies, which will be specified on the respective product page.\nAdditional services purchased separately may be subject to different cancellation and refund conditions."], "zh": ["取消与退款政策", "取消政策\n\n旅客可在预定入住日期当天 12:00 AM（00:00）前 72 小时之前免费取消预订，时间以韩国标准时间（KST，UTC+9）为准。\n\n如在预定入住日期当天 12:00 AM（00:00 KST）前 72 小时内取消预订，将适用以下取消政策。\n\n取消时间   取消费用\n预定入住日期当天 12:00 AM（00:00 KST）前超过 72 小时   免费取消\n预定入住日期当天 12:00 AM（00:00 KST）前 72 小时内   预订金额的 100%（不可退款）\n未入住（No-show）   预订金额的 100%（不可退款）\n\n退款政策\n\n* 符合条件的退款将退回至原付款方式。\n* 处理时间可能因付款服务提供商或发卡机构而异。\n* 对于在预定入住日期当天 12:00 AM（00:00 KST）前 72 小时内取消的预订或未入住情形，恕不退款。\n\n预订变更\n\n预订变更须视客房供应情况及适用房价差额而定。任何在预定入住日期当天 12:00 AM（00:00 KST）前 72 小时内提出的变更请求，可能会被视为取消原预订并重新预订。\n\n不可抗力\n\n如发生自然灾害、政府限制或其他不可抗力情形，High1 Resort 保留根据适用法律及内部政策逐案审查退款请求的权利。\n\n重要说明\n\n* 所有取消期限均以预定入住日期当天 12:00 AM（00:00）的韩国标准时间（KST，UTC+9）为基准计算，不受旅客所在地时区影响。\n* 可在预定入住日期当天 12:00 AM（00:00 KST）前 72 小时之前免费取消。\n* 在该 72 小时期限内取消的预订不可退款，并将收取相当于预订金额 100% 的取消费用。\n* 促销房价、特别套餐或活动产品可能适用单独的取消政策，相关政策将在对应产品页面列明。\n* 单独购买的附加服务可能适用不同的取消及退款条件。"]}};
/** 필수 표시 — 필수 칸은 *만 · 선택 칸은 표시 없음 (PO 11-30 · 개발환경과 같게) */
const REQ = `<em class="bk-req" aria-hidden="true">*</em>`;
/** 약관 링크 — 누르면 팝업 (체크박스는 바뀌지 않음) · key: tos / privacy / refund / txn(준비 중) */
function bkTermLink(key, label) { return `<a href="javascript:void(0)" class="bk-term-link" data-bk-term="${key}">${label}</a>`; }
function bkTermsModal(key) {
  const lang = uiState.lang === "zh" ? "zh" : "en";
  const t = BK_TERMS[key];
  const title = t ? t[lang][0] : (uiState.lang === "ko" ? "거래 안내" : "Transaction notice");
  const body = t ? escapeHtml(t[lang][1]) : escapeHtml(uiState.lang === "ko" ? "문구 준비 중입니다. (원문 미확보 · 프로토타입)" : "This notice is being prepared. (Prototype — original text not yet received)");
  const el = document.createElement("div");
  el.className = "bk-terms-dim";
  el.innerHTML = `<div class="bk-terms" role="dialog" aria-modal="true"><div class="bk-terms-h"><h3>${escapeHtml(title)}</h3><button type="button" class="bk-terms-x" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div><div class="bk-terms-b">${body}</div></div>`;
  const close = () => { el.remove(); document.removeEventListener("keydown", esc); };
  const esc = (e) => { if (e.key === "Escape") close(); };
  el.addEventListener("click", (e) => { if (e.target === el || e.target.closest(".bk-terms-x")) close(); });
  document.addEventListener("keydown", esc);
  document.body.appendChild(el);
}
/** 입력 검사 표시 (PO 11-30) — 틀린 칸 전부 빨간 테두리(체크박스는 동의 줄 전체) · 첫 칸으로 화면 이동 · 고치면 그 칸 표시 해제
 *  bad = [[id, 문구]] · 한 칸만 틀리면 그 문구, 여러 칸이면 공통 문구. 틀린 칸이 있으면 true */
function bkShowInvalid(app, bad, errSel, L) {
  const errEl = app.querySelector(errSel);
  app.querySelectorAll(".bk-invalid").forEach((x) => x.classList.remove("bk-invalid"));
  if (!bad.length) { if (errEl) errEl.style.display = "none"; return false; }
  const els = bad.map(([id]) => { const el = app.querySelector("#" + id); return el && el.type === "checkbox" ? el.closest(".bk-agree") : el; }).filter(Boolean);
  els.forEach((el) => {
    el.classList.add("bk-invalid");
    const src = el.matches(".bk-agree") ? el.querySelector("input") : el;
    const clear = () => { el.classList.remove("bk-invalid"); if (!app.querySelector(".bk-invalid") && errEl) errEl.style.display = "none"; };
    src.addEventListener(src.type === "checkbox" || src.tagName === "SELECT" ? "change" : "input", clear, { once: true });
  });
  if (errEl) { errEl.textContent = bad.length === 1 ? bad[0][1] : L("빨간색으로 표시된 칸을 확인해 주세요.", "Please check the fields marked in red."); errEl.style.display = "block"; }
  els[0].scrollIntoView({ block: "center", behavior: "smooth" });
  return true;
}
/** 버튼 준비 표시 (PO 11-30) — 필수를 다 채우기 전엔 회색, 다 채우면 보라 · 회색이어도 눌림(누르면 틀린 칸 빨간 테두리) */
function bkWireReady(app, btnSel, isReady) {
  const btns = [app.querySelector(btnSel), app.querySelector("[data-mbar-go]")].filter(Boolean);
  const upd = () => { const on = isReady(); btns.forEach((b) => { b.classList.toggle("is-off", !on); b.setAttribute("aria-disabled", on ? "false" : "true"); }); };
  const main = app.querySelector(".bk-main") || app;
  if (main) { main.addEventListener("input", upd); main.addEventListener("change", upd); }
  upd();
}
/** 하단 바 환불불가 띠 켜고 끄기 — 요약 상자의 취소 줄 아래 끝이 화면 위로 지나가면 표시 */
function bkWireNrBand(app) {
  if (window.__bkNrScroll) window.removeEventListener("scroll", window.__bkNrScroll);
  const band = app.querySelector(".bk-mbar-nr"), line = app.querySelector(".bk-summary .bk-cancel");
  if (!band || !line) { window.__bkNrScroll = null; return; }
  const upd = () => { if (!document.body.contains(band)) { window.removeEventListener("scroll", upd); return; } band.classList.toggle("on", line.getBoundingClientRect().bottom < 0); };
  window.__bkNrScroll = upd;
  window.addEventListener("scroll", upd, { passive: true });
  upd();
}
function bkWireTerms(app) {
  app.querySelectorAll("[data-bk-term]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); bkTermsModal(a.dataset.bkTerm); }));
}
/** 1. 예약 (Who's staying) — 투숙자만 입력 */
function renderBooking(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  if (!requireLogin("#/booking")) return;
  const b = uiState.booking;
  const ctx = b && bookingContext(b);
  if (!ctx) { location.hash = "#/"; return; }
  if (ctx.ev.state !== "ok") { uiAlert(L("예약할 수 없는 상품입니다.", "This product is not bookable.")); location.hash = "#/"; return; }
  window.scrollTo(0, 0);
  const u = currentUser();
  // 프로필 기본 투숙객 정보 자동채움 (토글 ON) — 이미 입력 중이면 그 값 우선
  const prof = (u && loadProfile(u.email)) || null;
  const auto = (prof && prof.useAsDefault) ? prof : null;
  const g = b.guest || {
    nationality: (auto && auto.nationality) || "Korea",
    firstName: (auto && auto.firstName) || "",
    middleName: (auto && auto.middleName) || "",
    lastName: (auto && auto.lastName) || "",
    email: (auto && auto.email) || (u && u.email) || "",
    phoneCc: (auto && auto.phoneCc) || "+82",
    phone: (auto && auto.phone) || "",
  };
  const natOpts = NATIONALITIES.map((n) => `<option value="${escapeHtml(n)}" ${g.nationality === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");
  const ccOpts = PHONE_CCS.map((c) => `<option value="${escapeHtml(c)}" ${g.phoneCc === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("");
  const autoNote = auto ? `<div class="bk-autofill">✓ ${L("프로필의 기본 투숙객 정보를 불러왔습니다. 필요 시 수정하세요.", "Loaded default guest info from your profile. Edit if needed.")}</div>` : "";

  // 패키지 — 고른 티켓 확인만 (고르기는 객실 상세 팝업 · PO 11-26). [티켓 변경] = 팝업을 다시 열어 바꿈(투숙자 입력은 유지)
  const pkgPickHtml = ctx.pkg ? `
        <h2 class="bk-title">${L("선택한 티켓", "Your tickets")}</h2>
        <div class="pkg-chosen">${ctx.pkg.lines.map((l) => `<div class="pkg-chosen-row">
            <div><div class="pkg-pick-name">${BK_IC.ticket()} ${escapeHtml(pkgOptNameF(l, L))} × ${l.qty}</div><div class="pkg-pick-meta">${L("사용기간", "Valid")} ${escapeHtml(fmtYMDw(l.spec.use_start_date) || "-")} ~ ${escapeHtml(fmtYMDw(l.spec.use_end_date) || "-")}</div></div>
            <b>${formatWon(l.sell * l.qty)}</b>
          </div>`).join("")}</div>
        <button type="button" class="d-btn-outline bk-pkg-change" id="bk_pkg_change">${L("티켓 변경", "Change tickets")}</button>
        <p class="bk-note" style="margin-top:8px">${L("쿠폰 사용기간은 티켓마다 정해져 있습니다. 체크아웃 후에도 사용기간 안이면 쓸 수 있습니다.", "Each ticket has its own valid period. You can use it after check-out within that period.")}</p>
        <div class="bk-sep"></div>` : "";

  app.innerHTML = `<div class="bk-wrap">
    ${bkStepsHtml(1, L)}
    <div class="bk-grid">
      <div class="bk-main">
        ${pkgPickHtml}
        <h2 class="bk-title">${L("투숙자 정보", "Who's staying?")}</h2>
        <p class="bk-note">${L("투숙자 이름은 체크인 때 제시하는 유효한 신분증과 같아야 합니다.", "Guest names must match the valid ID which will be used at check-in.")}</p>
        ${autoNote}
        <label class="bk-label">${L("국적", "Nationality")}${REQ}</label>
        <select id="bk_nat" class="bk-input bk-select">${natOpts}</select>
        <div class="bk-row3">
          <div><label class="bk-label">${L("영문 이름 (First)", "First name")}${REQ}</label><input id="bk_first" class="bk-input" value="${escapeHtml(g.firstName)}" placeholder="GILDONG"></div>
          <div><label class="bk-label">${L("미들네임", "Middle name")}</label><input id="bk_middle" class="bk-input" value="${escapeHtml(g.middleName || "")}"></div>
          <div><label class="bk-label">${L("영문 성 (Last)", "Last name")}${REQ}</label><input id="bk_last" class="bk-input" value="${escapeHtml(g.lastName)}" placeholder="HONG"></div>
        </div>
        <label class="bk-label">${L("이메일", "Email")}${REQ}</label>
        <input id="bk_email" class="bk-input" type="email" value="${escapeHtml(g.email)}" placeholder="you@example.com">
        <p class="bk-help">${L("예약 확인 메일이 이 주소로 발송됩니다.", "Booking confirmation will be sent to this email.")}</p>
        <label class="bk-label">${L("휴대폰 번호", "Phone number")}${REQ}</label>
        <div class="bk-phone"><select id="bk_cc" class="bk-input bk-select bk-cc">${ccOpts}</select><input id="bk_phone" class="bk-input" inputmode="tel" value="${escapeHtml(g.phone)}" placeholder="10-0000-0000"></div>
        <label class="bk-agree"><input type="checkbox" id="bk_agree1" ${b.agree1 ? "checked" : ""}> <span>${L("여권은 현장(프런트 데스크 또는 매표소)에서 확인할 수 있습니다. 이 상품은 대한민국 여권 소지자는 이용할 수 없습니다. 예약 후 대한민국 국적으로 확인되면 환불되지 않습니다.", "Passports may be checked on-site (at the front desk or ticket office). This offer is not valid for South Korean passport holders. If a customer is confirmed to be a South Korean national after booking, no refund will be provided.")}</span></label>
        <label class="bk-agree"><input type="checkbox" id="bk_agree2" ${b.agree2 ? "checked" : ""}> <span>${L(`입력한 정보가 정확함을 확인합니다. ${bkTermLink("tos", "이용약관")} 및 ${bkTermLink("privacy", "개인정보처리방침")}을 읽고 동의합니다. ${bkTermLink("refund", "취소 및 환불 규정")}을 확인했습니다.`, `I confirm that the information I provided is accurate. I have read and agree to the ${bkTermLink("tos", "Terms of Service")} and ${bkTermLink("privacy", "Privacy Policy")}. I acknowledge the ${bkTermLink("refund", "Cancellation &amp; Refund Policy")}.`)}</span></label>
        <p class="bk-err" id="bk_err" style="display:none"></p>
        <button id="bk_next" class="d-btn-primary btn-m bk-btn">${L("결제하기", "Continue to payment")}</button>
      </div>
      <aside class="bk-side">${bookingSummaryHtml(ctx, b, L)}</aside>
    </div>
    ${bkMobileBarHtml(ctx, L("결제하기", "Continue"), L)}
  </div>`;
  app.querySelector("[data-mbar-go]")?.addEventListener("click", () => app.querySelector("#bk_next").click());
  bkWireTerms(app);
  bkWireNrBand(app);
  const v = (id) => ((app.querySelector("#" + id) || {}).value || "").trim();
  bkWireReady(app, "#bk_next", () => !!(v("bk_first") && v("bk_last") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("bk_email")) && v("bk_phone").replace(/\D/g, "").length >= 4
    && app.querySelector("#bk_agree1").checked && app.querySelector("#bk_agree2").checked && (!ctx.pkg || bookingContext(b).pkg.qty)));

  // [티켓 변경] — 지금까지 입력한 투숙자 정보를 남기고 팝업을 연다
  app.querySelector("#bk_pkg_change")?.addEventListener("click", () => {
    b.guest = Object.assign({}, b.guest || {}, {
      nationality: app.querySelector("#bk_nat").value, firstName: app.querySelector("#bk_first").value, middleName: app.querySelector("#bk_middle").value,
      lastName: app.querySelector("#bk_last").value, email: app.querySelector("#bk_email").value, phoneCc: app.querySelector("#bk_cc").value, phone: app.querySelector("#bk_phone").value,
    });
    b.agree1 = app.querySelector("#bk_agree1").checked; b.agree2 = app.querySelector("#bk_agree2").checked;
    openRoomDetail(b.productId, { pkgQty: b.pkgQty, fromBooking: true });
  });

  app.querySelector("#bk_next").addEventListener("click", () => {
    if (ctx.pkg) {
      const errP = app.querySelector("#bk_err");
      if (!bookingContext(b).pkg.qty) { errP.textContent = L("티켓을 1장 이상 골라 주세요.", "Choose at least 1 ticket."); errP.style.display = "block"; window.scrollTo(0, 0); return; }
    }
    const guest = {
      nationality: app.querySelector("#bk_nat").value,
      firstName: (app.querySelector("#bk_first").value || "").trim(),
      middleName: (app.querySelector("#bk_middle").value || "").trim(),
      lastName: (app.querySelector("#bk_last").value || "").trim(),
      email: (app.querySelector("#bk_email").value || "").trim(),
      phoneCc: app.querySelector("#bk_cc").value,
      phone: (app.querySelector("#bk_phone").value || "").trim(),
    };
    b.agree1 = app.querySelector("#bk_agree1").checked; b.agree2 = app.querySelector("#bk_agree2").checked;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guest.email);
    // 문제 칸 전부 빨간 테두리 (PO 11-30) — [칸 id, 한 칸만 틀렸을 때 문구]
    const bad = [];
    if (!guest.firstName) bad.push(["bk_first", L("영문 이름을 입력하세요.", "Enter your first name.")]);
    if (!guest.lastName) bad.push(["bk_last", L("영문 성을 입력하세요.", "Enter your last name.")]);
    if (!emailOk) bad.push(["bk_email", guest.email ? L("올바른 이메일을 입력하세요.", "Enter a valid email.") : L("이메일을 입력하세요.", "Enter your email.")]);
    if (guest.phone.replace(/\D/g, "").length < 4) bad.push(["bk_phone", L("휴대폰 번호를 입력하세요.", "Enter your phone number.")]);
    if (!b.agree1) bad.push(["bk_agree1", L("두 항목 모두 동의해 주세요.", "Please check both boxes to continue.")]);
    if (!b.agree2) bad.push(["bk_agree2", L("두 항목 모두 동의해 주세요.", "Please check both boxes to continue.")]);
    if (bkShowInvalid(app, bad, "#bk_err", L)) return;
    b.guest = guest;
    b.holdUntil = Date.now() + RESV_HOLD_MINUTES * 60 * 1000;
    location.hash = "#/payment";
  });
}

/** 2. 결제 (홀딩 타이머 + 카드정보 목업) */
function renderPayment(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  if (!requireLogin("#/payment")) return;
  const b = uiState.booking;
  const ctx = b && b.guest && bookingContext(b);
  if (!ctx) { location.hash = "#/"; return; }
  if (ctx.pkg && !ctx.pkg.qty) { location.hash = "#/booking"; return; } // 패키지: 티켓 1장 이상
  if (!b.holdUntil) b.holdUntil = Date.now() + RESV_HOLD_MINUTES * 60 * 1000;
  window.scrollTo(0, 0);

  app.innerHTML = `<div class="bk-wrap">
    ${bkStepsHtml(2, L)}
    <div class="bk-hold" id="bk_hold"></div>
    <div class="bk-grid">
      <div class="bk-main">
        <h2 class="bk-title">${L("결제", "Payment")}</h2>
        <div class="bk-note">${L("프로토타입입니다. 실제로 결제되지 않습니다 (PG 목업).", "Prototype only — no real charge (PG mock).")}</div>
        <label class="bk-label">${L("카드 번호", "Card number")}${REQ}</label>
        <input id="pay_card" class="bk-input" inputmode="numeric" placeholder="0000 0000 0000 0000" maxlength="19">
        <div class="bk-row2">
          <div><label class="bk-label">${L("유효기간", "Expiry")}${REQ}</label><input id="pay_exp" class="bk-input" placeholder="MM/YY" maxlength="5"></div>
          <div><label class="bk-label">CVC${REQ}</label><input id="pay_cvc" class="bk-input" inputmode="numeric" placeholder="000" maxlength="4"></div>
        </div>
        <label class="bk-label">${L("카드 소유자명", "Cardholder name")}${REQ}</label>
        <input id="pay_name" class="bk-input" placeholder="GILDONG HONG" value="${escapeHtml(guestFullName(b.guest))}">
        <label class="bk-agree"><input type="checkbox" id="pay_agree"> <span>${L(`아래 표시된 총액의 결제를 승인하며, 이 예약에 ${bkTermLink("txn", "거래 안내")}가 적용됨을 이해합니다.`, `I authorize payment of the total amount shown below and understand my booking is subject to the ${bkTermLink("txn", "transaction notice")}.`)}</span></label>
        <p class="bk-err" id="pay_err" style="display:none"></p>
        <button id="pay_do" class="d-btn-primary btn-m bk-btn">${L("결제하기", "Pay")} ${formatWon(ctx.total)}</button>
        <div class="bk-links"><a href="javascript:void(0)" id="pay_back">${BK_IC.back} ${L("투숙자 정보로", "Back to guest info")}</a></div>
      </div>
      <aside class="bk-side">${bookingSummaryHtml(ctx, b, L)}</aside>
    </div>
    ${bkMobileBarHtml(ctx, L("결제하기", "Pay"), L)}
  </div>`;
  app.querySelector("[data-mbar-go]")?.addEventListener("click", () => app.querySelector("#pay_do").click());
  bkWireTerms(app);
  bkWireNrBand(app);
  const pv = (id) => ((app.querySelector("#" + id) || {}).value || "").trim();
  bkWireReady(app, "#pay_do", () => pv("pay_card").replace(/\s/g, "").length >= 15 && /^\d{2}\/\d{2}$/.test(pv("pay_exp")) && pv("pay_cvc").length >= 3 && !!pv("pay_name") && app.querySelector("#pay_agree").checked);

  const holdEl = app.querySelector("#bk_hold");
  const tick = () => {
    const remain = Math.max(0, (b.holdUntil || 0) - Date.now());
    const mm = String(Math.floor(remain / 60000)).padStart(2, "0");
    const ss = String(Math.floor((remain % 60000) / 1000)).padStart(2, "0");
    if (holdEl) holdEl.innerHTML = `${BK_IC.clock}<span>${L("객실을 잡아 두었습니다. 남은 시간", "Your room is held for")} <strong>${mm}:${ss}</strong> · ${L("시간 안에 결제를 마쳐 주세요.", "Please complete payment within the time.")}</span>`;
    if (remain <= 0) {
      if (window.__holdTimer) { clearInterval(window.__holdTimer); window.__holdTimer = null; }
      uiAlert(L("홀딩 시간이 만료되어 예약이 해제되었습니다. 다시 시도해 주세요.", "Hold time expired. The reservation was released. Please try again."));
      uiState.booking = null;
      location.hash = "#/search";
    }
  };
  tick();
  window.__holdTimer = setInterval(tick, 1000);

  app.querySelector("#pay_card").addEventListener("input", (e) => {
    const v = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = v.replace(/(.{4})/g, "$1 ").trim();
  });
  app.querySelector("#pay_exp").addEventListener("input", (e) => {
    const v = e.target.value.replace(/\D/g, "").slice(0, 4);
    e.target.value = v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  });
  app.querySelector("#pay_back").addEventListener("click", () => { location.hash = "#/booking"; });
  app.querySelector("#pay_do").addEventListener("click", () => {
    const card = (app.querySelector("#pay_card").value || "").replace(/\s/g, "");
    const exp = app.querySelector("#pay_exp").value || "";
    const cvc = app.querySelector("#pay_cvc").value || "";
    const bad = [];
    if (card.length < 15) bad.push(["pay_card", L("카드 번호를 입력하세요.", "Enter a valid card number.")]);
    if (!/^\d{2}\/\d{2}$/.test(exp)) bad.push(["pay_exp", L("유효기간(MM/YY)을 입력하세요.", "Enter expiry (MM/YY).")]);
    if (cvc.length < 3) bad.push(["pay_cvc", L("CVC를 입력하세요.", "Enter CVC.")]);
    if (!(app.querySelector("#pay_name").value || "").trim()) bad.push(["pay_name", L("카드 소유자명을 입력하세요.", "Enter cardholder name.")]);
    if (!app.querySelector("#pay_agree").checked) bad.push(["pay_agree", L("결제 승인에 동의해 주세요.", "Please authorize the payment to continue.")]);
    if (bkShowInvalid(app, bad, "#pay_err", L)) return;
    if (window.__holdTimer) { clearInterval(window.__holdTimer); window.__holdTimer = null; }
    b.result = createReservation(b, ctx);
    location.hash = "#/booking-done";
  });
}

/** 예약 레코드 생성 (예약번호 BK-YYYYMMDD-NNNNN / 거래번호 TEST-xxxxxxxxxxxx) */
function createReservation(b, ctx) {
  const list = loadJson(STORAGE_RESV, []);
  const ymd = todayKstYmd().replace(/-/g, "");
  const seq = String(list.filter((r) => String(r.code || "").startsWith("BK-" + ymd)).length + 1).padStart(5, "0");
  const code = `BK-${ymd}-${seq}`;
  const hex = () => Math.floor(Math.random() * 16).toString(16).toUpperCase();
  const txnId = "TEST-" + Array.from({ length: 12 }, hex).join("");
  const pmsLinked = ctx.product.pms_linked === true;
  const rec = {
    code, txn_id: txnId,
    member_email: (currentUser() || {}).email || "",
    domain: "acc",
    place_name: ctx.place ? (ctx.place.place_name || "") : "",
    place_name_en: ctx.place ? (ctx.place.place_name_en || "") : "", place_name_zh: ctx.place ? (ctx.place.place_name_zh || "") : "",
    room_name: ctx.room ? (ctx.room.room_name || ctx.room.room_code || "") : "",
    room_name_en: ctx.room ? (ctx.room.room_name_en || "") : "", room_name_zh: ctx.room ? (ctx.room.room_name_zh || "") : "",
    room_image: (roomImages(ctx.room)[0] || {}).data_url || "",
    product_id: ctx.product.id,
    product_name: ctx.product.name_en || ctx.product.name || "",
    checkin: b.ci, checkout: b.co, nights: ctx.nights,
    pax: b.pax,
    guest: b.guest,
    amount_deposit: ctx.deposit,        // 입금가 합계(원가, 내부)
    amount_sell: ctx.ev.totalPrice,     // 판매가 합계(고객 청구)
    cancel_policy_type: ctx.product.cancel_policy_type || "NON_REFUNDABLE",
    cancel_free_days_before: ctx.product.cancel_free_days_before != null ? ctx.product.cancel_free_days_before : null,
    source_mode: pmsLinked ? "PMS" : "MANUAL",
    status: pmsLinked ? "CONFIRMED" : "PENDING",   // PMS 연동=확정 / 수기=대기
    created_at: new Date().toISOString(),
  };
  if (ctx.pkg) Object.assign(rec, pkgIssueOnBookingF(rec, ctx));
  list.push(rec);
  localStorage.setItem(STORAGE_RESV, JSON.stringify(list));
  return rec;
}

/** 패키지 예약 — 처리 순서(하이원 06-17 답변 Q2): ① 객실 예약(API 6) → 하이원 예약번호 ② 쿠폰 발급(하이원 12자리 체계) ③ 하이원에 쿠폰 등록(API 14 C) → 등록 확인(API 15)
 *  프로토타입은 실제 API를 부르지 않고 처리 이력만 남긴다. order_no·pkg_resv_code = 숙소 예약번호 */
function pkgIssueOnBookingF(rec, ctx) {
  const coupons = loadTicketCoupons();
  const now = rec.created_at;
  const rsvId = String(6000000 + Math.floor(Math.random() * 999999));
  const issued = [];
  ctx.pkg.lines.forEach((l) => {
    for (let i = 0; i < l.qty; i++) {
      const serial = coupons.filter((c) => c.coupon_id === l.it.coupon_id && c.level === l.it.level).length + issued.filter((x) => x.coupon_id === l.it.coupon_id && x.level === l.it.level).length + 1;
      issued.push({ id: "id_" + Math.random().toString(36).slice(2, 10), coupon_no: genCouponNo(l.it.coupon_id, l.it.level, serial),
        order_no: rec.code, pkg_resv_code: rec.code, source: "PACKAGE",
        product_id: l.tp.id, product_name: l.tp.name_en, coupon_id: l.it.coupon_id, level: l.it.level, level_name: l.spec.level_name, coupon_name: l.spec.coupon_name,
        deposit: l.deposit, sell: l.sell, status: "SOLD", use_start_date: l.spec.use_start_date, use_end_date: l.spec.use_end_date, created_at: now });
    }
  });
  coupons.push(...issued);
  saveTicketCoupons(coupons);
  const n = issued.length;
  return {
    product_type: "PACKAGE",
    pms_rsv_id: rsvId,
    amount_deposit: ctx.deposit + ctx.pkg.deposit,
    amount_sell: ctx.total,
    pkg_room_sell: ctx.ev.totalPrice,
    pkg_ticket_sell: ctx.pkg.sell,
    pkg_items: ctx.pkg.lines.map((l) => ({ ticket_product_id: l.tp.id, product_name: l.tp.name_en, coupon_id: l.it.coupon_id, level: l.it.level, level_name: l.spec.level_name, qty: l.qty, unit_sell: l.sell, unit_deposit: l.deposit })),
    pkg_api_log: [
      { dt: now, api: "API 6 객실 예약", detail: `룸온리 상품 코드로 예약 · PKG_YN=N [가정 — 하이원 확인 필요] → 하이원 예약번호 ${rsvId}`, ok: true },
      { dt: now, api: "쿠폰 발급", detail: `우리 시스템 · 하이원 12자리 체계 ${n}장`, ok: true },
      { dt: now, api: "API 14 쿠폰 등록(C)", detail: `RSV_ID ${rsvId}에 쿠폰 ${n}장 등록`, ok: true },
      { dt: now, api: "API 15 등록 조회", detail: `${n}장 모두 '발행'(CP012201) 확인 — API 14 응답에 쿠폰별 결과가 없어 조회로 확인`, ok: true },
    ],
  };
}

/** 3. 예약완료 (확정/대기 상태 + 예약번호) */
function renderBookingDone(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const b = uiState.booking;
  const rec = b && b.result;
  if (!rec) { location.hash = "#/"; return; }
  window.scrollTo(0, 0);
  const confirmed = rec.status === "CONFIRMED";
  const stateNote = confirmed
    ? L("예약이 확정되었습니다. 확인 메일을 보내 드렸습니다.", "Your reservation is confirmed. A confirmation email has been sent.")
    : L("수기 상품은 호텔 확인 후 확정됩니다. 확정 시 이메일로 안내드립니다.", "This is a manually managed product. It will be confirmed after the hotel checks availability. You'll be notified by email.");
  const guestName = escapeHtml(guestFullName(rec.guest));
  // 숙소·객실명 — 화면 언어로 (예전 기록은 상품에서 다시 찾음)
  const prod = loadJson(STORAGE_PRODUCTS, []).find((x) => x.id === rec.product_id);
  const room = prod && loadJson(STORAGE_ROOMS, []).find((x) => x.id === prod.room_id);
  const place = room && loadJson(STORAGE_PLACES, []).find((x) => x.id === room.place_id);
  const plName = (place && localizeField(place, "place_name")) || (uiState.lang === "en" && rec.place_name_en) || rec.place_name;
  const rmName = (room && localizeField(room, "room_name")) || (uiState.lang === "en" && rec.room_name_en) || rec.room_name;
  const prodName = (prod && ((uiState.lang === "zh" && prod.name_zh) || (uiState.lang === "ko" && prod.name_ko) || prod.name_en)) || rec.product_name;
  const row = (k, v) => `<div><dt>${escapeHtml(k)}</dt><dd>${v}</dd></div>`;
  app.innerHTML = `<div class="bk-wrap bk-done">
    ${bkStepsHtml(3, L)}
    <div class="bk-done-card ${confirmed ? "ok" : "wait"}">
      <div class="bk-done-ic">${confirmed ? BK_IC.check : BK_IC.wait}</div>
      <h2>${confirmed ? L("예약이 확정되었습니다", "Your booking is confirmed") : L("예약이 접수되었습니다", "Reservation received")}</h2>
      <span class="bk-badge ${confirmed ? "ok" : "wait"}">${confirmed ? L("예약 확정", "Confirmed") : L("예약 대기", "Pending")}</span>
      <div class="bk-done-code"><span>${L("예약번호", "Reservation No.")}</span><strong>${escapeHtml(rec.code)}</strong></div>
      <p class="bk-done-note">${stateNote}</p>
    </div>
    <dl class="bk-sum-dl bk-done-dl">
      ${row(L("숙소", "Stay"), escapeHtml(plName))}
      ${row(L("객실 · 상품", "Room · Product"), `${escapeHtml(rmName)}<br><span class="sub">${escapeHtml(prodName)}</span>`)}
      ${row(L("일정", "Dates"), `${escapeHtml(fmtYMDw(rec.checkin))} – ${escapeHtml(fmtYMDw(rec.checkout))}<br><span class="sub">${escapeHtml(dNightsTxt(rec.nights, L))}</span>`)}
      ${rec.product_type === "PACKAGE" ? row(L("티켓", "Tickets"), `${(rec.pkg_items || []).map((x) => `<span class="bk-tk">${BK_IC.ticket()} ${escapeHtml([x.product_name, ticketLevelLabel(x.level, x.level_name, L)].filter(Boolean).join(" · "))} × ${x.qty}</span>`).join("<br>")}<br><span class="sub">${L("쿠폰(바코드)은 나의 예약 상세에서 볼 수 있습니다.", "Your coupons (barcodes) are in My Bookings.")}</span>`) : ""}
      ${row(L("투숙자", "Guest"), `${guestName}<br><span class="sub">${escapeHtml(rec.guest.email)}</span>`)}
      ${row(L("결제 금액", "Paid"), `<strong>${formatWon(rec.amount_sell)}</strong><br><span class="sub mono">${escapeHtml(rec.txn_id)}</span>`)}
    </dl>
    <div class="bk-done-actions">
      <a href="javascript:void(0)" id="bk_my" class="d-btn-primary btn-m">${L("예약 확인", "View booking")}</a>
      <a href="#/" class="d-btn-outline btn-m">${L("홈으로", "Home")}</a>
    </div>
  </div>`;
  app.querySelector("#bk_my").addEventListener("click", () => {
    location.hash = "#/mypage";
  });
}

/* ═══════════════════ 마이페이지 (예약 통합 목록·상세·취소) — 로그인 필수 ═══════════════════ */
/** 고객센터 정보 (프로토타입 — 실제 값은 정책 확정 후 반영) */
const SUPPORT_INFO = { phone: "1588-7789", wa: "+82 10 3279 1687", email: "cs@high1global.com", hours_ko: "연중무휴 09:00 ~ 18:00", hours_en: "Daily 09:00 – 18:00" }; // wa·email = 라이브 마이페이지 고객센터와 같음(12-03 개발환경 확인)

function fmtDateTime(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso).slice(0, 16).replace("T", " ");
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function daysBetweenYmd(fromYmd, toYmd) {
  const ok = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s);
  if (!ok(fromYmd) || !ok(toYmd)) return null;
  const p = (s) => { const a = s.split("-"); return Date.UTC(+a[0], (+a[1]) - 1, +a[2]); };
  return Math.round((p(toYmd) - p(fromYmd)) / 86400000);
}
/** 체크인 D-day 뱃지 텍스트 (오늘 이후만) */
function checkinDdayLabel(checkin, L) {
  const dd = daysBetweenYmd(todayKstYmd(), checkin);
  if (dd == null || dd < 0) return "";
  return dd === 0 ? "D-DAY" : `D-${dd}`;
}
function paxSummary(pax, L) {
  const rooms = (pax && pax.rooms) || [];
  const a = rooms.reduce((s, r) => s + (r.adults || 0), 0);
  const c = rooms.reduce((s, r) => s + (r.children || 0), 0);
  return `${L("성인", "Adults")} ${a}${c ? ` · ${L("아동", "Children")} ${c}` : ""} · ${rooms.length} ${L("객실", "room")}`;
}
/** 예약 객실 이미지 (스냅샷 우선, 없으면 상품→객실 조회) */
function accResvImage(r) {
  if (r.room_image) return r.room_image;
  const p = loadJson(STORAGE_PRODUCTS, []).find((x) => x.id === r.product_id);
  if (!p) return "";
  const room = loadJson(STORAGE_ROOMS, []).find((x) => x.id === p.room_id);
  return (roomImages(room)[0] || {}).data_url || "";
}
/** 티켓 주문 썸네일 — 대표상품(items[0]) 썸네일 → 카테고리 히어로(S17) → No Image */
function ticketResvImage(o) {
  const pid = (o.items && o.items[0] && o.items[0].product_id) || "";
  const p = loadTicketProducts().find((x) => x.id === pid);
  let img = p ? ticketImg(p) : "";
  if (!img && p) { const cat = ticketCatByKo(p.category_1); img = ticketCatImgFront(cat); }
  return img || "";
}

/** 회원 예약(숙소+티켓) 통합 아이템 목록 */
function myBookingItems(email) {
  const today = todayKstYmd();
  const resv = loadJson(STORAGE_RESV, []).filter((r) => r.demo || r.demo_pkg || (r.member_email || "") === email); // demo_pkg = 패키지 예약 더미 (11-26)
  const orders = loadTicketOrders().filter((o) => o.demo || ((o.buyer && o.buyer.email) || "") === email);
  const coupons = loadTicketCoupons();
  const items = [];
  resv.forEach((r) => {
    const tab = r.status === "CANCELLED" ? "cancelled" : ((r.checkout && r.checkout >= today) ? "current" : "past");
    const rooms = (r.pax && r.pax.rooms) || [];
    const a = rooms.reduce((s, x) => s + (x.adults || 0), 0);
    const c = rooms.reduce((s, x) => s + (x.children || 0), 0);
    // 패키지도 탭은 숙소 기준(취소→Cancelled · 체크아웃 지나면 Past) — 쿠폰 잔여와 무관 (PO 11-25)
    const isPkg = r.product_type === "PACKAGE";
    items.push({ kind: "acc", id: r.code, tab, status: r.status, pkg: isPkg,
      pkgQty: isPkg ? pkgCouponsF(r.code).length : 0,
      title: r.place_name || "-", sub: `${r.room_name || ""} · ${r.product_name || ""}`,
      dateLabel: `${r.checkin} → ${r.checkout}`, amount: r.amount_sell, created: r.created_at || "",
      img: accResvImage(r), adults: a, children: c, roomCount: rooms.length, checkin: r.checkin });
  });
  orders.forEach((o) => {
    const ocs = coupons.filter((c) => c.order_no === o.order_no);
    // 탭 분류: 취소 쿠폰 제외 후 '사용 가능한 미사용 잔여' 기준
    const active = ocs.filter((c) => c.status !== "CANCELLED");
    const allCancelled = ocs.length > 0 && active.length === 0;
    const usable = active.some((c) => c.status === "SOLD" && (!c.use_end_date || c.use_end_date >= today));
    const tab = allCancelled ? "cancelled" : (usable ? "current" : "past");
    const first = (o.items && o.items[0]) || {};
    const nMore = (o.items ? o.items.length : 0) - 1;
    const more = nMore > 0 ? (uiState.lang === "en" ? ` +${nMore} more` : ` 외 ${nMore}종`) : "";
    items.push({ kind: "ticket", id: o.order_no, tab, status: o.status,
      title: (first.product_name || "티켓 주문") + more, sub: "",
      amount: o.total, created: o.created_at || "",
      img: ticketResvImage(o), qty: ocs.length, checkin: "" });
  });
  // 투어 예약(2026-09-30) — 회원 본인 예약만(데모 예약 제외). 탭: 취소·이관 = 취소 / 이용일 ≥ 오늘 = 예정 / 그 외 = 지난
  tourMyOrdersF(email).forEach((o) => {
    const c = tourOrderCtxF(o); const tab = ["CANCELLED", "TRANSFERRED"].includes(o.status) ? "cancelled" : (o.date >= today ? "current" : "past");
    const li = c.p && c.op ? tourVisibleOptionsF(c.p).indexOf(c.op) : -1;
    items.push({ kind: "tour", id: o.id, tab, status: o.status, typeBadge: tourTypeBadgeF(c.p), letter: li >= 0 ? String.fromCharCode(65 + li) : "", title: c.p ? tourTx(c.p, "name") : "Tour", sub: c.op ? tourTx(c.op, "name") : "",
      amount: o.total, created: o.created_at || "", img: (c.p && tourThumbF(c.p)) || "", qty: tourHeadsF(o), checkin: o.date, dateLabel: o.date,
      pickLabel: tourPickupLabelF(o, c.pick), qtyLabel: (o.qty || []).filter((q) => q.count > 0).map((q) => `${c.qn(q.qty_type)} ${q.count}`).join(" · ") });
  });
  items.sort((a, b) => (b.created || "").localeCompare(a.created || ""));
  return items;
}

/* ═══ 마이페이지 예약 목록·상세 — 디자인 3차 High1_MyBookings.html (PO 12-03) ═══
 * 기능·정책은 기존 그대로(숙소 취소 · 패키지 쿠폰 · 티켓 바코드·부분취소 · 투어 수량 취소·수정·일정표 · D-day · 정보 수정).
 * 모양만 시안대로 바꿈.
 * 목록 = 머리(MY PAGE · My bookings) → 상태 탭(개수) → 상품 칩 → 카드 2열(태블릿·모바일 1열)
 * 상세 = 왼쪽 상자(요약 → 상품 → 이용 정보 → 고객 정보 → 안내 → 고객센터 → 변경 이력) + 오른쪽(취소 규정 · 결제) */
const mbLoc = () => ({ ko: "ko-KR", zh: "zh-CN" }[uiState.lang] || "en-US");
function mbDateF(ymd, wd) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd || "")) return ymd || "-";
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(mbLoc(), { year: "numeric", month: "short", day: "numeric", ...(wd ? { weekday: "short" } : {}) });
}
function mbDtF(iso) {
  if (!iso) return "-"; const d = new Date(iso); if (isNaN(d.getTime())) return String(iso);
  const p = (n) => String(n).padStart(2, "0");
  return `${d.toLocaleDateString(mbLoc(), { year: "numeric", month: "short", day: "numeric" })}, ${p(d.getHours())}:${p(d.getMinutes())}`;
}
const MB_FI = (n) => SR_IC(n, "mb-fi");
const MB_CHEV = `<svg class="mb-ar" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.9165 5L12.9165 10L7.9165 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const MB_BACK = `<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.0835 5L7.0835 10L12.0835 15" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const mbSt = (cls, label) => `<span class="mb-st mb-${cls}">${escapeHtml(label)}</span>`;
function mbTy(kind, pkg) {
  const [l, i] = pkg ? [tourL("패키지", "Package", "套餐"), "fill_bed"] : ({ acc: [tourL("숙소", "Stay", "住宿"), "fill_bed"], ticket: [tourL("티켓", "Ticket", "门票"), "fill_ticket"], tour: [tourL("투어", "Tour", "行程"), "fill_bus"] }[kind]);
  return `<span class="mb-ty">${MB_FI(i)}${escapeHtml(l)}</span>`;
}
const mbKv = (rows) => `<ul class="mb-kv">${rows.filter(Boolean).map(([k, v, sub]) => `<li><span>${escapeHtml(k)}</span><b>${v}${sub ? `<small class="mb-sub">${escapeHtml(sub)}</small>` : ""}</b></li>`).join("")}</ul>`;
const mbNote = (t) => `<div class="mb-note">${MB_FI("fillgray_info")}<span>${escapeHtml(t)}</span></div>`;
const mbLn = (k, v, em) => `<div class="mb-ln"><span>${escapeHtml(k)}${em ? ` <em>(${escapeHtml(em)})</em>` : ""}</span><b>${v}</b></div>`;
/** 고객센터 상자 — 연락처는 라이브 사이트와 같음(WhatsApp · CS 이메일 · 12-03 확인) */
function mbSupportHtml() {
  return `<section class="mb-box mb-help"><h2>${tourL("고객센터", "Customer support", "客服")}</h2>
    ${mbKv([[tourL("연락처", "Contact number", "联系电话"), `<a href="https://wa.me/${SUPPORT_INFO.wa.replace(/\D/g, "")}" target="_blank" rel="noopener">${escapeHtml(SUPPORT_INFO.wa)}</a>`, "WhatsApp"], [tourL("이메일", "Email", "邮箱"), `<a href="mailto:${escapeHtml(SUPPORT_INFO.email)}">${escapeHtml(SUPPORT_INFO.email)}</a>`]])}
    <p class="mb-hint">${tourL("결제 확인 · 예약 변경 · 취소는 고객센터로 문의해 주세요.", "Contact support for payment confirmation, booking changes, or cancellation.", "如需确认付款、变更或取消预订，请联系客服。")}</p></section>`;
}
function mbSumHtml(kind, pkg, badges, ids) {
  return `<section class="mb-box mb-sum"><div class="mb-top">${mbTy(kind, pkg)}${badges}</div><ul class="mb-ids">${ids.filter(Boolean).map(([k, v]) => `<li><span>${escapeHtml(k)}</span><b>${escapeHtml(v)}</b></li>`).join("")}</ul></section>`;
}
function mbNoticeHtml(title, lead, desc) {
  return `<section class="mb-box mb-notice"><h2>${escapeHtml(title)}</h2><p class="mb-lead">${escapeHtml(lead)}</p><p>${escapeHtml(desc)}</p><p>${escapeHtml(tourL("아래 예약 내용을 확인해 주세요. 도움이 필요하면 고객센터로 문의해 주세요.", "Please review the details below. Contact High1 support if you need assistance.", "请查看以下内容。如需帮助，请联系客服。"))}</p></section>`;
}
/** 취소 규정 상자 — 줄 = [ok(초록 체크) | off(회색 체크) | non(굵은 글) | info, 글] */
function mbPolHtml(lines) {
  const ic = { ok: "fillgreen_check", off: "fillgray_check", non: "fillgray_info", info: "fillgray_info" };
  return `<section class="mb-box mb-pol"><h2>${tourL("취소 규정", "Cancellation policy", "取消政策")}</h2>${lines.filter(Boolean).map(([c, t]) => `<p class="mb-p-${c}">${MB_FI(ic[c])}<span>${escapeHtml(t)}</span></p>`).join("")}</section>`;
}
const mbPolM = (h) => h.replace('class="mb-box mb-pol"', 'class="mb-box mb-pol mb-only-m"'); // 모바일 = 본문 안(숙소 Stay details 위 · 티켓 Your tickets 위 · 투어 Booking info 위)
const mbPolS = (h) => h.replace('class="mb-box mb-pol"', 'class="mb-box mb-pol mb-hide-m"');
function mbPayHtml(rowsHtml, total, refund, refL) {
  return `<section class="mb-box mb-pay"><h2>${tourL("결제", "Payment", "付款")}</h2>${rowsHtml}
    <div class="mb-tot"><span>${tourL("합계", "Total", "合计")}</span><b>${formatWon(total)}</b></div>
    ${refund ? `<div class="mb-ln mb-ref"><span>${tourL("환불", "Refunded", "已退款")} (${escapeHtml(refL)})</span><b>−${formatWon(refund)}</b></div><div class="mb-ln mb-net"><span>${tourL("실 결제금액", "Net paid", "实付金额")}</span><b>${formatWon(total - refund)}</b></div>` : ""}
    <p class="mb-meth">${tourL("결제수단", "Payment method", "付款方式")} · ${tourL("신용카드 (목업)", "Credit card (mock)", "信用卡（模拟）")}</p></section>`;
}
function mbPageHtml(title, col, side) {
  return `<div class="mbx st-w"><div class="mb-head"><a class="mb-back" href="#/mypage">${MB_BACK}${tourL("나의 예약으로", "Back to My bookings", "返回我的预订")}</a><h1>${escapeHtml(title)}</h1></div>
    <div class="mb-det"><div class="mb-col">${col}</div><aside class="mb-col mb-side">${side}</aside></div></div>`;
}
/** 쿠폰 목록(티켓 주문 · 패키지 공용) — 상태 칩(개수) → 상품별 묶음 → 미사용 = [Show barcode] / 그 외 = 상태 표시 */
function mbCouponsHtml(cs, tab, attr) {
  const by = { SOLD: [], USED: [], CANCELLED: [] }; cs.forEach((c) => (by[c.status] || (by[c.status] = [])).push(c));
  const lab = { SOLD: tourL("미사용", "Unused", "未使用"), USED: tourL("사용완료", "Used", "已使用"), CANCELLED: tourL("취소", "Cancelled", "已取消") };
  const list = by[tab] || [];
  const order = [], byP = new Map();
  list.forEach((c) => { if (!byP.has(c.product_id)) { byP.set(c.product_id, []); order.push(c.product_id); } byP.get(c.product_id).push(c); });
  const nm = (c) => [ticketLevelLabel(c.level, c.level_name, (ko, en) => tourL(ko, en)), c.coupon_name].filter(Boolean).join(" · ");
  const groups = !list.length ? `<div class="mb-cp-empty">${escapeHtml(tourL(`${lab[tab]} 티켓이 없습니다`, `No ${lab[tab].toLowerCase()} tickets`, `暂无${lab[tab]}门票`))}</div>`
    : order.map((pid) => { const g = byP.get(pid).slice().sort((a, b) => (a.level - b.level) || String(a.coupon_no).localeCompare(String(b.coupon_no)));
      return `<div class="mb-cg"><div class="mb-cg-h"><b>${escapeHtml(g[0].product_name || "")}</b><span>${escapeHtml(tourL(`${g.length}장`, `${g.length} ticket${g.length > 1 ? "s" : ""}`, `${g.length}张`))}</span></div>
        ${g.map((c) => `<div class="mb-cp${c.status === "SOLD" ? "" : " mb-dim"}"><div class="mb-tx"><b>${escapeHtml(nm(c))}</b><small>${escapeHtml(c.coupon_no)}</small><small>${escapeHtml(tourL("사용기간", "Valid", "有效期"))} : ${escapeHtml(mbDateF(c.use_start_date))} – ${escapeHtml(mbDateF(c.use_end_date))}${c.status === "USED" && c.used_at ? ` · ${escapeHtml(tourL("사용", "Used", "使用"))} ${escapeHtml(mbDtF(c.used_at))}` : ""}</small></div>
          ${c.status === "SOLD" ? `<button type="button" class="mb-btn mb-btn-d js-mb-bc" data-bc="${escapeHtml(c.coupon_no)}" data-pid="${escapeHtml(c.product_id)}">${tourL("바코드 보기", "Show barcode", "显示条码")}</button>` : mbSt("off", lab[c.status] || c.status)}</div>`).join("")}</div>`; }).join("");
  return `<div class="mb-chips" role="group" aria-label="Ticket status">${["SOLD", "USED", "CANCELLED"].map((k) => `<button type="button" class="mb-chip" ${attr}="${k}" aria-pressed="${tab === k}">${escapeHtml(lab[k])} ${by[k].length}</button>`).join("")}</div>${groups}
    ${tab === "SOLD" && list.length ? mbNote(tourL("[바코드 보기]를 눌러 현장 POS·키오스크에서 스캔하세요. 티켓 1장 = 1인 1영업장.", "Tap Show barcode and scan it at the on-site POS or kiosk. One ticket = one person, one venue.", "点击[显示条码]，在现场POS或自助机扫描。1张门票 = 1人1个场所。")) : ""}`;
}
function tourMoneyF(o) {
  const cx = o.cancelled || [];
  const gross = (o.qty || []).reduce((s, q) => s + (q.sell_price || 0) * (q.count || 0), 0) + cx.reduce((s, c) => s + (c.sell_price || 0) * (c.count || 0), 0);
  const refund = cx.reduce((s, c) => s + (c.refund != null ? Number(c.refund) : c.sell_price * c.count), 0);
  return { gross, refund };
}

/** 목록 카드 데이터 — myBookingItems 항목에 시안 카드용 값(상태 · 작은 글 · 이름 · 정보 줄 · 금액)을 더함 */
function mbItemF(it) {
  const P = (ko, en) => tourL(ko, en);
  if (it.kind === "acc") {
    const r = loadJson(STORAGE_RESV, []).find((x) => x.code === it.id) || {};
    const st = r.status === "CANCELLED" ? ["off", tourL("취소완료", "Cancelled", "已取消")] : r.status === "PENDING" ? ["wait", tourL("예약 대기", "Pending", "待确认")] : ["ok", tourL("확정", "Confirmed", "已确认")];
    const n = r.nights || daysBetweenYmd(r.checkin, r.checkout) || 0;
    return { ...it, st, small: r.place_name || "", name: r.room_name || r.product_name || "-",
      line: r.product_name ? `<span class="mb-plan">${escapeHtml(r.product_name)}</span>` : "",
      meta: [["fillgray_calendar", `<b>${escapeHtml(mbDateF(r.checkin))} – ${escapeHtml(mbDateF(r.checkout))}</b> · ${escapeHtml(tourL(`${n}박`, `${n} night${n > 1 ? "s" : ""}`, `${n}晚`))}`], ["fillgray_users", escapeHtml(paxSummary(r.pax, P))]]
        .concat(it.pkg ? [["fillgray_ticket", escapeHtml(tourL(`티켓 ${it.pkgQty}장`, `${it.pkgQty} ticket${it.pkgQty > 1 ? "s" : ""}`, `门票${it.pkgQty}张`))]] : []),
      pay: r.status === "CANCELLED" ? [tourL("환불", "Refunded", "已退款"), r.refund_amount || 0] : [tourL("합계", "Total", "合计"), r.amount_sell || 0], dday: checkinDdayLabel(r.checkin, P) };
  }
  if (it.kind === "ticket") {
    const o = loadTicketOrders().find((x) => x.order_no === it.id) || {};
    const cs = loadTicketCoupons().filter((c) => c.order_no === it.id);
    const allC = cs.length > 0 && cs.every((c) => c.status === "CANCELLED"), anyC = cs.some((c) => c.status === "CANCELLED");
    const st = allC ? ["off", tourL("취소완료", "Cancelled", "已取消")] : anyC ? ["part", tourL("부분취소", "Partly cancelled", "部分取消")] : ["ok", tourL("결제완료", "Paid", "已付款")];
    const pids = [...new Set(cs.map((c) => c.product_id))]; const first = (o.items && o.items[0]) || {};
    const s0 = cs.map((c) => c.use_start_date).filter(Boolean).sort()[0], e0 = cs.map((c) => c.use_end_date).filter(Boolean).sort().pop();
    const gross = cs.reduce((a, c) => a + (c.sell || 0), 0), refund = o.refund_amount || 0;
    const p = loadTicketProducts().find((x) => x.id === (first.product_id || pids[0])); const cat = p && ticketCatByKo(p.category_1);
    return { ...it, st, small: cat ? (cat.name_en || cat.name_ko || "") : "", name: (first.product_name || (cs[0] && cs[0].product_name) || "-") + (pids.length > 1 ? tourL(` 외 ${pids.length - 1}개`, ` +${pids.length - 1} more`, ` 等${pids.length}个`) : ""), line: "",
      meta: [["fillgray_ticket", escapeHtml(tourL(`상품 ${pids.length}개 · 티켓 ${cs.length}장`, `${pids.length} product${pids.length > 1 ? "s" : ""} · ${cs.length} ticket${cs.length > 1 ? "s" : ""}`, `${pids.length}个产品 · 门票${cs.length}张`))]],
      pay: allC ? [tourL("환불", "Refunded", "已退款"), refund] : refund ? [tourL("실 결제금액", "Net paid", "实付金额"), gross - refund] : [tourL("합계", "Total", "合计"), gross] };
  }
  const o = loadTourOrdersF().find((x) => x.id === it.id) || {}; const c = tourOrderCtxF(o);
  const s = TOUR_ST_MY[o.status] || TOUR_ST_MY.CONFIRMED; const m = tourMoneyF(o);
  const cat = c.p && loadTourCatsF().find((x) => x.id === c.p.category_id); const t = c.op ? tourTimesF(c.op) : {};
  const out = o.status === "CANCELLED" || o.status === "TRANSFERRED";
  return { ...it, st: [s[3] === "cx" ? "off" : s[3], tl3(s)], small: cat ? tourTx(cat, "name") : "", name: it.title, line: c.op ? `<span class="mb-opt"><i>${escapeHtml(it.letter)}</i>${escapeHtml(it.sub)}</span>` : "",
    meta: [["fillgray_calendar", `<b>${escapeHtml(mbDateF(o.date, true))}</b>${t.start ? ` · ${escapeHtml(t.start)}~` : ""}`], ["fillgray_pin", escapeHtml(it.pickLabel || "-")], ["fillgray_users", escapeHtml(it.qtyLabel || "-")]],
    pay: out ? [tourL("환불", "Refunded", "已退款"), m.refund] : m.refund ? [tourL("실 결제금액", "Net paid", "实付金额"), m.gross - m.refund] : [tourL("합계", "Total", "合计"), m.gross], dday: checkinDdayLabel(o.date, P) };
}
function mbCardHtml(it, tab) {
  const cx = tab === "cancelled"; // 취소 탭만 회색 — 지난 탭은 예정 탭과 같은 색 (PO 12-03)
  let [cls, lab] = it.st; if (cx && cls === "ok") cls = "off";
  const no = it.kind === "ticket" ? tourL("주문번호", "Order no.", "订单号") : tourL("예약번호", "Booking no.", "预订号");
  return `<a class="mb-bkc${cx ? " mb-off" : ""}" href="#/mypage/${it.kind}/${encodeURIComponent(it.id)}">
    <div class="mb-bkc-h"><div class="mb-l">${mbTy(it.kind, it.pkg)}${mbSt(cls, lab)}</div><div class="mb-ids2"><span class="mb-no">${escapeHtml(no)} ${escapeHtml(it.id)}</span><span class="mb-no">${escapeHtml(tourL("예약일", "Booked", "预订于"))} ${escapeHtml(mbDtF(it.created))}</span></div></div>
    <div class="mb-bkc-b"><div class="mb-ph">${it.img ? `<img src="${escapeHtml(it.img)}" alt="" loading="lazy">` : ""}${tab === "current" && it.dday ? `<span class="mb-dday">${escapeHtml(it.dday)}</span>` : ""}</div>
      <div class="mb-nm">${it.small ? `<small>${escapeHtml(it.small)}</small>` : ""}<b>${escapeHtml(it.name)}</b>${it.line || ""}</div>
      <ul class="mb-meta">${it.meta.map(([ic, h]) => `<li>${MB_FI(ic)}<span>${h}</span></li>`).join("")}</ul></div></a>`;
}

function renderMyPage(app, parts) {
  if (!requireLogin("#/mypage")) return;
  window.scrollTo(0, 0);
  if (parts[1] === "profile") { renderMyProfile(app); return; }
  if (parts[1] === "acc")    { renderMyAccDetail(app, decodeURIComponent(parts[2] || "")); return; }
  if (parts[1] === "ticket") { renderMyTicketDetail(app, decodeURIComponent(parts[2] || "")); return; }
  if (parts[1] === "tour") { if (parts[3] === "edit") { location.replace("#/mypage/tour/" + parts[2]); return; } renderMyTourDetail(app, decodeURIComponent(parts[2] || "")); return; } // 수정 = 팝업(v0.8.61)

  const email = (currentUser() || {}).email || "";
  const f = uiState.myFilter || (uiState.myFilter = { domain: "all", tab: "current" });
  let items = myBookingItems(email);
  if (f.domain !== "all") items = items.filter((it) => it.kind === f.domain);
  const counts = { current: 0, past: 0, cancelled: 0 };
  items.forEach((it) => { counts[it.tab]++; });
  const tabItems = items.filter((it) => it.tab === f.tab).map(mbItemF);
  const tabs = [["current", tourL("예정", "Upcoming", "即将出行")], ["past", tourL("지난", "Past", "已完成")], ["cancelled", tourL("취소", "Cancelled", "已取消")]];
  const doms = [["all", tourL("전체", "All", "全部")], ["acc", tourL("숙소", "Stays", "住宿")], ["ticket", tourL("티켓", "Tickets", "门票")], ["tour", tourL("투어", "Tours", "行程")]];
  const emptyT = { current: tourL("예정된 예약이 없습니다", "No upcoming bookings", "暂无即将出行的预订"), past: tourL("지난 예약이 없습니다", "No past bookings", "暂无已完成的预订"), cancelled: tourL("취소된 예약이 없습니다", "No cancelled bookings", "暂无已取消的预订") }[f.tab];
  app.innerHTML = `<div class="mbx st-w"><div class="mb-head"><span class="mb-ovl">${tourL("마이페이지", "My page", "我的")}</span><h1>${tourL("나의 예약", "My bookings", "我的预订")}</h1></div></div>
    <nav class="mb-tabs" aria-label="Booking status"><div class="st-w mb-tabs-in">${tabs.map(([k, l]) => `<button type="button" class="mb-tab" data-tab="${k}" aria-current="${f.tab === k}">${escapeHtml(l)}<span class="mb-cnt">${counts[k]}</span></button>`).join("")}</div></nav>
    <div class="mbx st-w mb-list"><div class="mb-chips" role="group" aria-label="Products">${doms.map(([k, l]) => `<button type="button" class="mb-chip" data-dom="${k}" aria-pressed="${f.domain === k}">${escapeHtml(l)}</button>`).join("")}</div>
      <div class="mb-cards">${tabItems.length ? tabItems.map((it) => mbCardHtml(it, f.tab)).join("")
        : `<div class="mb-empty">${MB_FI("fillgray_ticket")}<b>${escapeHtml(emptyT)}</b><p>${tourL("다른 탭이나 상품을 골라 보세요.", "Try another tab or product filter.", "请尝试其他标签或产品筛选。")}</p>${f.tab === "current" ? `<a class="mb-btn" href="#/">${tourL("숙소 찾기", "Find stays", "查找住宿")}</a>` : ""}</div>`}</div></div>`;
  app.querySelectorAll("[data-dom]").forEach((b) => b.addEventListener("click", () => { uiState.myFilter.domain = b.dataset.dom; render(); }));
  app.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { uiState.myFilter.tab = b.dataset.tab; render(); }));
}


/** 고객센터 안내 블록 (숙소·티켓 상세 공용) */
function supportBlockHtml(L) {
  return `<div class="my-support">
    <h3 class="my-sec-title">${L("고객센터", "Customer Support")}</h3>
    <div class="my-support-grid">
      <div><span>${L("전화", "Phone")}</span><strong>${SUPPORT_INFO.phone}</strong></div>
      <div><span>${L("이메일", "E-mail")}</span><strong>${SUPPORT_INFO.email}</strong></div>
      <div><span>${L("운영시간", "Hours")}</span><strong>${L(SUPPORT_INFO.hours_ko, SUPPORT_INFO.hours_en)}</strong></div>
    </div>
  </div>`;
}
/** 숙소 취소규정 상세(무료취소 기한 날짜 또는 환불불가) */
function accCancelPolicyDetail(r, L) {
  if (r.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const N = Math.max(0, parseInt(r.cancel_free_days_before, 10) || 0);
    const firstBlocked = addCalendarDaysYmd(r.checkin, -N);
    const lastFree = firstBlocked ? addCalendarDaysYmd(firstBlocked, -1) : "";
    if (lastFree) return { free: true, text: L(`${lastFree} 23:59까지 무료취소 가능 (전액 환불) · 이후 환불불가`, `Free cancellation until ${lastFree} 23:59 (full refund); non-refundable after.`) };
  }
  return { free: false, text: L("환불 불가 상품입니다.", "This booking is non-refundable.") };
}

/** 숙소 환불액 = 무료취소 기한 이내 전액 / 이후·환불불가 0 */
function computeAccRefund(r) {
  if (r.status === "CANCELLED") return r.refund_amount || 0;
  if (r.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const N = Math.max(0, parseInt(r.cancel_free_days_before, 10) || 0);
    const freeBlock = addCalendarDaysYmd(r.checkin, -N); // 이 날짜부터 환불불가
    if (freeBlock && todayKstYmd() < freeBlock) return r.amount_sell || 0;
  }
  return 0;
}

function renderMyAccDetail(app, code) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const email = (currentUser() || {}).email || "";
  const list = loadJson(STORAGE_RESV, []);
  const r = list.find((x) => x.code === code && (x.demo || x.demo_pkg || (x.member_email || "") === email));
  if (!r) { location.hash = "#/mypage"; return; }
  const cancelled = r.status === "CANCELLED";
  // 패키지: 티켓을 1장이라도 쓰면 취소 불가 (무료·환불불가 기간 모두) — PO 11-25
  const isPkg = r.product_type === "PACKAGE";
  const pkgCps = isPkg ? pkgCouponsF(r.code) : [];
  const pkgUsed = pkgCps.some((c) => c.status === "USED");
  const canCancel = !cancelled && todayKstYmd() < r.checkin && !pkgUsed; // 체크인 당일 00:00부터 고객 취소 불가(관리자 취소는 가능) — PO 11-26 · 사업부-정책서 8절
  const refund = computeAccRefund(r);
  const g = r.guest || {};
  const past = !cancelled && r.checkout < todayKstYmd();
  const pol = accCancelPolicyDetail(r, L); const fr = pol.free;
  const lastFree = fr ? (() => { const fb = addCalendarDaysYmd(r.checkin, -Math.max(0, parseInt(r.cancel_free_days_before, 10) || 0)); return fb ? addCalendarDaysYmd(fb, -1) : ""; })() : "";
  const freeTx = fr ? tourL(`${mbDateF(lastFree)} 23:59까지 무료 취소(전액 환불)`, `Free cancellation until ${mbDateF(lastFree)}, 23:59 (KST)`, `${mbDateF(lastFree)} 23:59前可免费取消（全额退款）`) : tourL("환불 불가 요금 — 취소해도 환불되지 않습니다.", "Non-refundable rate — no refund if you cancel.", "不可退款价格，取消后不予退款。");
  const img = accResvImage(r);
  const dday = (!cancelled && r.checkout >= todayKstYmd()) ? checkinDdayLabel(r.checkin, L) : "";
  const n = r.nights || daysBetweenYmd(r.checkin, r.checkout) || 0; const rooms = ((r.pax && r.pax.rooms) || []).length || 1;
  const st = cancelled ? mbSt("off", tourL("취소완료", "Cancelled", "已取消")) : r.status === "PENDING" ? mbSt("wait", tourL("예약 대기", "Pending", "待确认")) : mbSt("ok", tourL("확정", "Confirmed", "已确认"));
  const sum = mbSumHtml("acc", isPkg, st, [[tourL("예약번호", "Booking no.", "预订号"), r.code], [tourL("예약일", "Booked on", "预订时间"), mbDtF(r.created_at)], cancelled && [tourL("취소일", "Cancelled on", "取消时间"), mbDtF(r.cancelled_at)]]);
  const prod = `<section class="mb-box mb-prod"><div class="mb-ph">${img ? `<img src="${escapeHtml(img)}" alt="">` : ""}${dday ? `<span class="mb-dday">${escapeHtml(dday)}</span>` : ""}</div>
    <div class="mb-pb"><div class="mb-tx"><div class="mb-nm"><small>${escapeHtml(r.place_name || "")}</small><b>${escapeHtml(r.room_name || "")}</b>${r.product_name ? `<span class="mb-plan">${escapeHtml(r.product_name)}</span>` : ""}</div>
      <div class="mb-specs"><span class="mb-spec">${MB_FI("fillgray_users")}${escapeHtml(paxSummary(r.pax, L))}</span><span class="mb-spec">${MB_FI("fillgray_calendar")}${escapeHtml(tourL(`${n}박`, `${n} night${n > 1 ? "s" : ""}`, `${n}晚`))}</span>${isPkg ? `<span class="mb-spec">${MB_FI("fillgray_ticket")}${escapeHtml(tourL(`티켓 ${pkgCps.length}장`, `${pkgCps.length} ticket${pkgCps.length > 1 ? "s" : ""}`, `门票${pkgCps.length}张`))}</span>` : ""}</div></div></div></section>`;
  const cxRow = canCancel ? `<div class="mb-cxl-row"><span${fr ? ' class="mb-okt"' : ""}>${escapeHtml(freeTx)}</span><button type="button" class="mb-btn" id="my_cancel">${isPkg ? tourL("패키지 취소", "Cancel package", "取消套餐") : tourL("예약 취소", "Cancel booking", "取消预订")}</button></div>`
    : (isPkg && pkgUsed && !cancelled) ? `<div class="mb-cxl-row"><span>${escapeHtml(L("사용한 티켓이 있어 패키지를 취소할 수 없습니다.", "This package cannot be cancelled because a ticket has been used."))}</span></div>` : "";
  const stay = `<section class="mb-box"><h2>${tourL("숙박 정보", "Stay details", "住宿信息")}</h2><div class="mb-when"><div class="mb-d"><span>${tourL("체크인", "Check-in", "入住")}</span><b>${escapeHtml(mbDateF(r.checkin, true))}</b></div><div class="mb-d"><span>${tourL("체크아웃", "Check-out", "退房")}</span><b>${escapeHtml(mbDateF(r.checkout, true))}</b></div></div>${cxRow}</section>`;
  let pkgBox = "";
  if (isPkg) {
    let tab = uiState.myPkgTab; if (!["SOLD", "USED", "CANCELLED"].includes(tab)) tab = "SOLD";
    pkgBox = `<section class="mb-box"><h2>${tourL("패키지 티켓", "Your tickets", "套餐门票")}</h2>${mbCouponsHtml(pkgCps, tab, "data-pkgt")}
      ${mbNote(cancelled ? L("패키지를 취소해 티켓도 함께 취소되었습니다.", "The package was cancelled, so the tickets were cancelled too.") : L("티켓은 사용기간 안에서 쓸 수 있습니다. 체크아웃 후에도 사용기간 안이면 쓸 수 있습니다. 패키지를 취소하면 티켓도 함께 취소됩니다.", "Tickets can be used within their valid period, even after check-out. Cancelling the package cancels the tickets too."))}</section>`;
  }
  const canEdit = accCanEditF(r);
  const editUntil = addCalendarDaysYmd(r.checkin, -1);
  const guest = `<section class="mb-box"><div class="mb-h2r"><h2>${tourL("투숙자 정보", "Guest information", "入住人信息")}</h2>${canEdit ? `<button type="button" class="mb-btn" id="my_guest_edit">${tourL("수정", "Edit", "修改")}</button>` : ""}</div>
    ${mbKv([[tourL("성명", "Name", "姓名"), escapeHtml(guestFullName(g) || "-")], [tourL("이메일", "Email", "邮箱"), escapeHtml(g.email || r.member_email || "-")], [tourL("휴대폰", "Phone", "电话"), escapeHtml(g.phone ? ((g.phoneCc ? g.phoneCc + " " : "") + g.phone) : "-")], [tourL("국적", "Nationality", "国籍"), escapeHtml(g.nationality || "-")]])}
    ${cancelled ? "" : mbNote(canEdit ? tourL(`${mbDateF(editUntil)}(체크인 전날)까지 투숙자 정보를 수정할 수 있습니다.`, `You can edit guest details until ${mbDateF(editUntil)} (the day before check-in).`, `入住前一天（${mbDateF(editUntil)}）前可修改入住人信息。`) : L("수정 가능 기간(체크인 전날까지)이 지났습니다. 변경이 필요하면 고객센터로 문의해 주세요.", "The edit period (until the day before check-in) has ended. To change guest details, contact High1 CS."))}</section>`;
  const msg = cancelled ? [tourL("예약이 취소되었습니다", "This booking was cancelled", "预订已取消"), tourL("환불은 결제한 수단으로 처리됩니다.", "The refund has been processed to your original payment method.", "退款将退回原付款方式。")]
    : r.status === "PENDING" ? [tourL("예약 확정을 기다리고 있습니다", "Your booking is pending", "预订待确认"), tourL("숙소에서 확정하면 이메일로 알려 드립니다.", "We will email you once the booking is confirmed.", "确认后我们会通过邮件通知您。")]
    : past ? [tourL("이용해 주셔서 감사합니다", "Thank you for staying with us", "感谢您的入住"), tourL("이용이 끝난 예약입니다.", "This stay has been completed.", "此住宿已完成。")]
    : [tourL("예약이 확정되었습니다", "Your stay is confirmed", "预订已确认"), tourL("하이원에서 뵙기를 기다리겠습니다.", "We look forward to welcoming you to High1.", "期待您光临High1。")];
  const notice = mbNoticeHtml(tourL("예약 안내", "Booking notice", "预订须知"), msg[0], msg[1]);
  const polBox = mbPolHtml(fr ? [[cancelled || past ? "off" : "ok", freeTx], ["info", tourL("이후 환불 불가", "After that: non-refundable", "之后不可退款")]]
    : [["non", tourL("환불 불가", "Non-refundable", "不可退款")], ["info", tourL("취소해도 환불되지 않습니다.", "No refund if you cancel this booking.", "取消后不予退款。")]]);
  const rows = isPkg ? mbLn(tourL(`객실 ${rooms}개 × ${n}박`, `${rooms} room × ${n} night${n > 1 ? "s" : ""}`, `${rooms}间 × ${n}晚`), formatWon(r.pkg_room_sell || 0)) + mbLn(tourL("티켓", "Tickets", "门票") + ` × ${pkgCps.length}`, formatWon(r.pkg_ticket_sell || 0))
    : mbLn(tourL(`객실 ${rooms}개 × ${n}박`, `${rooms} room × ${n} night${n > 1 ? "s" : ""}`, `${rooms}间 × ${n}晚`), formatWon(r.amount_sell || 0));
  const pay = mbPayHtml(rows + mbLn("VAT", tourL("포함", "Included", "已含")), r.amount_sell || 0, cancelled ? (r.refund_amount || 0) : 0, tourL("전체", "full", "全额"));
  app.innerHTML = mbPageHtml(tourL("예약 상세", "Booking details", "预订详情"), sum + prod + mbPolM(polBox) + stay + pkgBox + guest + notice + mbSupportHtml(), mbPolS(polBox) + pay);
  document.getElementById("my_guest_edit")?.addEventListener("click", () => openAccGuestEditF(r.code));
  app.querySelectorAll("[data-pkgt]").forEach((b) => b.addEventListener("click", () => { uiState.myPkgTab = b.dataset.pkgt; render(); }));
  app.querySelectorAll(".js-mb-bc").forEach((b) => b.addEventListener("click", () => openTicketBarcodePopup(r.code, b.dataset.bc, L, b.dataset.pid)));
  if (canCancel) {
    document.getElementById("my_cancel").addEventListener("click", () => {
      const pkgNote = isPkg ? " " + L("티켓도 모두 함께 취소되어 쓸 수 없게 됩니다.", "All tickets will be cancelled too and can no longer be used.") : "";
      showCancelModal({
        title: isPkg ? L("패키지를 취소하시겠습니까?", "Cancel this package?") : L("예약을 취소하시겠습니까?", "Cancel this reservation?"),
        refund,
        prod: { img, small: r.place_name || "", name: r.room_name || r.product_name || "", sub: `${mbDateF(r.checkin)} – ${mbDateF(r.checkout)}` },
        lines: [[L("결제액", "Amount paid"), formatWon(r.amount_sell || 0)], [L("취소 수수료", "Cancellation fee"), formatWon(Math.max(0, (r.amount_sell || 0) - refund))]],
        ok: isPkg ? L("패키지 취소", "Cancel package") : L("예약 취소", "Cancel booking"), keep: L("취소 안 함", "Keep booking"),
        note: (refund > 0 ? L("무료취소 기한 이내 — 결제한 수단으로 전액 환불됩니다.", "Within the free-cancellation period — full refund to your original payment method.")
                          : L("환불 불가 대상 — 환불액은 0원입니다.", "Non-refundable — no refund.")) + pkgNote,
      }, L, () => {
        const now = new Date().toISOString();
        r.status = "CANCELLED"; r.refund_amount = refund; r.cancelled_at = now;
        if (isPkg) {
          // 패키지 취소 = 객실 취소 + 미사용 쿠폰 전부 취소 (환불불가 기간도 동일 — PO 11-25)
          const all = loadTicketCoupons(); let n2 = 0;
          all.forEach((c) => { if (c.pkg_resv_code === r.code && c.status === "SOLD") { c.status = "CANCELLED"; c.cancelled_at = now; n2++; } });
          saveTicketCoupons(all);
          r.pkg_api_log = Array.isArray(r.pkg_api_log) ? r.pkg_api_log : [];
          r.pkg_api_log.push({ dt: now, api: "API 7 객실 취소", detail: "고객 취소", ok: true });
          r.pkg_api_log.push(refund > 0
            ? { dt: now, api: "API 14 쿠폰 삭제(D)", detail: `미사용 쿠폰 ${n2}장 삭제 요청`, ok: true }
            : { dt: now, api: "(API 14 보내지 않음)", detail: `위약 기간 — 쿠폰 삭제 불가. 하이원이 객실 취소 시 미사용 쿠폰 ${n2}장 함께 취소 (업무흐름도 기준 · 하이원 확인 필요)`, ok: true });
        }
        localStorage.setItem(STORAGE_RESV, JSON.stringify(list));
        render();
      });
    });
  }
}


/** 티켓 환불액 = 사용기간 종료 전 미사용(SOLD) 쿠폰 판매가 합 */
function computeTicketRefund(order, coupons) {
  const today = todayKstYmd();
  let refund = 0;
  coupons.filter((c) => c.order_no === order.order_no).forEach((c) => {
    if (c.status === "SOLD" && c.use_end_date && today <= c.use_end_date) refund += (c.sell || 0);
  });
  return refund;
}

/** 국적 코드/이름 → 국가명·국가번호 매핑 (프로토타입 표시용) */
function natInfo(v) {
  const raw = String(v || "").trim(); if (!raw) return null;
  const key = raw.toUpperCase();
  const M = {
    KR: { ko: "대한민국", en: "Korea", dial: "+82" }, CN: { ko: "중국", en: "China", dial: "+86" },
    JP: { ko: "일본", en: "Japan", dial: "+81" }, US: { ko: "미국", en: "USA", dial: "+1" },
    TW: { ko: "대만", en: "Taiwan", dial: "+886" }, HK: { ko: "홍콩", en: "Hong Kong", dial: "+852" },
    SG: { ko: "싱가포르", en: "Singapore", dial: "+65" }, TH: { ko: "태국", en: "Thailand", dial: "+66" },
    VN: { ko: "베트남", en: "Vietnam", dial: "+84" }, MY: { ko: "말레이시아", en: "Malaysia", dial: "+60" },
    ID: { ko: "인도네시아", en: "Indonesia", dial: "+62" }, PH: { ko: "필리핀", en: "Philippines", dial: "+63" },
  };
  const byName = { KOREA: "KR", "대한민국": "KR", CHINA: "CN", "중국": "CN", JAPAN: "JP", "일본": "JP", USA: "US", "UNITED STATES": "US", "미국": "US", TAIWAN: "TW", "대만": "TW" };
  const code = M[key] ? key : (byName[key] || "");
  return M[code] || null;
}
/* ── 숙소 투숙자 · 티켓 구매자 정보 수정(2026-10-13 PO · 투어와 같은 방식) ──
 *  숙소 = 체크인 전날까지(취소완료 제외) · 티켓 = 취소 가능한 동안(미사용 쿠폰 · 사용기간 종료 전)
 *  저장 = 변경 이력(어드민 상세에 표시) + 변경 확인 메일(목업). 티켓 이메일 변경 시 쿠폰 메일 재발송(목업) */
function openInfoEditModalF(opt) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const v = { ...opt.values }; let err = "";
  const wrap = document.createElement("div"); wrap.className = "my-modal-back mbm-back";
  const close = () => wrap.remove();
  const field = (f) => {
    const lab = `<span class="bk-label">${escapeHtml(f.label)}${f.req ? REQ : ""}</span>`;
    const help = f.help ? `<p class="bk-help">${escapeHtml(f.help)}</p>` : "";
    if (f.type === "phone") // 예약·구매 화면과 같은 휴대폰 칸 — 국가번호 고르기 + 번호 (PO 12-03)
      return `<div class="ie-f">${lab}<div class="bk-phone"><select class="bk-input bk-select bk-cc js-ie" data-k="phoneCc" aria-label="Country code">${PHONE_CCS.map((o) => `<option value="${escapeHtml(o)}" ${v.phoneCc === o ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}</select><input class="bk-input js-ie" data-k="${f.k}" inputmode="tel" value="${escapeHtml(v[f.k] || "")}" placeholder="10-0000-0000"></div>${help}</div>`;
    const inp = f.type === "select"
      ? `<select class="bk-input bk-select js-ie" data-k="${f.k}">${f.opts.map((o) => `<option value="${escapeHtml(o)}" ${v[f.k] === o ? "selected" : ""}>${escapeHtml(o)}</option>`).join("")}</select>`
      : `<input class="bk-input js-ie" data-k="${f.k}" value="${escapeHtml(v[f.k] || "")}" ${f.ph ? `placeholder="${escapeHtml(f.ph)}"` : ""}${f.k === "email" ? ' type="email"' : ""}>`;
    return `<label class="ie-f" style="display:block">${lab}${inp}${help}</label>`;
  };
  const draw = () => {
    wrap.innerHTML = `<div class="my-modal trm-modal trm-edit mbm">
      <div class="trm-head"><div><h3 style="margin:0">${escapeHtml(opt.title)}</h3><div class="tr-hint">${escapeHtml(opt.hint || "")}</div></div><button type="button" class="tr-lb-x js-ie-x" style="position:static;color:#333">✕</button></div>
      <div class="trm-body"><div class="ie-grid">${opt.fields.map(field).join("")}</div>${err ? `<p class="bk-err">${escapeHtml(err)}</p>` : ""}</div>
      <div class="my-modal-actions"><button type="button" class="btn-outline js-ie-x">${L("닫기", "Close")}</button><button type="button" class="btn-cta js-ie-save">${L("저장", "Save")}</button></div></div>`;
    wrap.querySelectorAll(".js-ie-x").forEach((b) => b.addEventListener("click", close));
    wrap.querySelectorAll(".js-ie").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { v[el.dataset.k] = el.value; }));
    wrap.querySelector(".js-ie-save").addEventListener("click", () => {
      Object.keys(v).forEach((k) => { if (typeof v[k] === "string") v[k] = v[k].trim(); });
      err = opt.validate(v); if (err) { draw(); return; }
      const fv = (o, f) => f.type === "phone" ? `${o.phoneCc || ""} ${o[f.k] || ""}`.trim() : (o[f.k] || "");
      const ch = opt.fields.filter((f) => fv(opt.values, f) !== fv(v, f)).map((f) => `${f.label} ${fv(opt.values, f) || "-"} → ${fv(v, f) || "-"}`);
      if (!ch.length) { uiAlert(L("변경된 내용이 없습니다.", "Nothing changed.")); return; }
      opt.onSave(v, ch); close();
    });
  };
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.body.appendChild(wrap); draw(); requestAnimationFrame(() => wrap.classList.add("open"));
}
const EDIT_EMAIL_OK = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e || "");
/** 정보 수정 칸 — 숙소 예약·티켓 구매 화면과 같은 순서 · 규칙 (PO 12-03): 국적* → 이름* · 미들네임 · 성* → 이메일*(안내) → 휴대폰*(국가번호+번호) */
function infoEditFieldsF(L) {
  return [
    { k: "nationality", label: L("국적", "Nationality"), type: "select", opts: NATIONALITIES, req: true },
    { k: "firstName", label: L("영문 이름 (First)", "First name"), req: true, ph: "GILDONG" },
    { k: "middleName", label: L("미들네임", "Middle name") },
    { k: "lastName", label: L("영문 성 (Last)", "Last name"), req: true, ph: "HONG" },
    { k: "email", label: L("이메일", "Email"), req: true, ph: "you@example.com", help: L("예약 확인 메일이 이 주소로 발송됩니다.", "Booking confirmation will be sent to this email.") },
    { k: "phone", label: L("휴대폰 번호", "Phone number"), type: "phone", req: true },
  ];
}
function infoEditValidateF(v, L) {
  if (!v.firstName) return L("영문 이름을 입력하세요.", "Enter your first name.");
  if (!v.lastName) return L("영문 성을 입력하세요.", "Enter your last name.");
  if (!EDIT_EMAIL_OK(v.email)) return v.email ? L("올바른 이메일을 입력하세요.", "Enter a valid email.") : L("이메일을 입력하세요.", "Enter your email.");
  if (String(v.phone || "").replace(/\D/g, "").length < 4) return L("휴대폰 번호를 입력하세요.", "Enter your phone number.");
  return "";
}
/** 국적 값(코드 KR·US 또는 이름) → 고르기 목록 이름 */
function natNameF(x) {
  const raw = String(x || "").trim(); if (!raw) return "";
  if (NATIONALITIES.includes(raw)) return raw;
  const n = natInfo(raw); const en = n && (n.en === "USA" ? "United States" : n.en);
  return en && NATIONALITIES.includes(en) ? en : "Other";
}
/** 저장된 전화 「+82 10-1234」 → 국가번호 · 번호 (국가번호가 없으면 국적으로 추정) */
function splitPhoneF(phone, nat) {
  const t = String(phone || "").trim(); const m = t.match(/^(\+\d{1,4})\s*(.*)$/);
  if (m && PHONE_CCS.includes(m[1])) return { cc: m[1], num: m[2] };
  const n = natInfo(nat); return { cc: (n && PHONE_CCS.includes(n.dial)) ? n.dial : "+82", num: t.replace(/^0/, "") };
}
/** 숙소 투숙자 정보 수정 가능 = 취소완료 아님 + 체크인 전날까지(오늘 < 체크인일) */
function accCanEditF(r) { return r.status !== "CANCELLED" && todayKstYmd() < r.checkin; }
function openAccGuestEditF(code) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const list = loadJson(STORAGE_RESV, []); const r = list.find((x) => x.code === code); if (!r) return;
  if (!accCanEditF(r)) { uiAlert(L("수정 가능 기간(체크인 전날까지)이 지났습니다. 고객센터로 문의해 주세요.", "The edit period (until the day before check-in) has ended. Please contact customer support.")); return; }
  const g = r.guest || {};
  openInfoEditModalF({
    title: L("투숙자 정보 수정", "Edit guest info"), hint: L("체크인 전날까지 수정할 수 있습니다. 여권과 같은 영문으로 입력해 주세요.", "Editable until the day before check-in. Use English as on your passport."),
    values: { nationality: natNameF(g.nationality) || NATIONALITIES[0], firstName: g.firstName || "", middleName: g.middleName || "", lastName: g.lastName || "", email: g.email || r.member_email || "", phoneCc: g.phoneCc || "+82", phone: g.phone || "" },
    fields: infoEditFieldsF(L), // 예약 화면(투숙자 정보)과 같은 칸 · 순서 (PO 12-03)
    validate: (v) => infoEditValidateF(v, L),
    onSave: (v, ch) => {
      const all = loadJson(STORAGE_RESV, []); const x = all.find((y) => y.code === code); const now = new Date().toISOString();
      x.guest = { ...(x.guest || {}), ...v };
      x.history = Array.isArray(x.history) ? x.history : [];
      x.history.unshift({ dt: now, type: "투숙자 정보 변경", detail: ch.join(" · ") + (x.source_mode === "MANUAL" ? "" : " · PMS 반영 필요(API 12 투숙객 정보 변경)"), by: "고객" });
      x.mails = x.mails || []; x.mails.push({ type: "INFO_CHANGED", to: [v.email], at: now });
      localStorage.setItem(STORAGE_RESV, JSON.stringify(all));
      render(); tkToast(L("수정되었습니다. 변경 확인 메일을 발송했습니다(목업).", "Saved. A confirmation email was sent (mock)."));
    },
  });
}
/** 티켓 구매자 정보 수정 가능 = 취소 가능한 동안(미사용 쿠폰 + 사용기간 종료 전) */
/** 티켓 구매자 정보 수정 가능 = 쿠폰이 전부 미사용(SOLD) + 사용기간 안 — 1장이라도 사용·취소되면 수정 불가 (PO 10-23 결정 · 12-03 프로토 반영) */
function ticketCanEditF(orderNo) { const t = todayKstYmd(); const cs = loadTicketCoupons().filter((c) => c.order_no === orderNo); return cs.length > 0 && cs.every((c) => c.status === "SOLD") && cs.some((c) => c.use_end_date && t <= c.use_end_date); }
/** 수정할 수 없는 까닭 문구 — 사용·취소한 티켓이 있음 / 사용기간이 끝남 */
function ticketNoEditMsgF(orderNo, L) { return loadTicketCoupons().some((c) => c.order_no === orderNo && c.status !== "SOLD") ? L("사용했거나 취소한 티켓이 있어 구매자 정보를 수정할 수 없습니다. 고객센터로 문의해 주세요.", "Buyer info can't be changed once a ticket has been used or cancelled. Please contact customer support.") : L("수정 가능 기간이 지났습니다. 고객센터로 문의해 주세요.", "The edit period has ended. Please contact customer support."); }
function openTicketBuyerEditF(orderNo) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const o = loadTicketOrders().find((x) => x.order_no === orderNo); if (!o) return;
  if (!ticketCanEditF(orderNo)) { uiAlert(ticketNoEditMsgF(orderNo, L)); return; }
  const b = o.buyer || {}; const nm = String(b.name || "").trim(); const sp = nm.indexOf(" ");
  const ph = splitPhoneF(b.phone, b.nationality);
  openInfoEditModalF({
    title: L("구매자 정보 수정", "Edit buyer info"), hint: L("모든 티켓이 미사용이고 사용기간 안일 때만 수정할 수 있습니다. 이메일을 바꾸면 쿠폰 메일을 새 주소로 다시 보냅니다.", "You can edit this only while all tickets are unused and valid. Changing the email resends your tickets to the new address."),
    values: { nationality: natNameF(b.nationality) || NATIONALITIES[0], firstName: b.firstName || (sp > 0 ? nm.slice(0, sp) : nm), middleName: b.middleName || "", lastName: b.lastName || (sp > 0 ? nm.slice(sp + 1) : ""), email: b.email || "", phoneCc: ph.cc, phone: ph.num },
    fields: infoEditFieldsF(L), // 구매 화면(구매자 정보)과 같은 칸 · 순서 (PO 12-03)
    validate: (v) => infoEditValidateF(v, L),
    onSave: (v, ch) => {
      const all = loadTicketOrders(); const x = all.find((y) => y.order_no === orderNo); const now = new Date().toISOString();
      const emailChanged = (x.buyer && x.buyer.email) !== v.email;
      x.buyer = { name: [v.firstName, v.middleName, v.lastName].filter(Boolean).join(" "), firstName: v.firstName, middleName: v.middleName, lastName: v.lastName, phone: `${v.phoneCc} ${v.phone}`, email: v.email, nationality: v.nationality };
      x.history = Array.isArray(x.history) ? x.history : [];
      x.history.push({ at: now, by: "customer", type: "EDIT_BUYER", summary: `구매자 정보 변경 — ${ch.join(" · ")}` });
      x.mails = x.mails || []; x.mails.push({ type: "INFO_CHANGED", to: [v.email], at: now });
      if (emailChanged) { x.mails.push({ type: "COUPON_RESEND", to: [v.email], at: now }); x.history.push({ at: now, by: "system", type: "COUPON_RESEND", summary: `쿠폰 메일 재발송(목업) → ${v.email}` }); }
      saveTicketOrders(all);
      render(); tkToast(emailChanged ? L("수정되었습니다. 쿠폰 메일을 새 이메일로 다시 보냈습니다(목업).", "Saved. Coupons were resent to the new email (mock).") : L("수정되었습니다. 변경 확인 메일을 발송했습니다(목업).", "Saved. A confirmation email was sent (mock)."));
    },
  });
}

function renderMyTicketDetail(app, orderNo) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  const email = (currentUser() || {}).email || "";
  const orders = loadTicketOrders();
  const o = orders.find((x) => x.order_no === orderNo && (x.demo || ((x.buyer && x.buyer.email) || "") === email));
  if (!o) { location.hash = "#/mypage"; return; }
  const ocs = loadTicketCoupons().filter((c) => c.order_no === o.order_no);
  const today = todayKstYmd();
  const allCancelled = ocs.length > 0 && ocs.every((c) => c.status === "CANCELLED");
  const anyCancelled = ocs.some((c) => c.status === "CANCELLED");
  // 취소 가능 = 미사용(SOLD) + 사용종료일 이전 쿠폰 존재
  const canCancel = ocs.some((c) => c.status === "SOLD" && c.use_end_date && today <= c.use_end_date);
  const usable = canCancel;
  let tab = uiState.myTicketTab; if (!["SOLD", "USED", "CANCELLED"].includes(tab)) tab = ocs.some((c) => c.status === "SOLD") || !anyCancelled ? "SOLD" : "CANCELLED";
  const st = allCancelled ? mbSt("off", tourL("취소완료", "Cancelled", "已取消")) : anyCancelled ? mbSt("part", tourL("부분취소", "Partly cancelled", "部分取消")) : mbSt("ok", tourL("결제완료", "Paid", "已付款"));
  const sum = mbSumHtml("ticket", false, st, [[tourL("주문번호", "Order no.", "订单号"), o.order_no], [tourL("주문일", "Booked on", "下单时间"), mbDtF(o.created_at)], anyCancelled && o.cancelled_at && [tourL("최근 취소일", "Cancelled on", "取消时间"), mbDtF(o.cancelled_at)]]);
  const msg = allCancelled ? [tourL("주문이 취소되었습니다", "This order was cancelled", "订单已取消"), tourL("환불은 결제한 수단으로 처리됩니다.", "The refund has been processed to your original payment method.", "退款将退回原付款方式。")]
    : anyCancelled ? [tourL("일부 티켓이 취소되었습니다", "Some tickets were cancelled", "部分门票已取消"), tourL("남은 티켓은 그대로 쓸 수 있습니다. 취소한 티켓은 환불되었습니다.", "Your remaining tickets are ready to use. The refund for cancelled tickets has been processed.", "剩余门票可正常使用，已取消门票已退款。")]
    : usable ? [tourL("티켓이 준비되었습니다", "Your tickets are ready", "门票已就绪"), tourL("방문하는 날 매표소나 입구에서 바코드를 보여 주세요.", "Show the barcode at the ticket counter or gate on the day you visit.", "请在使用当天于售票处或入口出示条码。")]
    : [tourL("이용이 끝난 주문입니다", "This order has been completed", "订单已完成"), tourL("사용했거나 사용기간이 지난 티켓입니다.", "These tickets were used or have expired.", "门票已使用或已过期。")];
  const notice = mbNoticeHtml(tourL("주문 안내", "Order notice", "订单须知"), msg[0], msg[1]);
  // 이 주문의 상품 — 쿠폰을 상품별로 묶음(사진 · 사용기간 · 권종 × 수량 · [View ticket])
  const pOrder = [], pMap = new Map();
  ocs.forEach((c) => { if (!pMap.has(c.product_id)) { pMap.set(c.product_id, []); pOrder.push(c.product_id); } pMap.get(c.product_id).push(c); });
  const prods = loadTicketProducts();
  const lineName = (c) => [ticketLevelLabel(c.level, c.level_name, L), c.coupon_name].filter(Boolean).join(" · ");
  const linesOf = (cs) => { const m = new Map(); cs.forEach((c) => { const k = c.level + "|" + (c.coupon_name || ""); if (!m.has(k)) m.set(k, { nm: lineName(c), n: 0, cx: 0, amt: 0 }); const x = m.get(k); x.n++; if (c.status === "CANCELLED") x.cx++; x.amt += (c.sell || 0); }); return [...m.values()]; };
  const prodList = `<section class="mb-box mb-plist"><h2>${tourL("주문 상품", "Products in this order", "订单产品")} <span>${pOrder.length}</span></h2>${pOrder.map((pid) => {
    const cs = pMap.get(pid); const p = prods.find((x) => x.id === pid); const cat = p && ticketCatByKo(p.category_1);
    const im = p ? (ticketImg(p) || ticketCatImgFront(cat)) : "";
    const s0 = cs.map((c) => c.use_start_date).filter(Boolean).sort()[0], e0 = cs.map((c) => c.use_end_date).filter(Boolean).sort().pop();
    return `<div class="mb-pr-row"><div class="mb-ph">${im ? `<img src="${escapeHtml(im)}" alt="" loading="lazy">` : ""}</div><div class="mb-pb"><div class="mb-tx"><div class="mb-nm">${cat ? `<small>${escapeHtml(cat.name_en || cat.name_ko || "")}</small>` : ""}<b>${escapeHtml(cs[0].product_name || "")}</b></div>
      <ul class="mb-meta"><li>${MB_FI("fillgray_calendar")}<span>${escapeHtml(tourL("사용기간", "Valid", "有效期"))} <b>${escapeHtml(mbDateF(s0))} – ${escapeHtml(mbDateF(e0))}</b></span></li>${linesOf(cs).map((x) => `<li>${MB_FI("fillgray_ticket")}<span>${escapeHtml(x.nm)} × ${x.n}</span></li>`).join("")}</ul></div>
      ${p && cat ? `<a class="mb-lk js-mb-tkp" href="#/ticket/bridge/${encodeURIComponent(p.category_1)}" data-pid="${escapeHtml(p.id)}">${tourL("티켓 보기", "View ticket", "查看门票")}${MB_CHEV}</a>` : ""}</div></div>`; }).join("")}</section>`;
  const tickets = `<section class="mb-box"><h2>${tourL("내 티켓", "Your tickets", "我的门票")}</h2>${mbCouponsHtml(ocs, tab, "data-tkt")}
    ${canCancel ? `<div class="mb-cxl-row"><span class="mb-okt">${tourL("사용하지 않은 티켓은 상품·수량 단위로 취소할 수 있습니다.", "Unused tickets can be cancelled by product and quantity.", "未使用的门票可按产品和数量取消。")}</span><button type="button" class="mb-btn" id="my_cancel">${tourL("티켓 취소", "Cancel tickets", "取消门票")}</button></div>` : ""}</section>`;
  const buyer = o.buyer || {};
  const _nat = natInfo(buyer.nationality);
  const buyerCountry = _nat ? (uiState.lang === "ko" ? _nat.ko : _nat.en) : (buyer.nationality || "-");
  const _rawPhone = (buyer.phone || "").trim();
  const buyerPhone = !_rawPhone ? "-" : (_rawPhone.startsWith("+") ? _rawPhone : (_nat ? `${_nat.dial} ${_rawPhone.replace(/^0/, "")}` : _rawPhone));
  const canEdit = ticketCanEditF(o.order_no);
  const buyerBox = `<section class="mb-box"><div class="mb-h2r"><h2>${tourL("구매자 정보", "Buyer info", "购买人信息")}</h2>${canEdit ? `<button type="button" class="mb-btn" id="my_buyer_edit">${tourL("수정", "Edit", "修改")}</button>` : ""}</div>
    ${mbKv([[tourL("성명", "Name", "姓名"), escapeHtml(buyer.name || "-")], [tourL("이메일", "Email", "邮箱"), escapeHtml(buyer.email || "-")], [tourL("휴대폰", "Phone", "电话"), escapeHtml(buyerPhone)], [tourL("국적", "Nationality", "国籍"), escapeHtml(buyerCountry)]])}
    ${!canEdit && !allCancelled ? mbNote(ticketNoEditMsgF(o.order_no, (ko, en) => tourL(ko, en))) : ""}</section>`;
  const polBox = mbPolHtml([[usable ? "ok" : "off", tourL("사용하지 않은 티켓은 사용기간이 끝나기 전까지 상품·수량 단위로 취소할 수 있습니다(전액 환불).", "Unused tickets can be cancelled by product and quantity before the valid period ends (full refund).", "未使用的门票在有效期结束前可按产品和数量取消（全额退款）。")], ["info", tourL("사용했거나 사용기간이 지난 티켓은 환불되지 않습니다.", "Used or expired tickets are non-refundable.", "已使用或已过期的门票不予退款。")]]);
  const gross = ocs.reduce((s, c) => s + (c.sell || 0), 0);
  const rows = pOrder.map((pid) => `<div class="mb-pg"><h3>${escapeHtml(pMap.get(pid)[0].product_name || "")}</h3>${linesOf(pMap.get(pid)).map((x) => mbLn(`${x.nm} × ${x.n}`, formatWon(x.amt), x.cx ? tourL(`${x.cx}장 취소`, `${x.cx} cancelled`, `已取消${x.cx}张`) : "")).join("")}</div>`).join("");
  const pay = mbPayHtml(rows, gross, o.refund_amount || 0, allCancelled ? tourL("전체", "full", "全额") : tourL("부분", "partial", "部分"));
  app.innerHTML = mbPageHtml(tourL("주문 상세", "Order details", "订单详情"), sum + notice + mbPolM(polBox) + tickets + buyerBox + mbSupportHtml(), mbPolS(polBox) + pay);
  app.querySelectorAll("[data-tkt]").forEach((b) => b.addEventListener("click", () => { uiState.myTicketTab = b.dataset.tkt; render(); }));
  app.querySelectorAll(".js-mb-bc").forEach((b) => b.addEventListener("click", () => openTicketBarcodePopup(o.order_no, b.dataset.bc, L, b.dataset.pid)));
  app.querySelectorAll(".js-mb-tkp").forEach((a) => a.addEventListener("click", () => { uiState.ticketFocusId = a.dataset.pid; uiState.ticketScrollSel = true; }));
  if (canCancel) document.getElementById("my_cancel").addEventListener("click", () => openTicketPartialCancel(o.order_no, L));
  document.getElementById("my_buyer_edit")?.addEventListener("click", () => openTicketBuyerEditF(o.order_no));
}


/** 쿠폰별 바코드 팝업 — 큰 Code128 + 상품·레벨·사용기간·상태 */
/** 토스트 (하단 중앙, 2초 자동) */
function tkToast(msg) {
  const old = document.getElementById("tkToast"); if (old) old.remove();
  const t = document.createElement("div"); t.id = "tkToast"; t.className = "tk-toast"; t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(window._tkToastT);
  window._tkToastT = setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2000);
}

/** 바코드 팝업 — 미사용 쿠폰 전체 좌우 스와이프 캐러셀 + 현장 사용처리(데모) */
function openTicketBarcodePopup(orderNo, focusNo, L, productId) {
  if (!orderNo) return;
  // productId 지정 시 해당 상품(권종) 쿠폰만 — 장소별(리프트/렌탈 등) 오사용 방지 (기존 규칙)
  const listOf = () => loadTicketCoupons().filter((c) => c.order_no === orderNo && c.status === "SOLD" && (!productId || c.product_id === productId));
  const wrap = document.createElement("div"); wrap.className = "mbbc-back"; document.body.appendChild(wrap);
  document.documentElement.style.overflow = "hidden";
  const onKey = (e) => { if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") { idx--; paint(); } else if (e.key === "ArrowRight") { idx++; paint(); } };
  function close() { wrap.remove(); document.documentElement.style.overflow = ""; document.removeEventListener("keydown", onKey); }
  let idx = Math.max(0, listOf().findIndex((c) => c.coupon_no === focusNo));
  function paint() {
    const list = listOf(); if (!list.length) { close(); return; }
    idx = Math.max(0, Math.min(idx, list.length - 1)); const c = list[idx], n = list.length;
    const nm = [ticketLevelLabel(c.level, c.level_name, L), c.coupon_name].filter(Boolean).join(" · ");
    wrap.innerHTML = `<div class="mbbc" role="dialog" aria-modal="true" aria-label="Ticket barcode"><div class="mbbc-grab"></div>
      <div class="mbbc-h"><h2>${tourL("티켓 바코드", "Ticket barcode", "门票条码")}</h2><button type="button" class="mbbc-x" aria-label="Close">${D_CLOSE}</button></div>
      <div class="mbbc-b">
        <div class="mbbc-t"><small>${escapeHtml(c.product_name || "")}</small><b>${escapeHtml(nm)}</b><span>${escapeHtml(tourL("사용기간", "Valid", "有效期"))} : ${escapeHtml(mbDateF(c.use_start_date))} – ${escapeHtml(mbDateF(c.use_end_date))}</span></div>
        <div class="mbbc-card"><svg class="mbbc-svg" aria-hidden="true"></svg><p class="mbbc-no">${escapeHtml(c.coupon_no)}</p></div>
        <p class="mbbc-tip">${MB_FI("fillgray_info")}<span>${escapeHtml(tourL("매표소·POS·키오스크에서 이 바코드를 보여 주세요. 티켓 1장 = 1인 1영업장. 스캔이 안 되면 화면 밝기를 높여 주세요.", "Show this barcode at the ticket counter, POS or kiosk. One ticket = one person, one venue. Turn up your screen brightness if it does not scan.", "请在售票处、POS或自助机出示此条码。1张门票 = 1人1个场所。无法扫描时请调高屏幕亮度。"))}</span></p>
        ${n > 1 ? `<div class="mbbc-nav"><button type="button" class="mbbc-arr" data-nv="-1" aria-label="Previous ticket" ${idx ? "" : "disabled"}>${D_CHEV_L}</button><span class="mbbc-cnt"><b>${idx + 1}</b> / ${n}</span><button type="button" class="mbbc-arr" data-nv="1" aria-label="Next ticket" ${idx < n - 1 ? "" : "disabled"}>${D_CHEV_R}</button></div>` : ""}
        <button type="button" class="mbbc-demo">${tourL("현장 사용 처리 (프로토타입 전용)", "Mark as used on-site (prototype only)", "现场核销（仅原型）")}</button>
      </div></div>`;
    const svg = wrap.querySelector(".mbbc-svg");
    if (window.JsBarcode) { try { JsBarcode(svg, c.coupon_no, { format: "CODE128", width: 2, height: 96, displayValue: false, margin: 0 }); const w = parseFloat(svg.getAttribute("width")), h = parseFloat(svg.getAttribute("height")); if (w && h) { svg.setAttribute("viewBox", `0 0 ${w} ${h}`); svg.setAttribute("preserveAspectRatio", "none"); svg.removeAttribute("width"); svg.removeAttribute("height"); } } catch (e) {} }
    wrap.querySelector(".mbbc-x").onclick = close;
    wrap.querySelectorAll("[data-nv]").forEach((b) => (b.onclick = () => { idx += Number(b.dataset.nv); paint(); }));
    wrap.querySelector(".mbbc-demo").onclick = () => {
      const all = loadTicketCoupons(); const cc = all.find((x) => x.coupon_no === c.coupon_no); if (!cc || cc.status !== "SOLD") return;
      cc.status = "USED"; cc.used_at = new Date().toISOString(); saveTicketCoupons(all);
      tkToast(L("사용 처리되었습니다.", "Marked as used.")); render(); paint(); // 뒤 상세(미사용 목록·개수) 갱신 → 창은 남은 티켓으로
    };
    // 손가락·마우스로 좌우로 밀어 넘기기 (기존 기능 유지)
    const body = wrap.querySelector(".mbbc-b"); let x0 = null;
    body.addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) x0 = e.clientX; });
    body.addEventListener("pointerup", (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { const ni = idx + (dx < 0 ? 1 : -1); if (ni >= 0 && ni < n) { idx = ni; paint(); } } });
  }
  document.addEventListener("keydown", onKey);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  paint(); requestAnimationFrame(() => wrap.classList.add("open"));
}

/** 수량단위 부분취소 모달 — 상품(권종)별 그룹, 레벨별 수량 선택(미사용·기간 내만) */
function openTicketPartialCancel(orderNo, L) {
  const today = todayKstYmd();
  const cancellable = (c) => c.order_no === orderNo && c.status === "SOLD" && c.use_end_date && today <= c.use_end_date;
  const lineKey = (c) => c.product_id + "|" + c.level;
  const cs = loadTicketCoupons().filter(cancellable);
  if (!cs.length) { uiAlert(L("취소 가능한 쿠폰이 없습니다.", "No cancellable coupons.")); return; }
  const order = []; const map = new Map();
  cs.forEach((c) => { const k = lineKey(c); if (!map.has(k)) { map.set(k, { product_id: c.product_id, product_name: c.product_name, level: c.level, level_name: c.level_name, coupon_name: c.coupon_name, unit: c.sell, max: 0 }); order.push(k); } map.get(k).max++; });
  const lines = order.map((k) => map.get(k));
  const sel = {}; lines.forEach((l) => sel[lineKey(l)] = 0);
  const lineByKey = (k) => lines.find((l) => lineKey(l) === k);

  const pOrder = []; const pMap = new Map();
  lines.forEach((l) => { if (!pMap.has(l.product_id)) { pMap.set(l.product_id, []); pOrder.push(l.product_id); } pMap.get(l.product_id).push(l); });
  const rowHtml = (l) => `<div class="tpc-line" data-key="${lineKey(l)}">
      <div class="tpc-l"><span class="tpc-lv">${escapeHtml([ticketLevelLabel(l.level, l.level_name, L), l.coupon_name].filter(Boolean).join(" · ") || "-")}</span><span class="tpc-unit">${formatWon(l.unit)} · ${L("미사용", "unused")} ${l.max}</span></div>
      <div class="tpc-step"><button type="button" class="tpc-dec" aria-label="-">−</button><span class="tpc-q">0</span><button type="button" class="tpc-inc" aria-label="+">+</button></div>
    </div>`;
  const body = pOrder.map((pid) => `<div class="tpc-group"><div class="tpc-gname">${escapeHtml(pMap.get(pid)[0].product_name || "")}</div>${pMap.get(pid).map(rowHtml).join("")}</div>`).join("");

  const wrap = document.createElement("div");
  wrap.className = "mbbc-back";
  wrap.innerHTML = `<div class="mbbc mbcx tpc-modal" role="dialog" aria-modal="true" aria-label="Cancel tickets"><div class="mbbc-grab"></div>
    <div class="mbbc-h"><h2>${L("티켓 취소", "Cancel tickets")}</h2><button type="button" class="mbbc-x" id="tpc_x" aria-label="Close">${D_CLOSE}</button></div>
    <div class="mbcx-b"><p class="mbcx-i">${L("취소할 미사용 티켓의 수량을 고르세요. 사용했거나 사용기간이 지난 티켓은 취소할 수 없습니다.", "Choose how many unused tickets to cancel. Used or expired tickets can't be cancelled.")}</p>
      <div class="tpc-body">${body}</div>
      <div class="mbcx-r"><div class="mbcx-ln"><span>${L("취소할 티켓", "Tickets to cancel")}</span><b id="tpc_cnt">0</b></div><div class="mbcx-ln"><span>${L("취소 수수료", "Cancellation fee")}</span><b>${formatWon(0)}</b></div><div class="mbcx-tot"><span>${L("환불 예정액", "Refund")}</span><b id="tpc_refund">${formatWon(0)}</b></div></div>
      <p class="mbcx-ok">${MB_FI("fillgreen_check")}<span>${L("사용하지 않은 티켓은 결제한 수단으로 전액 환불됩니다.", "Unused tickets get a full refund to your original payment method.")}</span></p></div>
    <div class="mbcx-f"><button type="button" class="mbcx-keep" id="tpc_close">${L("취소 안 함", "Keep tickets")}</button><button type="button" class="mbcx-go" id="tpc_ok" disabled>${L("티켓을 고르세요", "Select tickets")}</button></div></div>`;
  document.body.appendChild(wrap);
  const prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
  const close = () => { wrap.remove(); document.documentElement.style.overflow = prevOv; };
  wrap.querySelector("#tpc_x").addEventListener("click", close);
  requestAnimationFrame(() => wrap.classList.add("open"));
  const refresh = () => {
    let refund = 0, cnt = 0;
    Object.keys(sel).forEach((k) => { const l = lineByKey(k); refund += sel[k] * l.unit; cnt += sel[k]; });
    wrap.querySelector("#tpc_refund").textContent = formatWon(refund);
    wrap.querySelector("#tpc_cnt").textContent = cnt;
    wrap.querySelector("#tpc_ok").disabled = cnt === 0;
    wrap.querySelector("#tpc_ok").textContent = cnt ? L(`${cnt}장 취소`, `Cancel ${cnt} ticket${cnt > 1 ? "s" : ""}`) : L("티켓을 고르세요", "Select tickets");
  };
  wrap.querySelectorAll(".tpc-line").forEach((row) => {
    const key = row.dataset.key; const l = lineByKey(key);
    row.querySelector(".tpc-dec").addEventListener("click", () => { sel[key] = Math.max(0, sel[key] - 1); row.querySelector(".tpc-q").textContent = sel[key]; refresh(); });
    row.querySelector(".tpc-inc").addEventListener("click", () => { sel[key] = Math.min(l.max, sel[key] + 1); row.querySelector(".tpc-q").textContent = sel[key]; refresh(); });
  });
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  wrap.querySelector("#tpc_close").addEventListener("click", close);
  wrap.querySelector("#tpc_ok").addEventListener("click", () => {
    let refundPreview = 0, cnt = 0;
    Object.keys(sel).forEach((k) => { const l = lineByKey(k); refundPreview += sel[k] * l.unit; cnt += sel[k]; });
    if (cnt <= 0) return;
    // 취소 여부 확인 팝업
    showCancelModal({
      title: L(`선택한 ${cnt}장을 취소할까요?`, `Cancel ${cnt} ticket${cnt > 1 ? "s" : ""}?`),
      refund: refundPreview,
      lines: [[L("취소할 티켓", "Tickets to cancel"), String(cnt)], [L("취소 수수료", "Cancellation fee"), formatWon(0)]],
      ok: L(`${cnt}장 취소`, `Cancel ${cnt} ticket${cnt > 1 ? "s" : ""}`), keep: L("취소 안 함", "Keep tickets"),
      note: L("미사용 쿠폰만 취소되며, 취소 후 되돌릴 수 없습니다.", "Only unused coupons are cancelled. This cannot be undone."),
    }, L, () => {
      let refund = 0; const all = loadTicketCoupons();
      Object.keys(sel).forEach((k) => {
        let q = sel[k]; if (q <= 0) return;
        const [pid, lv] = k.split("|"); const level = parseInt(lv, 10);
        for (const c of all) {
          if (q <= 0) break;
          if (c.order_no === orderNo && c.product_id === pid && c.level === level && c.status === "SOLD" && c.use_end_date && today <= c.use_end_date) { c.status = "CANCELLED"; refund += (c.sell || 0); q--; }
        }
      });
      saveTicketCoupons(all);
      const orders = loadTicketOrders(); const o = orders.find((x) => x.order_no === orderNo);
      const ocs = all.filter((c) => c.order_no === orderNo);
      const allC = ocs.length > 0 && ocs.every((c) => c.status === "CANCELLED");
      const anyC = ocs.some((c) => c.status === "CANCELLED");
      o.status = allC ? "취소완료" : (anyC ? "부분취소" : "결제완료");
      o.refund_amount = (o.refund_amount || 0) + refund;
      o.cancelled_at = new Date().toISOString();
      saveTicketOrders(orders);
      close(); render();
      tkToast(L(`취소되었습니다. 환불 ${formatWon(refund)}`, `Cancelled. Refund ${formatWon(refund)}`));
    });
  });
}

/** 취소 확인 모달 (환불액 표시) */
function showCancelModal(opt, L, onConfirm) {
  const wrap = document.createElement("div"); wrap.className = "mbbc-back"; document.body.appendChild(wrap);
  const prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
  const close = () => { wrap.remove(); document.documentElement.style.overflow = document.querySelector(".mbbc-back") ? "hidden" : prevOv; };
  const pd = opt.prod, lines = opt.lines || [];
  wrap.innerHTML = `<div class="mbbc mbcx" role="dialog" aria-modal="true" aria-label="${escapeHtml(opt.title)}"><div class="mbbc-grab"></div>
    <div class="mbbc-h"><h2>${escapeHtml(opt.title)}</h2><button type="button" class="mbbc-x" id="mm_x" aria-label="Close">${D_CLOSE}</button></div>
    <div class="mbcx-b">
      ${pd ? `<div class="mbcx-p"><div class="mbcx-ph">${pd.img ? `<img src="${escapeHtml(pd.img)}" alt="">` : ""}</div><div class="mbcx-nm">${pd.small ? `<small>${escapeHtml(pd.small)}</small>` : ""}<b>${escapeHtml(pd.name || "")}</b>${pd.sub ? `<span>${escapeHtml(pd.sub)}</span>` : ""}</div></div>` : ""}
      <div class="mbcx-r">${lines.map(([k, v]) => `<div class="mbcx-ln"><span>${escapeHtml(k)}</span><b>${v}</b></div>`).join("")}<div class="mbcx-tot"><span>${L("환불 예정액", "Refund")}</span><b>${formatWon(opt.refund)}</b></div></div>
      ${opt.note ? `<p class="${opt.refund > 0 ? "mbcx-ok" : "mbcx-no"}">${MB_FI(opt.refund > 0 ? "fillgreen_check" : "fillgray_info")}<span>${escapeHtml(opt.note)}</span></p>` : ""}
      <p class="mbcx-n">${L("취소한 뒤에는 되돌릴 수 없습니다.", "Once cancelled, this can't be restored.")}</p>
    </div>
    <div class="mbcx-f"><button type="button" class="mbcx-keep" id="mm_close">${escapeHtml(opt.keep || L("취소 안 함", "Keep booking"))}</button><button type="button" class="mbcx-go" id="mm_ok">${escapeHtml(opt.ok || L("취소하기", "Cancel booking"))}</button></div></div>`;
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  wrap.querySelector("#mm_x").onclick = close; wrap.querySelector("#mm_close").onclick = close;
  wrap.querySelector("#mm_ok").onclick = () => { close(); onConfirm(); };
  requestAnimationFrame(() => wrap.classList.add("open"));
}

/** 내 계정정보 (My Profile) — 새 디자인 (PO 11-30 · 가입 항목 + 휴대폰(선택))
 *  계정 카드(로그인 이메일 · 비밀번호 변경) + 기본 투숙객 정보 카드(자동 채움 스위치 · 국적* · 이름* · 미들 · 성* · 연락 이메일* · 휴대폰(선택))
 *  필수 빨간 * · 틀린 칸 빨간 테두리 · 필수 다 채우기 전 [Save] 회색 · 저장하면 알림 후 마이페이지로 */
function renderMyProfile(app) {
  const L = (ko, en) => (uiState.lang === "en" ? en || ko : ko || en);
  if (!requireLogin("#/mypage/profile")) return;
  window.scrollTo(0, 0);
  const u = currentUser();
  const email = (u && u.email) || "";
  const saved = loadProfile(email) || {};
  const p = {
    useAsDefault: saved.useAsDefault === true,
    nationality: saved.nationality || "",
    firstName: saved.firstName || "", middleName: saved.middleName || "", lastName: saved.lastName || "",
    email: saved.email || email,
    phoneCc: saved.phoneCc || "+82", phone: saved.phone || "",
  };
  const natOpts = `<option value="">${L("선택", "Select")}</option>` + NATIONALITIES.map((n) => `<option value="${escapeHtml(n)}" ${p.nationality === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");
  const ccOpts = PHONE_CCS.map((c) => `<option value="${escapeHtml(c)}" ${p.phoneCc === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("");
  const ph = L("영문만 입력", "Use only English letters");
  app.innerHTML = `<div class="pf2">
    <h1 class="pf2-title">${L("내 계정정보", "My Profile")}</h1>
    <section class="pf2-card">
      <h2 class="pf2-h">${L("계정", "Account")}</h2>
      <div class="pf2-acc"><div><small>${L("로그인 이메일", "Sign-in email")}</small><b>${escapeHtml(email)}</b></div><button type="button" class="d-btn-outline pf2-pwbtn" id="mp_chpw">${L("비밀번호 변경", "Change password")}</button></div>
    </section>
    <section class="pf2-card bk-main">
      <h2 class="pf2-h">${L("기본 투숙객 정보", "Default guest information")}</h2>
      <div class="pf2-toggle">
        <div><b>${L("예약할 때 자동으로 채우기", "Set as default guest information for reservation")}</b><small>${L("켜면 예약 단계에서 아래 정보가 자동으로 채워집니다. (제출 전 수정 가능)", "When on, the info below auto-fills at booking. You can still edit before submitting.")}</small></div>
        <label class="mp-switch"><input type="checkbox" id="mp_default" ${p.useAsDefault ? "checked" : ""}><span class="mp-slider"></span></label>
      </div>
      <label class="bk-label">${L("국적", "Nationality")}${REQ}</label>
      <select id="mp_nat" class="bk-input bk-select">${natOpts}</select>
      <div class="bk-row3">
        <div><label class="bk-label">${L("영문 이름 (First)", "First name")}${REQ}</label><input id="mp_first" class="bk-input" value="${escapeHtml(p.firstName)}" placeholder="${ph}"></div>
        <div><label class="bk-label">${L("미들네임", "Middle name")}</label><input id="mp_middle" class="bk-input" value="${escapeHtml(p.middleName)}" placeholder="${ph}"></div>
        <div><label class="bk-label">${L("영문 성 (Last)", "Last name")}${REQ}</label><input id="mp_last" class="bk-input" value="${escapeHtml(p.lastName)}" placeholder="${ph}"></div>
      </div>
      <label class="bk-label">${L("이메일", "Email")}${REQ}</label>
      <input id="mp_email" class="bk-input" type="email" value="${escapeHtml(p.email)}" placeholder="you@example.com">
      <p class="bk-help">${L("예약 확인 메일이 이 주소로 발송됩니다.", "Booking confirmation will be sent to this email.")}</p>
      <label class="bk-label">${L("휴대폰 번호", "Phone number")}</label>
      <div class="bk-phone"><select id="mp_cc" class="bk-input bk-select bk-cc">${ccOpts}</select><input id="mp_phone" class="bk-input" inputmode="tel" value="${escapeHtml(p.phone)}" placeholder="10-0000-0000"></div>
      <p class="bk-err" id="mp_err" style="display:none"></p>
      <div class="pf2-actions"><button id="mp_cancel" class="d-btn-outline btn-m">${L("취소", "Cancel")}</button><button id="mp_save" class="d-btn-primary btn-m">${L("저장", "Save")}</button></div>
    </section>
  </div>`;
  const v = (id) => ((app.querySelector("#" + id) || {}).value || "").trim();
  const enRe = /^[A-Za-z][A-Za-z\s'-]*$/, emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  bkWireReady(app, "#mp_save", () => !!v("mp_nat") && enRe.test(v("mp_first")) && enRe.test(v("mp_last")) && (!v("mp_middle") || enRe.test(v("mp_middle"))) && emailRe.test(v("mp_email")));
  app.querySelector("#mp_cancel").addEventListener("click", () => { location.hash = "#/mypage"; });
  app.querySelector("#mp_chpw").addEventListener("click", () => showChangePwModal(email, L));
  app.querySelector("#mp_save").addEventListener("click", () => {
    const np = { useAsDefault: app.querySelector("#mp_default").checked, nationality: v("mp_nat"), firstName: v("mp_first").toUpperCase(), middleName: v("mp_middle").toUpperCase(), lastName: v("mp_last").toUpperCase(), email: v("mp_email"), phoneCc: v("mp_cc"), phone: v("mp_phone") };
    const bad = [];
    if (!np.nationality) bad.push(["mp_nat", L("국적을 선택하세요.", "Select your nationality.")]);
    if (!enRe.test(np.firstName)) bad.push(["mp_first", L("이름을 영문으로 입력하세요.", "Enter your first name in English letters.")]);
    if (np.middleName && !enRe.test(np.middleName)) bad.push(["mp_middle", L("미들네임은 영문만 입력하세요.", "Use only English letters.")]);
    if (!enRe.test(np.lastName)) bad.push(["mp_last", L("성을 영문으로 입력하세요.", "Enter your last name in English letters.")]);
    if (!emailRe.test(np.email)) bad.push(["mp_email", L("올바른 이메일을 입력하세요.", "Enter a valid email.")]);
    if (bkShowInvalid(app, bad, "#mp_err", L)) return;
    saveProfile(email, np);
    location.hash = "#/mypage";
    tkToast(L("저장되었습니다.", "Saved."));
  });
}

/** 비밀번호 변경 팝업 — 본인 확인(6자리 코드) → 새 비밀번호 · 로그인 화면과 같은 입력 · 공지 팝업 틀 (PO 11-30) */
function showChangePwModal(email, L) {
  const wrap = document.createElement("div");
  wrap.className = "pw2-root";
  const close = () => { wrap.remove(); document.removeEventListener("keydown", esc); };
  const esc = (e) => { if (e.key === "Escape") close(); };
  const frame = (title, inner) => `<div class="pw2-dim"></div><div class="pw2" role="dialog" aria-modal="true"><div class="pw2-h"><h2>${escapeHtml(title)}</h2><button type="button" class="ntp-x pw2-x" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div><div class="pw2-b">${inner}</div></div>`;
  const wireClose = () => { wrap.querySelector(".pw2-x").addEventListener("click", close); wrap.querySelector(".pw2-dim").addEventListener("click", close); };
  const drawVerify = () => {
    wrap.innerHTML = frame(L("본인 확인", "Verify your identity"), `
      <p class="lg2-sub">${L(`${escapeHtml(email)} 으로 보낸 6자리 코드를 입력해 주세요.`, `Enter the 6-digit code we sent to <b>${escapeHtml(email)}</b>.`)}</p>
      <label class="bk-label">${L("인증번호", "Verification code")}${REQ}</label>${lgCodeBoxesHtml()}
      <p class="lg2-proto">${L("프로토타입: 아무 6자리 숫자나 입력하면 통과합니다.", "Prototype: enter any 6 digits.")}</p>
      <button id="cp_verify" class="d-btn-primary btn-m lg2-btn" disabled>${L("확인", "Verify")}</button>`);
    wireClose();
    const btn = wrap.querySelector("#cp_verify");
    const get = lgWireCodeBoxes(wrap, (val) => { btn.disabled = !/^\d{6}$/.test(val); });
    btn.addEventListener("click", () => { if (/^\d{6}$/.test(get())) { uiState.pwVerified = true; drawNewPw(); } });
    wrap.querySelector(".lg2-cbox").focus();
  };
  const drawNewPw = () => {
    wrap.innerHTML = frame(L("새 비밀번호 설정", "Set a new password"), `
      <label class="bk-label">${L("새 비밀번호", "New password")}${REQ}</label><input id="cp_pw" class="bk-input" type="password" autocomplete="new-password">
      <p class="bk-help">${L("안전을 위해 8자 이상으로 정해 주세요.", "Please use at least 8 characters for a safer password.")}</p>
      <label class="bk-label">${L("새 비밀번호 확인", "Confirm new password")}${REQ}</label><input id="cp_pw2" class="bk-input" type="password" autocomplete="new-password">
      <p class="bk-err" id="cp_err" style="display:none"></p>
      <button id="cp_save" class="d-btn-primary btn-m lg2-btn">${L("비밀번호 변경", "Update password")}</button>`);
    wireClose();
    wrap.querySelector("#cp_save").addEventListener("click", () => {
      const pw = wrap.querySelector("#cp_pw").value || "", pw2 = wrap.querySelector("#cp_pw2").value || "";
      const bad = []; if (pw.length < 8) bad.push(["cp_pw", L("비밀번호는 8자 이상이어야 합니다.", "Password must be at least 8 characters.")]); if (!pw2 || pw2 !== pw) bad.push(["cp_pw2", L("비밀번호가 일치하지 않습니다.", "Passwords do not match.")]);
      if (bkShowInvalid(wrap, bad, "#cp_err", L)) return;
      const members = loadMembers();
      const m = members.find((x) => String(x.email || "").toLowerCase() === String(email).toLowerCase());
      if (m) { m.password = pw; saveMembers(members); }
      close();
      tkToast(L("비밀번호가 변경되었습니다.", "Your password has been changed."));
    });
  };
  document.body.appendChild(wrap);
  document.addEventListener("keydown", esc);
  if (uiState.pwVerified === true) drawNewPw(); else drawVerify();
}

/* ─── Main render ─── */
/* ═══════════════════ FAQ (공개 · #/faq) — 어드민 FAQ 읽기전용 노출 ═══════════════════
 * 진입: Mypage 드롭다운 > FAQ (로그인 불필요)
 * 구조: 검색(질문+답변 본문) + 1뎁스 칩(전체 기본) + 2뎁스 소제목 그룹 + 아코디언
 * '전체'일 때 상단 '자주 묻는 질문(pinned)' 별도 섹션.
 * 노출: 스펙 §7 — visibility Y + 카테고리 체인 유효·노출, 미분류 제외. i18n EN/ZH(zh 없으면 en). */
const STORAGE_FAQ_SEED_VER = "high1_faq_seed_ver";
const FAQ_SEED_VER = 2; // 어드민과 동일 버전. 올라가면 시드만 있는 경우 덮어씀.
function loadFaqCats() { return ldJson(STORAGE_FAQ_CATEGORIES, []); }
function loadFaqItemsF() { return ldJson(STORAGE_FAQ_ITEMS, []); }
// FAQ 데모 시드(어드민 ensureFaqStores와 100% 동일 콘텐츠). 어드민 미접속 단독 열람 대비.
function faqSeedData() {
  const now = new Date().toISOString();
  const IMG = (t, c) => `<p><img src="https://placehold.co/720x360/${c}/ffffff?text=${encodeURIComponent(t)}" alt="${t}"></p>`;
  const cats = [
    { id: "fc_ski", name_en: "Ski & Snowboard", name_zh: "滑雪·单板", depth: 1, parent_id: null, order: 1, visibility: "Y", updated: now },
    { id: "fc_ski_lift", name_en: "Lift Pass", name_zh: "缆车票", depth: 2, parent_id: "fc_ski", order: 1, visibility: "Y", updated: now },
    { id: "fc_ski_rental", name_en: "Equipment Rental", name_zh: "器材租赁", depth: 2, parent_id: "fc_ski", order: 2, visibility: "Y", updated: now },
    { id: "fc_ski_lesson", name_en: "Lessons", name_zh: "滑雪课程", depth: 2, parent_id: "fc_ski", order: 3, visibility: "Y", updated: now },
    { id: "fc_water", name_en: "Water World", name_zh: "水上世界", depth: 1, parent_id: null, order: 2, visibility: "Y", updated: now },
    { id: "fc_water_ticket", name_en: "Tickets", name_zh: "门票", depth: 2, parent_id: "fc_water", order: 1, visibility: "Y", updated: now },
    { id: "fc_water_fac", name_en: "Facilities", name_zh: "设施", depth: 2, parent_id: "fc_water", order: 2, visibility: "Y", updated: now },
    { id: "fc_gondola", name_en: "Gondola", name_zh: "高空缆车", depth: 1, parent_id: null, order: 3, visibility: "Y", updated: now },
    { id: "fc_booking", name_en: "Booking & Payment", name_zh: "预订与支付", depth: 1, parent_id: null, order: 4, visibility: "Y", updated: now },
    { id: "fc_cancel", name_en: "Cancellation & Refund", name_zh: "取消与退款", depth: 1, parent_id: null, order: 5, visibility: "Y", updated: now },
    { id: "fc_account", name_en: "Account & Membership", name_zh: "账户与会员", depth: 1, parent_id: null, order: 6, visibility: "Y", updated: now },
    { id: "fc_resort", name_en: "Resort & Facilities", name_zh: "度假村与设施", depth: 1, parent_id: null, order: 7, visibility: "Y", updated: now },
    { id: "fc_resort_dining", name_en: "Dining", name_zh: "餐饮", depth: 2, parent_id: "fc_resort", order: 1, visibility: "Y", updated: now },
    { id: "fc_resort_parking", name_en: "Parking & Access", name_zh: "停车与交通", depth: 2, parent_id: "fc_resort", order: 2, visibility: "Y", updated: now },
    { id: "fc_etc", name_en: "Others", name_zh: "其他", depth: 1, parent_id: null, order: 8, visibility: "Y", updated: now },
  ];
  let n = 0;
  const mk = (c1, c2, q, a, pinned) => ({ id: "fq_" + (++n), cat1_id: c1, cat2_id: c2, question_en: q, question_zh: "", answer_en: a, answer_zh: "", pinned: !!pinned, visibility: "Y", order: n, updated: now });
  const items = [
    mk("fc_ski", "fc_ski_lift", "How do I use my lift pass?", `<p>Your lift pass is issued as a <strong>digital barcode</strong> immediately after payment. Open <strong>My Bookings</strong> to find it.</p><p>At the resort, show the barcode on your phone screen at the POS kiosk or to a staff member — no paper ticket needed.</p><ul><li>Peak season lifts: 08:30–16:30</li><li>Night session: 18:30–22:00</li><li>Last boarding is 20 minutes before closing.</li></ul>${IMG("High1 Lift Pass", "7c3aed")}<p>If the barcode fails to scan, staff can retrieve your booking with the reservation number in your confirmation email.</p>`, true),
    mk("fc_ski", "fc_ski_lift", "What are the lift operating hours?", `<p>Lifts run <strong>08:30–16:30</strong> during the day, and selected lifts operate a night session from 18:30 to 22:00. Hours may change with weather and season.</p>`, false),
    mk("fc_ski", "fc_ski_lift", "Can I get a refund for an unused lift pass?", `<p>Unused lift passes can be <strong>fully refunded</strong> before the valid end date. Once a pass has been scanned (used), it is non-refundable.</p>`, false),
    mk("fc_ski", "fc_ski_rental", "What equipment can I rent, and how much?", `<p>Our rental shop offers a full range of gear for all levels:</p><ul><li>Ski set (ski + boots + poles)</li><li>Snowboard set (board + boots)</li><li>Helmet, goggles, and wear (jacket &amp; pants)</li></ul>${IMG("Rental Shop Guide", "0ea5e9")}<p>Sizes from kids to adults are available. Bring a photo ID for the deposit. Same-day size exchange is free.</p>`, true),
    mk("fc_ski", "fc_ski_rental", "Do I need to reserve rental equipment in advance?", `<p>Advance reservation is recommended on weekends and holidays, but walk-ins are accepted based on availability. Reserving online guarantees your size.</p>`, false),
    mk("fc_ski", "fc_ski_lesson", "Are there ski lessons for beginners?", `<p>Yes. Beginner group lessons run every morning and afternoon, and private lessons can be arranged. Beginners start on gentle slopes with certified instructors.</p>`, false),
    mk("fc_ski", "fc_ski_lesson", "What languages are lessons available in?", `<p>Lessons are available in <strong>Korean and English</strong>. Chinese-speaking instructors are available on request during peak season.</p>`, false),
    mk("fc_water", "fc_water_ticket", "What's included in a Water World day pass?", `<p>A Water World day pass gives you access to:</p><ul><li>Indoor and outdoor pools</li><li>Water slides and the wave pool</li><li>Spa and hot spring zones</li></ul>${IMG("Water World Map", "06b6d4")}<p>Towels and lockers are available for rent inside. Please bring a swimsuit and swim cap. The outdoor zone is seasonal and may close in winter.</p>`, true),
    mk("fc_water", "fc_water_ticket", "Is there a height or age restriction?", `<p>Children under 100&nbsp;cm must be accompanied by an adult, and some slides require a minimum height of 120&nbsp;cm for safety.</p>`, false),
    mk("fc_water", "fc_water_fac", "Are lockers and towels available?", `<p>Yes. Lockers, towels, and swimwear are available for rent near the entrance. A refundable deposit applies to lockers.</p>`, false),
    mk("fc_water", "fc_water_fac", "Is there a family or kids zone?", `<p>There is a dedicated kids' zone with shallow pools and gentle slides, plus family changing rooms.</p>`, false),
    mk("fc_gondola", null, "How long is the gondola ride and what will I see?", `<p>The gondola ride takes about <strong>15 minutes</strong> each way to the summit, offering panoramic views of the ridgeline and, in winter, the snow-covered valleys. A cafe and observation deck await at the top.</p>`, true),
    mk("fc_gondola", null, "Does the gondola run in bad weather?", `<p>The gondola may pause or stop during strong winds, thunderstorms, or heavy fog for safety. Check same-day notices at the station or in the app.</p>`, false),
    mk("fc_booking", null, "Which payment methods are accepted?", `<p>We accept major international credit cards (Visa, Mastercard, JCB, American Express) and popular local payment options. All prices are charged in KRW.</p>`, true),
    mk("fc_booking", null, "Can I book multiple products in one order?", `<p>Yes. Add multiple tickets and products to one cart and check out together — a single confirmation will list every item.</p>`, false),
    mk("fc_booking", null, "When will I receive my confirmation and coupon?", `<p>Your confirmation email and coupon(s) are issued <strong>immediately after payment</strong>. If you don't see them, check your spam folder or open My Bookings.</p>`, false),
    mk("fc_cancel", null, "How do I cancel my booking?", `<p>Go to <strong>My Bookings</strong>, open the order, and select the item(s) to cancel. Refund amounts follow each product's cancellation policy shown at checkout.</p>`, true),
    mk("fc_cancel", null, "How long do refunds take?", `<p>Refunds are returned to your original payment method. Card refunds typically take <strong>3–7 business days</strong> depending on your issuer.</p>`, false),
    mk("fc_cancel", null, "Can I partially cancel an order?", `<p>Yes. For orders with multiple coupons, you can cancel selected units while keeping the rest. Open the order in My Bookings and choose the units to cancel.</p>`, false),
    mk("fc_account", null, "Do I need an account to book?", `<p>You can browse without an account, but a login is required to complete a booking so we can issue and manage your coupons.</p>`, false),
    mk("fc_account", null, "How do I reset my password?", `<p>On the login screen, tap <strong>Forgot password</strong> and follow the email link to set a new one.</p>`, false),
    mk("fc_resort", "fc_resort_dining", "What dining options are available at the resort?", `<p>The resort offers Korean, Western, and Asian dining, cafes, and convenience stores. Operating hours vary by outlet and season.</p>`, false),
    mk("fc_resort", "fc_resort_parking", "Is parking available and is it free?", `<p>On-site parking is available. Standard parking is <strong>free</strong>; some premium areas may charge a fee during peak periods.</p>`, false),
    mk("fc_etc", null, "Where can I find lost items?", `<p>Please contact the information desk or CS Center with the date and location. Found items are held for 30 days.</p>`, false),
  ];
  return { cats, items };
}
function faqCanReseed() {
  try {
    const cats = JSON.parse(localStorage.getItem(STORAGE_FAQ_CATEGORIES) || "[]");
    const items = JSON.parse(localStorage.getItem(STORAGE_FAQ_ITEMS) || "[]");
    if ((!cats || !cats.length) && (!items || !items.length)) return true;
    return Array.isArray(cats) && cats.every((c) => /^fc_/.test(c.id));
  } catch (e) { return true; }
}
function ensureFaqSeedFront() {
  try {
    if (localStorage.getItem(STORAGE_FAQ_SEED_VER) === String(FAQ_SEED_VER)) return;
    if (faqCanReseed()) {
      const s = faqSeedData();
      localStorage.setItem(STORAGE_FAQ_CATEGORIES, JSON.stringify(s.cats));
      localStorage.setItem(STORAGE_FAQ_ITEMS, JSON.stringify(s.items));
    }
    localStorage.setItem(STORAGE_FAQ_SEED_VER, String(FAQ_SEED_VER));
  } catch (e) {}
}
function faqTxt(en, zh) { return (uiState.lang === "zh" && zh) ? zh : (en || zh || ""); }
function faqStripHtml(html) { const d = document.createElement("div"); d.innerHTML = String(html || ""); return (d.textContent || "").toLowerCase(); }
function faqVisibleItems() {
  const cats = loadFaqCats(); const byId = {}; cats.forEach((c) => (byId[c.id] = c));
  return loadFaqItemsF().filter((q) => {
    if (q.visibility === "N" || !q.cat1_id) return false;                 // 미노출·미분류 제외
    const c1 = byId[q.cat1_id]; if (!c1 || c1.visibility === "N") return false;
    if (q.cat2_id) { const c2 = byId[q.cat2_id]; if (!c2 || c2.visibility === "N" || c2.parent_id !== c1.id) return false; }
    return true;
  });
}
/* ═══ FAQ — 클룩 도움말 방식 (PO 11-30 A안) ═══
 *  홈: 큰 검색창 → 인기 질문(어드민 「상단 고정」) → 카테고리 카드 → 고객센터 안내
 *  카테고리: PC = 왼쪽 카테고리 목록 + 오른쪽 소분류별 질문 · 휴대폰 = 맨 위 카테고리 고르기
 *  검색: 결과 수 + 질문 목록(카테고리 경로) · 결과 없음이면 고객센터 안내 */
function renderFaqPage(app) {
  const cats = loadFaqCats();
  const byId = {}; cats.forEach((c) => (byId[c.id] = c));
  const tops = cats.filter((c) => c.depth === 1 && c.visibility !== "N").sort((a, b) => (a.order || 0) - (b.order || 0));
  const all = faqVisibleItems();
  const L = (ko, en) => (uiState.lang === "ko" ? (ko || en) : (en || ko));
  const qRaw = uiState.faq.q || "";
  const q = qRaw.trim().toLowerCase();
  const activeCat = tops.some((t) => t.id === uiState.faq.cat) ? uiState.faq.cat : "";
  const sortFn = (a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (a.order || 0) - (b.order || 0);
  const catRank = (it) => { const c = byId[it.cat1_id]; return c ? (c.order || 0) : 999; };
  const cnt = (id) => all.filter((it) => it.cat1_id === id).length;
  const catName = (c) => faqTxt(c.name_en, c.name_zh);
  const CHEV = `<svg class="fq2-chev" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.5l5 5 5-5"/></svg>`;
  const GO = `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 5l5 5-5 5"/></svg>`;
  const item = (it, withPath) => {
    const open = !!uiState.faq.open[it.id];
    const c1 = byId[it.cat1_id]; const c2 = it.cat2_id ? byId[it.cat2_id] : null;
    const path = [c1 && catName(c1), c2 && catName(c2)].filter(Boolean).join(" › ");
    return `<div class="fq2-item ${open ? "open" : ""}">
      <button type="button" class="fq2-q js-faq-q" data-id="${escapeHtml(it.id)}" aria-expanded="${open}">
        <span class="fq2-q-t">${withPath && path ? `<small>${escapeHtml(path)}</small>` : ""}${escapeHtml(faqTxt(it.question_en, it.question_zh))}</span>${CHEV}
      </button>
      ${open ? `<div class="fq2-a">${faqTxt(it.answer_en, it.answer_zh) || "<p>-</p>"}</div>` : ""}
    </div>`;
  };
  const box = (list, withPath) => `<div class="fq2-box">${list.map((it) => item(it, withPath)).join("")}</div>`;
  const help = `<div class="fq2-help"><div><b>${L("원하는 답을 찾지 못하셨나요?", "Still need help?")}</b><p>${L("고객센터로 문의해 주세요. 이메일 · WhatsApp · 카카오톡으로 답해 드립니다.", "Contact our CS Center by email, WhatsApp or KakaoTalk.")}</p></div><a href="#/info/cs" class="d-btn-outline btn-m">${L("고객센터", "Customer Service")}</a></div>`;
  const search = `<form class="fq2-search" id="faqSearchForm" onsubmit="return false">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="5.8"/><path d="M13.3 13.3L17 17"/></svg>
      <input type="text" id="faqSearch" placeholder="${escapeHtml(L("궁금한 내용을 검색해 보세요", "Search FAQs"))}" value="${escapeHtml(qRaw)}" autocomplete="off">
      ${qRaw ? `<button type="button" class="fq2-clear" id="faqClear" aria-label="Clear"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l8 8M11 3l-8 8"/></svg></button>` : ""}
      <button type="submit" class="d-btn-primary fq2-sbtn">${L("검색", "Search")}</button>
    </form>`;

  let body = "";
  if (q) {
    const list = all.filter((it) => faqTxt(it.question_en, it.question_zh).toLowerCase().includes(q) || faqStripHtml(faqTxt(it.answer_en, it.answer_zh)).includes(q))
      .sort((a, b) => (catRank(a) - catRank(b)) || sortFn(a, b));
    body = `<div class="fq2-res-h">${L(`“${escapeHtml(qRaw.trim())}” 검색 결과 ${list.length}건`, `${list.length} result${list.length === 1 ? "" : "s"} for “${escapeHtml(qRaw.trim())}”`)}</div>
      ${list.length ? box(list, true) : `<div class="fq2-empty">${L("검색 결과가 없습니다. 다른 단어로 찾아보시거나 고객센터로 문의해 주세요.", "No results. Try other words or contact our CS Center.")}</div>`}
      ${help}`;
  } else if (activeCat) {
    const c = byId[activeCat];
    const direct = all.filter((it) => it.cat1_id === activeCat && !it.cat2_id).sort(sortFn);
    const subs = cats.filter((x) => x.depth === 2 && x.parent_id === activeCat && x.visibility !== "N").sort((a, b) => (a.order || 0) - (b.order || 0))
      .map((s) => ({ s, list: all.filter((it) => it.cat2_id === s.id).sort(sortFn) })).filter((g) => g.list.length);
    const groups = (direct.length ? box(direct) : "") + subs.map((g) => `<h3 class="fq2-sub">${escapeHtml(catName(g.s))}</h3>${box(g.list)}`).join("");
    body = `<div class="fq2-crumb"><a href="javascript:void(0)" class="js-faq-home">FAQ</a>${GO}<span>${escapeHtml(catName(c))}</span></div>
      <div class="fq2-cat">
        <aside class="fq2-side">
          <button type="button" class="bk-input bk-select fq2-sel js-faq-sel" aria-haspopup="dialog">${escapeHtml(catName(c))} (${cnt(c.id)})</button>
          <nav class="fq2-nav"><button type="button" class="fq2-nav-i js-faq-cat" data-cat=""><span>${L("전체", "All")}</span><em>${all.length}</em></button>${tops.map((t) => `<button type="button" class="fq2-nav-i js-faq-cat ${t.id === activeCat ? "on" : ""}" data-cat="${escapeHtml(t.id)}"><span>${escapeHtml(catName(t))}</span><em>${cnt(t.id)}</em></button>`).join("")}</nav>
        </aside>
        <div class="fq2-main"><h2 class="fq2-h2">${escapeHtml(catName(c))}</h2>${groups || `<div class="fq2-empty">${L("등록된 질문이 없습니다.", "No questions yet.")}</div>`}${help}</div>
      </div>`;
  } else {
    const pop = all.filter((it) => it.pinned).sort((a, b) => (catRank(a) - catRank(b)) || ((a.order || 0) - (b.order || 0)));
    body = `${pop.length ? `<h2 class="fq2-h2">${L("자주 묻는 질문", "Popular questions")}</h2>${box(pop)}` : ""}
      <h2 class="fq2-h2">${L("카테고리별 보기", "Browse by category")}</h2>
      <div class="fq2-cards">${tops.map((t) => `<button type="button" class="fq2-card js-faq-cat" data-cat="${escapeHtml(t.id)}"><span class="fq2-card-t"><b>${escapeHtml(catName(t))}</b><small>${L(`질문 ${cnt(t.id)}개`, `${cnt(t.id)} question${cnt(t.id) === 1 ? "" : "s"}`)}</small></span>${GO}</button>`).join("")}</div>
      ${help}`;
  }

  app.innerHTML = `<div class="fq2">
    <section class="fq2-hero"><div class="fq2-hero-in">
      <h1 class="faq-title">${L("무엇을 도와드릴까요?", "How can we help you?")}</h1>
      ${search}
    </div></section>
    <div class="fq2-wrap">${body}</div>
  </div>`;

  const go = (patch) => { Object.assign(uiState.faq, patch, { open: {} }); renderFaqPage(app); window.scrollTo(0, 0); };
  const rerenderKeepFocus = () => { renderFaqPage(app); const el = document.getElementById("faqSearch"); if (el) { el.focus(); const v = el.value; el.value = ""; el.value = v; } };
  app.querySelector("#faqSearch")?.addEventListener("input", (e) => { uiState.faq.q = e.target.value; uiState.faq.open = {}; rerenderKeepFocus(); });
  app.querySelector("#faqSearchForm")?.addEventListener("submit", () => { uiState.faq.q = (app.querySelector("#faqSearch")?.value || ""); uiState.faq.open = {}; renderFaqPage(app); });
  app.querySelector("#faqClear")?.addEventListener("click", () => go({ q: "" }));
  app.querySelectorAll(".js-faq-cat").forEach((b) => b.addEventListener("click", () => go({ cat: b.getAttribute("data-cat"), q: "" })));
  // 휴대폰·태블릿 카테고리 고르기 = 아래에서 올라오는 목록 팝업 (PO 11-30)
  app.querySelector(".js-faq-sel")?.addEventListener("click", () => {
    const CK = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;
    const el = document.createElement("div"); el.className = "fq2-sh-root";
    el.innerHTML = `<div class="fq2-sh-dim"></div><div class="fq2-sh" role="dialog" aria-modal="true"><div class="fq2-sh-h"><h2>${L("카테고리", "Category")}</h2><button type="button" class="fq2-sh-x" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div>
      <div class="fq2-sh-list"><button type="button" class="fq2-sh-i" data-cat=""><span>${L("전체", "All")} <em>${all.length}</em></span></button>${tops.map((t) => `<button type="button" class="fq2-sh-i ${t.id === activeCat ? "on" : ""}" data-cat="${escapeHtml(t.id)}"><span>${escapeHtml(catName(t))} <em>${cnt(t.id)}</em></span>${t.id === activeCat ? CK : ""}</button>`).join("")}</div></div>`;
    const close = () => { el.remove(); document.body.style.overflow = ""; };
    el.querySelector(".fq2-sh-dim").addEventListener("click", close);
    el.querySelector(".fq2-sh-x").addEventListener("click", close);
    el.querySelectorAll(".fq2-sh-i").forEach((b) => b.addEventListener("click", () => { close(); go({ cat: b.dataset.cat, q: "" }); }));
    document.body.appendChild(el); document.body.style.overflow = "hidden";
  });
  app.querySelector(".js-faq-home")?.addEventListener("click", () => go({ cat: "", q: "" }));
  app.querySelectorAll(".js-faq-q").forEach((b) => b.addEventListener("click", () => { const id = b.getAttribute("data-id"); uiState.faq.open[id] = !uiState.faq.open[id]; const y = window.scrollY; renderFaqPage(app); window.scrollTo(0, y); }));
}

/* ═══════════════════════════════════════════════════════════
 * 투어 (Tour) — 프런트 PC 상품 상세 (투어상품-정책서 §13 · 2026-09-30 PO 확정 구성)
 *  - 데이터 = 어드민 저장값을 그대로 읽는다(high1_tour_*_v1). 프런트 전용 시드 없음(PO).
 *  - 판매가 = 어드민 tourSellPrice()와 같은 공식 · S19-C 날짜별 입금가·마진(개별/상속) 반영
 *  - 선택 순서 고정: 날짜 → 옵션 → 수량 (PO). 장바구니 없음 — [Book now] 바로 예약(PO)
 *  - 예약 마감 = 이용일 전날 23:59 (잠정 고정 · 어드민 컷오프 기능은 T-18에서 논의)
 * ═══════════════════════════════════════════════════════════ */
const STORAGE_TOUR_CATEGORIES_F = "high1_tour_categories_v1";
const STORAGE_TOUR_PRODUCTS_F = "high1_tour_products_v1";
const STORAGE_TOUR_RATES_F = "high1_tour_rates_v1";
const STORAGE_TOUR_ORDERS_F = "high1_tour_orders_v1";
const TOUR_ORDER_ACTIVE_F = ["CONFIRMED", "PARTIAL"]; // 인원 집계 대상(취소·이관 제외)
const TOUR_RATE_MIN_F = -49, TOUR_RATE_MAX_F = 99;
// 코드 데이터 라벨(글로서리 Track A 대응) — [KO, EN, ZH]
const TOUR_LABELS_F = {
  lang: { EN: ["영어", "English", "英语"], ZH: ["중국어", "Chinese", "中文"], KO: ["한국어", "Korean", "韩语"], JA: ["일본어", "Japanese", "日语"] },
  type: { JOIN: ["조인 그룹", "Join-in group", "拼团"], PRIVATE: ["프라이빗 투어", "Private tour", "私人团"] },
  meet: { MEETING_POINT: ["지정장소 미팅", "Meet at designated spot", "指定地点集合"], HOTEL_PICKUP: ["호텔 픽업", "Hotel pickup", "酒店接送"], CUSTOMER_PICKUP: ["고객 지정 장소", "Pickup at your location", "指定地点接送"] },
};
const TR_ICON = {
  globe: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  users: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  x: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  shield: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  clock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
  img: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
};
const tourL = (ko, en, zh) => (uiState.lang === "ko" ? ko : uiState.lang === "zh" ? (zh || en) : en);
const tl3 = (arr) => (!arr ? "" : uiState.lang === "ko" ? arr[0] : uiState.lang === "zh" ? arr[2] : arr[1]);
/** 콘텐츠 다국어(Track C) — ZH 화면에서 ZH가 있으면 ZH, 없으면 EN. KO 필드는 없음 → KO 화면도 EN */
/** 상세 이미지(PC) · 대표 썸네일 = PC 1번 (PO 2026-10-01) */
function tourImgsF(p) { return ((p && p.images && p.images.pc) || []).filter((m) => m && m.data_url).slice(0, 10); }
function tourThumbF(p) { const a = tourImgsF(p); return a.length ? a[0].data_url : ""; }
function tourTx(obj, base) { if (!obj) return ""; const en = obj[base + "_en"], zh = obj[base + "_zh"]; return (uiState.lang === "zh" && zh) ? zh : (en || zh || ""); }

function loadTourCatsF() { const a = ldJson(STORAGE_TOUR_CATEGORIES_F, []); return Array.isArray(a) ? a : []; }
function loadTourProductsF() { const a = ldJson(STORAGE_TOUR_PRODUCTS_F, []); return (Array.isArray(a) ? a : []).map(tourNormF); }
function loadTourRatesF() { const v = ldJson(STORAGE_TOUR_RATES_F, {}); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
function loadTourOrdersF() { const a = ldJson(STORAGE_TOUR_ORDERS_F, []); return Array.isArray(a) ? a : []; }
/** 방어적 정규화 — 어드민 v0.7.45+ 구조 기준(옵션별 itin·included). 빈 값만 채운다 */
function tourNormF(p) {
  (p.options || []).forEach((o) => {
    o.dates = o.dates || {};
    ["add", "exclude"].forEach((k) => { if (!Array.isArray(o.dates[k])) o.dates[k] = String(o.dates[k] || "").split(/[,\s]+/).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)); });
    o.itin = o.itin || {}; ["departures", "programs", "arrivals"].forEach((k) => { if (!Array.isArray(o.itin[k])) o.itin[k] = []; });
    if (!Array.isArray(o.included)) o.included = (p.content && p.content.included) || [];
    if (!Array.isArray(o.excluded)) o.excluded = (p.content && p.content.excluded) || [];
    o.qty_types = o.qty_types || [];
  });
  p.content = p.content || {}; p.images = p.images || {};
  // 이미지 구좌 정리(PO 2026-10-01): ~~thumb_pc·thumb_mo·hero_pc·hero_mo·gallery~~ → pc[] · mo[] (각 최대 10장 · 1번 = 대표 · 썸네일 겸용)
  if (!Array.isArray(p.images.pc) || !Array.isArray(p.images.mo)) {
    const im = p.images, g = im.gallery || [];
    const pc = [].concat(im.hero_pc || [], g); if (!pc.length) pc.push(...(im.thumb_pc || []));
    const mo = [].concat(im.hero_mo || [], g); if (!mo.length) mo.push(...(im.thumb_mo || []), ...pc);
    p.images = { pc: pc.filter((m) => m && m.data_url).slice(0, 10), mo: mo.filter((m) => m && m.data_url).slice(0, 10) };
  }
  return p;
}
/** 판매가 — 어드민 tourSellPrice()와 동일(정수 연산 · 10원 올림) */
function tourSellF(base, type, value) { return calcSellPriceF(base, type, value); } // 공통 함수 (통합정책서 4.1)
function tourIsBaseF(o, ds) { const d = o.dates || {}; if (!d.from || !d.to || ds < d.from || ds > d.to) return false; return (d.weekdays || []).includes(new Date(ds + "T00:00:00").getDay()); }
function tourSaleDatesF(o) {
  const d = o.dates || {}; const set = new Set();
  if (d.from && d.to && d.from <= d.to) { const cur = new Date(d.from + "T00:00:00"), end = new Date(d.to + "T00:00:00"); let g = 0; while (cur <= end && g++ < 800) { const ds = ymdFromDate(cur); if (tourIsBaseF(o, ds)) set.add(ds); cur.setDate(cur.getDate() + 1); } }
  (d.add || []).forEach((x) => set.add(x)); (d.exclude || []).forEach((x) => set.delete(x));
  return [...set].sort();
}
/** 예약 가능한 가장 이른 이용일 — 예약 마감 = 이용일 전날 23:59 (잠정, T-18) → 내일부터 */
function tourMinBookableF() { return addCalendarDaysYmd(todayKstYmd(), 1); }
/* ── 프라이빗 · 고객 지정 출발지·도착지(2026-10-13 PO · 사업부 협의 반영) ──
 *  출발지 kind="CUSTOMER": time~time_to = 출발 가능 시간 → 고객 입력 pickup_custom = { time(10분 단위), place } — 1곳 · 지도 링크 없음
 *  도착지 kind="CUSTOMER": 도착 시각 없음(정시 도착 컴플레인 방지) · 옵션당 1곳 → 고객 입력 dropoff_custom = { place } (10-13 '출발 장소와 동일' 체크 폐지 · 구 데이터 same:true는 출발 장소로 표시) */
function tourStopCustomF(s) { return !!(s && s.kind === "CUSTOMER"); }
function tourStopTimeF(s) { return s ? (tourStopCustomF(s) && s.time_to ? `${s.time}–${s.time_to}` : s.time || "") : ""; }
function tourHmF(t) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "")); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
function tourPickupSlotsF(s) { // 출발 가능 시간 안 10분 단위
  const a = tourHmF(s && s.time), b = tourHmF(s && (s.time_to || s.time)); const out = [];
  if (a == null || b == null) return out;
  for (let m = a; m <= b; m += 10) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return out;
}
/** 고객 입력 출발 정보 — 구 데이터(배열)는 첫 장소만 */
function tourPickupOfF(o) { const v = o && o.pickup_custom; return Array.isArray(v) ? (v[0] || null) : (v || null); }
function tourArrCustomF(op) { return op && op.itin ? (op.itin.arrivals || []).find(tourStopCustomF) || null : null; }
/** 운행 시각 — 도착 시각이 없으면(고객 지정 도착) 시작만 "06:00~" */
function tourRangeF(t) { return t && t.start ? (t.end ? `${t.start}–${t.end}` : `${t.start}~`) : "--:--"; }
function tourPickupLabelF(o, pick) {
  if (tourStopCustomF(pick)) { const x = tourPickupOfF(o); return x ? `${x.time} ${x.place}` : ""; }
  return pick ? `${pick.time} ${tourTx(pick, "name")}` : "";
}
function tourPickupHtmlF(o, pick) {
  if (tourStopCustomF(pick)) { const x = tourPickupOfF(o); return x ? `<div><strong>${escapeHtml(x.time || "")}</strong> ${escapeHtml(x.place || "")}</div><div class="tr-hint">${escapeHtml(tourL("고객 지정 장소", "Your chosen location", "您指定的地点"))}</div>` : "-"; }
  return pick ? `<div><strong>${escapeHtml(pick.time)}</strong> ${escapeHtml(tourTx(pick, "name"))}${pick.map_url ? ` · <a href="${escapeHtml(pick.map_url)}" target="_blank" rel="noopener" class="tr-link">${tourL("지도", "Map", "地图")} ↗</a>` : ""}</div>` : "-";
}
function tourDropoffTextF(o, pick) {
  const d = o && o.dropoff_custom; if (!d) return "";
  if (d.same) { const x = tourPickupOfF(o); const pl = x ? x.place : pick && !tourStopCustomF(pick) ? tourTx(pick, "name") : ""; return tourL("출발 장소와 동일", "Same as departure place", "与出发地点相同") + (pl ? ` (${pl})` : ""); }
  return d.place || "";
}
function tourBlankPickupF() { return { time: "", place: "" }; }
function tourBlankDropoffF() { return { place: "" }; }
/** 수정 화면 초기값 — 구 데이터(출발 장소와 동일)는 출발 장소를 채워 보여준다 */
function tourDropoffInitF(o) { const d = o && o.dropoff_custom; if (!d) return tourBlankDropoffF(); if (d.same) { const x = tourPickupOfF(o); return { place: x ? x.place : "" }; } return { place: d.place || "" }; }
/** 고객 지정 입력 — 출발(시간·장소) / 도착(출발 장소와 동일 · 장소). 예약 화면 · 마이페이지 수정 공용 */
function tourPickupFormF(stop, pf, err) {
  const slots = tourPickupSlotsF(stop);
  return `<div class="trb-pc"><div class="trb-pc-g">
      <label><span class="bk-label">${tourL("출발 시간", "Departure time", "出发时间")} *</span><select class="bk-input js-tpc" data-k="time"><option value="">--:--</option>${slots.map((t) => `<option value="${t}" ${pf.time === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
      <label><span class="bk-label">${tourL("출발 장소 (호텔명 · 주소)", "Departure place (hotel or address)", "出发地点（酒店名或地址）")} *</span><input class="bk-input js-tpc" data-k="place" maxlength="120" value="${escapeHtml(pf.place || "")}" placeholder="${escapeHtml(tourL("예) 롯데호텔 서울 정문", "e.g. Lotte Hotel Seoul, main entrance"))}"></label>
    </div>${err ? `<div class="bk-err" style="margin-top:4px">${escapeHtml(err)}</div>` : ""}</div>`;
}
function tourDropoffFormF(arr, it, df, err) {
  return `<div class="trb-pickbox"><div class="trb-pick-t">${escapeHtml(tourTx(arr, "name"))} <span class="tr-cpick">${escapeHtml(tourL("고객 지정", "You choose", "自选地点"))}</span></div>${tourTx(arr, "detail") ? `<div class="tkf-detail-html trb-pick-d">${tourTx(arr, "detail")}</div>` : ""}${tourTx(it, "arr_notice") ? `<div class="tr-note">${escapeHtml(tourTx(it, "arr_notice"))}</div>` : ""}</div>
    <div class="trb-pc"><label><span class="bk-label">${tourL("도착 장소 (호텔명 · 주소)", "Drop-off place (hotel or address)", "下车地点（酒店名或地址）")} *</span><input class="bk-input js-tdc" maxlength="120" value="${escapeHtml(df.place || "")}" placeholder="${escapeHtml(tourL("예) 명동역 6번 출구", "e.g. Myeongdong Station Exit 6"))}"></label>
      ${err ? `<div class="bk-err" style="margin-top:4px">${escapeHtml(err)}</div>` : ""}</div>`;
}
function tourWireCustomF(root, pf, df, redraw) {
  root.querySelectorAll(".js-tpc").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { pf[el.dataset.k] = el.value; }));
  root.querySelector(".js-tdc")?.addEventListener("input", (e) => { df.place = e.target.value; });
}
function tourValidateCustomF(pick, arr, pf, df) {
  const e = {};
  if (tourStopCustomF(pick)) {
    if (!tourPickupSlotsF(pick).includes(pf.time)) e.pickup_custom = tourL(`출발 시간을 선택하세요(${tourStopTimeF(pick)}).`, `Select a departure time (${tourStopTimeF(pick)}).`);
    else if (!String(pf.place || "").trim()) e.pickup_custom = tourL("출발 장소(호텔명 · 주소)를 입력하세요.", "Enter the departure place.");
  }
  if (arr && !String(df.place || "").trim()) e.dropoff_custom = tourL("도착 장소(호텔명 · 주소)를 입력하세요.", "Enter the drop-off place.");
  return e;
}
function tourCleanPickupF(pf) { return { time: pf.time, place: String(pf.place || "").trim() }; }
function tourCleanDropoffF(df) { return { place: String(df.place || "").trim() }; }

/** 옵션 출발·종료 시각 — 가장 이른 출발지 / 가장 늦은 도착지 */
function tourTimesF(o) {
  const pick = (l) => (l || []).map((s) => s.time).filter((t) => /^\d{1,2}:\d{2}$/.test(t || "")).sort();
  const dep = pick(o.itin.departures), arr = pick(o.itin.arrivals);
  return { start: dep[0] || "", end: arr.length ? arr[arr.length - 1] : "" };
}
/** 무료취소 = 이용일 N일 전 00:00 (정책 v0.4-10: 일 단위 통일 · 구 시간 단위는 올림 변환) */
function tourFcPartsF(fc) { const n = Number(fc && fc.value); if (!fc || !n) return null; const d = fc.unit === "HOUR" ? Math.max(1, Math.ceil(n / 24)) : n; return { d, hh: "00" }; }
/** 선택한 이용일 기준 실제 무료취소 마감 문구 */
function tourFcDeadlineF(fc, ds) {
  const x = tourFcPartsF(fc); if (!x || !ds) return "";
  const dl = addCalendarDaysYmd(ds, -x.d);
  const pretty = uiState.lang === "ko" ? dl : new Date(dl + "T00:00:00").toLocaleDateString(uiState.lang === "zh" ? "zh-CN" : "en-US", { year: "numeric", month: "short", day: "numeric" });
  return tourL(`${pretty} 00:00까지 무료 취소`, `Free cancellation until ${pretty}, 00:00`, `${pretty} 00:00前可免费取消`);
}
function tourFreeCancelLineF(fc) {
  const x = tourFcPartsF(fc); if (!x) return "";
  return tourL(`이용일 ${x.d}일 전 ${x.hh}:00까지 무료 취소`, `Free cancellation until ${x.hh}:00, ${x.d} day${x.d > 1 ? "s" : ""} before the tour date`, `出行日前${x.d}天${x.hh}:00前可免费取消`);
}
function tourCatVisF(catId) { const c = loadTourCatsF().find((x) => x.id === catId); return !!c && c.visibility !== "N"; }
/** 상품 프런트 노출 — 카테고리·상품 노출 + 판매기간 + 노출 옵션 1개 이상 */
function tourProductVisibleF(p) {
  const t = todayKstYmd();
  if (!p || p.visibility === "N" || !tourCatVisF(p.category_id)) return false;
  if (p.sale_start_date && t < p.sale_start_date) return false;
  if (p.sale_end_date && t > p.sale_end_date) return false;
  return (p.options || []).some((o) => o.visibility !== "N");
}
function tourVisibleOptionsF(p) { return (p.options || []).filter((o) => o.visibility !== "N").slice().sort((a, b) => (a.order || 0) - (b.order || 0)); }
/** 날짜별 입금가·마진 → 수량유형별 판매가 (S19-C 개별/상속) */
function tourDayPricesF(p, o, ds, rates) {
  const e = ((rates || loadTourRatesF())[`${p.id}|${o.id}`] || {})[ds] || {};
  let mt = o.margin && o.margin.type === "amount" ? "amount" : "rate", mv = o.margin ? o.margin.value : 0;
  if (e.m != null && e.m !== "") { if (typeof e.m === "object") { mt = e.m.t === "amount" ? "amount" : "rate"; mv = e.m.v; } else mv = e.m; }
  return (o.qty_types || []).map((q) => { const base = e.p && e.p[q.id] !== undefined && e.p[q.id] !== "" ? e.p[q.id] : q.base_price; return { q, sell: tourSellF(base, mt, mv), base: Number(base) || 0, mt, mv }; }); // base·mt·mv = 예약 시점 스냅샷용(S19-D 정산)
}
function tourFromPriceF(p) {
  const vals = []; tourVisibleOptionsF(p).forEach((o) => (o.qty_types || []).forEach((q) => { const s = tourSellF(q.base_price, o.margin && o.margin.type, o.margin && o.margin.value); if (s != null) vals.push(s); }));
  return vals.length ? Math.min(...vals) : null;
}
/** 날짜·옵션 상태 — 정책 §13.3 판정 순서(미노출 → 최대인원 → 최소인원). 인원 숫자는 화면에 쓰지 않는다 */
function tourDayStateF(p, o, ds, ctx) {
  const e = (ctx.rates[`${p.id}|${o.id}`] || {})[ds] || {};
  const heads = ctx.heads[`${o.id}|${ds}`] || 0;
  const sale = ctx.sale[o.id].has(ds);
  if (!sale || ds < ctx.minDate) return { ok: false, st: "none", heads };
  if (e.closed) return { ok: false, st: "closed", heads };
  const max = o.max_pax === "" || o.max_pax == null ? null : Number(o.max_pax);
  if (max != null && heads >= max) return { ok: false, st: "full", heads, max };
  const min = Number(o.min_pax) || 1;
  return { ok: true, st: "ok", heads, max, min }; // v0.8.67 PO: 최소인원 = 안내용(조인 행사) → ~~출발 확정/모집 중~~ 구분 폐지
}
function tourCtxF(p) {
  const rates = loadTourRatesF(); const heads = {};
  loadTourOrdersF().filter((x) => x.product_id === p.id && TOUR_ORDER_ACTIVE_F.includes(x.status)).forEach((x) => { const k = `${x.option_id}|${x.date}`; heads[k] = (heads[k] || 0) + (x.qty || []).reduce((s, q) => s + (Number(q.count) || 0), 0); });
  const sale = {}; (p.options || []).forEach((o) => { sale[o.id] = new Set(tourSaleDatesF(o)); });
  return { rates, heads, sale, minDate: tourMinBookableF() };
}
const TOUR_ST_LABEL = { ok: ["예약 가능", "Available", "可预订"], full: ["예약마감", "Sold out", "已售罄"], closed: ["예약마감", "Unavailable", "不可预订"] };

/* ─── GNB: Tour ▾ 카테고리(노출 + 노출 상품 있음) ─── */
function renderTourGnb() {
  const menu = document.getElementById("tourNavMenu"); if (!menu) return;
  const prods = loadTourProductsF().filter(tourProductVisibleF);
  const cats = loadTourCatsF().filter((c) => c.visibility !== "N" && prods.some((p) => p.category_id === c.id)).sort((a, b) => (a.order || 0) - (b.order || 0));
  menu.innerHTML = cats.length ? cats.map((c) => `<a href="#/tour/cat/${encodeURIComponent(c.id)}" data-ic="${/private|vehicle|car|프라이빗|차량/i.test((c.id || "") + " " + (c.name_en || "") + " " + (c.name_ko || "")) ? "car" : "bus"}">${escapeHtml(tourTx(c, "name"))}</a>`).join("") : `<span style="display:block;padding:9px 18px;font-size:12px;color:#999">${tourL("판매 중인 투어가 없습니다", "No tours available")}</span>`;
  gnbDecorate(menu);
}
/* ─── 카테고리 진입: 노출 상품 1개 → 바로 상세 / 2개 이상 → 목록 / 0개 → 안내 (PO) ─── */
function renderTourCategory(app, catId) {
  const cat = loadTourCatsF().find((c) => c.id === catId);
  const list = loadTourProductsF().filter((p) => p.category_id === catId && tourProductVisibleF(p));
  if (cat && cat.visibility !== "N" && list.length === 1) { location.replace("#/tour/p/" + encodeURIComponent(list[0].id)); return; }
  const cards = list.map((p) => { const img = tourImgsF(p)[0]; const from = tourFromPriceF(p);
    return `<a class="tr-lcard" href="#/tour/p/${encodeURIComponent(p.id)}"><div class="tr-lcard-img">${img ? `<img src="${escapeHtml(img.data_url)}" alt="">` : ""}</div><div class="tr-lcard-b"><div class="tr-lcard-t">${escapeHtml(tourTx(p, "name"))}</div><div class="tr-lcard-p">${from != null ? `${tourL("최저", "From", "起")} <strong>${formatWon(from)}</strong>` : ""}</div></div></a>`; }).join("");
  app.innerHTML = `<div class="content-wrap" style="padding-top:32px"><h1 class="tr-title">${escapeHtml(cat ? tourTx(cat, "name") : "Tour")}</h1>
    ${list.length && cat && cat.visibility !== "N" ? `<div class="tr-lgrid">${cards}</div>` : `<div class="tkf-empty" style="padding:40px 0">${tourL("판매 중인 투어가 없습니다.", "No tours are available.", "暂无可预订的行程。")}</div>`}</div>`;
}

/* ─── 투어 상품 상세 (#/tour/p/:id) — v0.8.55 피드백 반영(PO 2026-09-30) ─── */
function tourStateF(pid) {
  if (!uiState.tour || uiState.tour.pid !== pid) uiState.tour = { pid, date: "", optId: "", qty: {}, month: "", viewOpt: "", open: {}, incMore: false, excMore: false, ovMore: false, fold: {}, notice: "", moved: {} };
  return uiState.tour;
}
/** 이미지 확대 보기(라이트박스) — 갤러리·프로그램·출발지 상세 이미지 공용. ‹ › 이동 · Esc/배경 클릭 닫기 */
function trLightbox(urls, start) {
  if (!urls || !urls.length) return;
  let i = Math.max(0, Math.min(urls.length - 1, start || 0));
  document.getElementById("trLb")?.remove();
  const el = document.createElement("div"); el.id = "trLb"; el.className = "tr-lb";
  const draw = () => {
    el.innerHTML = `<button type="button" class="tr-lb-x" aria-label="close">✕</button>
      ${urls.length > 1 ? `<button type="button" class="tr-lb-nav prev" aria-label="prev">‹</button><button type="button" class="tr-lb-nav next" aria-label="next">›</button>` : ""}
      <div class="tr-lb-stage"><img src="${escapeHtml(urls[i])}" alt=""></div>
      <div class="tr-lb-cnt">${i + 1} / ${urls.length}</div>
      ${urls.length > 1 ? `<div class="tr-lb-thumbs">${urls.map((u, k) => `<img src="${escapeHtml(u)}" data-k="${k}" class="${k === i ? "on" : ""}" alt="">`).join("")}</div>` : ""}`;
    el.querySelector(".tr-lb-x").onclick = close;
    el.querySelector(".prev") && (el.querySelector(".prev").onclick = (e) => { e.stopPropagation(); i = (i - 1 + urls.length) % urls.length; draw(); });
    el.querySelector(".next") && (el.querySelector(".next").onclick = (e) => { e.stopPropagation(); i = (i + 1) % urls.length; draw(); });
    el.querySelectorAll(".tr-lb-thumbs img").forEach((t) => (t.onclick = (e) => { e.stopPropagation(); i = Number(t.dataset.k); draw(); }));
  };
  const onKey = (e) => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft" && urls.length > 1) { i = (i - 1 + urls.length) % urls.length; draw(); } if (e.key === "ArrowRight" && urls.length > 1) { i = (i + 1) % urls.length; draw(); } };
  function close() { el.remove(); document.removeEventListener("keydown", onKey); }
  el.addEventListener("click", (e) => { if (e.target === el || e.target.classList.contains("tr-lb-stage")) close(); });
  document.addEventListener("keydown", onKey);
  // 손가락으로 넘기기 (모바일 · 12-02)
  let tx = null; el.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  el.addEventListener("touchend", (e) => { if (tx == null || urls.length < 2) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 40) { i = (i + (dx < 0 ? 1 : -1) + urls.length) % urls.length; draw(); } }, { passive: true });
  draw(); document.body.appendChild(el);
}
/** 스티키 네비 스크롤 연동 하이라이트 — 네비 바로 아래에 걸친 섹션을 활성화 */
function trScrollSpy() {
  const nav = document.querySelector(".tr-nav"); if (!nav) return;
  const btns = [...nav.querySelectorAll(".place-nav-btn[data-sec]")];
  const line = (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--topbar-h"), 10) || 64) + (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10) || 52) + 24;
  let cur = btns[0] && btns[0].dataset.sec;
  btns.forEach((b) => { const s = document.getElementById("tr-sec-" + b.dataset.sec); if (s && s.getBoundingClientRect().top - line <= 0) cur = b.dataset.sec; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && btns.length) cur = btns[btns.length - 1].dataset.sec; // 맨 아래 = 마지막 섹션
  btns.forEach((b) => b.classList.toggle("active", b.dataset.sec === cur));
}
if (!window.__trSpyBound) { window.__trSpyBound = true; window.addEventListener("scroll", () => { if (document.querySelector(".tr-nav")) trScrollSpy(); }, { passive: true }); }

const TR_FOLD_H = 300; // Story·Guide·Policy 접힘 높이(px) — PO 2026-09-30 확정(제안값)
function renderTourDetail(app, pid) {
  const p = loadTourProductsF().find((x) => x.id === pid);
  if (!p || !tourProductVisibleF(p)) { app.innerHTML = `<div class="content-wrap" style="padding-top:60px"><div class="tkf-empty">${tourL("판매 중인 투어가 아닙니다.", "This tour is not available.", "该行程暂不可预订。")}</div></div>`; return; }
  const S = tourStateF(pid);
  const ctx = tourCtxF(p);
  const opts = tourVisibleOptionsF(p);
  const optById = (id) => opts.find((o) => o.id === id);
  if (S.optId && !optById(S.optId)) { S.optId = ""; S.qty = {}; }
  const selOpt = optById(S.optId) || null;
  const viewOpt = optById(S.viewOpt) || selOpt || opts[0];
  const rerender = () => { const y = window.scrollY; renderTourDetail(app, pid); window.scrollTo(0, y); };
  const letter = (o) => String.fromCharCode(65 + opts.indexOf(o));

  /* 히어로 — A안: 티켓·숙소와 같은 풀와이드 배너 + 이미지 안 상품명(최대 2줄) + [Gallery] */
  // 히어로 슬라이더 — 개발환경 숙소 히어로와 같은 형태. 히어로 1 + 갤러리 앞 4 = 최대 5장, 좌우 무한 반복(PO). 갤러리 버튼 없음(PO)
  const slides = tourImgsF(p).map((m) => m.data_url); // PC 상세 이미지 최대 10장 · 1번 = 대표(PO 2026-10-01)
  if (!(S.heroIdx >= 0 && S.heroIdx < slides.length)) S.heroIdx = 0;
  // 디자인 3차 투어 상세 머리 (12-02) — 경로 · 상품명 · 사진 모자이크(누르면 기존 사진 크게 보기) · 모바일 넘기기
  const trCat = loadTourCatsF().find((c) => c.id === p.category_id);
  const nImgT = slides.length;
  const hero = `<div class="st-w">
      <div class="st-head"><nav class="st-kick tk-crumb" aria-label="Breadcrumb"><a href="#/tour/search">${escapeHtml(tourL("투어", "Tours", "旅游"))}</a>${trCat ? `${SR_CHEV_R}<span>${escapeHtml(tourTx(trCat, "name"))}</span>` : ""}</nav>
        <h1 class="st-h1">${escapeHtml(tourTx(p, "name"))}</h1></div>
      ${nImgT ? `<div class="st-galw"><div class="st-gal n${Math.min(nImgT, 5)}" id="stGal">${slides.map((u, i) => `<button type="button" class="st-ph${i >= 5 ? " xtra" : ""} js-tr-ph" data-i="${i}" aria-label="Photo ${i + 1}"><img src="${escapeHtml(u)}" alt="" ${i ? 'loading="lazy"' : ""}>${(i === 2 && nImgT > 3) || (i === 4 && nImgT > 5) ? `<span class="st-all">${escapeHtml(tourL(`사진 ${nImgT}장 모두 보기`, `See all ${nImgT} photos`, `查看全部 ${nImgT} 张`))}</span>` : ""}</button>`).join("")}</div><span class="st-gcnt" id="stGcnt">1 / ${nImgT}</span></div>` : ""}
    </div>`;

  /* ══ 디자인 3차 투어 상세 본문 (12-03) — 기능·정책은 기존 그대로(날짜 먼저 · 옵션별 운영일 · 잔여석 · 날짜 바꾸면 안내 후 초기화 · 회원 예약), 모양만 디자인 ══ */
  const isPriv = p.tour_type === "PRIVATE"; // 가격 단위 = 차량(프라이빗) / 사람(조인)
  const unitN = (n) => isPriv ? tourL(`차량 ${n}대`, `${n} vehicle${n === 1 ? "" : "s"}`, `${n}辆车`) : tourL(`${n}명`, `${n} ${n === 1 ? "person" : "people"}`, `${n}人`);
  const fmtD = (ds) => { if (!ds) return ""; if (uiState.lang === "ko") return ds; return new Date(ds + "T00:00:00").toLocaleDateString(uiState.lang === "zh" ? "zh-CN" : "en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" }); };
  const optLabel = (o) => { const nm = tourTx(o, "name"); return new RegExp(`^${letter(o)}\\s*[:：]`).test(nm) ? nm : `${tourL(`옵션 ${letter(o)}`, `Option ${letter(o)}`, `套餐 ${letter(o)}`)} · ${nm}`; }; // 라이브 옵션명은 「A : …」로 시작 → 글자 두 번 안 나오게
  const textHtml = (s) => String(s || "").split(/\n{2,}/).map((x) => x.trim()).filter(Boolean).map((x) => `<p>${escapeHtml(x).replace(/\n/g, "<br>")}</p>`).join("");

  /* Overview — 정보 상자(언어 · 투어 유형 · 만나는 곳 + 초록 조건 줄) + 소개(3줄 · 더 보기) */
  const langs = (p.guide_langs || []).map((c) => tl3(TOUR_LABELS_F.lang[c]) || c).join(" · ");
  const fcLine = tourFreeCancelLineF(p.free_cancel);
  const facts = `<div class="st-box tr-facts">
      <div><span class="k2">${tourL("가이드 언어", "Languages", "导游语言")}</span><span class="v">${escapeHtml(langs || "-")}</span></div>
      <div><span class="k2">${tourL("투어 유형", "Tour type", "行程类型")}</span><span class="v">${escapeHtml(tl3(TOUR_LABELS_F.type[p.tour_type]) || p.tour_type || "-")}</span></div>
      <div><span class="k2">${tourL("만나는 곳", "Meeting", "集合方式")}</span><span class="v">${escapeHtml(tl3(TOUR_LABELS_F.meet[p.meeting_type]) || p.meeting_type || "-")}</span></div>
      <div class="tr-tconds">${fcLine ? `<span>${SR_CHECK}${escapeHtml(fcLine)}</span>` : ""}<span>${SR_CHECK}${tourL("예약 즉시 확정", "Instant confirmation", "即时确认")}</span></div></div>`;
  const ov = tourTx(p.content, "overview");
  const overview = `<section id="tr-sec-overview" class="st-sec tkd-sec"><div class="tr-ov">${facts}
      ${ov ? `<div class="st-box st-desc${S.ovMore ? "" : " clamp"}"><h3>Description</h3><div class="st-dbody">${textHtml(ov)}</div><button type="button" class="st-more js-tr-ovmore">${escapeHtml(S.ovMore ? tourL("접기", "Show less", "收起") : tourL("더 보기", "Show more", "展开"))}${D_CHEV_D(16)}</button></div>` : ""}</div></section>`;

  /* ① 날짜 — 디자인 .tcal (PC 2달 · 모바일 1달 · 예약 가능일 = 보라 점) */
  const dayAgg = {}; // ds → { ok } · 판매일인데 모든 옵션 불가 = 예약마감
  opts.forEach((o) => ctx.sale[o.id].forEach((ds) => {
    if (ds < ctx.minDate) return;
    const s = tourDayStateF(p, o, ds, ctx); const a = dayAgg[ds] || (dayAgg[ds] = { ok: false });
    if (s.ok) a.ok = true;
  }));
  const saleDays = Object.keys(dayAgg).sort();
  if (S.date && !(dayAgg[S.date] && dayAgg[S.date].ok)) { S.date = ""; S.optId = ""; S.qty = {}; }
  const monthOf = (ds) => ds.slice(0, 7);
  const addM = (ym, n) => { const [y, m] = ym.split("-").map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
  const firstOk = saleDays.find((d) => dayAgg[d].ok) || saleDays[0] || ctx.minDate;
  if (!S.month) S.month = monthOf(S.date || firstOk);
  const calN = window.innerWidth >= 768 ? 2 : 1; // 태블릿부터 2달 (모바일 1달)
  const minM = monthOf(saleDays[0] || ctx.minDate), maxM = monthOf(saleDays[saleDays.length - 1] || ctx.minDate);
  if (S.month < minM) S.month = minM;
  const wd = tourL("일월화수목금토", "SMTWTFS", "日一二三四五六").split("");
  const monthHtml = (ym) => {
    const [cy, cm] = ym.split("-").map(Number); const firstDow = new Date(cy, cm - 1, 1).getDay(), lastDay = new Date(cy, cm, 0).getDate();
    const cells = []; for (let i = 0; i < firstDow; i++) cells.push("<span></span>");
    for (let dd = 1; dd <= lastDay; dd++) {
      const ds = `${cy}-${String(cm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`; const a = dayAgg[ds];
      const cls = a ? (a.ok ? " av" : " full") : "";
      cells.push(`<button type="button" class="day${cls}${S.date === ds ? " sel" : ""}" ${a && a.ok ? `data-d="${ds}"` : "disabled"} aria-label="${escapeHtml(fmtD(ds))}${a ? ` · ${escapeHtml(tl3(TOUR_ST_LABEL[a.ok ? "ok" : "full"]))}` : ""}"><span>${dd}</span></button>`);
    }
    while (cells.length % 7) cells.push("<span></span>");
    const wk = []; for (let i = 0; i < cells.length; i += 7) wk.push(`<div class="wk">${cells.slice(i, i + 7).join("")}</div>`);
    const title = uiState.lang === "ko" ? `${cy}년 ${cm}월` : new Date(cy, cm - 1, 1).toLocaleDateString(uiState.lang === "zh" ? "zh-CN" : "en-US", { year: "numeric", month: "long" });
    return `<div class="dm"><div class="dm-t">${title}</div><div class="wds">${wd.map((w) => `<span>${w}</span>`).join("")}</div><div class="dm-days">${wk.join("")}</div></div>`;
  };
  const lastShown = addM(S.month, calN - 1);
  const cal = `<div class="tcal">
      <div class="dnav"><button type="button" class="dnav-b js-tr-mon" data-m="-1" ${S.month <= minM ? "disabled" : ""} aria-label="Previous month">${D_CHEV_L}</button><span class="tdate-s">${S.date ? `<b>${escapeHtml(fmtD(S.date))}</b>` : tourL("날짜를 선택하세요", "Select a date", "请选择日期")}</span><button type="button" class="dnav-b js-tr-mon" data-m="1" ${lastShown >= maxM ? "disabled" : ""} aria-label="Next month">${D_CHEV_R}</button></div>
      <div class="dmonths">${Array.from({ length: calN }, (_, i) => monthHtml(addM(S.month, i))).join("")}</div>
      <div class="tlegend"><span><i></i>${tl3(TOUR_ST_LABEL.ok)}</span><span><i class="no"></i>${tl3(TOUR_ST_LABEL.full)}</span><span class="tr-cut">${tourL("이용일 전날까지 예약할 수 있습니다", "Book by the day before the tour", "最晚需提前1天预订")}</span></div></div>`;

  /* ② 옵션 — 디자인 .topt (글자 원 + 이름 한 줄 · 금액 없음 = 라이브와 같음 · PO 12-03) · 날짜를 먼저 고른다(기존 흐름) */
  const optRows = opts.map((o) => {
    const s = S.date ? tourDayStateF(p, o, S.date, ctx) : null; const can = !!(s && s.ok);
    const tag = !S.date || can ? "" : `<span class="na">${(s.st === "full" || s.st === "closed") ? tl3(TOUR_ST_LABEL.full) : tourL("운영하지 않는 날", "Not available", "当日不运营")}</span>`;
    return `<button type="button" class="topt" role="radio" data-o="${escapeHtml(o.id)}" aria-pressed="${S.optId === o.id}" aria-checked="${S.optId === o.id}" ${can ? "" : "disabled"}><span class="lt">${letter(o)}</span><span class="tx"><b>${escapeHtml(tourTx(o, "name"))}</b></span>${tag}</button>`;
  }).join("");

  /* ③ 수량 — 디자인 .passbox (옵션 이름 + 단위 안내 · 권종 줄 · ± ) · 잔여석·최대 20 제한은 기존 그대로 */
  let total = 0, cnt = 0; const lines = []; let qtyHtml;
  if (selOpt && S.date) {
    const st = tourDayStateF(p, selOpt, S.date, ctx); const prices = tourDayPricesF(p, selOpt, S.date, ctx.rates);
    const remain = st.max != null ? Math.max(0, st.max - st.heads) : null;
    const curSum = Object.values(S.qty).reduce((a, b) => a + (b || 0), 0);
    const rowsH = prices.map(({ q, sell }) => { const n = S.qty[q.id] || 0; if (n && sell != null) { total += sell * n; cnt += n; lines.push({ q, sell, n }); }
      return `<li class="opt${n ? " on-cart" : ""}"><div class="on"><b>${escapeHtml(tourTx(q, "name") || "-")}</b><span class="vd">${isPriv ? tourL("차량 1대", "per vehicle", "每辆车") : tourL("1인", "per person", "每人")}</span></div><span class="op">${sell == null ? "-" : formatWon(sell)}</span>
        <div class="stp"><button type="button" class="js-tr-q" data-q="${escapeHtml(q.id)}" data-d="-1" ${n <= 0 ? "disabled" : ""} aria-label="Remove one">${D_MINUS}</button><output aria-live="polite">${n}</output><button type="button" class="js-tr-q" data-q="${escapeHtml(q.id)}" data-d="1" ${(remain != null && curSum >= remain) || curSum >= 20 || sell == null ? "disabled" : ""} aria-label="Add one">${D_PLUS}</button></div></li>`; }).join("");
    const few = remain != null && remain <= 5 ? `<p class="tr-few">${escapeHtml(tourL("이 날짜는 잔여 좌석이 얼마 남지 않았습니다.", "Only a few spots left for this date.", "该日期名额所剩不多。"))}</p>` : "";
    qtyHtml = `<div class="passbox tqty"><div class="pass-h"><div><b>${escapeHtml(fmtD(S.date))} · ${escapeHtml(optLabel(selOpt))}</b><span>${isPriv ? tourL("차량 1대 가격", "Price per vehicle", "每辆车价格") : tourL("1인 가격", "Price per person", "每人价格")}</span></div></div><ul class="opts">${rowsH}</ul>${few}</div>`;
  } else qtyHtml = `<div class="passbox tqty"><p class="ph">${tourL("옵션을 먼저 선택하세요", "Select an option first", "请先选择套餐")}</p></div>`;
  const anyPick = !!(S.date || S.optId || cnt);
  const noteAt = !S.date ? 1 : !S.optId ? 2 : 3; // 안내 문구 = 지금 고를 단계 제목 바로 위 (PO 12-03)
  const warn = (n) => S.notice && noteAt === n ? `<div class="tr-warn">${escapeHtml(S.notice)}</div>` : "";
  const optBox = `<section id="tr-sec-options" class="st-sec tkd-sec"><div class="tk-sh"><h2 class="st-h2">${tourL("투어 날짜 · 옵션", "Tour date & options", "出行日期及套餐")}</h2>${anyPick ? `<button type="button" class="lnk js-tr-reset">${tourL("초기화", "Reset", "重置")}</button>` : ""}</div>
      <div class="tr-steps">
        <div class="qstep" id="tr-step-1">${warn(1)}<h3><span class="no">1</span>${tourL("날짜 선택", "Select a date", "选择日期")}</h3>${saleDays.length ? cal : `<div class="tkf-empty">${tourL("예약 가능한 날짜가 없습니다.", "No dates available.", "暂无可预订日期。")}</div>`}</div>
        <div class="qstep" id="tr-step-2">${warn(2)}<h3><span class="no">2</span>${tourL("옵션 선택", "Select an option", "选择套餐")}${!S.date ? `<small>${tourL("먼저 날짜를 선택하세요", "Select a date first", "请先选择日期")}</small>` : ""}</h3><div class="topts" role="radiogroup" aria-label="Options">${optRows}</div></div>
        <div class="qstep" id="tr-step-3">${warn(3)}<h3><span class="no">3</span>${tourL("수량 선택", "Select quantity", "选择数量")}</h3>${qtyHtml}</div>
      </div></section>`;

  /* 가격 상자(PC 오른쪽 · 따라옴) + 하단 바·시트(태블릿·모바일) — 티켓 장바구니와 같은 상자 */
  const from = tourFromPriceF(p); const vt = selOpt ? tourTimesF(selOpt) : null;
  const fcDl = S.date ? tourFcDeadlineF(p.free_cancel, S.date) : "";
  const cnote = (fcDl || fcLine) ? `<p class="tr-cnote">${SR_CHECK}<span>${escapeHtml(fcDl || fcLine)}</span></p>` : "";
  const grp = cnt ? `<div class="tkc-grp"><div class="tkc-gh"><b>${escapeHtml(optLabel(selOpt))}</b></div>${lines.map((l) => `<div class="tkc-ci"><span class="n"><span class="nm">${escapeHtml(tourTx(l.q, "name"))}</span><small>× ${l.n}</small></span><span class="p">${formatWon(l.sell * l.n)}</span><button type="button" class="tkc-x js-tr-rm" data-q="${escapeHtml(l.q.id)}" aria-label="Remove">${D_CLOSE}</button></div>`).join("")}</div>` : "";
  const head = `<div class="tkc-h"><h3>${SR_IC("fill_ticket", "tkc-hic")}${tourL("내 투어", "Your tour", "我的行程")}</h3></div>`;
  const cart = cnt
    ? `<div class="tkc tr-cart">${head}
        <div class="tr-tsum"><div><span>${tourL("날짜", "Date", "日期")}</span><b>${escapeHtml(fmtD(S.date))}</b></div>${vt && vt.start ? `<div><span>${tourL("시간", "Time", "时间")}</span><b>${escapeHtml(tourRangeF(vt))}</b></div>` : ""}<div><span>${tourL("옵션", "Option", "套餐")}</span><b>${letter(selOpt)}</b></div></div>
        <div class="tkc-items">${grp}</div>
        <div class="tkc-tot"><span>${escapeHtml(tourL("합계 ", "Total ", "合计 ") + unitN(cnt))}</span><b>${formatWon(total)}</b></div>
        <button type="button" class="d-btn-primary tkc-go js-tr-book">${tourL("예약하기", "Book now", "立即预订")}</button>${cnote}
        ${currentUser() ? "" : `<p class="tkc-mem">${SR_CHECK}<span>${tourL("로그인 후 예약", "Sign in to book", "登录后预订")}</span></p>`}</div>`
    : `<div class="tkc tr-cart">${head}
        <div class="tkc-pv"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${srAmtHtml(from || 0, "", true)}</div>${cnote}
        <p class="tkc-empty">${S.date || S.optId ? tourL("수량을 고르면 합계가 보입니다.", "Choose a quantity to see the total.", "选择数量后显示合计。") : tourL("날짜와 옵션을 선택하세요.", "Choose a date and an option.", "请选择日期和套餐。")}</p>
        <button type="button" class="d-btn-primary tkc-go js-tr-goopt">${tourL("옵션 선택", "Select options", "选择套餐")}</button></div>`;
  const aside = `<aside class="tk-cart tr-cartw">${cart}</aside>`;
  const shOpen = !!uiState.trSheet && cnt > 0; if (!cnt) uiState.trSheet = false;
  const bar = cnt
    ? `<div class="tkc-bar${shOpen ? " lift" : ""}"><button type="button" class="tkc-sum js-tr-sheet" aria-expanded="${shOpen}"><span class="lc-pk">${escapeHtml(unitN(cnt))}</span><span class="tkc-sum-r"><span class="lc-amt"><span class="cur">KRW</span><b>${total.toLocaleString("en-US")}</b></span><span class="tkc-view">${tourL(shOpen ? "닫기" : "담은 내역", shOpen ? "Hide" : "View", shOpen ? "收起" : "查看")}${D_CHEV_D(16)}</span></span></button><button type="button" class="d-btn-primary tkc-go js-tr-book">${tourL("예약하기", "Book now", "立即预订")}</button></div>`
    : `<div class="tkc-bar"><div class="tkc-sum"><span class="lc-pk">${escapeHtml(t("memberRate"))}</span>${srAmtHtml(from || 0, "", true)}</div><button type="button" class="d-btn-primary tkc-go js-tr-goopt">${tourL("옵션 선택", "Select options", "选择套餐")}</button></div>`;
  const sheet = shOpen ? `<div class="tkc-dim js-tr-sheetx"></div><div class="tkc-sheet" role="dialog" aria-label="Your tour"><div class="sh-handle"><i></i></div><div class="tkc-sh-h"><h2>${tourL("내 투어", "Your tour", "我的行程")}</h2></div><div class="tkc-items"><div class="tr-tsum"><div><span>${tourL("날짜", "Date", "日期")}</span><b>${escapeHtml(fmtD(S.date))}</b></div>${vt && vt.start ? `<div><span>${tourL("시간", "Time", "时间")}</span><b>${escapeHtml(tourRangeF(vt))}</b></div>` : ""}</div>${grp}${cnote}</div></div>` : "";

  /* Itinerary & inclusions — 옵션 칸(회색 바) → 시간 + Expand all → 세로 일정(시간 | 점 | 내용) → 포함/불포함 2단 */
  const it = viewOpt.itin; const vtt = tourTimesF(viewOpt); const nameOf = (s) => tourTx(s, "name");
  const deps = it.departures.slice().sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const arrs = it.arrivals.slice().sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const ptOf = (s) => `<span class="pt">${tourStopTimeF(s) ? `<em>${escapeHtml(tourStopTimeF(s))}</em>` : ""}${escapeHtml(nameOf(s))}${tourStopCustomF(s) ? ` <span class="tr-cpick">${escapeHtml(tourL("고객 지정", "You choose", "自选地点"))}</span>` : ""}</span>`;
  const stopMore = (list, note) => list.map((s) => `${tourTx(s, "detail") || (s.map_url && !tourStopCustomF(s)) ? `<div class="tr-stopd"><b>${escapeHtml(nameOf(s))}</b>${s.map_url && !tourStopCustomF(s) ? ` <a href="${escapeHtml(s.map_url)}" target="_blank" rel="noopener" class="lnk">${tourL("지도 보기", "Open map", "查看地图")}</a>` : ""}${tourTx(s, "detail") ? `<div class="tkf-detail-html js-tr-lbgroup">${tourTx(s, "detail")}</div>` : ""}</div>` : ""}`).join("") + (note ? textHtml(note) : "");
  const steps = [];
  if (deps.length) steps.push({ tm: deps[0].time ? `${deps[0].time}~` : "", b: tourL("출발", "Departure", "出发"), pts: deps.map(ptOf).join(""), more: stopMore(deps, tourTx(it, "notice")) });
  it.programs.forEach((g, i) => {
    const stay = g.stay_min !== "" && g.stay_min != null ? tourL(`${g.stay_min}분 체류`, `${g.stay_min >= 60 ? `${Math.floor(g.stay_min / 60)} hr${g.stay_min % 60 ? " " + (g.stay_min % 60) + " min" : ""}` : g.stay_min + " min"} stay`, `停留${g.stay_min}分钟`) : "";
    steps.push({ tm: `${g.time_from || ""}${g.time_to ? "–" + g.time_to : ""}`, b: tourTx(g, "name"), pts: stay ? `<span class="pt">${escapeHtml(stay)}</span>` : "",
      more: `${tourTx(g, "desc") ? textHtml(tourTx(g, "desc")) : ""}${(g.images || []).length ? `<div class="ths">${g.images.map((m, k) => `<img src="${escapeHtml(m.data_url)}" alt="" loading="lazy" class="js-tr-pimg" data-p="${i}" data-k="${k}">`).join("")}</div>` : ""}` });
  });
  if (arrs.length) { const last = arrs[arrs.length - 1]; steps.push({ tm: tourStopCustomF(arrs[0]) || !last.time ? "" : `${arrs[0].time}~`, b: tourL("도착", "Arrival", "抵达"), pts: arrs.map(ptOf).join(""), more: stopMore(arrs, tourTx(it, "arr_notice")), end: true }); }
  const hasMore = steps.some((s) => s.more);
  const itOpen = !!S.itiOpen;
  const incCol = (arr, kind) => { const all = (arr || []).filter((x) => x && (x.en || x.zh)); return `<ul>${all.map((x) => `<li>${kind === "in" ? SR_CHECK : D_CLOSE}<span>${escapeHtml((uiState.lang === "zh" && x.zh) ? x.zh : (x.en || x.zh || ""))}</span></li>`).join("") || "<li>-</li>"}</ul>`; };
  const itinSec = `<section id="tr-sec-itin" class="st-sec tkd-sec"><h2 class="st-h2">${tourL("일정 · 포함 사항", "Itinerary & inclusions", "行程与费用包含")}</h2>
      <div class="iti">
        ${opts.length > 1 ? `<div class="szs" role="group" aria-label="Option" style="--n:${opts.length}">${opts.map((o) => `<button type="button" class="sz js-tr-otab" data-o="${escapeHtml(o.id)}" aria-pressed="${o.id === viewOpt.id}"><span class="k">${escapeHtml(tourL(`옵션 ${letter(o)}`, `Option ${letter(o)}`, `套餐 ${letter(o)}`))}</span><span class="d">${escapeHtml(tourTx(o, "name"))}</span></button>`).join("")}</div>` : ""}
        <div class="st-box tr-itibox"><div class="iti-h"><b>${escapeHtml(tourRangeF(vtt))}</b>${hasMore ? `<button type="button" class="lnk js-tr-all">${itOpen ? tourL("접기", "Collapse", "收起") : tourL("펼치기", "Expand", "展开")}${D_CHEV_D(16)}</button>` : ""}</div>
          ${steps.length ? `<ol class="tl${itOpen ? " open" : ""}">${steps.map((s) => `<li><span class="tm">${escapeHtml(s.tm)}</span><span class="dt${s.end ? " end" : ""}"><i></i></span><div class="bd"><b>${escapeHtml(s.b)}</b>${s.pts}${s.more ? `<div class="more">${s.more}</div>` : ""}</div></li>`).join("")}</ol>` : `<div class="tkf-empty">${tourL("일정 정보가 없습니다.", "No itinerary.", "暂无行程。")}</div>`}</div>
        <div class="st-box incx"><div><h3>${tourL("포함", "Included", "费用包含")}</h3>${incCol(viewOpt.included, "in")}</div><div class="x"><h3>${tourL("불포함", "Not included", "费用不含")}</h3>${incCol(viewOpt.excluded, "ex")}</div></div>
      </div></section>`;

  /* Story(사진이 길어 접기 · 더 보기) · Guide · Policy(취소 규정 상자 + 추가 정책) */
  const fx = tourFcPartsF(p.free_cancel);
  const story = tourTx(p.content, "story"), guide = tourTx(p.content, "guide"), pol = tourTx(p.content, "policy");
  const polBox = `<div class="rm-callout tk-cx"><b>${SR_CHECK}${tourL("취소 규정", "Cancellation policy", "取消政策")}</b>
      ${fx ? `<span>${escapeHtml(tourL(`고객 변심: 이용일 ${fx.d}일 전 ${fx.hh}:00까지 전액 환불, 이후 환불 불가`, `Change of mind: full refund until ${fx.hh}:00, ${fx.d} day${fx.d > 1 ? "s" : ""} before the tour date. No refund after that.`, `个人原因：出行日前${fx.d}天${fx.hh}:00前全额退款，之后不予退款。`))}</span>` : ""}
      <span>${escapeHtml(tourL("당사 사유 취소(운영 불가·기상 등): 시점과 무관하게 전액 환불", "Cancelled by us (operational reasons, weather, etc.): full refund regardless of timing.", "因运营原因取消（无法运营、天气等）：无论何时均全额退款。"))}</span></div>`;
  const rest = `
      <section id="tr-sec-story" class="st-sec tkd-sec"><h2 class="st-h2">Story</h2><div class="st-box tr-story${S.fold.story ? " open" : ""}"><div class="sfold tkf-detail-html">${story || `<div class="tkf-empty">-</div>`}</div><button type="button" class="st-more js-tr-fold" data-fold="story" hidden>${escapeHtml(S.fold.story ? tourL("접기", "Show less", "收起") : tourL("더 보기", "Show more", "展开"))}${D_CHEV_D(16)}</button></div></section>
      <section id="tr-sec-guide" class="st-sec tkd-sec"><h2 class="st-h2">Guide</h2><div class="st-box tk-rich tkf-detail-html tr-rich">${guide || `<div class="tkf-empty">-</div>`}</div></section>
      <section id="tr-sec-policy" class="st-sec tkd-sec"><h2 class="st-h2">Policy</h2><div class="st-box tk-rich tr-rich">${polBox}${pol ? `<div class="tkf-detail-html">${pol}</div>` : ""}</div></section>`;

  const secs = [["overview", "Overview"], ["options", tourL("투어", "Tours", "行程")], ["itin", tourL("일정", "Itinerary", "行程安排")], ["story", "Story"], ["guide", "Guide"], ["policy", "Policy"]];
  app.innerHTML = `<div class="stx trx">${hero}
    <nav class="st-tabs tr-nav" id="stTabs" aria-label="Sections"><div class="st-w st-tabs-in">${secs.map(([k, l], i) => `<button type="button" class="st-tab place-nav-btn ${i === 0 ? "active" : ""}" data-sec="${k}">${escapeHtml(l)}</button>`).join("")}</div></nav>
    <div class="st-w tk-layout"><div class="tk-main">${overview}${optBox}${itinSec}${rest}</div>${aside}</div></div>
    <div class="tkc-barw tr-barw">${sheet}${bar}</div>`;
  document.body.classList.add("st-page");
  document.documentElement.style.overflow = shOpen ? "hidden" : "";
  app.querySelectorAll(".js-tr-ph").forEach((b) => b.addEventListener("click", () => trLightbox(slides, Number(b.dataset.i) || 0)));
  { const g = app.querySelector("#stGal"), gc = app.querySelector("#stGcnt"); g?.addEventListener("scroll", () => { if (gc) gc.textContent = `${Math.round(g.scrollLeft / Math.max(1, g.clientWidth)) + 1} / ${nImgT}`; }, { passive: true }); }

  /* 소개 3줄 이하면 [더 보기] 숨김 · Story 접힘 높이보다 짧으면 버튼 숨김(사진 로드 후 다시 판정) */
  const ovb = app.querySelector(".trx .st-desc.clamp .st-dbody"); if (ovb && ovb.scrollHeight <= ovb.clientHeight + 2) { app.querySelector(".js-tr-ovmore")?.remove(); app.querySelector(".trx .st-desc")?.classList.remove("clamp"); }
  const measure = () => { const box = app.querySelector(".tr-story"); if (!box) return; const f = box.querySelector(".sfold"); box.classList.remove("short"); const long = box.classList.contains("open") || f.scrollHeight > f.clientHeight + 10; box.classList.toggle("short", !long); const b = box.querySelector(".js-tr-fold"); if (b) b.hidden = !long; };
  measure(); app.querySelectorAll(".tr-story img").forEach((im) => { if (!im.complete) im.addEventListener("load", measure, { once: true }); });
  trScrollSpy();
  /* 단계 자동 이동 (PO 12-03) — 단계마다 처음 1회만. 검색 카드 진입 = 날짜·옵션 가능 ③ / 옵션 마감 ② / 전부 마감 ① */
  const M = S.moved || (S.moved = {});
  const stepGo = (n, smooth) => requestAnimationFrame(() => document.getElementById("tr-step-" + n)?.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "auto" }));
  if (S.scrollOpt) { S.scrollOpt = false; if (noteAt >= 2) M.d = true; if (noteAt === 3) M.o = true; stepGo(noteAt, false); }
  else if (S.goStep) { const n = S.goStep; S.goStep = 0; stepGo(n, true); }
  if (!window.__trCalBp) { window.__trCalBp = true; let bp = window.innerWidth >= 768; window.addEventListener("resize", () => { const nb = window.innerWidth >= 768; if (nb !== bp) { bp = nb; if (document.querySelector(".trx .tcal") && uiState.tour) { const a = document.getElementById("app"); const y = window.scrollY; renderTourDetail(a, uiState.tour.pid); window.scrollTo(0, y); } } }); } // 1달 ↔ 2달

  /* 이벤트 */
  const go = (sec) => document.getElementById("tr-sec-" + sec)?.scrollIntoView({ behavior: "smooth", block: "start" });
  app.querySelectorAll(".place-nav-btn[data-sec]").forEach((b) => b.addEventListener("click", () => go(b.dataset.sec)));
  app.querySelectorAll(".js-tr-pimg").forEach((im) => im.addEventListener("click", () => { const g = it.programs[Number(im.dataset.p)]; trLightbox((g.images || []).map((m) => m.data_url), Number(im.dataset.k)); }));
  app.querySelectorAll(".js-tr-lbgroup").forEach((box) => { const urls = [...box.querySelectorAll("img")].map((x) => x.getAttribute("src")); box.querySelectorAll("img").forEach((x, k) => { x.style.cursor = "zoom-in"; x.addEventListener("click", () => trLightbox(urls, k)); }); });
  app.querySelector(".js-tr-ovmore")?.addEventListener("click", () => { S.ovMore = !S.ovMore; rerender(); });
  app.querySelectorAll(".js-tr-fold").forEach((b) => b.addEventListener("click", () => { S.fold[b.dataset.fold] = !S.fold[b.dataset.fold]; rerender(); }));
  app.querySelectorAll(".js-tr-mon").forEach((b) => b.addEventListener("click", () => { S.month = addM(S.month, Number(b.dataset.m)); rerender(); }));
  app.querySelectorAll(".tcal .day[data-d]").forEach((b) => b.addEventListener("click", () => {
    const ds = b.dataset.d; S.notice = "";
    if (S.optId) { const o = optById(S.optId); const s = o && tourDayStateF(p, o, ds, ctx); if (!s || !s.ok) { S.notice = tourL("선택한 옵션은 이 날짜에 예약할 수 없어 옵션과 수량을 초기화했습니다.", "The selected option is not available on this date, so the option and quantity were reset.", "所选套餐在该日期不可预订，已重置套餐和数量。"); S.optId = ""; S.qty = {}; } else S.qty = {}; }
    S.date = ds;
    if (!M.d) { M.d = true; if (S.optId) { M.o = true; S.goStep = 3; } else S.goStep = 2; } // 처음 고른 날짜 → ② (옵션이 남아 있으면 ③)
    rerender();
  }));
  app.querySelectorAll(".topt[data-o]").forEach((b) => b.addEventListener("click", () => { if (b.disabled) return; S.notice = ""; if (S.optId !== b.dataset.o) { S.qty = {}; if (!M.o) { M.o = true; S.goStep = 3; } } S.optId = b.dataset.o; S.viewOpt = b.dataset.o; rerender(); }));
  app.querySelectorAll(".js-tr-q").forEach((b) => b.addEventListener("click", () => { const k = b.dataset.q; S.qty[k] = Math.max(0, (S.qty[k] || 0) + Number(b.dataset.d)); rerender(); }));
  app.querySelectorAll(".js-tr-rm").forEach((b) => b.addEventListener("click", () => { S.qty[b.dataset.q] = 0; rerender(); }));
  app.querySelector(".js-tr-reset")?.addEventListener("click", () => { Object.assign(S, { date: "", optId: "", qty: {}, notice: "", month: "", moved: {} }); uiState.trSheet = false; rerender(); });
  app.querySelectorAll(".js-tr-goopt").forEach((b) => b.addEventListener("click", () => go("options")));
  app.querySelectorAll(".js-tr-sheet").forEach((b) => b.addEventListener("click", () => { uiState.trSheet = !uiState.trSheet; rerender(); }));
  app.querySelectorAll(".js-tr-sheetx").forEach((b) => b.addEventListener("click", () => { uiState.trSheet = false; rerender(); }));
  app.querySelectorAll(".js-tr-otab").forEach((b) => b.addEventListener("click", () => { S.viewOpt = b.dataset.o; rerender(); }));
  app.querySelector(".js-tr-all")?.addEventListener("click", () => { S.itiOpen = !S.itiOpen; rerender(); });
  app.querySelectorAll(".js-tr-book").forEach((b) => b.addEventListener("click", () => {
    if (!selOpt || !S.date || !cnt) { go("options"); return; }
    uiState.trSheet = false; document.documentElement.style.overflow = "";
    uiState.tourBooking = { product_id: p.id, option_id: selOpt.id, date: S.date, qty: lines.map((l) => ({ qty_type: l.q.id, name: tourTx(l.q, "name"), count: l.n, sell_price: l.sell })), total };
    if (!requireLogin("#/tour/booking")) return; // 회원 전용(§9.2)
    location.hash = "#/tour/booking";
  }));
}
/* ─── 투어 예약·결제 (정책 §9.2 · §13.6-A/B · §13.7) — ② 예약 정보 입력 #/tour/booking → ③ 결제 #/tour/payment → 완료 #/tour/done ───
 *  - 회원 전용. 예약자 1~5명(카드형 인라인 · 1번 = 회원 정보 자동 · 삭제 불가) · 출발지 셀렉트 + 정보 박스 · 선호 언어 · 요청사항 200자 · 약관(목업)
 *  - 결제 직전 재확인(미노출·정원·예약 마감·가격 변동) → 예약 생성(high1_tour_orders_v1, status CONFIRMED · pay paid) + 확정 메일 목업 */
const TOUR_MESSENGERS = [
  { code: "WECHAT", label: "WeChat", kind: "phone" }, { code: "WHATSAPP", label: "WhatsApp", kind: "phone" },
  { code: "LINE", label: "LINE", kind: "id" }, { code: "KAKAO", label: "KakaoTalk", kind: "id" },
];
const TOUR_BOOKER_MAX = 5;
const TOUR_REQUEST_MAX = 200;
function tourBlankBookerF() { return { lastName: "", firstName: "", nationality: "", email: "", phoneCc: "+82", phone: "", messenger: "", messengerId: "" }; }
/** 예약 컨텍스트 재계산 — 상품·옵션 노출, 날짜 예약 가능, 정원, 현재 판매가 */
function tourBookCtxF(b) {
  if (!b) return null;
  const p = loadTourProductsF().find((x) => x.id === b.product_id); if (!p || !tourProductVisibleF(p)) return { err: "product" };
  const o = tourVisibleOptionsF(p).find((x) => x.id === b.option_id); if (!o) return { err: "option" };
  const ctx = tourCtxF(p); const st = tourDayStateF(p, o, b.date, ctx);
  if (!st.ok) return { err: "date", p, o };
  const need = (b.qty || []).reduce((s, q) => s + (Number(q.count) || 0), 0);
  if (st.max != null && st.heads + need > st.max) return { err: "full", p, o };
  const prices = tourDayPricesF(p, o, b.date, ctx.rates);
  const lines = (b.qty || []).map((q) => { const pr = prices.find((x) => x.q.id === q.qty_type); return pr ? { q: pr.q, count: q.count, sell: pr.sell, deposit: pr.base, margin: { t: pr.mt, v: Number(pr.mv) || 0 } } : null; }).filter(Boolean);
  const total = lines.reduce((s, l) => s + (l.sell || 0) * l.count, 0);
  return { p, o, st, lines, total, times: tourTimesF(o) };
}
function tourCtxErrMsgF(err) {
  return { product: tourL("판매가 종료된 투어입니다.", "This tour is no longer available."), option: tourL("선택한 옵션을 더 이상 예약할 수 없습니다.", "The selected option is no longer available."),
    date: tourL("선택한 날짜를 더 이상 예약할 수 없습니다(예약 마감 또는 판매 중지).", "The selected date is no longer available."), full: tourL("선택한 날짜의 남은 자리가 부족합니다.", "Not enough spots left on the selected date.") }[err] || tourL("예약할 수 없습니다.", "Unable to book.");
}
/** 요약 상자 — 숙소 예약 요약과 같은 틀 (PO 11-30): 사진 · 카테고리(보라) + 유형 · 상품명 · 옵션 · 일정 · 취소 · 요금 상세(VAT) · 총액 */
function tourBookSummaryF(c, b) {
  const img = tourThumbF(c.p);
  const cat = loadTourCatsF().find((x) => x.id === c.p.category_id);
  const fx = tourFcPartsF(c.p.free_cancel);
  const dl = fx && b.date ? addCalendarDaysYmd(b.date, -fx.d) : "";
  const fc = dl ? tourL(`${fmtYMDw(dl)} 00:00까지 무료 취소`, `Free cancellation until ${fmtYMDw(dl)} 00:00`, `${fmtYMDw(dl)} 00:00前可免费取消`) : "";
  const letter = String.fromCharCode(65 + tourVisibleOptionsF(c.p).indexOf(c.o));
  const pv = c.p.tour_type === "PRIVATE";
  return `<div class="bk-summary">
    ${img ? `<div class="bk-sum-img"><img src="${escapeHtml(img)}" alt=""></div>` : ""}
    <div class="bk-sum-body">
      <div class="d-ovl-row"><span class="d-ovl">${escapeHtml(cat ? tourL(cat.name_ko || cat.name_en, cat.name_en, cat.name_zh) : "")}</span><span class="rec-kind">${escapeHtml(pv ? tourL("프라이빗", "Private", "私人团") : tourL("조인", "Join-in", "拼团"))}</span></div>
      <div class="bk-sum-prod">${escapeHtml(tourTx(c.p, "name"))}</div>
      <div class="bk-sum-room"><b class="tr-pc-l">${letter}</b> ${escapeHtml(tourTx(c.o, "name"))}</div>
      <dl class="bk-sum-dl">
        <div><dt>${tourL("이용일", "Date", "日期")}</dt><dd>${escapeHtml(fmtYMDw(b.date))}</dd></div>
        ${c.times.start ? `<div><dt>${tourL("운행", "Time", "时间")}</dt><dd>${escapeHtml(tourRangeF(c.times))}</dd></div>` : ""}
        <div><dt>${tourL("인원", "Guests", "人数")}</dt><dd>${c.lines.map((l) => `${escapeHtml(tourTx(l.q, "name"))} × ${l.count}`).join("<br>")}</dd></div>
      </dl>
      ${fc ? `<div class="bk-cancel free">${escapeHtml(fc)}</div><p class="bk-sum-note">${escapeHtml(tourL("무료취소 마감 이후에는 환불되지 않습니다. 당사 사유(운영 불가·기상 등)로 취소되면 시점과 무관하게 전액 환불됩니다.", "No refund after that. If we cancel (operational reasons, weather, etc.), you get a full refund regardless of timing."))}</p>` : ""}
      <div class="bk-price">
        <div class="bk-price-h">${tourL("요금 상세", "Price details", "价格明细")}</div>
        ${c.lines.map((l) => `<div class="bk-price-row"><span>${escapeHtml(tourTx(l.q, "name"))} ${formatWon(l.sell)} × ${l.count}</span><b>${formatWon(l.sell * l.count)}</b></div>`).join("")}
        <div class="bk-price-row"><span>${tourL("부가세", "VAT", "增值税")}</span><b class="bk-vat">${tourL("포함", "Included", "已含")}</b></div>
      </div>
      <div class="bk-total"><span>${tourL("결제 금액", "Total", "总金额")}</span><strong>${formatWon(c.total)}</strong></div>
    </div>
  </div>`;
}

function tourStepsF(n) { // 숙소와 같은 단계 표시 (PO 11-30 · 2026-10-01 「Detail → Payment」 이름 유지 + 완료)
  return bkStepsHtml(n, tourL, [tourL("예약 정보", "Detail", "填写信息"), tourL("결제", "Payment", "付款"), tourL("완료", "Done", "完成")]);
}
function tourTermsModalF(title) { // 숙소 약관 팝업과 같은 틀 (PO 11-30) · 원문 미확보 → 준비 중
  const el = document.createElement("div"); el.className = "bk-terms-dim";
  el.innerHTML = `<div class="bk-terms" role="dialog" aria-modal="true"><div class="bk-terms-h"><h3></h3><button type="button" class="bk-terms-x" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div><div class="bk-terms-b"></div></div>`;
  el.querySelector("h3").textContent = title;
  el.querySelector(".bk-terms-b").textContent = tourL("약관 전문은 준비 중입니다. (원문 미확보 · 프로토타입)", "The full terms are being prepared. (Prototype — original text not yet received)", "条款全文正在准备中。");
  const close = () => { el.remove(); document.removeEventListener("keydown", esc); };
  const esc = (e) => { if (e.key === "Escape") close(); };
  el.addEventListener("click", (e) => { if (e.target === el || e.target.closest(".bk-terms-x")) close(); });
  document.addEventListener("keydown", esc);
  document.body.appendChild(el);
}

/* ② 예약 정보 입력 */
function renderTourBooking(app) {
  const b = uiState.tourBooking;
  if (!b) { app.innerHTML = `<div class="bk-wrap"><div class="tkf-empty">${tourL("선택한 예약 정보가 없습니다.", "No booking in progress.")}</div></div>`; return; }
  if (!requireLogin("#/tour/booking")) return;
  const c = tourBookCtxF(b);
  if (!c || c.err) { uiAlert(tourCtxErrMsgF(c && c.err)); location.hash = "#/tour/p/" + encodeURIComponent(b.product_id); return; }
  window.scrollTo(0, 0); // 진입 시 맨 위부터 표시 — 입력 중 재렌더는 rerender()가 위치를 복원
  const u = currentUser(); const prof = (u && loadProfile(u.email)) || null;
  const f = b.form || (b.form = { bookers: [Object.assign(tourBlankBookerF(), {
      lastName: (prof && prof.lastName) || "", firstName: (prof && prof.firstName) || "", nationality: (prof && prof.nationality) || "",
      email: (prof && prof.email) || (u && u.email) || "", phoneCc: (prof && prof.phoneCc) || "+82", phone: (prof && prof.phone) || "" })],
    pickup_id: "", lang: "", request: "", agree: { privacy: false, transfer: false, marketing: false }, errors: {} });
  const deps = c.o.itin.departures.slice().sort((a, x) => String(a.time).localeCompare(String(x.time)));
  const onlyCustom = deps.length === 1 && tourStopCustomF(deps[0]); // 고객 지정 1곳뿐 → 자동 선택 · 셀렉트 숨김
  if (onlyCustom && !f.pickup_id) f.pickup_id = deps[0].id;
  const pick = deps.find((s) => s.id === f.pickup_id);
  const arrC = tourArrCustomF(c.o);
  if (!f.pickup_custom || Array.isArray(f.pickup_custom)) f.pickup_custom = tourBlankPickupF();
  if (!f.dropoff_custom) f.dropoff_custom = tourBlankDropoffF();
  const natOpts = (v) => `<option value="">${tourL("선택", "Select", "请选择")}</option>` + NATIONALITIES.map((n) => `<option value="${escapeHtml(n)}" ${v === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");
  const ccOpts = (v) => PHONE_CCS.map((x) => `<option value="${escapeHtml(x)}" ${v === x ? "selected" : ""}>${escapeHtml(x)}</option>`).join("");
  const E = f.errors || {};
  const err = (k) => (E[k] ? `<div class="bk-err" style="margin-top:4px">${escapeHtml(E[k])}</div>` : "");
  const bookerCard = (g, i) => tourBookerCardF(g, i, E); // 마이페이지 정보 수정과 공용
  const langs = c.p.guide_langs || [];
  const fcLine = tourFcDeadlineF(c.p.free_cancel, b.date);
  const agreeAll = f.agree.privacy && f.agree.transfer && f.agree.marketing;
  const canNext = f.agree.privacy && f.agree.transfer;
  app.innerHTML = `<div class="bk-wrap trb-wrap">${tourStepsF(1)}
    <div class="bk-grid">
      <div class="bk-main">
        <h2 class="bk-title">${tourL("예약 정보 입력", "Booking details", "填写预订信息")}</h2>
        <div class="bk-note">${tourL("예약자는 연락 대상입니다(최대 5명). 참가 인원은 선택하신 수량으로 정해집니다. 안내 메일은 예약자 전원에게 발송됩니다.", "Travellers are contact persons (up to 5). The number of participants is the quantity you selected. Notices are emailed to all travellers.")}</div>
        <h3 class="trb-h">${tourL("예약자 정보", "Traveller information", "预订人信息")}</h3>
        ${f.bookers.map(bookerCard).join("")}
        ${f.bookers.length < TOUR_BOOKER_MAX ? `<button type="button" class="trb-add js-trb-add">+ ${tourL("예약자 추가", "Add traveller", "添加预订人")} <span class="tr-hint">(${f.bookers.length}/${TOUR_BOOKER_MAX})</span></button>` : `<div class="tr-hint" style="margin:6px 0">${tourL("예약자는 최대 5명까지 등록할 수 있습니다.", "Up to 5 travellers.")}</div>`}
        <h3 class="trb-h">${tourL("출발 정보", "Departure", "出发信息")}</h3>
        ${onlyCustom ? "" : `<label class="bk-label">${tourL("픽업 / 미팅 지점", "Pickup / meeting point", "上车/集合地点")}${REQ}</label>
        <select class="bk-input bk-select js-trf${E.pickup ? " bk-invalid" : ""}" data-k="pickup_id" data-rr="1"><option value="">${tourL("선택하세요", "Select", "请选择")}</option>${deps.map((s) => `<option value="${escapeHtml(s.id)}" ${f.pickup_id === s.id ? "selected" : ""}>${escapeHtml(tourStopTimeF(s))} · ${escapeHtml(tourTx(s, "name"))}</option>`).join("")}</select>${err("pickup")}`}
        ${tourStopCustomF(pick) ? `<div class="trb-pickbox"><div class="trb-pick-t">${escapeHtml(tourTx(pick, "name"))}</div><div class="trb-pick-time">${TR_ICON.clock} ${tourL("출발 가능 시간", "Departure available", "可出发时间")} <strong>${escapeHtml(tourStopTimeF(pick))}</strong></div>${tourTx(pick, "detail") ? `<div class="tkf-detail-html trb-pick-d">${tourTx(pick, "detail")}</div>` : ""}</div>${tourPickupFormF(pick, f.pickup_custom, E.pickup_custom)}${tourTx(c.o.itin, "notice") ? `<div class="tr-note">${escapeHtml(tourTx(c.o.itin, "notice"))}</div>` : ""}` : pick ? `<div class="trb-pickbox"><div class="trb-pick-t">${escapeHtml(tourTx(pick, "name"))}</div><div class="trb-pick-time">${TR_ICON.clock} ${tourL("출발", "Departs", "出发")} <strong>${escapeHtml(pick.time)}</strong></div>${tourTx(pick, "detail") ? `<div class="tkf-detail-html trb-pick-d">${tourTx(pick, "detail")}</div>` : ""}${pick.map_url ? `<a href="${escapeHtml(pick.map_url)}" target="_blank" rel="noopener" class="tr-link">${tourL("구글지도에서 보기", "Open in Google Maps", "在谷歌地图中查看")} ↗</a>` : ""}${tourTx(c.o.itin, "notice") ? `<div class="tr-note">${escapeHtml(tourTx(c.o.itin, "notice"))}</div>` : ""}</div>` : ""}
        ${arrC ? `<h3 class="trb-h">${tourL("도착 정보", "Drop-off", "下车信息")}</h3>${tourDropoffFormF(arrC, c.o.itin, f.dropoff_custom, E.dropoff_custom)}` : ""}
        <h3 class="trb-h">${tourL("기타 정보", "Other information", "其他信息")}</h3>
        <label class="bk-label">${tourL("선호 언어", "Preferred language", "偏好语言")}${REQ}</label>
        <select class="bk-input bk-select js-trf${E.lang ? " bk-invalid" : ""}" data-k="lang"><option value="">${tourL("선택하세요", "Select", "请选择")}</option>${langs.map((cd) => `<option value="${cd}" ${f.lang === cd ? "selected" : ""}>${escapeHtml(tl3(TOUR_LABELS_F.lang[cd]) || cd)}</option>`).join("")}</select>${err("lang")}
        <label class="bk-label">${tourL("요청사항", "Special requests", "特殊要求")}</label>
        <textarea class="bk-input js-trf" data-k="request" rows="3" maxlength="${TOUR_REQUEST_MAX}" placeholder="${escapeHtml(tourL("가이드에게 전달할 내용을 적어 주세요.", "Anything the guide should know?"))}">${escapeHtml(f.request)}</textarea>
        <div class="tr-hint" style="text-align:right"><span class="js-trf-cnt">${f.request.length}</span> / ${TOUR_REQUEST_MAX}</div>
        <h3 class="trb-h">${tourL("약관 동의", "Terms", "条款")}</h3>
        <label class="bk-agree trb-all"><input type="checkbox" class="js-tra-all" ${agreeAll ? "checked" : ""}> <strong>${tourL("모두 동의합니다", "I agree to all", "全部同意")}</strong></label>
        ${[["privacy", tourL("[필수] 개인정보의 수집 및 이용에 동의합니다", "[Required] Collection and use of personal information")], ["transfer", tourL("[필수] 개인정보의 제3자 제공 및 국외이전에 동의합니다", "[Required] Provision to third parties and overseas transfer")], ["marketing", tourL("[선택] 마케팅 목적의 개인정보 수집 및 이용에 동의합니다", "[Optional] Use of personal information for marketing")]]
          .map(([k, t]) => `<div class="trb-agree-row"><label class="bk-agree${E["agree." + k] ? " bk-invalid" : ""}" style="margin:8px 0 0"><input type="checkbox" class="js-tra" data-k="${k}" ${f.agree[k] ? "checked" : ""}> <span>${escapeHtml(t)}</span></label><button type="button" class="tr-link js-tra-view" data-t="${escapeHtml(t)}">${tourL("보기", "View", "查看")}</button></div>`).join("")}
        <div class="trb-notice">${escapeHtml(tourL(`정보를 정확하게 입력해 주세요. 예약자 정보 · 출발지${tourArrCustomF(c.o) ? " · 도착지" : ""} · 선호 언어 · 요청사항은 ${fcLine ? fcLine.replace(" 무료 취소", "") : "무료취소 마감"}까지 마이페이지에서 수정할 수 있습니다.`, `Please check your details. You can edit travellers, pickup point, language and requests in My Page until the free-cancellation deadline.`))}</div>
        <p class="bk-err" id="trb_err" style="${Object.keys(E).length ? "" : "display:none"}">${escapeHtml(tourL("빨간색으로 표시된 칸을 확인해 주세요.", "Please check the fields marked in red.", "请检查标红的项目。"))}</p>
        <button type="button" class="d-btn-primary btn-m bk-btn js-trb-next">${tourL("결제하기", "Continue to payment", "下一步：付款")}</button>
        <div class="bk-links"><a href="#/tour/p/${encodeURIComponent(b.product_id)}">${BK_IC.back} ${tourL("상세로 돌아가기", "Back to tour", "返回详情")}</a></div>
      </div>
      <aside class="bk-side">${tourBookSummaryF(c, b)}</aside>
    </div>
    ${bkMobileBarHtml({ total: c.total, ev: { cancelFree: true } }, tourL("결제하기", "Continue", "下一步"), tourL)}
  </div>`;
  const rerender = () => { const y = window.scrollY; renderTourBooking(app); window.scrollTo(0, y); };
  // 고친 칸은 빨간 테두리 해제 (숙소와 같음 · 다시 그려도 남지 않게 오류 기록도 지움)
  const clr = (el, key) => { if (f.errors) delete f.errors[key]; el.classList.remove("bk-invalid"); };
  app.querySelectorAll(".js-trb").forEach((el) => { const h = () => { f.bookers[Number(el.dataset.i)][el.dataset.k] = el.value; clr(el, `b${el.dataset.i}.${el.dataset.k}`); if (el.dataset.rr && el.dataset.k === "messenger") { f.bookers[Number(el.dataset.i)].messengerId = ""; rerender(); } }; el.addEventListener(el.tagName === "SELECT" ? "change" : "input", h); });
  app.querySelectorAll(".js-trf").forEach((el) => { const h = () => { f[el.dataset.k] = el.value; clr(el, el.dataset.k === "pickup_id" ? "pickup" : el.dataset.k); if (el.dataset.k === "request") { const cEl = app.querySelector(".js-trf-cnt"); if (cEl) cEl.textContent = el.value.length; } if (el.dataset.rr) rerender(); }; el.addEventListener(el.tagName === "SELECT" ? "change" : "input", h); });
  app.querySelector(".js-trb-add")?.addEventListener("click", () => { if (f.bookers.length < TOUR_BOOKER_MAX) f.bookers.push(tourBlankBookerF()); rerender(); });
  tourWireCustomF(app, f.pickup_custom, f.dropoff_custom, rerender);
  app.querySelectorAll(".js-trb-del").forEach((b2) => b2.addEventListener("click", () => { f.bookers.splice(Number(b2.dataset.i), 1); f.errors = {}; rerender(); }));
  app.querySelector(".js-tra-all")?.addEventListener("change", (e) => { const v = e.target.checked; f.agree = { privacy: v, transfer: v, marketing: v }; if (f.errors && v) { delete f.errors["agree.privacy"]; delete f.errors["agree.transfer"]; } rerender(); });
  app.querySelectorAll(".js-tra").forEach((cb) => cb.addEventListener("change", () => { f.agree[cb.dataset.k] = cb.checked; if (f.errors) delete f.errors["agree." + cb.dataset.k]; rerender(); }));
  app.querySelectorAll(".js-tra-view").forEach((v) => v.addEventListener("click", () => tourTermsModalF(v.dataset.t)));
  app.querySelector("[data-mbar-go]")?.addEventListener("click", () => app.querySelector(".js-trb-next").click());
  // 입력 검사 — 숙소와 같은 규칙(PO 11-30): 틀린 칸 빨간 테두리 · 버튼은 필수를 다 채우기 전 회색(눌림)
  const tourErrs = () => {
    const e = tourValidateBookersF(f.bookers);
    if (!f.pickup_id) e.pickup = tourL("픽업 / 미팅 지점을 선택하세요.", "Select a pickup point.");
    if (f.pickup_id) Object.assign(e, tourValidateCustomF(pick, arrC, f.pickup_custom, f.dropoff_custom));
    if (!f.lang) e.lang = tourL("선호 언어를 선택하세요.", "Select a language.");
    if (!f.agree.privacy) e["agree.privacy"] = 1;
    if (!f.agree.transfer) e["agree.transfer"] = 1;
    return e;
  };
  bkWireReady(app, ".js-trb-next", () => !Object.keys(tourErrs()).length);
  app.querySelector(".js-trb-next")?.addEventListener("click", () => {
    const e = tourErrs();
    f.errors = e;
    if (Object.keys(e).length) { rerender(); (app.querySelector(".bk-invalid") || app.querySelector(".bk-err"))?.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
    location.hash = "#/tour/payment";
  });
}

/* ③ 결제 (목업) — 숙소 결제 화면과 같은 틀 (PO 11-30): 필수 * · 결제 승인 동의 · 틀린 칸 빨간 테두리 · 버튼 회색→보라 · 휴대폰 하단 바 */
function renderTourPayment(app) {
  const b = uiState.tourBooking;
  if (!b || !b.form) { location.hash = b ? "#/tour/booking" : "#/"; return; }
  if (!requireLogin("#/tour/payment")) return;
  const c = tourBookCtxF(b);
  if (!c || c.err) { uiAlert(tourCtxErrMsgF(c && c.err)); location.hash = "#/tour/p/" + encodeURIComponent(b.product_id); return; }
  window.scrollTo(0, 0);
  const g0 = b.form.bookers[0];
  app.innerHTML = `<div class="bk-wrap">${tourStepsF(2)}
    <div class="bk-grid">
      <div class="bk-main">
        <h2 class="bk-title">${tourL("결제", "Payment", "付款")}</h2>
        <div class="bk-note">${tourL("프로토타입입니다. 실제로 결제되지 않습니다 (PG 목업).", "Prototype only — no real charge (PG mock).")}</div>
        <label class="bk-label">${tourL("카드 번호", "Card number", "卡号")}${REQ}</label><input id="tp_card" class="bk-input" inputmode="numeric" placeholder="0000 0000 0000 0000" maxlength="19">
        <div class="bk-row2"><div><label class="bk-label">${tourL("유효기간", "Expiry", "有效期")}${REQ}</label><input id="tp_exp" class="bk-input" placeholder="MM/YY" maxlength="5"></div><div><label class="bk-label">CVC${REQ}</label><input id="tp_cvc" class="bk-input" inputmode="numeric" placeholder="000" maxlength="4"></div></div>
        <label class="bk-label">${tourL("카드 소유자명", "Cardholder name", "持卡人姓名")}${REQ}</label><input id="tp_name" class="bk-input" value="${escapeHtml(`${g0.firstName} ${g0.lastName}`.trim().toUpperCase())}">
        <label class="bk-agree"><input type="checkbox" id="tp_agree"> <span>${tourL(`아래 표시된 총액의 결제를 승인하며, 이 예약에 ${bkTermLink("txn", "거래 안내")}가 적용됨을 이해합니다.`, `I authorize payment of the total amount shown below and understand my booking is subject to the ${bkTermLink("txn", "transaction notice")}.`)}</span></label>
        <p class="bk-err" id="tp_err" style="display:none"></p>
        <button type="button" id="tp_pay" class="d-btn-primary btn-m bk-btn">${tourL("결제하기", "Pay", "付款")} ${formatWon(c.total)}</button>
        <div class="bk-links"><a href="#/tour/booking">${BK_IC.back} ${tourL("예약 정보로", "Back to details", "返回填写信息")}</a></div>
      </div>
      <aside class="bk-side">${tourBookSummaryF(c, b)}</aside>
    </div>
    ${bkMobileBarHtml({ total: c.total, ev: { cancelFree: true } }, tourL("결제하기", "Pay", "付款"), tourL)}
  </div>`;
  app.querySelector("[data-mbar-go]")?.addEventListener("click", () => app.querySelector("#tp_pay").click());
  bkWireTerms(app);
  // 카드 입력 보조 — 4자리 띄어쓰기 · MM/YY 자동 슬래시(모바일과 동일)
  app.querySelector("#tp_card").addEventListener("input", (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 16); e.target.value = d.replace(/(\d{4})(?=\d)/g, "$1 "); });
  app.querySelector("#tp_exp").addEventListener("input", (e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 4); e.target.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; });
  const v = (id) => (app.querySelector(id).value || "").trim();
  // 카드 정보 검사(모바일과 같은 규칙 · 2026-10-13 대조검토 A-3): 번호 15~16자리 · MM/YY(지난 달 불가) · CVC 3~4 · 소유자명 영문
  const cardBad = () => {
    const bad = [];
    const card = v("#tp_card").replace(/\s/g, ""); const m = /^(\d{2})\/(\d{2})$/.exec(v("#tp_exp"));
    const expOk = !!m && Number(m[1]) >= 1 && Number(m[1]) <= 12 && (2000 + Number(m[2])) * 100 + Number(m[1]) >= Number(todayKstYmd().slice(0, 7).replace("-", ""));
    if (!/^\d{15,16}$/.test(card)) bad.push(["tp_card", tourL("카드 번호 15~16자리를 입력하세요.", "Enter a 15–16 digit card number.")]);
    if (!expOk) bad.push(["tp_exp", tourL("유효기간을 MM/YY로 입력하세요(지난 달 불가).", "Enter a valid expiry (MM/YY).")]);
    if (!/^\d{3,4}$/.test(v("#tp_cvc"))) bad.push(["tp_cvc", tourL("CVC 3~4자리를 입력하세요.", "Enter a 3–4 digit CVC.")]);
    if (!/^[A-Za-z][A-Za-z\s'-]*$/.test(v("#tp_name"))) bad.push(["tp_name", tourL("카드 소유자명을 영문으로 입력하세요.", "Enter the cardholder name in English.")]);
    if (!app.querySelector("#tp_agree").checked) bad.push(["tp_agree", tourL("결제 승인에 동의해 주세요.", "Please authorize the payment to continue.")]);
    return bad;
  };
  bkWireReady(app, "#tp_pay", () => !cardBad().length);
  app.querySelector("#tp_pay").addEventListener("click", () => {
    if (bkShowInvalid(app, cardBad(), "#tp_err", tourL)) return;
    const c2 = tourBookCtxF(b); // 결제 직전 재확인
    if (!c2 || c2.err) { uiAlert(tourCtxErrMsgF(c2 && c2.err)); location.hash = "#/tour/p/" + encodeURIComponent(b.product_id); return; }
    if (c2.total !== c.total) { uiAlert(tourL(`판매가가 변경되어 결제금액이 ${formatWon(c2.total)}으로 바뀌었습니다. 다시 확인해 주세요.`, `The price has changed to ${formatWon(c2.total)}. Please review.`)); renderTourPayment(app); return; }
    showLoadingOverlay(tourL("결제 처리 중…", "Processing…", "付款处理中…"));
    setTimeout(() => { hideLoadingOverlay(); uiState.tourLastOrder = createTourOrderF(b, c2); uiState.tourBooking = null; uiState.tour = null; location.hash = "#/tour/done"; }, 700);
  });
}

/** 예약 생성 — 정책 §9.1 예약번호 TR-YYYYMMDD-NNNNN · 결제 즉시 확정(§9.4) · 확정 메일 목업(§9.6 ②) */
function createTourOrderF(b, c) {
  const all = loadTourOrdersF(); const ymd = todayKstYmd().replace(/-/g, "");
  const seq = all.filter((o) => String(o.id).startsWith(`TR-${ymd}-`)).length + 1;
  const f = b.form; const now = new Date().toISOString();
  const bookers = f.bookers.map((g) => ({ last_name: g.lastName.trim().toUpperCase(), first_name: g.firstName.trim().toUpperCase(), nationality: g.nationality, email: g.email.trim(), phone: `${g.phoneCc} ${String(g.phone).replace(/[\s-]/g, "")}`, messenger: g.messenger ? { type: g.messenger, id: String(g.messengerId).trim() } : null }));
  const order = { id: `TR-${ymd}-${String(seq).padStart(5, "0")}`, product_id: c.p.id, option_id: c.o.id, date: b.date, status: "CONFIRMED", pay_status: "paid", pay_method: "CARD(mock)",
    qty: c.lines.map((l) => ({ qty_type: l.q.id, count: l.count, sell_price: l.sell, deposit: l.deposit, margin: l.margin })), total: c.total, lang: f.lang, pickup_id: f.pickup_id,
    ...(tourStopCustomF(c.o.itin.departures.find((s) => s.id === f.pickup_id)) ? { pickup_custom: tourCleanPickupF(f.pickup_custom) } : {}),
    ...(tourArrCustomF(c.o) ? { dropoff_custom: tourCleanDropoffF(f.dropoff_custom) } : {}), request: f.request.trim(),
    bookers, member_email: (currentUser() || {}).email || bookers[0].email, marketing_agree: !!f.agree.marketing,
    mails: [{ type: "CONFIRMED", to: bookers.map((x) => x.email), at: now }], history: [], created_at: now };
  all.push(order); localStorage.setItem(STORAGE_TOUR_ORDERS_F, JSON.stringify(all));
  return order;
}
/* 예약 완료 — 숙소 완료 화면과 같은 틀 (PO 11-30) */
function renderTourDone(app) {
  const o = uiState.tourLastOrder;
  if (!o) { location.hash = "#/"; return; }
  const p = loadTourProductsF().find((x) => x.id === o.product_id); const op = p && (p.options || []).find((x) => x.id === o.option_id);
  const pick = op && op.itin.departures.find((s) => s.id === o.pickup_id);
  const qn = (id) => { const q = op && op.qty_types.find((x) => x.id === id); return q ? tourTx(q, "name") : id; };
  window.scrollTo(0, 0);
  const row = (k, v) => `<div><dt>${escapeHtml(k)}</dt><dd>${v}</dd></div>`;
  app.innerHTML = `<div class="bk-wrap bk-done">
    ${tourStepsF(3)}
    <div class="bk-done-card ok">
      <div class="bk-done-ic">${BK_IC.check}</div>
      <h2>${tourL("예약이 확정되었습니다", "Your booking is confirmed", "预订已确认")}</h2>
      <span class="bk-badge ok">${tourL("예약 확정", "Confirmed", "已确认")}</span>
      <div class="bk-done-code"><span>${tourL("예약번호", "Booking No.", "预订号")}</span><strong>${escapeHtml(o.id)}</strong></div>
      <p class="bk-done-note">${escapeHtml(tourL(`예약 확정 메일을 예약자 ${o.bookers.length}명에게 발송했습니다.`, `A confirmation email was sent to ${o.bookers.length} traveller(s).`, `确认邮件已发送给 ${o.bookers.length} 位预订人。`))}</p>
    </div>
    <dl class="bk-sum-dl bk-done-dl">
      ${row(tourL("투어", "Tour", "行程"), `${escapeHtml(p ? tourTx(p, "name") : "")}<br><span class="sub">${escapeHtml(op ? tourTx(op, "name") : "")}</span>`)}
      ${row(tourL("이용일", "Date", "日期"), `${escapeHtml(fmtYMDw(o.date))}${op && tourTimesF(op).start ? `<br><span class="sub">${escapeHtml(tourRangeF(tourTimesF(op)))}</span>` : ""}`)}
      ${row(tourL("출발지", "Pickup", "出发地点"), tourPickupHtmlF(o, pick))}
      ${o.dropoff_custom ? row(tourL("도착지", "Drop-off", "下车地点"), `${escapeHtml(tourDropoffTextF(o, pick))}<br><span class="sub">${escapeHtml(tourL("고객 지정 장소", "Your chosen location", "您指定的地点"))}</span>`) : ""}
      ${row(tourL("인원", "Guests", "人数"), o.qty.map((q) => `${escapeHtml(qn(q.qty_type))} × ${q.count}`).join("<br>"))}
      ${row(tourL("선호 언어", "Language", "语言"), escapeHtml(tl3(TOUR_LABELS_F.lang[o.lang]) || o.lang))}
      ${row(tourL("예약자", "Travellers", "预订人"), o.bookers.map((g) => escapeHtml(`${g.first_name} ${g.last_name}`)).join("<br>"))}
      ${row(tourL("결제 금액", "Paid", "已付"), `<strong>${formatWon(o.total)}</strong>`)}
    </dl>
    <div class="bk-done-actions">
      <a href="#/mypage" class="d-btn-primary btn-m">${tourL("예약 확인", "View booking", "查看预订")}</a>
      <a href="#/" class="d-btn-outline btn-m">${tourL("홈으로", "Home", "首页")}</a>
    </div>
  </div>`;
}

/* ─── 예약자 카드 · 검증 (예약 정보 입력 · 마이페이지 정보 수정 공용) ─── */
function tourBookerCardF(g, i, E) {
  E = E || {};
  const err = (k) => (E[k] ? `<div class="bk-err" style="margin-top:4px">${escapeHtml(E[k])}</div>` : "");
  const natOpts = (v) => `<option value="">${tourL("선택", "Select", "请选择")}</option>` + NATIONALITIES.map((n) => `<option value="${escapeHtml(n)}" ${v === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");
  const ccOpts = (v) => PHONE_CCS.map((x) => `<option value="${escapeHtml(x)}" ${v === x ? "selected" : ""}>${escapeHtml(x)}</option>`).join("");
  const m = TOUR_MESSENGERS.find((x) => x.code === g.messenger);
  return `<div class="trb-card">
      <div class="trb-card-h"><strong>${tourL(`예약자 ${i + 1}`, `Traveller ${i + 1}`, `预订人 ${i + 1}`)}</strong>${i === 0 ? `<span class="trb-rep">${tourL("대표 · 회원 정보", "Main contact · from your account", "主要联系人")}</span>` : `<button type="button" class="tr-link js-trb-del" data-i="${i}">${tourL("삭제", "Remove", "删除")}</button>`}</div>
      <div class="bk-row2">
        <div><label class="bk-label">${tourL("영문 이름 (First)", "First name", "名（英文）")}${REQ}</label><input class="bk-input js-trb${E[`b${i}.firstName`] ? " bk-invalid" : ""}" data-i="${i}" data-k="firstName" value="${escapeHtml(g.firstName)}" placeholder="GILDONG">${err(`b${i}.firstName`)}</div>
        <div><label class="bk-label">${tourL("영문 성 (Last)", "Last name", "姓（英文）")}${REQ}</label><input class="bk-input js-trb${E[`b${i}.lastName`] ? " bk-invalid" : ""}" data-i="${i}" data-k="lastName" value="${escapeHtml(g.lastName)}" placeholder="HONG">${err(`b${i}.lastName`)}</div>
      </div>
      <div class="bk-row2">
        <div><label class="bk-label">${tourL("국적", "Nationality", "国籍")}${REQ}</label><select class="bk-input bk-select js-trb${E[`b${i}.nationality`] ? " bk-invalid" : ""}" data-i="${i}" data-k="nationality">${natOpts(g.nationality)}</select>${err(`b${i}.nationality`)}</div>
        <div><label class="bk-label">${tourL("이메일", "Email", "邮箱")}${REQ}</label><input class="bk-input js-trb${E[`b${i}.email`] ? " bk-invalid" : ""}" data-i="${i}" data-k="email" value="${escapeHtml(g.email)}" placeholder="name@example.com">${err(`b${i}.email`)}</div>
      </div>
      <label class="bk-label">${tourL("연락처", "Phone", "电话")}${REQ}</label>
      <div class="bk-phone"><select class="bk-input bk-select bk-cc js-trb" data-i="${i}" data-k="phoneCc">${ccOpts(g.phoneCc)}</select><input class="bk-input js-trb${E[`b${i}.phone`] ? " bk-invalid" : ""}" data-i="${i}" data-k="phone" value="${escapeHtml(g.phone)}" inputmode="tel" placeholder="1012345678"></div>${err(`b${i}.phone`)}
      <div class="bk-row2 trb-msgrow">
        <div><label class="bk-label">${tourL("메신저 앱", "Messenger app", "即时通讯")}</label><select class="bk-input bk-select js-trb" data-i="${i}" data-k="messenger" data-rr="1"><option value="">${tourL("선택 안 함", "None", "不选择")}</option>${TOUR_MESSENGERS.map((x) => `<option value="${x.code}" ${g.messenger === x.code ? "selected" : ""}>${x.label}</option>`).join("")}</select></div>
        <div>${m ? `<label class="bk-label">${m.kind === "phone" ? tourL(`${m.label} 전화번호`, `${m.label} phone number`) : tourL(`${m.label} 아이디`, `${m.label} ID`)}${REQ}</label><input class="bk-input js-trb${E[`b${i}.messengerId`] ? " bk-invalid" : ""}" data-i="${i}" data-k="messengerId" value="${escapeHtml(g.messengerId)}" placeholder="${m.kind === "phone" ? "+82 1012345678" : "my_id"}">${err(`b${i}.messengerId`)}` : ""}</div>
      </div>
      <div class="trb-msg">${escapeHtml(tourL("현장 가이드가 연락할 수 있도록 메신저 정보를 입력해 주세요.", "Please enter your messenger info so the on-site guide can contact you.", "请填写即时通讯信息，以便现场导游联系您。"))}</div>
    </div>`;
}
function tourValidateBookersF(bookers) {
  const e = {}; const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || "").trim()); const en = /^[A-Za-z][A-Za-z\s'-]*$/;
  bookers.forEach((g, i) => {
    if (!en.test(String(g.firstName || "").trim())) e[`b${i}.firstName`] = tourL("영문으로 입력하세요.", "Enter in English letters.");
    if (!en.test(String(g.lastName || "").trim())) e[`b${i}.lastName`] = tourL("영문으로 입력하세요.", "Enter in English letters.");
    if (!g.nationality) e[`b${i}.nationality`] = tourL("국적을 선택하세요.", "Select nationality.");
    if (!emailOk(g.email)) e[`b${i}.email`] = tourL("이메일 형식을 확인하세요.", "Check the email format.");
    if (!/^\d{6,15}$/.test(String(g.phone || "").replace(/[\s-]/g, ""))) e[`b${i}.phone`] = tourL("숫자만 6~15자리로 입력하세요.", "Enter 6–15 digits.");
    if (g.messenger && !String(g.messengerId || "").trim()) e[`b${i}.messengerId`] = tourL("메신저 정보를 입력하세요.", "Enter messenger info.");
  });
  return e;
}
/** 저장된 예약자(bookers) ↔ 입력 폼 값 변환 */
function tourBookerToFormF(b) {
  const ph = String(b.phone || ""); const sp = ph.indexOf(" ");
  return { lastName: b.last_name || "", firstName: b.first_name || "", nationality: b.nationality || "", email: b.email || "", phoneCc: sp > 0 ? ph.slice(0, sp) : "+82", phone: sp > 0 ? ph.slice(sp + 1) : ph, messenger: (b.messenger && b.messenger.type) || "", messengerId: (b.messenger && b.messenger.id) || "" };
}
function tourFormToBookerF(g) {
  return { last_name: String(g.lastName).trim().toUpperCase(), first_name: String(g.firstName).trim().toUpperCase(), nationality: g.nationality, email: String(g.email).trim(), phone: `${g.phoneCc} ${String(g.phone).replace(/[\s-]/g, "")}`, messenger: g.messenger ? { type: g.messenger, id: String(g.messengerId).trim() } : null };
}

/* ─── 마이페이지 — 투어 예약 (티켓 예약내역과 같은 구성 · 정책 §9.7 셀프 수정 · §11 취소) ─── */
const TOUR_ST_MY = { CONFIRMED: ["확정", "Confirmed", "已确认", "ok"], PARTIAL: ["부분취소", "Partly cancelled", "部分取消", "part"], CANCELLED: ["취소완료", "Cancelled", "已取消", "cx"], TRANSFERRED: ["변경됨(이관)", "Transferred", "已变更", "cx"] };
/** 마이페이지 투어 예약 = 데모 예약 + 본인 예약 — 숙소·티켓 마이페이지와 같은 규칙(2026-10-13 PO: 어드민 데모 예약이 프런트에 안 보이던 문제) */
/** 이력 전·후 값 → 표시 문자열(어드민 처리 이력에 그대로 표시 · 2026-10-13 대조검토 A-1) */
function tourHistTextF(o) {
  const lab = { bookers: "예약자", pickup_id: "출발지", pickup_custom: "출발 장소", dropoff_custom: "도착 장소", lang: "선호 언어", request: "요청사항" };
  const val = (k, v) => v == null ? "-" : k === "bookers" ? (v || []).map((g) => `${g.first_name} ${g.last_name}`).join(", ") : k === "pickup_custom" ? `${v.time || ""} ${v.place || ""}`.trim() : k === "dropoff_custom" ? (v.same ? "출발 장소와 동일" : v.place || "-") : String(v);
  return Object.keys(o).map((k) => `${lab[k] || k}: ${val(k, o[k])}`).join(" / ") || "-";
}
/** 투어 형태 배지 — 조인 / 프라이빗 (마이페이지 목록·상세 · PO 2026-10-13) */
function tourTypeBadgeF(p) { const pv = p && p.tour_type === "PRIVATE"; return `<span class="tr-ttype ${pv ? "pv" : "jn"}">${escapeHtml(pv ? tourL("프라이빗", "Private", "私人团") : tourL("조인", "Join-in", "拼团"))}</span>`; }
function tourMyOrdersF(email) { return loadTourOrdersF().filter((o) => o.demo || (o.member_email || "") === email); }
function tourOrderCtxF(o) {
  const p = loadTourProductsF().find((x) => x.id === o.product_id); const op = p && (p.options || []).find((x) => x.id === o.option_id);
  return { p, op, pick: op && op.itin.departures.find((s) => s.id === o.pickup_id), qn: (id) => { const q = op && op.qty_types.find((x) => x.id === id); return q ? tourTx(q, "name") : id; } };
}
/** 수정·취소 가능 여부 — 무료취소 마감(이용일 00:00 − N일) 전 · 확정/부분취소 상태 (§9.7 · §11.1) */
function tourCanSelfF(o, p) {
  if (!p || !["CONFIRMED", "PARTIAL"].includes(o.status)) return false;
  const x = tourFcPartsF(p.free_cancel); if (!x) return false;
  return todayKstYmd() < addCalendarDaysYmd(o.date, -x.d);
}
function tourHeadsF(o) { return (o.qty || []).reduce((s, q) => s + (Number(q.count) || 0), 0); }
/** 일정표 보기(모달) — 예약한 옵션의 일정(모두 펼침) + 포함/불포함 */
function openTourItinModalF(o) {
  const { op } = tourOrderCtxF(o); if (!op) return;
  const it = op.itin; const nm = (x) => tourTx(x, "name"); const t = tourTimesF(op);
  const sortT = (l) => l.slice().sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const deps = sortT(it.departures), arrs = sortT(it.arrivals);
  const myDep = deps.find((x) => x.id === o.pickup_id);
  const stopHtml = (x, kind) => {
    const mine = kind === "dep" ? x.id === o.pickup_id : (tourStopCustomF(x) && !!o.dropoff_custom);
    const head = `<p><b>${escapeHtml(tourStopTimeF(x))}</b> ${escapeHtml(nm(x))}${mine ? ` <span class="mbit-mine">${kind === "dep" ? tourL("내 출발지", "Your pickup", "您的出发点") : tourL("내 도착지", "Your drop-off", "您的下车点")}</span>` : ""}${x.map_url && !tourStopCustomF(x) ? ` <a class="mbit-lk" href="${escapeHtml(x.map_url)}" target="_blank" rel="noopener">${tourL("지도", "Map", "地图")} ↗</a>` : ""}</p>`;
    const cust = mine && tourStopCustomF(x) ? `<p class="mbit-cust">${kind === "dep" ? tourPickupHtmlF(o, x) : escapeHtml(tourDropoffTextF(o, myDep))}</p>` : "";
    return head + cust + (tourTx(x, "detail") ? `<div class="tkf-detail-html mbit-stopd">${tourTx(x, "detail")}</div>` : "");
  };
  const steps = [];
  if (deps.length) steps.push({ tm: deps[0].time ? `${deps[0].time}~` : "", h: tourL("출발", "Departure", "出发"), d: deps.map((x) => stopHtml(x, "dep")).join("") + (tourTx(it, "notice") ? `<p>${escapeHtml(tourTx(it, "notice"))}</p>` : "") });
  it.programs.forEach((g, i) => {
    const stay = g.stay_min !== "" && g.stay_min != null ? tourL(`${g.stay_min}분 체류`, `${g.stay_min >= 60 ? `${Math.floor(g.stay_min / 60)} hr${g.stay_min % 60 ? " " + (g.stay_min % 60) + " min" : ""}` : g.stay_min + " min"} stay`, `停留${g.stay_min}分钟`) : "";
    steps.push({ tm: `${g.time_from || ""}${g.time_to ? "–" + g.time_to : ""}`, h: tourTx(g, "name"),
      d: `${stay ? `<p>${escapeHtml(stay)}</p>` : ""}${tourTx(g, "desc") ? `<p>${escapeHtml(tourTx(g, "desc"))}</p>` : ""}${(g.images || []).length ? `<div class="mbit-ths">${g.images.map((m, k) => `<img src="${escapeHtml(m.data_url)}" alt="" loading="lazy" class="js-mbit-img" data-g="${i}" data-k="${k}">`).join("")}</div>` : ""}` });
  });
  if (arrs.length) steps.push({ tm: tourStopCustomF(arrs[0]) || !arrs[0].time ? "" : `${arrs[0].time}~`, h: tourL("도착", "Arrival", "抵达"), d: arrs.map((x) => stopHtml(x, "arr")).join("") + (tourTx(it, "arr_notice") ? `<p>${escapeHtml(tourTx(it, "arr_notice"))}</p>` : "") });
  const incL = (op.included || []).filter((x) => x && (x.en || x.zh)), excL = (op.excluded || []).filter((x) => x && (x.en || x.zh));
  const tx = (x) => (uiState.lang === "zh" && x.zh) ? x.zh : (x.en || x.zh || "");
  const XI = `<svg class="mbit-xi" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 5.5l9 9m0-9l-9 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  const CHD = `<svg class="mbit-chd" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 7.9165L10 12.9165L15 7.9165" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let all = false, excAll = false; const LIM = 3;
  const wrap = document.createElement("div"); wrap.className = "mbbc-back"; document.body.appendChild(wrap);
  document.documentElement.style.overflow = "hidden";
  const onKey = (e) => { if (e.key === "Escape" && !document.getElementById("trLb")) close(); };
  function close() { wrap.remove(); document.documentElement.style.overflow = ""; document.removeEventListener("keydown", onKey); }
  const paint = () => {
    const keep = wrap.querySelector(".mbit-b")?.scrollTop || 0;
    const opened = new Set([...wrap.querySelectorAll(".mbit-stp.open")].map((x) => x.dataset.i));
    wrap.innerHTML = `<div class="mbbc mbit" role="dialog" aria-modal="true" aria-label="Itinerary and inclusions"><div class="mbbc-grab"></div>
      <div class="mbbc-h"><h2>${tourL("일정 · 포함 사항", "Itinerary & Inclusions", "行程与费用包含")}</h2><button type="button" class="mbbc-x" aria-label="Close">${D_CLOSE}</button></div>
      <div class="mbit-b">
        <section class="mbit-tl"><div class="mbit-h"><span>${MB_FI("fillgray_calendar")}<b>${escapeHtml(mbDateF(o.date, true))} · ${escapeHtml(tourRangeF(t))}</b></span>${steps.some((x) => x.d) ? `<button type="button" class="mbit-lk js-mbit-all">${all ? tourL("접기", "Collapse", "收起") : tourL("펼치기", "Expand", "展开")}</button>` : ""}</div>
          <ol class="mbit-steps">${steps.map((x, i) => `<li class="mbit-stp${i === steps.length - 1 ? " last" : ""}${all || opened.has(String(i)) ? " open" : ""}" data-i="${i}"><button type="button" class="mbit-sh" aria-expanded="${all || opened.has(String(i))}"><i class="mbit-dot"></i><span class="mbit-tm">${escapeHtml(x.tm)}</span><b>${escapeHtml(x.h)}</b>${x.d ? CHD : "<span></span>"}</button>${x.d ? `<div class="mbit-d">${x.d}</div>` : ""}</li>`).join("")}</ol></section>
        <div class="mbit-side"><section class="mbit-box"><h3>${tourL("포함", "Included", "费用包含")}</h3><ul class="mbit-inc">${incL.map((x) => `<li>${MB_FI("fillgreen_check")}<span>${escapeHtml(tx(x))}</span></li>`).join("") || "<li>-</li>"}</ul></section>
          <section class="mbit-box"><h3>${tourL("불포함", "Not included", "费用不含")}</h3><ul class="mbit-exc">${(excAll ? excL : excL.slice(0, LIM)).map((x) => `<li>${XI}<span>${escapeHtml(tx(x))}</span></li>`).join("") || "<li>-</li>"}</ul>${excL.length > LIM ? `<button type="button" class="mbit-lk js-mbit-exc">${excAll ? tourL("접기", "Show less", "收起") : tourL(`전체 보기 (${excL.length})`, `Show all (${excL.length})`, `查看全部（${excL.length}）`)}</button>` : ""}</section></div>
      </div></div>`;
    const b = wrap.querySelector(".mbit-b"); b.scrollTop = keep;
    wrap.querySelector(".mbbc-x").onclick = close;
    wrap.querySelectorAll(".mbit-sh").forEach((h) => (h.onclick = () => { const li = h.parentElement; if (!li.querySelector(".mbit-d")) return; const on = li.classList.toggle("open"); h.setAttribute("aria-expanded", on); }));
    wrap.querySelector(".js-mbit-all") && (wrap.querySelector(".js-mbit-all").onclick = () => { all = !all; if (!all) wrap.querySelectorAll(".mbit-stp.open").forEach((x) => x.classList.remove("open")); paint(); });
    wrap.querySelector(".js-mbit-exc") && (wrap.querySelector(".js-mbit-exc").onclick = () => { excAll = !excAll; paint(); });
    wrap.querySelectorAll(".js-mbit-img").forEach((im) => (im.onclick = () => { const g = it.programs[Number(im.dataset.g)]; trLightbox((g.images || []).map((m) => m.data_url), Number(im.dataset.k)); }));
    wrap.querySelectorAll(".mbit-stopd").forEach((box) => { const urls = [...box.querySelectorAll("img")].map((x) => x.getAttribute("src")); box.querySelectorAll("img").forEach((x, k) => { x.style.cursor = "zoom-in"; x.onclick = () => trLightbox(urls, k); }); });
  };
  document.addEventListener("keydown", onKey);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  paint(); requestAnimationFrame(() => wrap.classList.add("open"));
}

/* 투어 예약 상세 (#/mypage/tour/:id) */
function renderMyTourDetail(app, id) {
  const email = (currentUser() || {}).email || "";
  const o = tourMyOrdersF(email).find((x) => x.id === id);
  if (!o) { location.hash = "#/mypage"; return; }
  const { p, op, pick, qn } = tourOrderCtxF(o);
  const s = TOUR_ST_MY[o.status] || TOUR_ST_MY.CONFIRMED;
  const can = tourCanSelfF(o, p);
  const out = ["CANCELLED", "TRANSFERRED"].includes(o.status); const past = !out && o.date < todayKstYmd();
  const fcx = p && tourFcPartsF(p.free_cancel); const dl = fcx ? addCalendarDaysYmd(o.date, -fcx.d) : "";
  const img = p && tourThumbF(p); const t = op ? tourTimesF(op) : {};
  const cancelled = o.cancelled || [];
  const cByQ = {}; cancelled.forEach((c) => { cByQ[c.qty_type] = (cByQ[c.qty_type] || 0) + c.count; });
  const qtyIds = [...new Set((o.qty || []).map((q) => q.qty_type).concat(Object.keys(cByQ)))];
  const priceOf = (qt) => ((o.qty || []).find((q) => q.qty_type === qt) || cancelled.find((c) => c.qty_type === qt) || {}).sell_price || 0;
  const m = tourMoneyF(o);
  const pv = p && p.tour_type === "PRIVATE";
  const cat = p && loadTourCatsF().find((x) => x.id === p.category_id);
  const li = p && op ? tourVisibleOptionsF(p).indexOf(op) : -1; const letter = li >= 0 ? String.fromCharCode(65 + li) : "";
  const sum = mbSumHtml("tour", false, mbSt(s[3] === "cx" ? "off" : s[3], tl3(s)),
    [[tourL("예약번호", "Booking no.", "预订号"), o.id], [tourL("예약일", "Booked on", "预订时间"), mbDtF(o.created_at)], o.cancelled_at && [tourL("최근 취소일", "Cancelled on", "取消时间"), mbDtF(o.cancelled_at)]]);
  const heads = tourHeadsF(o); const qtyTxt = (o.qty || []).filter((q) => q.count > 0).map((q) => `${qn(q.qty_type)} ${q.count}`).join(" · ");
  const prod = `<section class="mb-box mb-prod"><div class="mb-ph">${img ? `<img src="${escapeHtml(img)}" alt="">` : ""}</div>
    <div class="mb-pb"><div class="mb-tx"><div class="mb-nm">${cat ? `<small>${escapeHtml(tourTx(cat, "name"))}</small>` : ""}<b>${escapeHtml(p ? tourTx(p, "name") : "-")}</b></div>
      ${op ? `<span class="mb-opt"><i>${escapeHtml(letter)}</i>${escapeHtml(tourTx(op, "name"))}</span>` : ""}
      <div class="mb-specs"><span class="mb-spec">${MB_FI(pv ? "fillgray_car" : "fillgray_users")}${escapeHtml(qtyTxt || "-")}</span></div></div></div></section>`;
  const itinBanner = op ? `<button type="button" class="mb-box mb-itin js-my-itin">${MB_FI("fill_calendar")}<span class="mb-itin-t"><b>${tourL("일정표 보기", "View itinerary", "查看行程")}</b><small>${escapeHtml(tourL("출발 시간 · 출발지 · 일정 · 포함 사항을 확인하세요", "Check departure times, pickup points, schedule and inclusions", "查看出发时间、上车地点、行程及费用包含"))}</small></span>${MB_CHEV}</button>` : ""; // 일정이 중요해 배너로 (PO 12-03)
  const info = `<section class="mb-box"><div class="mb-h2r"><h2>${tourL("예약 정보", "Booking info", "预订信息")}</h2>${can ? `<button type="button" class="mb-btn js-my-edit" data-m="info">${tourL("수정", "Edit", "修改")}</button>` : ""}</div>
    ${mbKv([[tourL("이용일", "Tour date", "出行日期"), `${escapeHtml(mbDateF(o.date, true))}${t.start ? ` · ${escapeHtml(tourRangeF(t))}` : ""}`],
      [tourL("출발지", "Pickup", "出发地点"), tourPickupHtmlF(o, pick)],
      o.dropoff_custom && [tourL("도착지", "Drop-off", "下车地点"), escapeHtml(tourDropoffTextF(o, pick)), tourL("고객 지정 장소", "Your chosen location", "您指定的地点")],
      [tourL("인원", "Participants", "人数"), escapeHtml(`${heads}${tourL("명", "", "人")} (${qtyTxt || "-"})`)],
      [tourL("선호 언어", "Language", "语言"), escapeHtml(tl3(TOUR_LABELS_F.lang[o.lang]) || o.lang || "-")],
      [tourL("요청사항", "Request", "特殊要求"), escapeHtml(o.request || "-")]])}
    ${can ? `<div class="mb-cxl-row"><span class="mb-okt">${escapeHtml(tourL(`${mbDateF(dl)} 00:00 전까지 수량 단위로 취소할 수 있습니다.`, `Free cancellation by quantity until ${mbDateF(dl)}, 00:00 (KST)`, `${mbDateF(dl)} 00:00前可按数量免费取消`))}</span><button type="button" class="mb-btn" id="my_tr_cancel">${tourL("예약 취소", "Cancel booking", "取消预订")}</button></div>` : ""}</section>`;
  const bookerCards = (o.bookers || []).map((g, i) => { const mg = g.messenger && TOUR_MESSENGERS.find((x) => x.code === g.messenger.type);
    return `<div class="mb-psn"><div class="mb-psn-h"><b>${escapeHtml(`${g.first_name} ${g.last_name}`)}</b>${i === 0 ? `<span class="mb-role mb-main">${tourL("대표", "Main contact", "主要联系人")}</span>` : `<span class="mb-role">${tourL(`예약자 ${i + 1}`, `Traveller ${i + 1}`, `预订人 ${i + 1}`)}</span>`}</div>
      <dl class="mb-psn-g"><div><dt>${tourL("국적", "Nationality", "国籍")}</dt><dd>${escapeHtml(g.nationality || "-")}</dd></div><div><dt>${tourL("연락처", "Phone", "电话")}</dt><dd>${escapeHtml(g.phone || "-")}</dd></div><div><dt>${tourL("이메일", "Email", "邮箱")}</dt><dd>${escapeHtml(g.email || "-")}</dd></div><div><dt>${tourL("메신저", "Messenger", "即时通讯")}</dt><dd>${mg ? `${escapeHtml(mg.label)} ${escapeHtml(g.messenger.id)}` : "—"}</dd></div></dl></div>`; }).join("");
  const bookers = `<section class="mb-box"><div class="mb-h2r"><h2>${tourL("예약자 정보", "Travellers", "预订人")} <span class="mb-cnt2">${(o.bookers || []).length}</span></h2>${can ? `<button type="button" class="mb-btn js-my-edit" data-m="bookers">${tourL("수정", "Edit", "修改")}</button>` : ""}</div>
    <div class="mb-ppl">${bookerCards}</div>
    ${out ? "" : mbNote(can ? tourL(`예약자 정보 · 출발지${o.dropoff_custom ? " · 도착지" : ""} · 선호 언어 · 요청사항은 ${dl} 00:00 전까지 수정할 수 있습니다.`, `You can edit travellers, pickup${o.dropoff_custom ? ", drop-off" : ""}, language and requests until ${mbDateF(dl)}, 00:00.`) : tourL("수정·취소 가능 기간이 지났습니다. 고객센터로 문의해 주세요.", "The edit/cancellation period has ended. Please contact customer support."))}</section>`;
  const hist = (o.history || []).slice().reverse();
  const histBox = hist.length ? `<section class="mb-box"><h2>${tourL("변경 이력", "Change history", "变更记录")}</h2><ul class="mb-hist">${hist.map((h) => `<li><small>${escapeHtml(mbDtF(h.at))} · ${h.by === "customer" ? tourL("본인", "You", "本人") : "High1 CS"}</small><span>${escapeHtml(h.summary || "")}</span></li>`).join("")}</ul></section>` : "";
  const polBox = mbPolHtml([dl && ["ok", tourL(`고객 변심: ${mbDateF(dl)} 00:00 전까지 수량 단위 취소 시 전액 환불`, `Free cancellation until ${mbDateF(dl)}, 00:00 (KST)`, `${mbDateF(dl)} 00:00前取消可全额退款`)], ["info", tourL("이후 취소·환불 불가", "After that: non-refundable", "之后不可取消或退款")], ["info", tourL("당사 사유 취소(운영 불가·기상 등)는 시점과 관계없이 전액 환불", "Cancelled by us (operational reasons, weather, etc.): full refund regardless of timing.", "因运营原因取消（无法运营、天气等）：无论何时均全额退款。")]]);
  const rows = qtyIds.map((qt) => { const now = ((o.qty || []).find((q) => q.qty_type === qt) || {}).count || 0; const cx = cByQ[qt] || 0; return mbLn(`${qn(qt)} × ${now + cx}`, formatWon(priceOf(qt) * (now + cx)), cx ? tourL(`${cx}개 취소`, `${cx} cancelled`, `已取消${cx}个`) : ""); }).join("");
  const pay = mbPayHtml(rows, m.gross, m.refund, m.refund >= m.gross ? tourL("전체", "full", "全额") : tourL("부분", "partial", "部分"));
  app.innerHTML = mbPageHtml(tourL("예약 상세", "Booking details", "预订详情"), sum + prod + itinBanner + mbPolM(polBox) + info + bookers + mbSupportHtml() + histBox, mbPolS(polBox) + pay);
  app.querySelector(".js-my-itin")?.addEventListener("click", () => openTourItinModalF(o));
  app.querySelectorAll(".js-my-edit").forEach((b) => b.addEventListener("click", () => openTourEditModalF(o.id, b.dataset.m)));
  app.querySelector("#my_tr_cancel")?.addEventListener("click", () => openTourCancelF(o));
}

/** 고객 취소 — 수량 단위 부분취소(티켓 §8.3과 같은 방식). 취소 즉시 PG 환불(티켓과 동일 · v0.8.67) → pay_status partial_refunded / refunded */
function openTourCancelF(o) {
  const { qn } = tourOrderCtxF(o);
  const lines = (o.qty || []).filter((q) => q.count > 0).map((q) => ({ qt: q.qty_type, unit: q.sell_price, max: q.count }));
  const sel = {}; lines.forEach((l) => { sel[l.qt] = 0; });
  const { p: tp, op: top } = tourOrderCtxF(o);
  const wrap = document.createElement("div"); wrap.className = "mbbc-back";
  wrap.innerHTML = `<div class="mbbc mbcx tpc-modal" role="dialog" aria-modal="true" aria-label="Cancel booking"><div class="mbbc-grab"></div>
    <div class="mbbc-h"><h2>${tourL("예약 취소", "Cancel booking", "取消预订")}</h2><button type="button" class="mbbc-x" id="trc_x" aria-label="Close">${D_CLOSE}</button></div>
    <div class="mbcx-b">
      <div class="mbcx-p"><div class="mbcx-ph">${tp && tourThumbF(tp) ? `<img src="${escapeHtml(tourThumbF(tp))}" alt="">` : ""}</div><div class="mbcx-nm"><b>${escapeHtml(tp ? tourTx(tp, "name") : "")}</b><span>${escapeHtml(top ? tourTx(top, "name") : "")} · ${escapeHtml(mbDateF(o.date, true))}</span></div></div>
      <p class="mbcx-i">${tourL("취소할 수량을 고르세요. 전부 취소하면 예약 전체가 취소됩니다.", "Choose the quantity to cancel. Cancelling all cancels the whole booking.", "请选择取消数量。全部取消即取消整个预订。")}</p>
      <div class="tpc-body">${lines.map((l) => `<div class="tpc-line" data-q="${escapeHtml(l.qt)}"><div class="tpc-l"><span class="tpc-lv">${escapeHtml(qn(l.qt))}</span><span class="tpc-unit">${formatWon(l.unit)} · ${tourL("예약", "booked", "已订")} ${l.max}</span></div><div class="tpc-step"><button type="button" class="tpc-dec" aria-label="Remove one">−</button><span class="tpc-q">0</span><button type="button" class="tpc-inc" aria-label="Add one">+</button></div></div>`).join("")}</div>
      <div class="mbcx-r"><div class="mbcx-ln"><span>${tourL("취소할 수량", "Quantity to cancel", "取消数量")}</span><b id="trc_cnt">0</b></div><div class="mbcx-ln"><span>${tourL("취소 수수료", "Cancellation fee", "取消费")}</span><b>${formatWon(0)}</b></div><div class="mbcx-tot"><span>${tourL("환불 예정액", "Refund", "预计退款")}</span><b id="trc_refund">${formatWon(0)}</b></div></div>
      <p class="mbcx-ok">${MB_FI("fillgreen_check")}<span>${tourL("무료취소 기간 안이라 결제한 수단으로 전액 환불됩니다.", "Within the free-cancellation period — full refund to your original payment method.", "在免费取消期内，将全额退回原付款方式。")}</span></p></div>
    <div class="mbcx-f"><button type="button" class="mbcx-keep" id="trc_close">${tourL("취소 안 함", "Keep booking", "保留预订")}</button><button type="button" class="mbcx-go" id="trc_ok" disabled>${tourL("수량을 고르세요", "Select quantity", "请选择数量")}</button></div></div>`;
  document.body.appendChild(wrap);
  const prevOv = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
  const close = () => { wrap.remove(); document.documentElement.style.overflow = prevOv; };
  wrap.querySelector("#trc_x").addEventListener("click", close);
  requestAnimationFrame(() => wrap.classList.add("open"));
  const sum = () => lines.reduce((s, l) => s + sel[l.qt] * l.unit, 0), cnt = () => lines.reduce((s, l) => s + sel[l.qt], 0);
  const refresh = () => { const n = cnt(); wrap.querySelector("#trc_refund").textContent = formatWon(sum()); wrap.querySelector("#trc_cnt").textContent = n; wrap.querySelector("#trc_ok").disabled = n === 0; wrap.querySelector("#trc_ok").textContent = n ? tourL(`${n}개 취소`, `Cancel ${n}`, `取消${n}个`) : tourL("수량을 고르세요", "Select quantity", "请选择数量"); };
  wrap.querySelectorAll(".tpc-line").forEach((row) => { const l = lines.find((x) => x.qt === row.dataset.q);
    row.querySelector(".tpc-dec").addEventListener("click", () => { sel[l.qt] = Math.max(0, sel[l.qt] - 1); row.querySelector(".tpc-q").textContent = sel[l.qt]; refresh(); });
    row.querySelector(".tpc-inc").addEventListener("click", () => { sel[l.qt] = Math.min(l.max, sel[l.qt] + 1); row.querySelector(".tpc-q").textContent = sel[l.qt]; refresh(); }); });
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  wrap.querySelector("#trc_close").addEventListener("click", close);
  wrap.querySelector("#trc_ok").addEventListener("click", () => {
    const n = cnt(), money = sum(); if (!n) return;
    const allOut = lines.every((l) => sel[l.qt] === l.max);
    showCancelModal({ title: allOut ? tourL("예약 전체를 취소할까요?", "Cancel the whole booking?", "取消整个预订？") : tourL(`선택한 ${n}개를 취소할까요?`, `Cancel ${n} item${n > 1 ? "s" : ""}?`, `取消所选${n}个？`), refund: money,
      lines: [[tourL("취소할 수량", "Quantity to cancel", "取消数量"), String(n)], [tourL("취소 수수료", "Cancellation fee", "取消费"), formatWon(0)]],
      ok: tourL("취소하기", "Cancel booking", "确认取消"), keep: tourL("취소 안 함", "Keep booking", "保留预订"), note: tourL("무료취소 기간 내 고객 변심 취소로 전액 환불됩니다. 환불은 결제수단으로 처리되며 영업일 기준 수일이 걸릴 수 있습니다(목업).", "Full refund (change of mind within the free-cancellation period). Refunds go back to your payment method and may take a few business days (mock).") }, (ko, en) => tourL(ko, en), () => {
      const all = loadTourOrdersF(); const ox = all.find((x) => x.id === o.id); if (!ox) return;
      const now = new Date().toISOString(); ox.cancelled = ox.cancelled || [];
      lines.forEach((l) => { const k = sel[l.qt]; if (!k) return; const q = ox.qty.find((x) => x.qty_type === l.qt); q.count -= k; ox.cancelled.push({ qty_type: l.qt, count: k, sell_price: l.unit, deposit: q.deposit, margin: q.margin, refund: k * l.unit, at: now, by: "customer", reason: "CHANGE_OF_MIND" }); });
      ox.qty = ox.qty.filter((q) => q.count > 0);
      ox.status = ox.qty.length ? "PARTIAL" : "CANCELLED"; ox.cancelled_at = now;
      { const gross = ox.qty.reduce((s, q) => s + q.sell_price * q.count, 0) + ox.cancelled.reduce((s, c) => s + c.sell_price * c.count, 0), rf = ox.cancelled.reduce((s, c) => s + (c.refund != null ? Number(c.refund) : c.sell_price * c.count), 0);
        ox.pay_status = !rf ? "paid" : rf >= gross ? "refunded" : "partial_refunded"; } // 환불 금액 기준(PO 2026-10-01)
      ox.history = ox.history || []; ox.history.push({ at: now, by: "customer", type: "CANCEL", summary: tourL(`${n}개 취소 (환불 ${formatWon(money)})`, `Cancelled ${n} (refund ${formatWon(money)})`) });
      ox.mails = ox.mails || []; ox.mails.push({ type: "CANCELLED", to: ox.bookers.map((b) => b.email), at: now });
      localStorage.setItem(STORAGE_TOUR_ORDERS_F, JSON.stringify(all));
      close(); render(); tkToast(tourL(`취소되었습니다. 환불 ${formatWon(money)} · 취소 안내 메일 발송(목업)`, `Cancelled. Refund ${formatWon(money)} · email sent (mock)`));
    });
  });
}
/* 투어 예약 정보 수정 팝업 (§9.7) — mode "bookers" = 예약자(추가·삭제, 1번 삭제 불가) / "info" = 출발지·선호 언어·요청사항 (PO: 팝업 2개로 분리) */
function openTourEditModalF(orderId, mode) {
  const email = (currentUser() || {}).email || "";
  const o = tourMyOrdersF(email).find((x) => x.id === orderId); if (!o) return;
  const { p, op } = tourOrderCtxF(o);
  if (!tourCanSelfF(o, p)) { uiAlert(tourL("수정·취소 가능 기간이 지났습니다. 고객센터로 문의해 주세요.", "The edit/cancellation period has ended. Please contact customer support.")); return; }
  const f = { bookers: (o.bookers || []).map(tourBookerToFormF), pickup_id: o.pickup_id, pickup_custom: { ...(tourPickupOfF(o) || tourBlankPickupF()) }, dropoff_custom: tourDropoffInitF(o), lang: o.lang, request: o.request || "", errors: {} };
  const deps = op.itin.departures.slice().sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const onlyCustom = deps.length === 1 && tourStopCustomF(deps[0]); const arrC = tourArrCustomF(op);
  const wrap = document.createElement("div"); wrap.className = "my-modal-back mbm-back";
  const close = () => wrap.remove();
  const draw = () => {
    const keep = wrap.querySelector(".trm-body")?.scrollTop || 0; const E = f.errors;
    const pick = deps.find((s) => s.id === f.pickup_id);
    const body = mode === "bookers"
      ? f.bookers.map((g, i) => tourBookerCardF(g, i, E)).join("") + (f.bookers.length < TOUR_BOOKER_MAX ? `<button type="button" class="trb-add js-trb-add">+ ${tourL("예약자 추가", "Add traveller", "添加预订人")} <span class="tr-hint">(${f.bookers.length}/${TOUR_BOOKER_MAX})</span></button>` : "")
      : `${onlyCustom ? "" : `<label class="bk-label">${tourL("픽업 / 미팅 지점", "Pickup / meeting point", "上车/集合地点")} *</label>
         <select class="bk-input js-tre" data-k="pickup_id" data-rr="1">${deps.map((s) => `<option value="${escapeHtml(s.id)}" ${f.pickup_id === s.id ? "selected" : ""}>${escapeHtml(tourStopTimeF(s))} · ${escapeHtml(tourTx(s, "name"))}</option>`).join("")}</select>`}
         ${tourStopCustomF(pick) ? `<div class="trb-pick-time" style="margin-top:8px">${TR_ICON.clock} ${tourL("출발 가능 시간", "Departure available", "可出发时间")} <strong>${escapeHtml(tourStopTimeF(pick))}</strong></div>${tourPickupFormF(pick, f.pickup_custom, E.pickup_custom)}` : ""}
         ${arrC ? `<label class="bk-label">${tourL("도착 정보", "Drop-off", "下车信息")} <span class="tr-cpick">${escapeHtml(tourL("고객 지정", "You choose", "自选地点"))}</span></label><div class="trb-pc"><input class="bk-input js-tdc" maxlength="120" value="${escapeHtml(f.dropoff_custom.place || "")}" placeholder="${escapeHtml(tourL("도착 장소 (호텔명 · 주소)", "Drop-off place (hotel or address)"))}">${E.dropoff_custom ? `<div class="bk-err" style="margin-top:4px">${escapeHtml(E.dropoff_custom)}</div>` : ""}</div>` : ""}
         ${pick && pick.id !== o.pickup_id && !tourStopCustomF(pick) ? `<div class="tr-note">${escapeHtml(tourL(`출발지를 바꾸면 출발 시각이 ${pick.time}로 바뀝니다.`, `Changing the pickup point changes the departure time to ${pick.time}.`))}</div>` : ""}
         <label class="bk-label">${tourL("선호 언어", "Preferred language", "偏好语言")} *</label>
         <select class="bk-input js-tre" data-k="lang">${(p.guide_langs || []).map((cd) => `<option value="${cd}" ${f.lang === cd ? "selected" : ""}>${escapeHtml(tl3(TOUR_LABELS_F.lang[cd]) || cd)}</option>`).join("")}</select>
         <label class="bk-label">${tourL("요청사항", "Special requests", "特殊要求")}</label>
         <textarea class="bk-input js-tre" data-k="request" rows="3" maxlength="${TOUR_REQUEST_MAX}">${escapeHtml(f.request)}</textarea>
         <div class="tr-hint" style="text-align:right"><span class="js-tre-cnt">${f.request.length}</span> / ${TOUR_REQUEST_MAX}</div>`;
    wrap.innerHTML = `<div class="my-modal trm-modal trm-edit mbm">
        <div class="trm-head"><div><h3 style="margin:0">${mode === "bookers" ? tourL("예약자 정보 수정", "Edit travellers", "修改预订人") : tourL("예약 정보 수정", "Edit booking info", "修改预订信息")}</h3>
          <div class="tr-hint">${escapeHtml(mode === "bookers" ? tourL("예약자는 최대 5명, 대표(1번)는 삭제할 수 없습니다.", "Up to 5 travellers. The main contact cannot be removed.") : tourL("상품·옵션·이용일·수량은 바꿀 수 없습니다.", "Tour, option, date and quantity cannot be changed."))}</div></div>
          <button type="button" class="tr-lb-x js-tem-x" style="position:static;color:#333">✕</button></div>
        <div class="trm-body">${body}${Object.keys(E).length ? `<p class="bk-err">${escapeHtml(tourL("입력 내용을 확인해 주세요.", "Please check the highlighted fields."))}</p>` : ""}</div>
        <div class="my-modal-actions"><button type="button" class="btn-outline js-tem-x">${tourL("닫기", "Close", "关闭")}</button><button type="button" class="btn-cta js-tem-save">${tourL("저장", "Save", "保存")}</button></div>
      </div>`;
    const bd = wrap.querySelector(".trm-body"); if (bd) bd.scrollTop = keep;
    wrap.querySelectorAll(".js-tem-x").forEach((b) => b.addEventListener("click", close));
    wrap.querySelectorAll(".js-trb").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { f.bookers[Number(el.dataset.i)][el.dataset.k] = el.value; if (el.dataset.k === "messenger") { f.bookers[Number(el.dataset.i)].messengerId = ""; draw(); } }));
    wrap.querySelectorAll(".js-tre").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => { f[el.dataset.k] = el.value; if (el.dataset.k === "request") wrap.querySelector(".js-tre-cnt").textContent = el.value.length; if (el.dataset.rr) draw(); }));
    wrap.querySelector(".js-trb-add")?.addEventListener("click", () => { f.bookers.push(tourBlankBookerF()); draw(); });
    tourWireCustomF(wrap, f.pickup_custom, f.dropoff_custom, draw);
    wrap.querySelectorAll(".js-trb-del").forEach((b) => b.addEventListener("click", () => { f.bookers.splice(Number(b.dataset.i), 1); f.errors = {}; draw(); }));
    wrap.querySelector(".js-tem-save").addEventListener("click", save);
  };
  const save = () => {
    f.errors = mode === "bookers" ? tourValidateBookersF(f.bookers) : {};
    const pk = deps.find((s) => s.id === f.pickup_id);
    if (mode !== "bookers") Object.assign(f.errors, tourValidateCustomF(pk, arrC, f.pickup_custom, f.dropoff_custom));
    if (Object.keys(f.errors).length) { draw(); wrap.querySelector(".bk-err")?.scrollIntoView({ block: "nearest" }); return; }
    const all = loadTourOrdersF(); const ox = all.find((x) => x.id === orderId); const now = new Date().toISOString();
    const ch = []; const before = {}, after = {};
    if (mode === "bookers") {
      const nb = f.bookers.map(tourFormToBookerF);
      if (JSON.stringify(nb) !== JSON.stringify(ox.bookers)) { ch.push(tourL(`예약자 정보(${ox.bookers.length}명 → ${nb.length}명)`, `Travellers (${ox.bookers.length} → ${nb.length})`)); before.bookers = ox.bookers; after.bookers = nb; ox.bookers = nb; }
    } else {
      const pn = (sid) => { const s = deps.find((x) => x.id === sid); return s ? `${s.time} ${tourTx(s, "name")}` : "-"; };
      if (f.pickup_id !== ox.pickup_id) { ch.push(tourL(`출발지 ${pn(ox.pickup_id)} → ${pn(f.pickup_id)}`, `Pickup ${pn(ox.pickup_id)} → ${pn(f.pickup_id)}`)); before.pickup_id = pn(ox.pickup_id); after.pickup_id = pn(f.pickup_id); ox.pickup_id = f.pickup_id; }
      // 고객 지정 출발(시간·장소) · 도착(장소) 변경
      const npc = tourStopCustomF(pk) ? tourCleanPickupF(f.pickup_custom) : null; const opc = tourPickupOfF(ox);
      const pcTxt = (x) => (x ? `${x.time} ${x.place}` : "-");
      if (JSON.stringify(npc) !== JSON.stringify(opc)) { ch.push(tourL(`출발 장소 ${pcTxt(opc)} → ${pcTxt(npc)}`, `Departure ${pcTxt(opc)} → ${pcTxt(npc)}`)); before.pickup_custom = opc; after.pickup_custom = npc; if (npc) ox.pickup_custom = npc; else delete ox.pickup_custom; }
      if (arrC) { const ndc = tourCleanDropoffF(f.dropoff_custom); const bt = tourDropoffTextF(ox, deps.find((x) => x.id === ox.pickup_id)) || "-";
        if (JSON.stringify(ndc) !== JSON.stringify(ox.dropoff_custom || null)) { const at = tourDropoffTextF({ ...ox, dropoff_custom: ndc }, pk) || "-"; ch.push(tourL(`도착 장소 ${bt} → ${at}`, `Drop-off ${bt} → ${at}`)); before.dropoff_custom = ox.dropoff_custom || null; after.dropoff_custom = ndc; ox.dropoff_custom = ndc; } }
      if (f.lang !== ox.lang) { ch.push(tourL(`선호 언어 ${ox.lang} → ${f.lang}`, `Language ${ox.lang} → ${f.lang}`)); before.lang = ox.lang; after.lang = f.lang; ox.lang = f.lang; }
      if (f.request.trim() !== (ox.request || "")) { ch.push(tourL("요청사항", "Requests")); before.request = ox.request; after.request = f.request.trim(); ox.request = f.request.trim(); }
    }
    if (!ch.length) { uiAlert(tourL("변경된 내용이 없습니다.", "Nothing changed.")); return; }
    ox.history = ox.history || []; ox.history.push({ at: now, by: "customer", type: mode === "bookers" ? "EDIT_BOOKERS" : "EDIT_INFO", summary: ch.join(" · "), before: tourHistTextF(before), after: tourHistTextF(after) });
    ox.mails = ox.mails || []; ox.mails.push({ type: "INFO_CHANGED", to: ox.bookers.map((b) => b.email), at: now });
    localStorage.setItem(STORAGE_TOUR_ORDERS_F, JSON.stringify(all));
    close(); render(); tkToast(tourL("수정되었습니다. 변경 확인 메일을 예약자 전원에게 발송했습니다(목업).", "Saved. A change confirmation was emailed to all travellers (mock)."));
  };
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.body.appendChild(wrap); draw(); requestAnimationFrame(() => wrap.classList.add("open"));
}

/* ─── 투어 검색결과 (#/tour/search) — 티켓 검색결과와 같은 UI(좌 필터 + 가로 카드). 카드 = 상품 × 옵션 (PO 2026-09-30) ───
 *  - 날짜 하루 선택. 기본 날짜 = max(판매 시작일, 컷오프 기준 최초 예약 가능일) 고정(PO (가)안 — 가까운 날짜 버튼 없음)
 *  - 옵션 상태: 예약 가능 = 카드 / 정원 마감 = 맨 아래 회색 Sold out 카드 / 판매일 아님·날짜 미노출 = 제외
 *  - 카드 클릭 → 상세로 이동하면서 날짜·옵션 미리 선택 + 옵션 박스로 자동 스크롤 */
function tourDefaultSearchDateF() {
  const minB = tourMinBookableF(); // 컷오프 기준(현재 = 내일 · T-18 컷오프 기능이 생기면 그 값)
  const starts = loadTourProductsF().filter(tourProductVisibleF).flatMap((p) => tourVisibleOptionsF(p).map((o) => (o.dates || {}).from).filter(Boolean)).sort();
  return starts.length && starts[0] > minB ? starts[0] : minB;
}
function tourSearchCardsF(date) {
  const cats = loadTourCatsF(); const out = [];
  loadTourProductsF().filter(tourProductVisibleF).forEach((p) => {
    const ctx = tourCtxF(p); const opts = tourVisibleOptionsF(p);
    opts.forEach((o, i) => {
      const st = tourDayStateF(p, o, date, ctx);
      if (st.st === "none" || st.st === "closed") return; // 판매일 아님 · 날짜 미노출 → 제외
      const prices = tourDayPricesF(p, o, date, ctx.rates).filter((x) => x.sell != null);
      out.push({ p, o, letter: String.fromCharCode(65 + i), st, prices, min: prices.length ? Math.min(...prices.map((x) => x.sell)) : 0, cat: cats.find((c) => c.id === p.category_id) });
    });
  });
  return out;
}
function tourSearchCardHtmlF(r, date) {
  const { p, o, st } = r; const sold = !st.ok;
  const L = (ko, en) => tourL(ko, en);
  const deps = o.itin.departures.slice().sort((a, b) => String(a.time).localeCompare(String(b.time)));
  const tt = tourTimesF(o); const fc = tourFreeCancelLineF(p.free_cancel);
  const imgs = tourImgsF(p).map((m) => m.data_url).filter(Boolean); // 투어 카드 사진 (PO 12-01 · 상품 사진)
  const badge = sold ? `<span class="lc-badge mute">${escapeHtml(tl3(TOUR_ST_LABEL.full))}</span>` : "";
  return `<article class="lc lc-go tr-scard${sold ? " sold" : ""} js-tr-scard" data-pid="${escapeHtml(p.id)}" data-oid="${escapeHtml(o.id)}" data-sold="${sold ? 1 : 0}" tabindex="0">
    ${lcPhotoHtml(imgs, badge)}
    <div class="lc-body">
      <div class="lc-kick"><span>${escapeHtml(r.cat ? tourTx(r.cat, "name") : "Tour")}</span></div>
      <h3 class="lc-t">${escapeHtml(tourTx(p, "name"))}</h3>
      <div class="lc-opt"><b class="lc-let">${r.letter}</b><span>${escapeHtml(tourTx(o, "name"))}</span></div>
      <div class="lc-facts">
        ${deps.length ? `<div class="lc-line">${SR_IC("fillgray_bus")}<span>${escapeHtml(tourStopCustomF(deps[0]) ? tourStopTimeF(deps[0]) : deps[0].time + "~")} · ${escapeHtml(tourTx(deps[0], "name"))}${deps.length > 1 ? escapeHtml(tourL(` 외 ${deps.length - 1}곳`, ` +${deps.length - 1} more`, ` 等${deps.length}处`)) : ""}</span></div>` : ""}
        ${tt.start ? `<div class="lc-line">${SR_IC("fillgray_calendar")}<span>${escapeHtml(tourRangeF(tt))}</span></div>` : ""}
      </div>
      ${fc && !sold ? `<div class="lc-cxl ok">${SR_CHECK}<span>${escapeHtml(fc)}</span></div>` : ""}
    </div>
    ${sold
      ? `<div class="lc-pr"><p class="lc-na">${escapeHtml(tl3(TOUR_ST_LABEL.full))}</p></div>`
      : `<div class="lc-pr lc-pr1"><div class="lc-pv"><div class="lc-pk">${escapeHtml(t("memberRate"))}</div>${srAmtHtml(r.min, p.tour_type === "PRIVATE" ? tourL("대", "vehicle", "辆") : tourL("인", "person", "人"), true)}</div><div class="lc-btns"><span class="d-btn-primary lc-cta lc-cta-go">${escapeHtml(tourL("선택", "Select", "选择"))}${SR_ARROW}</span></div></div>`}
  </article>`;
}
function renderTourSearch(app) {
  if (uiState._routeEntered) uiState.searchDomain = "tour"; // 진입 시에만 — 이후 도메인 변경은 유지
  const minYmd = tourMinBookableF();
  if (!uiState.tourSearchDate || uiState.tourSearchDate < minYmd) uiState.tourSearchDate = tourDefaultSearchDateF();
  const date = uiState.tourSearchDate;
  const f = uiState.tourFilter || (uiState.tourFilter = { order: "price_asc", cats: [] });
  const all = tourSearchCardsF(date);
  const catsUsed = loadTourCatsF().filter((c) => c.visibility !== "N" && loadTourProductsF().some((p) => p.category_id === c.id && tourProductVisibleF(p))).sort((a, b) => (a.order || 0) - (b.order || 0));
  const rows = f.cats.length ? all.filter((r) => f.cats.includes(r.p.category_id)) : all;
  const byPrice = (a, b) => (f.order === "price_desc" ? b.min - a.min : a.min - b.min);
  const avail = rows.filter((r) => r.st.ok).sort(byPrice), sold = rows.filter((r) => !r.st.ok).sort(byPrice); // 예약 가능 먼저, Sold out 맨 아래
  const L = (ko, en) => tourL(ko, en);
  const cb = crossBarCtx(L);
  const bar = renderSearchBar(cb.pax, cb.draft, cb.minYmd, L, "0");
  const groups = [{ key: "cats", title: tourL("카테고리", "Category", "类别"), type: "check", all: true, sel: f.cats, opts: catsUsed.map((c) => ({ v: c.id, label: tourTx(c, "name"), n: all.filter((r) => r.p.category_id === c.id).length })) }];
  const cards = avail.map((r) => tourSearchCardHtmlF(r, date)).join("") + (sold.length ? `<div class="tr-sold-h">${tourL("예약마감", "Sold out", "已售罄")} (${sold.length})</div>` + sold.map((r) => tourSearchCardHtmlF(r, date)).join("") : "");
  const n = avail.length + sold.length;
  app.innerHTML = `<div class="srx">${srTopHtml("tour", bar, L)}
    <div class="sr-main"><div class="sr-in-w">
      ${srHeadHtml(tourL("하이원 리조트 투어", "Tours to High1 Resort", "前往High1度假村的旅游"), "", L, true)}
      ${srLayoutHtml({ L, anim: srAnimOnce(`tour|${date}`), groups, sortOpts: [{ v: "price_asc", label: tourL("낮은 가격순", "Price: low to high", "价格从低到高") }, { v: "price_desc", label: tourL("높은 가격순", "Price: high to low", "价格从高到低") }], sortSel: f.order === "price_desc" ? "price_desc" : "price_asc",
        count: `<b>${escapeHtml(tourL(`투어 옵션 ${n}개`, `${n} tour option${n === 1 ? "" : "s"}`, `共 ${n} 个选项`))}</b>`,
        cards: n ? cards : "", showMap: true, active: f.cats.length, chipKey: "cats", showN: tourL(`${n}개 보기`, `Show ${n} options`, `查看 ${n} 个`),
        empty: `<div class="sr-empty">${SR_IC("fillgray_info", "sr-empty-ic")}<h3>${escapeHtml(tourL("선택한 날짜에 예약 가능한 투어가 없습니다.", "No tours are available on the selected date.", "所选日期暂无可预订行程。"))}</h3><p>${escapeHtml(tourL("다른 날짜를 골라 보세요.", "Try choosing another date.", "请选择其他日期。"))}</p></div>` })}
    </div></div></div>`;
  const barRe = () => srBarSwap(app, () => renderSearchBar(cb.pax, cb.draft, cb.minYmd, L, "0"), (scope) => wireSearchBar(scope, Object.assign({}, cb, { rerender: barRe })));
  wireSearchBar(app, Object.assign({}, cb, { rerender: barRe }));
  srWire(app, {
    chipKey: "cats",
    rerender: () => render(),
    onSort: (v) => { f.order = v; },
    onReset: () => { uiState.tourFilter = { order: f.order, cats: [] }; },
    onGroup: (key, v, on) => { if (v == null) f.cats = []; else f.cats = on ? [...new Set([...f.cats, v])] : f.cats.filter((x) => x !== v); },
  });
  // 카드 클릭 → 상세(날짜·옵션 미리 선택 + 옵션 박스 자동 스크롤) — 지금 동작 그대로
  const go = (c) => {
    const pid = c.dataset.pid, oid = c.dataset.oid, isSold = c.dataset.sold === "1";
    const p = loadTourProductsF().find((x) => x.id === pid); const ctx = p && tourCtxF(p);
    const dayOk = p && tourVisibleOptionsF(p).some((o) => tourDayStateF(p, o, date, ctx).ok);
    uiState.tour = { pid, date: dayOk ? date : "", optId: isSold ? "" : oid, viewOpt: oid, qty: {}, month: date.slice(0, 7), open: {}, incMore: false, excMore: false, ovMore: false, fold: {}, heroIdx: 0, scrollOpt: true, moved: {},
      notice: !dayOk ? tourL(`${date}은(는) 모든 옵션이 예약마감입니다. 다른 날짜를 선택해 주세요.`, `All options are sold out on ${date}. Please choose another date.`) : isSold ? tourL("선택한 옵션은 이 날짜에 예약마감입니다. 다른 옵션을 선택해 주세요.", "The selected option is sold out on this date. Please choose another option.") : "" };
    location.hash = "#/tour/p/" + encodeURIComponent(pid);
  };
  app.querySelectorAll(".js-tr-scard").forEach((c) => {
    c.addEventListener("click", (e) => { if (e.target.closest(".lc-arr,.lc-dots")) return; go(c); });
    c.addEventListener("keydown", (e) => { if (e.key === "Enter") go(c); });
  });
}

/* =====================================================================
 *  Info 메뉴 · 플로팅 가이드 버튼 (2026-10-26)
 *  - Info 하위: CS Center · Resort Map · Shuttle Bus · FAQ · Notice (PC GNB · 모바일 드로어 동일 순서)
 *  - 지도·셔틀 = 별도 정적 페이지를 GNB 아래 iframe으로 표시(#/info/resort-map · #/info/shuttle-bus — 10-26 PO A안). 경로: 로컬 원본 ../../resort-map/ · 배포(high1-deploy) ../resort-map/
 *  - 공지 = 어드민 화면관리 > 공지사항(high1_notices_v1) read — 게시중(Published + 기간 안)만 노출
 *  - 고객센터 문구·연락처 = 라이브 /my-page/customer-center 원문(2026-10-26 확인). KO·ZH는 프로토타입 검토용 번역
 *  - 플로팅: Map → Shuttle → FAQ(버튼 바로 위) 펼침 · 바깥 클릭 닫힘 · 예약·결제 화면만 숨김
 * ===================================================================== */
const STORAGE_NOTICES_F = "high1_notices_v1";
const CS_INFO = { email: "cs@high1global.com", whatsapp: "+82 10 3279 1687", kakao: "High1 CS" };
function infoL(ko, en, zh) { return uiState.lang === "ko" ? ko : uiState.lang === "zh" ? (zh || en) : en; }
function infoPageUrl(name) { return (location.pathname.includes("/prototypes/") ? "../../" : "../") + name + "/index.html"; }
function noticeSeedData() {
  const now = new Date().toISOString();
  const n = (id, start, end, title_en, title_zh, body_en, body_zh, pop) => ({ id, title_en, title_zh, body_en, body_zh, published: true, start, end, popup_enabled: !!pop, target_pages: pop || [], version: 1, updated: now, demo: true });
  return [
    n("nt_demo_tour", "2026-10-26T09:00", "", "New menu: Day Tour & Private Tour", "新菜单：一日游与私人团",
      "<p>You can now book <b>Day Tour</b> and <b>Private Tour</b> from the Tour menu.</p><p>Private Tour lets you enter your own departure and arrival place when booking.</p>",
      "<p>现在可以在 Tour 菜单中预订<b>一日游</b>和<b>私人团</b>。</p><p>私人团可在预订时自行填写出发地和到达地。</p>", ["main", "search"]), // 팝업 예시 (11-30)
    n("nt_demo_maint", "2026-10-20T10:00", "2026-11-05T04:00", "Scheduled website maintenance (Nov 5, 02:00–04:00 KST)", "网站系统维护通知（11月5日 02:00–04:00 韩国时间）",
      "<p>Booking and payment will be unavailable during the maintenance window.</p><p>Existing bookings are not affected.</p>",
      "<p>维护期间将暂停预订与支付服务。</p><p>已完成的预订不受影响。</p>"),
    n("nt_demo_cs", "2026-09-30T09:00", "", "Customer Service Center business days", "客服中心营业时间",
      "<p>Our CS Center is open Monday to Friday and closed on weekends.</p><p>Contact us by email, WhatsApp or KakaoTalk from Info › CS Center.</p>",
      "<p>客服中心周一至周五营业，周末休息。</p><p>请通过 Info › CS Center 使用邮件、WhatsApp 或 KakaoTalk 联系我们。</p>", ["main"]),
  ];
}
function ensureNoticeSeedF() { try { if (localStorage.getItem(STORAGE_NOTICES_F) === null) localStorage.setItem(STORAGE_NOTICES_F, JSON.stringify(noticeSeedData())); } catch (e) {} } // 키가 없을 때만(어드민 데이터 보존)
function loadNoticesF() { try { const a = JSON.parse(localStorage.getItem(STORAGE_NOTICES_F) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function noticeLiveF(n, now) {
  now = now || new Date();
  if (!n.published) return false;
  if (n.start && new Date(n.start) > now) return false;
  if (n.end && new Date(n.end) < now) return false;
  return true;
}
function noticeTxt(n, base) { const en = n[base + "_en"], zh = n[base + "_zh"]; return (uiState.lang === "zh" && zh) ? zh : (en || zh || ""); }
function noticeDate(n) { return String(n.start || n.updated || "").slice(0, 10); }
function visibleNoticesF() { const now = new Date(); return loadNoticesF().filter((n) => noticeLiveF(n, now)).sort((a, b) => String(b.start || b.updated || "").localeCompare(String(a.start || a.updated || ""))); }
/* 지도·셔틀 — GNB 아래에 표시. 페이지가 보내는 내용 높이에 칸을 맞춰 스크롤은 페이지 1개만(10-26 A안) */
window.addEventListener("message", (e) => {
  const f = document.querySelector("#app .info-frame");
  if (f && e.source === f.contentWindow && e.data && e.data.h1Frame && e.data.h > 0) f.style.height = e.data.h + "px";
  // 지도·셔틀 안에서 팝업이 열리면 그 화면을 휴대폰 화면 전체로 펼침(가이드 버튼도 덮임) · 닫히면 원래 자리·스크롤로 (PO 11-30)
  if (f && e.source === f.contentWindow && e.data && e.data.h1Pop !== undefined) {
    if (e.data.h1Pop && !f.classList.contains("info-frame-pop")) { f.dataset.sy = String(window.scrollY); f.classList.add("info-frame-pop"); document.documentElement.style.overflow = "hidden"; }
    else if (!e.data.h1Pop && f.classList.contains("info-frame-pop")) { f.classList.remove("info-frame-pop"); document.documentElement.style.overflow = ""; window.scrollTo(0, Number(f.dataset.sy) || 0); }
  }
});
const INFO_FRAME_VER = "20261130e"; // 지도·셔틀 페이지를 고치면 올림 — 브라우저가 예전 파일을 다시 쓰지 않게 (PO 11-30 「팝업 위치 이상」 원인)
function renderInfoFrame(app, name, title) {
  const top = document.querySelector(".topbar")?.offsetHeight || 0;
  const lang = uiState.lang === "zh" && localStorage.getItem("high1_front_lang_opt") === "zht" ? "zht" : uiState.lang; // 사이트 언어를 따름(자체 언어 버튼 숨김)
  app.innerHTML = `<iframe class="info-frame" src="${infoPageUrl(name)}?embed=1&lang=${lang}&v=${INFO_FRAME_VER}" title="${title}" style="height:calc(100vh - ${top}px)"></iframe>`;
}
/** 고객센터 — 개발환경(high1test /info/customer-center) 구성에 맞춤 (PO 11-30): 회색 바탕 가운데 카드 · 보라 머리 · 운영일 2줄 · 색 아이콘 연락 카드 · WhatsApp 링크 */
function renderCsCenter(app) {
  const IC = {
    chat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H10l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/></svg>`,
    mail: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.17" width="15" height="11.67" rx="1.5"/><path d="M3 5l7 5.5L17 5"/></svg>`,
    wa: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 16.7l1-3.4A7.1 7.1 0 1 1 6.8 15.9z"/><path d="M7.6 6.9c.2-.4.6-.5.9-.3l.6.9c.1.3 0 .6-.2.8l-.3.3c.4.9 1.1 1.6 2 2l.3-.3c.2-.2.5-.3.8-.2l.9.6c.2.3.1.7-.3.9-.6.4-1.4.5-2.1.1a6 6 0 0 1-2.8-2.8c-.3-.7-.3-1.5.2-2z"/></svg>`,
    kakao: `<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path d="M10 3.3c-4.1 0-7.5 2.6-7.5 5.9 0 2.1 1.4 3.9 3.5 5l-.7 2.6c-.1.3.2.5.5.3l3.1-2.1c.4 0 .7.1 1.1.1 4.1 0 7.5-2.6 7.5-5.9S14.1 3.3 10 3.3z"/></svg>`,
    go: `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 5l5 5-5 5"/></svg>`,
  };
  const wa = "https://wa.me/" + CS_INFO.whatsapp.replace(/\D/g, "");
  const ct = (tag, attrs, cls, ico, label, val, go) => `<${tag} class="cs2-ct" ${attrs}><span class="cs2-ic ${cls}">${ico}</span><span class="cs2-ct-t"><small>${label}</small><b>${escapeHtml(val)}</b></span>${go ? `<span class="cs2-go">${IC.go}</span>` : ""}</${tag}>`;
  app.innerHTML = `<div class="cs2-page">
    <div class="cs2-card">
      <div class="cs2-hero">
        <span class="cs2-hero-ic">${IC.chat}</span>
        <h1>${infoL("고객센터", "Customer Service", "客服中心")}</h1>
        <p>${infoL("고객 상담 센터", "Customer Service Center", "客户服务中心")}</p>
      </div>
      <div class="cs2-body">
        <p class="cs2-hello">${infoL("안녕하세요, High1 고객센터입니다.", "Hello, welcome to High1 CS Center.", "您好，欢迎来到 High1 客服中心。")}</p>
        <div class="cs2-kv"><span>${infoL("운영일", "Business Days", "营业日")}</span><b>${infoL("월 ~ 금", "Mon ~ Fri", "周一 ~ 周五")}</b></div>
        <div class="cs2-kv"><span>${infoL("휴무", "Holidays", "休息日")}</span><b class="off">${infoL("주말 휴무", "Closed weekends", "周末休息")}</b></div>
        <p class="cs2-desc">${infoL("문의 사항은 아래 이메일 · WhatsApp · 카카오톡으로<br>연락해 주세요.", "If you have any questions, please contact us<br>via email, WhatsApp, or KakaoTalk below.", "如有任何问题，请通过以下<br>邮件、WhatsApp 或 KakaoTalk 联系我们。")}</p>
        <a class="cs2-faq" href="#/faq"><span class="cs2-faq-ic">${gnbIco("help", 20)}</span><span class="cs2-faq-t"><b>${infoL("자주 묻는 질문 먼저 보기", "Check our FAQ first", "先查看常见问题")}</b><small>${infoL("많이 묻는 질문의 답을 바로 찾을 수 있어요.", "Find quick answers to common questions.", "快速找到常见问题的答案。")}</small></span><span class="cs2-go">${IC.go}</span></a>
        ${ct("a", `href="mailto:${CS_INFO.email}"`, "mail", IC.mail, "Email", CS_INFO.email, true)}
        ${ct("a", `href="${wa}" target="_blank" rel="noopener"`, "wa", IC.wa, "WhatsApp", CS_INFO.whatsapp, true)}
        ${ct("div", "", "kakao", IC.kakao, "KakaoTalk", CS_INFO.kakao, false)}
        <p class="cs2-note">${infoL("이메일이나 WhatsApp이 불편하시면<br>카카오톡으로 편하게 문의해 주세요.", "If email or WhatsApp is inconvenient,<br>feel free to reach us via KakaoTalk.", "如果使用邮件或 WhatsApp 不方便，<br>欢迎通过 KakaoTalk 联系我们。")}</p>
      </div>
    </div>
  </div>`;
}
function ntDate(n) { const d = String(n.start || n.updated || "").slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d.replace(/-/g, ".") : d; }
const NT_PAGE = 10;
/** 공지 목록 — 야놀자(NOL) 공지 참고 (PO 11-30): 줄마다 제목 · 그 아래 날짜 · › · 고정·N 배지 없음 · 10개씩 [더 보기]
 *  12-01 PO: 맨 위 = FAQ와 같은 띠 배너 · 목록 = FAQ처럼 둥근 흰 상자 · 줄을 누르면 상세 화면(라이브처럼 이미지 등 긴 본문 → 접기·펼치기 안 씀) */
function renderNoticeList(app) {
  const list = visibleNoticesF();
  const show = Math.max(NT_PAGE, uiState.ntShow || NT_PAGE);
  const GO = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 5l5 5-5 5"/></svg>`;
  app.innerHTML = `<div class="nt2">
    ${ntHeroHtml()}
    <div class="nt2-wrap">
      ${list.length ? `<div class="fq2-box nt2-list">${list.slice(0, show).map((n) => `<a class="nt2-row" href="#/info/notices/${encodeURIComponent(n.id)}"><span class="nt2-t"><b>${escapeHtml(noticeTxt(n, "title"))}</b><small>${ntDate(n)}</small></span>${GO}</a>`).join("")}</div>`
        : `<div class="fq2-box nt2-empty">${infoL("등록된 공지가 없습니다.", "No notices yet.", "暂无公告。")}</div>`}
      ${list.length > show ? `<div class="nt2-more"><button type="button" class="d-btn-outline btn-m js-nt-more">${infoL("더 보기", "Show more", "查看更多")} (${show}/${list.length})</button></div>` : ""}
    </div>
  </div>`;
  app.querySelector(".js-nt-more")?.addEventListener("click", () => { uiState.ntShow = show + NT_PAGE; const y = window.scrollY; renderNoticeList(app); window.scrollTo(0, y); });
}
/** 공지 상세 — 같은 띠 배너 · 흰 상자 안 제목 · 날짜 · 구분선 · 본문(이미지 포함 긴 글) · [목록으로] (라이브 상세 구성 · PO 12-01) */
function renderNoticeDetail(app, id) {
  const n = visibleNoticesF().find((x) => x.id === id);
  if (!n) { location.replace("#/info/notices"); return; }
  window.scrollTo(0, 0);
  app.innerHTML = `<div class="nt2">
    ${ntHeroHtml()}
    <div class="nt2-wrap">
      <article class="fq2-box nt2-card">
        <div class="nt2-head"><h2>${escapeHtml(noticeTxt(n, "title"))}</h2><small>${ntDate(n)}</small></div>
        <div class="nt2-body">${noticeTxt(n, "body")}</div>
      </article>
      <div class="nt2-foot"><a class="d-btn-outline btn-m" href="#/info/notices">${infoL("목록으로", "Back to list", "返回列表")}</a></div>
    </div>
  </div>`;
}
/** 공지 띠 배너 — FAQ 머리와 같은 틀(어두운 보라 · 가운데 정렬 · 작은 머리글 없음 PO 12-01) · 목록·상세 공통 */
function ntHeroHtml() {
  return `<section class="fq2-hero nt2-hero"><div class="fq2-hero-in">
      <h1 class="faq-title">${infoL("공지사항", "Notices", "公告")}</h1>
      <p class="nt2-lead">${infoL("HIGH1의 공지와 서비스 소식을 확인하세요.", "Check current HIGH1 announcements and service updates.", "查看 HIGH1 最新公告与服务更新。")}</p>
    </div></section>`;
}
/* ═══ 공지 팝업 (PO 11-30 · 개발환경 기능을 프로토에 새로 구현 · 디자인은 약관 팝업 틀) ═══
 *  - 조건: 게시 중 + 어드민 「팝업 사용」 + 대상 페이지(main 메인 · search 검색결과/목록 · property 숙소 상세 레이어)
 *  - 여러 건: 한 장씩 넘김(1 / N · ‹ ›) · [자세히 보기] = 공지 상세로
 *  - 「24시간 동안 보지 않기」 체크 후 닫으면 그 공지는 24시간 숨김(브라우저 저장) · 체크 없이 닫으면 이번 방문 동안만 숨김
 *  - PC = 가운데 상자 · 휴대폰 = 아래에서 올라오는 시트 (개발환경과 같은 배치) */
const NT_HIDE_KEY = "high1_notice_popup_hide_v1";
function ntHideMap() { try { return JSON.parse(localStorage.getItem(NT_HIDE_KEY) || "{}") || {}; } catch (e) { return {}; } }
function ntPopupKey(parts) {
  if (uiState.placeLayer && uiState.placeLayer.open) return "property";
  if (!parts[0]) return "main";
  if (parts[0] === "search" || parts[0] === "bridge") return "search";
  return "";
}
function renderNoticePopup(parts) {
  let root = document.getElementById("ntPopRoot");
  const key = ntPopupKey(parts);
  if (!uiState.ntPopClosed) uiState.ntPopClosed = {};
  const hide = ntHideMap(); const now = Date.now();
  const list = key && !uiState.ntPopClosed[key] ? visibleNoticesF().filter((n) => n.popup_enabled && (n.target_pages || []).includes(key) && !(hide[n.id] && hide[n.id].until > now && (hide[n.id].v || 1) === (n.version || 1))) : [];
  if (!list.length) { if (root) root.remove(); return; }
  if (!root) { root = document.createElement("div"); root.id = "ntPopRoot"; document.body.appendChild(root); }
  if (root.dataset.key !== key) { root.dataset.key = key; uiState.ntPopIdx = 0; }
  const i = Math.min(uiState.ntPopIdx || 0, list.length - 1); const n = list[i];
  const ARR = (d) => `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  root.innerHTML = `<div class="ntp-dim"></div>
    <div class="ntp" role="dialog" aria-modal="true" aria-labelledby="ntpTitle">
      <div class="ntp-h"><h2>${infoL("공지사항", "Notice", "公告")}</h2><button type="button" class="ntp-x js-ntp-close" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div>
      <article class="ntp-card">
        <small class="ntp-date">${ntDate(n)}</small>
        <h3 id="ntpTitle">${escapeHtml(noticeTxt(n, "title"))}</h3>
        <div class="ntp-body">${noticeTxt(n, "body")}</div>
        <a class="ntp-more js-ntp-more" href="#/info/notices/${encodeURIComponent(n.id)}">${infoL("자세히 보기", "View more", "查看详情")} ${ARR("M7.9 5l5 5-5 5")}</a>
      </article>
      <div class="ntp-f">
        <label class="ntp-hide"><input type="checkbox" id="ntpHide"> <span>${infoL("24시간 동안 보지 않기", "Do not show for 24 hours", "24小时内不再显示")}</span></label>
        ${list.length > 1 ? `<div class="ntp-pager"><button type="button" class="js-ntp-nav" data-d="-1" aria-label="Previous" ${i === 0 ? "disabled" : ""}>${ARR("M12.1 5l-5 5 5 5")}</button><span>${i + 1} / ${list.length}</span><button type="button" class="js-ntp-nav" data-d="1" aria-label="Next" ${i === list.length - 1 ? "disabled" : ""}>${ARR("M7.9 5l5 5-5 5")}</button></div>` : ""}
      </div>
    </div>`;
  const close = () => {
    if (root.querySelector("#ntpHide")?.checked) { const m = ntHideMap(); list.forEach((x) => { m[x.id] = { until: Date.now() + 24 * 3600 * 1000, v: x.version || 1 }; }); try { localStorage.setItem(NT_HIDE_KEY, JSON.stringify(m)); } catch (e) {} }
    uiState.ntPopClosed[key] = true; root.remove();
  };
  root.querySelector(".js-ntp-close").addEventListener("click", close);
  root.querySelector(".ntp-dim").addEventListener("click", close);
  root.querySelector(".js-ntp-more").addEventListener("click", () => { uiState.ntPopClosed[key] = true; root.remove(); });
  root.querySelectorAll(".js-ntp-nav").forEach((b) => b.addEventListener("click", () => { uiState.ntPopIdx = i + Number(b.dataset.d); renderNoticePopup(parts); }));
}
/* 숙소 상세 레이어가 열릴 때도 「숙소 상세」 대상 공지 팝업 확인 */
{ const _rpl = renderPlaceLayer; renderPlaceLayer = function () { _rpl.apply(this, arguments); try { renderNoticePopup(parseHash().parts); } catch (e) {} }; }
/* 플로팅 가이드 버튼 — 숨김: 숙소 #/booking·#/payment · 티켓 #/ticket/checkout · 투어 #/tour/booking·#/tour/payment */
let infoFabOpen = false;
let infoFabIntro = false;
function infoFabIntroDone() { try { if (localStorage.getItem("high1_fab_intro_v1")) return true; localStorage.setItem("high1_fab_intro_v1", "1"); } catch (e) {} return false; }
function infoFabHidden(parts) {
  return parts[0] === "booking" || parts[0] === "payment" || (parts[0] === "ticket" && (parts[1] === "checkout" || parts[1] === "payment")) || (parts[0] === "tour" && (parts[1] === "booking" || parts[1] === "payment"));
}
function renderInfoFab() {
  let root = document.getElementById("infoFab");
  if (!root) {
    root = document.createElement("div"); root.id = "infoFab"; document.body.appendChild(root);
    root.addEventListener("click", (e) => {
      infoFabIntro = false;
      if (e.target.closest(".ifab-btn")) { infoFabOpen = !infoFabOpen; renderInfoFab(); return; }
      if (e.target.closest(".ifab-item") || e.target.closest(".ifab-dim")) { infoFabOpen = false; renderInfoFab(); }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && infoFabOpen) { infoFabOpen = false; renderInfoFab(); } });
  }
  const { parts } = parseHash();
  if (infoFabHidden(parts)) { infoFabOpen = false; infoFabIntro = false; root.innerHTML = ""; return; }
  if (!infoFabOpen && !infoFabIntroDone()) { // 처음 방문 1회: 3초 펼쳐 보여 주고 자동 접힘(어둡게 하지 않음)
    infoFabOpen = true; infoFabIntro = true;
    setTimeout(() => { if (infoFabIntro) { infoFabIntro = false; infoFabOpen = false; renderInfoFab(); } }, 3000);
  }
  const item = (href, ico, label) => `<a class="ifab-item" href="${href}"><span class="ifab-lab">${label}</span><span class="ifab-ico" aria-hidden="true">${ico}</span></a>`;
  const MAP = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>';
  const BUS = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M7 17v3M17 17v3"/><circle cx="8" cy="14" r=".8" fill="currentColor"/><circle cx="16" cy="14" r=".8" fill="currentColor"/></svg>';
  const FAQ = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>';
  root.innerHTML = `
    ${infoFabOpen && !infoFabIntro ? '<div class="ifab-dim"></div>' : ""}
    <div class="ifab ${infoFabOpen ? "open" : ""}">
      ${infoFabOpen ? `<div class="ifab-list">
        ${item("#/info/resort-map", MAP, infoL("리조트 지도", "Resort Map", "度假村地图"))}
        ${item("#/info/shuttle-bus", BUS, infoL("셔틀버스", "Shuttle Bus", "班车"))}
        ${item("#/faq", FAQ, "FAQ")}
      </div>` : ""}
      <button type="button" class="ifab-btn" aria-expanded="${infoFabOpen}" aria-label="${infoFabOpen ? "Close guide" : "Guide"}">${infoFabOpen ? '<span class="ifab-x">✕</span>' : '<svg class="ifab-cmp ifab-i" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4.6" r="2.9"/><path d="M8.6 9.4h5.6c.6 0 1 .4 1 1v8.4h1.3c.6 0 1 .4 1 1v.8c0 .6-.4 1-1 1H8.3c-.6 0-1-.4-1-1v-.8c0-.6.4-1 1-1h1.3v-5.8H8.6c-.6 0-1-.4-1-1v-1.6c0-.6.4-1 1-1z"/></svg><span class="ifab-txt">' + infoL("가이드", "Guide", "指南") + '</span>'}</button>
    </div>`;
}

function render() {
  const app = document.getElementById("app");
  if (!app) return;

  document.documentElement.lang = uiState.lang;
  const langSel = document.getElementById("langSelect");
  const langOpt = uiState.lang === "zh" && localStorage.getItem("high1_front_lang_opt") === "zht" ? "zht" : uiState.lang; // 繁體中文 = 내부 zh(번역은 개발사)
  if (langSel && langSel.value !== langOpt) langSel.value = langOpt;
  renderTicketGnb();
  renderTourGnb();
  renderAuthGnb();
  renderLangUi();

  if (window.__heroTimer) { clearInterval(window.__heroTimer); window.__heroTimer = null; }
  if (window.__holdTimer) { clearInterval(window.__holdTimer); window.__holdTimer = null; }
  const { parts, path } = parseHash();
  const prevPath = uiState._lastHash;
  // 검색 결과 화면 상태(디자인 3차 · 12-01) — 다른 화면으로 가면 닫고, 모바일 메뉴바 고정 해제 표시 지움
  document.body.classList.remove("sr-page", "st-page");
  if (uiState._lastHash !== path) { uiState.srEdit = false; uiState.srSheet = null; uiState.srSortOpen = false; uiState.srMap = false; uiState.prodOpen = false; uiState.srAnimKey = null; document.documentElement.style.overflow = ""; }
  // 페이지 이동(해시 변경) 시 티켓 상세 모달 닫힘
  if (uiState._lastHash !== undefined && uiState._lastHash !== path && uiState.ticketModal && uiState.ticketModal.open) {
    uiState.ticketModal.open = false;
  }
  uiState._lastHash = path;
  uiState._routeEntered = prevPath !== path; // 해시가 바뀐 진입인지(같은 화면 재렌더 = false)
  // 다른 페이지 → 메인(#/) 진입 시 검색바 도메인 숙소 기본. (메인 내 재렌더·언어토글에선 유지)
  if (parts[0] !== "ticket" && parts[0] !== "search" && parts[0] !== "bridge" && prevPath !== undefined && prevPath !== path) uiState.searchDomain = "acc";

  if (parts[0] === "tour") { // 투어(2026-09-30) — #/tour/cat/:id · #/tour/p/:id · #/tour/booking → payment → done
    if (parts[1] === "cat") renderTourCategory(app, decodeURIComponent(parts[2] || ""));
    else if (parts[1] === "p") renderTourDetail(app, decodeURIComponent(parts[2] || ""));
    else if (parts[1] === "booking") renderTourBooking(app);
    else if (parts[1] === "payment") renderTourPayment(app);
    else if (parts[1] === "done") renderTourDone(app);
    else if (parts[1] === "search") renderTourSearch(app);
    else location.replace("#/");
  } else if (parts[0] === "ticket") {
    if (parts[1] === "bridge") renderTicketBridge(app, decodeURIComponent(parts[2] || ""));
    else if (parts[1] === "checkout") renderTicketCheckout(app);
    else if (parts[1] === "payment") renderTicketPayment(app);
    else if (parts[1] === "done") renderTicketDone(app);
    else renderTicketSearch(app);
  } else if (parts[0] === "bridge") {
    uiState.searchDomain = "acc";
    renderBridge(app, parts[1] === "CONDO" ? "CONDO" : "HOTEL");
  } else if (parts[0] === "search") {
    uiState.searchDomain = "acc";
    renderSearch(app);
  } else if (parts[0] === "login") {
    renderLogin(app);
  } else if (parts[0] === "booking") {
    renderBooking(app);
  } else if (parts[0] === "payment") {
    renderPayment(app);
  } else if (parts[0] === "booking-done") {
    renderBookingDone(app);
  } else if (parts[0] === "faq") {
    renderFaqPage(app);
  } else if (parts[0] === "info") { // Info(2026-10-26) — #/info/cs · #/info/notices · #/info/notices/:id
    if (parts[1] === "cs") renderCsCenter(app);
    else if (parts[1] === "resort-map") renderInfoFrame(app, "resort-map", "Resort Map");
    else if (parts[1] === "shuttle-bus") renderInfoFrame(app, "shuttle-prototype", "Shuttle Bus");
    else if (parts[1] === "notices" && parts[2]) renderNoticeDetail(app, decodeURIComponent(parts[2]));
    else if (parts[1] === "notices") renderNoticeList(app);
    else location.replace("#/info/cs");
  } else if (parts[0] === "mypage") {
    renderMyPage(app, parts);
  } else {
    renderMain(app);
  }

  renderPlaceLayer();
  renderRoomDetailModal();
  renderTicketModal();
  renderInfoFab();
  renderNoticePopup(parts);
}

/* ─── Init ─── */
window.addEventListener("DOMContentLoaded", () => {
  ensureTicketFrontSeed();
  ensureDemoTicketOrder();
  ensureFaqSeedFront();
  ensureNoticeSeedF();
  document.getElementById("placeLayerClose")?.addEventListener("click", () => {
    uiState.placeLayer.open = false;
    renderPlaceLayer();
  });
  document.getElementById("placeLayerBackdrop")?.addEventListener("click", () => {
    uiState.placeLayer.open = false;
    renderPlaceLayer();
  });
  document.getElementById("rdClose")?.addEventListener("click", () => {
    uiState.roomDetail.open = false;
    renderRoomDetailModal();
  });
  document.getElementById("roomDetailBackdrop")?.addEventListener("click", () => {
    uiState.roomDetail.open = false;
    renderRoomDetailModal();
  });
  document.getElementById("langSelect")?.addEventListener("change", (e) => {
    const v = e.target.value;
    localStorage.setItem("high1_front_lang_opt", v);
    uiState.lang = v === "zht" ? "zh" : ["en", "zh", "ko"].includes(v) ? v : "ko";
    localStorage.setItem("high1_front_v02_lang", uiState.lang);
    render();
  });
  document.getElementById("signinBtn")?.addEventListener("click", () => {
    uiState.auth = { step: "email", email: DEMO_LOGIN.email, isNew: false, next: location.hash, err: "" };
    location.hash = "#/login";
  });
  // Mypage 드롭다운 — 비로그인 시 로그인 유도 / Log out / (Profile·My Bookings·Event·CS는 Phase3)
  document.getElementById("myNavMenu")?.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-my]"); if (!a) return;
    const menu = a.getAttribute("data-my");
    if (menu === "logout") {
      if (currentUser()) uiConfirm(uiState.lang === "ko" ? "로그아웃 하시겠습니까?" : "Do you want to log out?", uiState.lang === "ko" ? "로그아웃" : "Log out", () => { logout(); location.hash = "#/"; render(); });
      return;
    }
    if (menu === "bookings") { // 나의 예약 목록
      if (!requireLogin("#/mypage")) return;
      location.hash = "#/mypage";
      return;
    }
    if (menu === "profile") { // 내 계정정보
      if (!requireLogin("#/mypage/profile")) return;
      location.hash = "#/mypage/profile";
      return;
    }
    if (menu === "faq") { // FAQ — 공개(로그인 불필요)
      location.hash = "#/faq";
      return;
    }
    if (!currentUser()) { // 비로그인 → 로그인 페이지로 유도
      uiState.auth = { step: "email", email: DEMO_LOGIN.email, isNew: false, next: "#/", err: "" };
      location.hash = "#/login";
      return;
    }
    // 로그인 상태 — Event·CS는 후속 단계 예정
    uiAlert("마이페이지 '" + a.textContent.trim() + "'는 준비 중입니다.");
  });
  // 팝오버(캘린더·인원) 바깥 클릭 시 닫힘 — 메인·검색결과·브릿지
  document.addEventListener("click", (e) => {
    const { parts } = parseHash();
    let changed = false;
    if (uiState.paxOpen && !e.target.closest(".pax-wrap")) { uiState.paxOpen = false; uiState.paxTmp = null; changed = true; }
    if (uiState.calOpen && !e.target.closest(".cal-wrap")) { uiState.calOpen = false; uiState.calTmp = null; changed = true; }
    if (changed) { document.documentElement.style.overflow = ""; document.body.classList.remove("d-ov-open"); }
    if (changed) {
      const app = document.getElementById("app"); if (!app) return;
      if (parts[0] === "bridge") renderBridge(app, parts[1] === "CONDO" ? "CONDO" : "HOTEL");
      else if (parts[0] === "search") renderSearch(app);
      else if (parts[0] === "ticket" || parts[0] === "tour") render();
      else renderMain(app);
    }
  });
  // 적응형 — 모바일(767px 이하) 햄버거 메뉴 (2026-11-26 적응형 전환)
  wireGnbD();
  wireLangUi();
  ["signinBtnM", "signinBtnD"].forEach((id) => document.getElementById(id)?.addEventListener("click", () => document.getElementById("signinBtn")?.click()));
  document.getElementById("logoutBtnD")?.addEventListener("click", () => document.getElementById("myLogout")?.click()); // 같은 로그아웃 동작
  const mNav = (open) => {
    document.body.classList.toggle("m-nav-open", open); document.getElementById("mNavBtn")?.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { // PO 11-27: 로그인 시 My page를 펼친 채 맨 위 · 나머지 메뉴는 닫힘
      document.querySelectorAll(".topbar .gnb-acc.open").forEach((x) => { x.classList.remove("open"); x.querySelector(".gnb-acc-btn")?.setAttribute("aria-expanded", "false"); });
      // 메뉴판을 연 클릭이 「바깥 클릭 = 닫기」에 걸리지 않게 다음 차례에 펼침
      if (currentUser()) setTimeout(() => { const my = document.getElementById("myNav"); my?.classList.add("open"); my?.querySelector(".gnb-acc-btn")?.setAttribute("aria-expanded", "true"); }, 0);
    }
  };
  document.getElementById("mNavBtn")?.addEventListener("click", () => mNav(!document.body.classList.contains("m-nav-open")));
  document.getElementById("mNavClose")?.addEventListener("click", () => mNav(false));
  document.getElementById("mHome")?.addEventListener("click", () => mNav(false)); // 메뉴판 머리 「⌂ Home」 = 홈으로 + 메뉴판 닫기 (PO 11-30)
  document.getElementById("mNavBack")?.addEventListener("click", () => mNav(false));
  document.querySelector(".topbar-right")?.addEventListener("click", (e) => { if (e.target.closest(".gnb-acc-menu a, .signin-btn")) mNav(false); });
  window.addEventListener("hashchange", () => mNav(false));
  window.addEventListener("hashchange", render);
  render();
});
