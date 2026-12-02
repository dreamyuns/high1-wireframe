/**
 * High1 admin prototype v0.5 — localStorage only
 * Places: high1_places_v1
 * Facility categories / Facilities: (동일 v1)
 * Room masters: high1_room_master_room_type_v1, high1_room_master_trait_v1, high1_room_master_bed_type_v1
 * Rooms: high1_rooms_v1 (place_id 종속)
 * Products: high1_products_v1 (room_id 종속 · 상품관리 UI)
 */

const STORAGE_PLACES = "high1_places_v1";
const STORAGE_FACILITY_CATEGORIES = "high1_facility_categories_v1";
const STORAGE_FACILITIES = "high1_facilities_v2";
const STORAGE_FACILITIES_LEGACY = "high1_facilities_v1";
const STORAGE_ROOM_TYPES = "high1_room_master_room_type_v1";
const STORAGE_ROOM_TRAITS = "high1_room_master_trait_v1";
const STORAGE_BED_TYPES = "high1_room_master_bed_type_v1";
const STORAGE_ROOMS = "high1_rooms_v1";
const STORAGE_PRODUCTS = "high1_products_v1";
const STORAGE_MARGIN_MASTER = "high1_margin_master_v1"; // 공통관리 마진 마스터 (RM_TYP_CD별 일자별 마진 디폴트)
const STORAGE_MAIN_HERO = "high1_main_hero_v1"; // 화면관리 > 메인관리 히어로 슬라이드
const STORAGE_MAIN_HERO_CFG = "high1_main_hero_cfg_v1"; // 히어로 전역 설정(자동슬라이드·주기)
const STORAGE_MAIN_SECTION = "high1_main_section_v1"; // 추천 섹션
const STORAGE_NOTICES = "high1_notices_v1"; // 화면관리 > 공지사항 (프런트 팝업 · 마이페이지 공지)

/* ── 티켓 도메인 (Phase 1: S17 카테고리 · S13 스펙 · S14 상품) ── */
const STORAGE_TICKET_CATEGORIES = "high1_ticket_categories_v1"; // S17 티켓 카테고리(최대 2뎁스)
const STORAGE_COUPON_SPECS = "high1_coupon_specs_v1"; // S13 쿠폰 스펙(쿠폰ID+레벨 행)
const STORAGE_TICKET_PRODUCTS = "high1_ticket_products_v1"; // S14 티켓 상품
const STORAGE_TICKET_MARGIN_MASTER = "high1_ticket_margin_master_v1"; // S11 티켓 탭 마진(쿠폰ID 단위) — 신규-4 제안 키
const STORAGE_TICKET_UPLOAD_HISTORY = "high1_ticket_upload_history_v1"; // S13 탭B 업로드 이력
const STORAGE_TICKET_SEED_VER = "high1_ticket_seed_ver"; // 더미 시드 버전 마커 (값 바뀌면 재주입)
const TICKET_SEED_VER = 15; // 더미 갱신 시 +1 → 카테고리·스펙·마진·상품 재주입(이력 제외). v15: 전 코드 level_name 비움(성인/아동 배지 제거)·운탄고도 2뎁스 제거
const STORAGE_TICKET_ORDERS = "high1_ticket_orders_v1";  // S15 티켓 주문(프런트 쓰기 / 어드민 읽기·상태변경)
const STORAGE_TICKET_COUPONS = "high1_coupons_v1";       // S16 발급 쿠폰(프런트 쓰기 / 어드민 읽기·상태변경)

/* ── 화면관리 > FAQ (1뎁스 ▸ 2뎁스 ▸ 질문 ▸ 답변) ── */
const STORAGE_FAQ_CATEGORIES = "high1_faq_categories_v1"; // FAQ 카테고리(최대 2뎁스, depth·parent_id)
const STORAGE_FAQ_ITEMS = "high1_faq_items_v1";           // FAQ 질문·답변
const STORAGE_FAQ_SEED_VER = "high1_faq_seed_ver";
const FAQ_SEED_VER = 2;

/** 객실 부가요금 반영 기준 — 프런트 정책 노출은 모드와 무관하게 동일하게 표시 */
const ROOM_CHARGE_SETTLEMENT = {
  AT_BOOKING: "AT_BOOKING",
  ON_SITE: "ON_SITE",
};

function normalizeRoomChargeSettlement(v) {
  return v === ROOM_CHARGE_SETTLEMENT.ON_SITE ? ROOM_CHARGE_SETTLEMENT.ON_SITE : ROOM_CHARGE_SETTLEMENT.AT_BOOKING;
}

/** 카테고리 구분 — 숙소 시설 / 객실 시설 등 */
const CATEGORY_DOMAIN = {
  PLACE: "PLACE",
  ROOM: "ROOM",
};

function normalizeCategoryDomain(d) {
  return d === CATEGORY_DOMAIN.ROOM ? CATEGORY_DOMAIN.ROOM : CATEGORY_DOMAIN.PLACE;
}

function domainPathSegment(domain) {
  return normalizeCategoryDomain(domain) === CATEGORY_DOMAIN.ROOM ? "room" : "place";
}

function domainLabel(domain) {
  return normalizeCategoryDomain(domain) === CATEGORY_DOMAIN.ROOM ? "객실" : "숙소";
}

const HOTEL_SUBS = [
  { value: "grand_main", label: "Grand main" },
  { value: "grand_convention", label: "Grand convention" },
  { value: "palace", label: "Palace" },
];

const CONDO_SUBS = [
  { value: "valley", label: "Valley" },
  { value: "hill", label: "Hill" },
  { value: "mountain", label: "Mountain" },
];

function uid() {
  return "id_" + Math.random().toString(36).slice(2, 11) + Date.now().toString(36);
}

const PLACE_IMAGE_MAX_MB = 10; // 11-27 개발환경 운영 가이드(약 10MB) 기준 · 장수 제한(10장)은 유지
const CATEGORY_PICTOGRAM_MAX_MB = 5;

function loadPlaces() {
  try {
    const raw = localStorage.getItem(STORAGE_PLACES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function savePlaces(list) {
  localStorage.setItem(STORAGE_PLACES, JSON.stringify(list));
}

/**
 * PMS 동기화 더미 데이터 (MVP 숙소목록 캡쳐 기준 7개).
 * 프로토타입에는 실제 PMS API가 없으므로, [PMS 동기화] 클릭 시 이 셋을 주입/갱신하여 시뮬레이션한다.
 * PMS 수신 필드: place_code / place_name(한글) / category / sub_place / check_in/out / image 수.
 * 관리자 보완 필드(_en, guide/policy_html, facility_ids, extra_fee_notes 등)는 재동기화 시 보존.
 */
const PMS_DUMMY_PLACES_SEED = [
  { place_code: "PL-DAB431", place_name: "메인타워", category: "HOTEL", sub_place: "", check_in_time: "15:00", check_out_time: "11:00", image_count: 3, visibility: "HIDE" },
  { place_code: "PL-A17411", place_name: "마운틴PLUS콘도", category: "CONDO", sub_place: "", check_in_time: "15:00", check_out_time: "11:00", image_count: 0, visibility: "HIDE" },
  { place_code: "PL-96903C", place_name: "컨벤션타워", category: "HOTEL", sub_place: "grand_convention", check_in_time: "15:00", check_out_time: "11:00", image_count: 4, visibility: "SHOW" },
  { place_code: "PL-B66F6A", place_name: "마운틴콘도", category: "CONDO", sub_place: "mountain", check_in_time: "15:00", check_out_time: "11:00", image_count: 3, visibility: "SHOW" },
  { place_code: "PL-C07303", place_name: "밸리콘도", category: "CONDO", sub_place: "valley", check_in_time: "15:00", check_out_time: "11:00", image_count: 3, visibility: "SHOW" },
  { place_code: "PL-4F7F0D", place_name: "힐콘도", category: "CONDO", sub_place: "hill", check_in_time: "15:00", check_out_time: "11:00", image_count: 3, visibility: "SHOW" },
  { place_code: "PL-7064E0", place_name: "하이원팰리스", category: "HOTEL", sub_place: "palace", check_in_time: "15:00", check_out_time: "11:00", image_count: 4, visibility: "SHOW" },
];

/** AI 번역(더미) — PMS는 한글명만 주므로, 미입력 영문명을 자동 채움 시뮬레이션 */
const PLACE_NAME_EN_MAP = {
  "메인타워": "Main Tower",
  "마운틴PLUS콘도": "Mountain PLUS Condo",
  "컨벤션타워": "Convention Tower",
  "마운틴콘도": "Mountain Condo",
  "밸리콘도": "Valley Condo",
  "힐콘도": "Hill Condo",
  "하이원팰리스": "High1 Palace",
};

/** [PMS 동기화/갱신] — 더미 PMS 숙소를 주입/갱신. 기존 관리자 보완 필드는 보존. */
function syncPmsPlaces() {
  const existing = loadPlaces();
  const now = new Date().toISOString();
  const merged = PMS_DUMMY_PLACES_SEED.map((seed) => {
    const prev = existing.find((p) => p.place_code === seed.place_code);
    return {
      // 관리자 보완 필드 보존 (재동기화 시 유지)
      id: prev?.id || uid(),
      place_name_en: prev?.place_name_en || "",
      address: prev?.address || "",
      address_en: prev?.address_en || "",
      location_detail: prev?.location_detail || "",
      guide_html: prev?.guide_html || "",
      guide_html_en: prev?.guide_html_en || "",
      policy_html: prev?.policy_html || "",
      policy_html_en: prev?.policy_html_en || "",
      facility_ids: prev?.facility_ids || [],
      featured_facility_ids: prev?.featured_facility_ids || [],
      category_facility_text: prev?.category_facility_text || "",
      category_facility_text_en: prev?.category_facility_text_en || "",
      extra_fee_notes: prev?.extra_fee_notes || [],
      created_at: prev?.created_at || now,
      // PMS 수신 필드 (갱신)
      place_code: seed.place_code,
      place_name: seed.place_name,
      category: seed.category,
      sub_place: seed.sub_place,
      check_in_time: seed.check_in_time,
      check_out_time: seed.check_out_time,
      visibility: prev ? prev.visibility : seed.visibility,
      image_meta: prev?.image_meta && prev.image_meta.length ? prev.image_meta : Array.from({ length: seed.image_count }, () => ({ from_pms: true })),
      updated_at: now,
      updated_by: "PMS 동기화",
    };
  });
  savePlaces(merged);
  return merged.length;
}

/** [비영문 이름 AI 번역](더미) — 미입력 place_name_en 자동 채움 */
function aiTranslatePlaceNames() {
  const list = loadPlaces();
  let n = 0;
  list.forEach((p) => {
    if (!p.place_name_en && p.place_name) {
      p.place_name_en = PLACE_NAME_EN_MAP[p.place_name] || p.place_name;
      p.updated_at = new Date().toISOString();
      n++;
    }
  });
  savePlaces(list);
  return n;
}

function isStorageQuotaExceeded(err) {
  if (!err) return false;
  return (
    err.name === "QuotaExceededError" ||
    err.name === "NS_ERROR_DOM_QUOTA_REACHED" ||
    err.code === 22 ||
    err.code === 1014
  );
}

/** 숙소별 대표 노출 시설 id — 적용된 facility_ids 안에서만, 최대 10개 */
function normalizeFeaturedFacilityIds(raw, facilityIds) {
  const allowed = new Set(Array.isArray(facilityIds) ? facilityIds : []);
  const ids = Array.isArray(raw) ? raw : [];
  const out = [];
  for (const id of ids) {
    if (typeof id !== "string" || !allowed.has(id)) continue;
    if (out.includes(id)) continue;
    out.push(id);
    if (out.length >= 10) break;
  }
  return out;
}

/** 숙소: plc##### 또는 기존 cate##### 시퀀스 반영 · 객실: rmc##### */
function nextCategoryCode(list, domain) {
  const d = normalizeCategoryDomain(domain);
  const sub = Array.isArray(list) ? list.filter((c) => normalizeCategoryDomain(c.domain) === d) : [];
  if (d === CATEGORY_DOMAIN.PLACE) {
    const nums = sub.flatMap((c) => {
      const m = String(c.code || "").match(/^(?:plc|cate)(\d{5})$/);
      return m ? [parseInt(m[1], 10)] : [];
    });
    const max = nums.length ? Math.max(...nums) : 0;
    return "plc" + String(max + 1).padStart(5, "0");
  }
  const nums = sub.flatMap((c) => {
    const m = String(c.code || "").match(/^rmc(\d{5})$/);
    return m ? [parseInt(m[1], 10)] : [];
  });
  const max = nums.length ? Math.max(...nums) : 0;
  return "rmc" + String(max + 1).padStart(5, "0");
}

function migrateFacilityCategoriesDomain(list) {
  if (!Array.isArray(list)) return [];
  let changed = false;
  const next = list.map((c) => {
    if (c.domain === CATEGORY_DOMAIN.PLACE || c.domain === CATEGORY_DOMAIN.ROOM) return c;
    changed = true;
    return { ...c, domain: CATEGORY_DOMAIN.PLACE };
  });
  return changed ? next : list;
}

function saveFacilityCategories(list) {
  localStorage.setItem(STORAGE_FACILITY_CATEGORIES, JSON.stringify(list));
}

function saveFacilities(list) {
  localStorage.setItem(STORAGE_FACILITIES, JSON.stringify(list));
}

/** Legacy v1 → categories + v2 facilities (once) */
function migrateFacilitiesFromV1() {
  const legacyRaw = localStorage.getItem(STORAGE_FACILITIES_LEGACY);
  const hasV2 = localStorage.getItem(STORAGE_FACILITIES);
  const hasCats = localStorage.getItem(STORAGE_FACILITY_CATEGORIES);
  if (!legacyRaw || hasV2 || hasCats) return false;

  let oldList;
  try {
    oldList = JSON.parse(legacyRaw);
  } catch {
    return false;
  }
  if (!Array.isArray(oldList) || oldList.length === 0) return false;

  const orderNames = [];
  const seen = new Set();
  oldList.forEach((x) => {
    const n = x.category || "기타";
    if (!seen.has(n)) {
      seen.add(n);
      orderNames.push(n);
    }
  });

  const categories = [];
  const nameToId = new Map();
  orderNames.forEach((name) => {
    const id = uid();
    nameToId.set(name, id);
    categories.push({
      id,
      domain: CATEGORY_DOMAIN.PLACE,
      code: nextCategoryCode(categories, CATEGORY_DOMAIN.PLACE),
      name,
      pictogram_meta: [],
      visible: true,
      updatedAt: new Date().toISOString(),
    });
  });

  const facilities = oldList.map((x) => ({
    id: x.id || uid(),
    code: x.code,
    name: x.name,
    category_id: nameToId.get(x.category || "기타"),
    visible: x.visible !== false,
    updatedAt: x.updatedAt || new Date().toISOString(),
  }));

  saveFacilityCategories(categories);
  saveFacilities(facilities);
  return true;
}

function seedFacilityCategoriesAndFacilities() {
  const swimId = uid();
  const spaId = uid();
  const categories = [
    {
      id: swimId,
      domain: CATEGORY_DOMAIN.PLACE,
      code: "cate00001",
      name: "수영장",
      pictogram_meta: [],
      visible: true,
      updatedAt: new Date().toISOString(),
    },
    {
      id: spaId,
      domain: CATEGORY_DOMAIN.PLACE,
      code: "cate00002",
      name: "휴양",
      pictogram_meta: [],
      visible: true,
      updatedAt: new Date().toISOString(),
    },
  ];
  const facilities = [
    {
      id: uid(),
      code: "POOL_IN",
      name: "실내수영장",
      category_id: swimId,
      visible: true,
      updatedAt: new Date().toISOString(),
    },
    {
      id: uid(),
      code: "POOL_KIDS",
      name: "키즈수영장",
      category_id: swimId,
      visible: true,
      updatedAt: new Date().toISOString(),
    },
    {
      id: uid(),
      code: "SPA",
      name: "스파",
      category_id: spaId,
      visible: true,
      updatedAt: new Date().toISOString(),
    },
  ];
  saveFacilityCategories(categories);
  saveFacilities(facilities);
}

function loadFacilityCategories() {
  try {
    const raw = localStorage.getItem(STORAGE_FACILITY_CATEGORIES);
    if (raw) {
      let list = JSON.parse(raw);
      const migrated = migrateFacilityCategoriesDomain(list);
      if (migrated !== list) saveFacilityCategories(migrated);
      return migrated;
    }
  } catch (_) {}

  if (migrateFacilitiesFromV1()) {
    let list = JSON.parse(localStorage.getItem(STORAGE_FACILITY_CATEGORIES));
    list = migrateFacilityCategoriesDomain(list);
    saveFacilityCategories(list);
    return list;
  }

  seedFacilityCategoriesAndFacilities();
  let list = JSON.parse(localStorage.getItem(STORAGE_FACILITY_CATEGORIES));
  list = migrateFacilityCategoriesDomain(list);
  saveFacilityCategories(list);
  return list;
}

function categoriesForPlaceFacilities() {
  return loadFacilityCategories().filter((c) => normalizeCategoryDomain(c.domain) === CATEGORY_DOMAIN.PLACE);
}

function categoriesForRoomFacilities() {
  return loadFacilityCategories().filter((c) => normalizeCategoryDomain(c.domain) === CATEGORY_DOMAIN.ROOM);
}

function loadFacilities() {
  try {
    const raw = localStorage.getItem(STORAGE_FACILITIES);
    if (raw) return JSON.parse(raw);
  } catch (_) {}

  loadFacilityCategories();
  const again = localStorage.getItem(STORAGE_FACILITIES);
  return again ? JSON.parse(again) : [];
}

function ensureFacilityStores() {
  loadFacilityCategories();
  loadFacilities();
  ensureRoomFacilitySeed();
  ensurePlaceFacilitySeed();
}

/** 고속장·리조트 객실 시설 예시 — ROOM 카테고리가 하나도 없을 때만 1회 시드 */
function roomSeedPictoDataUrl(kind) {
  const svgs = {
    sleep:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#334155" d="M6 26h36v10H6z"/><path fill="#94a3b8" d="M4 30h40v4H4z"/><path fill="#cbd5e1" d="M8 20h32v10H8z"/><circle cx="14" cy="34" r="3" fill="#64748b"/></svg>',
    bath:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><ellipse cx="24" cy="26" fill="none" stroke="#0284c7" stroke-width="2.5" rx="15" ry="9"/><path fill="#0284c7" d="M10 18h28v4H10z"/><path fill="#bae6fd" d="M18 14h4v6h-4z"/></svg>',
    media:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="8" y="12" width="32" height="22" rx="2" fill="#1e293b"/><rect x="11" y="15" width="26" height="16" fill="#38bdf8"/><path fill="#64748b" d="M18 38h12v4H18z"/></svg>',
    fnb:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="10" y="14" width="28" height="20" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path fill="#f59e0b" d="M16 22h16v3H16z"/><circle cx="24" cy="30" r="3" fill="#d97706"/></svg>',
    amenity:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="22" r="12" fill="none" stroke="#475569" stroke-width="2"/><path fill="#475569" d="M24 10v6M18 16l4 4 4-4"/><rect x="18" y="28" width="12" height="10" rx="2" fill="#94a3b8"/></svg>',
  };
  const svg = svgs[kind] || svgs.amenity;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function pictoMetaFromSeed(kind) {
  const data_url = roomSeedPictoDataUrl(kind);
  return [
    {
      name: `seed-${kind}.svg`,
      size: data_url.length,
      type: "image/svg+xml",
      data_url,
    },
  ];
}

function ensureRoomFacilitySeed() {
  const FLAG = "high1_room_facility_seed_done_v1";
  if (localStorage.getItem(FLAG) === "1") return;

  const cats = loadFacilityCategories();
  if (cats.some((c) => normalizeCategoryDomain(c.domain) === CATEGORY_DOMAIN.ROOM)) {
    localStorage.setItem(FLAG, "1");
    return;
  }

  const now = new Date().toISOString();
  let acc = cats.slice();
  const newCats = [];
  const newFacs = [];

  const plan = [
    {
      name: "침실·수면",
      picto: "sleep",
      facilities: [
        ["BED_KING", "킹 베드"],
        ["BED_TWIN_PAIR", "트윈 베드(2식)"],
        ["LINEN_PREM", "프리미엄 침구"],
        ["BLACKOUT", "암막 커튼"],
      ],
    },
    {
      name: "욕실",
      picto: "bath",
      facilities: [
        ["BATH_TUB", "욕조"],
        ["SHOWER_RAIN", "레인 샤워부스"],
        ["BIDET", "비데"],
        ["AMENITY_SET", "어메니티 세트"],
      ],
    },
    {
      name: "미디어·IT",
      picto: "media",
      facilities: [
        ["TV_SMART", "스마트 TV"],
        ["WIFI_GIGA", "기가 와이파이"],
        ["BT_SPEAKER", "블루투스 스피커"],
        ["USB_MULTI", "USB 충전 포트"],
      ],
    },
    {
      name: "주방·미니바",
      picto: "fnb",
      facilities: [
        ["KETTLE", "전기포트"],
        ["FRIDGE", "냉장고"],
        ["COFFEE_DM", "커피머신(캡슐)"],
        ["MINIBAR", "미니바"],
      ],
    },
    {
      name: "편의·안전",
      picto: "amenity",
      facilities: [
        ["SAFE", "금고"],
        ["HAIR_DRY", "헤어드라이어"],
        ["IRON_ST", "다리미·다리미판"],
        ["AC_ZONE", "개별 냉난방"],
      ],
    },
  ];

  for (const block of plan) {
    const id = uid();
    const code = nextCategoryCode(acc, CATEGORY_DOMAIN.ROOM);
    const row = {
      id,
      domain: CATEGORY_DOMAIN.ROOM,
      code,
      name: block.name,
      pictogram_meta: pictoMetaFromSeed(block.picto),
      visible: true,
      updatedAt: now,
    };
    newCats.push(row);
    acc.push(row);
    for (const [fcode, fname] of block.facilities) {
      newFacs.push({
        id: uid(),
        code: fcode,
        name: fname,
        category_id: id,
        visible: true,
        updatedAt: now,
      });
    }
  }

  saveFacilityCategories([...cats, ...newCats]);
  saveFacilities([...loadFacilities(), ...newFacs]);
  localStorage.setItem(FLAG, "1");
}

/** 숙소 시설 예시 — PLACE 카테고리가 하나도 없을 때만 1회 시드 */
function ensurePlaceFacilitySeed() {
  const FLAG = "high1_place_facility_seed_done_v1";
  if (localStorage.getItem(FLAG) === "1") return;

  const cats = loadFacilityCategories();
  if (cats.some((c) => normalizeCategoryDomain(c.domain) === CATEGORY_DOMAIN.PLACE)) {
    localStorage.setItem(FLAG, "1");
    return;
  }

  const now = new Date().toISOString();
  let acc = cats.slice();
  const newCats = [];
  const newFacs = [];

  const plan = [
    {
      name: "편의시설",
      facilities: [
        ["PARKING",    "주차장"],
        ["CONCIERGE",  "컨시어지"],
        ["LUGGAGE",    "수하물 보관"],
        ["LAUNDRY",    "세탁 서비스"],
      ],
    },
    {
      name: "식음료",
      facilities: [
        ["RESTAURANT",    "레스토랑"],
        ["BAR_LOUNGE",    "바·라운지"],
        ["CAFE",          "카페"],
        ["ROOM_SERVICE",  "룸서비스"],
      ],
    },
    {
      name: "레저·스포츠",
      facilities: [
        ["POOL",     "수영장"],
        ["FITNESS",  "피트니스센터"],
        ["SPA",      "스파"],
        ["SKI",      "스키장 연계"],
      ],
    },
  ];

  for (const block of plan) {
    const id   = uid();
    const code = nextCategoryCode(acc, CATEGORY_DOMAIN.PLACE);
    const row  = {
      id,
      domain: CATEGORY_DOMAIN.PLACE,
      code,
      name: block.name,
      pictogram_meta: [],
      visible: true,
      updatedAt: now,
    };
    newCats.push(row);
    acc.push(row);
    for (const [fcode, fname] of block.facilities) {
      newFacs.push({
        id: uid(),
        code: fcode,
        name: fname,
        category_id: id,
        visible: true,
        updatedAt: now,
      });
    }
  }

  saveFacilityCategories([...cats, ...newCats]);
  saveFacilities([...loadFacilities(), ...newFacs]);
  localStorage.setItem(FLAG, "1");
}

function nextPlaceCode(list) {
  const nums = list
    .map((p) => p.place_code)
    .filter((c) => /^PL-\d+$/.test(c))
    .map((c) => parseInt(c.replace("PL-", ""), 10));
  const max = nums.length ? Math.max(...nums) : 0;
  return "PL-" + String(max + 1).padStart(4, "0");
}

function nextRoomTypeCode(list) {
  const nums = (Array.isArray(list) ? list : [])
    .map((x) => String(x.code || "").match(/^rt(\d{5})$/))
    .filter(Boolean)
    .map((m) => parseInt(m[1], 10));
  const max = nums.length ? Math.max(...nums) : 0;
  return "rt" + String(max + 1).padStart(5, "0");
}

function nextRoomTraitCode(list) {
  const nums = (Array.isArray(list) ? list : [])
    .map((x) => String(x.code || "").match(/^tr(\d{5})$/))
    .filter(Boolean)
    .map((m) => parseInt(m[1], 10));
  const max = nums.length ? Math.max(...nums) : 0;
  return "tr" + String(max + 1).padStart(5, "0");
}

function nextBedTypeCode(list) {
  const nums = (Array.isArray(list) ? list : [])
    .map((x) => String(x.code || "").match(/^bd(\d{5})$/))
    .filter(Boolean)
    .map((m) => parseInt(m[1], 10));
  const max = nums.length ? Math.max(...nums) : 0;
  return "bd" + String(max + 1).padStart(5, "0");
}

function loadRoomTypes() {
  try {
    const raw = localStorage.getItem(STORAGE_ROOM_TYPES);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

function saveRoomTypes(list) {
  localStorage.setItem(STORAGE_ROOM_TYPES, JSON.stringify(list));
}

function loadRoomTraits() {
  try {
    const raw = localStorage.getItem(STORAGE_ROOM_TRAITS);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

function saveRoomTraits(list) {
  localStorage.setItem(STORAGE_ROOM_TRAITS, JSON.stringify(list));
}

function loadBedTypes() {
  try {
    const raw = localStorage.getItem(STORAGE_BED_TYPES);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

function saveBedTypes(list) {
  localStorage.setItem(STORAGE_BED_TYPES, JSON.stringify(list));
}

function loadRooms() {
  try {
    const raw = localStorage.getItem(STORAGE_ROOMS);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

function saveRooms(list) {
  localStorage.setItem(STORAGE_ROOMS, JSON.stringify(list));
}

/**
 * PMS 객실 동기화 더미 데이터 (숙소별 객실 + RM_TYP_CD).
 * [PMS 객실 동기화] 클릭 시 주입/갱신. place_code로 소속 숙소를 찾아 연결한다.
 * RM_TYP_CD = PMS 객실타입코드(요금·재고·마진 기준 키). 객실코드(RM-####)와 별개.
 */
const PMS_DUMMY_ROOMS_SEED = [
  { place_code: "PL-DAB431", rm_typ_cd: "STD", room_name: "스탠다드", standard: 2, max: 2 },
  { place_code: "PL-DAB431", rm_typ_cd: "DLX", room_name: "디럭스", standard: 2, max: 4 },
  { place_code: "PL-96903C", rm_typ_cd: "LSD", room_name: "럭셔리스위트 더블", standard: 2, max: 2 },
  { place_code: "PL-96903C", rm_typ_cd: "LBD", room_name: "럭셔리스위트 베스트슬립 더블", standard: 2, max: 2 },
  { place_code: "PL-96903C", rm_typ_cd: "SPD", room_name: "슈페리어 더블", standard: 2, max: 2 },
  { place_code: "PL-7064E0", rm_typ_cd: "PST", room_name: "팰리스 스위트", standard: 2, max: 4 },
  { place_code: "PL-B66F6A", rm_typ_cd: "MST", room_name: "마운틴 스탠다드", standard: 4, max: 6 },
  { place_code: "PL-C07303", rm_typ_cd: "VST", room_name: "밸리 스탠다드", standard: 4, max: 6 },
  { place_code: "PL-4F7F0D", rm_typ_cd: "HST", room_name: "힐 스탠다드", standard: 4, max: 6 },
];

const ROOM_NAME_EN_MAP = {
  "스탠다드": "Standard",
  "디럭스": "Deluxe",
  "럭셔리스위트 더블": "Luxury Suite Double",
  "럭셔리스위트 베스트슬립 더블": "Luxury Suite BestSleep Double",
  "슈페리어 더블": "Superior Double",
  "팰리스 스위트": "Palace Suite",
  "마운틴 스탠다드": "Mountain Standard",
  "밸리 스탠다드": "Valley Standard",
  "힐 스탠다드": "Hill Standard",
};

/** [PMS 객실 동기화] — 더미 PMS 객실을 주입/갱신. 소속 숙소가 없으면(미동기화) 스킵. */
function syncPmsRooms() {
  const places = loadPlaces();
  const placeByCode = new Map(places.map((p) => [p.place_code, p]));
  const existing = loadRooms();
  const now = new Date().toISOString();
  let seq = 0;
  const nextCode = () => {
    seq += 1;
    return "RM-" + String(seq).padStart(4, "0");
  };
  const merged = [];
  PMS_DUMMY_ROOMS_SEED.forEach((seed) => {
    const place = placeByCode.get(seed.place_code);
    if (!place) return; // 숙소 미동기화 → 스킵
    const prev = existing.find((r) => r.place_id === place.id && r.rm_typ_cd === seed.rm_typ_cd);
    merged.push({
      id: prev?.id || uid(),
      place_id: place.id,
      room_code: prev?.room_code || nextCode(),
      rm_typ_cd: seed.rm_typ_cd, // PMS 객실타입코드 (기준 키)
      room_name: seed.room_name,
      room_name_en: prev?.room_name_en || "",
      // 관리자 보완 필드 보존
      room_type_id: prev?.room_type_id || "",
      room_trait_ids: prev?.room_trait_ids || [],
      bed_rows: prev?.bed_rows || [],
      facility_ids: prev?.facility_ids || [],
      featured_facility_ids: prev?.featured_facility_ids || [],
      room_size_sqm: prev?.room_size_sqm || "",
      policy_html_en: prev?.policy_html_en || "",
      policy_html_zh: prev?.policy_html_zh || "",
      guide_html_en: prev?.guide_html_en || "",
      guide_html_zh: prev?.guide_html_zh || "",
      image_meta: prev?.image_meta || [],
      // PMS 수신
      standard_occupancy: seed.standard,
      max_occupancy: seed.max,
      visibility: prev ? prev.visibility : "SHOW",
      created_at: prev?.created_at || now,
      updated_at: now,
      updated_by: "PMS 동기화",
    });
  });
  saveRooms(merged);
  return merged.length;
}

/** [누락된 필드 AI 번역](더미) — 미입력 room_name_en 자동 채움 */
function aiTranslateRoomNames() {
  const list = loadRooms();
  let n = 0;
  list.forEach((r) => {
    if (!r.room_name_en && r.room_name) {
      r.room_name_en = ROOM_NAME_EN_MAP[r.room_name] || r.room_name;
      r.updated_at = new Date().toISOString();
      n++;
    }
  });
  saveRooms(list);
  return n;
}

/** 객실타입(RM_TYP_CD)별 더미 입금가 (재고·요금 동기화용) */
const RM_TYP_RATE_MAP = {
  STD: 250000, DLX: 350000, LSD: 400000, LBD: 420000, SPD: 300000,
  PST: 500000, MST: 280000, VST: 280000, HST: 280000,
};

/** 7/1~8/31 날짜별 인벤토리(재고·요금) 더미 생성 · 재고 3값(총운영/예약/잔여) */
function buildDummyRoomInventory(price, totalStock) {
  const rows = [];
  [
    ["07", 31],
    ["08", 31],
  ].forEach(([mm, days]) => {
    for (let d = 1; d <= days; d++) {
      rows.push({
        date: `2026-${mm}-${String(d).padStart(2, "0")}`,
        price,
        oper_cnt: totalStock, // 총 운영 (OPER_RM_CNT)
        rsv_cnt: 0, // 예약됨 (RSV_CNT)
        avlb_cnt: totalStock, // 잔여 (AVLB_RM_CNT) ★ 프런트 sold out 기준
        stock: totalStock, // 하위호환(= 잔여)
        closed: false,
      });
    }
  });
  return rows;
}

/** [재고·요금 동기화] — 객실별 PMS 재고·요금(room.inventory) 채움. 객실 정보 동기화와 별개. */
function syncPmsRoomInventory() {
  const rooms = loadRooms();
  if (!rooms.length) return 0;
  const now = new Date().toISOString();
  let count = 0;
  rooms.forEach((room) => {
    const price = RM_TYP_RATE_MAP[room.rm_typ_cd] || 300000;
    // 재동기화 시 기존 강제 마감(closed) 상태 보존
    const prevClosed = new Map((Array.isArray(room.inventory) ? room.inventory : []).map((r) => [r.date, r.closed === true]));
    room.inventory = buildDummyRoomInventory(price, 30).map((r) => ({ ...r, closed: prevClosed.get(r.date) === true })); // 7/1~8/31, 재고 30
    room.inventory_synced_at = now;
    count += 1;
  });
  saveRooms(rooms);
  return count;
}

function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_PRODUCTS);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

function saveProducts(list) {
  localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(list));
}

/**
 * PMS 상품정보 동기화 (더미). 동기화된 각 객실당 룸온리 상품 1건 생성/갱신.
 * - 전 상품 PMS 연동 전제(pms_linked). 취소정책은 PMS API 9 표시(읽기전용).
 * - 재고·요금(inventory)은 S04-INV/PMS 연동이며 상품에서는 읽기전용 조회. 동기화 직후 인벤토리 0행.
 */
/* PMS 상품 ID(ITM_ID) — 프로토타입 예시값 (PO 11-25). 형식 = HB + 업장코드(SLST_ID) + 객실타입 + 010
 * 업장코드는 연동규격서 API 1 예시값(메인타워 1101 · 하이원팰리스 1201 · 컨벤션타워 1301 · 밸리콘도 1401 · 마운틴콘도 1501 · 마운틴PLUS콘도 1601 · 힐콘도 1701)
 * 라이브 예: 밸리 스탠다드 트윈(VST) → HB1401VST010 */
const SLST_BY_PLACE_NAME = { "메인타워": "1101", "하이원그랜드호텔": "1101", "하이원팰리스": "1201", "컨벤션타워": "1301", "밸리콘도": "1401", "마운틴콘도": "1501", "마운틴PLUS콘도": "1601", "힐콘도": "1701" };
function pmsItmIdForRoom(room) {
  if (!room) return "";
  const pl = loadPlaces().find((p) => p.id === room.place_id);
  const slst = (pl && SLST_BY_PLACE_NAME[pl.place_name]) || "0000";
  return `HB${slst}${String(room.rm_typ_cd || "XXX").toUpperCase()}010`;
}
/** 투숙 가능 기간이 비어 있는 상품에 2026-11-01 ~ 2027-02-28 채우기 — 1회만 (PO 11-25 · 이미 넣은 값은 그대로) */
const STORAGE_STAY_FILL_MARK = "high1_stay_fill_20261125";
function fillStayPeriodOnce() {
  if (localStorage.getItem(STORAGE_STAY_FILL_MARK)) return;
  const list = loadProducts();
  let n = 0;
  list.forEach((p) => { if (!p.stay_start_date && !p.stay_end_date) { p.stay_start_date = "2026-11-01"; p.stay_end_date = "2027-02-28"; n++; } });
  if (n) saveProducts(list);
  localStorage.setItem(STORAGE_STAY_FILL_MARK, String(n));
}

function syncPmsProducts() {
  const rooms = loadRooms();
  if (!rooms.length) return 0;
  const existing = loadProducts();
  const now = new Date().toISOString();
  let seq = 0;
  const nextCode = () => {
    seq += 1;
    return "PR-" + String(seq).padStart(4, "0");
  };
  const merged = [];
  rooms.forEach((room) => {
    // 패키지·수기 상품은 동기화 대상이 아님 (2026-11-25 — 이전에는 목록 전체를 덮어써 패키지가 지워졌음)
    const prev = existing.find((p) => p.room_id === room.id && p.pms_linked && p.product_type !== PRODUCT_TYPE.PACKAGE);
    const baseName = room.room_name_en || room.room_name || room.rm_typ_cd || "Room";
    merged.push({
      id: prev?.id || uid(),
      product_code: prev?.product_code || nextCode(),
      room_id: room.id,
      pms_linked: true,
      product_type: PRODUCT_TYPE.ROOM_ONLY,
      // 다국어 (국문 미사용 · EN 필수 · ZH 선택)
      name_en: prev?.name_en || `${baseName} Room Only`,
      name_zh: prev?.name_zh || "",
      // v1.3: 상품 콘텐츠(설명·안내/정책) 폐지 — 객실이 소유
      // PMS 수신 / 정책
      visibility: prev ? prev.visibility : "Y",
      sale_start_date: prev?.sale_start_date || "2026-07-01",
      sale_end_date: prev?.sale_end_date || "2026-12-31",
      cancel_policy_type: prev?.admin_cancel_override ? prev.cancel_policy_type : "PMS_API9", // PMS 취소정책 (API 9/10) · 관리자 덮어쓰기면 유지
      cancel_free_days_before: prev?.admin_cancel_override ? prev.cancel_free_days_before : null,
      inventory: prev?.inventory || [], // 재고·요금은 S04-INV/PMS 연동, 마진은 일자별(inventory row)
      itm_id: pmsItmIdForRoom(room),
      created_at: prev?.created_at || now,
      updated_at: now,
      updated_by: "PMS 동기화",
    });
    // 이전 값(국문명·번체명·투숙기간·관리자 취소 덮어쓰기 등) 유지
    if (prev) merged[merged.length - 1] = Object.assign({}, prev, merged[merged.length - 1]);
  });
  const keep = existing.filter((p) => !merged.some((m) => m.id === p.id) && (p.product_type === PRODUCT_TYPE.PACKAGE || !p.pms_linked));
  saveProducts(merged.concat(keep));
  return merged.length;
}

/** [누락된 필드 AI 번역](더미) — 미입력 상품명 영문 자동 채움 */
function aiTranslateProductNames() {
  const rooms = loadRooms();
  const roomById = new Map(rooms.map((r) => [r.id, r]));
  const list = loadProducts();
  let n = 0;
  list.forEach((p) => {
    if (!p.name_en) {
      const room = roomById.get(p.room_id);
      const base = room?.room_name_en || room?.room_name || room?.rm_typ_cd || "Room";
      p.name_en = `${base} Room Only`;
      p.updated_at = new Date().toISOString();
      n++;
    }
  });
  saveProducts(list);
  return n;
}

/** 객실 id당 연결된 상품 건수 */
function productCountByRoomId(products) {
  const m = new Map();
  for (const p of Array.isArray(products) ? products : []) {
    const rid = p?.room_id;
    if (typeof rid !== "string" || !rid) continue;
    m.set(rid, (m.get(rid) || 0) + 1);
  }
  return m;
}

/** 숙소 id당 소속 객실에 연결된 상품 건수 합 */
function productCountByPlaceId(products, rooms) {
  const byRoom = productCountByRoomId(products);
  const m = new Map();
  for (const r of Array.isArray(rooms) ? rooms : []) {
    const pid = r?.place_id;
    if (typeof pid !== "string" || !pid) continue;
    const n = byRoom.get(r.id) || 0;
    m.set(pid, (m.get(pid) || 0) + n);
  }
  return m;
}

/** 상품 유형 — §5.10 */
const PRODUCT_TYPE = {
  ROOM_ONLY: "ROOM_ONLY",
  PACKAGE: "PACKAGE",
};

/** 상품 취소정책 — 상품 마스터 전용 */
const PRODUCT_CANCEL_POLICY = {
  FREE_N_DAYS: "FREE_N_DAYS",
  NON_REFUNDABLE: "NON_REFUNDABLE",
};

function nextProductCode(products) {
  const nums = (Array.isArray(products) ? products : [])
    .map((p) => String(p.product_code || "").match(/^PR-(\d+)$/))
    .filter(Boolean)
    .map((m) => parseInt(m[1], 10));
  const max = nums.length ? Math.max(...nums) : 0;
  return "PR-" + String(max + 1).padStart(4, "0");
}

/** YYYY-MM-DD 문자열 기준 포함 구간 일자 순회 */
function eachDateInclusive(fromStr, toStr, fn) {
  const from = String(fromStr || "").trim();
  const to = String(toStr || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to)) return;
  const a = new Date(from + "T12:00:00");
  const b = new Date(to + "T12:00:00");
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || a > b) return;
  for (let d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) {
    fn(d.toISOString().slice(0, 10));
  }
}

function defaultSaleEndDateFromStart(startYmd) {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(startYmd)
    ? new Date(startYmd + "T12:00:00")
    : new Date();
  d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().slice(0, 10);
}

function normalizeInventoryRow(raw) {
  const date = String(raw?.date || "").trim();
  const price = Math.max(0, parseInt(String(raw?.price ?? "").replace(/\D/g, ""), 10) || 0);
  const stock = Math.max(0, parseInt(String(raw?.stock ?? "").replace(/\D/g, ""), 10) || 0);
  const checkin_allowed =
    raw?.checkin_allowed === false || raw?.checkin_allowed === "N" || raw?.checkin_allowed === "n"
      ? false
      : true;
  const min_stay_nights = Math.max(1, parseInt(raw?.min_stay_nights, 10) || 1);
  const max_stay_nights = Math.min(365, Math.max(min_stay_nights, parseInt(raw?.max_stay_nights, 10) || 30));
  const cutoff_days_before_checkin = Math.max(
    0,
    parseInt(String(raw?.cutoff_days_before_checkin ?? "").replace(/\D/g, ""), 10) || 0
  );
  const margin_type = raw?.margin_type === "rate" || raw?.margin_type === "amount" ? raw.margin_type : "";
  const margin_value = raw?.margin_value === "" || raw?.margin_value == null ? "" : String(raw.margin_value);
  const margin_source = raw?.margin_source === "manual" ? "manual" : "master"; // manual=관리자 개별, master=마스터 상속
  return {
    date,
    price,
    stock,
    closed: raw?.closed === true,
    checkin_allowed,
    min_stay_nights,
    max_stay_nights,
    cutoff_days_before_checkin,
    margin_type, // 일자별 마진 유형 (amount/rate/"")
    margin_value, // 일자별 마진 값
    margin_source, // 마스터 상속(master) / 관리자 개별(manual)
    pkg_sale: raw?.pkg_sale === "N" ? "N" : "Y", // 패키지 상품 날짜별 판매 ON/OFF (PO 11-25) — 숙소 PMS 마감이 우선
  };
}

/** 공통관리 마진관리 — 전역 기본 디폴트 (마스터 미설정 RM_TYP_CD에 적용) */
const DEFAULT_DAILY_MARGIN = { type: "amount", value: "30000" };

function loadMarginMaster() {
  try {
    const raw = localStorage.getItem(STORAGE_MARGIN_MASTER);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function saveMarginMaster(map) {
  localStorage.setItem(STORAGE_MARGIN_MASTER, JSON.stringify(map || {}));
}
/** RM_TYP_CD의 마진 마스터 값 (없으면 전역 디폴트) — 상품 일자별 마진 디폴트 소스 */
function getMarginMaster(rmTypCd) {
  const m = loadMarginMaster();
  const e = rmTypCd && m[rmTypCd];
  if (e && (e.type === "amount" || e.type === "rate")) return { type: e.type, value: String(e.value ?? "") };
  return { type: DEFAULT_DAILY_MARGIN.type, value: DEFAULT_DAILY_MARGIN.value };
}

/* ═══ 패키지 상품 (룸온리 + 티켓 결합) — 2026-11-25 · 패키지-정책서 v0.1 + PO 11-25 결정 ═══
 * 상품(product_type=PACKAGE).pkg_tickets = [{ ticket_product_id, coupon_id, level, cat1, cat2, limit, margin_type, margin_value, margin_source }]
 *   limit: "" = 제한 없음 / 0 = 판매 안 함 / 1 이상 = 예약 1건(객실 1개)당 최대 장수
 *   margin_source: manual = 상품에서 개별 입력 / master = 공통관리 패키지 마진 상속
 * 공통관리 패키지 마진 = { rooms: { RM_TYP_CD: {type,value} }, tickets: { "1뎁스" | "1뎁스>2뎁스": {type,value} } }
 *   [가정] 패키지 마스터 미설정 시 → 숙소분 = 숙소 마진 마스터, 티켓분 = 티켓 마진(쿠폰ID)으로 대체
 */
const STORAGE_PKG_MARGIN_MASTER = "high1_pkg_margin_master_v1";
function normPkgTickets(t) {
  const x = t && typeof t === "object" ? t : {};
  if (x.categories || x.overrides) return { categories: x.categories || {}, overrides: x.overrides || {} };
  return { categories: { ...x }, overrides: {} }; // 11-25 1차 구조(카테고리 키만) → categories로 옮김
}
function loadPkgMargin() {
  try { const r = JSON.parse(localStorage.getItem(STORAGE_PKG_MARGIN_MASTER) || "{}"); return { rooms: (r && r.rooms) || {}, tickets: normPkgTickets(r && r.tickets) }; }
  catch { return { rooms: {}, tickets: { categories: {}, overrides: {} } }; }
}
function savePkgMargin(m) { localStorage.setItem(STORAGE_PKG_MARGIN_MASTER, JSON.stringify({ rooms: (m && m.rooms) || {}, tickets: normPkgTickets(m && m.tickets) })); }
/** 패키지 숙소분 마진 디폴트 — 패키지 마스터(객실 타입) > 숙소 마진 마스터 */
function getPkgRoomMargin(rmTypCd) {
  const e = rmTypCd && loadPkgMargin().rooms[rmTypCd];
  if (e && (e.type === "amount" || e.type === "rate")) return { type: e.type, value: String(e.value ?? ""), source: "pkg" };
  return Object.assign(getMarginMaster(rmTypCd), { source: "room" });
}
/** 패키지 티켓분 마진 디폴트 — 패키지 쿠폰ID 개별 > 패키지 2뎁스 > 1뎁스 > 일반 티켓 마진 */
function getPkgTicketMargin(couponId, cat1, cat2) {
  const t = loadPkgMargin().tickets;
  const ok = (e) => e && (e.type === "amount" || e.type === "rate");
  if (couponId && ok(t.overrides[couponId])) return { type: t.overrides[couponId].type, value: String(t.overrides[couponId].value ?? ""), source: "pkgcid" };
  if (!cat1) { const cc = ticketCouponCat(couponId); cat1 = cc.cat1; cat2 = cc.cat2; }
  const k2 = cat1 && cat2 ? `${cat1}>${cat2}` : "";
  if (k2 && ok(t.categories[k2])) return { type: t.categories[k2].type, value: String(t.categories[k2].value ?? ""), source: "pkg2" };
  if (cat1 && ok(t.categories[cat1])) return { type: t.categories[cat1].type, value: String(t.categories[cat1].value ?? ""), source: "pkg1" };
  const m = getTicketMargin(couponId);
  return { type: m.type, value: m.value, source: "ticket" };
}
/** 결합 티켓 1행의 실제 적용 마진 (개별 > 마스터 상속) */
function pkgItemMargin(it) {
  if (it && it.margin_source === "manual" && (it.margin_type === "amount" || it.margin_type === "rate")) return { type: it.margin_type, value: String(it.margin_value ?? ""), source: "manual" };
  return getPkgTicketMargin(it.coupon_id, it.cat1, it.cat2);
}
function pkgMarginSourceLabel(src) {
  return { manual: "개별", pkg: "패키지 마스터", pkgcid: "패키지(쿠폰ID)", pkg1: "패키지(1뎁스)", pkg2: "패키지(2뎁스)", room: "숙소 마진", ticket: "티켓 마진" }[src] || "상속";
}
/** 이 티켓 상품을 결합한 패키지 상품 목록 */
function pkgProductsUsingTicket(tid) {
  return loadProducts().filter((p) => p.product_type === PRODUCT_TYPE.PACKAGE && (p.pkg_tickets || []).some((it) => it.ticket_product_id === tid));
}
/** 패키지에서 지금 고를 수 있는 결합 티켓 수 — 프런트 노출 기준과 같음(티켓 존재 · 스펙 사용 · 노출 · 카테고리 노출 · 판매기간 · 한도 0 아님) */
function pkgSellableTicketCount(p) {
  const tps = loadTicketProducts(), gmap = groupCouponSpecs(loadCouponSpecs()), cats = loadTicketCategories();
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
  return (p.pkg_tickets || []).filter((it) => {
    if (String(it.limit) === "0") return false;
    const tp = tps.find((x) => x.id === it.ticket_product_id); if (!tp || tp.visibility === "N") return false;
    const g = gmap.get(it.coupon_id); if (!g || !g.active || !g.rows.some((r) => r.level === it.level)) return false;
    const c1 = cats.find((c) => !c.parent_id && c.name_ko === tp.category_1); if (c1 && c1.visibility === "N") return false;
    if (tp.category_2) { const c2 = cats.find((c) => c.parent_id === (c1 && c1.id) && c.name_ko === tp.category_2); if (c2 && c2.visibility === "N") return false; }
    if (tp.sale_start_date && today < tp.sale_start_date) return false;
    if (tp.sale_end_date && today > tp.sale_end_date) return false;
    return true;
  }).length;
}
/** 결합 티켓 행 → 표시 정보 (티켓 상품·레벨 스펙) */
function pkgItemInfo(it) {
  const tp = loadTicketProducts().find((x) => x.id === it.ticket_product_id) || null;
  const g = groupCouponSpecs(loadCouponSpecs()).get(it.coupon_id);
  const spec = g ? g.rows.find((r) => r.level === it.level) : null;
  return { tp, spec, active: !!(g && g.active) };
}
/** 패키지 예약에 딸린 쿠폰 (order_no = 숙소 예약번호) */
function pkgCouponsOf(code) { return loadTicketCoupons().filter((c) => c.pkg_resv_code === code); }
/** 패키지 취소 → 미사용 쿠폰 전부 취소 + 하이원 처리 이력 (무료취소 기간 = API 14 D / 위약 기간 = 하이원이 객실 취소 시 쿠폰 취소 — 확인 필요) */
function pkgCancelCouponsAdmin(code, freePeriod, nowIso) {
  const all = loadTicketCoupons();
  let n = 0;
  all.forEach((c) => { if (c.pkg_resv_code === code && c.status === "SOLD") { c.status = "CANCELLED"; c.cancelled_at = nowIso; n++; } });
  saveTicketCoupons(all);
  const real = loadReservations();
  const rec = real.find((r) => r.code === code);
  if (!rec) return;
  rec.pkg_api_log = Array.isArray(rec.pkg_api_log) ? rec.pkg_api_log : [];
  rec.pkg_api_log.push({ dt: nowIso, api: "API 7 객실 취소", detail: "관리자 취소", ok: true });
  rec.pkg_api_log.push(freePeriod
    ? { dt: nowIso, api: "API 14 쿠폰 삭제(D)", detail: `미사용 쿠폰 ${n}장 삭제 요청`, ok: true }
    : { dt: nowIso, api: "(API 14 보내지 않음)", detail: `위약 기간 — 쿠폰 삭제 불가. 하이원이 객실 취소 시 미사용 쿠폰 ${n}장 함께 취소 (업무흐름도 기준 · 하이원 확인 필요)`, ok: true });
  saveReservationsRaw(real);
}

/* ═══ 어드민 공통 확인 팝업 — 판매·가격·노출·예약조건을 바꿀 때 반드시 거친다 (PO 11-25)
 * adminConfirm({ title, desc, rows: [[항목, 변경 전, 변경 후], ...], note, okText }) → Promise<boolean>
 * [취소]·Esc·바깥 클릭 = 반영 안 함 ═══ */
function adminConfirm(opt) {
  return new Promise((resolve) => {
    const o = opt || {};
    const rows = Array.isArray(o.rows) ? o.rows : [];
    const w = document.createElement("div");
    w.className = "rsv-modal-back acf-wrap";
    w.innerHTML = `<div class="acf" role="alertdialog" aria-modal="true">
      <div class="acf-h"><span class="acf-ic">!</span>${escapeHtml(o.title || "변경하시겠습니까?")}</div>
      ${o.desc ? `<div class="acf-d">${escapeHtml(o.desc)}</div>` : ""}
      ${rows.length ? `<table class="acf-t"><thead><tr><th>항목</th><th>변경 전</th><th></th><th>변경 후</th></tr></thead><tbody>${rows.map((r) => `<tr><td class="acf-k">${escapeHtml(String(r[0] ?? ""))}</td><td class="acf-b">${escapeHtml(String(r[1] ?? "-"))}</td><td class="acf-arrow">→</td><td class="acf-a">${escapeHtml(String(r[2] ?? "-"))}</td></tr>`).join("")}</tbody></table>` : ""}
      ${o.note ? `<div class="acf-n">${escapeHtml(o.note)}</div>` : ""}
      <div class="acf-f"><button type="button" class="btn" data-acf-no>취소</button><button type="button" class="btn btn-primary" data-acf-ok>${escapeHtml(o.okText || "변경")}</button></div>
    </div>`;
    document.body.appendChild(w);
    const key = (e) => { if (e.key === "Escape") { e.stopPropagation(); done(false); } };
    const done = (v) => { w.remove(); document.removeEventListener("keydown", key, true); resolve(v); };
    document.addEventListener("keydown", key, true);
    w.querySelector("[data-acf-no]").addEventListener("click", () => done(false));
    w.querySelector("[data-acf-ok]").addEventListener("click", () => done(true));
    w.addEventListener("click", (e) => { if (e.target === w) done(false); });
    setTimeout(() => w.querySelector("[data-acf-ok]")?.focus(), 0);
  });
}
const acfMargin = (t, v) => (t === "rate" ? `마진율 ${v}%` : t === "amount" ? `마진금액 ${Number(v || 0).toLocaleString()}원` : "전역 기본 (30,000원)");
/** 여러 값 요약: 모두 같으면 그 값, 다르면 '날짜별 다름' */
const acfSame = (arr) => { const u = [...new Set(arr.map((x) => String(x)))]; return u.length === 1 ? u[0] : (u.length ? "날짜별 다름" : "-"); };

/* ── 화면관리 > 메인관리 ── */
function loadMainHero() {
  try {
    const r = localStorage.getItem(STORAGE_MAIN_HERO);
    return r ? JSON.parse(r) : [];
  } catch {
    return [];
  }
}
function saveMainHero(list) {
  localStorage.setItem(STORAGE_MAIN_HERO, JSON.stringify(list || []));
}
function loadMainHeroCfg() {
  try {
    const r = localStorage.getItem(STORAGE_MAIN_HERO_CFG);
    const cfg = r ? JSON.parse(r) : null;
    return cfg && typeof cfg === "object" ? { autoplay: cfg.autoplay !== false, interval_sec: cfg.interval_sec || 5 } : { autoplay: true, interval_sec: 5 };
  } catch {
    return { autoplay: true, interval_sec: 5 };
  }
}
function saveMainHeroCfg(cfg) {
  localStorage.setItem(STORAGE_MAIN_HERO_CFG, JSON.stringify(cfg || {}));
}
function loadMainSection() {
  try {
    const r = localStorage.getItem(STORAGE_MAIN_SECTION);
    return r ? JSON.parse(r) : [];
  } catch {
    return [];
  }
}
function saveMainSection(list) {
  localStorage.setItem(STORAGE_MAIN_SECTION, JSON.stringify(list || []));
}

/* =====================================================================
 * 화면관리 > 공지사항 (Notice) — 개발사 어드민 대응 우리 To-be 프로토
 *  - 목록: 제목 / 상태 / 게시기간 / 팝업(대상) / 수정일 / 작업
 *  - 폼:  제목 EN(필수)·ZH(선택) / 본문 EN(필수)·ZH(선택, 리치에디터)
 *         게시(Published·시작·종료) / 팝업(사용·대상 페이지) / 버전
 *  - 언어: EN 필수 + ZH 선택(미입력 시 EN 대체) — 개발사 방식 유지(2026-07-30 PO 확정)
 *  - 프런트: 팝업(대상 페이지) + 마이페이지 공지 목록/상세에서 read (Step 2)
 *  - 저장키: high1_notices_v1 (어드민 write → 프런트 read)
 * ===================================================================== */
const NOTICE_TARGETS = [
  { key: "main", label: "메인", abbr: "M" },
  { key: "search", label: "검색결과", abbr: "S" },
  { key: "property", label: "숙소상세", abbr: "P" },
];
function loadNotices() {
  try { const r = localStorage.getItem(STORAGE_NOTICES); const a = r ? JSON.parse(r) : []; return Array.isArray(a) ? a : []; }
  catch { return []; }
}
function saveNotices(list) { localStorage.setItem(STORAGE_NOTICES, JSON.stringify(list || [])); }
/** 게시(노출) 상태: Published AND 시작 지남 AND 종료 안 지남 */
function noticeLive(n, now) {
  now = now || new Date();
  if (!n.published) return false;
  if (n.start && new Date(n.start) > now) return false;
  if (n.end && new Date(n.end) < now) return false;
  return true;
}
/** 저장 문자열(datetime-local "YYYY-MM-DDTHH:MM") → 표시용 "YYYY-MM-DD HH:MM" */
function fmtNoticeDt(s) {
  if (!s) return "-";
  const d = new Date(s);
  if (isNaN(d)) return escapeHtml(String(s));
  const p = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
/** 임의 문자열 → datetime-local input value("YYYY-MM-DDTHH:MM") */
function toDtLocal(s) {
  if (!s) return "";
  if (String(s).includes("T")) return String(s).slice(0, 16);
  const d = new Date(s);
  if (isNaN(d)) return "";
  const p = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/* =====================================================================
 *  화면관리 > 셔틀 안내 (2026-10-26 PO) — 셔틀 시간표 엑셀 업로드
 *  - 범위: 시간표만(정류장 이름·좌표·사진 관리 없음) · 엑셀이 유일한 원본 → 어드민에서 칸 수정 없음
 *  - 올리기: 파일 선택 → 검사(오류 있으면 올릴 수 없음 · 경고는 허용) → 확인창 → 기존 시간표 통째로 교체
 *  - 내려받기: 게시 중 시간표를 같은 양식 엑셀로 · [엑셀 양식 받기] = 빈 양식
 *  - 예정 시간표 없음(1개만 운영) · 노출 스위치(OFF면 고객 화면 시간 영역만 숨김) · 삭제 버튼 없음
 *  - 저장키: high1_shuttle_timetable_v1 (어드민 write → 셔틀 안내 페이지 read · 같은 사이트) / 이력 high1_shuttle_timetable_hist_v1
 *  - 엑셀 읽기·쓰기: SheetJS(xlsx 0.18.5, cdnjs)
 * ===================================================================== */
const STORAGE_SHUTTLE_TT = "high1_shuttle_timetable_v1";
const STORAGE_SHUTTLE_TT_HIST = "high1_shuttle_timetable_hist_v1";
const STORAGE_SHUTTLE_TT_SEED = "high1_shuttle_timetable_seed_ver";
const SHUTTLE_STOPS = [
  ["ms", "마운틴스키하우스", "Mountain Ski House"], ["mf", "마운틴콘도 F동", "Mountain Condo F"], ["hp", "언덕주차장", "Hill Parking Lot"],
  ["cg", "카지노&그랜드호텔", "Casino & Grand Hotel"], ["ww", "워터월드", "Water World"], ["hill", "힐콘도", "Hill Condo"],
  ["val", "밸리콘도", "Valley Condo"], ["gh", "고한역", "Gohan Station"], ["cc", "하이원CC입구", "High1 CC (Golf)"],
  ["pal", "팰리스호텔", "Palace Hotel"], ["sb", "사북역", "Sabuk Station"], ["m650", "M650 박물관", "M650 Museum"],
];
const SHUTTLE_MAP_STOPS = ["ms", "mf", "hp", "cg", "ww", "hill", "val", "gh", "cc", "pal", "sb"]; // 셔틀 지도에 있는 정류장
/* 시트 = 노선·방향(고정 5개). 엑셀 시트 이름으로 찾는다 */
const SHUTTLE_SHEETS = [
  { name: "1_팰리스_정방향", route: "palace", title: "1 팰리스 순환 · 마운틴스키하우스 → 팰리스호텔" },
  { name: "1_팰리스_역방향", route: "palace", title: "1 팰리스 순환 · 팰리스호텔 → 마운틴스키하우스" },
  { name: "2_사북_정방향", route: "sabuk", title: "2 사북 순환 · 마운틴스키하우스 → 사북역" },
  { name: "2_사북_역방향", route: "sabuk", title: "2 사북 순환 · 사북역 → 마운틴스키하우스" },
  { name: "3_하이원_순환", route: "high1", title: "3 하이원 순환 · 마운틴스키하우스 → 밸리콘도 → 마운틴스키하우스 (힐·밸리콘도 영업 시 경유)" },
];
const SHUTTLE_ROUTE_NAME = { palace: "팰리스 순환", sabuk: "사북 순환", high1: "하이원 순환" };
/* 데모 시드 = 하이원 PDF 「고객 셔틀 시간표_26년10월」 전사본(키가 없을 때 1회) */
const SHUTTLE_TT_DEMO_SHEETS = [{"name":"1_팰리스_정방향","route":"palace","title":"1 팰리스 순환 · 마운틴스키하우스 → 팰리스호텔","stops":["ms","mf","hp","cg","ww","hill","val","gh","cc","pal"],"trips":[["06:00","06:02","06:06","06:08","","06:12","06:16","06:20","06:22","06:29"],["07:40","07:42","07:46","07:48","07:53","07:59","08:03","08:07","08:09","08:16"],["09:20","09:22","09:26","09:28","09:33","09:39","09:43","09:47","09:49","09:56"],["10:40","10:42","10:46","10:48","10:53","10:59","11:03","11:07","11:09","11:16"],["10:50","10:52","10:56","10:58","11:03","11:09","11:13","11:17","11:19","11:26"],["12:30","12:32","12:36","12:38","12:43","12:49","12:53","12:57","12:59","13:06"],["13:00","13:02","13:06","13:08","13:13","13:19","13:23","13:27","13:29","13:36"],["14:20","14:22","14:26","14:28","14:33","14:39","14:43","14:47","14:49","14:56"],["14:40","14:42","14:46","14:48","14:53","14:59","15:03","15:07","15:09","15:16"],["15:50","15:52","15:56","15:58","16:03","16:09","16:13","16:17","16:19","16:26"],["16:20","16:22","16:26","16:28","16:33","16:39","16:43","16:47","16:49","16:56"],["17:50","17:52","17:56","17:58","18:03","18:09","18:13","18:17","18:19","18:26"],["18:40","18:42","18:46","18:48","18:53","18:59","19:03","19:07","19:09","19:16"],["19:30","19:32","19:36","19:38","19:43","19:49","19:53","19:57","19:59","20:06"],["21:20","21:22","21:26","21:28","","21:32","21:36","21:40","21:42","21:49"],["22:40","22:42","22:46","22:48","","22:52","22:56","23:00","23:02","23:09"],["23:50","23:52","23:56","23:58","","00:02","00:06","00:10","00:12","00:19"]]},{"name":"1_팰리스_역방향","route":"palace","title":"1 팰리스 순환 · 팰리스호텔 → 마운틴스키하우스","stops":["pal","cc","gh","val","hill","ww","cg","hp","mf","ms"],"trips":[["06:30","06:37","06:39","06:43","06:47","","06:51","06:53","06:57","06:59"],["08:17","08:24","08:26","08:30","08:34","08:40","08:45","08:47","08:51","08:53"],["09:57","10:04","10:06","10:10","10:14","10:20","10:25","10:27","10:31","10:33"],["11:17","11:24","11:26","11:30","11:34","11:40","11:45","11:47","11:51","11:53"],["11:27","11:34","11:36","11:40","11:44","11:50","11:55","11:57","12:01","12:03"],["13:07","13:14","13:16","13:20","13:24","13:30","13:35","13:37","13:41","13:43"],["13:37","13:44","13:46","13:50","13:54","14:00","14:05","14:07","14:11","14:13"],["14:57","15:04","15:06","15:10","15:14","15:20","15:25","15:27","15:31","15:33"],["15:17","15:24","15:26","15:30","15:34","15:40","15:45","15:47","15:51","15:53"],["16:27","16:34","16:36","16:40","16:44","16:50","16:55","16:57","17:01","17:03"],["16:57","17:04","17:06","17:10","17:14","17:20","17:25","17:27","17:31","17:33"],["18:27","18:34","18:36","18:40","18:44","18:50","18:55","18:57","19:01","19:03"],["19:17","19:24","19:26","19:30","19:34","19:40","19:45","19:47","19:51","19:53"],["20:07","20:14","20:16","20:20","20:24","20:30","20:35","20:37","20:41","20:43"],["21:50","21:57","21:59","22:03","22:07","","22:11","22:13","22:17","22:19"],["23:10","23:17","23:19","23:23","23:27","","23:31","23:33","23:37","23:39"],["00:20","00:27","00:29","00:33","00:37","","00:41","00:43","00:47","00:49"]]},{"name":"2_사북_정방향","route":"sabuk","title":"2 사북 순환 · 마운틴스키하우스 → 사북역","stops":["ms","mf","hp","cg","ww","m650","sb"],"trips":[["","","","06:00","","","06:05"],["","","","06:30","","","06:35"],["","","","07:00","","","07:05"],["08:30","08:32","08:36","08:38","08:43","","08:50"],["09:30","09:32","09:36","09:38","09:43","09:47","09:52"],["10:30","10:32","10:36","10:38","10:43","10:47","10:52"],["11:30","11:32","11:36","11:38","11:43","11:47","11:52"],["12:50","12:52","12:56","12:58","13:03","13:07","13:12"],["13:10","13:12","13:16","13:18","13:23","13:27","13:32"],["13:50","13:52","13:56","13:58","14:03","14:07","14:12"],["14:10","14:12","14:16","14:18","14:23","14:27","14:32"],["15:00","15:02","15:06","15:08","15:13","15:17","15:22"],["15:30","15:32","15:36","15:38","15:43","15:47","15:52"],["16:00","16:02","16:06","16:08","16:13","16:17","16:22"],["16:30","16:32","16:36","16:38","16:43","16:47","16:52"],["17:00","17:02","17:06","17:08","17:13","17:17","17:22"],["17:30","17:32","17:36","17:38","17:43","17:47","17:52"],["18:30","18:32","18:36","18:38","18:43","","18:48"],["19:00","19:02","19:06","19:08","19:13","","19:18"],["19:20","19:22","19:26","19:28","19:33","","19:38"],["19:40","19:42","19:46","19:48","19:53","","19:58"],["20:20","20:22","20:26","20:28","20:33","","20:38"],["21:30","21:32","21:36","21:38","","","21:43"],["22:20","22:22","22:26","22:28","","","22:33"],["23:10","23:12","23:16","23:18","","","23:23"],["00:00","00:02","00:06","00:08","","","00:13"]]},{"name":"2_사북_역방향","route":"sabuk","title":"2 사북 순환 · 사북역 → 마운틴스키하우스","stops":["sb","m650","ww","cg","hp","mf","ms"],"trips":[["06:07","","","06:13","06:15","06:19","06:21"],["06:37","","","06:43","06:45","06:49","06:51"],["07:07","","","07:13","07:15","07:19","07:21"],["08:52","","08:55","09:00","09:02","09:06","09:08"],["09:54","09:59","10:03","10:08","10:10","10:14","10:16"],["10:54","10:59","11:03","11:08","11:10","11:14","11:16"],["11:54","11:59","12:03","12:08","12:10","12:14","12:16"],["13:14","13:19","13:23","13:28","13:30","13:34","13:36"],["13:34","13:39","13:43","13:48","13:50","13:54","13:56"],["14:14","14:19","14:23","14:28","14:30","14:34","14:36"],["14:34","14:39","14:43","14:48","14:50","14:54","14:56"],["15:24","15:29","15:33","15:38","15:40","15:44","15:46"],["15:54","15:59","16:03","16:08","16:10","16:14","16:16"],["16:24","16:29","16:33","16:38","16:40","16:44","16:46"],["16:54","16:59","17:03","17:08","17:10","17:14","17:16"],["17:24","17:29","17:33","17:38","17:40","17:44","17:46"],["17:54","17:59","18:03","18:08","18:10","18:14","18:16"],["18:50","","18:55","19:00","19:02","19:06","19:08"],["19:20","","19:25","19:30","19:32","19:36","19:38"],["19:40","","19:45","19:50","19:52","19:56","19:58"],["20:00","","20:05","20:10","20:12","20:16","20:18"],["20:40","","20:45","20:50","20:52","20:56","20:58"],["21:45","","","21:51","21:53","21:57","21:59"],["22:35","","","22:41","22:43","22:47","22:49"],["23:25","","","23:31","23:33","23:37","23:39"],["00:15","","","00:21","00:23","00:27","00:29"]]},{"name":"3_하이원_순환","route":"high1","title":"3 하이원 순환 · 마운틴스키하우스 → 밸리콘도 → 마운틴스키하우스 (힐·밸리콘도 영업 시 경유)","stops":["ms","mf","hp","cg","ww","hill","val","val","hill","ww","cg","hp","mf","ms"],"trips":[["09:10","09:12","09:16","09:18","09:23","09:29","09:33","09:34","09:38","09:44","09:49","09:51","09:55","09:57"],["10:35","10:37","10:41","10:43","10:48","10:54","10:58","10:59","11:03","11:09","11:14","11:16","11:20","11:22"],["12:10","12:12","12:16","12:18","12:23","12:29","12:33","12:34","12:38","12:44","12:49","12:51","12:55","12:57"],["12:40","12:42","12:46","12:48","12:53","12:59","13:03","13:04","13:08","13:14","13:19","13:21","13:25","13:27"],["13:20","13:22","13:26","13:28","13:33","13:39","13:43","13:44","13:48","13:54","13:59","14:01","14:05","14:07"],["13:40","13:42","13:46","13:48","13:53","13:59","14:03","14:04","14:08","14:14","14:19","14:21","14:25","14:27"],["14:30","14:32","14:36","14:38","14:43","14:49","14:53","14:54","14:58","15:04","15:09","15:11","15:15","15:17"],["14:50","14:52","14:56","14:58","15:03","15:09","15:13","15:14","15:18","15:24","15:29","15:31","15:35","15:37"],["15:40","15:42","15:46","15:48","15:53","15:59","16:03","16:04","16:08","16:14","16:19","16:21","16:25","16:27"],["16:10","16:12","16:16","16:18","16:23","16:29","16:33","16:34","16:38","16:44","16:49","16:51","16:55","16:57"],["16:50","16:52","16:56","16:58","17:03","17:09","17:13","17:14","17:18","17:24","17:29","17:31","17:35","17:37"],["17:20","17:22","17:26","17:28","17:33","17:39","17:43","17:44","17:48","17:54","17:59","18:01","18:05","18:07"],["18:20","18:22","18:26","18:28","18:33","18:39","18:43","18:44","18:48","18:54","18:59","19:01","19:05","19:07"],["18:50","18:52","18:56","18:58","19:03","19:09","19:13","19:14","19:18","19:24","19:29","19:31","19:35","19:37"],["20:00","20:02","20:06","20:08","20:13","20:19","20:23","20:24","20:28","20:34","20:39","20:41","20:45","20:47"],["21:10","21:12","21:16","21:18","21:23","21:29","21:33","21:34","21:38","21:44","21:49","21:51","21:55","21:57"]]}];
function ensureShuttleTimetableSeed() {
  try {
    if (localStorage.getItem(STORAGE_SHUTTLE_TT_SEED) === "1") return;
    if (localStorage.getItem(STORAGE_SHUTTLE_TT) === null) {
      localStorage.setItem(STORAGE_SHUTTLE_TT, JSON.stringify({ visible: true, file_name: "고객 셔틀 시간표_26년10월 (데모 · PDF 전사)", uploaded_at: "2026-10-26T15:00:00", uploaded_by: "admin", valid_from: "", valid_to: "", sheets: SHUTTLE_TT_DEMO_SHEETS }));
      localStorage.setItem(STORAGE_SHUTTLE_TT_HIST, JSON.stringify([{ at: "2026-10-26T15:00:00", by: "admin", action: "올리기", file: "고객 셔틀 시간표_26년10월 (데모 · PDF 전사)" }]));
    }
    localStorage.setItem(STORAGE_SHUTTLE_TT_SEED, "1");
  } catch (e) {}
}
function loadShuttleTT() { try { return JSON.parse(localStorage.getItem(STORAGE_SHUTTLE_TT) || "null"); } catch (e) { return null; } }
function saveShuttleTT(t) { localStorage.setItem(STORAGE_SHUTTLE_TT, JSON.stringify(t)); }
function loadShuttleHist() { try { const a = JSON.parse(localStorage.getItem(STORAGE_SHUTTLE_TT_HIST) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function addShuttleHist(action, file) {
  const h = loadShuttleHist(); h.unshift({ at: new Date().toISOString(), by: "admin", action, file: file || "" });
  localStorage.setItem(STORAGE_SHUTTLE_TT_HIST, JSON.stringify(h.slice(0, 50)));
}
function shuttleTripCount(t) { return (t && t.sheets || []).reduce((n, s) => n + (s.trips || []).length, 0); }
function shuttleRoutesOf(t) { return Array.from(new Set((t && t.sheets || []).map((s) => s.route))); }
function shuttleDt(s) { if (!s) return "-"; const d = new Date(s); if (isNaN(d)) return escapeHtml(s); const p = (x) => String(x).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; }
/* SheetJS 필요 시 불러오기(어드민에서 처음 쓰는 외부 라이브러리) */
function withXlsx(cb) {
  if (window.XLSX) { cb(); return; }
  const s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
  s.onload = cb; s.onerror = () => alert("엑셀 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.");
  document.head.appendChild(s);
}
/* 셀 값 → "HH:MM" (문자 · 엑셀 시각 숫자 · 날짜 모두 허용). 빈칸 = "" · 해석 불가 = null */
function shuttleCellTime(v) {
  if (v === undefined || v === null || String(v).trim() === "") return "";
  if (typeof v === "number") { const m = Math.round((v % 1) * 1440); return String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); }
  if (v instanceof Date) return String(v.getHours()).padStart(2, "0") + ":" + String(v.getMinutes()).padStart(2, "0");
  const s = String(v).trim(); const m = s.match(/^(\d{1,2}):(\d{2})$/);
  if (!m || +m[1] > 23 || +m[2] > 59) return null;
  return m[1].padStart(2, "0") + ":" + m[2];
}
function shuttleCellDate(v) {
  if (v === undefined || v === null || String(v).trim() === "") return "";
  if (typeof v === "number") { const d = new Date(Math.round((v - 25569) * 86400000)); return d.toISOString().slice(0, 10); }
  if (v instanceof Date) return v.getFullYear() + "-" + String(v.getMonth() + 1).padStart(2, "0") + "-" + String(v.getDate()).padStart(2, "0");
  const s = String(v).trim(); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
}
function shuttleMin(t) { const h = +t.slice(0, 2), m = +t.slice(3, 5); return (h < 4 ? h + 24 : h) * 60 + m; } // 새벽 4시 전 = 전날 운행
/* 엑셀 → 검사 결과 { errors, warnings, data } */
function parseShuttleWorkbook(wb, fileName) {
  const errors = [], warnings = [], sheets = [];
  const codes = SHUTTLE_STOPS.map((s) => s[0]);
  SHUTTLE_SHEETS.forEach((def) => {
    const ws = wb.Sheets[def.name];
    if (!ws) { errors.push(`시트 「${def.name}」이(가) 없습니다.`); return; }
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: "" });
    const codeRow = (rows[2] || []).map((c) => String(c).trim());
    let n = codeRow.length; while (n && !codeRow[n - 1]) n--;
    const stops = codeRow.slice(0, n);
    if (stops.length < 2) { errors.push(`「${def.name}」 3행 정류장 코드가 없습니다.`); return; }
    stops.forEach((c, j) => {
      if (!codes.includes(c)) errors.push(`「${def.name}」 3행 ${j + 1}열: 모르는 정류장 코드 「${c || "(빈칸)"}」`);
      else if (!SHUTTLE_MAP_STOPS.includes(c) && !warnings.some((w) => w.includes(`「${c}」`))) warnings.push(`정류장 코드 「${c}」(${SHUTTLE_STOPS.find((s) => s[0] === c)[1]})는 셔틀 지도에 없는 정류장입니다 — 고객 화면에서 선택할 수 없고 계산에만 쓰입니다.`);
    });
    const trips = [];
    rows.slice(3).forEach((r, k) => {
      const rowNo = k + 4;
      const cells = stops.map((_, j) => shuttleCellTime(r[j]));
      if (cells.every((c) => c === "")) return; // 빈 줄 무시
      const bad = cells.map((c, j) => (c === null ? j : -1)).filter((j) => j >= 0);
      if (bad.length) { bad.forEach((j) => errors.push(`「${def.name}」 ${rowNo}행 ${j + 1}열: 시각 형식 오류 「${r[j]}」 (HH:MM)`)); return; }
      const filled = cells.filter(Boolean);
      if (filled.length < 2) { errors.push(`「${def.name}」 ${rowNo}행: 시각이 1개뿐입니다(운행 1회 = 2개 정류장 이상).`); return; }
      for (let i = 1; i < filled.length; i++) if (shuttleMin(filled[i]) < shuttleMin(filled[i - 1])) { errors.push(`「${def.name}」 ${rowNo}행: ${filled[i - 1]} 다음 ${filled[i]} — 시각 순서 오류`); break; }
      trips.push(cells);
    });
    if (!trips.length) warnings.push(`「${def.name}」에 운행이 없습니다.`);
    sheets.push({ name: def.name, route: def.route, title: def.title, stops, trips });
  });
  if (sheets.length && !sheets.some((s) => s.trips.length)) errors.push("운행이 하나도 없습니다 — 빈 양식은 올릴 수 없습니다. 고객 화면에서 숨기려면 노출 스위치를 OFF로 하세요.");
  let valid_from = "", valid_to = "";
  const ms = wb.Sheets["적용기간"];
  if (!ms) errors.push("시트 「적용기간」이(가) 없습니다.");
  else {
    const rows = XLSX.utils.sheet_to_json(ms, { header: 1, raw: true, defval: "" });
    valid_from = shuttleCellDate((rows[1] || [])[1]); valid_to = shuttleCellDate((rows[2] || [])[1]);
    if (valid_from === null) { errors.push("적용기간: 적용 시작일 형식 오류(YYYY-MM-DD)"); valid_from = ""; }
    if (valid_to === null) { errors.push("적용기간: 적용 종료일 형식 오류(YYYY-MM-DD)"); valid_to = ""; }
    if (valid_from && valid_to && valid_to < valid_from) errors.push("적용기간: 종료일이 시작일보다 빠릅니다.");
  }
  return { errors, warnings, data: { file_name: fileName, valid_from, valid_to, sheets } };
}
/* 시간표(또는 빈 양식) → 엑셀 파일. 올린 양식과 같은 구조라 받은 파일을 고쳐 그대로 다시 올릴 수 있다 */
function downloadShuttleWorkbook(t, fileName) {
  withXlsx(() => {
    const wb = XLSX.utils.book_new();
    const guide = [["하이원 셔틀버스 시간표 — 업로드 양식"], [""],
      ["1. 어드민 화면관리 > 셔틀 안내에서 이 파일을 올리면 고객 화면(셔틀 안내)의 출발 시간에 반영됩니다. 올리면 기존 시간표가 이 파일로 통째로 바뀝니다."],
      ["2. 적용기간 시트: 종료일이 지나면 고객 화면에서 시간 영역이 자동으로 숨겨집니다(비우면 계속 표시). 시작일을 비우면 바로 적용."],
      ["3. 노선 시트 5개(시트 이름 수정 금지): 1행 제목, 2행 정류장 이름(참고), 3행 정류장 코드(수정 금지), 4행부터 운행 1회당 1행."],
      ["4. 시각은 HH:MM(24시간). 자정 이후 차는 00:02처럼 적습니다(새벽 4시 전 = 전날 운행)."],
      ["5. 그 회차가 서지 않는 정류장은 칸을 비웁니다. 한 행 안의 시각은 왼쪽→오른쪽으로 늘어나야 합니다."],
      ["6. 정류장·노선을 새로 추가하려면 개발사에 코드를 먼저 요청합니다."]];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(guide), "작성안내");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["항목", "값", "설명"], ["적용 시작일", (t && t.valid_from) || "", "YYYY-MM-DD · 비우면 즉시 적용"], ["적용 종료일", (t && t.valid_to) || "", "YYYY-MM-DD · 비우면 종료 없음"], ["기준 자료", (t && t.file_name) || "", ""], ["비고", "", ""]]), "적용기간");
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["코드", "한국어", "EN", "비고"]].concat(SHUTTLE_STOPS.map((s) => [s[0], s[1], s[2], SHUTTLE_MAP_STOPS.includes(s[0]) ? "" : "지도 미등록"]))), "정류장코드");
    const DEF_STOPS = { "1_팰리스_정방향": ["ms", "mf", "hp", "cg", "ww", "hill", "val", "gh", "cc", "pal"], "1_팰리스_역방향": ["pal", "cc", "gh", "val", "hill", "ww", "cg", "hp", "mf", "ms"], "2_사북_정방향": ["ms", "mf", "hp", "cg", "ww", "m650", "sb"], "2_사북_역방향": ["sb", "m650", "ww", "cg", "hp", "mf", "ms"], "3_하이원_순환": ["ms", "mf", "hp", "cg", "ww", "hill", "val", "val", "hill", "ww", "cg", "hp", "mf", "ms"] };
    SHUTTLE_SHEETS.forEach((def) => {
      const sh = t && (t.sheets || []).find((s) => s.name === def.name);
      const stops = sh ? sh.stops : DEF_STOPS[def.name];
      const names = stops.map((c) => (SHUTTLE_STOPS.find((s) => s[0] === c) || [c, c])[1]);
      const aoa = [[def.title], names, stops].concat(sh ? sh.trips.map((tr) => tr.map((x) => x || "")) : []);
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws["!cols"] = stops.map(() => ({ wch: 11 }));
      Object.keys(ws).forEach((k) => { if (k[0] !== "!" && ws[k].t === "s") ws[k].z = "@"; });
      XLSX.utils.book_append_sheet(wb, ws, def.name);
    });
    XLSX.writeFile(wb, fileName);
  });
}
function renderShuttleAdmin(main) {
  const t = loadShuttleTT();
  const hist = loadShuttleHist();
  const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  const expired = t && t.valid_to && today > t.valid_to;
  const notYet = t && t.valid_from && today < t.valid_from;
  const shown = t && t.visible !== false && !expired && !notYet;
  const routeLine = t ? shuttleRoutesOf(t).map((r) => {
    const n = t.sheets.filter((s) => s.route === r).reduce((a, s) => a + s.trips.length, 0);
    return `${escapeHtml(SHUTTLE_ROUTE_NAME[r] || r)} ${n}회`;
  }).join(" · ") : "";
  const sw = (on) => `<button type="button" id="sh_vis" ${t ? "" : "disabled"} style="display:inline-flex;align-items:center;gap:8px;border:1px solid ${on ? "#10b981" : "#cbd5e1"};background:${on ? "#ecfdf5" : "#f8fafc"};color:${on ? "#047857" : "#64748b"};border-radius:999px;padding:4px 12px 4px 6px;font-size:12px;font-weight:700;cursor:${t ? "pointer" : "default"}">
      <span style="width:30px;height:16px;border-radius:999px;background:${on ? "#10b981" : "#cbd5e1"};position:relative;display:inline-block"><span style="position:absolute;top:2px;${on ? "right:2px" : "left:2px"};width:12px;height:12px;border-radius:50%;background:#fff"></span></span>${on ? "ON" : "OFF"}</button>`;
  const status = !t ? `<span class="badge off">시간표 없음</span>`
    : shown ? `<span class="badge on">고객 화면 노출 중</span>`
    : t.visible === false ? `<span class="badge off">노출 OFF</span>`
    : expired ? `<span class="badge off">적용기간 종료 — 고객 화면 숨김</span>` : `<span class="badge off">적용 시작 전 — 고객 화면 숨김</span>`;
  main.innerHTML = `
    <h2 class="page-title">셔틀 안내 <span style="font-size:12px;font-weight:400;color:#888">— 화면관리 &gt; 셔틀 안내</span></h2>
    <p class="page-desc">셔틀 시간표 <strong>엑셀 파일</strong>을 올려 고객 화면(Info &gt; Shuttle Bus)의 <strong>출발 시간</strong>에 반영합니다. 시간표는 <strong>엑셀이 원본</strong>입니다 — 고칠 때는 [시간표 엑셀 받기] → 수정 → [새 엑셀 올리기]. 올리면 기존 시간표가 통째로 바뀝니다. <span style="color:#888">시간표 등록은 선택 — 없으면 고객 화면은 지도만 보입니다.</span></p>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <div style="font-weight:700">셔틀 시간표 ${status}</div>
        <button type="button" class="btn btn-ghost" id="sh_tpl">엑셀 양식 받기</button>
      </div>
      <table class="room-list-table" style="max-width:760px"><tbody>
        <tr><th style="width:140px">고객 화면 노출</th><td>${sw(!!(t && t.visible !== false))} <span class="field-hint" style="margin-left:6px">OFF = 시간표는 그대로 두고 고객 화면에서만 시간 영역 숨김</span></td></tr>
        <tr><th>현재 시간표</th><td>${t ? escapeHtml(t.file_name || "-") : '<span class="muted">등록된 시간표가 없습니다.</span>'}</td></tr>
        <tr><th>적용기간</th><td>${t ? `${escapeHtml(t.valid_from || "(즉시)")} ~ ${escapeHtml(t.valid_to || "(종료일 없음)")}` : "-"}</td></tr>
        <tr><th>노선·운행</th><td>${t ? `${shuttleRoutesOf(t).length}개 노선 · 운행 ${shuttleTripCount(t)}회 <span class="muted">(방향별 합 — ${routeLine})</span>` : "-"}</td></tr>
        <tr><th>올린 일시</th><td>${t ? `${shuttleDt(t.uploaded_at)} · ${escapeHtml(t.uploaded_by || "-")}` : "-"}</td></tr>
      </tbody></table>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button type="button" class="btn btn-ghost" id="sh_down" ${t ? "" : "disabled"}>시간표 엑셀 받기</button>
        <button type="button" class="btn btn-primary" id="sh_up" style="background:#10b981;border-color:#10b981">새 엑셀 올리기</button>
        <input type="file" id="sh_file" accept=".xlsx,.xls" style="display:none">
      </div>
      <div id="sh_check" style="margin-top:12px"></div>
    </div>
    ${t ? `<div class="card"><div style="font-weight:700;margin-bottom:8px">현재 시간표 미리보기 <span class="field-hint">(빈칸 = 그 회차는 서지 않음)</span></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">${t.sheets.map((s, i) => `<button type="button" class="btn btn-ghost js-sh-tab" data-i="${i}" style="${i === 0 ? "background:#ede9fe;border-color:#c4b5fd" : ""}">${escapeHtml(s.name)} (${s.trips.length})</button>`).join("")}</div>
      <div id="sh_prev"></div></div>` : ""}
    <div class="card">
      <div style="font-weight:700;margin-bottom:8px">변경 이력</div>
      <table class="room-list-table"><thead><tr><th>일시</th><th>처리자</th><th>내용</th><th>파일</th></tr></thead><tbody>
      ${hist.length ? hist.map((h) => `<tr><td style="font-size:11px">${shuttleDt(h.at)}</td><td>${escapeHtml(h.by || "-")}</td><td>${escapeHtml(h.action)}</td><td style="font-size:11px">${escapeHtml(h.file || "-")}</td></tr>`).join("") : `<tr><td colspan="4" class="muted" style="padding:12px">이력이 없습니다.</td></tr>`}
      </tbody></table>
    </div>`;
  const stopName = (c) => (SHUTTLE_STOPS.find((s) => s[0] === c) || [c, c])[1];
  const drawPrev = (i) => {
    const box = document.getElementById("sh_prev"); if (!box || !t) return;
    const s = t.sheets[i];
    box.innerHTML = `<div class="field-hint" style="margin-bottom:6px">${escapeHtml(s.title || s.name)}</div><div class="product-inv-wrap"><table class="room-list-table" style="font-size:11px;text-align:center"><thead><tr>${s.stops.map((c) => `<th style="white-space:nowrap">${escapeHtml(stopName(c))}<div style="font-weight:400;color:#888">${escapeHtml(c)}</div></th>`).join("")}</tr></thead><tbody>${s.trips.map((tr) => `<tr>${tr.map((x) => `<td>${x ? escapeHtml(x) : '<span style="color:#ccc">—</span>'}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    main.querySelectorAll(".js-sh-tab").forEach((b) => (b.style.cssText = +b.dataset.i === i ? "background:#ede9fe;border-color:#c4b5fd" : ""));
  };
  if (t) { drawPrev(0); main.querySelectorAll(".js-sh-tab").forEach((b) => b.addEventListener("click", () => drawPrev(+b.dataset.i))); }
  document.getElementById("sh_vis")?.addEventListener("click", () => {
    if (!t) return;
    const on = t.visible === false;
    if (!confirm(on ? "고객 화면에 셔틀 시간표를 노출할까요?" : "고객 화면에서 셔틀 시간표를 숨길까요?\n(시간표는 그대로 남습니다)")) return;
    t.visible = on; saveShuttleTT(t); addShuttleHist(on ? "노출 ON" : "노출 OFF", t.file_name); renderShuttleAdmin(main);
  });
  document.getElementById("sh_tpl").addEventListener("click", () => downloadShuttleWorkbook(null, "하이원_셔틀시간표_양식.xlsx"));
  document.getElementById("sh_down").addEventListener("click", () => { if (t) downloadShuttleWorkbook(t, "하이원_셔틀시간표_" + new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10).replace(/-/g, "") + ".xlsx"); });
  const fileIn = document.getElementById("sh_file");
  document.getElementById("sh_up").addEventListener("click", () => { fileIn.value = ""; fileIn.click(); });
  fileIn.addEventListener("change", () => {
    const f = fileIn.files && fileIn.files[0]; if (!f) return;
    const box = document.getElementById("sh_check");
    box.innerHTML = `<div class="muted">「${escapeHtml(f.name)}」 검사 중…</div>`;
    withXlsx(() => {
      const rd = new FileReader();
      rd.onload = () => {
        let res;
        try { res = parseShuttleWorkbook(XLSX.read(new Uint8Array(rd.result), { type: "array" }), f.name); }
        catch (e) { box.innerHTML = `<div class="pd-warn" style="background:#fef2f2;border-left:3px solid #ef4444;padding:10px 12px">엑셀 파일을 읽지 못했습니다: ${escapeHtml(e.message || String(e))}</div>`; return; }
        const d = res.data;
        const warnHtml = res.warnings.length ? `<div style="margin-top:6px;color:#b45309;font-size:12px">${res.warnings.map((w) => "⚠ " + escapeHtml(w)).join("<br>")}</div>` : "";
        if (res.errors.length) {
          box.innerHTML = `<div style="background:#fef2f2;border-left:3px solid #ef4444;padding:10px 12px;border-radius:0 6px 6px 0"><b style="color:#b91c1c">✖ 오류 ${res.errors.length}건 — 올릴 수 없습니다.</b> 엑셀을 고친 뒤 다시 올려 주세요.<div style="margin-top:6px;font-size:12px;max-height:220px;overflow:auto">${res.errors.slice(0, 50).map((e) => "· " + escapeHtml(e)).join("<br>")}${res.errors.length > 50 ? `<br>… 외 ${res.errors.length - 50}건` : ""}</div>${warnHtml}</div>`;
          return;
        }
        const nTrips = d.sheets.reduce((a, s) => a + s.trips.length, 0);
        box.innerHTML = `<div style="background:#ecfdf5;border-left:3px solid #10b981;padding:10px 12px;border-radius:0 6px 6px 0"><b style="color:#047857">✔ 검사 통과</b> — 노선 시트 ${d.sheets.length}개 · 운행 ${nTrips}회 · 적용기간 ${escapeHtml(d.valid_from || "(즉시)")} ~ ${escapeHtml(d.valid_to || "(종료일 없음)")}${warnHtml}</div>`;
        const msg = `「${f.name}」로 셔틀 시간표를 교체할까요?\n\n노선 시트 ${d.sheets.length}개 · 운행 ${nTrips}회\n적용기간 ${d.valid_from || "(즉시)"} ~ ${d.valid_to || "(종료일 없음)"}${res.warnings.length ? `\n경고 ${res.warnings.length}건(올리기 가능)` : ""}\n\n지금 시간표는 이 파일로 바뀝니다.`;
        setTimeout(() => {
          if (!confirm(msg)) { box.innerHTML += `<div class="muted" style="margin-top:6px">올리기를 취소했습니다. 기존 시간표는 그대로입니다.</div>`; return; }
          const prev = loadShuttleTT();
          saveShuttleTT({ visible: prev ? prev.visible !== false : true, file_name: d.file_name, uploaded_at: new Date().toISOString(), uploaded_by: "admin", valid_from: d.valid_from, valid_to: d.valid_to, sheets: d.sheets });
          addShuttleHist("올리기(교체)", d.file_name);
          alert("셔틀 시간표를 교체했습니다.");
          renderShuttleAdmin(main);
        }, 30);
      };
      rd.readAsArrayBuffer(f);
    });
  });
}

function renderNoticeList(main) {
  const list = loadNotices().slice().sort((a, b) => String(b.updated || "").localeCompare(String(a.updated || "")));
  const now = new Date();
  const rows = list.length
    ? list.map((n) => {
        const live = noticeLive(n, now);
        const statusLabel = live ? "게시중" : (n.published ? "대기/종료" : "미게시");
        const period = (n.start || n.end) ? `${fmtNoticeDt(n.start)} ~ ${fmtNoticeDt(n.end)}` : "상시";
        const popup = n.popup_enabled
          ? `<span class="badge on">ON</span> ` +
            NOTICE_TARGETS.filter((t) => (n.target_pages || []).includes(t.key))
              .map((t) => `<span class="badge" style="background:#ede9fe;color:#5b21b6" title="${t.label}">${t.abbr}</span>`)
              .join(" ")
          : `<span class="badge off">OFF</span>`;
        return `<tr>
          <td style="font-weight:600">${escapeHtml(n.title_en || "-")}${n.title_zh ? `<div style="font-size:11px;color:#888;font-weight:400">${escapeHtml(n.title_zh)}</div>` : ""}</td>
          <td><span class="badge ${live ? "on" : "off"}">${statusLabel}</span></td>
          <td style="font-size:11px">${period}</td>
          <td style="white-space:nowrap">${popup}</td>
          <td style="font-size:11px">${fmtNoticeDt(n.updated)}</td>
          <td style="white-space:nowrap"><button type="button" class="btn btn-ghost js-nt-edit" data-id="${escapeAttr(n.id)}">수정</button> <button type="button" class="btn btn-ghost js-nt-del" data-id="${escapeAttr(n.id)}">삭제</button></td>
        </tr>`;
      }).join("")
    : `<tr><td colspan="6" class="muted" style="padding:12px">등록된 공지가 없습니다. [+ 공지 등록]으로 등록하세요.</td></tr>`;

  main.innerHTML = `
    <h2 class="page-title">공지사항 <span style="font-size:12px;font-weight:400;color:#888">— 화면관리 &gt; 공지사항</span></h2>
    <p class="page-desc">고객 공지와 <strong>프런트 팝업 노출</strong>을 관리합니다. 프런트 마이페이지 공지 목록/상세 + 팝업(대상 페이지)에 반영됩니다. <span style="color:#888">언어: EN 필수 · ZH 선택(미입력 시 EN 대체).</span></p>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <div style="font-size:10px;color:#888">공지 목록 (${list.length}개)</div>
        <a href="#/notices/new" class="btn btn-primary" style="background:#10b981;border-color:#10b981">+ 공지 등록</a>
      </div>
      <div class="product-inv-wrap"><table class="room-list-table"><thead><tr><th>제목</th><th>상태</th><th>게시기간</th><th>팝업(대상)</th><th>수정일</th><th>작업</th></tr></thead><tbody>${rows}</tbody></table></div>
      <p class="field-hint" style="margin-top:8px">팝업 대상 배지: <b>M</b>=메인 · <b>S</b>=검색결과 · <b>P</b>=숙소상세</p>
    </div>`;
  main.querySelectorAll(".js-nt-edit").forEach((b) => b.addEventListener("click", () => navigate("notices/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-nt-del").forEach((b) =>
    b.addEventListener("click", () => {
      if (!confirm("이 공지를 삭제할까요?")) return;
      saveNotices(loadNotices().filter((x) => x.id !== b.getAttribute("data-id")));
      renderNoticeList(main);
    })
  );
}

function renderNoticeForm(main, editId) {
  const list = loadNotices();
  const existing = editId ? list.find((n) => n.id === editId) : null;
  const isEdit = !!existing;
  const n = {
    id: existing?.id || uid(),
    title_en: existing?.title_en || "",
    title_zh: existing?.title_zh || "",
    body_en: existing?.body_en || "",
    body_zh: existing?.body_zh || "",
    published: existing?.published ?? true,
    start: existing?.start || "",
    end: existing?.end || "",
    popup_enabled: existing?.popup_enabled ?? false,
    target_pages: existing?.target_pages ? existing.target_pages.slice() : ["main"],
    version: existing?.version || 1,
  };
  const targetChecks = NOTICE_TARGETS.map(
    (t) => `<label style="display:inline-flex;align-items:center;gap:6px;margin-right:16px;font-size:13px"><input type="checkbox" class="nt-target" value="${t.key}" ${n.target_pages.includes(t.key) ? "checked" : ""}/> ${t.label}</label>`
  ).join("");

  main.innerHTML = `
    <h2 class="page-title">공지 ${isEdit ? "수정" : "등록"}</h2>
    <p class="page-desc">고객 공지 본문과 <strong>프런트 팝업 노출 조건</strong>을 설정합니다.</p>

    <div class="card">
      <h3 class="section-title">① 공지 내용 <span style="font-size:12px;font-weight:400;color:#888">(EN 필수 · ZH 선택)</span></h3>
      <label class="field"><span>제목 (EN) <span style="color:#e74c3c">*</span></span><input id="nt_title_en" type="text" value="${escapeAttr(n.title_en)}" placeholder="Notice title (English)" /></label>
      <label class="field"><span>제목 (ZH) <span style="color:#888;font-weight:400">선택 · 미입력 시 EN</span></span><input id="nt_title_zh" type="text" value="${escapeAttr(n.title_zh)}" placeholder="标题 (中文, 可选)" /></label>
      <div style="margin:12px 0 4px"><div style="font-size:13px;font-weight:600;margin-bottom:6px">본문 (EN) <span style="color:#e74c3c">*</span></div>${richEditorHtml("nt_body_en", n.body_en, { minHeight: 180 })}</div>
      <div style="margin:14px 0 4px"><div style="font-size:13px;font-weight:600;margin-bottom:6px">본문 (ZH) <span style="color:#888;font-weight:400">선택 · 미입력 시 EN</span></div>${richEditorHtml("nt_body_zh", n.body_zh, { minHeight: 140 })}</div>
    </div>

    <div class="card">
      <h3 class="section-title">② 게시 설정</h3>
      <label class="field"><span>게시 여부</span><select id="nt_pub"><option value="on" ${n.published ? "selected" : ""}>게시(Published)</option><option value="off" ${!n.published ? "selected" : ""}>미게시</option></select></label>
      <div class="form-grid">
        <label class="field"><span>시작</span><input id="nt_start" type="datetime-local" value="${escapeAttr(toDtLocal(n.start))}" /></label>
        <label class="field"><span>종료</span><input id="nt_end" type="datetime-local" value="${escapeAttr(toDtLocal(n.end))}" /></label>
      </div>
      <p class="field-hint">비워두면 상시 노출. 시작 전·종료 경과 시 자동 미노출.</p>
    </div>

    <div class="card">
      <h3 class="section-title">③ 프런트 팝업</h3>
      <label class="field"><span>팝업 사용</span><select id="nt_popup"><option value="off" ${!n.popup_enabled ? "selected" : ""}>미사용</option><option value="on" ${n.popup_enabled ? "selected" : ""}>사용</option></select></label>
      <div style="margin:6px 0 4px"><div style="font-size:13px;font-weight:600;margin-bottom:8px">노출 대상 페이지</div><div>${targetChecks}</div></div>
      <p class="field-hint">팝업 사용 시 선택한 페이지에 노출됩니다. (마이페이지 공지 목록/상세는 팝업과 무관하게 게시중 공지를 노출)</p>
      <label class="field" style="margin-top:10px"><span>버전</span><input id="nt_ver" type="number" min="1" value="${n.version}" style="width:80px" /></label>
    </div>

    <div class="wizard-actions wizard-actions--sticky">
      <a href="#/notices" class="btn">목록</a>
      <div class="wizard-actions-trailing">
        <a href="#/notices" class="btn">취소</a>
        ${isEdit ? `<button type="button" class="btn btn-ghost" id="nt_del" style="color:#dc2626;border-color:#dc2626">삭제</button>` : ""}
        <button type="button" class="btn btn-primary" id="nt_save" style="background:#10b981;border-color:#10b981">${isEdit ? "저장" : "등록"}</button>
      </div>
    </div>
    <p id="nt_err" class="error" style="min-height:20px"></p>`;
  wireRichEditors(main);

  document.getElementById("nt_save").addEventListener("click", () => {
    const err = document.getElementById("nt_err");
    const title_en = document.getElementById("nt_title_en").value.trim();
    const body_en = readRichEditor(main, "nt_body_en");
    if (!title_en) { err.textContent = "제목(EN)은 필수입니다."; return; }
    if (!body_en || body_en === "<br>") { err.textContent = "본문(EN)은 필수입니다."; return; }
    if (!confirm("공지를 저장할까요?")) return;
    n.title_en = title_en;
    n.title_zh = document.getElementById("nt_title_zh").value.trim();
    n.body_en = body_en;
    n.body_zh = readRichEditor(main, "nt_body_zh");
    n.published = document.getElementById("nt_pub").value === "on";
    n.start = document.getElementById("nt_start").value || "";
    n.end = document.getElementById("nt_end").value || "";
    n.popup_enabled = document.getElementById("nt_popup").value === "on";
    n.target_pages = Array.from(main.querySelectorAll(".nt-target:checked")).map((c) => c.value);
    n.version = Math.max(1, parseInt(document.getElementById("nt_ver").value, 10) || 1);
    n.updated = new Date().toISOString();
    const all = loadNotices();
    const idx = all.findIndex((x) => x.id === n.id);
    if (idx >= 0) all[idx] = n; else all.push(n);
    saveNotices(all);
    alert("저장되었습니다.");
    navigate("notices");
  });
  const del = document.getElementById("nt_del");
  if (del) del.addEventListener("click", () => {
    if (!confirm("이 공지를 삭제할까요?")) return;
    saveNotices(loadNotices().filter((x) => x.id !== n.id));
    navigate("notices");
  });
}
/** 히어로 슬라이드 상태 계산: 강제종료 OR 노출기간 경과 → OFF */
function heroSlideOn(h, todayStr) {
  if (h.force_off) return false;
  const s = String(h.period_start || "").slice(0, 10);
  const e = String(h.period_end || "").slice(0, 10);
  if (s && todayStr < s) return false;
  if (e && todayStr > e) return false;
  return true;
}

/* ═══ 판매가 공통 계산 — 숙소 · 티켓 · 투어 · 패키지가 모두 이 함수 하나를 쓴다 (통합정책서 4.1 · PO 11-27) ═══
 *  마진율: 판매가 = 입금가 ÷ (1 − 마진율), 10원 단위 올림 · 범위 -49 ~ +99 정수 (밖이면 null = 계산 불가)
 *  마진금액: 판매가 = 입금가 + 마진금액 (올림 없음)
 *  마진 미설정(유형 또는 값 없음): 전역 기본 마진금액 30,000원 (4.1-04)
 *  정수 연산으로 부동소수 오차를 피한다: b ÷ (1 − r/100) ÷ 10 = b·100 ÷ ((100 − r)·10)
 *  확인값: 10,000원·18% → 12,200 / 8,000원·18% → 9,760 / 41,902원·18% → 51,100 / 102,312원 + 30,000 → 132,312
 *  ※ 프런트 calcSellPriceF()와 같은 코드 — 한쪽을 고치면 다른 쪽도 같이 고친다 */
const MARGIN_RATE_MIN = -49;
const MARGIN_RATE_MAX = 99; // 100%는 분모가 0, 100% 초과는 판매가가 음수 (4.1-02)
function marginEntryOk(type, value) { return (type === "rate" || type === "amount") && String(value ?? "").trim() !== "" && !Number.isNaN(parseFloat(value)); }
function calcSellPrice(basePrice, marginType, marginValue) {
  const b = Math.max(0, parseInt(String(basePrice ?? "").replace(/[^\d]/g, ""), 10) || 0);
  if (!marginEntryOk(marginType, marginValue)) return b + Number(DEFAULT_DAILY_MARGIN.value); // 미설정 → 전역 기본
  const v = parseFloat(marginValue);
  if (marginType === "rate") {
    const r = Math.round(v);
    if (r < MARGIN_RATE_MIN || r > MARGIN_RATE_MAX) return null;
    return Math.ceil((b * 100) / ((100 - r) * 10)) * 10;
  }
  return Math.max(0, b + Math.floor(v));
}
/** 마진이 0원인지 — 숙소(패키지 숙소분 포함)는 그날 예약 불가 (4.1-05) */
function marginIsZero(type, value) { if (!marginEntryOk(type, value)) return false; const v = parseFloat(value); return type === "rate" ? Math.round(v) === 0 : Math.floor(v) === 0; }
/** 마진율 범위 검사 — 틀리면 안내 문구, 맞으면 "" */
function marginRateErr(type, value) {
  if (type !== "rate" || String(value ?? "").trim() === "") return "";
  const v = Number(value);
  return Number.isInteger(v) && v >= MARGIN_RATE_MIN && v <= MARGIN_RATE_MAX ? "" : `마진율은 ${MARGIN_RATE_MIN} ~ ${MARGIN_RATE_MAX} 사이 정수만 넣을 수 있습니다. (100% 이상은 판매가를 계산할 수 없습니다)`;
}
/** 화면 표시용 — 계산 불가(범위 밖)는 0 */
function computeSellPrice(basePrice, marginType, marginValue) { const x = calcSellPrice(basePrice, marginType, marginValue); return x == null ? 0 : x; }

function invMapFromRows(inventory) {
  return new Map(
    (Array.isArray(inventory) ? inventory : []).map((r) => [String(r?.date || "").trim(), r])
  );
}

/** 일요일 시작 6주 그리드(42칸), ym = YYYY-MM */
function calendarMonthCellDates(ym) {
  const parts = String(ym || "")
    .split("-")
    .map((x) => parseInt(x, 10));
  const Y = parts[0];
  const M = parts[1];
  if (!Y || !M || M < 1 || M > 12) {
    const t = new Date();
    return calendarMonthCellDates(t.toISOString().slice(0, 7));
  }
  const first = new Date(Y, M - 1, 1);
  const startDow = first.getDay();
  const cur = new Date(first);
  cur.setDate(1 - startDow);
  const cells = [];
  for (let i = 0; i < 42; i++) {
    cells.push(cur.toISOString().slice(0, 10));
    cur.setDate(cur.getDate() + 1);
  }
  return cells;
}

function cancelPolicyLabel(p) {
  if (p?.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const n = Math.max(0, parseInt(p.cancel_free_days_before, 10) || 0);
    return `체크인 ${n}일 전 무료취소`;
  }
  return "취소 및 환불불가";
}

function nextRoomCode(rooms) {
  const nums = (Array.isArray(rooms) ? rooms : [])
    .map((r) => String(r.room_code || "").match(/^RM-(\d+)$/))
    .filter(Boolean)
    .map((m) => parseInt(m[1], 10));
  const max = nums.length ? Math.max(...nums) : 0;
  return "RM-" + String(max + 1).padStart(4, "0");
}

function ensureRoomMasters() {
  let types = loadRoomTypes();
  let traits = loadRoomTraits();
  let beds = loadBedTypes();
  if (types.length && traits.length && beds.length) {
    return;
  }
  const now = new Date().toISOString();
  if (types.length === 0) {
    const names = [
      "슈페리어",
      "스탠다드",
      "디럭스",
      "펫룸",
      "스위트",
      "패밀리",
      "펜트하우스",
      "클린룸",
    ];
    types = names.map((name, i) => ({
      id: uid(),
      code: "rt" + String(i + 1).padStart(5, "0"),
      name,
      visible: true,
      updatedAt: now,
    }));
    saveRoomTypes(types);
  }
  if (traits.length === 0) {
    const names = [
      "베스트슬립",
      "코너",
      "패밀리",
      "테라스",
      "주니어",
      "이그제큐티브",
      "럭셔리",
      "갤러리",
      "노블",
      "프리미어",
      "로얄",
      "그랜드",
    ];
    traits = names.map((name, i) => ({
      id: uid(),
      code: "tr" + String(i + 1).padStart(5, "0"),
      name,
      visible: true,
      updatedAt: now,
    }));
    saveRoomTraits(traits);
  }
  if (beds.length === 0) {
    const names = ["트윈", "더블", "트리플", "온돌", "스위트", "패밀리"];
    beds = names.map((name, i) => ({
      id: uid(),
      code: "bd" + String(i + 1).padStart(5, "0"),
      name,
      visible: true,
      updatedAt: now,
    }));
    saveBedTypes(beds);
  }
}

function buildAutoRoomName(state, masters) {
  const { roomTypes, traits, bedTypes } = masters;
  const tmap = new Map(roomTypes.map((x) => [x.id, x]));
  const rmap = new Map(traits.map((x) => [x.id, x]));
  const bmap = new Map(bedTypes.map((x) => [x.id, x]));
  const traitLabels = (state.room_trait_ids || [])
    .map((id) => rmap.get(id)?.name)
    .filter(Boolean);
  const rtLabel = tmap.get(state.room_type_id)?.name || "";
  const bedParts = (state.bed_rows || []).map((row) => {
    const n = bmap.get(row.bed_type_id)?.name || "";
    return n ? n + "베드" : "";
  }).filter(Boolean);
  const parts = [...traitLabels, rtLabel, ...bedParts].filter(Boolean);
  return parts.join(" ");
}

function formatDate(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${y}-${m}-${day} ${h}:${min}`;
}

function subLabel(category, subValue) {
  const list = category === "CONDO" ? CONDO_SUBS : HOTEL_SUBS;
  const f = list.find((x) => x.value === subValue);
  return f ? f.label : subValue || "-";
}

function visibilityLabel(v) {
  return v === "HIDE" ? "비노출" : "노출";
}

// --- Router ---

const routes = {
  places: renderPlaceList,
  "places/new": renderPlaceWizard,
  "places/edit": renderPlaceWizard,
  categories: renderCategoryDomainHome,
};

function parseHash() {
  const h = (location.hash || "#/places").replace(/^#\//, "");
  const parts = h.split("/");
  return { path: h, parts };
}

function navigate(path) {
  location.hash = "#/" + path;
}

function navRouteMatch(target, path) {
  if (!target) return false;
  return path === target || path.startsWith(target + "/");
}

function setActiveNav() {
  const { path } = parseHash();
  document.querySelectorAll(".nav-link").forEach((el) => {
    const target = el.getAttribute("data-route");
    if (!target) return;
    const on =
      navRouteMatch(target, path) ||
      (target === "places" && path.startsWith("places")) ||
      (target === "rooms" && path.startsWith("rooms")) ||
      (target === "products" && path.startsWith("products")) ||
      (target === "room-masters" && path.startsWith("room-masters")) ||
      (target === "margin-management" && path.startsWith("margin-management")) ||
      (target === "main-management" && path.startsWith("main-management")) ||
      (target === "faq" && path.startsWith("faq")) ||
      (target === "coupon-specs" && path.startsWith("coupon-specs")) ||
      (target === "ticket-products" && path.startsWith("ticket-products")) ||
      (target === "ticket-categories" && path.startsWith("ticket-categories"));
    el.classList.toggle("active", on);
  });
}

/* ── 상단 GNB + 컨텍스트 LNB (개발사 어드민 구조) ── */
const NAV_SECTIONS = [
  {
    id: "stay", label: "숙소관리", match: ["places", "rooms", "products"],
    lnb: [
      { label: "숙소관리", route: "places" },
      { label: "객실관리", route: "rooms" },
      { label: "상품관리", route: "products" },
    ],
  },
  {
    id: "ticket", label: "티켓관리", match: ["ticket-categories", "coupon-specs", "ticket-products"],
    lnb: [
      { label: "카테고리/컨텐츠 관리", route: "ticket-categories" },
      { label: "쿠폰 스펙 관리", route: "coupon-specs" },
      { label: "티켓 상품", route: "ticket-products" },
    ],
  },
  {
    id: "tour", label: "투어관리", match: ["tours", "tour-categories", "tour-products", "tour-rates"],
    lnb: [
      { label: "카테고리 관리", route: "tour-categories" },
      { label: "투어 상품", route: "tour-products" },
      { label: "날짜별 요금·현황", route: "tour-rates" },
    ],
  },
  {
    id: "booking", label: "예약관리", match: ["reservations", "reservations-cancelled", "ticket-orders", "ticket-orders-cancelled", "coupon-issues", "tour-orders"],
    lnb: [
      { label: "숙소/패키지 예약", route: "reservations" },
      { label: "티켓 예약·주문", route: "ticket-orders" },
      { label: "쿠폰 발급현황", route: "coupon-issues" },
      { label: "투어 예약", route: "tour-orders" },
    ],
  },
  {
    id: "screen", label: "화면관리", match: ["main-management", "notices", "faq", "shuttle"],
    lnb: [
      { label: "메인관리", route: "main-management" },
      { label: "공지사항", route: "notices" },
      { label: "FAQ 관리", route: "faq" },
      { label: "셔틀 안내", route: "shuttle" },
    ],
  },
  {
    id: "common", label: "공통관리", match: ["categories", "facilities", "room-masters", "margin-management"],
    lnb: [
      { head: "숙소 카테고리·시설" },
      { label: "숙소시설관리", route: "categories/place", sub: true },
      { label: "객실시설관리", route: "categories/room", sub: true },
      { label: "숙소 시설", route: "facilities/place", sub: true },
      { label: "객실 시설", route: "facilities/room", sub: true },
      { label: "객실유형관리", route: "room-masters", sub: true },
      { head: "마진" },
      { label: "마진관리", route: "margin-management" },
    ],
  },
];

function sectionForPath(path) {
  for (const s of NAV_SECTIONS) {
    if (s.match.some((m) => path === m || path.startsWith(m + "/"))) return s;
  }
  return NAV_SECTIONS[0];
}
function firstRouteOf(section) {
  const item = (section.lnb || []).find((i) => i.route);
  return item ? item.route : section.placeholder || "places";
}

/** 상단 GNB + 좌측 LNB를 현재 라우트 기준으로 렌더 (routeWrap마다 호출) */
function renderChrome() {
  const { path } = parseHash();
  const active = sectionForPath(path);

  const gnb = document.getElementById("gnb");
  if (gnb) {
    gnb.innerHTML = NAV_SECTIONS.map(
      (s) => `<button type="button" class="gnb-item ${s.id === active.id ? "active" : ""}" data-section="${s.id}">${escapeHtml(s.label)}${s.mock ? `<span class="gnb-mock">MOCK</span>` : ""}</button>`
    ).join("");
    gnb.querySelectorAll(".gnb-item").forEach((btn) => btn.addEventListener("click", () => {
      const s = NAV_SECTIONS.find((x) => x.id === btn.getAttribute("data-section"));
      if (s) navigate(firstRouteOf(s));
    }));
  }

  const lnb = document.getElementById("lnb");
  if (lnb) {
    let html = `<div class="lnb-title">${escapeHtml(active.label)}${active.mock ? `<span class="gnb-mock">MOCK</span>` : ""}</div>`;
    if (!(active.lnb && active.lnb.length)) {
      html += `<div class="lnb-empty">준비 중입니다 (MOCK).</div>`;
    } else {
      let headSeen = false;
      active.lnb.forEach((i) => {
        if (i.head) { html += `<div class="nav-group-subtitle ${headSeen ? "nav-head-div" : ""}">${escapeHtml(i.head)}</div>`; headSeen = true; return; }
        const on = navRouteMatch(i.route, path);
        html += `<button type="button" class="nav-link ${i.sub ? "nav-link-sub" : ""} ${on ? "active" : ""}" data-route="${escapeAttr(i.route)}">${escapeHtml(i.label)}</button>`;
      });
    }
    lnb.innerHTML = html;
    lnb.querySelectorAll(".nav-link[data-route]").forEach((btn) => btn.addEventListener("click", () => navigate(btn.getAttribute("data-route"))));
  }
}

/** 미구현(MOCK) 섹션 안내 화면 */
function renderComingSoon(main, label, mock) {
  main.innerHTML = `
    <h2 class="page-title">${escapeHtml(label)}${mock ? ` <span class="badge" style="background:#fef3c7;color:#92610e">MOCK</span>` : ""}</h2>
    <div class="card"><div class="empty"><strong>준비 중입니다.</strong> 이 메뉴는 아직 프로토타입에 구현되지 않았습니다${mock ? " (MOCK)" : ""}.</div></div>`;
}

/* ═══════════════════ S10 예약관리 (프런트 실예약 연동 + 더미 보강) ═══════════════════ */
const STORAGE_RESERVATIONS = "high1_reservations_v1"; // 프런트가 저장하는 숙소 예약 (읽기)
const RESV_STATUS_LABEL = { PENDING: "확정대기", CONFIRMED: "예약확정", FAILED: "예약실패", CANCEL_REQ: "취소요청", CANCELLED: "취소완료", NOSHOW: "노쇼" };
const RESV_STATUS_CLS = { PENDING: "rsv-pending", CONFIRMED: "rsv-confirmed", FAILED: "rsv-failed", CANCEL_REQ: "rsv-cancelreq", CANCELLED: "rsv-cancelled", NOSHOW: "rsv-noshow" };
const RESV_STATUS_ICON = { FAILED: "⚠ ", CANCEL_REQ: "⚠ " };

function loadReservations() {
  try { const r = localStorage.getItem(STORAGE_RESERVATIONS); const a = r ? JSON.parse(r) : []; return Array.isArray(a) ? a : []; } catch { return []; }
}
/** 프런트 상태 → 어드민 6상태 */
function frontToAdminStatus(s) { return ({ CONFIRMED: "CONFIRMED", PENDING: "PENDING", CANCELLED: "CANCELLED" })[s] || "CONFIRMED"; }
/** 어드민 6상태 → 프런트 3상태(매핑 가능한 것만; 나머지는 프런트 status 유지) */
function adminToFrontStatus(a) { return ({ CONFIRMED: "CONFIRMED", PENDING: "PENDING", CANCELLED: "CANCELLED" })[a]; }

const STORAGE_ADMIN_RESV_EDITS = "high1_admin_resv_edits_v1"; // 데모 예약의 어드민 편집 오버라이드(실 데이터 오염 방지)
function loadAdminResvEdits() { try { const r = localStorage.getItem(STORAGE_ADMIN_RESV_EDITS); const o = r ? JSON.parse(r) : {}; return o && typeof o === "object" ? o : {}; } catch { return {}; } }
function saveAdminResvEdits(o) { localStorage.setItem(STORAGE_ADMIN_RESV_EDITS, JSON.stringify(o || {})); }
function saveReservationsRaw(list) { localStorage.setItem(STORAGE_RESERVATIONS, JSON.stringify(list || [])); }

/** code로 예약 원본 조회 — {rec, isReal}. 데모는 상수+어드민 오버라이드 병합 */
function findReservation(code) {
  const real = loadReservations();
  const rr = real.find((r) => r.code === code);
  if (rr) return { rec: rr, isReal: true };
  const demo = DEMO_RESERVATIONS.find((d) => d.code === code);
  if (demo) return { rec: Object.assign({}, demo, loadAdminResvEdits()[code] || {}), isReal: false };
  return null;
}
/** 예약 편집 저장(상태·메모 등) + 변경이력 추가. 실 데이터는 localStorage, 데모는 오버라이드 */
function updateReservation(code, patch, historyEntry) {
  const real = loadReservations();
  const idx = real.findIndex((r) => r.code === code);
  if (idx >= 0) {
    const rec = real[idx];
    Object.assign(rec, patch);
    if (historyEntry) { rec.history = Array.isArray(rec.history) ? rec.history : []; rec.history.unshift(historyEntry); }
    saveReservationsRaw(real);
    return;
  }
  const edits = loadAdminResvEdits();
  const cur = edits[code] || {};
  Object.assign(cur, patch);
  if (historyEntry) { cur.history = Array.isArray(cur.history) ? cur.history : []; cur.history.unshift(historyEntry); }
  edits[code] = cur;
  saveAdminResvEdits(edits);
}
function rsvStatusBadge(st) { return `<span class="rsv-badge ${RESV_STATUS_CLS[st]}">${(RESV_STATUS_ICON[st] || "") + RESV_STATUS_LABEL[st]}</span>`; }
function rsvModeBadge(m) { return m === "MANUAL" ? `<span class="rsv-badge rsv-manual">수기</span>` : `<span class="rsv-badge rsv-pms">PMS</span>`; }
function rsvNowIso() { return new Date().toISOString(); }
function rsvTodayYmd() { const d = new Date(); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; }
function rsvAddDaysYmd(ymd, delta) { if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd || "")) return ""; const a = ymd.split("-").map(Number); const d = new Date(Date.UTC(a[0], a[1] - 1, a[2])); d.setUTCDate(d.getUTCDate() + delta); const p = (n) => String(n).padStart(2, "0"); return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`; }

/** 취소 위약금·환불액 계산 — 예약실패=전액환불 / PMS 위약금율(목업) / 수기 2택 */
function computeCancel(rec, statusAdmin) {
  const sell = rec.amount_sell || 0;
  if (statusAdmin === "FAILED") return { free: true, penalty: 0, refund: sell, section: "예약실패 — 전액 환불", rate: null };
  if (rec.penalty_rate != null) { // PMS API 10 위약금율(목업)
    const rate = Number(rec.penalty_rate) || 0;
    const penalty = Math.round((rate / 100) * sell); // 소수점 첫째자리 반올림
    return { free: penalty === 0, penalty, refund: Math.max(0, sell - penalty), section: rec.penalty_section || `위약금율 ${rate}%`, rate };
  }
  const N = Math.max(0, parseInt(rec.cancel_free_days_before, 10) || 0);
  if (rec.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const freeBlock = rsvAddDaysYmd(rec.checkin, -N); // 이 날짜부터 환불불가
    if (freeBlock && rsvTodayYmd() < freeBlock) return { free: true, penalty: 0, refund: sell, section: `무료취소 기한(체크인 ${N}일 전) 이내`, rate: null };
    return { free: false, penalty: sell, refund: 0, section: "무료취소 기한 경과 → 환불불가", rate: null };
  }
  return { free: false, penalty: sell, refund: 0, section: "환불불가 상품", rate: null };
}

/** S10-C 취소 처리 모달 */
function openReservationCancelModal(main, code) {
  const ctx = findReservation(code); if (!ctx) return;
  const rec = ctx.rec;
  const statusAdmin = rec.status_admin || frontToAdminStatus(rec.status);
  const sell = rec.amount_sell || 0;
  const c = computeCancel(rec, statusAdmin);
  const won = (n) => Number(n || 0).toLocaleString() + "원";
  // 패키지: 티켓을 1장이라도 쓰면 취소 불가 (하이원 업무흐름도 슬라이드 5 · PO 11-25)
  if (rec.product_type === PRODUCT_TYPE.PACKAGE && pkgCouponsOf(code).some((x) => x.status === "USED")) {
    alert("사용한 티켓이 있어 이 패키지 예약은 취소할 수 없습니다.\n(하이원도 사용된 쿠폰이 있으면 객실 취소를 받지 않습니다)");
    return;
  }
  const wrap = document.createElement("div");
  wrap.className = "rsv-modal-back";
  wrap.innerHTML = `<div class="rsv-modal">
    <div class="rsv-modal-head"><span>취소 처리 확인</span><span class="rsv-modal-x" id="cm_x">✕</span></div>
    <div class="rsv-modal-body">
      <div class="rsv-modal-sec">
        <div class="rsv-modal-sectitle">예약 정보</div>
        <div class="rsv-modal-row"><span>예약번호</span><b>${escapeHtml(code)}</b></div>
        <div class="rsv-modal-row"><span>상품명</span><b>${escapeHtml(rec.product_name || "-")}</b></div>
        <div class="rsv-modal-row"><span>투숙자</span><b>${escapeHtml(rsvGuestName(rec.guest))}</b></div>
        <div class="rsv-modal-row"><span>체크인~아웃</span><b>${escapeHtml(rec.checkin || "-")} ~ ${escapeHtml(rec.checkout || "-")}</b></div>
      </div>
      <div class="rsv-modal-sec">
        <div class="rsv-modal-sectitle">위약금 ${rec.penalty_rate != null ? "(API 10 조회)" : "(취소정책)"}</div>
        <div class="rsv-modal-row"><span>취소 구간</span><b>${escapeHtml(c.section)}</b></div>
        ${c.rate != null ? `<div class="rsv-modal-row"><span>위약금율</span><b>${c.rate}%</b></div>` : ""}
        <div class="rsv-modal-row"><span>위약금</span><b class="rsv-penalty">-${won(c.penalty)}</b></div>
      </div>
      <div class="rsv-modal-sec">
        <div class="rsv-modal-sectitle">환불금액</div>
        <div class="rsv-modal-row"><span>판매가</span><b>${won(sell)}</b></div>
        <div class="rsv-modal-row"><span>위약금</span><b class="rsv-penalty">-${won(c.penalty)}</b></div>
        <div class="rsv-modal-total"><span>환불 금액</span><b>${won(c.refund)}</b></div>
        <label class="rsv-modal-ovr"><input type="checkbox" id="cm_ovr"> 환불금액 직접 수정</label>
        <div id="cm_ovr_box" style="display:none">
          <div class="rsv-modal-ovr-in"><input type="text" id="cm_ovr_val" inputmode="numeric" value="${c.refund}"><span>원</span></div>
          <textarea id="cm_ovr_reason" placeholder="수정 사유 입력 (필수)"></textarea>
          <div class="rsv-modal-ovr-note">※ 변경 시 사유 필수 · 변경이력 자동 기록. (PMS 납부 위약금 원금은 그대로, 차액은 우리 수취)</div>
        </div>
      </div>
    </div>
    <div class="rsv-modal-foot">
      <button class="btn btn-sm" id="cm_close">닫기</button>
      <button class="btn btn-sm" id="cm_ok" style="background:#dc2626;color:#fff;border-color:#dc2626">취소 확정</button>
    </div>
  </div>`;
  document.body.appendChild(wrap);
  const close = () => wrap.remove();
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  wrap.querySelector("#cm_x").addEventListener("click", close);
  wrap.querySelector("#cm_close").addEventListener("click", close);
  const ovr = wrap.querySelector("#cm_ovr"), box = wrap.querySelector("#cm_ovr_box");
  ovr.addEventListener("change", () => { box.style.display = ovr.checked ? "block" : "none"; });
  wrap.querySelector("#cm_ok").addEventListener("click", () => {
    let refund = c.refund, penalty = c.penalty, reason = "";
    if (ovr.checked) {
      const v = parseInt((wrap.querySelector("#cm_ovr_val").value || "").replace(/\D/g, ""), 10);
      reason = (wrap.querySelector("#cm_ovr_reason").value || "").trim();
      if (isNaN(v)) { alert("환불금액을 입력하세요."); return; }
      if (!reason) { alert("환불금액 수정 사유를 입력하세요."); return; }
      refund = Math.max(0, Math.min(v, sell)); penalty = sell - refund;
    }
    if (!confirm(`취소를 확정합니다.\n\n  위약금  ${won(penalty)}\n  환불액  ${won(refund)}\n\n진행하시겠습니까? (예약취소 + 환불 처리)`)) return;
    const now = rsvNowIso();
    updateReservation(code, { status_admin: "CANCELLED", status: "CANCELLED", refund_amount: refund, penalty_amount: penalty, cancelled_at: now },
      { dt: now, type: "취소완료", detail: `취소 처리 — 위약금 ${won(penalty)} / 환불 ${won(refund)}${reason ? ` · 환불 수정사유: ${reason}` : ""}`, by: "admin" });
    updateReservation(code, {}, { dt: now, type: "환불완료", detail: `환불 ${won(refund)} 처리 (PG 목업)`, by: "SYSTEM" });
    if (rec.product_type === PRODUCT_TYPE.PACKAGE) pkgCancelCouponsAdmin(code, c.free, now);
    close();
    renderReservationDetail(main, code);
  });
}

/** 어드민 표시용 데모 예약 — 폐기(2026-08-31). 숙소 예약은 시드(high1_reservations_v1)로 프런트와 공유.
 *  수기·실패·취소 등 하드코딩 데모 제거. 예약완료(CONFIRMED) 외국인 예약은 seed-data.html에서 주입. */
const DEMO_RESERVATIONS = [];

function rsvGuestName(g) { if (!g) return "-"; const n = [g.firstName, g.lastName].filter(Boolean).join(" "); return n || "-"; }
function rsvFmtDT(iso) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso).slice(0, 16).replace("T", " ");
  const p = (n) => String(n).padStart(2, "0");
  return `${String(d.getFullYear()).slice(2)}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}
function rsvFmtDate(ymd) { return ymd ? String(ymd).slice(5) : "-"; } // MM-DD

/** 취소 유형 [가정 — 라이브 '취소 유형' 선택지 미확인] : 노쇼 / 관리자 취소 / 고객 취소 */
const RSV_CXL_TYPE_LABEL = { CUSTOMER: "고객 취소", ADMIN: "관리자 취소", NOSHOW: "노쇼" };
function rsvCancelType(r, statusAdmin) {
  if (statusAdmin === "NOSHOW") return "NOSHOW";
  if (statusAdmin !== "CANCELLED" && statusAdmin !== "CANCEL_REQ") return "";
  const h = Array.isArray(r.history) ? r.history : [];
  if (h.some((x) => (x.by === "admin") && /취소|거절/.test(String(x.type) + String(x.detail)))) return "ADMIN";
  if ((r.pkg_api_log || []).some((x) => /관리자 취소/.test(x.detail || ""))) return "ADMIN";
  return "CUSTOMER";
}
/** 예약 레코드 → 목록 행 정규화 */
function rsvRow(r) {
  const rooms = (r.pax && r.pax.rooms) || [];
  const statusAdmin = r.status_admin || frontToAdminStatus(r.status);
  return {
    code: r.code || "-", source_mode: r.source_mode || "PMS",
    product_type: r.product_type === "PACKAGE" ? "PACKAGE" : "ROOM_ONLY",
    pkg_qty: Array.isArray(r.pkg_items) ? r.pkg_items.reduce((s, x) => s + (Number(x.qty) || 0), 0) : 0,
    nationality: (r.guest && r.guest.nationality) || "",
    pms_rsv_id: r.pms_rsv_id || "",
    cancel_type: rsvCancelType(r, statusAdmin),
    product_name: r.product_name || "-", place_name: r.place_name || "", room_name: r.room_name || "",
    checkin: r.checkin || "", checkout: r.checkout || "", nights: r.nights || 0, roomCount: rooms.length || 1,
    guestName: rsvGuestName(r.guest),
    amount_sell: r.amount_sell || 0, statusAdmin,
    created_at: r.created_at || "", cancelled_at: r.cancelled_at || "",
    refund_amount: r.refund_amount, penalty_amount: r.penalty_amount,
    _demo: !!r._demo,
  };
}
/** 전체 예약 행(실 예약 + 데모) — 생성일 내림차순 */
function allReservationRows() {
  const real = loadReservations().filter((r) => (r.domain || "acc") === "acc").map(rsvRow);
  const realCodes = new Set(real.map((r) => r.code));
  const edits = loadAdminResvEdits();
  const demo = DEMO_RESERVATIONS.filter((d) => !realCodes.has(d.code)).map((d) => rsvRow(Object.assign({}, d, edits[d.code] || {})));
  return real.concat(demo).sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
}

const RSV_FILTER0 = { createdFrom: "", createdTo: "", ciFrom: "", ciTo: "", status: "", mode: "", name: "", code: "", rsvId: "", cxl: "", ptype: "" };
let _rsvFilter = Object.assign({ view: "all" }, RSV_FILTER0);
let _rsvTypeTimer = null;

function renderReservationList(main, view) {
  // 뷰 전환 시 필터 초기화(취소목록 진입 등)
  if (_rsvFilter.view !== view) _rsvFilter = Object.assign({ view }, RSV_FILTER0);
  const f = _rsvFilter;
  const cancelledView = view === "cancelled";
  let rows = allReservationRows();
  // 취소목록 뷰 = 취소요청 + 취소완료 한정
  if (cancelledView) rows = rows.filter((r) => r.statusAdmin === "CANCEL_REQ" || r.statusAdmin === "CANCELLED");

  // 문제예약 집계 (전체 기준)
  const allRows = allReservationRows();
  const failCnt = allRows.filter((r) => r.statusAdmin === "FAILED").length;
  const reqCnt = allRows.filter((r) => r.statusAdmin === "CANCEL_REQ").length;

  // 필터 적용
  const inRange = (v, from, to) => { if (!v) return false; if (from && v < from) return false; if (to && v > to) return false; return true; };
  let list = rows.filter((r) => {
    if (f.status && r.statusAdmin !== f.status) return false;
    if (f.mode && r.source_mode !== f.mode) return false;
    if (f.name && !r.guestName.toLowerCase().includes(f.name.toLowerCase())) return false;
    if (f.code && !r.code.toLowerCase().includes(f.code.toLowerCase())) return false;
    if (f.rsvId && !String(r.pms_rsv_id).includes(f.rsvId)) return false;
    if (f.cxl && r.cancel_type !== f.cxl) return false;
    if (f.ptype && r.product_type !== f.ptype) return false;
    const dateBase = cancelledView ? (r.cancelled_at || "").slice(0, 10) : (r.created_at || "").slice(0, 10);
    if (f.createdFrom || f.createdTo) { if (!inRange(dateBase, f.createdFrom, f.createdTo)) return false; }
    if (f.ciFrom || f.ciTo) { if (!inRange(r.checkin, f.ciFrom, f.ciTo)) return false; }
    return true;
  });

  const badge = (st) => `<span class="rsv-badge ${RESV_STATUS_CLS[st]}">${(RESV_STATUS_ICON[st] || "") + RESV_STATUS_LABEL[st]}</span>`;
  const modeBadge = (m) => m === "MANUAL" ? `<span class="rsv-badge rsv-manual">수기</span>` : `<span class="rsv-badge rsv-pms">PMS</span>`;
  const statusOpts = ["", "PENDING", "CONFIRMED", "FAILED", "CANCEL_REQ", "CANCELLED", "NOSHOW"];
  const statusSel = statusOpts.map((s) => `<option value="${s}" ${f.status === s ? "selected" : ""}>${s === "" ? "전체 상태" : RESV_STATUS_LABEL[s]}</option>`).join("");
  const modeSel = [["", "전체"], ["PMS", "PMS연동"], ["MANUAL", "수기"]].map(([v, l]) => `<option value="${v}" ${f.mode === v ? "selected" : ""}>${l}</option>`).join("");

  const rowsHtml = list.length ? list.map((r) => {
    const rowCls = r.statusAdmin === "FAILED" ? "rsv-row-failed" : (r.statusAdmin === "CANCEL_REQ" ? "rsv-row-cancelreq" : "");
    const extraCols = cancelledView
      ? `<td class="rsv-td-r">${r.cancelled_at ? rsvFmtDT(r.cancelled_at) : "—"}</td>
         <td class="rsv-td-r">${r.penalty_amount != null ? Number(r.penalty_amount).toLocaleString() : (r.statusAdmin === "CANCEL_REQ" ? "—" : "0")}</td>
         <td class="rsv-td-r">${r.refund_amount != null ? Number(r.refund_amount).toLocaleString() : (r.statusAdmin === "CANCEL_REQ" ? "—" : Number(r.amount_sell).toLocaleString())}</td>`
      : `<td class="rsv-td-r" style="color:#888">${rsvFmtDT(r.created_at)}</td>`;
    return `<tr data-code="${escapeAttr(r.code)}" tabindex="0" class="${rowCls}">
      <td class="rsv-td-code">${escapeHtml(r.code)}${r._demo ? ` <span class="rsv-demo" title="데모 데이터(표시 전용)">데모</span>` : ""}<div class="rsv-rsvid">RSV ID: ${escapeHtml(r.pms_rsv_id || "-")}</div></td>
      <td>${modeBadge(r.source_mode)}</td>
      <td class="rsv-td-c">${r.product_type === "PACKAGE" ? `<span class="rsv-badge rsv-type-pkg">패키지</span>` : `<span class="rsv-badge rsv-type-room">룸온리</span>`}</td>
      <td>${escapeHtml(r.place_name || "-")}</td>
      <td>${escapeHtml(r.product_name)}${r.product_type === "PACKAGE" ? ` <span class="rsv-tk">티켓 ${r.pkg_qty}장</span>` : ""}</td>
      <td class="rsv-td-c">${rsvFmtDate(r.checkin)} ~ ${rsvFmtDate(r.checkout)}</td>
      <td class="rsv-td-c">${r.nights}박 / ${r.roomCount}개</td>
      <td>${escapeHtml(r.guestName)}${r.nationality ? `<div class="rsv-nat">${escapeHtml(r.nationality)}</div>` : ""}</td>
      <td>${badge(r.statusAdmin)}</td>
      ${extraCols}
      <td class="rsv-td-r">${Number(r.amount_sell).toLocaleString()}</td>
    </tr>`;
  }).join("") : `<tr><td colspan="${cancelledView ? 12 : 10}" class="empty" style="padding:24px">조회 조건에 맞는 예약이 없습니다.</td></tr>`;

  const dateLabel = cancelledView ? "취소일" : "예약일";
  const cancelExtraHead = cancelledView
    ? `<th style="width:110px">취소일시</th><th style="width:80px">위약금</th><th style="width:88px">환불금액</th>`
    : `<th style="width:104px">예약일시</th>`;

  main.innerHTML = `
    <h2 class="page-title">${cancelledView ? "취소 목록" : "예약 목록"} <span class="badge" style="background:#ede9fe;color:#6d28d9">예약관리 · S10-A</span></h2>
    <p class="page-desc">${cancelledView
      ? "취소요청·취소완료 예약 전용 뷰. 취소일 기준 조회 · 위약금·환불금액 컬럼 표시."
      : "전체 예약 조회. 프런트에서 접수된 예약 + 시드 데모 예약(예약완료)을 함께 표시합니다."} 저장소(읽기): <code>${STORAGE_RESERVATIONS}</code></p>

    <div class="rsv-filter card rsv-filter2">
      <div class="rsv-f2-head"><b>${cancelledView ? "취소 목록" : "예약 목록"}</b><button type="button" class="btn btn-sm js-rsv-excel">Excel</button></div>
      <div class="rsv-f2-grid">
        <label class="rsv-f2"><span>예약번호</span><input class="input" type="text" id="rf-code" value="${escapeAttr(f.code)}" placeholder="BK-YYYYMMDD-00001"></label>
        <label class="rsv-f2"><span>RSV ID</span><input class="input" type="text" id="rf-rsvid" value="${escapeAttr(f.rsvId)}" placeholder="6226655"></label>
      </div>
      <div class="rsv-f2-grid">
        <div class="rsv-f2"><span>${dateLabel}</span><div class="rsv-f2-range"><input class="input" type="date" id="rf-cfrom" value="${f.createdFrom}"><em>~</em><input class="input" type="date" id="rf-cto" value="${f.createdTo}"></div></div>
        <div class="rsv-f2"><span>체크인일</span><div class="rsv-f2-range"><input class="input" type="date" id="rf-cifrom" value="${f.ciFrom}"><em>~</em><input class="input" type="date" id="rf-cito" value="${f.ciTo}"></div></div>
      </div>
      <div class="rsv-f2-grid rsv-f2-last">
        <label class="rsv-f2"><span>상태</span><select class="input" id="rf-status">${statusSel}</select></label>
        <label class="rsv-f2"><span>취소 유형</span><select class="input" id="rf-cxl" title="[가정] 라이브 선택지 미확인">${[["", "전체 취소 유형"], ["CUSTOMER", "고객 취소"], ["ADMIN", "관리자 취소"], ["NOSHOW", "노쇼"]].map(([v, l]) => `<option value="${v}" ${f.cxl === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="rsv-f2"><span>유형</span><select class="input" id="rf-ptype">${[["", "전체"], ["ROOM_ONLY", "룸온리"], ["PACKAGE", "패키지"]].map(([v, l]) => `<option value="${v}" ${f.ptype === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="rsv-f2"><span>연동유형</span><select class="input" id="rf-mode">${modeSel}</select></label>
        <label class="rsv-f2"><span>투숙자명</span><input class="input" type="text" id="rf-name" value="${escapeAttr(f.name)}" placeholder="이름 검색"></label>
        <div class="rsv-f2-btns"><button type="button" class="btn js-rsv-reset">초기화</button></div>
      </div>
    </div>

    <div class="rsv-meta">
      총 <strong>${list.length}</strong>건
      ${failCnt ? `<span class="rsv-pill rsv-pill-red">⚠ 예약실패 ${failCnt}건</span>` : ""}
      ${reqCnt ? `<span class="rsv-pill rsv-pill-amber">⚠ 취소요청 ${reqCnt}건</span>` : ""}
    </div>

    <div class="card" style="padding:0;overflow-x:auto">
      <table class="rsv-table">
        <thead><tr>
          <th style="width:150px">예약번호</th>
          <th style="width:52px">연동</th>
          <th style="width:76px">유형</th>
          <th style="width:120px">숙소명</th>
          <th>상품명</th>
          <th style="width:96px">체크인~아웃</th>
          <th style="width:80px">박수/객실</th>
          <th style="width:110px">투숙자명</th>
          <th style="width:82px">상태</th>
          ${cancelExtraHead}
          <th style="width:84px">판매가</th>
        </tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>`;

  /* 라이브와 같게(PO 11-26): [검색] 버튼 없음 — 모든 칸이 바로 반영
     고르는 칸(날짜·상태·취소 유형·유형·연동유형) = 바꾸는 즉시 · 입력 칸(예약번호·RSV ID·투숙자명) = 치는 것을 멈추고 0.3초 뒤 (입력 위치 유지) */
  const read = () => {
    f.createdFrom = main.querySelector("#rf-cfrom").value;
    f.createdTo = main.querySelector("#rf-cto").value;
    f.ciFrom = main.querySelector("#rf-cifrom").value;
    f.ciTo = main.querySelector("#rf-cito").value;
    f.status = main.querySelector("#rf-status").value;
    f.mode = main.querySelector("#rf-mode").value;
    f.cxl = main.querySelector("#rf-cxl").value;
    f.ptype = main.querySelector("#rf-ptype").value;
    f.name = main.querySelector("#rf-name").value.trim();
    f.code = main.querySelector("#rf-code").value.trim();
    f.rsvId = main.querySelector("#rf-rsvid").value.trim();
  };
  ["#rf-cfrom", "#rf-cto", "#rf-cifrom", "#rf-cito", "#rf-status", "#rf-mode", "#rf-cxl", "#rf-ptype"].forEach((id) => main.querySelector(id).addEventListener("change", () => { read(); renderReservationList(main, view); }));
  ["#rf-name", "#rf-code", "#rf-rsvid"].forEach((id) => {
    const el = main.querySelector(id);
    el.addEventListener("input", () => {
      clearTimeout(_rsvTypeTimer);
      _rsvTypeTimer = setTimeout(() => {
        if (!main.contains(el)) return;
        const raw = el.value, pos = el.selectionStart;
        read(); renderReservationList(main, view);
        const again = main.querySelector(id); // 다시 그린 뒤 입력 위치 그대로
        if (again) { again.value = raw; again.focus(); try { again.setSelectionRange(pos, pos); } catch (e) {} }
      }, 300);
    });
  });
  main.querySelector(".js-rsv-reset").addEventListener("click", () => {
    _rsvFilter = Object.assign({ view }, RSV_FILTER0);
    renderReservationList(main, view);
  });
  // 행을 누르면 예약 상세 (PO 11-26 — [상세] 버튼 폐지)
  main.querySelectorAll(".rsv-table tbody tr[data-code]").forEach((tr) => {
    tr.addEventListener("click", () => navigate("reservations/" + encodeURIComponent(tr.getAttribute("data-code"))));
  });
  // Excel — 지금 검색 결과 그대로 내려받기
  main.querySelector(".js-rsv-excel").addEventListener("click", () => {
    withXlsx(() => {
      const head = ["예약번호", "RSV ID", "연동", "유형", "숙소명", "상품명", "티켓 장수", "체크인", "체크아웃", "박수", "객실수", "투숙자명", "국적", "상태", "취소 유형", "예약일시", "취소일시", "위약금", "환불금액", "판매가"];
      const aoa = [head].concat(list.map((r) => [r.code, r.pms_rsv_id, r.source_mode === "MANUAL" ? "수기" : "PMS", r.product_type === "PACKAGE" ? "패키지" : "룸온리", r.place_name, r.product_name, r.product_type === "PACKAGE" ? r.pkg_qty : "",
        r.checkin, r.checkout, r.nights, r.roomCount, r.guestName, r.nationality, RESV_STATUS_LABEL[r.statusAdmin] || r.statusAdmin, RSV_CXL_TYPE_LABEL[r.cancel_type] || "",
        rsvFmtDT(r.created_at), r.cancelled_at ? rsvFmtDT(r.cancelled_at) : "", r.penalty_amount != null ? r.penalty_amount : "", r.refund_amount != null ? r.refund_amount : "", r.amount_sell]));
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), cancelledView ? "취소목록" : "예약목록");
      const t = new Date(); const p = (n) => String(n).padStart(2, "0");
      XLSX.writeFile(wb, `${cancelledView ? "취소목록" : "예약목록"}_${t.getFullYear()}${p(t.getMonth() + 1)}${p(t.getDate())}.xlsx`);
    });
  });
}

/** S10-B 패키지 예약 — 티켓 주문 상세(S15-B) 형식: 발급 쿠폰 · 결제·환불 내역 · 관리자 취소(전체 취소만) (PO 11-26) */
function pkgResvParts(rec, code, statusAdmin) {
  if (rec.product_type !== PRODUCT_TYPE.PACKAGE) return { coupons: "", pay: "", cancel: "" };
  const cps = pkgCouponsOf(code);
  const won = (n) => Number(n || 0).toLocaleString() + "원";
  const stLabel = { SOLD: "미사용", USED: "사용", CANCELLED: "취소" };
  const used = cps.filter((c) => c.status === "USED").length;
  const active = cps.filter((c) => c.status !== "CANCELLED");
  const useState = !active.length ? "취소" : used === 0 ? "미사용" : used === active.length ? "사용완료" : "일부사용";
  const cpRows = cps.map((c) => `<tr>
      <td class="rd-mono">${escapeHtml(c.coupon_no)}</td>
      <td class="rd-left"><b>${escapeHtml(c.coupon_name || c.product_name || "")}</b><div class="rd-sub">${escapeHtml(c.product_name || "")} · LV.${escapeHtml(String(c.level))}${c.level_name ? " " + escapeHtml(c.level_name) : ""}</div></td>
      <td><span class="rd-cp rd-cp-${escapeAttr(c.status || "")}">${stLabel[c.status] || escapeHtml(c.status || "")}</span></td>
      <td class="rd-gray">${won(c.deposit)}</td><td>${won(c.sell)}</td>
      <td>${escapeHtml((c.use_start_date || "-") + " ~ " + (c.use_end_date || "-"))}</td>
      <td>${c.used_at ? rsvFmtDT(c.used_at) : c.cancelled_at ? `<span class="rd-gray">${rsvFmtDT(c.cancelled_at)}</span>` : "—"}</td>
    </tr>`).join("");
  // 결제·환불 내역 — 객실 줄 + 티켓 줄(상품·레벨별)
  const items = Array.isArray(rec.pkg_items) ? rec.pkg_items : [];
  const roomDep = Math.max(0, (rec.amount_deposit || 0) - items.reduce((s, x) => s + (Number(x.unit_deposit) || 0) * (Number(x.qty) || 0), 0));
  const payRows = `<tr><td class="rd-left"><b>객실</b> · ${escapeHtml(rec.room_name || "")} (${rec.nights || 0}박)</td><td>1개</td><td class="rd-gray">${won(roomDep)}</td><td>${won(rec.pkg_room_sell)}</td></tr>`
    + items.map((x) => `<tr><td class="rd-left"><b>티켓</b> · ${escapeHtml(x.product_name || "")} · LV.${escapeHtml(String(x.level))}</td><td>${x.qty}장</td><td class="rd-gray">${won((Number(x.unit_deposit) || 0) * x.qty)}</td><td>${won((Number(x.unit_sell) || 0) * x.qty)}</td></tr>`).join("");
  const cancelledNow = ["CANCELLED", "NOSHOW"].includes(statusAdmin);
  const blockReason = cancelledNow ? "이미 취소된 예약입니다." : used ? "사용한 티켓이 있어 취소할 수 없습니다. (하이원도 사용된 쿠폰이 있으면 객실 취소를 받지 않습니다)" : "";
  return {
    coupons: `
    <div class="card rd-sec">
      <div class="rd-sec-title">발급 쿠폰 <span class="rd-hint">${cps.length}매 · 티켓 사용 상태 <b>${escapeHtml(useState)}</b></span><span class="rd-chip-warn">입금가 = 원가(어드민 전용)</span></div>
      <table class="rsv-table rd-cpt"><thead><tr><th>쿠폰번호</th><th>쿠폰명 · 레벨</th><th>상태</th><th>입금가</th><th>판매가</th><th>사용기간</th><th>사용/취소일시</th></tr></thead>
        <tbody>${cpRows || `<tr><td colspan="7" class="muted">쿠폰 없음</td></tr>`}</tbody></table>
    </div>
`,
    pay: `
    <div class="card rd-sec">
      <div class="rd-sec-title">결제 · 환불 내역</div>
      <table class="rsv-table rd-cpt"><thead><tr><th>상품</th><th>수량</th><th>입금가 합</th><th>판매가 합</th></tr></thead>
        <tbody>${payRows}
          <tr class="rd-total"><td class="rd-left">총 결제금액</td><td></td><td class="rd-gray">${won(rec.amount_deposit)}</td><td>${won(rec.amount_sell)}</td></tr>
          ${cancelledNow ? `<tr class="rd-total"><td class="rd-left">환불 금액</td><td></td><td></td><td>${won(rec.refund_amount || 0)}</td></tr>` : ""}
        </tbody></table>
      <div class="rd-note">결제수단 · 신용카드 (목업)</div>
    </div>
`,
    cancel: `
    <div class="card rd-sec">
      <div class="rd-sec-title">관리자 취소</div>
      <p class="rd-desc">패키지는 <b>전체로만 취소</b>합니다(부분취소 없음). 티켓을 1장이라도 사용하면 취소할 수 없습니다. 취소하면 <b>미사용 쿠폰도 모두 취소</b>되고, 환불은 숙소 취소 규정(하이원 기준)을 따릅니다.</p>
      ${blockReason ? `<div class="rd-block">${escapeHtml(blockReason)}</div>` : `<button type="button" class="btn rd-cancel-btn js-rd-cancel">패키지 전체 취소</button>`}
    </div>
`,
  };
}

/** S10-B 투숙자 수정 (관리자) — 이름·이메일·연락처·국적 · 확인 팝업 후 저장 · PMS 연동 예약은 API 12(투숙객 변경)로 반영 [프로토타입: 이력만] */
const ADMIN_NAT_LIST = ["Korea", "China", "Japan", "United States", "Taiwan", "Hong Kong", "Singapore", "Thailand", "Vietnam", "Philippines", "Malaysia", "Indonesia", "Australia", "France", "Czech Republic", "Other"];
const ADMIN_CC_LIST = ["+82", "+86", "+81", "+886", "+852", "+65", "+66", "+84", "+63", "+60", "+62", "+1", "+44", "+61", "+33"];
function openAdminGuestEdit(main, code) {
  const ctx = findReservation(code); if (!ctx) return;
  const g = Object.assign({}, ctx.rec.guest || {});
  const nats = ADMIN_NAT_LIST.includes(g.nationality) || !g.nationality ? ADMIN_NAT_LIST : [g.nationality].concat(ADMIN_NAT_LIST);
  const ccs = ADMIN_CC_LIST.includes(g.phoneCc) || !g.phoneCc ? ADMIN_CC_LIST : [g.phoneCc].concat(ADMIN_CC_LIST);
  const w = document.createElement("div");
  w.className = "rsv-modal-back";
  w.innerHTML = `<div class="acf" role="dialog" aria-modal="true" style="max-width:560px">
    <div class="acf-h">투숙자 수정</div>
    <div class="acf-d">여권 표기와 같게 영문으로 입력합니다.${ctx.rec.source_mode !== "MANUAL" ? " PMS 연동 예약은 이름·연락처·국적이 하이원 PMS에 반영됩니다(API 12)." : ""}</div>
    <div class="agf">
      <label><span>영문 이름 (First) *</span><input id="ag_first" value="${escapeAttr(g.firstName || "")}"></label>
      <label><span>미들네임</span><input id="ag_mid" value="${escapeAttr(g.middleName || "")}"></label>
      <label><span>영문 성 (Last) *</span><input id="ag_last" value="${escapeAttr(g.lastName || "")}"></label>
      <label><span>이메일 *</span><input id="ag_email" value="${escapeAttr(g.email || "")}"></label>
      <label><span>국가번호</span><select id="ag_cc">${ccs.map((c) => `<option ${c === (g.phoneCc || "+82") ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}</select></label>
      <label><span>휴대폰</span><input id="ag_phone" value="${escapeAttr(g.phone || "")}"></label>
      <label><span>국적</span><select id="ag_nat">${nats.map((n) => `<option ${n === g.nationality ? "selected" : ""}>${escapeHtml(n)}</option>`).join("")}</select></label>
    </div>
    <p class="agf-err" id="ag_err"></p>
    <div class="acf-f"><button type="button" class="btn" data-ag-no>닫기</button><button type="button" class="btn btn-primary" data-ag-ok>저장</button></div>
  </div>`;
  document.body.appendChild(w);
  const close = () => w.remove();
  w.querySelector("[data-ag-no]").addEventListener("click", close);
  w.addEventListener("click", (e) => { if (e.target === w) close(); });
  w.querySelector("[data-ag-ok]").addEventListener("click", async () => {
    const v = (id) => String(w.querySelector(id).value || "").trim();
    const next = { firstName: v("#ag_first").toUpperCase(), middleName: v("#ag_mid").toUpperCase(), lastName: v("#ag_last").toUpperCase(), email: v("#ag_email"), phoneCc: v("#ag_cc"), phone: v("#ag_phone"), nationality: v("#ag_nat") };
    const err = !next.firstName || !next.lastName ? "영문 이름과 성을 입력하세요." : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email) ? "올바른 이메일을 입력하세요." : "";
    if (err) { w.querySelector("#ag_err").textContent = err; return; }
    const lab = { firstName: "이름", middleName: "미들네임", lastName: "성", email: "이메일", phoneCc: "국가번호", phone: "휴대폰", nationality: "국적" };
    const rows = Object.keys(lab).filter((k) => String(g[k] || "") !== next[k]).map((k) => [lab[k], g[k] || "-", next[k] || "-"]);
    if (!rows.length) { w.querySelector("#ag_err").textContent = "바뀐 내용이 없습니다."; return; }
    const pms = ctx.rec.source_mode !== "MANUAL";
    if (!(await adminConfirm({ title: "투숙자 정보를 변경하시겠습니까?", rows, note: pms ? "저장하면 하이원 PMS에 투숙자 정보가 반영됩니다(API 12 · 프로토타입은 이력만). 고객에게 변경 안내 메일이 발송됩니다(목업)." : "고객에게 변경 안내 메일이 발송됩니다(목업).", okText: "저장" }))) return;
    updateReservation(code, { guest: Object.assign({}, ctx.rec.guest || {}, next) }, { dt: rsvNowIso(), type: "투숙자 정보 변경", detail: rows.map((r) => `${r[0]} ${r[1]} → ${r[2]}`).join(" · ") + (pms ? " · PMS 반영(API 12)" : ""), by: "admin" });
    close();
    renderReservationDetail(main, code);
  });
}

/** 취소 정책 계단 (라이브 '취소 정책 대조' 형식) — 체크인 N일 전 · 위약금율
 *  PMS_API9 = 하이원 해외(EXT) 규정 예시값(2026-08-06 확인) · FREE_N_DAYS = 체크인 N일 전 00:00부터 100% · NON_REFUNDABLE = 100% */
function cxlPolicySteps(type, nDays) {
  if (type === "PMS_API9") return { src: "api9", srcLabel: "PMS 위약 규정 (API 9 · 해외 EXT)", steps: [["D-4 이상", 0], ["D-3", 100], ["D-2", 100], ["D-1", 100], ["당일", 100], ["노쇼", 100]], raw: ["4일전: 0% 위약금", "3일전: 100% 위약금", "2일전: 100% 위약금", "1일전: 100% 위약금", "당일 24시 이전: 100% 위약금", "당일 24시 이후(NO SHOW): 100% 위약금"] };
  if (type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const N = Math.max(0, parseInt(nDays, 10) || 0);
    const steps = [[`D-${N + 1} 이상`, 0]];
    if (N >= 4) steps.push([`D-${N} ~ D-1`, 100]); else for (let i = N; i >= 1; i--) steps.push([`D-${i}`, 100]);
    steps.push(["당일", 100], ["노쇼", 100]);
    return { src: "admin", srcLabel: `상품 취소 정책 (체크인 ${N}일 전 무료취소)`, steps, raw: [`${N + 1}일전까지: 0% 위약금 (무료취소)`, `${N}일전 00:00부터: 100% 위약금`, "당일 24시 이후(NO SHOW): 100% 위약금"] };
  }
  return { src: "admin", srcLabel: "상품 취소 정책 (취소 및 환불불가)", steps: [["예약 직후부터", 100], ["노쇼", 100]], raw: ["예약 직후부터 100% 위약금"] };
}
/** 오늘이 계단 몇 번째 줄인지 */
function cxlStepIndex(pol, type, nDays, checkin) {
  const today = rsvTodayYmd();
  const d = Math.round((new Date(checkin + "T00:00:00") - new Date(today + "T00:00:00")) / 86400000);
  const last = pol.steps.length - 1;
  if (d < 0) return { idx: last, d };
  if (d === 0) return { idx: last - 1, d };
  if (type === "PMS_API9") return { idx: d >= 4 ? 0 : 4 - d, d };
  if (type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const N = Math.max(0, parseInt(nDays, 10) || 0);
    if (d > N) return { idx: 0, d };
    return { idx: N >= 4 ? 1 : 1 + (N - d), d };
  }
  return { idx: 0, d };
}
function cxlStepsTable(pol, hi) {
  return `<table class="rd-cxl-t"><thead><tr><th>체크인 N일 전</th><th>위약금율</th></tr></thead><tbody>${pol.steps.map((s, i) => `<tr class="${i === hi ? "on" : ""}"><td>${escapeHtml(s[0])}${i === hi ? ' <span class="rd-now">오늘</span>' : ""}</td><td><b>${s[1]}%</b></td></tr>`).join("")}</tbody></table>
    <div class="rd-cxl-raw">${pol.raw.map((x) => escapeHtml(x)).join("<br>")}</div>`;
}
/** S10-B 취소 정책 대조 — 왼쪽 = 예약할 때 동결된 정책 / 오른쪽 = 지금 상품 설정 (개발사 혼선 방지 · PO 11-26) */
function rsvCancelPolicyHtml(rec) {
  const fz = cxlPolicySteps(rec.cancel_policy_type, rec.cancel_free_days_before);
  const pos = cxlStepIndex(fz, rec.cancel_policy_type, rec.cancel_free_days_before, rec.checkin);
  const isPkg = rec.product_type === PRODUCT_TYPE.PACKAGE;
  const prod = loadProducts().find((p) => p.id === rec.product_id);
  let right;
  if (!prod) right = `<div class="rd-note">상품을 찾을 수 없습니다(삭제된 상품).</div>`;
  else if (prod.pms_linked && !prod.admin_cancel_override && prod.cancel_policy_type === "PMS_API9") right = `<div class="rd-note">이 상품에 Admin 취소 정책 없음 — PMS 규정(API 9)을 그대로 따름. (admin_disabled)</div>`;
  else {
    const cur = cxlPolicySteps(prod.cancel_policy_type, prod.cancel_free_days_before);
    const same = prod.cancel_policy_type === rec.cancel_policy_type && String(prod.cancel_free_days_before ?? "") === String(rec.cancel_free_days_before ?? "");
    right = `<div class="rd-cxl-kv"><span>정책 출처</span><b>${escapeHtml(cur.srcLabel)}</b></div>
      <div class="rd-cxl-kv"><span>주문 동결과 비교</span><b class="${same ? "rd-green" : "rd-red"}">${same ? "같음" : "다름 — 이 예약은 왼쪽(동결) 정책으로 처리"}</b></div>
      ${cxlStepsTable(cur, -1)}`;
  }
  return `
    <div class="card rd-sec">
      <div class="rd-sec-title">취소 정책 대조 <span class="rd-hint">예약할 때 정책이 동결됩니다. 상품 정책을 나중에 바꿔도 이 예약에는 적용되지 않습니다.</span></div>
      <div class="rd-cxl">
        <div class="rd-cxl-box">
          <div class="rd-cxl-h">취소 정책 (주문 동결)</div>
          <div class="rd-cxl-kv"><span>정책 출처</span><b>${escapeHtml(fz.src)} · ${escapeHtml(fz.srcLabel)}</b></div>
          <div class="rd-cxl-kv"><span>동결 시각</span><b>${rsvFmtDT(rec.created_at)}</b></div>
          <div class="rd-cxl-kv"><span>KST 오늘</span><b>${rsvTodayYmd()} · ${pos.d >= 0 ? "D-" + pos.d : "체크인 " + (-pos.d) + "일 지남"}</b></div>
          <div class="rd-cxl-kv"><span>체크인</span><b>${escapeHtml(rec.checkin || "-")}</b></div>
          ${cxlStepsTable(fz, pos.idx)}
        </div>
        <div class="rd-cxl-box">
          <div class="rd-cxl-h">취소 정책 (현재 Admin 상품)</div>
          <div class="rd-sub" style="margin-bottom:8px">지금 상품 설정 · 확인용이며 이 예약의 동결 정책을 바꾸지 않습니다.</div>
          ${right}
        </div>
      </div>
      ${isPkg ? `<div class="rd-note">패키지: 위 숙소 규정을 패키지 전체(숙소 + 티켓)에 적용 · 티켓을 1장이라도 사용하면 취소 불가 · 취소하면 미사용 쿠폰 전부 취소</div>` : ""}
    </div>`;
}

/** S10-B 예약 상세 */
function renderReservationDetail(main, code) {
  const ctx = findReservation(code);
  if (!ctx) { renderComingSoon(main, "예약을 찾을 수 없습니다.", false); return; }
  const rec = ctx.rec;
  const rooms = (rec.pax && rec.pax.rooms) || [];
  const adults = rooms.reduce((s, x) => s + (x.adults || 0), 0);
  const children = rooms.reduce((s, x) => s + (x.children || 0), 0);
  const statusAdmin = rec.status_admin || frontToAdminStatus(rec.status);
  const g = rec.guest || {};
  const name = rsvGuestName(g);
  const phone = g.phone ? ((g.phoneCc ? g.phoneCc + " " : "") + g.phone) : "-";
  const deposit = rec.amount_deposit;
  const sell = rec.amount_sell || 0;
  const margin = (deposit != null) ? (sell - deposit) : null;
  const won = (n) => Number(n || 0).toLocaleString() + "원";

  const isManualPending = rec.source_mode === "MANUAL" && statusAdmin === "PENDING";
  const canCancelBtn = ["PENDING", "CONFIRMED", "CANCEL_REQ", "FAILED"].includes(statusAdmin);
  const actions = [];
  if (isManualPending) {
    actions.push(`<button type="button" class="btn btn-primary btn-sm js-rd-confirm">예약 확정</button>`);
    actions.push(`<button type="button" class="btn btn-ghost btn-sm js-rd-reject" style="color:#dc2626">예약 거절</button>`);
  }
  if (statusAdmin === "CONFIRMED") actions.push(`<button type="button" class="btn btn-ghost btn-sm js-rd-email" title="확정 이메일을 못 받은 고객에게 재발송">✉ 확정이메일 발송</button>`);
  if (canCancelBtn && rec.product_type !== PRODUCT_TYPE.PACKAGE) actions.push(`<button type="button" class="btn btn-sm js-rd-cancel" style="background:#dc2626;color:#fff;border-color:#dc2626">취소하기</button>`);

  const statusOrder = ["PENDING", "CONFIRMED", "FAILED", "CANCEL_REQ", "CANCELLED", "NOSHOW"];
  const statusSel = statusOrder.map((s) => `<option value="${s}" ${statusAdmin === s ? "selected" : ""}>${RESV_STATUS_LABEL[s]}</option>`).join("");

  const hist = Array.isArray(rec.history) && rec.history.length
    ? rec.history
    : [{ dt: rec.created_at, type: "예약 생성", detail: rec.source_mode === "MANUAL" ? "수기 상품 예약 접수(확정대기)" : "프런트 예약 접수", by: "고객" }];
  const histRows = hist.map((h) => `<tr><td style="color:#888;white-space:nowrap">${rsvFmtDT(h.dt)}</td><td style="white-space:nowrap">${escapeHtml(h.type || "")}</td><td>${escapeHtml(h.detail || "")}</td><td style="white-space:nowrap">${escapeHtml(h.by || "SYSTEM")}</td></tr>`).join("");

  const isPkg = rec.product_type === PRODUCT_TYPE.PACKAGE;
  const kv = (k, v) => `<div><span>${escapeHtml(k)}</span><b>${v}</b></div>`;
  const pkgQty = Array.isArray(rec.pkg_items) ? rec.pkg_items.reduce((s, x) => s + (Number(x.qty) || 0), 0) : 0;
  const cancelled = ["CANCELLED", "NOSHOW"].includes(statusAdmin);
  const cc = computeCancel(rec, statusAdmin);
  const pkgUsedAny = isPkg && pkgCouponsOf(code).some((c) => c.status === "USED");
  // 처리 이력 = 예약 이력 + 하이원 처리(API) — 시간 역순
  const pkgLog = isPkg && Array.isArray(rec.pkg_api_log) ? rec.pkg_api_log.map((h) => ({ dt: h.dt, type: h.api, detail: h.detail, by: "하이원", ok: h.ok })) : [];
  const allHist = hist.concat(pkgLog).sort((a, b) => String(b.dt || "").localeCompare(String(a.dt || "")));
  const histHtml = allHist.map((h) => `<tr class="${h.ok === false ? "rd-h-fail" : ""}"><td class="rd-h-dt">${rsvFmtDT(h.dt)}</td><td><span class="rd-h-tag ${h.by === "하이원" ? "hi" : h.by === "admin" ? "ad" : ""}">${escapeHtml(h.by === "admin" ? "관리자" : h.by || "SYSTEM")}</span></td><td class="rd-h-type">${escapeHtml(h.type || "")}${h.ok === false ? ' <b class="rd-red">실패</b>' : ""}</td><td>${escapeHtml(h.detail || "")}</td></tr>`).join("");

  const pkgParts = pkgResvParts(rec, code, statusAdmin);
  const memoHtml = `
    <div class="card rd-sec">
      <div class="rd-sec-title">관리자 전용</div>
      <label class="hf-field"><span>관리자 메모 (고객 미노출)</span>
        <textarea id="rd_memo" style="min-height:60px" placeholder="내부 메모입니다. 고객에게 노출되지 않습니다.">${escapeHtml(rec.admin_memo || "")}</textarea>
      </label>
      <button type="button" class="btn btn-ghost btn-sm js-rd-memo" style="margin-top:6px">메모 저장</button>
    </div>
  `;
  const sumHtml = `
    <div class="card rd-sec">
      <div class="rd-sec-title">결제 · 취소 <span class="rd-hint">요약 — 라이브의 위약금 이중 계산(API 9·10)·결제 진행 정보는 결제 시스템 값이라 프로토타입은 요약만 표시</span></div>
      <div class="rd-sum4">
        <div><span>결제 금액</span><b>${won(sell)}</b></div>
        <div><span>취소 기준</span><b class="rd-sm">${escapeHtml(rec.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS ? `체크인 ${rec.cancel_free_days_before}일 전까지 무료 (${rsvAddDaysYmd(rec.checkin, -(Number(rec.cancel_free_days_before) || 0) - 1)} 23:59)` : "환불불가")}</b></div>
        ${cancelled
          ? `<div><span>위약금</span><b class="rd-red">${won(rec.penalty_amount != null ? rec.penalty_amount : (statusAdmin === "NOSHOW" ? sell : 0))}</b></div><div><span>환불 금액</span><b>${won(rec.refund_amount != null ? rec.refund_amount : 0)}</b></div>`
          : pkgUsedAny
            ? `<div><span>지금 취소</span><b class="rd-red rd-sm">취소 불가 — 사용한 티켓 있음</b></div><div><span>환불 예정 금액</span><b>—</b></div>`
            : `<div><span>지금 취소 시 위약금</span><b class="${cc.penalty ? "rd-red" : ""}">${won(cc.penalty)}</b></div><div><span>환불 예정 금액</span><b>${won(cc.refund)}</b></div>`}
      </div>
      ${!cancelled ? `<div class="rd-note">${escapeHtml(pkgUsedAny ? "패키지는 티켓을 1장이라도 사용하면 취소할 수 없습니다." : cc.section)}</div>` : ""}
    </div>

  `;
  main.innerHTML = `
    <div class="rd-breadcrumb"><a href="#/reservations">예약 목록</a> › ${escapeHtml(code)}</div>
    <div class="rd-head">
      <div>
        <div class="rd-head-badges">
          <span class="rd-no">${escapeHtml(code)}</span>
          ${rsvModeBadge(rec.source_mode || "PMS")}
          ${isPkg ? `<span class="rsv-badge rsv-type-pkg">패키지</span>` : `<span class="rsv-badge rsv-type-room">룸온리</span>`}
          ${rsvStatusBadge(statusAdmin)}
          ${ctx.isReal ? "" : `<span class="rsv-demo">데모</span>`}
        </div>
        <div class="rd-meta">예약일시 ${rsvFmtDT(rec.created_at)}${rec.cancelled_at ? ` · 취소일시 ${rsvFmtDT(rec.cancelled_at)}` : ""} · 예약 상태는 시스템이 바꿉니다(직접 수정 불가)</div>
      </div>
      <div class="rd-actions">${actions.join("")}</div>
    </div>

    <div class="rd-cols">
      <div class="card rd-sec">
        <div class="rd-sec-title">예약 기본 정보</div>
        <div class="rd-kv">
          ${kv("상품명", `${escapeHtml(rec.product_name || "-")}${isPkg ? ` <span class="rsv-tk">티켓 ${pkgQty}장</span>` : ""}`)}
          ${kv("숙소", escapeHtml(rec.place_name || "-"))}
          ${kv("객실유형", escapeHtml(rec.room_name || "-"))}
          ${kv("RSV ID", escapeHtml(rec.pms_rsv_id || "-"))}
          ${kv("체크인", escapeHtml(rec.checkin || "-"))}
          ${kv("체크아웃", escapeHtml(rec.checkout || "-"))}
          ${kv("박수 / 객실수", `${rec.nights || 0} / ${rooms.length || 1}`)}
          ${kv("성인 / 아동", `${adults} / ${children}`)}
        </div>
      </div>
      <div class="card rd-sec">
        <div class="rd-sec-title">예약자 정보 <span class="rd-hint">예약자 = 투숙자</span></div>
        <div class="rd-kv">
          ${kv("성명", escapeHtml(name))}
          ${kv("이메일", escapeHtml(g.email || rec.member_email || "-"))}
          ${kv("연락처", escapeHtml(phone))}
        </div>
      </div>
    </div>

    <div class="rd-cols">
      <div class="card rd-sec">
        <div class="rd-sec-title rd-sec-title-btn"><span>투숙자 정보</span>${cancelled ? "" : `<button type="button" class="btn btn-sm js-rd-guest">투숙자 수정</button>`}</div>
        <div class="rd-kv">
          ${kv("성명", escapeHtml(name))}
          ${kv("이메일", escapeHtml(g.email || "-"))}
          ${kv("연락처", escapeHtml(phone))}
          ${kv("국적", escapeHtml(g.nationality || "-"))}
          ${kv("여권번호", escapeHtml(g.passport || "-"))}
          ${kv("특이사항", escapeHtml(g.request || rec.request || "-"))}
        </div>
      </div>
      <div class="card rd-sec">
        <div class="rd-sec-title rd-sec-title-btn"><span>요금 정보</span>${!isPkg ? `<button type="button" class="btn btn-ghost btn-sm js-rd-partial" style="color:#dc2626">부분취소</button>` : ""}</div>
        <div class="rd-kv rd-kv-1">
          ${kv("판매가", `<span class="rd-big">${won(sell)}</span>`)}
          ${isPkg ? kv("　숙소 / 티켓", `${won(rec.pkg_room_sell)} / ${won(rec.pkg_ticket_sell)}`) : ""}
          ${deposit != null ? kv("입금가 (관리자)", `<span style="color:#6d28d9">${won(deposit)}</span>`) : ""}
          ${margin != null ? kv("마진", `<span style="color:#059669">${margin >= 0 ? "+" : ""}${Number(margin).toLocaleString()}원${deposit ? ` (${(margin / deposit * 100).toFixed(1)}%)` : ""}</span>`) : ""}
          ${kv("결제", `<span class="rd-pay ${cancelled ? "cx" : ""}">${cancelled ? (Number(rec.refund_amount || 0) > 0 ? "환불 완료" : "취소 (환불 없음)") : "결제 완료"} · 신용카드(목업)</span>`)}
        </div>
      </div>
    </div>

    ${isPkg ? pkgParts.coupons + sumHtml + rsvCancelPolicyHtml(rec) + pkgParts.pay + memoHtml + pkgParts.cancel : memoHtml + sumHtml + rsvCancelPolicyHtml(rec)}

    <div class="card rd-sec">
      <div class="rd-sec-title">처리 이력 <span class="rd-hint">${allHist.length}건${isPkg ? " · 하이원 = 하이원 쿠폰 등록·취소 처리(프로토타입은 실제 호출 없음)" : ""}</span></div>
      <table class="rsv-table rd-hist"><tbody>${histHtml}</tbody></table>
    </div>
  `;

  const reRender = () => renderReservationDetail(main, code);
  const applyStatus = (newAdmin, extraPatch, histText) => {
    const patch = Object.assign({ status_admin: newAdmin }, extraPatch || {});
    const front = adminToFrontStatus(newAdmin); if (front) patch.status = front;
    updateReservation(code, patch, { dt: rsvNowIso(), type: "상태변경", detail: histText || `${RESV_STATUS_LABEL[statusAdmin]} → ${RESV_STATUS_LABEL[newAdmin]}`, by: "admin" });
    reRender();
  };
  main.querySelector(".js-rd-apply")?.addEventListener("click", () => {
    const v = main.querySelector("#rd_status").value;
    if (v === statusAdmin) { alert("현재 상태와 동일합니다."); return; }
    // 예약상태 변경은 민감 작업 — 확인 알럿
    const ok = confirm(`예약 상태를 변경합니다.\n\n  ${RESV_STATUS_LABEL[statusAdmin]}  →  ${RESV_STATUS_LABEL[v]}\n\n정말 변경하시겠습니까? (변경 이력에 기록됩니다)`);
    if (!ok) { reRender(); return; } // 취소 시 드롭다운 원상복구
    applyStatus(v);
  });
  main.querySelector(".js-rd-confirm")?.addEventListener("click", () => { if (confirm("이 예약을 확정할까요?")) applyStatus("CONFIRMED", null, "수기 예약 확정 (관리자)"); });
  main.querySelector(".js-rd-reject")?.addEventListener("click", () => { if (confirm("예약을 거절할까요? (전액 환불 처리)")) applyStatus("CANCELLED", { refund_amount: sell, cancelled_at: rsvNowIso() }, "수기 예약 거절 → 취소완료(전액 환불)"); });
  main.querySelector(".js-rd-memo")?.addEventListener("click", () => {
    updateReservation(code, { admin_memo: main.querySelector("#rd_memo").value }, { dt: rsvNowIso(), type: "메모", detail: "관리자 메모 저장", by: "admin" });
    reRender();
  });
  main.querySelector(".js-rd-email")?.addEventListener("click", () => {
    const to = g.email || rec.member_email || "";
    if (!confirm(`확정 이메일을 재발송할까요?\n\n받는 사람: ${to || "(이메일 없음)"}`)) return;
    updateReservation(code, {}, { dt: rsvNowIso(), type: "이메일", detail: `확정 이메일 재발송 (관리자) → ${to}`, by: "admin" });
    alert("확정 이메일을 발송했습니다.\n(프로토타입 목업 — 실제 발송·문구는 이메일 템플릿 관리 단계에서 고도화 예정)");
    reRender();
  });
  main.querySelector(".js-rd-cancel")?.addEventListener("click", () => openReservationCancelModal(main, code));
  main.querySelector(".js-rd-guest")?.addEventListener("click", () => openAdminGuestEdit(main, code));
  main.querySelector(".js-rd-partial")?.addEventListener("click", () => alert("부분취소(PG 부분 환불)는 다음 단계 S10-C에서 제공됩니다."));
}

/* ═══════════════════════════════════════════════════════════════
   S15 티켓 주문 목록 / S15-B 주문 상세 (예약관리 · 티켓 예약)
   데이터: high1_ticket_orders_v1 + high1_coupons_v1 (프런트가 생성)
   동기화: 프런트 구매→어드민 조회 / 어드민 관리자 부분취소→프런트 재진입 반영
   ═══════════════════════════════════════════════════════════════ */
const TK_NAT = {
  KR: { ko: "대한민국", en: "Korea", dial: "+82" }, CN: { ko: "중국", en: "China", dial: "+86" },
  JP: { ko: "일본", en: "Japan", dial: "+81" }, US: { ko: "미국", en: "USA", dial: "+1" },
  TW: { ko: "대만", en: "Taiwan", dial: "+886" }, HK: { ko: "홍콩", en: "Hong Kong", dial: "+852" },
  SG: { ko: "싱가포르", en: "Singapore", dial: "+65" }, TH: { ko: "태국", en: "Thailand", dial: "+66" },
  VN: { ko: "베트남", en: "Vietnam", dial: "+84" }, MY: { ko: "말레이시아", en: "Malaysia", dial: "+60" },
  ID: { ko: "인도네시아", en: "Indonesia", dial: "+62" }, PH: { ko: "필리핀", en: "Philippines", dial: "+63" },
};
function tkNatInfo(v) {
  if (!v) return null;
  const key = String(v).trim().toUpperCase();
  if (TK_NAT[key]) return TK_NAT[key];
  const hit = Object.values(TK_NAT).find((n) => n.ko === v || n.en.toLowerCase() === String(v).toLowerCase());
  return hit || null;
}
function tkTodayYmd() { const d = new Date(); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; }
/** 주문의 사용상태 집계 (취소 제외 활성 쿠폰 기준) — 미사용 / 일부사용 / 사용완료 / — */
function tkUsageStatus(couponsOf) {
  const active = couponsOf.filter((c) => c.status !== "CANCELLED");
  if (!active.length) return "—";
  const used = active.filter((c) => c.status === "USED").length;
  if (used === 0) return "미사용";
  if (used === active.length) return "사용완료";
  return "일부사용";
}
const TK_ORD_CLS = { "결제완료": "tk-ost-paid", "부분취소": "tk-ost-part", "취소완료": "tk-ost-cx" };
const TK_USE_CLS = { "미사용": "tk-ust-un", "일부사용": "tk-ust-part", "사용완료": "tk-ust-done", "—": "tk-ust-none" };

let _tkOrdFilter = { view: "all", from: "", to: "", status: "", usage: "", q: "" };

function renderTicketOrderList(main, view) {
  if (_tkOrdFilter.view !== view) _tkOrdFilter = { view, from: "", to: "", status: "", usage: "", q: "" };
  const f = _tkOrdFilter;
  const cancelledView = view === "cancelled";
  const orders = loadTicketOrders();
  const coupons = loadTicketCoupons();
  const won = (n) => Number(n || 0).toLocaleString() + "원";

  const rows = orders.map((o) => {
    const cps = coupons.filter((c) => c.order_no === o.order_no);
    const first = (o.items && o.items[0]) || {};
    const nMore = (o.items ? o.items.length : 0) - 1;
    const rep = (first.product_name || "티켓 주문") + (nMore > 0 ? ` 외 ${nMore}종` : "");
    const nat = tkNatInfo(o.buyer && o.buyer.nationality);
    return {
      order_no: o.order_no || "-",
      buyerName: (o.buyer && o.buyer.name) || "-",
      country: nat ? nat.ko : ((o.buyer && o.buyer.nationality) || "-"),
      phone: (o.buyer && o.buyer.phone) || "-",
      rep, qty: cps.length,
      total: o.total || 0, refund: o.refund_amount || 0,
      ordStatus: o.status || "결제완료",
      useStatus: tkUsageStatus(cps),
      created_at: o.created_at || "", cancelled_at: o.cancelled_at || "",
      demo: !!o.demo,
    };
  }).sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));

  let list = rows;
  if (cancelledView) list = list.filter((r) => r.ordStatus === "부분취소" || r.ordStatus === "취소완료");

  const inRange = (v, from, to) => { if (!v) return false; if (from && v < from) return false; if (to && v > to) return false; return true; };
  list = list.filter((r) => {
    if (f.status && r.ordStatus !== f.status) return false;
    if (f.usage && r.useStatus !== f.usage) return false;
    if (f.q) { const q = f.q.toLowerCase(); if (!(`${r.order_no} ${r.buyerName} ${r.phone}`.toLowerCase().includes(q))) return false; }
    const base = (cancelledView ? (r.cancelled_at || "") : (r.created_at || "")).slice(0, 10);
    if (f.from || f.to) { if (!inRange(base, f.from, f.to)) return false; }
    return true;
  });

  const ordBadge = (s) => `<span class="tk-ost ${TK_ORD_CLS[s] || ""}">${s}</span>`;
  const useBadge = (s) => `<span class="tk-ust ${TK_USE_CLS[s] || ""}">${s}</span>`;
  const statusOpts = ["", "결제완료", "부분취소", "취소완료"].map((s) => `<option value="${s}" ${f.status === s ? "selected" : ""}>${s === "" ? "전체 주문상태" : s}</option>`).join("");
  const usageOpts = ["", "미사용", "일부사용", "사용완료"].map((s) => `<option value="${s}" ${f.usage === s ? "selected" : ""}>${s === "" ? "전체 사용상태" : s}</option>`).join("");

  const cxHead = cancelledView ? `<th style="width:112px">취소일시</th><th style="width:88px">환불금액</th>` : `<th style="width:120px">주문일시</th>`;
  const rowsHtml = list.length ? list.map((r) => {
    const cxCols = cancelledView
      ? `<td class="rsv-td-r">${r.cancelled_at ? rsvFmtDT(r.cancelled_at) : "—"}</td><td class="rsv-td-r">${r.refund ? won(r.refund) : "—"}</td>`
      : `<td class="rsv-td-r" style="color:#888">${rsvFmtDT(r.created_at)}</td>`;
    return `<tr>
      <td class="rsv-td-code">${escapeHtml(r.order_no)}${r.demo ? ` <span class="rsv-demo" title="데모 데이터">데모</span>` : ""}</td>
      <td>${escapeHtml(r.buyerName)}<div style="font-size:11px;color:#999">${escapeHtml(r.country)}</div></td>
      <td class="rsv-td-c">${escapeHtml(r.phone)}</td>
      <td>${escapeHtml(r.rep)}</td>
      <td class="rsv-td-c">${r.qty}매</td>
      <td>${ordBadge(r.ordStatus)}</td>
      <td class="rsv-td-c">${useBadge(r.useStatus)}</td>
      ${cxCols}
      <td class="rsv-td-r">${won(r.total)}</td>
      <td class="rsv-td-c"><button type="button" class="btn btn-ghost btn-sm js-tko-detail" data-no="${escapeAttr(r.order_no)}">상세</button></td>
    </tr>`;
  }).join("") : `<tr><td colspan="${cancelledView ? 10 : 9}" class="empty" style="padding:24px">조회 조건에 맞는 티켓 주문이 없습니다. (프런트에서 티켓을 구매하면 표시됩니다)</td></tr>`;

  const partCnt = rows.filter((r) => r.ordStatus === "부분취소").length;

  main.innerHTML = `
    <h2 class="page-title">${cancelledView ? "티켓 취소 목록" : "티켓 주문 목록"} <span class="badge" style="background:#ede9fe;color:#6d28d9">예약관리 · S15</span></h2>
    <p class="page-desc">${cancelledView
      ? "부분취소·취소완료 주문 전용 뷰. 취소일 기준 조회 · 환불금액 표시."
      : "프런트에서 접수된 티켓 주문을 조회합니다. 행 클릭 → 주문 상세(발급 쿠폰·관리자 부분취소)."} 저장소(읽기): <code>${STORAGE_TICKET_ORDERS}</code></p>

    <div class="rsv-filter card">
      <div class="rsv-filter-row">
        <span class="rsv-flabel">${cancelledView ? "취소일" : "주문일"}</span>
        <input class="input rsv-date" type="date" id="tkf-from" value="${f.from}">
        <span class="rsv-sep">~</span>
        <input class="input rsv-date" type="date" id="tkf-to" value="${f.to}">
        <span class="rsv-flabel" style="margin-left:10px">주문상태</span>
        <select class="input rsv-sel" id="tkf-status">${statusOpts}</select>
        <span class="rsv-flabel" style="margin-left:10px">사용상태</span>
        <select class="input rsv-sel" id="tkf-usage">${usageOpts}</select>
      </div>
      <div class="rsv-filter-row">
        <span class="rsv-flabel">통합검색</span>
        <input class="input" style="width:230px" type="text" id="tkf-q" value="${escapeAttr(f.q)}" placeholder="주문번호 · 구매자명 · 연락처">
        <button type="button" class="btn btn-primary btn-sm js-tko-search" style="margin-left:8px">검색</button>
        <button type="button" class="btn btn-ghost btn-sm js-tko-reset">초기화</button>
      </div>
    </div>

    <div class="rsv-meta">
      총 <strong>${list.length}</strong>건
      ${partCnt ? `<span class="rsv-pill rsv-pill-amber">부분취소 ${partCnt}건</span>` : ""}
    </div>

    <div class="card" style="padding:0;overflow-x:auto">
      <table class="rsv-table">
        <thead><tr>
          <th style="width:150px">주문번호</th>
          <th style="width:110px">구매자</th>
          <th style="width:120px">연락처</th>
          <th>대표상품</th>
          <th style="width:64px">발급매수</th>
          <th style="width:82px">주문상태</th>
          <th style="width:82px">사용상태</th>
          ${cxHead}
          <th style="width:96px">결제금액</th>
          <th style="width:56px">상세</th>
        </tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>`;

  const commit = () => {
    f.from = main.querySelector("#tkf-from").value;
    f.to = main.querySelector("#tkf-to").value;
    f.status = main.querySelector("#tkf-status").value;
    f.usage = main.querySelector("#tkf-usage").value;
    f.q = main.querySelector("#tkf-q").value.trim();
    renderTicketOrderList(main, view);
  };
  main.querySelector(".js-tko-search").addEventListener("click", commit);
  main.querySelector("#tkf-q").addEventListener("keydown", (e) => { if (e.key === "Enter") commit(); });
  main.querySelector(".js-tko-reset").addEventListener("click", () => { _tkOrdFilter = { view, from: "", to: "", status: "", usage: "", q: "" }; renderTicketOrderList(main, view); });
  main.querySelectorAll(".js-tko-detail").forEach((b) => b.addEventListener("click", () => navigate("ticket-orders/" + encodeURIComponent(b.getAttribute("data-no")))));
}

/** S15-B 티켓 주문 상세 */
function renderTicketOrderDetail(main, orderNo) {
  const orders = loadTicketOrders();
  const o = orders.find((x) => x.order_no === orderNo);
  if (!o) { renderComingSoon(main, "주문을 찾을 수 없습니다.", false); return; }
  const coupons = loadTicketCoupons();
  const ocs = coupons.filter((c) => c.order_no === orderNo);
  const won = (n) => Number(n || 0).toLocaleString() + "원";
  const today = tkTodayYmd();
  const reRender = () => renderTicketOrderDetail(main, orderNo);

  const anyCancelled = ocs.some((c) => c.status === "CANCELLED");
  const allCancelled = ocs.length > 0 && ocs.every((c) => c.status === "CANCELLED");
  const ordStatus = o.status || "결제완료";
  const useStatus = tkUsageStatus(ocs);
  const cpLabel = (s) => ({ SOLD: "미사용", USED: "사용완료", CANCELLED: "취소" }[s] || s);
  const cpCls = (s) => ({ SOLD: "tk-cp-sold", USED: "tk-cp-used", CANCELLED: "tk-cp-cx" }[s] || "");

  // 구매자
  const buyer = o.buyer || {};
  const nat = tkNatInfo(buyer.nationality);
  const country = nat ? nat.ko : (buyer.nationality || "-");
  const rawPhone = (buyer.phone || "").trim();
  const phone = !rawPhone ? "-" : (rawPhone.startsWith("+") ? rawPhone : (nat ? `${nat.dial} ${rawPhone.replace(/^0/, "")}` : rawPhone));

  // 발급 쿠폰 목록 (상품→레벨 정렬)
  const sorted = ocs.slice().sort((a, b) => (a.product_name || "").localeCompare(b.product_name || "") || (a.level - b.level) || (a.coupon_no || "").localeCompare(b.coupon_no || ""));
  const cpRows = sorted.map((c) => `<tr class="${c.status === "CANCELLED" ? "tk-cp-row-cx" : ""}">
    <td style="font-family:monospace">${escapeHtml(c.coupon_no || "")}</td>
    <td>${escapeHtml(c.product_name || "")}<div style="font-size:11px;color:#999">LV.${c.level} ${escapeHtml(c.level_name || "")} · ${escapeHtml(c.coupon_name || "")}</div></td>
    <td class="rsv-td-c"><span class="tk-cp-badge ${cpCls(c.status)}">${cpLabel(c.status)}</span></td>
    <td class="rsv-td-r">${won(c.deposit)}</td>
    <td class="rsv-td-r">${won(c.sell)}</td>
    <td class="rsv-td-c">${escapeHtml((c.use_start_date || "") + "~" + (c.use_end_date || ""))}</td>
    <td class="rsv-td-c">${c.used_at ? rsvFmtDT(c.used_at) : (c.cancelled_at ? "취소 " + rsvFmtDate(c.cancelled_at.slice(0, 10)) : "—")}</td>
  </tr>`).join("");

  // 결제/환불 내역 — 상품별 성인(level!=2)/아동(level=2) + 금액 (원 주문 기준)
  const payOrder = []; const payMap = new Map();
  ocs.forEach((c) => { if (!payMap.has(c.product_id)) { payMap.set(c.product_id, { name: c.product_name, adult: 0, child: 0, amount: 0, deposit: 0 }); payOrder.push(c.product_id); } const g = payMap.get(c.product_id); if (c.level === 2) g.child++; else g.adult++; g.amount += (c.sell || 0); g.deposit += (c.deposit || 0); });
  const payRows = payOrder.map((pid) => { const g = payMap.get(pid); const parts = []; if (g.adult) parts.push(`성인 ${g.adult}`); if (g.child) parts.push(`아동 ${g.child}`); return `<tr><td>${escapeHtml(g.name || "")}</td><td class="rsv-td-c">${parts.join(" · ")}</td><td class="rsv-td-r" style="color:#888">${won(g.deposit)}</td><td class="rsv-td-r">${won(g.amount)}</td></tr>`; }).join("");
  const grossTotal = ocs.reduce((s, c) => s + (c.sell || 0), 0);
  const grossDeposit = ocs.reduce((s, c) => s + (c.deposit || 0), 0);
  const refunded = o.refund_amount || 0;

  // 이력 타임라인
  const hist = [];
  if (o.created_at) hist.push({ dt: o.created_at, txt: `주문 접수 · 쿠폰 ${ocs.length}매 발급 (${won(grossTotal)})` });
  ocs.forEach((c) => { if (c.used_at) hist.push({ dt: c.used_at, txt: `사용 처리 — ${c.coupon_no} (${c.product_name} LV.${c.level})` }); });
  ocs.forEach((c) => { if (c.cancelled_at) hist.push({ dt: c.cancelled_at, txt: `취소 — ${c.coupon_no} (환불 ${won(c.sell)})` }); });
  (o.history || []).forEach((h) => hist.push({ dt: h.at, txt: `${h.by === "customer" ? "[고객] " : h.by === "system" ? "[시스템] " : ""}${h.summary || h.type || ""}` })); // 고객 구매자 정보 수정 · 쿠폰 재발송(2026-10-13)
  hist.sort((a, b) => (a.dt || "").localeCompare(b.dt || ""));
  const histHtml = hist.map((h) => `<div class="tk-hist-row"><span class="tk-hist-dt">${rsvFmtDT(h.dt)}</span><span class="tk-hist-tx">${escapeHtml(h.txt)}</span></div>`).join("");

  // 관리자 부분취소 가능 = 미사용(SOLD) + 사용종료일 이전 쿠폰 존재
  const canCancel = ocs.some((c) => c.status === "SOLD" && c.use_end_date && today <= c.use_end_date);
  const ordBadge = `<span class="tk-ost ${TK_ORD_CLS[ordStatus] || ""}">${ordStatus}</span>`;
  const useBadge = `<span class="tk-ust ${TK_USE_CLS[useStatus] || ""}">${useStatus}</span>`;

  main.innerHTML = `
    <div style="margin-bottom:12px"><a href="#/ticket-orders" class="btn btn-ghost btn-sm">← 티켓 주문 목록</a></div>
    <h2 class="page-title">티켓 주문 상세 <span class="badge" style="background:#ede9fe;color:#6d28d9">예약관리 · S15-B</span></h2>
    <div class="rsv-meta" style="margin-bottom:14px">
      주문번호 <strong>${escapeHtml(o.order_no)}</strong> &nbsp;|&nbsp; 주문일시 ${rsvFmtDT(o.created_at)} ${ordBadge} ${useBadge}
      ${o.demo ? ` <span class="rsv-demo">데모</span>` : ""}
    </div>

    <div class="card" style="padding:16px;margin-bottom:14px">
      <h3 style="font-size:14px;margin:0 0 10px">구매자 정보</h3>
      <table class="rsv-detail-tbl">
        <tr><th style="width:110px">성명</th><td>${escapeHtml(buyer.name || "-")}</td><th style="width:110px">국가</th><td>${escapeHtml(country)}</td></tr>
        <tr><th>이메일</th><td>${escapeHtml(buyer.email || "-")}</td><th>휴대폰</th><td>${escapeHtml(phone)}</td></tr>
      </table>
    </div>

    <div class="card" style="padding:0;margin-bottom:14px;overflow-x:auto">
      <div style="padding:14px 16px 6px"><h3 style="font-size:14px;margin:0">발급 쿠폰 <span style="color:#888;font-weight:400">(${ocs.length}매)</span> <span class="badge" style="background:#fef3c7;color:#92400e">입금가 = 원가(어드민 전용)</span></h3></div>
      <table class="rsv-table">
        <thead><tr>
          <th style="width:140px">쿠폰번호</th><th>쿠폰명 · 레벨</th><th style="width:78px">상태</th>
          <th style="width:92px">입금가</th><th style="width:92px">판매가</th><th style="width:150px">사용기간</th><th style="width:120px">사용/취소일시</th>
        </tr></thead>
        <tbody>${cpRows || `<tr><td colspan="7" class="empty" style="padding:20px">발급된 쿠폰이 없습니다.</td></tr>`}</tbody>
      </table>
    </div>

    <div class="card" style="padding:0;margin-bottom:14px;overflow-x:auto">
      <div style="padding:14px 16px 6px"><h3 style="font-size:14px;margin:0">결제 · 환불 내역</h3></div>
      <table class="rsv-table">
        <thead><tr><th>상품</th><th style="width:130px">인원</th><th style="width:110px">입금가 합</th><th style="width:120px">판매가 합</th></tr></thead>
        <tbody>${payRows}</tbody>
        <tfoot>
          <tr class="tk-pay-total"><td>총 결제금액</td><td></td><td class="rsv-td-r" style="color:#888">${won(grossDeposit)}</td><td class="rsv-td-r"><strong>${won(grossTotal)}</strong></td></tr>
          ${refunded ? `<tr class="tk-pay-refund"><td colspan="3">환불액 (${allCancelled ? "전체취소" : "부분취소"})</td><td class="rsv-td-r" style="color:#c0392b">−${won(refunded)}</td></tr>
          <tr class="tk-pay-net"><td colspan="3">실 결제금액</td><td class="rsv-td-r"><strong>${won(grossTotal - refunded)}</strong></td></tr>` : ""}
        </tfoot>
      </table>
      <div style="padding:8px 16px 14px;font-size:12px;color:#888">결제수단 · 신용카드 (목업)</div>
    </div>

    <div class="card" style="padding:16px;margin-bottom:14px">
      <h3 style="font-size:14px;margin:0 0 10px">처리 이력</h3>
      <div class="tk-hist">${histHtml || `<div style="color:#999;font-size:13px">이력이 없습니다.</div>`}</div>
    </div>

    <div class="card" style="padding:16px">
      <h3 style="font-size:14px;margin:0 0 8px">관리자 취소</h3>
      <p style="font-size:12.5px;color:#555;margin:0 0 12px;line-height:1.7">오픈형 — 사용기간 종료 전 <strong>미사용(SOLD) 쿠폰</strong>만 상품·수량 단위로 부분취소·환불할 수 있습니다. 사용완료·기간 경과분은 취소 불가. 취소 결과는 프런트 마이페이지에 재진입 시 반영됩니다.</p>
      ${canCancel
        ? `<button type="button" class="btn btn-primary js-tko-cancel">부분취소 / 취소 처리</button>`
        : `<button type="button" class="btn" disabled style="opacity:.5">취소 가능한 미사용 쿠폰 없음</button>`}
    </div>`;

  const btn = main.querySelector(".js-tko-cancel");
  if (btn) btn.addEventListener("click", () => openAdminTicketCancel(orderNo, reRender));
}

/** 관리자 티켓 부분취소 모달 — 상품·수량 단위 (미사용 & 사용기간 이전만) */
function openAdminTicketCancel(orderNo, onDone) {
  const won = (n) => Number(n || 0).toLocaleString() + "원";
  const today = tkTodayYmd();
  const coupons = loadTicketCoupons();
  const cancellable = coupons.filter((c) => c.order_no === orderNo && c.status === "SOLD" && c.use_end_date && today <= c.use_end_date);
  if (!cancellable.length) { alert("취소 가능한 미사용 쿠폰이 없습니다."); return; }

  // 상품+레벨 그룹 → { key, product_name, level, level_name, unit(sell), max }
  const gmap = new Map(); const gorder = [];
  cancellable.forEach((c) => { const key = c.product_id + "|" + c.level; if (!gmap.has(key)) { gmap.set(key, { key, product_id: c.product_id, level: c.level, product_name: c.product_name, level_name: c.level_name, unit: c.sell || 0, max: 0 }); gorder.push(key); } gmap.get(key).max++; });
  const sel = {}; gorder.forEach((k) => sel[k] = 0);

  const pOrder = []; const pMap = new Map();
  gorder.forEach((k) => { const g = gmap.get(k); if (!pMap.has(g.product_id)) { pMap.set(g.product_id, []); pOrder.push(g.product_id); } pMap.get(g.product_id).push(g); });
  const body = pOrder.map((pid) => `<div class="tpc-group"><div class="tpc-gname">${escapeHtml(pMap.get(pid)[0].product_name || "")}</div>${pMap.get(pid).map((g) => `<div class="tpc-line" data-key="${escapeAttr(g.key)}">
      <div class="tpc-l"><span class="tpc-lv">LV.${g.level} ${escapeHtml(g.level_name || "")}</span><span class="tpc-unit">${won(g.unit)} · 미사용 ${g.max}</span></div>
      <div class="tpc-step"><button type="button" class="tpc-dec">−</button><span class="tpc-q">0</span><button type="button" class="tpc-inc">+</button></div>
    </div>`).join("")}</div>`).join("");

  const wrap = document.createElement("div");
  wrap.className = "tk-modal-back";
  wrap.innerHTML = `<div class="tk-modal">
    <h3 style="margin:0 0 4px">취소할 티켓 선택 <span style="font-size:12px;color:#888;font-weight:400">${escapeHtml(orderNo)}</span></h3>
    <p style="font-size:12px;color:#888;margin:0 0 12px">미사용 쿠폰만 수량 단위로 취소됩니다. 취소 후 되돌릴 수 없습니다.</p>
    <div class="tpc-body">${body}</div>
    <div class="tk-modal-refund"><span>예상 환불액</span><strong id="atc_refund">${won(0)}</strong></div>
    <div class="tk-modal-actions">
      <button class="btn btn-ghost" id="atc_close">닫기</button>
      <button class="btn btn-primary" id="atc_ok" disabled>선택 취소하기</button>
    </div>
  </div>`;
  document.body.appendChild(wrap);
  const close = () => wrap.remove();
  const refresh = () => { let refund = 0, cnt = 0; Object.keys(sel).forEach((k) => { refund += sel[k] * gmap.get(k).unit; cnt += sel[k]; }); wrap.querySelector("#atc_refund").textContent = won(refund); wrap.querySelector("#atc_ok").disabled = cnt === 0; };
  wrap.querySelectorAll(".tpc-line").forEach((row) => {
    const key = row.dataset.key; const g = gmap.get(key);
    row.querySelector(".tpc-dec").addEventListener("click", () => { sel[key] = Math.max(0, sel[key] - 1); row.querySelector(".tpc-q").textContent = sel[key]; refresh(); });
    row.querySelector(".tpc-inc").addEventListener("click", () => { sel[key] = Math.min(g.max, sel[key] + 1); row.querySelector(".tpc-q").textContent = sel[key]; refresh(); });
  });
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  wrap.querySelector("#atc_close").addEventListener("click", close);
  wrap.querySelector("#atc_ok").addEventListener("click", () => {
    let cnt = 0, refundPreview = 0; Object.keys(sel).forEach((k) => { cnt += sel[k]; refundPreview += sel[k] * gmap.get(k).unit; });
    if (cnt <= 0) return;
    if (!confirm(`선택한 ${cnt}매를 취소하시겠습니까?\n\n예상 환불액: ${won(refundPreview)}\n미사용 쿠폰만 취소되며 되돌릴 수 없습니다.`)) return;
    let refund = 0; const all = loadTicketCoupons(); const nowIso = new Date().toISOString();
    Object.keys(sel).forEach((k) => {
      let q = sel[k]; if (q <= 0) return; const [pid, lv] = k.split("|"); const level = parseInt(lv, 10);
      for (const c of all) {
        if (q <= 0) break;
        if (c.order_no === orderNo && c.product_id === pid && c.level === level && c.status === "SOLD" && c.use_end_date && today <= c.use_end_date) { c.status = "CANCELLED"; c.cancelled_at = nowIso; refund += (c.sell || 0); q--; }
      }
    });
    saveTicketCoupons(all);
    const orders = loadTicketOrders(); const o = orders.find((x) => x.order_no === orderNo);
    const ocs = all.filter((c) => c.order_no === orderNo);
    const allC = ocs.length > 0 && ocs.every((c) => c.status === "CANCELLED");
    const anyC = ocs.some((c) => c.status === "CANCELLED");
    if (o) { o.status = allC ? "취소완료" : (anyC ? "부분취소" : "결제완료"); o.refund_amount = (o.refund_amount || 0) + refund; o.cancelled_at = nowIso; saveTicketOrders(orders); }
    close();
    alert(`취소 처리되었습니다.\n환불액: ${won(refund)}`);
    if (typeof onDone === "function") onDone();
  });
}

/* ═══════════════════════════════════════════════════════════════
   S16 쿠폰 발급현황 (예약관리 · 쿠폰 발급현황)
   데이터: high1_coupons_v1 (쿠폰 1장 = 1행) + high1_ticket_orders_v1(구매자)
   조회 중심. 상태변경은 POS 사용/사용취소 API·주문취소(S15)로 발생.
   ═══════════════════════════════════════════════════════════════ */
let _tkCpFilter = { from: "", to: "", status: "", product: "", q: "", src: "" };

function renderCouponIssueList(main) {
  const f = _tkCpFilter;
  const coupons = loadTicketCoupons();
  const orders = loadTicketOrders();
  const buyerMap = {}; orders.forEach((o) => { buyerMap[o.order_no] = (o.buyer && o.buyer.name) || "-"; });
  // 패키지 쿠폰(PO 11-26) — 주문번호 = 숙소 예약번호 · 구매자 = 예약의 투숙자명 · 번호를 누르면 숙소 예약 상세
  const isPkgCp = (c) => !!c.pkg_resv_code || c.source === "PACKAGE";
  allReservationRows().forEach((r) => { if (r.product_type === "PACKAGE") buyerMap[r.code] = r.guestName || "-"; });
  const pkgAll = coupons.filter(isPkgCp).length;
  const cpLabel = (s) => ({ SOLD: "미사용", USED: "사용완료", CANCELLED: "취소" }[s] || s);
  const cpCls = (s) => ({ SOLD: "tk-cp-sold", USED: "tk-cp-used", CANCELLED: "tk-cp-cx" }[s] || "");

  // 통계(전체 기준)
  const totAll = coupons.length;
  const usedAll = coupons.filter((c) => c.status === "USED").length;
  const soldAll = coupons.filter((c) => c.status === "SOLD").length;
  const cxAll = coupons.filter((c) => c.status === "CANCELLED").length;

  // 상품 옵션(distinct)
  const prodNames = Array.from(new Set(coupons.map((c) => c.product_name).filter(Boolean))).sort();

  // 필터 적용
  const inRange = (v, from, to) => { if (!v) return false; if (from && v < from) return false; if (to && v > to) return false; return true; };
  let list = coupons.slice().sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
  list = list.filter((c) => {
    if (f.status && c.status !== f.status) return false;
    if (f.src === "PACKAGE" && !isPkgCp(c)) return false;
    if (f.src === "TICKET" && isPkgCp(c)) return false;
    if (f.product && c.product_name !== f.product) return false;
    if (f.q) { const q = f.q.toLowerCase(); if (!(`${c.coupon_no} ${c.order_no} ${buyerMap[c.order_no] || ""}`.toLowerCase().includes(q))) return false; }
    const base = (c.created_at || "").slice(0, 10);
    if (f.from || f.to) { if (!inRange(base, f.from, f.to)) return false; }
    return true;
  });

  const statusOpts = ["", "SOLD", "USED", "CANCELLED"].map((s) => `<option value="${s}" ${f.status === s ? "selected" : ""}>${s === "" ? "전체 상태" : s}</option>`).join("");
  const prodOpts = `<option value="">전체 상품</option>` + prodNames.map((n) => `<option value="${escapeAttr(n)}" ${f.product === n ? "selected" : ""}>${escapeHtml(n)}</option>`).join("");

  const rowsHtml = list.length ? list.map((c) => `<tr>
    <td style="font-family:monospace;font-size:11px">${escapeHtml(c.coupon_no || "")}</td>
    <td class="rsv-td-c">${isPkgCp(c) ? `<span class="rsv-badge rsv-type-pkg">패키지</span>` : `<span class="rsv-badge rsv-type-room">티켓</span>`}</td>
    <td style="font-size:11px;color:#555">${isPkgCp(c) ? `<a href="#/reservations/${encodeURIComponent(c.order_no)}" style="color:#6d28d9" title="숙소 예약 상세">${escapeHtml(c.order_no || "")}</a><div style="font-size:10px;color:#999">숙소 예약번호</div>` : `<a href="#/ticket-orders/${encodeURIComponent(c.order_no)}" style="color:#6d28d9">${escapeHtml(c.order_no || "")}</a>`}</td>
    <td>${escapeHtml(c.product_name || "")} <span style="color:#999;font-size:11px">/ LV.${c.level} ${escapeHtml(c.level_name || "")}</span></td>
    <td>${escapeHtml(buyerMap[c.order_no] || "-")}</td>
    <td class="rsv-td-c"><span class="tk-cp-badge ${cpCls(c.status)}">${cpLabel(c.status)} · ${c.status}</span></td>
    <td class="rsv-td-c" style="font-size:11px">${escapeHtml((c.use_start_date || "") + "~" + (c.use_end_date || ""))}</td>
    <td class="rsv-td-c" style="font-size:11px;color:#888">${rsvFmtDT(c.created_at)}</td>
    <td class="rsv-td-c" style="font-size:11px;color:#888">${c.used_at ? rsvFmtDT(c.used_at) : (c.cancelled_at ? "취소 " + rsvFmtDate(c.cancelled_at.slice(0, 10)) : "—")}</td>
  </tr>`).join("") : `<tr><td colspan="9" class="empty" style="padding:24px">조회 조건에 맞는 발급 쿠폰이 없습니다. (프런트에서 티켓을 구매하면 표시됩니다)</td></tr>`;

  main.innerHTML = `
    <div class="wf-toolbar" style="display:flex;align-items:center;justify-content:space-between">
      <h2 class="page-title" style="margin:0">쿠폰 발급현황 <span class="badge" style="background:#fce7f3;color:#9d174d">예약관리 · S16</span></h2>
      <button type="button" class="btn btn-ghost btn-sm js-cp-excel">⭳ 엑셀(CSV) 다운로드</button>
    </div>
    <p class="page-desc">발급된 쿠폰 단위 현황(쿠폰 1장 = 1행). 주문 단위는 S15. <strong>패키지 쿠폰도 함께 표시</strong>합니다(구분 = 패키지 · 번호 = 숙소 예약번호 → 숙소 예약 상세). 상태변경은 하이원 POS 사용/사용취소 API·주문취소(S15)로 발생하며 이 화면은 <strong>조회 중심</strong>입니다. 저장소(읽기): <code>${STORAGE_TICKET_COUPONS}</code></p>

    <div class="stat-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px">
      <div class="card" style="padding:12px 14px;border-left:3px solid #ec4899"><div style="font-size:11px;color:#888">발급 총수</div><div style="font-size:22px;font-weight:700;color:#1a1f2e">${totAll.toLocaleString()}<span style="font-size:11px;font-weight:400;color:#888"> 장</span></div><div class="cp-pkg-sub" style="font-size:11px;color:#6d28d9">티켓 ${(totAll - pkgAll).toLocaleString()} · 패키지 ${pkgAll.toLocaleString()}</div></div>
      <div class="card" style="padding:12px 14px;border-left:3px solid #1a6fb8"><div style="font-size:11px;color:#888">사용완료 (USED)</div><div style="font-size:22px;font-weight:700;color:#1a1f2e">${usedAll.toLocaleString()}<span style="font-size:11px;font-weight:400;color:#888"> 장</span></div></div>
      <div class="card" style="padding:12px 14px;border-left:3px solid #10b981"><div style="font-size:11px;color:#888">미사용 (SOLD)</div><div style="font-size:22px;font-weight:700;color:#1a1f2e">${soldAll.toLocaleString()}<span style="font-size:11px;font-weight:400;color:#888"> 장</span></div></div>
      <div class="card" style="padding:12px 14px;border-left:3px solid #ef4444"><div style="font-size:11px;color:#888">취소 (CANCELLED)</div><div style="font-size:22px;font-weight:700;color:#1a1f2e">${cxAll.toLocaleString()}<span style="font-size:11px;font-weight:400;color:#888"> 장</span></div></div>
    </div>

    <div class="rsv-filter card">
      <div class="rsv-filter-row">
        <span class="rsv-flabel">구매일</span>
        <input class="input rsv-date" type="date" id="cpf-from" value="${f.from}">
        <span class="rsv-sep">~</span>
        <input class="input rsv-date" type="date" id="cpf-to" value="${f.to}">
        <span class="rsv-flabel" style="margin-left:10px">쿠폰상태</span>
        <select class="input rsv-sel" id="cpf-status">${statusOpts}</select>
        <span class="rsv-flabel" style="margin-left:10px">구분</span>
        <select class="input rsv-sel" id="cpf-src">${[["", "전체"], ["TICKET", "티켓"], ["PACKAGE", "패키지"]].map(([v, l]) => `<option value="${v}" ${f.src === v ? "selected" : ""}>${l}</option>`).join("")}</select>
        <span class="rsv-flabel" style="margin-left:10px">상품</span>
        <select class="input rsv-sel" id="cpf-product" style="min-width:150px">${prodOpts}</select>
      </div>
      <div class="rsv-filter-row">
        <span class="rsv-flabel">통합검색</span>
        <input class="input" style="width:240px" type="text" id="cpf-q" value="${escapeAttr(f.q)}" placeholder="쿠폰번호 · 주문/예약번호 · 구매자명">
        <button type="button" class="btn btn-primary btn-sm js-cp-search" style="margin-left:8px">검색</button>
        <button type="button" class="btn btn-ghost btn-sm js-cp-reset">초기화</button>
      </div>
    </div>

    <div class="rsv-meta">총 <strong>${list.length}</strong>장</div>

    <div class="card" style="padding:0;overflow-x:auto">
      <table class="rsv-table">
        <thead><tr>
          <th style="width:130px">쿠폰번호</th>
          <th style="width:64px">구분</th>
          <th style="width:150px">주문/예약번호</th>
          <th>상품명 / 레벨</th>
          <th style="width:96px">구매자</th>
          <th style="width:110px">쿠폰상태</th>
          <th style="width:150px">사용기간</th>
          <th style="width:120px">구매일시</th>
          <th style="width:120px">사용/취소일시</th>
        </tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>`;

  const commit = () => {
    f.from = main.querySelector("#cpf-from").value;
    f.to = main.querySelector("#cpf-to").value;
    f.status = main.querySelector("#cpf-status").value;
    f.product = main.querySelector("#cpf-product").value;
    f.src = main.querySelector("#cpf-src").value;
    f.q = main.querySelector("#cpf-q").value.trim();
    renderCouponIssueList(main);
  };
  main.querySelector(".js-cp-search").addEventListener("click", commit);
  main.querySelector("#cpf-q").addEventListener("keydown", (e) => { if (e.key === "Enter") commit(); });
  main.querySelector(".js-cp-reset").addEventListener("click", () => { _tkCpFilter = { from: "", to: "", status: "", product: "", q: "", src: "" }; renderCouponIssueList(main); });
  main.querySelector(".js-cp-excel").addEventListener("click", () => {
    const head = ["구분", "쿠폰번호", "주문/예약번호", "상품명", "레벨", "구매자", "쿠폰상태", "사용시작", "사용종료", "구매일시", "사용/취소일시"];
    const lines = list.map((c) => [isPkgCp(c) ? "패키지" : "티켓", c.coupon_no, c.order_no, c.product_name, "LV." + c.level + " " + (c.level_name || ""), buyerMap[c.order_no] || "", c.status, c.use_start_date || "", c.use_end_date || "", c.created_at || "", c.used_at || c.cancelled_at || ""]);
    const csv = [head].concat(lines).map((r) => r.map((v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "coupon-issues.csv"; a.click(); URL.revokeObjectURL(a.href);
  });
}

let _marginTab = "lodging"; // 마진관리 탭 상태 (lodging | ticket)
function renderMarginMaster(main) {
  main.innerHTML = `
    <h2 class="page-title">마진관리 <span style="font-size:12px;font-weight:400;color:#888">— 공통관리 · 숙소(객실 타입별) · 티켓(카테고리 마스터+쿠폰ID 오버라이드)</span></h2>
    <div class="room-master-tabs">
      <a class="room-master-tab ${_marginTab === "lodging" ? "active" : ""}" href="javascript:void(0)" data-mtab="lodging">숙소</a>
      <a class="room-master-tab ${_marginTab === "ticket" ? "active" : ""}" href="javascript:void(0)" data-mtab="ticket">티켓</a>
    </div>
    <div id="mm-body"></div>`;
  main.querySelectorAll("[data-mtab]").forEach((el) => el.addEventListener("click", () => { _marginTab = el.getAttribute("data-mtab"); renderMarginMaster(main); }));
  const body = main.querySelector("#mm-body");
  if (_marginTab === "ticket") renderTicketMarginPanel(body);
  else renderLodgingMarginPanel(body);
}

/* (11-25) 마진관리 '패키지' 탭은 폐지 — 숙소·티켓 탭의 '패키지' 칸으로 통합 (PO) */

function renderLodgingMarginPanel(main) {
  const rooms = loadRooms();
  const places = loadPlaces();
  const placeById = new Map(places.map((p) => [p.id, p]));
  const master = loadMarginMaster();
  const pkgRooms = loadPkgMargin().rooms; // 패키지 숙소분 (PO 11-25 — 패키지 탭 대신 같은 줄에)
  const seen = new Set();
  const types = [];
  rooms.forEach((r) => {
    const code = r.rm_typ_cd;
    if (!code || seen.has(code)) return;
    seen.add(code);
    types.push({
      code,
      roomName: r.room_name_en || r.room_name || "",
      placeName: placeById.get(r.place_id)?.place_name || "",
      placeId: r.place_id || "",
    });
  });
  function previewCell(mt, mv) {
    const p = computeSellPrice(300000, mt || DEFAULT_DAILY_MARGIN.type, mt ? mv : DEFAULT_DAILY_MARGIN.value);
    return p.toLocaleString() + "원";
  }
  const rowsHtml = types.length
    ? types
        .map((t) => {
          const e = master[t.code] || {};
          const mt = e.type === "amount" || e.type === "rate" ? e.type : "";
          const mv = e.value ?? "";
          return `<tr data-code="${escapeAttr(t.code)}" data-place="${escapeAttr(t.placeId || "")}">
            <td><span class="badge" style="background:#eef;color:#4457c7">${escapeHtml(t.code)}</span></td>
            <td>${escapeHtml(t.placeName || "-")}</td>
            <td>${escapeHtml(t.roomName || "-")}</td>
            <td><select class="mm-type" style="width:110px">
              <option value="" ${!mt ? "selected" : ""}>전역 디폴트</option>
              <option value="amount" ${mt === "amount" ? "selected" : ""}>마진금액</option>
              <option value="rate" ${mt === "rate" ? "selected" : ""}>마진율%</option>
            </select></td>
            <td><input class="mm-value" type="text" inputmode="numeric" value="${escapeAttr(String(mv))}" style="width:90px" ${!mt ? "disabled" : ""} /></td>
            <td style="color:#1a6fb8;font-weight:600">${previewCell(mt, mv)}</td>
            ${(() => {
              const pe = pkgRooms[t.code] || {};
              const pt = pe.type === "amount" || pe.type === "rate" ? pe.type : "";
              return `<td class="mm-pkg"><select class="mm-ptype" style="width:140px">
                <option value="" ${!pt ? "selected" : ""}>숙소 마진 사용</option>
                <option value="amount" ${pt === "amount" ? "selected" : ""}>마진금액</option>
                <option value="rate" ${pt === "rate" ? "selected" : ""}>마진율%</option>
              </select></td>
              <td class="mm-pkg"><input class="mm-pvalue" type="text" inputmode="numeric" value="${escapeAttr(String(pe.value ?? ""))}" style="width:90px" ${!pt ? "disabled" : ""} /></td>
              <td class="mm-pkg mm-ppreview" style="color:#6d28d9;font-weight:600">${pt ? previewCell(pt, pe.value) : "—"}</td>`;
            })()}
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="9" class="muted" style="padding:12px">객실이 없습니다. 객실관리에서 [PMS 객실 동기화] 후 이용하세요.</td></tr>`;

  main.innerHTML = `
    <p class="page-desc">여기서 설정한 마진이 상품 재고·요금의 <strong>일자별 마진 디폴트</strong>로 주입됩니다. 날짜별 개별 조정은 상품(S06) 재고·요금 탭에서 합니다. 전역 기본 디폴트: 마진금액 ${DEFAULT_DAILY_MARGIN.value}원.</p>
    <div class="card">
      <div class="product-bulk-bar" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;">
        <span class="product-bulk-title" style="width:100%;margin-bottom:2px;">일괄 적용</span>
        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">숙소 필터
          <select id="mm_bulk_place" style="width:180px;">
            <option value="">전체</option>
            ${places.map((p) => `<option value="${escapeAttr(p.id)}">${escapeHtml(p.place_name)}</option>`).join("")}
          </select></label>
        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">대상
          <select id="mm_bulk_target" style="width:100px;"><option value="normal">일반</option><option value="pkg">패키지</option></select></label>
        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">마진 유형
          <select id="mm_bulk_type" style="width:120px;">
            <option value="">선택</option>
            <option value="amount">마진금액</option>
            <option value="rate">마진율%</option>
          </select></label>
        <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">마진 값
          <input type="text" id="mm_bulk_value" inputmode="numeric" style="width:90px;" /></label>
        <button type="button" class="btn" id="mm_bulk_apply" style="height:34px;">전체 적용</button>
        <span style="flex:1"></span>
        <button type="button" class="btn btn-primary" id="mm_save" style="height:34px;">마진 마스터 저장</button>
      </div>
      <div class="product-inv-wrap" style="margin-top:10px"><table class="room-list-table">
        <thead><tr><th rowspan="2">RM_TYP_CD</th><th rowspan="2">숙소명</th><th rowspan="2">객실명</th><th colspan="3">일반 (룸온리)</th><th colspan="3" class="mm-pkg-h">패키지</th></tr>
        <tr><th>마진 유형</th><th>마진 값</th><th>판매가 예시<br><span style="font-weight:400">(입금가 300,000)</span></th><th class="mm-pkg-h">마진 유형</th><th class="mm-pkg-h">마진 값</th><th class="mm-pkg-h">판매가 예시</th></tr></thead>
        <tbody>${rowsHtml}</tbody>
      </table></div>
      <p class="field-hint" style="margin-top:8px">유형 '전역 디폴트' 선택 시 전역 기본(마진금액 ${DEFAULT_DAILY_MARGIN.value}원)이 적용됩니다. 저장 후 상품 재고·요금에서 마진 미설정 일자에 이 값이 디폴트로 반영됩니다.<br><b>패키지</b> 칸 = 패키지 상품(룸온리 + 티켓)의 숙소분 마진 기본값 · '숙소 마진 사용'이면 왼쪽 일반 값을 그대로 씁니다. 패키지 상품의 날짜별 개별 설정이 이 값보다 우선합니다.</p>
    </div>
  `;

  function refreshRowPreview(tr) {
    const mt = tr.querySelector(".mm-type")?.value || "";
    const mv = tr.querySelector(".mm-value")?.value || "";
    tr.querySelector("td:nth-child(6)").textContent = previewCell(mt, mv);
    const pt = tr.querySelector(".mm-ptype")?.value || "";
    const pv = tr.querySelector(".mm-pvalue")?.value || "";
    const pc = tr.querySelector(".mm-ppreview");
    if (pc) pc.textContent = pt ? previewCell(pt, pv) : "—";
  }
  main.querySelectorAll(".mm-ptype").forEach((sel) => sel.addEventListener("change", () => {
    const tr = sel.closest("tr");
    tr.querySelector(".mm-pvalue").disabled = !sel.value;
    refreshRowPreview(tr);
  }));
  main.querySelectorAll(".mm-pvalue").forEach((inp) => inp.addEventListener("input", () => refreshRowPreview(inp.closest("tr"))));
  main.querySelectorAll(".mm-type").forEach((sel) => {
    sel.addEventListener("change", () => {
      const tr = sel.closest("tr");
      const valInp = tr.querySelector(".mm-value");
      if (valInp) valInp.disabled = !sel.value;
      refreshRowPreview(tr);
    });
  });
  main.querySelectorAll(".mm-value").forEach((inp) => {
    inp.addEventListener("input", () => refreshRowPreview(inp.closest("tr")));
  });

  document.getElementById("mm_bulk_apply")?.addEventListener("click", () => {
    const bt = document.getElementById("mm_bulk_type")?.value || "";
    const bv = String(document.getElementById("mm_bulk_value")?.value || "").trim();
    const bp = document.getElementById("mm_bulk_place")?.value || ""; // "" = 전체
    if (bt !== "amount" && bt !== "rate") {
      alert("마진 유형(마진금액/마진율)을 선택하세요.");
      return;
    }
    let n = 0;
    main.querySelectorAll("tbody tr[data-code]").forEach((tr) => {
      if (bp && tr.getAttribute("data-place") !== bp) return; // 숙소 필터 (전체가 아니면 해당 숙소만)
      const pkgT = document.getElementById("mm_bulk_target")?.value === "pkg";
      const sel = tr.querySelector(pkgT ? ".mm-ptype" : ".mm-type");
      const inp = tr.querySelector(pkgT ? ".mm-pvalue" : ".mm-value");
      if (sel) sel.value = bt;
      if (inp) {
        inp.value = bv;
        inp.disabled = false;
      }
      refreshRowPreview(tr);
      n += 1;
    });
    if (!n) alert("선택한 숙소에 해당하는 객실 타입이 없습니다.");
  });

  document.getElementById("mm_save")?.addEventListener("click", () => {
    for (const tr of main.querySelectorAll("tbody tr[data-code]")) {
      const e = marginRateErr(tr.querySelector(".mm-type")?.value, tr.querySelector(".mm-value")?.value) || marginRateErr(tr.querySelector(".mm-ptype")?.value, tr.querySelector(".mm-pvalue")?.value);
      if (e) { alert(`${tr.getAttribute("data-code")}: ${e}`); return; }
    }
    if (!confirm("마진 마스터를 저장하시겠습니까?\n저장 시 상품 재고·요금의 마진 미설정 일자에 디폴트로 반영됩니다. (일반 · 패키지 모두)")) return;
    const map = {};
    main.querySelectorAll("tbody tr[data-code]").forEach((tr) => {
      const code = tr.getAttribute("data-code");
      const mt = tr.querySelector(".mm-type")?.value || "";
      const mv = String(tr.querySelector(".mm-value")?.value || "").trim();
      if (mt === "amount" || mt === "rate") map[code] = { type: mt, value: mv };
    });
    saveMarginMaster(map);
    // 패키지 숙소분
    const pm = loadPkgMargin(); pm.rooms = {};
    main.querySelectorAll("tbody tr[data-code]").forEach((tr) => {
      const pt = tr.querySelector(".mm-ptype")?.value || "";
      const pv = String(tr.querySelector(".mm-pvalue")?.value || "").trim();
      if ((pt === "amount" || pt === "rate") && pv !== "") pm.rooms[tr.getAttribute("data-code")] = { type: pt, value: pv };
    });
    savePkgMargin(pm);
    alert("마진 마스터가 저장되었습니다.");
  });
}

/* ── S11 티켓 마진 탭 — 카테고리 마스터 + 쿠폰ID 오버라이드 (정책 v0.11 §11) ── */
function renderTicketMarginPanel(main) {
  const W = loadTicketMarginMaster(); // 작업 사본 { categories, overrides }
  const PM = loadPkgMargin(); // 패키지 { tickets: { categories, overrides } } — 일반과 같은 방식 (PO 11-25)
  const WP = PM.tickets;
  const resolveP = (cid, cat1, cat2) => {
    const ov = WP.overrides[cid];
    if (isMarginEntry(ov)) return { type: ov.type, value: String(ov.value ?? ""), source: "override" };
    const k2 = cat1 && cat2 ? `${cat1}>${cat2}` : "";
    if (k2 && isMarginEntry(WP.categories[k2])) return { type: WP.categories[k2].type, value: String(WP.categories[k2].value ?? ""), source: "cat2" };
    if (cat1 && isMarginEntry(WP.categories[cat1])) return { type: WP.categories[cat1].type, value: String(WP.categories[cat1].value ?? ""), source: "cat1" };
    return null; // 미설정 → 일반 티켓 마진 사용
  };
  const savePM = () => { PM.tickets = WP; savePkgMargin(PM); };
  // 11-27 개발환경 기준(D-098 · 통합정책서 4.4-03): 바꾼 값은 초안으로만 두고 [쿠폰ID 마진 저장]을 눌러야 저장된다
  const clone = (o) => JSON.parse(JSON.stringify(o));
  let origW = clone(W), origWP = clone(WP);
  const entryLbl = (m) => (isMarginEntry(m) ? acfMargin(m.type, m.value) : "미설정");
  const draftDiff = () => {
    const rows = [];
    const cmp = (o, d, label) => {
      const keys = [...new Set([...Object.keys(o || {}), ...Object.keys(d || {})])].sort();
      keys.forEach((k) => {
        const x = isMarginEntry(o[k]) ? o[k] : null, y = isMarginEntry(d[k]) ? d[k] : null;
        if (JSON.stringify(x && { t: x.type, v: String(x.value ?? "") }) !== JSON.stringify(y && { t: y.type, v: String(y.value ?? "") })) rows.push([`${label} · ${k}`, entryLbl(x), entryLbl(y)]);
      });
    };
    cmp(origW.categories, W.categories, "일반 카테고리");
    cmp(origW.overrides, W.overrides, "일반 쿠폰ID");
    cmp(origWP.categories, WP.categories, "패키지 카테고리");
    cmp(origWP.overrides, WP.overrides, "패키지 쿠폰ID");
    return rows;
  };
  const markDirty = () => {};
  const groups = Array.from(groupCouponSpecs(loadCouponSpecs()).values());
  const cats = loadTicketCategories();
  const tops = cats.filter((c) => !c.parent_id).sort((a, b) => (a.order || 0) - (b.order || 0));
  const catOpts = [{ v: "", label: "전체" }];
  tops.forEach((t) => {
    catOpts.push({ v: t.name_ko, label: t.name_ko });
    cats.filter((c) => c.parent_id === t.id).sort((a, b) => (a.order || 0) - (b.order || 0)).forEach((s) => catOpts.push({ v: `${t.name_ko}>${s.name_ko}`, label: `${t.name_ko} > ${s.name_ko}` }));
  });
  const resolveW = (cid, cat1, cat2) => {
    const ov = W.overrides[cid];
    if (isMarginEntry(ov)) return { type: ov.type, value: String(ov.value ?? ""), source: "override" };
    const k2 = cat1 && cat2 ? `${cat1}>${cat2}` : "";
    if (k2 && isMarginEntry(W.categories[k2])) return { type: W.categories[k2].type, value: String(W.categories[k2].value ?? ""), source: "cat2" };
    if (cat1 && isMarginEntry(W.categories[cat1])) return { type: W.categories[cat1].type, value: String(W.categories[cat1].value ?? ""), source: "cat1" };
    return { type: DEFAULT_TICKET_MARGIN.type, value: DEFAULT_TICKET_MARGIN.value, source: "default" };
  };
  const effLabel = (m) => m.source === "default"
    ? `전역 디폴트(${Number(DEFAULT_TICKET_MARGIN.value).toLocaleString()}원)`
    : (m.type === "rate" ? `${m.value}%` : `${Number(m.value || 0).toLocaleString()}원`);
  const previewLevels = (g, m) => g.rows.map((r) => {
    const sell = computeSellPrice(Number(r.price) || 0, m.type, m.value);
    return `${escapeHtml(r.level_name)} ${Number(r.price).toLocaleString()}→${sell.toLocaleString()}`;
  }).join("<br>");

  function draw() {
    groups.sort((a, b) => (a.category || "").localeCompare(b.category || "") || (a.product_type || "").localeCompare(b.product_type || "") || a.coupon_id.localeCompare(b.coupon_id));
    const rowsHtml = groups.length ? groups.map((g) => {
      const cid = g.coupon_id, cat1 = g.category || "", cat2 = g.product_type || "";
      const isOv = isMarginEntry(W.overrides[cid]);
      const eff = resolveW(cid, cat1, cat2);
      const catLabel = cat2 ? `${cat1} > ${cat2}` : (cat1 || "-");
      const typeCell = isOv
        ? `<select class="tm-type" data-cid="${escapeAttr(cid)}" style="width:110px"><option value="amount" ${eff.type === "amount" ? "selected" : ""}>마진금액</option><option value="rate" ${eff.type === "rate" ? "selected" : ""}>마진율%</option></select>`
        : `<span class="badge" style="background:#f0f0ea;color:#888">${eff.source === "default" ? "전역 디폴트" : (eff.type === "rate" ? "마진율%" : "마진금액") + "(마스터)"}</span>`;
      const valCell = isOv
        ? `<input class="tm-value" data-cid="${escapeAttr(cid)}" type="text" inputmode="numeric" value="${escapeAttr(eff.value)}" style="width:80px">`
        : `<span style="color:#888">${eff.source === "default" ? "—" : effLabel(eff)}</span>`;
      return `<tr data-cid="${escapeAttr(cid)}">
        <td><span class="badge" style="background:#fde8e8;color:#c0392b">${escapeHtml(cid)}</span></td>
        <td style="font-size:11px;color:#666">${escapeHtml(catLabel)}</td>
        <td>${escapeHtml(g.pass_name || "")}</td>
        <td><span class="badge" style="background:${isOv ? "#dcfce7;color:#166534" : "#e8e8e2;color:#666"}">${isOv ? "개별" : "상속"}</span></td>
        <td>${typeCell}</td>
        <td>${valCell}</td>
        <td style="font-size:10px;font-weight:600;color:${isOv ? "#1a6fb8" : "#999"}">${previewLevels(g, eff)}</td>
        <td><button type="button" class="btn btn-sm tm-toggle" data-cid="${escapeAttr(cid)}">${isOv ? "상속으로" : "개별설정"}</button></td>
        ${(() => {
          const pOv = isMarginEntry(WP.overrides[cid]);
          const pe = resolveP(cid, cat1, cat2);
          const pShow = pe || eff;
          const pType = pOv
            ? `<select class="pk-type" data-cid="${escapeAttr(cid)}" style="width:104px"><option value="amount" ${pe.type === "amount" ? "selected" : ""}>마진금액</option><option value="rate" ${pe.type === "rate" ? "selected" : ""}>마진율%</option></select>`
            : `<span class="badge" style="background:#f3e8ff;color:#6d28d9">${pe ? (pe.type === "rate" ? "마진율%" : "마진금액") + "(패키지 마스터)" : "일반 티켓 마진"}</span>`;
          const pVal = pOv
            ? `<input class="pk-value" data-cid="${escapeAttr(cid)}" type="text" inputmode="numeric" value="${escapeAttr(pe.value)}" style="width:76px">`
            : `<span style="color:#888">${pe ? effLabel(pe) : "—"}</span>`;
          return `<td class="mm-pkg"><span class="badge" style="background:${pOv ? "#ede9fe;color:#6d28d9" : "#e8e8e2;color:#666"}">${pOv ? "개별" : "상속"}</span></td>
            <td class="mm-pkg">${pType}</td><td class="mm-pkg">${pVal}</td>
            <td class="mm-pkg" style="font-size:10px;font-weight:600;color:#6d28d9">${previewLevels(g, pShow)}</td>
            <td class="mm-pkg"><button type="button" class="btn btn-sm pk-toggle" data-cid="${escapeAttr(cid)}">${pOv ? "상속으로" : "개별설정"}</button></td>`;
        })()}
      </tr>`;
    }).join("") : `<tr><td colspan="13" class="muted" style="padding:12px">쿠폰 스펙이 없습니다. 쿠폰 스펙 관리(S13)에서 등록 후 이용하세요.</td></tr>`;

    main.innerHTML = `
      <p class="page-desc" style="margin-top:0">티켓 마진은 <strong>카테고리 마스터 + 쿠폰ID 오버라이드</strong>로 관리합니다. 상단에서 카테고리 마스터를 정하면 그 범위 쿠폰ID가 <strong>상속</strong>하고, 특정 쿠폰ID만 <strong>개별설정</strong>으로 덮어씁니다.</p>
      <div class="card" style="background:#f0f5ff;border-color:#c7d2fe;margin-bottom:12px">
        <div style="font-size:12px;font-weight:700;color:#3730a3;margin-bottom:4px">마진 적용 우선순위</div>
        <div style="font-size:12px;color:#444;line-height:1.7">① <strong>쿠폰ID 개별</strong> ▸ ② <strong>2뎁스(상품유형) 마스터</strong> ▸ ③ <strong>1뎁스(카테고리) 마스터</strong> ▸ ④ <strong>전역 디폴트(마진금액 ${Number(DEFAULT_TICKET_MARGIN.value).toLocaleString()}원)</strong></div>
      </div>
      <div class="card">
        <div class="product-bulk-bar" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
          <span class="product-bulk-title" style="width:100%;margin-bottom:2px">카테고리 마스터 마진 설정</span>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888">카테고리
            <select id="tm_cat" style="width:200px">${catOpts.map((o) => `<option value="${escapeAttr(o.v)}">${escapeHtml(o.label)}</option>`).join("")}</select></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888">대상
            <select id="tm_target" style="width:100px"><option value="normal">일반</option><option value="pkg">패키지</option></select></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888">마진 유형
            <select id="tm_type" style="width:120px"><option value="">전역 디폴트</option><option value="amount">마진금액</option><option value="rate">마진율%</option></select></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888">마진 값
            <input id="tm_val" type="text" inputmode="numeric" style="width:90px"></label>
          <button type="button" class="btn" id="tm_apply" style="height:34px">카테고리 마스터 적용</button>
          <span style="flex:1"></span>
          ${(() => { const n = draftDiff().length; return n ? `<span class="tm-dirty" style="font-size:12px;color:#b45309;font-weight:600">저장 안 된 변경 ${n}건</span>` : ""; })()}
          <button type="button" class="btn btn-primary" id="tm_save" style="height:34px">쿠폰ID 마진 저장</button>
        </div>
        <p class="field-hint" style="margin-top:8px">카테고리(전체/1뎁스/2뎁스)로 범위를 좁혀 유형·값 지정 → [카테고리 마스터 적용]으로 그 범위 <strong>'상속' 행에 반영</strong>. '개별' 행은 영향 없음. 유형 '전역 디폴트' 선택 시 해당 카테고리 마스터 삭제(→전역 디폴트 상속). <strong>바꾼 값(적용·개별설정·값 수정)은 초안으로만 표시되고, 오른쪽 [쿠폰ID 마진 저장]을 눌러야 저장</strong>됩니다. 저장하지 않고 화면을 떠나면 바꾼 값은 사라집니다. ※ 우선순위: 개별 &gt; 2뎁스 &gt; 1뎁스 &gt; 전역 — 2뎁스 마스터가 있으면 1뎁스 설정보다 우선합니다.</p>
        <div class="product-inv-wrap" style="margin-top:10px"><table class="room-list-table">
          <thead><tr><th rowspan="2">쿠폰ID</th><th rowspan="2">카테고리</th><th rowspan="2">이용권명</th><th colspan="5">일반 (티켓 단품)</th><th colspan="5" class="mm-pkg-h">패키지</th></tr>
          <tr><th>상속·개별</th><th>마진 유형</th><th>마진 값</th><th>판매가 예시(레벨별)</th><th>개별</th><th class="mm-pkg-h">상속·개별</th><th class="mm-pkg-h">마진 유형</th><th class="mm-pkg-h">마진 값</th><th class="mm-pkg-h">판매가 예시</th><th class="mm-pkg-h">개별</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table></div>
        <p class="field-hint" style="margin-top:8px">판매가 = 입금가 ÷ (1 − 마진율)을 10원 단위로 올림 · 마진율 -49~+99 정수 / 마진금액 = 입금가 + 금액. 한 쿠폰ID의 <strong>모든 레벨에 동일 마진</strong> 적용.<br><b>패키지</b> 칸 = 패키지 상품에 결합한 티켓의 마진 기본값. 우선순위는 일반과 같습니다(쿠폰ID 개별 &gt; 2뎁스 &gt; 1뎁스) · 설정이 없으면 왼쪽 일반 티켓 마진을 씁니다. 패키지 상품에서 티켓마다 따로 넣은 값이 가장 우선합니다. 위 [카테고리 마스터 적용]에서 대상 '패키지'를 고르면 패키지 카테고리 값을 넣습니다.</p>
      </div>`;

    // ── 확인 팝업 후 저장 (PO 11-25) — 값 입력칸은 입력 중 미리보기만, 칸을 벗어날 때 확인
    const gOf = (cid) => groups.find((x) => x.coupon_id === cid);
    const lbl = (m) => (m ? acfMargin(m.type, m.value) : "일반 티켓 마진");
    const ask = async () => true; // 바꿀 때마다 묻지 않는다 — 초안에만 반영 · 확인 팝업은 [쿠폰ID 마진 저장]에서 한 번
    main.querySelectorAll(".pk-toggle").forEach((b) => b.addEventListener("click", async () => {
      const cid = b.getAttribute("data-cid"); const g = gOf(cid);
      const isOv = isMarginEntry(WP.overrides[cid]);
      const inh = resolveP(cid, g.category || "", g.product_type || "");
      if (isOv) {
        const base = (() => { const o = WP.overrides[cid]; delete WP.overrides[cid]; const r = resolveP(cid, g.category || "", g.product_type || ""); WP.overrides[cid] = o; return r; })();
        if (!(await ask(`${cid} 패키지 마진을 상속으로 바꾸시겠습니까?`, [[`${cid} 패키지 마진`, `개별 · ${lbl(WP.overrides[cid])}`, `상속 · ${lbl(base)}`]]))) return;
        delete WP.overrides[cid];
      } else {
        const pe = inh || resolveW(cid, g.category || "", g.product_type || "");
        if (!(await ask(`${cid} 패키지 마진을 개별 설정으로 바꾸시겠습니까?`, [[`${cid} 패키지 마진`, `상속 · ${lbl(inh)}`, `개별 · ${lbl(pe)} (이후 직접 수정)`]]))) return;
        WP.overrides[cid] = { type: pe.type === "rate" ? "rate" : "amount", value: pe.value };
      }
      markDirty(); draw();
    }));
    main.querySelectorAll(".pk-type").forEach((sel) => sel.addEventListener("change", async () => {
      const cid = sel.getAttribute("data-cid"); const cur = WP.overrides[cid] || {};
      { const e = marginRateErr(sel.value, cur.value); if (e) { alert(e); draw(); return; } }
      if (!(await ask(`${cid} 패키지 마진 유형을 바꾸시겠습니까?`, [[`${cid} 패키지 마진`, lbl(cur), lbl({ type: sel.value, value: cur.value })]]))) { draw(); return; }
      WP.overrides[cid] = { type: sel.value, value: cur.value || "" };
      markDirty(); draw();
    }));
    main.querySelectorAll(".pk-value").forEach((inp) => {
      const cid = inp.getAttribute("data-cid");
      inp.addEventListener("input", () => { inp.closest("tr").querySelector("td:nth-child(12)").innerHTML = previewLevels(gOf(cid), { type: (WP.overrides[cid] || {}).type || "amount", value: inp.value.trim() }); });
      inp.addEventListener("change", async () => {
        const cur = WP.overrides[cid] || {};
        const nv = inp.value.trim();
        if (nv === String(cur.value ?? "")) return;
        { const e = marginRateErr(cur.type || "amount", nv); if (e) { alert(e); draw(); return; } }
        if (!(await ask(`${cid} 패키지 마진을 변경하시겠습니까?`, [[`${cid} 패키지 마진`, lbl(cur), lbl({ type: cur.type || "amount", value: nv })]]))) { draw(); return; }
        WP.overrides[cid] = { type: cur.type || "amount", value: nv };
        markDirty(); draw();
      });
    });
    main.querySelectorAll(".tm-toggle").forEach((b) => b.addEventListener("click", async () => {
      const cid = b.getAttribute("data-cid"); const g = gOf(cid);
      if (isMarginEntry(W.overrides[cid])) {
        const o = W.overrides[cid]; delete W.overrides[cid]; const base = resolveW(cid, g.category || "", g.product_type || ""); W.overrides[cid] = o;
        if (!(await ask(`${cid} 티켓 마진을 상속으로 바꾸시겠습니까?`, [[`${cid} 티켓 마진`, `개별 · ${lbl(o)}`, `상속 · ${lbl(base)}`]]))) return;
        delete W.overrides[cid];
      } else {
        const eff = resolveW(cid, g.category || "", g.product_type || "");
        if (!(await ask(`${cid} 티켓 마진을 개별 설정으로 바꾸시겠습니까?`, [[`${cid} 티켓 마진`, `상속 · ${lbl(eff)}`, `개별 · ${lbl(eff)} (이후 직접 수정)`]]))) return;
        W.overrides[cid] = { type: eff.type === "rate" ? "rate" : "amount", value: eff.value };
      }
      markDirty(); draw();
    }));
    main.querySelectorAll(".tm-type").forEach((sel) => sel.addEventListener("change", async () => {
      const cid = sel.getAttribute("data-cid"); const cur = W.overrides[cid] || {};
      { const e = marginRateErr(sel.value, cur.value); if (e) { alert(e); draw(); return; } }
      if (!(await ask(`${cid} 티켓 마진 유형을 바꾸시겠습니까?`, [[`${cid} 티켓 마진`, lbl(cur), lbl({ type: sel.value, value: cur.value })]]))) { draw(); return; }
      W.overrides[cid] = { type: sel.value, value: cur.value || "" };
      markDirty(); draw();
    }));
    main.querySelectorAll(".tm-value").forEach((inp) => {
      const cid = inp.getAttribute("data-cid");
      inp.addEventListener("input", () => { inp.closest("tr").querySelector("td:nth-child(7)").innerHTML = previewLevels(gOf(cid), { type: (W.overrides[cid] || {}).type || "amount", value: inp.value.trim() }); });
      inp.addEventListener("change", async () => {
        const cur = W.overrides[cid] || {};
        const nv = inp.value.trim();
        if (nv === String(cur.value ?? "")) return;
        { const e = marginRateErr(cur.type || "amount", nv); if (e) { alert(e); draw(); return; } }
        if (!(await ask(`${cid} 티켓 마진을 변경하시겠습니까?`, [[`${cid} 티켓 마진`, lbl(cur), lbl({ type: cur.type || "amount", value: nv })]]))) { draw(); return; }
        W.overrides[cid] = { type: cur.type || "amount", value: nv };
        markDirty(); draw();
      });
    });
    // 카테고리 마스터 적용 — 확인 후 저장
    main.querySelector("#tm_apply").addEventListener("click", async () => {
      const key = main.querySelector("#tm_cat").value;
      const type = main.querySelector("#tm_type").value;
      const val = String(main.querySelector("#tm_val").value || "").trim();
      { const e = marginRateErr(type, val); if (e) { alert(e); return; } }
      if (type && val === "") { alert("마진 값을 입력하세요. (유형 '전역 디폴트' 선택 시에는 값 없이 해당 마스터가 삭제됩니다)"); return; }
      const isPkg = main.querySelector("#tm_target").value === "pkg";
      const tgt = isPkg ? WP.categories : W.categories;
      const label = key === "" ? "전체 카테고리" : key;
      const keys = key === "" ? catOpts.filter((o) => o.v).map((o) => o.v) : [key];
      if (!(await ask(`${isPkg ? "패키지 " : ""}카테고리 마스터 마진을 적용하시겠습니까?`, [["대상", "-", isPkg ? "패키지" : "일반 (티켓 단품)"], [`${label} 마진`, acfSame(keys.map((k) => (isMarginEntry(tgt[k]) ? acfMargin(tgt[k].type, tgt[k].value) : "미설정"))), type ? acfMargin(type, val) : (isPkg ? "미설정 (일반 티켓 마진 사용)" : "전역 디폴트")]]))) return;
      const applyKey = (k) => { if (!type) delete tgt[k]; else tgt[k] = { type, value: val }; };
      keys.forEach(applyKey);
      markDirty();
      draw();
    });
    main.querySelector("#tm_save").addEventListener("click", async () => {
      const rows = draftDiff();
      if (!rows.length) { alert("바뀐 마진이 없습니다."); return; }
      if (!(await adminConfirm({ title: "티켓 마진을 저장하시겠습니까?", rows, note: "저장하면 티켓 판매가(패키지 칸은 패키지 상품)에 바로 반영됩니다.", okText: "저장" }))) return;
      saveTicketMarginMaster(W); savePM();
      origW = clone(W); origWP = clone(WP);
      draw();
      alert(`티켓 마진 ${rows.length}건이 저장되었습니다.`);
    });
  }
  draw();
}

function sortLabel(t) {
  return t === "az" ? "A-Z" : t === "za" ? "Z-A" : t === "popular" ? "인기순" : "가격순(낮은순)";
}
function sectionOn(s, todayStr) {
  if (s.visible === false) return false;
  const st = String(s.period_start || "").slice(0, 10);
  const e = String(s.period_end || "").slice(0, 10);
  if (st && todayStr < st) return false;
  if (e && todayStr > e) return false;
  return true;
}

/* ═══════════════════════════════════════════════════════════════════
 * 추천 섹션 v2 — 라이브 Recommendation v2 구조 (PO 2026-11-26)
 *  - 한 섹션에 숙소·티켓·투어를 함께 담는다. [+ 섹션 추가] 버튼 1개
 *  - 1뎁스 = 숙소(Hotel/Condo) · 티켓(1뎁스 카테고리) · 투어(카테고리, SHOW만)
 *  - 2뎁스 = 숙소 → 숙소(Place) · 티켓 → 상품유형 · 투어 → 없음
 *  - 숙소 수동 선택 = 「상품」 단위(룸온리·패키지) — PO (가)
 *  - 카드 한도 = 한 줄 8장, 탭을 켜면 탭마다 8장 (숙소·티켓·투어 합친 수)
 *  - 기존 섹션(숙소형 room_ids · 티켓형)은 「읽을 때만」 v2 모양으로 바꾼다.
 *    저장소는 관리자가 그 섹션을 저장할 때까지 손대지 않는다 — PO ③ 현재 섹션 유지
 * ═══════════════════════════════════════════════════════════════════ */
const REC_LIMIT = 8;
const REC_SORTS = [["price", "가격 낮은순"], ["az", "A-Z (영문 이름)"], ["za", "Z-A (영문 이름)"], ["popular", "인기순 (최신 등록순)"]];
function recSortLabel(t) { return (REC_SORTS.find((x) => x[0] === t) || REC_SORTS[0])[1]; }
/** 저장된 섹션 1건 → v2 모양 (원본은 바꾸지 않음) */
function recNorm(s) {
  if (!s) return null;
  if (s.v === 2) {
    return { ...s, scope: { stay: [...((s.scope && s.scope.stay) || [])], ticket: [...((s.scope && s.scope.ticket) || [])], tour: [...((s.scope && s.scope.tour) || [])] }, place_ids: [...(s.place_ids || [])], ticket_types: [...(s.ticket_types || [])], items: (s.items || []).map((x) => ({ k: x.k, id: x.id })) };
  }
  const base = {
    id: s.id, v: 2, legacy: s.type === "ticket" ? "ticket" : "stay",
    title_ko: s.title_ko || "", title_en: s.title_en || "", title_zh: s.title_zh || "",
    subtitle_ko: s.subtitle_ko || "", subtitle_en: s.subtitle_en || "", subtitle_zh: s.subtitle_zh || "",
    visible: s.visible !== false, period_start: s.period_start || "", period_end: s.period_end || "",
    viewall_use: !!s.viewall_use, viewall_label_ko: s.viewall_label_ko || "", viewall_label_en: s.viewall_label_en || "", viewall_label_zh: s.viewall_label_zh || "", viewall_url: s.viewall_url || "",
    order: s.order ?? 0, created_at: s.created_at, updated_at: s.updated_at,
  };
  if (s.type === "ticket") {
    const cats = (s.ticket_cats || []).length ? [...s.ticket_cats] : null; // 비어 있으면 = 전체 카테고리(이전 의미)
    return { ...base, scope: { stay: [], ticket: cats || [], tour: [] }, ticket_all: !cats, place_ids: [], ticket_types: [], mode: s.ticket_mode === "manual" ? "manual" : "auto", sort_type: s.ticket_sort === "name" ? "az" : "price", items: (s.ticket_product_ids || []).map((id) => ({ k: "ticket", id })), tab_enabled: false, viewall_url: s.viewall_url || "#/ticket/search" };
  }
  return { ...base, scope: { stay: [...(s.cat_1depth || [])], ticket: [], tour: [] }, place_ids: [...(s.place_ids || [])], ticket_types: [], mode: s.room_mode === "manual" ? "manual" : "auto", sort_type: s.sort_type || "price", items: (s.room_ids || []).map((id) => ({ k: "room", id })), tab_enabled: !!s.tab_enabled };
}
function recTicketScope(n) { return n.ticket_all ? ticketTopCategories().map((c) => c.name_ko) : n.scope.ticket; }
/** 어드민 후보 목록 — 판매 중(on) 여부는 프런트 규칙을 단순화한 확인용 */
function recPoolAdmin() {
  const today = rsvTodayYmd();
  const saleOk = (p) => (!p.sale_start_date || today >= p.sale_start_date) && (!p.sale_end_date || today <= p.sale_end_date);
  const places = loadPlaces(), rooms = loadRooms();
  const plById = new Map(places.map((p) => [p.id, p])), rmById = new Map(rooms.map((r) => [r.id, r]));
  const catOf = (pl) => (pl && String(pl.category || "").toUpperCase() === "CONDO" ? "condo" : "hotel");
  const out = [];
  loadProducts().forEach((p) => {
    const rm = rmById.get(p.room_id); if (!rm) return;
    const pl = plById.get(rm.place_id);
    const pkg = p.product_type === PRODUCT_TYPE.PACKAGE;
    out.push({ k: "stay", id: p.id, name: p.name_en || p.name_ko || p.product_code || "상품", sub: rm.room_name_en || rm.room_name || rm.rm_typ_cd || "", place_id: rm.place_id, place: pl ? pl.place_name : "", cat: catOf(pl), pkg,
      on: p.visibility !== "N" && rm.visibility !== "HIDE" && !!pl && pl.visibility !== "HIDE" && (!pkg || (p.pkg_tickets || []).length > 0), created: p.created_at || "" });
  });
  rooms.forEach((r) => { const pl = plById.get(r.place_id); out.push({ k: "room", id: r.id, name: r.room_name_en || r.room_name || r.rm_typ_cd || "객실", sub: "", place_id: r.place_id, place: pl ? pl.place_name : "", cat: catOf(pl), on: r.visibility !== "HIDE" && !!pl && pl.visibility !== "HIDE", created: r.created_at || "" }); });
  loadTicketProducts().forEach((p) => out.push({ k: "ticket", id: p.id, name: p.name_en || p.name_zh || p.product_code || "티켓", sub: [p.category_1, p.category_2].filter(Boolean).join(" > "), cat1: p.category_1 || "", cat2: p.category_2 || "", on: p.visibility !== "N" && saleOk(p), created: p.created_at || "" }));
  const tcats = new Map(loadTourCategories().map((c) => [c.id, c]));
  loadTourProducts().forEach((p) => { const c = tcats.get(p.category_id); out.push({ k: "tour", id: p.id, name: p.name_en || p.name_zh || p.code || "투어", sub: c ? c.name_en || c.name_zh || "" : "", cat: p.category_id, on: p.visibility !== "N" && !!c && c.visibility !== "N" && saleOk(p) && (p.options || []).some((o) => o.visibility !== "N"), created: p.created_at || p.updated || "" }); });
  return out;
}
/** 후보가 섹션 범위(1뎁스·2뎁스) 안에 있는지 */
function recInScope(n, it) {
  if (it.k === "stay" || it.k === "room") return n.scope.stay.includes(it.cat) && (!n.place_ids.length || n.place_ids.includes(it.place_id));
  if (it.k === "ticket") {
    if (!recTicketScope(n).includes(it.cat1)) return false;
    const ts = n.ticket_types.filter((t) => t.startsWith(it.cat1 + ">"));
    return !ts.length || ts.includes(it.cat1 + ">" + it.cat2);
  }
  if (it.k === "tour") return n.scope.tour.includes(it.cat);
  return false;
}
/** 탭 칸 — 숙소: 2뎁스 숙소(없으면 Hotel/Condo) · 티켓: 상품유형(없으면 카테고리) · 투어: 카테고리 */
function recSlots(n) {
  const out = [];
  const plName = new Map(loadPlaces().map((p) => [p.id, p.place_name]));
  if (n.place_ids.length) n.place_ids.forEach((pid) => out.push({ key: "pl:" + pid, label: plName.get(pid) || pid }));
  else n.scope.stay.forEach((c) => out.push({ key: "sc:" + c, label: c === "condo" ? "Condo" : "Hotel" }));
  recTicketScope(n).forEach((c1) => {
    const ts = n.ticket_types.filter((t) => t.startsWith(c1 + ">"));
    if (ts.length) ts.forEach((t) => out.push({ key: "tt:" + t, label: t.replace(">", " > ") }));
    else out.push({ key: "tc:" + c1, label: c1 });
  });
  const tc = new Map(loadTourCategories().map((c) => [c.id, c]));
  n.scope.tour.forEach((id) => out.push({ key: "to:" + id, label: (tc.get(id) && (tc.get(id).name_en || tc.get(id).name_zh)) || id }));
  return out;
}
function recSlotOf(n, it) {
  if (it.k === "stay" || it.k === "room") return n.place_ids.length ? "pl:" + it.place_id : "sc:" + it.cat;
  if (it.k === "ticket") { const t = it.cat1 + ">" + it.cat2; return n.ticket_types.includes(t) ? "tt:" + t : "tc:" + it.cat1; }
  return "to:" + it.cat;
}
const REC_KIND = { stay: "숙소", room: "객실", ticket: "티켓", tour: "투어" };
function recKindBadge(it) {
  if (it.k === "stay") return it.pkg ? `<span class="rec-b rec-b-pkg">숙소 · 패키지</span>` : `<span class="rec-b rec-b-stay">숙소 · 룸온리</span>`;
  if (it.k === "room") return `<span class="rec-b rec-b-room" title="이전 방식(객실 단위)으로 고른 항목 — 그대로 노출됩니다">객실 · 이전 방식</span>`;
  if (it.k === "ticket") return `<span class="rec-b rec-b-tk">티켓</span>`;
  return `<span class="rec-b rec-b-tour">투어</span>`;
}
/** 목록 '대상'·'범위'·'선택' 칸 */
function recScopeTags(n) {
  const tags = [];
  if (n.scope.stay.length) tags.push(`<span class="rec-b rec-b-stay">숙소</span> ${n.scope.stay.map((c) => (c === "condo" ? "Condo" : "Hotel")).join(", ")}`);
  const tk = recTicketScope(n);
  if (tk.length) tags.push(`<span class="rec-b rec-b-tk">티켓</span> ${escapeHtml(n.ticket_all ? "전체" : tk.join(", "))}`);
  if (n.scope.tour.length) { const tc = new Map(loadTourCategories().map((c) => [c.id, c])); tags.push(`<span class="rec-b rec-b-tour">투어</span> ${escapeHtml(n.scope.tour.map((id) => (tc.get(id) && (tc.get(id).name_en || tc.get(id).name_zh)) || id).join(", "))}`); }
  return tags.join("<br>") || "-";
}
function recRangeText(n) {
  const parts = [];
  if (n.place_ids.length) { const pn = new Map(loadPlaces().map((p) => [p.id, p.place_name])); parts.push(n.place_ids.map((id) => pn.get(id) || "?").join(", ")); }
  if (n.ticket_types.length) parts.push(n.ticket_types.map((t) => t.replace(">", " > ")).join(", "));
  return parts.join(" / ") || "전체";
}
function recSelText(n, pool) {
  if (n.mode !== "manual") return `자동 · ${recSortLabel(n.sort_type)}`;
  const byKey = new Map(pool.map((x) => [x.k + ":" + x.id, x]));
  const live = n.items.filter((x) => { const it = byKey.get(x.k + ":" + x.id); return it && it.on && recInScope(n, it); }).length;
  return `수동 · 카드 ${live}장`;
}

/** 메인관리 > 추천 섹션 영역 (목록) — ≡ 끌어서 순서 변경 · 놓으면 바로 저장 */
function recSectionAreaHtml() {
  const list = loadMainSection().slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const pool = recPoolAdmin();
  const today = rsvTodayYmd();
  const rows = list.length
    ? list.map((s) => {
        const n = recNorm(s);
        const on = sectionOn(s, today);
        const period = n.period_start || n.period_end ? `${escapeHtml(n.period_start || "")} ~ ${escapeHtml(n.period_end || "")}` : "상시";
        return `<tr class="rec-row" draggable="true" data-id="${escapeAttr(s.id)}">
          <td class="rec-drag" title="끌어서 순서 변경">≡</td>
          <td style="font-weight:600">${escapeHtml(n.title_ko || n.title_en || "-")}</td>
          <td class="rec-td-scope">${recScopeTags(n)}</td>
          <td style="font-size:11px">${escapeHtml(recRangeText(n))}</td>
          <td style="font-size:11px">${escapeHtml(recSelText(n, pool))}</td>
          <td style="font-size:11px">${n.tab_enabled ? "ON" : "OFF"}</td>
          <td style="font-size:11px">${period}</td>
          <td><span class="badge ${on ? "on" : "off"}">${on ? "SHOW" : "HIDE"}</span></td>
          <td style="white-space:nowrap"><button type="button" class="btn btn-ghost js-sec-edit" data-id="${escapeAttr(s.id)}">수정</button> <button type="button" class="btn btn-ghost js-sec-del" data-id="${escapeAttr(s.id)}">삭제</button></td>
        </tr>`;
      }).join("")
    : `<tr><td colspan="9" class="muted" style="padding:12px">등록된 섹션이 없습니다. [+ 섹션 추가]로 등록하세요.</td></tr>`;
  return `
    <div class="card" style="border:1.5px solid #6366f1;margin-top:16px">
      <h3 class="section-title" style="color:#3730a3">★ 추천 섹션 영역</h3>
      <div class="rec-guide">한 섹션에 <b>숙소 · 티켓 · 투어</b>를 함께 담을 수 있습니다. 왼쪽 <b>≡</b>를 끌어 순서를 바꾸면 바로 저장됩니다.<br>상태 SHOW = 노출 ON이고 오늘이 노출 기간 안. 판매 중인 상품이 없으면 SHOW여도 홈에 나오지 않습니다.</div>
      <div style="font-size:10px;color:#888;margin:8px 0 5px">섹션 목록 (${list.length}개)</div>
      <div class="product-inv-wrap"><table class="room-list-table rec-list"><thead><tr><th style="width:34px"></th><th>섹션 제목(KO)</th><th>대상 (1뎁스)</th><th>범위 (2뎁스)</th><th>선택</th><th>탭</th><th>노출 기간</th><th>상태</th><th>작업</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div style="margin-top:8px"><a href="#/main-management/section/new" class="btn js-sec-add">+ 섹션 추가</a></div>
    </div>`;
}
function recToast(msg) {
  document.querySelectorAll(".rec-toast").forEach((x) => x.remove());
  const t = document.createElement("div"); t.className = "rec-toast"; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}
function wireRecSectionArea(main, rerender) {
  main.querySelectorAll(".js-sec-edit").forEach((b) => b.addEventListener("click", () => navigate("main-management/section/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-sec-del").forEach((b) => b.addEventListener("click", async () => {
    const s = loadMainSection().find((x) => x.id === b.getAttribute("data-id")); if (!s) return;
    const ok = await adminConfirm({ title: "이 추천 섹션을 삭제할까요?", desc: `「${s.title_ko || s.title_en || "-"}」`, note: "홈 설정만 지웁니다. 숙소·티켓·투어 상품과 예약은 그대로 남습니다.", okText: "삭제" });
    if (!ok) return;
    saveMainSection(loadMainSection().filter((x) => x.id !== s.id));
    rerender();
  }));
  // ≡ 끌어서 순서 변경 → 놓으면 저장
  const tbody = main.querySelector(".rec-list tbody"); if (!tbody) return;
  let dragId = null;
  tbody.querySelectorAll("tr.rec-row").forEach((tr) => {
    tr.addEventListener("dragstart", (e) => { dragId = tr.dataset.id; tr.classList.add("rec-dragging"); try { e.dataTransfer.setData("text/plain", dragId); e.dataTransfer.effectAllowed = "move"; } catch (er) {} });
    tr.addEventListener("dragend", () => { tr.classList.remove("rec-dragging"); tbody.querySelectorAll(".rec-over").forEach((x) => x.classList.remove("rec-over")); });
    tr.addEventListener("dragover", (e) => { e.preventDefault(); tbody.querySelectorAll(".rec-over").forEach((x) => x.classList.remove("rec-over")); tr.classList.add("rec-over"); });
    tr.addEventListener("drop", (e) => {
      e.preventDefault();
      const from = dragId || (e.dataTransfer && e.dataTransfer.getData("text/plain")); const to = tr.dataset.id;
      if (!from || from === to) return;
      const ids = [...tbody.querySelectorAll("tr.rec-row")].map((x) => x.dataset.id);
      const fi = ids.indexOf(from), ti = ids.indexOf(to); // 아래로 끌면 놓은 행 뒤, 위로 끌면 앞
      ids.splice(fi, 1); ids.splice(ti, 0, from);
      recSaveOrder(ids);
      rerender();
      recToast("섹션 순서를 저장했습니다.");
    });
  });
}
/** 순서만 바꿔 저장 (다른 값은 손대지 않음) */
function recSaveOrder(ids) {
  const list = loadMainSection();
  ids.forEach((id, i) => { const s = list.find((x) => x.id === id); if (s) s.order = i; });
  saveMainSection(list);
}

/** S12-C 추천 섹션 등록·수정 (숙소·티켓·투어 통합) */
function renderRecSectionForm(main, editId) {
  if (typeof ensureTicketStores === "function") ensureTicketStores();
  const all = loadMainSection();
  const src = editId ? all.find((s) => s.id === editId) : null;
  const n0 = src ? recNorm(src) : null;
  const S = n0
    ? { ...n0, scope: { ...n0.scope, ticket: recTicketScope(n0) } }
    : { id: uid(), v: 2, title_ko: "", title_en: "", title_zh: "", subtitle_ko: "", subtitle_en: "", subtitle_zh: "", visible: true, period_start: "", period_end: "", viewall_use: false, viewall_label_ko: "", viewall_label_en: "", viewall_label_zh: "", viewall_url: "", scope: { stay: [], ticket: [], tour: [] }, place_ids: [], ticket_types: [], mode: "auto", sort_type: "price", items: [], tab_enabled: false, order: all.length ? Math.max(...all.map((x) => x.order ?? 0)) + 1 : 0 };
  delete S.ticket_all;
  const hadItems = S.items.length;
  const snap = () => JSON.stringify({ ...S, popup: undefined });
  let base = snap();
  S.popup = false;
  const places = loadPlaces();
  const tops = ticketTopCategories();
  const tourCats = loadTourCategories().filter((c) => c.visibility !== "N").sort((a, b) => (a.order || 0) - (b.order || 0));
  const pool = recPoolAdmin();
  const byKey = new Map(pool.map((x) => [x.k + ":" + x.id, x]));
  const catOf = (pl) => (String(pl.category || "").toUpperCase() === "CONDO" ? "condo" : "hotel");
  const inp = "width:100%;padding:8px;border:1px solid #ddd;border-radius:6px";

  function sync() {
    const v = (id) => main.querySelector("#" + id);
    ["title_ko", "title_en", "title_zh", "subtitle_ko", "subtitle_en", "subtitle_zh", "viewall_label_ko", "viewall_label_en", "viewall_label_zh", "viewall_url", "period_start", "period_end"].forEach((k) => { if (v("rf_" + k)) S[k] = v("rf_" + k).value; });
    if (v("rf_visible")) S.visible = v("rf_visible").value === "on";
    if (v("rf_va_use")) S.viewall_use = v("rf_va_use").value === "on";
    if (v("rf_sort")) S.sort_type = v("rf_sort").value;
    if (v("rf_tab")) S.tab_enabled = v("rf_tab").value === "on";
    if (main.querySelector(".rf-mode")) S.mode = (main.querySelector(".rf-mode:checked") || {}).value === "manual" ? "manual" : "auto";
    if (main.querySelector(".rf-d1")) {
      S.scope = { stay: [], ticket: [], tour: [] };
      main.querySelectorAll(".rf-d1:checked").forEach((c) => S.scope[c.dataset.d].push(c.value));
    }
    if (main.querySelector(".rf-pl")) S.place_ids = [...main.querySelectorAll(".rf-pl:checked")].map((c) => c.value);
    if (main.querySelector(".rf-tt")) S.ticket_types = [...main.querySelectorAll(".rf-tt:checked")].map((c) => c.value);
    // 1뎁스에서 빠진 2뎁스·수동 상품 정리 (라이브: 카테고리 체크를 풀면 그 카테고리 상품도 섹션에서 빠짐)
    const okPl = new Set(places.filter((p) => S.scope.stay.includes(catOf(p))).map((p) => p.id));
    S.place_ids = S.place_ids.filter((id) => okPl.has(id));
    S.ticket_types = S.ticket_types.filter((t) => S.scope.ticket.includes(t.split(">")[0]));
    S.items = S.items.filter((x) => { const it = byKey.get(x.k + ":" + x.id); return !it || recInScope(S, it); });
    if (recSlots(S).length < 2) S.tab_enabled = false;
  }
  /** 카드 수 — 탭 OFF: 한 줄 / 탭 ON: 탭(칸)마다 */
  function counts() {
    const slots = recSlots(S);
    const valid = S.items.map((x) => byKey.get(x.k + ":" + x.id)).filter((it) => it && it.on && recInScope(S, it));
    const per = new Map(slots.map((s) => [s.key, 0]));
    valid.forEach((it) => { const k = recSlotOf(S, it); per.set(k, (per.get(k) || 0) + 1); });
    const tabs = S.tab_enabled && slots.length >= 2;
    return { slots, valid: valid.length, per, tabs, limit: tabs ? slots.length * REC_LIMIT : REC_LIMIT, over: tabs ? [...per.values()].some((c) => c > REC_LIMIT) : valid.length > REC_LIMIT };
  }
  /** 자동 미리보기 — 지금 기준 만들어지는 카드 수 */
  function autoPreview() {
    const c = pool.filter((it) => it.k !== "room" && it.on && recInScope(S, it));
    const slots = recSlots(S);
    if (S.tab_enabled && slots.length >= 2) { const per = new Map(); c.forEach((it) => { const k = recSlotOf(S, it); per.set(k, Math.min(REC_LIMIT, (per.get(k) || 0) + 1)); }); return [...per.values()].reduce((a, b) => a + b, 0); }
    return Math.min(REC_LIMIT, c.length);
  }
  function d1Html() {
    const chk = (d, v, lab) => `<label class="rec-chk"><input type="checkbox" class="rf-d1" data-d="${d}" value="${escapeAttr(v)}" ${S.scope[d].includes(v) ? "checked" : ""}> ${escapeHtml(lab)}</label>`;
    return `<div class="rec-d1">
      <div class="rec-d1-col"><div class="rec-d1-h"><span class="rec-b rec-b-stay">숙소</span></div>${chk("stay", "hotel", "Hotel")}${chk("stay", "condo", "Condo")}</div>
      <div class="rec-d1-col"><div class="rec-d1-h"><span class="rec-b rec-b-tk">티켓</span></div>${tops.map((t) => chk("ticket", t.name_ko, t.name_ko + (t.name_en ? " · " + t.name_en : ""))).join("") || `<span class="muted">티켓 카테고리 없음</span>`}</div>
      <div class="rec-d1-col"><div class="rec-d1-h"><span class="rec-b rec-b-tour">투어</span></div>${tourCats.map((c) => chk("tour", c.id, c.name_en || c.name_zh || c.id)).join("") || `<span class="muted">노출 중인 투어 카테고리 없음</span>`}</div>
    </div>`;
  }
  function d2Html() {
    const blocks = [];
    if (S.scope.stay.length) {
      const pl = places.filter((p) => S.scope.stay.includes(catOf(p)));
      blocks.push(`<div class="rec-d2"><div class="rec-d2-h"><span class="rec-b rec-b-stay">숙소</span> 숙소 선택 <span class="muted">— 고르지 않으면 체크한 Hotel/Condo 전체. 고르면 고른 숙소만</span></div>${pl.map((p) => `<label class="rec-chk"><input type="checkbox" class="rf-pl" value="${escapeAttr(p.id)}" ${S.place_ids.includes(p.id) ? "checked" : ""}> ${escapeHtml(p.place_name)}</label>`).join("") || `<span class="muted">숙소 없음</span>`}</div>`);
    }
    if (S.scope.ticket.length) {
      const rows = S.scope.ticket.map((c1) => {
        const top = tops.find((t) => t.name_ko === c1);
        const subs = top ? ticketSubCategories(top.id) : [];
        return `<div class="rec-d2-row"><b>${escapeHtml(c1)}</b> ${subs.length ? subs.map((s) => `<label class="rec-chk"><input type="checkbox" class="rf-tt" value="${escapeAttr(c1 + ">" + s.name_ko)}" ${S.ticket_types.includes(c1 + ">" + s.name_ko) ? "checked" : ""}> ${escapeHtml(s.name_ko)}</label>`).join("") : `<span class="muted">상품유형 없음 — 카테고리 전체</span>`}</div>`;
      }).join("");
      blocks.push(`<div class="rec-d2"><div class="rec-d2-h"><span class="rec-b rec-b-tk">티켓</span> 상품유형 선택 <span class="muted">— 상품유형을 고르지 않은 카테고리는 전체</span></div>${rows}</div>`);
    }
    if (S.scope.tour.length) blocks.push(`<div class="rec-d2"><div class="rec-d2-h"><span class="rec-b rec-b-tour">투어</span> 2뎁스 없음 <span class="muted">— 체크한 카테고리의 판매 중 상품 전체</span></div></div>`);
    return blocks.join("") || `<p class="field-hint" style="color:#f59e0b">▲ 1뎁스를 먼저 체크하면 2뎁스 선택이 나옵니다.</p>`;
  }
  function itemsHtml(c) {
    if (!S.items.length) return `<p class="muted" style="padding:8px 4px">고른 상품이 없습니다. [상품 선택]으로 추가하세요.</p>`;
    const slotLabel = new Map(c.slots.map((s) => [s.key, s.label]));
    return S.items.map((x, i) => {
      const it = byKey.get(x.k + ":" + x.id);
      const bad = !it ? "삭제된 상품" : !it.on ? "판매 중 아님 — 빼고 저장하세요" : "";
      return `<div class="rec-item ${bad ? "rec-item-bad" : ""}" draggable="true" data-i="${i}">
        <span class="rec-drag" title="끌어서 순서 변경">≡</span>
        ${it ? recKindBadge(it) : `<span class="rec-b">${REC_KIND[x.k] || x.k}</span>`}
        <span class="rec-item-n">${escapeHtml(it ? it.name : x.id)}${it && (it.place || it.sub) ? `<small>${escapeHtml([it.place, it.sub].filter(Boolean).join(" · "))}</small>` : ""}</span>
        ${c.tabs && it ? `<span class="rec-item-tab">탭: ${escapeHtml(slotLabel.get(recSlotOf(S, it)) || "-")}</span>` : ""}
        ${bad ? `<span class="rec-item-err">${bad}</span>` : ""}
        <button type="button" class="btn btn-ghost btn-danger rf-rm" data-i="${i}" style="padding:1px 8px">빼기</button>
      </div>`;
    }).join("");
  }
  function popupHtml() {
    const cand = pool.filter((it) => it.k !== "room" && it.on && recInScope(S, it));
    const sel = new Set(S.items.map((x) => x.k + ":" + x.id));
    const row = (it) => `<label class="rec-pick ${sel.has(it.k + ":" + it.id) ? "on" : ""}"><input type="checkbox" class="rf-pick" value="${escapeAttr(it.k + ":" + it.id)}" ${sel.has(it.k + ":" + it.id) ? "checked" : ""}> ${recKindBadge(it)} <span>${escapeHtml(it.name)}${it.sub ? `<small>${escapeHtml(it.sub)}</small>` : ""}</span></label>`;
    const grp = (title, list, keyFn) => {
      if (!list.length) return "";
      const m = new Map(); list.forEach((it) => { const k = keyFn(it); if (!m.has(k)) m.set(k, []); m.get(k).push(it); });
      return `<div class="rec-pick-g">${title}</div>${[...m.entries()].map(([k, arr]) => `<div class="rec-pick-sub">${escapeHtml(k)}</div>${arr.map(row).join("")}`).join("")}`;
    };
    const tcn = new Map(loadTourCategories().map((c) => [c.id, c.name_en || c.name_zh || c.id]));
    const body = grp("숙소 상품 (룸온리 · 패키지)", cand.filter((x) => x.k === "stay"), (x) => x.place || "숙소")
      + grp("티켓 상품", cand.filter((x) => x.k === "ticket"), (x) => x.cat1 || "티켓")
      + grp("투어 상품", cand.filter((x) => x.k === "tour"), (x) => tcn.get(x.cat) || "투어");
    return `<div class="rsv-modal-back rec-pop-back" id="rf_pop">
      <div class="rec-pop" role="dialog" aria-modal="true">
        <div class="rec-pop-h">상품 선택 <span>체크: <b id="rf_pick_n">${S.items.filter((x) => x.k !== "room").length}</b></span></div>
        <div class="rec-pop-guide">판매 중인 상품만 나옵니다. 숙소는 <b>상품 단위</b>(룸온리 · 패키지)로 고릅니다.</div>
        <div class="rec-pop-b">${body || `<p class="muted" style="padding:16px">고를 수 있는 상품이 없습니다. 1뎁스·2뎁스를 확인하세요.</p>`}</div>
        <div class="rec-pop-f"><button type="button" class="btn" id="rf_pick_cancel">취소</button><button type="button" class="btn btn-primary" id="rf_pick_apply">적용</button></div>
      </div></div>`;
  }
  function render() {
    const c = counts();
    const slots = c.slots;
    const tabBlock = slots.length >= 2
      ? `<label class="field"><span>탭 분리</span><select id="rf_tab" style="${inp}"><option value="off" ${!S.tab_enabled ? "selected" : ""}>OFF — 한 줄 (최대 ${REC_LIMIT}장)</option><option value="on" ${S.tab_enabled ? "selected" : ""}>ON — 「전체」 탭 + 칸마다 탭 (칸마다 최대 ${REC_LIMIT}장)</option></select></label>
         <div class="rec-slots">탭 칸 ${slots.length}개: ${slots.map((s) => `<span>${escapeHtml(s.label)}</span>`).join("")}</div>`
      : `<p class="field-hint">탭 분리는 탭 칸이 <b>2개 이상</b>일 때 켤 수 있습니다. (지금 ${slots.length}개 · 칸 = 숙소[2뎁스 숙소, 없으면 Hotel/Condo] · 티켓[상품유형, 없으면 카테고리] · 투어 카테고리)</p>`;
    const cntLine = `<div class="rec-cnt ${c.over ? "over" : ""}">카드: <b>${c.valid}</b> / ${c.limit}${c.tabs ? ` &nbsp;·&nbsp; ${slots.map((s) => `<span class="${(c.per.get(s.key) || 0) > REC_LIMIT ? "over" : ""}">${escapeHtml(s.label)} ${c.per.get(s.key) || 0}/${REC_LIMIT}</span>`).join(" ")}` : ""}${c.over ? ` — <b>${REC_LIMIT}장을 넘었습니다. 저장할 수 없습니다.</b>` : ""}</div>`;
    const selBlock = S.mode === "manual"
      ? `<div style="display:flex;align-items:center;gap:10px;margin:8px 0"><button type="button" class="btn" id="rf_pick">상품 선택</button>${cntLine}</div>
         <div class="rec-items" id="rf_items">${itemsHtml(c)}</div>
         <p class="field-hint">≡를 끌어 순서를 정합니다. 매진된 숙소·투어는 순서와 관계없이 예약 가능한 카드 뒤에 표시됩니다.</p>`
      : `<label class="field" style="margin-top:8px"><span>정렬 기준</span><select id="rf_sort" style="${inp}">${REC_SORTS.map(([v, l]) => `<option value="${v}" ${S.sort_type === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
         <p class="field-hint">판매 중인 상품을 정렬해 앞에서부터 ${REC_LIMIT}장${S.tab_enabled ? "(탭마다)" : ""} 표시합니다. 지금 기준 카드 <b id="rf_auto_n">${autoPreview()}</b>장.${hadItems ? ` <span style="color:#dc2626">자동으로 저장하면 수동으로 고른 상품 ${hadItems}개가 지워집니다.</span>` : ""}</p>`;
    main.innerHTML = `
      <h2 class="page-title">추천 섹션 ${src ? "수정" : "등록"}</h2>
      <p class="page-desc">홈 히어로 아래에 나오는 추천 섹션입니다. 한 섹션에 숙소 · 티켓 · 투어를 함께 담을 수 있습니다.${n0 && n0.legacy ? `<br><b>이전 방식으로 만든 섹션입니다.</b> 기존 설정을 그대로 불러왔고, 저장하면 새 방식으로 저장됩니다.${n0.items.some((x) => x.k === "room") ? " 이전에 객실 단위로 고른 항목은 「객실 · 이전 방식」으로 그대로 남습니다." : ""}` : ""}</p>

      <div class="card">
        <h3 class="section-title">① 기본 정보</h3>
        <div class="rec-grid3">
          <label class="field"><span>타이틀 KO <span style="color:#e74c3c">*</span></span><input id="rf_title_ko" value="${escapeAttr(S.title_ko)}" style="${inp}" placeholder="예) 이번 주 추천"></label>
          <label class="field"><span>타이틀 EN</span><input id="rf_title_en" value="${escapeAttr(S.title_en)}" style="${inp}"></label>
          <label class="field"><span>타이틀 ZH (간체)</span><input id="rf_title_zh" value="${escapeAttr(S.title_zh)}" style="${inp}"></label>
          <label class="field"><span>서브타이틀 KO</span><input id="rf_subtitle_ko" value="${escapeAttr(S.subtitle_ko)}" style="${inp}"></label>
          <label class="field"><span>서브타이틀 EN</span><input id="rf_subtitle_en" value="${escapeAttr(S.subtitle_en)}" style="${inp}"></label>
          <label class="field"><span>서브타이틀 ZH (간체)</span><input id="rf_subtitle_zh" value="${escapeAttr(S.subtitle_zh)}" style="${inp}"></label>
        </div>
        <div class="rec-ai"><button type="button" class="btn" id="rf_ai">AI 번역 (EN + ZH)</button> <label class="rec-chk"><input type="checkbox" id="rf_ai_over"> 이미 입력한 번역도 덮어쓰기</label> <span class="muted">한국어 제목 · 부제 · 버튼명으로 채웁니다(프로토는 더미 번역). 저장해야 반영됩니다.</span></div>
        <div class="rec-grid3">
          <label class="field"><span>노출</span><select id="rf_visible" style="${inp}"><option value="on" ${S.visible ? "selected" : ""}>ON</option><option value="off" ${!S.visible ? "selected" : ""}>OFF</option></select></label>
          <label class="field"><span>노출 시작일 <span class="muted">비우면 제한 없음</span></span><input id="rf_period_start" type="date" value="${escapeAttr(S.period_start)}" style="${inp}"></label>
          <label class="field"><span>노출 종료일 <span class="muted">종료일 당일까지</span></span><input id="rf_period_end" type="date" value="${escapeAttr(S.period_end)}" style="${inp}"></label>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">② 대상 — 1뎁스 <span style="color:#e74c3c">*</span> <span class="muted" style="font-size:12px;font-weight:400">숙소 · 티켓 · 투어 중 1개 이상 (함께 체크 가능)</span></h3>
        ${d1Html()}
        <h3 class="section-title" style="margin-top:14px">③ 범위 — 2뎁스</h3>
        ${d2Html()}
        <div style="margin-top:12px">${tabBlock}</div>
      </div>

      <div class="card">
        <h3 class="section-title">④ 상품 선택 방식</h3>
        <div class="rec-mode"><label class="rec-chk"><input type="radio" name="rf_mode" class="rf-mode" value="auto" ${S.mode !== "manual" ? "checked" : ""}> 자동 (Auto)</label><label class="rec-chk"><input type="radio" name="rf_mode" class="rf-mode" value="manual" ${S.mode === "manual" ? "checked" : ""}> 수동 (Manual) — 상품을 직접 고르고 순서를 정함</label></div>
        ${selBlock}
      </div>

      <div class="card">
        <h3 class="section-title">⑤ 전체보기 (View All)</h3>
        <div class="rec-grid3">
          <label class="field"><span>사용</span><select id="rf_va_use" style="${inp}"><option value="off" ${!S.viewall_use ? "selected" : ""}>OFF</option><option value="on" ${S.viewall_use ? "selected" : ""}>ON</option></select></label>
          ${S.viewall_use ? `<label class="field" style="grid-column:span 2"><span>링크 <span style="color:#e74c3c">*</span> <span class="muted">내부 = / 또는 #/ 로 시작 · 외부 = https:// (새 탭)</span></span><input id="rf_viewall_url" value="${escapeAttr(S.viewall_url)}" style="${inp}" placeholder="예) #/search  ·  https://..."></label>
          <label class="field"><span>버튼명 KO <span style="color:#e74c3c">*</span></span><input id="rf_viewall_label_ko" value="${escapeAttr(S.viewall_label_ko)}" style="${inp}" placeholder="전체보기"></label>
          <label class="field"><span>버튼명 EN</span><input id="rf_viewall_label_en" value="${escapeAttr(S.viewall_label_en)}" style="${inp}" placeholder="View All"></label>
          <label class="field"><span>버튼명 ZH</span><input id="rf_viewall_label_zh" value="${escapeAttr(S.viewall_label_zh)}" style="${inp}"></label>` : ""}
        </div>
      </div>

      <div class="wizard-actions wizard-actions--sticky">
        <button type="button" class="btn" id="rf_list">목록</button>
        <div class="wizard-actions-trailing">
          <button type="button" class="btn" id="rf_cancel">취소</button>
          <button type="button" class="btn btn-primary" id="rf_save" style="background:#10b981;border-color:#10b981">${src ? "저장" : "등록"}</button>
        </div>
      </div>
      <p id="rf_err" class="error" style="min-height:20px"></p>
      ${S.popup ? popupHtml() : ""}`;
    wire();
  }
  function rer() { sync(); render(); }
  function leave() {
    sync();
    if (snap() !== base && !confirm("저장하지 않은 변경 사항이 있습니다. 버리고 나갈까요?")) return;
    navigate("main-management");
  }
  function wire() {
    main.querySelectorAll(".rf-d1, .rf-pl, .rf-tt, .rf-mode").forEach((el) => el.addEventListener("change", rer));
    ["rf_tab", "rf_va_use", "rf_sort"].forEach((id) => main.querySelector("#" + id)?.addEventListener("change", rer));
    main.querySelector("#rf_list").addEventListener("click", leave);
    main.querySelector("#rf_cancel").addEventListener("click", leave);
    main.querySelector("#rf_ai").addEventListener("click", () => {
      sync();
      const over = main.querySelector("#rf_ai_over").checked;
      let n = 0;
      [["title", "제목"], ["subtitle", "부제"], ["viewall_label", "버튼"]].forEach(([k]) => {
        const ko = String(S[k + "_ko"] || "").trim(); if (!ko) return;
        if (over || !S[k + "_en"]) { S[k + "_en"] = `${ko} (EN · AI 더미)`; n++; }
        if (over || !S[k + "_zh"]) { S[k + "_zh"] = `${ko} (ZH · AI 더미)`; n++; }
      });
      render();
      recToast(n ? `번역 ${n}칸을 채웠습니다. 저장해야 반영됩니다.` : "채울 칸이 없습니다(한국어가 비었거나 이미 번역됨).");
    });
    main.querySelectorAll(".rf-rm").forEach((b) => b.addEventListener("click", () => { sync(); S.items.splice(Number(b.dataset.i), 1); render(); }));
    // 수동 목록 ≡ 끌기
    const box = main.querySelector("#rf_items");
    if (box) {
      let from = null;
      box.querySelectorAll(".rec-item").forEach((el) => {
        el.addEventListener("dragstart", (e) => { from = Number(el.dataset.i); el.classList.add("rec-dragging"); try { e.dataTransfer.setData("text/plain", String(from)); } catch (er) {} });
        el.addEventListener("dragend", () => el.classList.remove("rec-dragging"));
        el.addEventListener("dragover", (e) => { e.preventDefault(); box.querySelectorAll(".rec-over").forEach((x) => x.classList.remove("rec-over")); el.classList.add("rec-over"); });
        el.addEventListener("drop", (e) => {
          e.preventDefault();
          const f = from != null ? from : Number(e.dataTransfer.getData("text/plain")); const t = Number(el.dataset.i);
          if (Number.isNaN(f) || f === t) return;
          sync(); const [m] = S.items.splice(f, 1); S.items.splice(t, 0, m); render();
        });
      });
    }
    main.querySelector("#rf_pick")?.addEventListener("click", () => { sync(); S.popup = true; render(); document.body.style.overflow = "hidden"; });
    if (S.popup) {
      const temp = new Set(S.items.filter((x) => x.k !== "room").map((x) => x.k + ":" + x.id));
      main.querySelectorAll(".rf-pick").forEach((cb) => cb.addEventListener("change", () => {
        if (cb.checked) temp.add(cb.value); else temp.delete(cb.value);
        cb.closest(".rec-pick").classList.toggle("on", cb.checked);
        main.querySelector("#rf_pick_n").textContent = String(temp.size);
      }));
      const close = () => { S.popup = false; document.body.style.overflow = ""; render(); };
      main.querySelector("#rf_pick_cancel").addEventListener("click", close);
      main.querySelector("#rf_pop").addEventListener("click", (e) => { if (e.target.id === "rf_pop") close(); });
      main.querySelector("#rf_pick_apply").addEventListener("click", () => {
        // 이미 있던 순서 유지 + 새로 체크한 것은 뒤에 붙임 · 이전 방식(객실) 항목은 그대로
        const keep = S.items.filter((x) => x.k === "room" || temp.has(x.k + ":" + x.id));
        const have = new Set(keep.map((x) => x.k + ":" + x.id));
        [...temp].filter((k) => !have.has(k)).forEach((k) => { const i = k.indexOf(":"); keep.push({ k: k.slice(0, i), id: k.slice(i + 1) }); });
        S.items = keep; close();
      });
    }
    main.querySelector("#rf_save").addEventListener("click", save);
  }
  async function save() {
    sync();
    const err = main.querySelector("#rf_err"); err.textContent = "";
    const c = counts();
    const fail = (m) => { err.textContent = m; err.scrollIntoView({ block: "nearest" }); };
    if (!S.title_ko.trim()) return fail("타이틀 KO는 필수입니다.");
    if (!S.scope.stay.length && !S.scope.ticket.length && !S.scope.tour.length) return fail("1뎁스(숙소 · 티켓 · 투어)를 1개 이상 체크하세요.");
    if (S.period_start && S.period_end && S.period_start > S.period_end) return fail("노출 종료일이 시작일보다 빠릅니다.");
    if (S.viewall_use) {
      if (!S.viewall_label_ko.trim() || !S.viewall_url.trim()) return fail("전체보기를 켜면 버튼명 KO와 링크는 필수입니다.");
      if (!/^(\/|#\/|https:\/\/)/.test(S.viewall_url.trim())) return fail("링크는 / 또는 #/ (내부), https:// (외부)로 시작해야 합니다.");
    }
    if (S.mode === "manual") {
      if (!S.items.length) return fail("수동 선택은 상품을 1개 이상 고르세요.");
      const bad = S.items.filter((x) => { const it = byKey.get(x.k + ":" + x.id); return !it || !it.on; });
      if (bad.length) return fail(`판매 중이 아닌 상품이 ${bad.length}개 있습니다: ${bad.map((x) => (byKey.get(x.k + ":" + x.id) || {}).name || x.id).join(", ")} — [빼기] 후 저장하세요.`);
      if (c.over) return fail(`카드는 ${c.tabs ? "탭마다" : "한 줄에"} 최대 ${REC_LIMIT}장입니다.`);
    }
    if (S.mode !== "manual" && hadItems) {
      const ok = await adminConfirm({ title: "자동으로 저장할까요?", desc: `수동으로 고른 상품 ${hadItems}개가 지워집니다. 다시 수동으로 바꾸면 처음부터 골라야 합니다.`, rows: [["선택 방식", "수동", "자동 · " + recSortLabel(S.sort_type)]], okText: "저장" });
      if (!ok) return;
    }
    const now = new Date().toISOString();
    const rec = {
      id: S.id, v: 2,
      title_ko: S.title_ko.trim(), title_en: S.title_en.trim(), title_zh: S.title_zh.trim(),
      subtitle_ko: S.subtitle_ko.trim(), subtitle_en: S.subtitle_en.trim(), subtitle_zh: S.subtitle_zh.trim(),
      visible: S.visible, period_start: S.period_start, period_end: S.period_end,
      viewall_use: S.viewall_use, viewall_label_ko: S.viewall_label_ko.trim(), viewall_label_en: S.viewall_label_en.trim(), viewall_label_zh: S.viewall_label_zh.trim(), viewall_url: S.viewall_url.trim(),
      scope: S.scope, place_ids: S.place_ids, ticket_types: S.ticket_types,
      mode: S.mode, sort_type: S.sort_type, items: S.mode === "manual" ? S.items : [],
      tab_enabled: S.tab_enabled && c.slots.length >= 2, order: S.order ?? 0,
      created_at: (src && src.created_at) || now, updated_at: now,
    };
    const list = loadMainSection();
    const idx = list.findIndex((x) => x.id === rec.id);
    if (idx >= 0) list[idx] = rec; else list.push(rec); // 통째로 교체 — 이전 방식 칸(type·room_ids 등)은 여기서 정리
    saveMainSection(list);
    base = snap();
    navigate("main-management");
    recToast("추천 섹션을 저장했습니다.");
  }
  render();
}

function renderMainManagement(main) {
  const heroes = loadMainHero();
  const cfg = loadMainHeroCfg();
  const sections = loadMainSection();
  const placeById = new Map(loadPlaces().map((p) => [p.id, p]));
  const today = new Date().toISOString().slice(0, 10);

  const heroRows = heroes.length
    ? heroes
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((h) => {
          const on = heroSlideOn(h, today);
          const period = h.period_start || h.period_end ? `${escapeHtml(h.period_start || "")} ~ ${escapeHtml(h.period_end || "")}` : "상시";
          return `<tr>
            <td><span class="badge" style="background:${h.media_type === "video" ? "#f3e8ff;color:#6b21a8" : "#dbeafe;color:#1e40af"}">${h.media_type === "video" ? "동영상" : "이미지"}</span></td>
            <td>${escapeHtml(h.title_ko || h.title_en || "-")}</td>
            <td style="font-size:11px">${period}</td>
            <td style="text-align:center">${h.force_off ? `<span class="badge off">강제OFF</span>` : "—"}</td>
            <td><span class="badge ${on ? "on" : "off"}">${on ? "ON" : "OFF"}</span></td>
            <td style="white-space:nowrap"><button type="button" class="btn btn-ghost js-hero-edit" data-id="${escapeAttr(h.id)}">수정</button> <button type="button" class="btn btn-ghost js-hero-del" data-id="${escapeAttr(h.id)}">삭제</button></td>
          </tr>`;
        })
        .join("")
    : `<tr><td colspan="6" class="muted" style="padding:12px">등록된 슬라이드가 없습니다. [+ 슬라이드 추가]로 등록하세요.</td></tr>`;

  main.innerHTML = `
    <h2 class="page-title">메인 화면 관리 <span style="font-size:12px;font-weight:400;color:#888">— 화면관리 &gt; 메인관리</span></h2>
    <p class="page-desc">프런트 메인 페이지의 <strong>히어로 슬라이드</strong>와 <strong>추천 섹션</strong>을 관리합니다. 두 영역은 독립 저장됩니다.</p>

    <div class="card" style="border:1.5px solid #10b981">
      <h3 class="section-title" style="color:#065f46">▶ 히어로 이미지 영역</h3>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:4px;padding:8px 12px;margin-bottom:12px;font-size:12px">
        <strong style="color:#065f46">전역 설정</strong>
        <label style="display:flex;align-items:center;gap:5px">자동 슬라이드
          <select id="mh_autoplay"><option value="on" ${cfg.autoplay ? "selected" : ""}>ON</option><option value="off" ${!cfg.autoplay ? "selected" : ""}>OFF</option></select>
        </label>
        <label style="display:flex;align-items:center;gap:5px">주기 <input id="mh_interval" type="number" min="1" value="${cfg.interval_sec}" style="width:56px"> 초</label>
        <button type="button" class="btn btn-primary" id="mh_cfg_save" style="margin-left:auto;background:#10b981;border-color:#10b981">전역 설정 저장</button>
      </div>
      <div style="font-size:10px;color:#888;margin-bottom:5px">슬라이드 목록 (${heroes.length} / 최대 10장)</div>
      <div class="product-inv-wrap"><table class="room-list-table"><thead><tr><th>유형</th><th>타이틀(KO)</th><th>노출 기간</th><th>강제종료</th><th>상태</th><th>작업</th></tr></thead><tbody>${heroRows}</tbody></table></div>
      <div style="margin-top:8px"><a href="#/main-management/hero/new" class="btn ${heroes.length >= 10 ? "" : ""}">+ 슬라이드 추가</a></div>
    </div>

    ${recSectionAreaHtml()}
  `;

  document.getElementById("mh_cfg_save")?.addEventListener("click", () => {
    const autoplay = document.getElementById("mh_autoplay")?.value === "on";
    const interval_sec = Math.max(1, parseInt(document.getElementById("mh_interval")?.value, 10) || 5);
    saveMainHeroCfg({ autoplay, interval_sec });
    alert("전역 설정이 저장되었습니다.");
  });
  main.querySelectorAll(".js-hero-edit").forEach((b) => b.addEventListener("click", () => navigate("main-management/hero/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-hero-del").forEach((b) =>
    b.addEventListener("click", () => {
      if (!confirm("이 슬라이드를 삭제할까요?")) return;
      saveMainHero(loadMainHero().filter((x) => x.id !== b.getAttribute("data-id")));
      renderMainManagement(main);
    })
  );
  wireRecSectionArea(main, () => renderMainManagement(main));
}

/** S12-B 히어로 슬라이드 등록·수정 */
function renderHeroForm(main, editId) {
  const heroes = loadMainHero();
  const existing = editId ? heroes.find((h) => h.id === editId) : null;
  const isEdit = !!existing;
  const state = {
    id: existing?.id || uid(),
    media_type: existing?.media_type || "image",
    pc_image: existing?.pc_image || "",
    mobile_image: existing?.mobile_image || "",
    video_url: existing?.video_url || "",
    video_autoplay: existing?.video_autoplay !== false,
    title_ko: existing?.title_ko || "",
    title_en: existing?.title_en || "",
    subtitle_ko: existing?.subtitle_ko || "",
    subtitle_en: existing?.subtitle_en || "",
    period_start: existing?.period_start || "",
    period_end: existing?.period_end || "",
    force_off: !!existing?.force_off,
    cta_use: existing?.cta_use ?? true,
    cta_label_ko: existing?.cta_label_ko || "",
    cta_label_en: existing?.cta_label_en || "",
    cta_url: existing?.cta_url || "",
    order: existing?.order ?? heroes.length,
  };

  function persist() {
    const v = (id) => document.getElementById(id);
    state.media_type = v("hf_type")?.value || "image";
    if (state.media_type === "image") {
      state.pc_image = v("hf_pc")?.value.trim() ?? state.pc_image;
      state.mobile_image = v("hf_mo")?.value.trim() ?? state.mobile_image;
    } else {
      state.video_url = v("hf_video")?.value.trim() ?? state.video_url;
      if (v("hf_autoplay")) state.video_autoplay = v("hf_autoplay").value === "on";
    }
    if (v("hf_title_ko")) state.title_ko = v("hf_title_ko").value;
    if (v("hf_title_en")) state.title_en = v("hf_title_en").value;
    if (v("hf_sub_ko")) state.subtitle_ko = v("hf_sub_ko").value;
    if (v("hf_sub_en")) state.subtitle_en = v("hf_sub_en").value;
    if (v("hf_ps")) state.period_start = v("hf_ps").value;
    if (v("hf_pe")) state.period_end = v("hf_pe").value;
    if (v("hf_force")) state.force_off = v("hf_force").value === "on";
    if (v("hf_cta_use")) state.cta_use = v("hf_cta_use").value === "on";
    if (v("hf_cta_ko")) state.cta_label_ko = v("hf_cta_ko").value;
    if (v("hf_cta_en")) state.cta_label_en = v("hf_cta_en").value;
    if (v("hf_cta_url")) state.cta_url = v("hf_cta_url").value.trim();
  }

  function render() {
    const mediaBlock =
      state.media_type === "image"
        ? `<div class="hf-field">
             <span>PC 이미지 <span style="color:#e74c3c">*</span></span>
             <div>
               <div class="hf-upload">
                 <input type="file" id="hf_pc_file" accept="image/*" style="display:none" />
                 <button type="button" class="btn" id="hf_pc_btn">${state.pc_image ? "이미지 변경" : "이미지 업로드"}</button>
                 ${state.pc_image ? `<button type="button" class="btn btn-ghost" id="hf_pc_clear">제거</button>` : ""}
                 <span class="hf-hint">권장 1920×600 · 업로드 시 자동 리사이즈·용량 축소</span>
               </div>
               ${state.pc_image ? `<div class="hf-preview"><img src="${escapeAttr(state.pc_image)}" alt="PC 미리보기" /></div>` : ""}
             </div>
           </div>
           <div class="hf-field">
             <span>모바일 이미지</span>
             <div>
               <div class="hf-upload">
                 <input type="file" id="hf_mo_file" accept="image/*" style="display:none" />
                 <button type="button" class="btn" id="hf_mo_btn">${state.mobile_image ? "이미지 변경" : "이미지 업로드"}</button>
                 ${state.mobile_image ? `<button type="button" class="btn btn-ghost" id="hf_mo_clear">제거</button>` : ""}
                 <span class="hf-hint">권장 768×450 · 미업로드 시 PC 이미지 사용</span>
               </div>
               ${state.mobile_image ? `<div class="hf-preview hf-preview-mo"><img src="${escapeAttr(state.mobile_image)}" alt="모바일 미리보기" /></div>` : ""}
             </div>
           </div>`
        : `<label class="field"><span>동영상 URL</span><input id="hf_video" type="text" value="${escapeAttr(state.video_url)}" placeholder="https://....mp4" /></label>
           <label class="field"><span>자동 재생</span><select id="hf_autoplay"><option value="on" ${state.video_autoplay ? "selected" : ""}>ON</option><option value="off" ${!state.video_autoplay ? "selected" : ""}>OFF</option></select></label>
           <div class="notice" style="background:#fff9e6;border:1px solid #f0d98c;border-radius:6px;padding:8px 12px;font-size:12px;color:#7a5c00">동영상은 폼에서 관리만 하며, 프런트 실제 재생 연동은 제외됩니다(용량 이슈). 프런트는 이미지 슬라이드만 렌더링됩니다.</div>`;

    const ctaBlock = state.cta_use
      ? `<label class="field"><span>버튼명 KO <span style="color:#e74c3c">*</span></span><input id="hf_cta_ko" type="text" value="${escapeAttr(state.cta_label_ko)}" placeholder="예) 지금 예약하기" /></label>
         <label class="field"><span>버튼명 EN</span><input id="hf_cta_en" type="text" value="${escapeAttr(state.cta_label_en)}" placeholder="e.g. Book Now" /></label>
         <label class="field"><span>링크 URL <span style="color:#e74c3c">*</span></span><input id="hf_cta_url" type="text" value="${escapeAttr(state.cta_url)}" placeholder="예) /hotel 또는 https://..." /></label>
         <p class="field-hint">내부(/…)·외부(https://) 모두 허용. 외부 URL은 새 탭. CTA 사용 시 버튼명 KO·URL 필수.</p>`
      : "";

    main.innerHTML = `
      <h2 class="page-title">히어로 슬라이드 ${isEdit ? "수정" : "등록"}</h2>
      <p class="page-desc">프런트 메인 최상단 슬라이드. 이미지는 <strong>로컬 업로드</strong> 방식(업로드 시 자동 리사이즈·용량 축소 후 저장).</p>

      <div class="card">
        <h3 class="section-title">① 미디어</h3>
        <label class="field"><span>유형</span>
          <select id="hf_type"><option value="image" ${state.media_type === "image" ? "selected" : ""}>이미지</option><option value="video" ${state.media_type === "video" ? "selected" : ""}>동영상</option></select>
        </label>
        ${mediaBlock}
      </div>

      <div class="card">
        <h3 class="section-title">② 텍스트 <span style="font-size:12px;font-weight:400;color:#888">(KO/EN)</span></h3>
        <label class="field"><span>타이틀 KO</span><input id="hf_title_ko" type="text" value="${escapeAttr(state.title_ko)}" placeholder="예) 하이원의 봄" /></label>
        <label class="field"><span>타이틀 EN</span><input id="hf_title_en" type="text" value="${escapeAttr(state.title_en)}" placeholder="e.g. Spring at High1" /></label>
        <label class="field"><span>서브타이틀 KO</span><input id="hf_sub_ko" type="text" value="${escapeAttr(state.subtitle_ko)}" /></label>
        <label class="field"><span>서브타이틀 EN</span><input id="hf_sub_en" type="text" value="${escapeAttr(state.subtitle_en)}" /></label>
      </div>

      <div class="card">
        <h3 class="section-title">③ 노출 설정</h3>
        <div class="form-grid">
          <label class="field"><span>노출 시작일</span><input id="hf_ps" type="date" value="${escapeAttr(state.period_start)}" /></label>
          <label class="field"><span>노출 종료일</span><input id="hf_pe" type="date" value="${escapeAttr(state.period_end)}" /></label>
        </div>
        <p class="field-hint">비워두면 상시 노출. 종료일 경과 시 자동 OFF.</p>
        <label class="field"><span>강제 종료</span><select id="hf_force"><option value="off" ${!state.force_off ? "selected" : ""}>OFF</option><option value="on" ${state.force_off ? "selected" : ""}>ON (즉시 비노출)</option></select></label>
      </div>

      <div class="card">
        <h3 class="section-title">④ CTA 버튼</h3>
        <label class="field"><span>CTA 사용</span><select id="hf_cta_use"><option value="on" ${state.cta_use ? "selected" : ""}>사용</option><option value="off" ${!state.cta_use ? "selected" : ""}>미사용</option></select></label>
        ${ctaBlock}
      </div>

      <div class="wizard-actions wizard-actions--sticky">
        <a href="#/main-management" class="btn">목록</a>
        <div class="wizard-actions-trailing">
          <a href="#/main-management" class="btn">취소</a>
          <button type="button" class="btn btn-primary" id="hf_save" style="background:#10b981;border-color:#10b981">${isEdit ? "저장" : "등록"}</button>
        </div>
      </div>
      <p id="hf_err" class="error" style="min-height:20px"></p>
    `;

    document.getElementById("hf_type")?.addEventListener("change", () => {
      persist();
      render();
    });
    document.getElementById("hf_cta_use")?.addEventListener("change", () => {
      persist();
      render();
    });
    // 이미지 업로드(자동 리사이즈·용량 축소) — PC/모바일
    const wireHeroUpload = (btnId, fileId, clearId, key) => {
      const btn = document.getElementById(btnId), file = document.getElementById(fileId);
      if (btn && file) {
        btn.addEventListener("click", () => file.click());
        file.addEventListener("change", async () => {
          const f = file.files && file.files[0];
          if (!f) return;
          const orig = btn.textContent;
          btn.disabled = true; btn.textContent = "업로드 중…";
          try {
            persist();
            state[key] = await resolveImageSrc(f); // Cloudinary URL(우선) / 실패 시 압축 base64
            render();
          } catch (e) {
            alert((e && e.message) || "이미지 업로드에 실패했습니다.");
            btn.disabled = false; btn.textContent = orig;
          }
        });
      }
      const clr = document.getElementById(clearId);
      if (clr) clr.addEventListener("click", () => { persist(); state[key] = ""; render(); });
    };
    wireHeroUpload("hf_pc_btn", "hf_pc_file", "hf_pc_clear", "pc_image");
    wireHeroUpload("hf_mo_btn", "hf_mo_file", "hf_mo_clear", "mobile_image");

    document.getElementById("hf_save")?.addEventListener("click", () => {
      persist();
      const err = document.getElementById("hf_err");
      if (state.media_type === "image" && !state.pc_image) {
        err.textContent = "PC 이미지 URL을 입력하세요.";
        return;
      }
      if (state.media_type === "video" && !state.video_url) {
        err.textContent = "동영상 URL을 입력하세요.";
        return;
      }
      if (state.cta_use && (!state.cta_label_ko.trim() || !state.cta_url.trim())) {
        err.textContent = "CTA 사용 시 버튼명 KO와 링크 URL은 필수입니다.";
        return;
      }
      const list = loadMainHero();
      const idx = list.findIndex((h) => h.id === state.id);
      const now = new Date().toISOString();
      const record = { ...state, updated_at: now };
      if (idx >= 0) list[idx] = { ...list[idx], ...record };
      else {
        record.created_at = now;
        list.push(record);
      }
      saveMainHero(list);
      navigate("main-management");
    });
  }
  render();
}
/** S12-C 추천 섹션 설정 (카테고리→숙소→객실 자동/수동 + 선택 팝업) */
function renderSectionForm(main, editId) {
  const sections = loadMainSection();
  const existing = editId ? sections.find((s) => s.id === editId) : null;
  const isEdit = !!existing;
  const state = {
    id: existing?.id || uid(),
    title_ko: existing?.title_ko || "",
    title_en: existing?.title_en || "",
    subtitle_ko: existing?.subtitle_ko || "",
    subtitle_en: existing?.subtitle_en || "",
    visible: existing?.visible !== false,
    period_start: existing?.period_start || "",
    period_end: existing?.period_end || "",
    viewall_use: existing?.viewall_use ?? true,
    viewall_label_ko: existing?.viewall_label_ko || "",
    viewall_label_en: existing?.viewall_label_en || "",
    viewall_url: existing?.viewall_url || "",
    cat_1depth: Array.isArray(existing?.cat_1depth) ? [...existing.cat_1depth] : [],
    place_ids: Array.isArray(existing?.place_ids) ? [...existing.place_ids] : [],
    tab_enabled: !!existing?.tab_enabled,
    room_mode: existing?.room_mode === "manual" ? "manual" : "auto",
    sort_type: existing?.sort_type || "price",
    room_ids: Array.isArray(existing?.room_ids) ? [...existing.room_ids] : [],
    order: existing?.order ?? sections.length,
    popupOpen: false,
  };

  const allPlaces = loadPlaces();
  const placeById = new Map(allPlaces.map((p) => [p.id, p]));
  const allRooms = loadRooms().filter((r) => r.visibility !== "HIDE");
  const roomById = new Map(allRooms.map((r) => [r.id, r]));
  const catOf = (p) => (p.category === "CONDO" ? "condo" : "hotel");
  const roomLabel = (r) => {
    const pl = placeById.get(r.place_id);
    const occ = r.standard_occupancy != null ? `기준${r.standard_occupancy}-최대${r.max_occupancy ?? "?"}` : "";
    const sz = r.room_size_sqm ? `${r.room_size_sqm}m²` : "";
    const meta = [occ, sz].filter(Boolean).join(" , ");
    return `${pl ? pl.place_name + " — " : ""}${r.room_name_en || r.room_name || r.rm_typ_cd || "객실"}${meta ? " , " + meta : ""}`;
  };

  function catPlaces() {
    return allPlaces.filter((p) => state.cat_1depth.includes(catOf(p)));
  }
  function targetPlaceIds() {
    return state.place_ids.length ? state.place_ids : catPlaces().map((p) => p.id);
  }
  function candidateRooms() {
    const ids = new Set(targetPlaceIds());
    return allRooms.filter((r) => ids.has(r.place_id));
  }

  function persistBasics() {
    const v = (id) => document.getElementById(id);
    if (v("sf_title_ko")) state.title_ko = v("sf_title_ko").value;
    if (v("sf_title_en")) state.title_en = v("sf_title_en").value;
    if (v("sf_sub_ko")) state.subtitle_ko = v("sf_sub_ko").value;
    if (v("sf_sub_en")) state.subtitle_en = v("sf_sub_en").value;
    if (v("sf_visible")) state.visible = v("sf_visible").value === "on";
    if (v("sf_ps")) state.period_start = v("sf_ps").value;
    if (v("sf_pe")) state.period_end = v("sf_pe").value;
    if (v("sf_va_use")) state.viewall_use = v("sf_va_use").value === "on";
    if (v("sf_va_ko")) state.viewall_label_ko = v("sf_va_ko").value;
    if (v("sf_va_en")) state.viewall_label_en = v("sf_va_en").value;
    if (v("sf_va_url")) state.viewall_url = v("sf_va_url").value.trim();
    if (v("sf_sort")) state.sort_type = v("sf_sort").value;
    // 체크박스류
    const cats = [...main.querySelectorAll(".sf-cat:checked")].map((c) => c.value);
    if (main.querySelector(".sf-cat")) state.cat_1depth = cats;
    if (main.querySelector(".sf-place")) state.place_ids = [...main.querySelectorAll(".sf-place:checked")].map((c) => c.value);
    if (v("sf_tab")) state.tab_enabled = v("sf_tab").value === "on";
    if (v("sf_mode")) state.room_mode = v("sf_mode").value === "manual" ? "manual" : "auto";
    // place_ids 중 현재 카테고리에서 벗어난 것 정리
    const validPids = new Set(catPlaces().map((p) => p.id));
    state.place_ids = state.place_ids.filter((id) => validPids.has(id));
    // room_ids 중 후보 벗어난 것 정리
    const cand = new Set(candidateRooms().map((r) => r.id));
    state.room_ids = state.room_ids.filter((id) => cand.has(id));
  }

  function render() {
    const twoDepthBlock = state.cat_1depth.length
      ? `<div class="wf-form-field" style="margin-top:6px">
          <div style="border:1px solid #ddd;border-radius:4px;padding:8px 10px;background:#fff;font-size:12px">
            <div style="color:#888;font-size:10px;margin-bottom:6px">2뎁스 — 숙소 선택 (미선택 시 카테고리 전체)</div>
            ${catPlaces()
              .map((p) => `<label style="display:flex;align-items:center;gap:6px;padding:3px 0;cursor:pointer"><input type="checkbox" class="sf-place" value="${escapeAttr(p.id)}" ${state.place_ids.includes(p.id) ? "checked" : ""}> ${escapeHtml(p.place_name)}</label>`)
              .join("") || `<span class="muted">해당 카테고리 숙소가 없습니다.</span>`}
          </div>
        </div>`
      : `<p class="field-hint" style="color:#f59e0b">▲ 1뎁스(Hotel/Condo)를 먼저 선택하면 숙소 목록이 표시됩니다.</p>`;

    const tabBlock =
      state.place_ids.length >= 2
        ? `<label class="field"><span>탭 분리</span><select id="sf_tab"><option value="on" ${state.tab_enabled ? "selected" : ""}>ON (숙소별 탭)</option><option value="off" ${!state.tab_enabled ? "selected" : ""}>OFF (통합)</option></select></label>`
        : `<p class="field-hint">탭 분리는 2뎁스 숙소를 <strong>2개 이상</strong> 선택하면 활성화됩니다. (현재 통합 그리드)</p>`;

    const autoBlock = `<label class="field"><span>정렬 기준</span><select id="sf_sort">
        <option value="price" ${state.sort_type === "price" ? "selected" : ""}>가격순 (낮은순)</option>
        <option value="az" ${state.sort_type === "az" ? "selected" : ""}>A-Z</option>
        <option value="za" ${state.sort_type === "za" ? "selected" : ""}>Z-A</option>
        <option value="popular" ${state.sort_type === "popular" ? "selected" : ""}>인기순</option>
      </select></label>`;

    const manualList = state.room_ids.length
      ? state.room_ids
          .map((id) => {
            const r = roomById.get(id);
            return `<div style="display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px solid #f0f0eb;font-size:12px">
              <span style="flex:1">${r ? escapeHtml(roomLabel(r)) : `<span style="color:#e74c3c">삭제된/숨김 객실 (${escapeHtml(id)})</span>`}</span>
              <button type="button" class="btn btn-ghost btn-danger sf-room-rm" data-id="${escapeAttr(id)}" style="padding:1px 6px">제거</button>
            </div>`;
          })
          .join("")
      : `<p class="muted" style="padding:6px 0">선택된 객실이 없습니다. [객실 선택]으로 추가하세요.</p>`;
    const manualBlock = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
        <button type="button" class="btn" id="sf_pick">객실 선택</button>
        <span style="font-size:12px;color:#555">선택됨: <strong>${state.room_ids.length}</strong> / 10</span>
      </div>
      <div style="border:1px solid #ddd;border-radius:4px;background:#fff;padding:6px 8px">${manualList}</div>`;

    const popup = state.popupOpen ? renderPickPopup() : "";

    main.innerHTML = `
      <h2 class="page-title">추천 섹션 ${isEdit ? "수정" : "등록"}</h2>
      <p class="page-desc">프런트 메인 추천 섹션. 카테고리→숙소→객실 순으로 노출 범위를 정합니다. (숙소 집중)</p>

      <div class="card">
        <h3 class="section-title">① 기본 정보 <span style="font-size:12px;font-weight:400;color:#888">(KO/EN)</span></h3>
        <label class="field"><span>타이틀 KO <span style="color:#e74c3c">*</span></span><input id="sf_title_ko" type="text" value="${escapeAttr(state.title_ko)}" placeholder="예) 이번 주 추천 호텔" /></label>
        <label class="field"><span>타이틀 EN</span><input id="sf_title_en" type="text" value="${escapeAttr(state.title_en)}" /></label>
        <label class="field"><span>서브타이틀 KO</span><input id="sf_sub_ko" type="text" value="${escapeAttr(state.subtitle_ko)}" /></label>
        <label class="field"><span>서브타이틀 EN</span><input id="sf_sub_en" type="text" value="${escapeAttr(state.subtitle_en)}" /></label>
        <div class="form-grid">
          <label class="field"><span>노출 여부</span><select id="sf_visible"><option value="on" ${state.visible ? "selected" : ""}>노출</option><option value="off" ${!state.visible ? "selected" : ""}>미노출</option></select></label>
          <label class="field"><span>노출 시작일</span><input id="sf_ps" type="date" value="${escapeAttr(state.period_start)}" /></label>
          <label class="field"><span>노출 종료일</span><input id="sf_pe" type="date" value="${escapeAttr(state.period_end)}" /></label>
        </div>
        <label class="field"><span>전체보기 버튼</span><select id="sf_va_use"><option value="on" ${state.viewall_use ? "selected" : ""}>사용</option><option value="off" ${!state.viewall_use ? "selected" : ""}>미사용</option></select></label>
        ${
          state.viewall_use
            ? `<label class="field"><span>버튼명 KO <span style="color:#e74c3c">*</span></span><input id="sf_va_ko" type="text" value="${escapeAttr(state.viewall_label_ko)}" placeholder="전체보기" /></label>
               <label class="field"><span>버튼명 EN</span><input id="sf_va_en" type="text" value="${escapeAttr(state.viewall_label_en)}" placeholder="View All" /></label>
               <label class="field"><span>링크 URL <span style="color:#e74c3c">*</span></span><input id="sf_va_url" type="text" value="${escapeAttr(state.viewall_url)}" placeholder="예) /hotel 또는 https://..." /></label>`
            : ""
        }
      </div>

      <div class="card">
        <h3 class="section-title">② 카테고리 설정</h3>
        <div class="wf-form-field">
          <div style="font-size:11px;margin-bottom:4px">1뎁스 <span style="color:#e74c3c">*</span> (복수 선택)</div>
          <div style="display:flex;gap:20px">
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" class="sf-cat" value="hotel" ${state.cat_1depth.includes("hotel") ? "checked" : ""}> Hotel</label>
            <label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" class="sf-cat" value="condo" ${state.cat_1depth.includes("condo") ? "checked" : ""}> Condo</label>
          </div>
        </div>
        ${twoDepthBlock}
        ${tabBlock}
      </div>

      <div class="card">
        <h3 class="section-title">③ 객실 선택 방식</h3>
        <label class="field"><span>선택 방식 <span style="color:#e74c3c">*</span></span><select id="sf_mode"><option value="auto" ${state.room_mode === "auto" ? "selected" : ""}>자동 (정렬 기준 상위)</option><option value="manual" ${state.room_mode === "manual" ? "selected" : ""}>수동 (직접 선택)</option></select></label>
        ${state.room_mode === "auto" ? autoBlock : manualBlock}
      </div>

      <div class="wizard-actions wizard-actions--sticky">
        <a href="#/main-management" class="btn">목록</a>
        <div class="wizard-actions-trailing">
          <a href="#/main-management" class="btn">취소</a>
          <button type="button" class="btn btn-primary" id="sf_save" style="background:#10b981;border-color:#10b981">${isEdit ? "저장" : "등록"}</button>
        </div>
      </div>
      <p id="sf_err" class="error" style="min-height:20px"></p>
      ${popup}
    `;

    // 리렌더 트리거 (카테고리·숙소·방식·전체보기 변경 시)
    main.querySelectorAll(".sf-cat").forEach((c) => c.addEventListener("change", () => { persistBasics(); render(); }));
    main.querySelectorAll(".sf-place").forEach((c) => c.addEventListener("change", () => { persistBasics(); render(); }));
    document.getElementById("sf_mode")?.addEventListener("change", () => { persistBasics(); render(); });
    document.getElementById("sf_va_use")?.addEventListener("change", () => { persistBasics(); render(); });

    document.getElementById("sf_pick")?.addEventListener("click", () => { persistBasics(); state.popupOpen = true; render(); });
    main.querySelectorAll(".sf-room-rm").forEach((b) => b.addEventListener("click", () => { persistBasics(); state.room_ids = state.room_ids.filter((x) => x !== b.getAttribute("data-id")); render(); }));

    bindPopupEvents();

    document.getElementById("sf_save")?.addEventListener("click", () => {
      persistBasics();
      const err = document.getElementById("sf_err");
      if (!state.title_ko.trim()) { err.textContent = "타이틀 KO는 필수입니다."; return; }
      if (!state.cat_1depth.length) { err.textContent = "1뎁스(Hotel/Condo)를 1개 이상 선택하세요."; return; }
      if (state.viewall_use && (!state.viewall_label_ko.trim() || !state.viewall_url.trim())) { err.textContent = "전체보기 사용 시 버튼명 KO·URL은 필수입니다."; return; }
      if (state.room_mode === "manual" && !state.room_ids.length) { err.textContent = "수동 선택 시 객실을 1개 이상 선택하세요."; return; }
      const list = loadMainSection();
      const idx = list.findIndex((s) => s.id === state.id);
      const now = new Date().toISOString();
      const rec = { ...state, updated_at: now };
      delete rec.popupOpen;
      if (idx >= 0) list[idx] = { ...list[idx], ...rec };
      else { rec.created_at = now; list.push(rec); }
      saveMainSection(list);
      navigate("main-management");
    });
  }

  function renderPickPopup() {
    const cand = candidateRooms();
    const byPlace = new Map();
    cand.forEach((r) => {
      if (!byPlace.has(r.place_id)) byPlace.set(r.place_id, []);
      byPlace.get(r.place_id).push(r);
    });
    const groups = [...byPlace.entries()]
      .map(([pid, rms]) => {
        const pl = placeById.get(pid);
        const rows = rms
          .map((r) => {
            const checked = state.room_ids.includes(r.id);
            return `<label style="display:flex;align-items:center;gap:8px;padding:7px 12px;font-size:12px;cursor:pointer;border-bottom:1px solid #f0f0eb;${checked ? "background:#f0fdf4" : ""}"><input type="checkbox" class="sf-pick-room" value="${escapeAttr(r.id)}" ${checked ? "checked" : ""}> ${escapeHtml(roomLabel(r))}</label>`;
          })
          .join("");
        return `<div style="font-size:11px;font-weight:700;color:#555;background:#f8f8f5;padding:5px 12px;border-bottom:1px solid #e8e8e2">${escapeHtml(pl?.place_name || "숙소")}</div>${rows}`;
      })
      .join("");
    return `
      <div style="position:fixed;inset:0;background:rgba(20,25,40,.55);display:flex;align-items:center;justify-content:center;z-index:100" id="sf_popup_dim">
        <div style="background:#fff;border-radius:8px;width:520px;max-width:92vw;max-height:82vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.3)">
          <div style="background:#1a1f2e;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <span style="color:#fff;font-weight:700;font-size:13px">객실 선택</span>
            <span style="color:rgba(255,255,255,.8);font-size:12px">선택: <strong style="color:#6ee7b7" id="sf_pick_count">${state.room_ids.length}</strong> / 10</span>
          </div>
          <div style="flex:1;overflow-y:auto">${groups || `<p class="muted" style="padding:16px">후보 객실이 없습니다. 카테고리·숙소를 먼저 선택하세요.</p>`}</div>
          <div style="border-top:1px solid #e8e8e2;padding:8px 14px;display:flex;justify-content:flex-end;gap:8px;background:#fafaf8">
            <button type="button" class="btn" id="sf_pick_cancel">취소</button>
            <button type="button" class="btn btn-primary" id="sf_pick_apply" style="background:#10b981;border-color:#10b981">적용</button>
          </div>
        </div>
      </div>`;
  }

  function bindPopupEvents() {
    if (!state.popupOpen) return;
    // 팝업 임시 선택 상태(적용 전까지 state 미반영)
    let temp = [...state.room_ids];
    const countEl = () => document.getElementById("sf_pick_count");
    main.querySelectorAll(".sf-pick-room").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.value;
        if (cb.checked) {
          if (temp.length >= 10 && !temp.includes(id)) { cb.checked = false; alert("최대 10개까지 선택할 수 있습니다."); return; }
          if (!temp.includes(id)) temp.push(id);
        } else {
          temp = temp.filter((x) => x !== id);
        }
        if (countEl()) countEl().textContent = String(temp.length);
      });
    });
    document.getElementById("sf_pick_apply")?.addEventListener("click", () => {
      state.room_ids = temp;
      state.popupOpen = false;
      render();
    });
    document.getElementById("sf_pick_cancel")?.addEventListener("click", () => { state.popupOpen = false; render(); });
    document.getElementById("sf_popup_dim")?.addEventListener("click", (e) => { if (e.target.id === "sf_popup_dim") { state.popupOpen = false; render(); } });
  }

  render();
}

function boot() {
  window.addEventListener("hashchange", () => {
    routeWrap();
  });
  const logout = document.getElementById("btn-logout");
  if (logout) logout.addEventListener("click", () => alert("로그아웃 (프로토타입 목업)"));
  const lang = document.getElementById("lang-select");
  if (lang) lang.addEventListener("change", () => alert("언어 전환은 프로토타입 목업입니다."));
  routeWrap();
}

function route() {
  const { path, parts } = parseHash();
  const main = document.getElementById("main");
  if (!main) return;
  main.classList.remove("main-wide"); // 상품관리 목록만 전체 폭
  if (document.querySelector(".rec-pop-back")) document.body.style.overflow = "";
  if (document.querySelector(".pkd-modal-wrap")) { document.querySelectorAll(".pkd-modal-wrap").forEach((m) => m.remove()); document.body.style.overflow = ""; main.style.overflow = ""; } // 화면 이동 시 패키지 [수정] 팝업 닫기·스크롤 잠금 해제

  // ── 미구현(MOCK) 섹션 ──
  // ── 투어관리 (S19) ──
  if (parts[0] === "tours") { navigate("tour-categories"); return; }
  if (parts[0] === "tour-categories") { renderTourCategories(main); return; }
  if (parts[0] === "tour-products") {
    if (parts[1] === "new") { renderTourProductForm(main, null); return; }
    if (parts[1] === "edit" && parts[2]) { renderTourProductForm(main, decodeURIComponent(parts[2])); return; }
    renderTourProductList(main); return;
  }
  if (parts[0] === "tour-rates") { renderTourRates(main, parts[1] ? decodeURIComponent(parts[1]) : ""); return; }
  if (parts[0] === "tour-orders") { if (parts[1]) { renderTourOrderDetail(main, decodeURIComponent(parts[1])); return; } renderTourOrders(main); return; }

  // ── 예약관리 (S10) — 숙소 예약 ──
  if (parts[0] === "reservations-cancelled") { renderReservationList(main, "cancelled"); return; }
  if (parts[0] === "reservations") {
    if (parts[1]) { renderReservationDetail(main, decodeURIComponent(parts[1])); return; }
    renderReservationList(main, "all"); return;
  }
  // ── 예약관리 — 티켓 예약 (S15 주문목록 / S15-B 상세) ──
  if (parts[0] === "ticket-orders-cancelled") { renderTicketOrderList(main, "cancelled"); return; }
  if (parts[0] === "ticket-orders") {
    if (parts[1]) { renderTicketOrderDetail(main, decodeURIComponent(parts[1])); return; }
    renderTicketOrderList(main, "all"); return;
  }
  // ── 예약관리 — 쿠폰 발급현황 (S16) ──
  if (parts[0] === "coupon-issues") { renderCouponIssueList(main); return; }

  // ── 티켓 도메인 ──
  if (parts[0] === "ticket-categories") {
    if (parts[1] === "edit" && parts[2]) { renderTicketCategoryContent(main, parts[2]); return; }
    renderTicketCategoryList(main);
    return;
  }
  if (parts[0] === "coupon-specs") {
    renderCouponSpecPage(main, parts[1] === "history" ? "history" : "list");
    return;
  }
  if (parts[0] === "ticket-products") {
    if (parts.length === 2 && parts[1] === "new") { renderTicketProductForm(main, null); return; }
    if (parts.length === 3 && parts[1] === "edit" && parts[2]) { renderTicketProductForm(main, parts[2]); return; }
    renderTicketProductList(main);
    return;
  }

  if (parts[0] === "room-masters") {
    const tab = parts[1] === "beds" ? "beds" : "types";
    renderRoomMastersPage(main, tab);
    return;
  }

  if (parts[0] === "margin-management") {
    renderMarginMaster(main);
    return;
  }

  if (parts[0] === "notices") {
    if (parts[1] === "new") { renderNoticeForm(main, null); return; }
    if (parts[1] === "edit" && parts[2]) { renderNoticeForm(main, decodeURIComponent(parts[2])); return; }
    renderNoticeList(main);
    return;
  }

  if (parts[0] === "shuttle") { // 화면관리 > 셔틀 안내(2026-10-26)
    ensureShuttleTimetableSeed();
    renderShuttleAdmin(main);
    return;
  }

  if (parts[0] === "faq") {
    if (parts[1] === "new") { renderFaqItemForm(main, null); return; }
    if (parts[1] === "edit" && parts[2]) { renderFaqItemForm(main, decodeURIComponent(parts[2])); return; }
    renderFaqAdmin(main);
    return;
  }

  if (parts[0] === "main-management") {
    if (parts[1] === "hero" && parts[2] === "new") {
      renderHeroForm(main, null);
      return;
    }
    if (parts[1] === "hero" && parts[2] === "edit" && parts[3]) {
      renderHeroForm(main, parts[3]);
      return;
    }
    // 추천 섹션 v2 — 숙소·티켓·투어 통합 폼 1개 (PO 11-26). 이전 숙소형·티켓형 폼(renderSectionForm·renderTicketSectionForm)은 쓰지 않음
    if (parts[1] === "section" && (parts[2] === "new" || parts[2] === "new-ticket")) {
      renderRecSectionForm(main, null);
      return;
    }
    if (parts[1] === "section" && parts[2] === "edit" && parts[3]) {
      renderRecSectionForm(main, parts[3]);
      return;
    }
    renderMainManagement(main);
    return;
  }

  if (parts[0] === "products") {
    if (parts.length === 2 && parts[1] === "new") {
      renderProductForm(main, null, null);
      return;
    }
    if (parts.length === 4 && parts[1] === "new" && parts[2] === "room" && parts[3]) {
      renderProductForm(main, null, parts[3]);
      return;
    }
    if (parts.length === 3 && parts[1] === "edit" && parts[2]) {
      renderProductForm(main, parts[2], null);
      return;
    }
    if (parts.length >= 3 && parts[1] === "place" && parts[2]) {
      renderProductList(main, parts[2]);
      return;
    }
    if (parts.length >= 3 && parts[1] === "room" && parts[2]) { // 객실 목록 「연결 상품」 숫자 (A-081)
      _prodFilter = { places: [], type: "", vis: "", saleFrom: "", saleTo: "", q: "", room: parts[2] };
      renderProductList(main, null);
      return;
    }
    renderProductList(main, null);
    return;
  }

  if (parts[0] === "rooms") {
    if (parts.length >= 3 && parts[1] === "place" && parts[2]) {
      renderRoomList(main, parts[2]);
      return;
    }
    if (parts.length === 2 && parts[1] === "new") {
      renderRoomForm(main, null, null);
      return;
    }
    if (parts.length === 4 && parts[1] === "new" && parts[2] === "place" && parts[3]) {
      renderRoomForm(main, null, parts[3]);
      return;
    }
    if (parts.length === 3 && parts[1] === "edit" && parts[2]) {
      renderRoomForm(main, parts[2], null);
      return;
    }
    renderRoomList(main, null);
    return;
  }

  if (parts[0] === "facilities") {
    if (parts.length === 1) {
      navigate("facilities/place");
      return;
    }
    if (parts[1] === "new") {
      navigate("facilities/place/new");
      return;
    }
    if (parts[1] === "edit" && parts[2]) {
      const facList = loadFacilities();
      const f = facList.find((x) => x.id === parts[2]);
      const catList = loadFacilityCategories();
      const cat = catList.find((c) => c.id === f?.category_id);
      const d = cat ? normalizeCategoryDomain(cat.domain) : CATEGORY_DOMAIN.PLACE;
      const legacySeg = d === CATEGORY_DOMAIN.ROOM ? "room" : "place";
      navigate(`facilities/${legacySeg}/edit/${parts[2]}`);
      return;
    }
    if (parts[1] === "place" || parts[1] === "room") {
      const domain = parts[1] === "room" ? CATEGORY_DOMAIN.ROOM : CATEGORY_DOMAIN.PLACE;
      if (parts.length === 2) {
        renderFacilityList(main, domain);
        return;
      }
      if (parts.length === 3 && parts[2] === "new") {
        renderFacilityForm(main);
        return;
      }
      if (parts.length === 4 && parts[2] === "edit" && parts[3]) {
        renderFacilityForm(main);
        return;
      }
    }
    navigate("facilities/place");
    return;
  }

  if (path.startsWith("facility-categories")) {
    const tail = path.slice("facility-categories".length).replace(/^\//, "");
    navigate(tail ? `categories/place/${tail}` : "categories/place");
    return;
  }

  if (parts[0] === "categories") {
    if (parts.length === 1) {
      renderCategoryDomainHome(main);
      return;
    }
    const domSeg = parts[1];
    const domain = domSeg === "room" ? CATEGORY_DOMAIN.ROOM : CATEGORY_DOMAIN.PLACE;
    if (domSeg !== "place" && domSeg !== "room") {
      navigate("categories");
      return;
    }
    if (parts.length === 2) {
      renderFacilityCategoryList(main, domain);
      return;
    }
    if (parts.length === 3 && parts[2] === "new") {
      renderFacilityCategoryForm(main, domain, null);
      return;
    }
    if (parts.length === 4 && parts[2] === "edit" && parts[3]) {
      renderFacilityCategoryForm(main, domain, parts[3]);
      return;
    }
    navigate("categories");
    return;
  }

  if (path.startsWith("places/edit/") && parts[2]) {
    renderPlaceWizard(main, parts[2]);
    return;
  }

  const key = path.split("?")[0];
  if (key === "places/new") {
    renderPlaceWizard(main, undefined);
    return;
  }

  const fn = routes[key] || routes.places;
  fn(main);
}

/* ── 티켓 전용 추천 섹션 폼 (숙소 섹션과 분리) ── */
function renderTicketSectionForm(main, editId) {
  ensureTicketStores();
  const sections = loadMainSection();
  const existing = editId ? sections.find((s) => s.id === editId) : null;
  const products = loadTicketProducts();
  const tops = ticketTopCategories();
  const state = {
    id: existing?.id || uid(),
    type: "ticket",
    title_ko: existing?.title_ko || "", title_en: existing?.title_en || "",
    subtitle_ko: existing?.subtitle_ko || "", subtitle_en: existing?.subtitle_en || "",
    visible: existing?.visible !== false,
    period_start: existing?.period_start || "", period_end: existing?.period_end || "",
    viewall_use: existing?.viewall_use ?? true,
    viewall_label_ko: existing?.viewall_label_ko || "", viewall_label_en: existing?.viewall_label_en || "",
    ticket_mode: existing?.ticket_mode === "manual" ? "manual" : "auto",
    ticket_sort: existing?.ticket_sort === "name" ? "name" : "price",
    ticket_cats: Array.isArray(existing?.ticket_cats) ? [...existing.ticket_cats] : [],
    ticket_product_ids: Array.isArray(existing?.ticket_product_ids) ? [...existing.ticket_product_ids] : [],
    order: existing?.order ?? sections.length,
  };
  const inp = "width:100%;padding:8px;border:1px solid #ddd;border-radius:6px";
  function sync() {
    const v = (id) => main.querySelector("#" + id);
    if (v("ts_title_ko")) state.title_ko = v("ts_title_ko").value;
    if (v("ts_title_en")) state.title_en = v("ts_title_en").value;
    if (v("ts_sub_ko")) state.subtitle_ko = v("ts_sub_ko").value;
    if (v("ts_sub_en")) state.subtitle_en = v("ts_sub_en").value;
    if (v("ts_visible")) state.visible = v("ts_visible").value === "on";
    if (v("ts_ps")) state.period_start = v("ts_ps").value;
    if (v("ts_pe")) state.period_end = v("ts_pe").value;
    if (v("ts_va_use")) state.viewall_use = v("ts_va_use").value === "on";
    if (v("ts_va_ko")) state.viewall_label_ko = v("ts_va_ko").value;
    if (v("ts_va_en")) state.viewall_label_en = v("ts_va_en").value;
    if (v("ts_sort")) state.ticket_sort = v("ts_sort").value;
    if (v("ts_order")) state.order = parseInt(v("ts_order").value, 10) || 0;
    if (main.querySelector(".ts-cat")) state.ticket_cats = [...main.querySelectorAll(".ts-cat:checked")].map((c) => c.value);
    if (main.querySelector(".ts-prod")) state.ticket_product_ids = [...main.querySelectorAll(".ts-prod:checked")].map((c) => c.value);
    if (v("ts_mode")) state.ticket_mode = v("ts_mode").value === "manual" ? "manual" : "auto";
  }
  function render() {
    const autoBlock = `
      <label class="field"><span>카테고리 필터 <span style="color:var(--muted)">미선택=전체</span></span></label>
      <div style="border:1px solid #ddd;border-radius:6px;padding:8px 10px;background:#fff;font-size:13px;display:flex;flex-wrap:wrap;gap:12px">
        ${tops.map((t) => `<label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" class="ts-cat" value="${escapeAttr(t.name_ko)}" ${state.ticket_cats.includes(t.name_ko) ? "checked" : ""}> ${escapeHtml(t.name_ko)}</label>`).join("")}
      </div>
      <label class="field" style="margin-top:10px"><span>정렬 기준</span>
        <select id="ts_sort" style="${inp}"><option value="price" ${state.ticket_sort === "price" ? "selected" : ""}>최저가 낮은순</option><option value="name" ${state.ticket_sort === "name" ? "selected" : ""}>이름순</option></select></label>`;
    const manualBlock = `
      <label class="field"><span>티켓 상품 선택 <span style="color:#d33">*</span> <span style="color:var(--muted)">— 선택 ${state.ticket_product_ids.length}개</span></span></label>
      <div style="border:1px solid #ddd;border-radius:6px;padding:6px 10px;background:#fff;max-height:280px;overflow:auto">
        ${products.length ? products.map((p) => `<label style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #f0f0eb;font-size:12px;cursor:pointer"><input type="checkbox" class="ts-prod" value="${escapeAttr(p.id)}" ${state.ticket_product_ids.includes(p.id) ? "checked" : ""}> <span class="badge" style="background:#fce7f3;color:#ec4899">${escapeHtml(p.category_1)}${p.category_2 ? " › " + escapeHtml(p.category_2) : ""}</span> ${escapeHtml(p.name_en)}</label>`).join("") : `<span class="muted">티켓 상품이 없습니다. 티켓 상품 등록 후 이용하세요.</span>`}
      </div>`;
    main.innerHTML = `
      <h2 class="page-title">티켓 추천 섹션 ${existing ? "수정" : "등록"} <span class="badge" style="background:#fce7f3;color:#ec4899">티켓</span></h2>
      <p class="page-desc">프런트 메인에 노출되는 <strong>티켓 전용 추천 섹션</strong>입니다. 카드=썸네일·상품명·최저가, 클릭 시 해당 카테고리 브릿지로 이동합니다. (숙소 섹션과 분리)</p>
      <div class="card">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
          <label class="field"><span>섹션 타이틀 (KO) <span style="color:#d33">*</span></span><input id="ts_title_ko" value="${escapeAttr(state.title_ko)}" style="${inp}"></label>
          <label class="field"><span>섹션 타이틀 (EN)</span><input id="ts_title_en" value="${escapeAttr(state.title_en)}" style="${inp}"></label>
          <label class="field"><span>서브타이틀 (KO)</span><input id="ts_sub_ko" value="${escapeAttr(state.subtitle_ko)}" style="${inp}"></label>
          <label class="field"><span>서브타이틀 (EN)</span><input id="ts_sub_en" value="${escapeAttr(state.subtitle_en)}" style="${inp}"></label>
          <label class="field"><span>노출 여부</span><select id="ts_visible" style="${inp}"><option value="on" ${state.visible ? "selected" : ""}>노출</option><option value="off" ${!state.visible ? "selected" : ""}>미노출</option></select></label>
          <label class="field"><span>노출 순서</span><input id="ts_order" type="number" value="${state.order}" style="${inp}"></label>
          <label class="field"><span>노출 시작일 <span style="color:var(--muted)">선택</span></span><input id="ts_ps" type="date" value="${escapeAttr(state.period_start)}" style="${inp}"></label>
          <label class="field"><span>노출 종료일 <span style="color:var(--muted)">선택</span></span><input id="ts_pe" type="date" value="${escapeAttr(state.period_end)}" style="${inp}"></label>
        </div>
      </div>
      <div class="card">
        <h3 style="margin-top:0">전체보기 버튼</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">
          <label class="field"><span>사용 여부</span><select id="ts_va_use" style="${inp}"><option value="on" ${state.viewall_use ? "selected" : ""}>사용</option><option value="off" ${!state.viewall_use ? "selected" : ""}>미사용</option></select></label>
          <label class="field"><span>라벨 (KO)</span><input id="ts_va_ko" value="${escapeAttr(state.viewall_label_ko)}" placeholder="전체보기" style="${inp}"></label>
          <label class="field"><span>라벨 (EN)</span><input id="ts_va_en" value="${escapeAttr(state.viewall_label_en)}" placeholder="View all" style="${inp}"></label>
        </div>
      </div>
      <div class="card">
        <label class="field"><span>선택 방식 <span style="color:#d33">*</span></span>
          <select id="ts_mode" style="${inp}"><option value="auto" ${state.ticket_mode === "auto" ? "selected" : ""}>자동 (카테고리 필터 + 정렬)</option><option value="manual" ${state.ticket_mode === "manual" ? "selected" : ""}>수동 (상품 직접 선택)</option></select></label>
        <div style="margin-top:10px">${state.ticket_mode === "manual" ? manualBlock : autoBlock}</div>
      </div>
      <p id="ts_err" class="error"></p>
      <div class="toolbar" style="gap:8px">
        <button type="button" class="btn js-ts-cancel">취소</button>
        <button type="button" class="btn btn-primary js-ts-save">저장</button>
      </div>`;
    main.querySelector("#ts_mode").addEventListener("change", () => { sync(); render(); });
    main.querySelector(".js-ts-cancel").addEventListener("click", () => navigate("main-management"));
    main.querySelector(".js-ts-save").addEventListener("click", () => {
      sync();
      const err = main.querySelector("#ts_err"); err.textContent = "";
      if (!state.title_ko.trim() && !state.title_en.trim()) { err.textContent = "섹션 타이틀(KO 또는 EN)을 입력하세요."; return; }
      if (state.ticket_mode === "manual" && !state.ticket_product_ids.length) { err.textContent = "수동 선택 시 티켓 상품을 1개 이상 선택하세요."; return; }
      if (state.period_start && state.period_end && state.period_start > state.period_end) { err.textContent = "노출 종료일이 시작일보다 빠릅니다."; return; }
      const list = loadMainSection();
      const rec = { ...state };
      const idx = list.findIndex((x) => x.id === state.id);
      const now = new Date().toISOString();
      if (idx >= 0) list[idx] = { ...list[idx], ...rec, updated_at: now };
      else { rec.created_at = now; list.push(rec); }
      saveMainSection(list);
      alert("티켓 섹션이 저장되었습니다.");
      navigate("main-management");
    });
  }
  render();
}

function routeWrap() {
  renderChrome();
  route();
}

// --- Place list ---

function renderPlaceList(main) {
  const places = loadPlaces();
  const rooms = loadRooms();
  const products = loadProducts();
  const placeProductCount = productCountByPlaceId(products, rooms);
  const untranslated = places.filter((p) => !p.place_name_en && p.place_name).length;
  const rows = places
    .slice()
    .sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""))
    .map(
      (p) => {
        const imgCount = Array.isArray(p.image_meta) ? p.image_meta.length : 0;
        return `
    <tr data-id="${p.id}">
      <td>${escapeHtml(p.place_code)}</td>
      <td>${escapeHtml(p.place_name)}${imgCount ? ` <span class="badge" style="background:#eef;color:#4457c7">img:${imgCount}</span>` : ""}</td>
      <td><span class="badge ${p.category === "CONDO" ? "" : "on"}">${p.category === "CONDO" ? "CONDO" : "HOTEL"}</span></td>
      <td>${escapeHtml(p.subtitle || (p.sub_place ? subLabel(p.category, p.sub_place) : "") || "-")}</td>
      <td><span class="badge ${p.visibility === "HIDE" ? "off" : "on"}">${visibilityLabel(p.visibility)}</span></td>
      <td>${escapeHtml(p.check_in_time || "-")} / ${escapeHtml(p.check_out_time || "-")}</td>
      <td><a class="btn btn-ghost" href="#/rooms/place/${p.id}">${rooms.filter((r) => r.place_id === p.id).length}</a></td>
      <td><a class="btn btn-ghost" href="#/products/place/${p.id}">${placeProductCount.get(p.id) || 0}</a></td>
      <td>${formatDate(p.updated_at)}</td>
      <td><button type="button" class="btn btn-ghost js-edit" data-id="${p.id}">수정</button></td>
    </tr>`;
      }
    )
    .join("");

  main.innerHTML = `
    <h2 class="page-title">숙소관리</h2>
    <p class="page-desc">스토어에 노출되는 숙소(호텔/콘도)를 관리합니다. <strong>신규 숙소는 PMS 동기화로만 생성됩니다.</strong> (프로토타입: PMS 연동은 더미 데이터로 시뮬레이션)</p>
    <div class="card">
      <div class="toolbar" style="justify-content:flex-end;gap:8px">
        <span style="color:var(--muted);font-size:13px;margin-right:auto">저장소: <code>${STORAGE_PLACES}</code></span>
        <button type="button" class="btn btn-primary js-pms-sync">PMS 동기화 / 갱신</button>
        <button type="button" class="btn js-ai-translate"${untranslated ? "" : " disabled"}>비영문 이름 AI 번역${untranslated ? ` (${untranslated})` : ""}</button>
      </div>
      <div class="notice" style="background:#fff9e6;border:1px solid #f0d98c;border-radius:6px;padding:8px 12px;font-size:13px;color:#7a5c00;margin-bottom:12px">
        여기서 수정한 내용은 C-side 숙소 카탈로그(이름, 히어로 이미지, 소개)에 반영되며, HIDE하면 스토어에서 숙소가 숨겨집니다. <strong>신규 숙소는 먼저 PMS를 동기화한 뒤, 여기서 보완 항목만 수정합니다.</strong>
      </div>
      ${
        places.length === 0
          ? `<div class="empty"><strong>동기화된 숙소가 없습니다.</strong> 상단 <strong>[PMS 동기화 / 갱신]</strong> 버튼을 눌러 PMS에서 숙소를 불러오세요. (최초 1회 필수)</div>`
          : `<table>
        <thead><tr>
          <th>숙소코드</th><th>숙소명</th><th>1차 분류</th><th>Subtitle (KO)</th><th>노출 여부</th>
          <th>체크인/체크아웃</th><th>객실수</th><th>상품연결</th>
          <th>수정일시</th><th>수정</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>`
      }
    </div>
  `;

  main.querySelectorAll(".js-edit").forEach((btn) => {
    btn.addEventListener("click", () => navigate("places/edit/" + btn.getAttribute("data-id")));
  });

  const syncBtn = main.querySelector(".js-pms-sync");
  if (syncBtn) {
    syncBtn.addEventListener("click", () => {
      if (!confirm("PMS에서 숙소 정보를 동기화(갱신)합니다.\nPMS 수신 항목(숙소명·분류·체크인 시간 등)은 갱신되고, 관리자 보완 항목(영문명·소개·정책·시설 등)은 유지됩니다.\n진행할까요?")) return;
      const n = syncPmsPlaces();
      alert(`PMS 동기화 완료 — 숙소 ${n}건 반영되었습니다.`);
      renderPlaceList(main);
    });
  }

  const aiBtn = main.querySelector(".js-ai-translate");
  if (aiBtn) {
    aiBtn.addEventListener("click", () => {
      const n = aiTranslatePlaceNames();
      alert(n ? `AI 번역 완료 — 영문명 ${n}건 자동 입력되었습니다. (더미)` : "번역할 미입력 영문명이 없습니다.");
      renderPlaceList(main);
    });
  }
}

// --- Place wizard ---

/* 4개 언어 칸 (11-27 · 개발환경 기준 · PO: 한국어로 쓰고 [한 번에 번역]으로 채움 · 영어 필수 · 간체·번체 선택)
 * 키 규칙: KO = base · EN = base_en · 간체 = base_zh · 번체 = base_zh_hant */
const ML_LANGS = [["", "KO"], ["_en", "EN"], ["_zh", "ZH 간체"], ["_zh_hant", "zh-hant 번체"]];
function mlTextHtml(prefix, base, label, st, opt) {
  opt = opt || {};
  return `<div class="ml-group"><div class="ml-group-h">${escapeHtml(label)}${opt.req ? ' <b style="color:#dc2626">*</b>' : ""}</div><div class="ml-grid">${ML_LANGS.map(([suf, lb]) => {
    const v = st[base + suf] || "";
    const mark = suf === "" && opt.req ? ' <b style="color:#dc2626">*</b>' : suf === "_en" && opt.enReq ? ' <b style="color:#dc2626">*</b>' : "";
    return `<label class="field ml-f"><span>${lb}${mark}</span>${opt.multi ? `<textarea id="${prefix}${base}${suf}" rows="2">${escapeHtml(v)}</textarea>` : `<input type="text" id="${prefix}${base}${suf}" value="${escapeAttr(v)}" />`}</label>`;
  }).join("")}</div></div>`;
}
function mlRichHtml(prefix, base, label, st, minHeight) {
  return `<div class="ml-group"><div class="ml-group-h">${escapeHtml(label)}</div><div class="ml-grid ml-grid-rich">${ML_LANGS.map(([suf, lb]) => `<label class="field ml-f"><span>${lb}</span>${richEditorHtml(prefix + base + suf, st[base + suf] || "", { minHeight: minHeight || 140 })}</label>`).join("")}</div></div>`;
}
function mlRead(prefix, bases, st) {
  bases.forEach((b) => ML_LANGS.forEach(([suf]) => {
    const el = document.getElementById(prefix + b + suf);
    if (!el) return;
    st[b + suf] = (el.tagName === "INPUT" || el.tagName === "TEXTAREA") ? el.value.trim() : el.innerHTML.trim();
  }));
}
/** [한 번에 번역] 목업 — 한국어 원문으로 빈 EN·간체·번체를 채운다. overwrite면 있는 값도 바꾼다 (번역 엔진 없음 · PO 11-27) */
function mlFillDummy(bases, st, overwrite) {
  let n = 0;
  bases.forEach((b) => {
    const ko = st[b];
    if (!String(ko || "").replace(/<[^>]*>/g, "").trim()) return;
    ML_LANGS.slice(1).forEach(([suf, lb]) => {
      if (!overwrite && String(st[b + suf] || "").replace(/<[^>]*>/g, "").trim()) return;
      st[b + suf] = /<[a-z]/i.test(ko) ? `<p>【AI 번역 예시 · ${lb}】</p>${ko}` : `【AI 번역 예시 · ${lb}】${ko}`;
      n++;
    });
  });
  return n;
}
/* 이미지 URL 목록 — 행마다 URL 칸 · ✕ 삭제 · [+ 이미지 URL 추가] · [이미지 업로드] · 첫 번째 = 대표 (11-27 개발환경 기준)
 * 업로드한 파일은 URL로 바뀌어 행에 들어간다(Cloudinary · 실패 시 확인용 Data URL) */
const IMG_URL_MAX = 10;
function imgUrlListHtml(key, metas) {
  const rows = (metas || []).map((m, i) => {
    const url = m.data_url || "";
    const isData = url.startsWith("data:");
    return `<div class="img-url-row" data-i="${i}"><span class="img-url-no">${i + 1}${i === 0 ? ' <em>대표</em>' : ""}</span>
      ${isData ? `<input type="text" class="img-url-in" data-i="${i}" value="${escapeAttr("(업로드 파일) " + (m.name || ""))}" disabled />` : `<input type="text" class="img-url-in" data-i="${i}" value="${escapeAttr(url)}" placeholder="https://…" />`}
      ${url && !isData ? `<img class="img-url-th" src="${escapeAttr(url)}" alt="" />` : url ? `<img class="img-url-th" src="${escapeAttr(url)}" alt="" />` : '<span class="img-url-th"></span>'}
      <button type="button" class="img-url-del" data-key="${key}" data-i="${i}" aria-label="삭제">✕</button></div>`;
  }).join("");
  return `<div class="img-url-list" id="${key}_list">${rows || '<p class="muted" style="margin:0 0 6px">이미지가 없습니다.</p>'}</div>
    <div style="display:flex;gap:8px;align-items:center;margin-top:6px">
      <button type="button" class="btn" id="${key}_add" ${(metas || []).length >= IMG_URL_MAX ? "disabled" : ""}>+ 이미지 URL 추가</button>
      <label class="btn" style="cursor:pointer">이미지 업로드<input type="file" id="${key}_up" accept="image/*" multiple style="display:none" /></label>
      <span class="field-hint" style="margin:0">한 줄에 URL 하나 · 첫 번째 이미지가 대표 · 최대 ${IMG_URL_MAX}장 · 업로드는 장당 ${PLACE_IMAGE_MAX_MB}MB 이하</span>
    </div>`;
}
function imgUrlRead(key, metas) {
  const box = document.getElementById(key + "_list");
  if (!box) return metas;
  box.querySelectorAll(".img-url-in:not([disabled])").forEach((inp) => {
    const i = parseInt(inp.getAttribute("data-i"), 10);
    if (!metas[i]) return;
    const v = inp.value.trim();
    metas[i] = { ...metas[i], data_url: v, name: v ? v.split("/").pop().split("?")[0] : "", size: metas[i].size || 0 };
  });
  return metas;
}
const imgUrlClean = (metas) => (metas || []).filter((m) => m && String(m.data_url || "").trim());
function wireImgUrlList(key, getMetas, setMetas, beforeChange, rerender, onErr) {
  document.getElementById(key + "_add")?.addEventListener("click", () => {
    beforeChange();
    const m = getMetas();
    if (m.length >= IMG_URL_MAX) return;
    setMetas([...m, { name: "", size: 0, data_url: "" }]);
    rerender();
  });
  document.querySelectorAll(`.img-url-del[data-key="${key}"]`).forEach((b) => b.addEventListener("click", () => {
    beforeChange();
    const i = parseInt(b.getAttribute("data-i"), 10);
    setMetas(getMetas().filter((_, k) => k !== i));
    rerender();
  }));
  document.getElementById(key + "_up")?.addEventListener("change", async (e) => {
    beforeChange();
    const room = IMG_URL_MAX - getMetas().length;
    const files = Array.from(e.target.files || []).slice(0, Math.max(0, room));
    try {
      const add = [];
      for (const f of files) add.push(await buildImageMetaSmart(f));
      setMetas([...getMetas(), ...add.filter(Boolean)]);
    } catch (err) { onErr(err?.message || "이미지 처리 중 오류가 발생했습니다."); }
    rerender();
  });
}

const ROOM_ML_TEXT = ["room_name"];
const ROOM_ML_RICH = ["description", "guide_html", "policy_html"];
/** 침대 문구 미리보기용 예시 표기 (글로서리 확정 전 · Track B 고정 문장) */
const BED_LABEL_DEMO = { 싱글: ["Single bed", "单人床", "單人床"], 더블: ["Double bed", "双人床", "雙人床"], 트윈: ["Twin bed", "双床", "雙床"], 퀸: ["Queen bed", "大床", "大床"], 킹: ["King bed", "特大床", "特大床"], 트리플: ["Triple bed", "三人床", "三人床"], 온돌: ["Ondol (floor bedding)", "韩式地暖", "韓式地暖"], 소파베드: ["Sofa bed", "沙发床", "沙發床"], 스위트: ["Suite bed", "套房床", "套房床"], 패밀리: ["Family bed", "家庭床", "家庭床"] };
function bedLinePreview(rows, bedTypes) {
  const ok = (rows || []).filter((r) => r.bed_type_id);
  if (!ok.length) return null;
  const nm = (r) => (bedTypes.find((b) => b.id === r.bed_type_id) || {}).name || "?";
  const demo = (r, k) => (BED_LABEL_DEMO[nm(r)] || [nm(r), nm(r), nm(r)])[k];
  return {
    ko: ok.map((r) => `${nm(r)} ${r.count}개`).join(", "),
    en: ok.map((r) => `${r.count} ${demo(r, 0)}${r.count > 1 ? "s" : ""}`).join(", "),
    zh: ok.map((r) => `${r.count}张${demo(r, 1)}`).join("，"),
    zh_hant: ok.map((r) => `${r.count}張${demo(r, 2)}`).join("，"),
  };
}
/** 숙소 코드(SLST_ID) — 동기화 값이 없으면 프로토타입 예시값 (일별 마진 엑셀의 키 · 통합정책서 4.3-03) */
function placeSlstId(p, places) {
  if (p && p.pms_slst_id) return String(p.pms_slst_id);
  const i = (places || loadPlaces()).findIndex((x) => x.id === p?.id);
  return String(1201 + Math.max(0, i) * 100);
}
/* ── 일별 마진 엑셀 (상품 목록 · 통합정책서 4.3 · 개발환경 A-160~A-163) — 프로토타입은 CSV(엑셀에서 열림)
 * 머리 4행 고정(숙소 코드 · 숙소명 · 객실타입 코드 · 금액 표시) · 5행부터 날짜 · 칸 = 원화 정수 마진금액 */
function marginSheetColumns() {
  const places = loadPlaces(), rooms = loadRooms();
  const cols = [], seen = new Set();
  places.forEach((p) => rooms.filter((r) => r.place_id === p.id && r.rm_typ_cd).forEach((r) => {
    const k = placeSlstId(p, places) + "|" + r.rm_typ_cd;
    if (seen.has(k)) return; seen.add(k);
    cols.push({ slst: placeSlstId(p, places), place: p.place_name, rm: r.rm_typ_cd, place_id: p.id });
  }));
  return cols;
}
function monthDates(fromYm, toYm) {
  const out = []; if (!/^\d{4}-\d{2}$/.test(fromYm) || !/^\d{4}-\d{2}$/.test(toYm) || fromYm > toYm) return out;
  let [y, m] = fromYm.split("-").map(Number);
  const end = new Date(Number(toYm.slice(0, 4)), Number(toYm.slice(5, 7)), 0);
  for (let d = new Date(y, m - 1, 1); d <= end; d.setDate(d.getDate() + 1)) out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  return out;
}
const csvCell = (v) => { const t = String(v ?? ""); return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
function marginSheetCsv(fromYm, toYm, withValues) {
  const cols = marginSheetColumns(), dates = monthDates(fromYm, toYm);
  const rooms = loadRooms(), prods = loadProducts();
  const val = (c, d) => {
    if (!withValues) return "";
    const rIds = rooms.filter((r) => r.place_id === c.place_id && r.rm_typ_cd === c.rm).map((r) => r.id);
    const p = prods.find((x) => rIds.includes(x.room_id) && x.product_type !== PRODUCT_TYPE.PACKAGE && (x.inventory || []).some((iv) => iv.date === d));
    const iv = p && p.inventory.find((x) => x.date === d);
    return iv && iv.margin_source === "manual" && iv.margin_type === "amount" && iv.margin_value !== "" ? String(parseInt(iv.margin_value, 10)) : "";
  };
  const lines = [["숙소 코드", ...cols.map((c) => c.slst)], ["숙소명", ...cols.map((c) => c.place)], ["객실타입 코드", ...cols.map((c) => c.rm)], ["금액 표시", ...cols.map(() => "KRW 마진금액")]];
  dates.forEach((d) => lines.push([d, ...cols.map((c) => val(c, d))]));
  return "\ufeff" + lines.map((l) => l.map(csvCell).join(",")).join("\r\n");
}
function parseCsv(text) {
  const rows = []; let row = [], cur = "", q = false;
  text = String(text || "").replace(/^\ufeff/, "");
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; continue; }
    if (ch === '"') q = true; else if (ch === ",") { row.push(cur); cur = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; } else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  return rows.filter((r) => r.some((c) => String(c).trim() !== ""));
}
/** 가져오기 계획 — 숫자 칸만 반영 · 0·음수·소수 거부 · 객실 없는 숙소는 경고만 (4.3-04 · 06 · 07) */
function marginImportPlan(text) {
  const rows = parseCsv(text);
  const err = (m) => ({ error: m });
  if (rows.length < 4) return err("머리 4행(숙소 코드 · 숙소명 · 객실타입 코드 · 금액 표시)이 없습니다.");
  const H = ["숙소 코드", "숙소명", "객실타입 코드", "금액 표시"];
  for (let i = 0; i < 4; i++) if (String(rows[i][0] || "").trim() !== H[i]) return err(`${i + 1}행 첫 칸은 「${H[i]}」여야 합니다. 양식 머리를 바꾸지 마세요.`);
  const places = loadPlaces(), rooms = loadRooms();
  const cols = rows[0].slice(1).map((slst, j) => ({ slst: String(slst).trim(), rm: String(rows[2][j + 1] || "").trim() }));
  const warns = [], cells = [];
  cols.forEach((c, j) => {
    const p = places.find((x) => placeSlstId(x, places) === c.slst);
    c.place = p || null;
    if (!p) { warns.push(`${j + 2}열 숙소 코드 ${c.slst}: 없는 숙소 — 건너뜀`); return; }
    c.roomIds = rooms.filter((r) => r.place_id === p.id && r.rm_typ_cd === c.rm).map((r) => r.id);
    if (!c.roomIds.length) warns.push(`${j + 2}열 ${p.place_name} · ${c.rm}: 객실이 없어 적용할 상품이 없음 (경고만)`);
  });
  rows.slice(4).forEach((r, k) => {
    const d = String(r[0] || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) { warns.push(`${k + 5}행 날짜 형식 오류(${d}) — 건너뜀`); return; }
    cols.forEach((c, j) => {
      const raw = String(r[j + 1] ?? "").replace(/[,\s원]/g, "");
      if (raw === "") return; // 빈 칸 = 기존 값 유지
      if (!/^-?\d+$/.test(raw)) { warns.push(`${d} ${c.rm}: 정수 금액이 아님(${raw}) — 건너뜀`); return; }
      const v = parseInt(raw, 10);
      if (v <= 0) { warns.push(`${d} ${c.rm}: 0·음수는 넣을 수 없음(${v}) — 건너뜀`); return; }
      if (c.place && c.roomIds && c.roomIds.length) cells.push({ date: d, roomIds: c.roomIds, value: v, label: `${c.place.place_name} · ${c.rm}` });
    });
  });
  return { cells, warns };
}
function marginImportApply(cells) {
  const list = loadProducts(); let n = 0;
  cells.forEach((c) => list.forEach((p) => {
    if (p.product_type === PRODUCT_TYPE.PACKAGE || !c.roomIds.includes(p.room_id)) return; // 패키지 마진은 별도 (4.2)
    (p.inventory || []).forEach((iv) => { if (iv.date === c.date) { iv.margin_type = "amount"; iv.margin_value = String(c.value); iv.margin_source = "manual"; n++; } });
  }));
  saveProducts(list);
  return n;
}
function downloadText(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

const PLACE_ML_TEXT = ["place_name", "subtitle", "address"];
const PLACE_ML_RICH = ["description", "location_detail", "guide_html", "policy_html"];

const WIZARD_STEPS = [
  { id: 1, title: "분류·기본·운영" },
  { id: 2, title: "위치" },
  { id: 3, title: "이미지" },
  { id: 4, title: "안내·정책" },
  { id: 5, title: "숙소시설" },
];

function renderPlaceWizard(main, editId) {
  const places = loadPlaces();
  const existing = editId ? places.find((p) => p.id === editId) : null;
  const isEdit = !!existing;

  const state = {
    step: 1,
    id: existing?.id || uid(),
    place_code: existing?.place_code || "",
    place_name: existing?.place_name || "",
    place_name_en: existing?.place_name_en || "",
    ...(() => { // 4개 언어 칸 (간체·번체 · 위치 상세 EN · 부제) — 11-27
      const o = {};
      [...PLACE_ML_TEXT, ...PLACE_ML_RICH].forEach((b) => ML_LANGS.forEach(([suf]) => { if (!(b + suf in o)) o[b + suf] = existing?.[b + suf] || ""; }));
      // 부제(Subtitle) — 예전 2차 구역 값이 있으면 KO 부제의 첫 값으로 쓴다
      o.subtitle = existing?.subtitle || (existing?.sub_place ? subLabel(existing.category, existing.sub_place) || "" : "");
      return o;
    })(),
    pms_bsdv_id: existing?.pms_bsdv_id || "02", // PMS 업장 구분(예시값 · 동기화로 정해짐)
    pms_slst_id: existing ? placeSlstId(existing, places) : String(1201 + places.length * 100),
    translate_overwrite: false,
    category: existing?.category || "HOTEL",
    sub_place: existing?.sub_place || "", // 2차 구역 입력 폐지(11-27 · 개발환경 기준) — 기존 값은 그대로 둔다
    visibility: existing?.visibility || "SHOW",
    check_in_time: existing?.check_in_time || "15:00",
    check_out_time: existing?.check_out_time || "11:00",
    address: existing?.address || "",
    address_en: existing?.address_en || "",
    location_detail: existing?.location_detail || "",
    image_meta: existing?.image_meta || [],
    image_storage_warning: "",
    description: existing?.description || "",
    description_en: existing?.description_en || "",
    guide_html: existing?.guide_html || "",
    guide_html_en: existing?.guide_html_en || "",
    policy_html: existing?.policy_html || "",
    policy_html_en: existing?.policy_html_en || "",
    extra_fee_notes: Array.isArray(existing?.extra_fee_notes) ? existing.extra_fee_notes.map((n) => ({ en: n.en || "", zh: n.zh || "" })) : [],
    facility_ids: existing?.facility_ids || [],
    featured_facility_ids: normalizeFeaturedFacilityIds(
      existing?.featured_facility_ids,
      existing?.facility_ids || []
    ),
    category_facility_text: existing?.category_facility_text || "",
    category_facility_text_en: existing?.category_facility_text_en || "",
    pickerCategoryId: "",
  };

  if (!state.place_code && !isEdit) {
    state.place_code = nextPlaceCode(places);
  }

  function subOptionsHtml() {
    const list = state.category === "CONDO" ? CONDO_SUBS : HOTEL_SUBS;
    return list
      .map(
        (o) =>
          `<option value="${o.value}" ${state.sub_place === o.value ? "selected" : ""}>${o.label}</option>`
      )
      .join("");
  }

  function facilityChipsHtml() {
    const cats = categoriesForPlaceFacilities();
    const facs = loadFacilities();
    const parts = state.facility_ids
      .map((id) => {
        const f = facs.find((x) => x.id === id);
        if (!f) return "";
        const c = cats.find((x) => x.id === f.category_id);
        const cname = c ? c.name : "?";
        const feat = state.featured_facility_ids.includes(id);
        const badge = feat
          ? `<span class="facility-chip-badge" aria-hidden="true">대표</span>`
          : "";
        return `<span class="facility-chip${feat ? " facility-chip--featured" : ""}">${badge}<span class="facility-chip-text">${escapeHtml(cname)} : ${escapeHtml(f.name)}</span>
      <button type="button" class="facility-chip-x js-chip-remove" data-fac-id="${escapeAttr(id)}" aria-label="삭제">×</button></span>`;
      })
      .filter(Boolean);
    return parts.length
      ? `<div class="facility-chips">${parts.join("")}</div>`
      : `<p style="color:var(--muted);font-size:14px;margin:0 0 16px;">선택된 시설이 없습니다. 카테고리·시설을 고른 뒤 다른 카테고리로 넘어가거나 저장하면 자동 반영됩니다.</p>`;
  }

  function applyFacilityPickerFromDom() {
    const catId = state.pickerCategoryId;
    if (!catId) return { ok: true };
    const inCat = loadFacilities()
      .filter((f) => f.category_id === catId)
      .map((f) => f.id);
    const listEl = document.getElementById("fac_right_list");
    if (!listEl) return { ok: true };

    const applyIds = [];
    const featIds = [];
    listEl.querySelectorAll(".fac-picker-row").forEach((row) => {
      const id = row.getAttribute("data-fac-id");
      if (!id || !inCat.includes(id)) return;
      const applyCb = row.querySelector(".js-fac-apply");
      const featCb = row.querySelector(".js-fac-featured");
      if (applyCb?.checked) applyIds.push(id);
      if (applyCb?.checked && featCb?.checked && !featCb.disabled) featIds.push(id);
    });

    const rest = state.facility_ids.filter((id) => !inCat.includes(id));
    const nextFac = [...new Set([...rest, ...applyIds])];

    const restFeat = state.featured_facility_ids.filter((id) => !inCat.includes(id));
    const mergedFeat = [...new Set([...restFeat, ...featIds])].filter((id) => nextFac.includes(id));

    if (mergedFeat.length > 10) {
      return {
        ok: false,
        msg: `대표 노출은 최대 10개까지입니다. (이 적용 결과 ${mergedFeat.length}개입니다. 다른 카테고리·행에서 대표를 해제한 뒤 다시 적용하세요.)`,
      };
    }

    state.facility_ids = nextFac;
    state.featured_facility_ids = mergedFeat;
    return { ok: true };
  }

  function renderStep() {
    const pills = WIZARD_STEPS.map((s) => {
      const cls = "step-pill" + (s.id === state.step ? " active" : "");
      return `<button type="button" class="${cls} js-step-pill" data-step="${s.id}">${s.id}. ${s.title}</button>`;
    }).join("");

    let body = "";
    if (state.step === 1) {
      body = `
        <div class="form-grid">
          <label class="field"><span>PMS BSDV_ID <b style="color:#dc2626">*</b></span>
            <input type="text" value="${escapeAttr(state.pms_bsdv_id)}" disabled placeholder="e.g. 05" style="background:#f5f5f5;color:#555" />
          </label>
          <label class="field"><span>PMS SLST_ID <b style="color:#dc2626">*</b></span>
            <input type="text" value="${escapeAttr(state.pms_slst_id)}" disabled placeholder="e.g. 1601" style="background:#f5f5f5;color:#555" />
          </label>
          <label class="field"><span>1차 분류 <b style="color:#dc2626">*</b></span>
            <select id="f_category">
              <option value="HOTEL" ${state.category === "HOTEL" ? "selected" : ""}>Hotel</option>
              <option value="CONDO" ${state.category === "CONDO" ? "selected" : ""}>Condo</option>
            </select>
          </label>
        </div>
        ${mlTextHtml("f_", "place_name", "숙소명", state, { req: true, enReq: true })}
        ${mlTextHtml("f_", "subtitle", "Subtitle (부제)", state)}
        <div class="form-grid">
          <label class="field"><span>운영</span>
            <select id="f_vis">
              <option value="SHOW" ${state.visibility === "SHOW" ? "selected" : ""}>노출</option>
              <option value="HIDE" ${state.visibility === "HIDE" ? "selected" : ""}>비노출</option>
            </select>
          </label>
          <label class="field"><span>체크인(기본)</span>
            <input type="time" id="f_ci" value="${escapeAttr(state.check_in_time)}" />
          </label>
          <label class="field"><span>체크아웃(기본)</span>
            <input type="time" id="f_co" value="${escapeAttr(state.check_out_time)}" />
          </label>
        </div>
        <p style="font-size:13px;color:var(--muted);">필수 항목은 PMS 코드 2개(동기화로 정해짐) · 1차 분류 · 숙소명(KO · EN) · 운영(노출)입니다. 숙소코드는 목록에서 확인합니다.</p>
        <div class="notice ml-notice">한국어가 원본입니다. 영어 · 간체 · 번체는 한국어를 번역한 초안이며, 하단 <b>[한 번에 번역]</b>으로 채웁니다. <b>영어는 필수</b>입니다.</div>
        ${mlRichHtml("f_", "description", "숙소 설명 (Description)", state, 140)}
      `;
    } else if (state.step === 2) {
      body = `
        ${mlTextHtml("f_", "address", "주소", state, { multi: true })}
        ${mlRichHtml("f_", "location_detail", "위치 상세", state, 120)}
        <p style="font-size:12px;color:var(--muted);margin:6px 0 12px;">툴바 [이미지 불러오기] 또는 스크린샷 Ctrl+V 붙여넣기로 이미지 삽입(자동 업로드·URL 저장).</p>
      `;
    } else if (state.step === 3) {
      body = `
        <h3 class="section-title" style="margin-top:0">Image URLs</h3>
        ${imgUrlListHtml("f_img", state.image_meta)}
        ${state.image_storage_warning ? `<p class="field-warn">${escapeHtml(state.image_storage_warning)}</p>` : ""}
      `;
    } else if (state.step === 4) {
      body = `
        ${mlRichHtml("f_", "guide_html", "숙소 안내 (Guide)", state, 140)}
        ${mlRichHtml("f_", "policy_html", "정책 안내 (Policy)", state, 140)}
        <p style="font-size:12px;color:var(--muted);margin:0 0 14px;">각 입력칸 툴바의 <b>[이미지 불러오기]</b> 또는 스크린샷 <kbd>Ctrl</kbd>+<kbd>V</kbd> 붙여넣기로 이미지를 삽입할 수 있습니다. (이미지는 자동 업로드되어 URL로 저장)</p>

      `;
    } else {
      const cats = categoriesForPlaceFacilities()
        .filter((c) => c.visible !== false)
        .slice()
        .sort((a, b) => a.code.localeCompare(b.code));
      if (!state.pickerCategoryId && cats[0]) state.pickerCategoryId = cats[0].id;

      const catButtons = cats
        .map(
          (c) =>
            `<button type="button" class="facility-cat-btn js-pick-cat ${state.pickerCategoryId === c.id ? "active" : ""}" data-cat-id="${c.id}">${escapeHtml(c.name)} <small style="opacity:.85">${escapeHtml(c.code)}</small></button>`
        )
        .join("");

      const facs = loadFacilities().filter((f) => f.visible !== false);
      const nFeatured = state.featured_facility_ids.length;
      const maxFeatured = nFeatured >= 10;
      const catFacs = facs
        .filter((f) => f.category_id === state.pickerCategoryId)
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name, "ko"));
      const hasPickerRows = catFacs.length > 0;
      const rightItems = catFacs
        .map((f) => {
          const applied = state.facility_ids.includes(f.id);
          const feat = state.featured_facility_ids.includes(f.id);
          const featDisabled = !applied || (maxFeatured && !feat);
          return `<div class="fac-picker-row" data-fac-id="${escapeAttr(f.id)}">
            <label class="fac-picker-apply">
              <input type="checkbox" class="js-fac-apply" value="${escapeAttr(f.id)}" ${applied ? "checked" : ""} />
              <span>${escapeHtml(f.name)} <small style="color:var(--muted)">(${escapeHtml(f.code)})</small></span>
            </label>
            <label class="fac-picker-feat"${featDisabled ? ' title="숙소에 적용된 시설만 대표 지정 가능 · 최대 10개"' : ""}>
              <input type="checkbox" class="js-fac-featured" value="${escapeAttr(f.id)}" ${feat ? "checked" : ""} ${
            featDisabled ? "disabled" : ""
          } />
              <span class="fac-picker-feat-label">대표</span>
            </label>
          </div>`;
        })
        .join("");

      body = `
        <div class="facility-step-banner" aria-live="polite">
          <span class="facility-step-banner-stat">대표 노출 <strong>${nFeatured}</strong> / 10</span>
          <span class="facility-step-banner-hint">시설 행 오른쪽 「대표」는 적용(체크)된 시설만 선택 · 카테고리를 바꾸거나 다른 단계로 이동·저장 시 현재 카테고리 선택이 자동 반영됩니다.</span>
        </div>
        <p style="font-size:13px;color:var(--muted);margin:0 0 14px;">카테고리·시설을 고르면 다른 카테고리로 이동·단계 이동·저장 시 자동으로 아래 「적용된 시설」에 반영됩니다. (따로 누르는 [적용] 버튼은 없습니다 · 저장할 때 함께 반영)</p>
        <div class="facility-picker">
          <div class="facility-picker-col">
            <h4>카테고리</h4>
            <div class="facility-cat-list">
              ${catButtons || "<p style='color:var(--muted);font-size:14px;'>등록된 카테고리가 없습니다.</p>"}
            </div>
          </div>
          <div class="facility-picker-col">
            <h4>시설 선택 <small style="font-weight:400;color:var(--muted)">(적용 · 대표 열 — 저장 시 전체 반영)</small></h4>
            ${
              hasPickerRows
                ? `<div class="fac-picker-head" aria-hidden="true">
              <span>숙소에 적용</span>
              <span>대표 노출</span>
            </div>`
                : ""
            }
            <div id="fac_right_list">
              ${
                rightItems ||
                `<p style="color:var(--muted);margin:0;font-size:14px;">이 카테고리에 등록된 시설이 없거나, 카테고리를 선택하세요.</p>`
              }
            </div>
          </div>
        </div>
        <hr style="border:0;border-top:1px solid var(--border);margin:16px 0;" />
        <h3 style="margin:0 0 10px;font-size:15px;">적용된 시설</h3>
        ${facilityChipsHtml()}
        <p style="font-size:13px;color:var(--muted);margin:0 0 16px;">대표로 지정된 시설은 칩에 「대표」라벨과 색으로 표시됩니다. 칩 × 로 빼면 대표 지정도 함께 해제됩니다.</p>
      `;
    }

    main.innerHTML = `
      <div class="page-back-row"><a href="#/places" class="btn">‹ Back</a></div>
      <h2 class="page-title">${isEdit ? "숙소 수정" : "숙소 등록"}</h2>
      <p class="page-desc">여기서 수정한 내용은 C-side 숙소 카탈로그(이름 · 이미지 · 소개)에 반영되며, HIDE하면 스토어에서 숙소가 숨겨집니다. 5단계는 탭으로 이동하고, 어느 단계에서든 저장할 수 있습니다.</p>
      <div class="wizard-steps">${pills}</div>
      <div class="card" id="wiz_card">${body}</div>
      <div class="wizard-actions wizard-actions--sticky">
        ${state.step <= 4 ? `<label class="pf-radio" style="font-size:12px"><input type="checkbox" id="f_tr_overwrite" ${state.translate_overwrite ? "checked" : ""}/> 기존 번역 덮어쓰기</label>` : "<span></span>"}
        <div class="wizard-actions-trailing">
          <a href="#/places" class="btn">취소</a>
          ${state.step <= 4 ? `<button type="button" class="btn" id="f_translate">한 번에 번역</button>` : ""}
          <button type="button" class="btn btn-primary" id="btn_save_place">${isEdit ? "저장" : "등록"}</button>
        </div>
      </div>
      <p id="wiz_err" class="error" style="min-height:20px;"></p>
    `;

    const errEl = () => document.getElementById("wiz_err");

    document.querySelectorAll(".js-step-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.step === 5) {
          syncStepFields();
          const r = applyFacilityPickerFromDom();
          if (r && r.ok === false) {
            errEl().textContent = r.msg;
            return;
          }
        }
        syncStepFields();
        state.step = parseInt(btn.getAttribute("data-step"), 10);
        errEl().textContent = "";
        renderStep();
      });
    });

    if (state.step === 1) {
      document.getElementById("f_category").addEventListener("change", (e) => {
        state.category = e.target.value;
      });
    }
    if (state.step === 3) {
      wireImgUrlList("f_img", () => state.image_meta || [], (m) => { state.image_meta = m; state.image_storage_warning = ""; }, () => syncStepFields(), () => renderStep(), (msg) => { errEl().textContent = msg; });
    }
    if (state.step === 5) {
      main.querySelectorAll(".js-pick-cat").forEach((btn) => {
        btn.addEventListener("click", () => {
          syncStepFields();
          const r = applyFacilityPickerFromDom();
          if (r && r.ok === false) {
            errEl().textContent = r.msg;
            return;
          }
          errEl().textContent = "";
          state.pickerCategoryId = btn.getAttribute("data-cat-id");
          renderStep();
        });
      });
      const applyBtn = document.getElementById("btn_fac_apply");
      if (applyBtn) {
        applyBtn.addEventListener("click", () => {
          syncStepFields();
          const r = applyFacilityPickerFromDom();
          if (r && r.ok === false) {
            errEl().textContent = r.msg;
            return;
          }
          errEl().textContent = "";
          renderStep();
        });
      }
      main.querySelectorAll(".js-chip-remove").forEach((btn) => {
        btn.addEventListener("click", () => {
          syncStepFields();
          const fid = btn.getAttribute("data-fac-id");
          state.facility_ids = state.facility_ids.filter((x) => x !== fid);
          state.featured_facility_ids = state.featured_facility_ids.filter((x) => x !== fid);
          renderStep();
        });
      });
      function mergePlaceFacilitiesFromPickerOrBail() {
        const r = applyFacilityPickerFromDom();
        if (r && r.ok === false) {
          errEl().textContent = r.msg;
          renderStep();
          return false;
        }
        errEl().textContent = "";
        renderStep();
        return true;
      }

      main.querySelectorAll(".js-fac-apply").forEach((cb) => {
        cb.addEventListener("change", () => {
          const row = cb.closest(".fac-picker-row");
          const feat = row?.querySelector(".js-fac-featured");
          if (!feat) return;
          if (!cb.checked) {
            feat.checked = false;
            feat.disabled = true;
          } else {
            const n = state.featured_facility_ids.length;
            const id = cb.value;
            feat.disabled = n >= 10 && !state.featured_facility_ids.includes(id);
          }
          mergePlaceFacilitiesFromPickerOrBail();
        });
      });
      main.querySelectorAll(".js-fac-featured").forEach((cb) => {
        cb.addEventListener("change", () => {
          mergePlaceFacilitiesFromPickerOrBail();
        });
      });
    }

    main.querySelectorAll("textarea.js-image-paste").forEach((ta) => attachClipboardImagePaste(ta));
    wireRichEditors(main);

    document.getElementById("f_tr_overwrite")?.addEventListener("change", (e) => { state.translate_overwrite = e.target.checked; });
    document.getElementById("f_translate")?.addEventListener("click", () => {
      syncStepFields();
      if (!state.place_name) { errEl().textContent = "번역할 숙소명(KO)을 먼저 입력하세요."; return; }
      const n = mlFillDummy([...PLACE_ML_TEXT, ...PLACE_ML_RICH], state, state.translate_overwrite);
      renderStep();
      alert(`한 번에 번역 (프로토타입 목업) — 빈 칸 ${n}개를 한국어 원문으로 채웠습니다.\n실제 번역은 하지 않습니다. '기존 번역 덮어쓰기'를 켜면 이미 있는 값도 바꿉니다.`);
    });

    document.getElementById("btn_save_place").addEventListener("click", () => {
      if (state.step === 5) {
        const r = applyFacilityPickerFromDom();
        if (r && r.ok === false) {
          errEl().textContent = r.msg;
          return;
        }
      }
      syncStepFields();
      const err = validateAllSteps(state);
      if (err) {
        errEl().textContent = err;
        return;
      }
      try {
        state.image_storage_warning = "";
        errEl().textContent = "";
        persistPlace(isEdit);
        navigate("places");
      } catch (saveErr) {
        const msg = saveErr?.message || "저장 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";
        if (isStorageQuotaExceeded(saveErr) || /저장공간|용량/i.test(msg)) {
          state.image_storage_warning =
            "저장 용량 부족으로 등록에 실패했습니다. 이미지 영역(대표/추가)에서 파일을 줄이거나 삭제한 뒤 다시 저장해 주세요.";
          state.step = 3;
          renderStep();
          document.getElementById("wiz_err").textContent =
            "이미지 영역에서 용량을 줄인 뒤 다시 저장해 주세요.";
          return;
        }
        errEl().textContent = msg;
      }
    });
  }

  function syncStepFields() {
    const step = state.step;
    if (step === 1) {
      state.category = document.getElementById("f_category").value;
      mlRead("f_", ["place_name", "subtitle", "description"], state);
      state.visibility = document.getElementById("f_vis").value;
      state.check_in_time = document.getElementById("f_ci").value;
      state.check_out_time = document.getElementById("f_co").value;
    } else if (step === 2) {
      mlRead("f_", ["address", "location_detail"], state);
    } else if (step === 3) {
      state.image_meta = imgUrlRead("f_img", state.image_meta || []);
    } else if (step === 4) {
      mlRead("f_", ["guide_html", "policy_html"], state);
    }
  }

  function validateAllSteps(st) {
    // 11-27 개발환경 기준: 필수 = 1차 분류 · 숙소명 · 운영(노출) · PMS 코드(동기화로 정해짐)
    if (!st.category) return "[1단계] 1차 분류를 선택하세요.";
    if (!st.place_name.trim()) return "[1단계] 숙소명(KO)을 입력하세요.";
    if (!String(st.place_name_en || "").trim()) return "[1단계] 숙소명(EN)은 필수입니다. 하단 [한 번에 번역]으로 채울 수 있습니다.";
    if (!st.visibility) return "[1단계] 운영(노출 여부)을 선택하세요.";
    return "";
  }

  function persistPlace(isEditMode) {
    const list = loadPlaces();
    const now = new Date().toISOString();
    const record = {
      id: state.id,
      place_code: state.place_code,
      place_name: state.place_name,
      place_name_en: state.place_name_en,
      ...Object.fromEntries([...PLACE_ML_TEXT, ...PLACE_ML_RICH].flatMap((b) => ML_LANGS.map(([suf]) => [b + suf, state[b + suf] || ""]))),
      pms_bsdv_id: state.pms_bsdv_id,
      pms_slst_id: state.pms_slst_id,
      category: state.category,
      sub_place: state.sub_place,
      visibility: state.visibility,
      check_in_time: state.check_in_time,
      check_out_time: state.check_out_time,
      address: state.address,
      address_en: state.address_en,
      location_detail: state.location_detail,
      image_meta: imgUrlClean(state.image_meta),
      description: state.description,
      description_en: state.description_en,
      guide_html: state.guide_html,
      guide_html_en: state.guide_html_en,
      policy_html: state.policy_html,
      policy_html_en: state.policy_html_en,
      extra_fee_notes: (state.extra_fee_notes || []).filter((n) => n.en || n.zh),
      facility_ids: state.facility_ids,
      featured_facility_ids: normalizeFeaturedFacilityIds(
        state.featured_facility_ids,
        state.facility_ids
      ),
      category_facility_text: state.category_facility_text,
      category_facility_text_en: state.category_facility_text_en,
      updated_at: now,
      updated_by: "admin",
    };
    if (isEditMode) {
      const idx = list.findIndex((p) => p.id === state.id);
      if (idx >= 0) {
        const merged = { ...list[idx], ...record };
        delete merged.rep_facilities;
        list[idx] = merged;
      }
    } else {
      record.created_at = now;
      list.push(record);
    }
    try {
      savePlaces(list);
    } catch (err) {
      if (isStorageQuotaExceeded(err)) {
        throw new Error(
          "브라우저 저장공간이 부족해 등록할 수 없습니다. 이미지 수/용량을 줄이거나 기존 데이터를 일부 삭제해 주세요."
        );
      }
      throw err;
    }
  }

  renderStep();
}

// --- Facility categories (domains: PLACE / ROOM) ---

function renderCategoryDomainHome(main) {
  main.innerHTML = `
    <h2 class="page-title">카테고리 관리</h2>
    <p class="page-desc">숙소·객실 등 구분별 마스터 카테고리입니다. 구분을 고른 뒤 카테고리를 등록하세요. 코드는 숙소(<code>plc</code>·기존 <code>cate</code> 계열)와 객실(<code>rmc</code>)이 서로 다릅니다.</p>
    <div class="category-domain-grid">
      <a href="#/categories/place" class="category-domain-card">
        <span class="category-domain-card-title">숙소</span>
        <span class="category-domain-card-desc">숙소 시설 카테고리 · 「숙소시설관리」·숙소 등록 시설 탭과 연결</span>
      </a>
      <a href="#/categories/room" class="category-domain-card">
        <span class="category-domain-card-title">객실</span>
        <span class="category-domain-card-desc">객실 시설 카테고리 · 추후 객실 관리 화면과 연결</span>
      </a>
    </div>
    <p style="font-size:13px;color:var(--muted);margin-top:16px;">저장소: <code>${STORAGE_FACILITY_CATEGORIES}</code></p>
  `;
}

function renderFacilityCategoryList(main, domain) {
  const d = normalizeCategoryDomain(domain);
  const seg = domainPathSegment(d);
  const list = loadFacilityCategories()
    .filter((c) => normalizeCategoryDomain(c.domain) === d)
    .slice()
    .sort((a, b) => a.code.localeCompare(b.code));
  const rows = list
    .map((c) => {
      const pg =
        c.pictogram_meta?.length > 0
          ? escapeHtml(c.pictogram_meta.map((m) => m.name).join(", "))
          : "-";
      return `
      <tr>
        <td>${escapeHtml(c.code)}</td>
        <td>${escapeHtml(c.name)}</td>
        <td>${pg}</td>
        <td>${c.visible === false ? "비노출" : "노출"}</td>
        <td>${formatDate(c.updatedAt)}</td>
        <td>
          <button type="button" class="btn btn-ghost js-cedit" data-id="${c.id}">수정</button>
          <button type="button" class="btn btn-ghost js-cdel" data-id="${c.id}">삭제</button>
        </td>
      </tr>`;
    })
    .join("");

  main.innerHTML = `
    <h2 class="page-title">카테고리 관리 · ${escapeHtml(domainLabel(d))}</h2>
    <p class="page-desc">공통관리 → 카테고리 관리 → ${escapeHtml(domainLabel(d))}. 픽토그램은 카테고리에 두고, 하위 시설은 ${d === CATEGORY_DOMAIN.PLACE ? "「숙소시설관리」" : "(추후 객실 시설 관리)"}에서 등록합니다.</p>
    <div class="card">
      <div class="toolbar">
        <a href="#/categories" class="btn">구분 선택</a>
        <a href="#/categories/${seg}/new" class="btn btn-primary">카테고리 등록</a>
        <span style="color:var(--muted);font-size:13px;"><code>${STORAGE_FACILITY_CATEGORIES}</code></span>
      </div>
      <table>
        <thead><tr><th>카테고리코드</th><th>카테고리명</th><th>픽토그램 파일</th><th>노출</th><th>수정일시</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;

  main.querySelectorAll(".js-cedit").forEach((b) =>
    b.addEventListener("click", () => navigate(`categories/${seg}/edit/` + b.getAttribute("data-id")))
  );
  main.querySelectorAll(".js-cdel").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.getAttribute("data-id");
      const facCount = loadFacilities().filter((f) => f.category_id === id).length;
      if (facCount > 0) {
        alert(`이 카테고리에 연결된 시설이 ${facCount}개 있습니다. 먼저 시설을 삭제하거나 다른 카테고리로 옮기세요.`);
        return;
      }
      if (!confirm("카테고리를 삭제할까요?")) return;
      const next = loadFacilityCategories().filter((x) => x.id !== id);
      saveFacilityCategories(next);
      route();
    })
  );
}

function renderFacilityCategoryForm(main, domain, editId) {
  const d = normalizeCategoryDomain(domain);
  const seg = domainPathSegment(d);
  const isNew = !editId;
  const list = loadFacilityCategories();
  const existing = editId ? list.find((x) => x.id === editId) : null;

  if (editId && !existing) {
    navigate(`categories/${seg}`);
    return;
  }
  if (existing && normalizeCategoryDomain(existing.domain) !== d) {
    alert("선택한 구분과 카테고리의 도메인이 일치하지 않습니다.");
    navigate(`categories/${seg}`);
    return;
  }

  const c = existing || {
    domain: d,
    code: isNew ? nextCategoryCode(list, d) : "",
    name: "",
    name_en: "",
    pictogram_meta: [],
    visible: true,
  };

  const pgNames = (c.pictogram_meta || []).map((m) => m.name).join(", ") || "없음";
  const pictoStored = existing?.pictogram_meta || [];

  main.innerHTML = `
    <h2 class="page-title">${isNew ? "카테고리 등록" : "카테고리 수정"} · ${escapeHtml(domainLabel(d))}</h2>
    <p class="page-desc">공통관리 → 카테고리 관리 → ${escapeHtml(domainLabel(d))}</p>
    <div class="card facility-form">
      <label class="field"><span>구분</span>
        <input type="text" value="${escapeAttr(domainLabel(d))}" readonly style="background:#f5f5f5;" />
      </label>
      <label class="field"><span>카테고리코드</span>
        <input type="text" id="cat_code" value="${escapeAttr(c.code)}" readonly style="background:#f5f5f5;" />
      </label>
      <label class="field"><span>카테고리명</span>
        <input type="text" id="cat_name" value="${escapeAttr(c.name)}" placeholder="예: 수영장" />
      </label>
      <label class="field"><span>카테고리명(영문, 선택)</span>
        <input type="text" id="cat_name_en" value="${escapeAttr(c.name_en || "")}" placeholder="e.g. Pool" />
      </label>
      <label class="field"><span>픽토그램 이미지 (1장 권장)</span>
        <input type="file" id="cat_picto" accept="image/*" />
      </label>
      <p style="font-size:13px;color:var(--muted);">현재 저장된 메타: ${escapeHtml(pgNames)} (프로토타입은 미리보기용 Data URL도 함께 저장)</p>
      <label class="field"><span>노출</span>
        <select id="cat_vis">
          <option value="true" ${c.visible !== false ? "selected" : ""}>노출</option>
          <option value="false" ${c.visible === false ? "selected" : ""}>비노출</option>
        </select>
      </label>
      <div class="wizard-actions" style="justify-content:flex-start;padding:0;">
        <a href="#/categories/${seg}" class="btn">목록</a>
        <button type="button" class="btn btn-primary" id="cat_save">저장</button>
      </div>
      <p id="cat_err" class="error"></p>
    </div>
  `;

  document.getElementById("cat_save").addEventListener("click", async () => {
    const name = document.getElementById("cat_name").value.trim();
    const nameEn = document.getElementById("cat_name_en").value.trim();
    const err = document.getElementById("cat_err");
    err.textContent = "";
    if (!name) {
      err.textContent = "카테고리명을 입력하세요.";
      return;
    }
    const now = new Date().toISOString();
    const fileInput = document.getElementById("cat_picto").files?.[0];
    let pictogramMeta = pictoStored;
    if (fileInput) {
      try {
        pictogramMeta = [await buildImageMetaWithDataUrl(fileInput, CATEGORY_PICTOGRAM_MAX_MB)];
      } catch (e) {
        err.textContent = e?.message || "픽토그램 이미지 처리 중 오류가 발생했습니다.";
        return;
      }
    }
    const row = {
      id: existing?.id || uid(),
      domain: d,
      code: document.getElementById("cat_code").value.trim(),
      name,
      name_en: nameEn,
      pictogram_meta: pictogramMeta,
      visible: document.getElementById("cat_vis").value === "true",
      updatedAt: now,
    };
    let next;
    if (isNew) next = [...list, row];
    else next = list.map((x) => (x.id === row.id ? row : x));
    saveFacilityCategories(next);
    navigate(`categories/${seg}`);
  });
}

// --- Facilities (숙소 PLACE / 객실 ROOM 도메인 분리) ---

function facilityDomainSeg(domain) {
  return normalizeCategoryDomain(domain) === CATEGORY_DOMAIN.ROOM ? "room" : "place";
}

function renderFacilityList(main, domain = CATEGORY_DOMAIN.PLACE) {
  const cats = loadFacilityCategories();
  const dom = normalizeCategoryDomain(domain);
  const catIds = new Set(
    cats.filter((c) => normalizeCategoryDomain(c.domain) === dom).map((c) => c.id)
  );
  const catName = (id) => cats.find((c) => c.id === id)?.name || "-";
  const catCode = (id) => cats.find((c) => c.id === id)?.code || "-";

  const list = loadFacilities()
    .filter((f) => catIds.has(f.category_id))
    .slice()
    .sort((a, b) => {
      const ac = catCode(a.category_id).localeCompare(catCode(b.category_id));
      if (ac !== 0) return ac;
      return a.name.localeCompare(b.name, "ko");
    });

  const seg = facilityDomainSeg(dom);
  const title = dom === CATEGORY_DOMAIN.ROOM ? "객실시설관리" : "숙소시설관리";
  const emptyHint =
    dom === CATEGORY_DOMAIN.ROOM
      ? `「카테고리 관리 → 객실시설관리」에서 객실 도메인 카테고리를 등록한 뒤 시설을 추가하세요.`
      : `「카테고리 관리 → 숙소시설관리」에서 숙소 도메인 카테고리를 등록한 뒤 시설을 추가하세요.`;

  const rows = list
    .map(
      (f) => `
      <tr>
        <td>${escapeHtml(f.code)}</td>
        <td>${escapeHtml(f.name)}</td>
        <td>${escapeHtml(catCode(f.category_id))}</td>
        <td>${escapeHtml(catName(f.category_id))}</td>
        <td>${f.visible === false ? "비노출" : "노출"}</td>
        <td>${formatDate(f.updatedAt)}</td>
        <td>
          <button type="button" class="btn btn-ghost js-fedit" data-id="${f.id}">수정</button>
          <button type="button" class="btn btn-ghost js-fdel" data-id="${f.id}">삭제</button>
        </td>
      </tr>`
    )
    .join("");

  main.innerHTML = `
    <h2 class="page-title">${title}</h2>
    <p class="page-desc">${dom === CATEGORY_DOMAIN.ROOM ? "객실" : "숙소"} 도메인 카테고리에 속한 시설만 표시합니다. 저장소: <code>${STORAGE_FACILITIES}</code></p>
    <div class="card">
      <div class="toolbar">
        <a href="#/facilities/${seg}/new" class="btn btn-primary">시설 등록</a>
        <span style="color:var(--muted);font-size:13px;"><code>${STORAGE_FACILITIES}</code></span>
      </div>
      ${
        list.length === 0
          ? `<div class="empty"><strong>등록된 시설이 없습니다.</strong> ${emptyHint}</div>`
          : `<table>
        <thead><tr><th>시설코드</th><th>시설명</th><th>카테고리코드</th><th>카테고리명</th><th>노출</th><th>수정일시</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`
      }
    </div>
  `;

  main.querySelectorAll(".js-fedit").forEach((b) =>
    b.addEventListener("click", () => navigate(`facilities/${seg}/edit/` + b.getAttribute("data-id")))
  );
  main.querySelectorAll(".js-fdel").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.getAttribute("data-id");
      if (!confirm("삭제할까요?")) return;
      const next = loadFacilities().filter((x) => x.id !== id);
      saveFacilities(next);
      route();
    })
  );
}

function renderFacilityForm(main) {
  const { parts } = parseHash();
  if (parts[0] !== "facilities" || (parts[1] !== "place" && parts[1] !== "room")) {
    navigate("facilities/place");
    return;
  }
  const seg = parts[1];
  const domain = parts[1] === "room" ? CATEGORY_DOMAIN.ROOM : CATEGORY_DOMAIN.PLACE;
  const isNew = parts[2] === "new";
  const editId = parts[2] === "edit" && parts[3] ? parts[3] : null;

  const list = loadFacilities();
  const categories = (
    domain === CATEGORY_DOMAIN.ROOM ? categoriesForRoomFacilities() : categoriesForPlaceFacilities()
  )
    .filter((c) => c.visible !== false)
    .sort((a, b) => a.code.localeCompare(b.code));
  const existing = editId ? list.find((x) => x.id === editId) : null;

  const defaultCat = categories[0]?.id || "";
  const f = existing || {
    code: "",
    name: "",
    name_en: "",
    category_id: defaultCat,
    visible: true,
  };

  const catOpts = categories
    .map(
      (c) =>
        `<option value="${c.id}" ${f.category_id === c.id ? "selected" : ""}>${escapeHtml(c.code)} · ${escapeHtml(c.name)}</option>`
    )
    .join("");

  const scopeTitle = domain === CATEGORY_DOMAIN.ROOM ? "객실시설관리" : "숙소시설관리";

  main.innerHTML = `
    <h2 class="page-title">${isNew ? "시설 등록" : "시설 수정"}</h2>
    <p class="page-desc">공통관리 &gt; 시설 관리 &gt; ${escapeHtml(scopeTitle)}</p>
    <div class="card facility-form">
      <label class="field"><span>소속 카테고리</span>
        <select id="fc_cat_id">${catOpts || '<option value="">카테고리를 먼저 등록하세요</option>'}</select>
      </label>
      <label class="field"><span>시설코드</span>
        <input type="text" id="fc_code" value="${escapeAttr(f.code)}" ${existing ? "readonly" : ""} placeholder="예: POOL_IN" />
      </label>
      <label class="field"><span>시설명</span>
        <input type="text" id="fc_name" value="${escapeAttr(f.name)}" />
      </label>
      <label class="field"><span>시설명(영문, 선택)</span>
        <input type="text" id="fc_name_en" value="${escapeAttr(f.name_en || "")}" />
      </label>
      <label class="field"><span>노출</span>
        <select id="fc_vis">
          <option value="true" ${f.visible !== false ? "selected" : ""}>노출</option>
          <option value="false" ${f.visible === false ? "selected" : ""}>비노출</option>
        </select>
      </label>
      <div class="wizard-actions" style="justify-content:flex-start;padding:0;">
        <a href="#/facilities/${seg}" class="btn">목록</a>
        <button type="button" class="btn btn-primary" id="fc_save">저장</button>
      </div>
      <p id="fc_err" class="error"></p>
    </div>
  `;

  document.getElementById("fc_save").addEventListener("click", () => {
    const category_id = document.getElementById("fc_cat_id").value;
    const code = document.getElementById("fc_code").value.trim();
    const name = document.getElementById("fc_name").value.trim();
    const name_en = document.getElementById("fc_name_en").value.trim();
    const err = document.getElementById("fc_err");
    err.textContent = "";
    if (!category_id) {
      err.textContent = "카테고리를 선택하세요.";
      return;
    }
    const catRow = loadFacilityCategories().find((c) => c.id === category_id);
    if (
      catRow &&
      normalizeCategoryDomain(catRow.domain) !== normalizeCategoryDomain(domain)
    ) {
      err.textContent = "선택한 카테고리가 이 화면의 도메인(숙소/객실)과 맞지 않습니다.";
      return;
    }
    if (!code || !name) {
      err.textContent = "시설코드, 시설명은 필수입니다.";
      return;
    }
    if (isNew && list.some((x) => x.code === code)) {
      err.textContent = "이미 같은 시설코드가 있습니다.";
      return;
    }
    const now = new Date().toISOString();
    const row = {
      id: existing?.id || uid(),
      code,
      name,
      name_en,
      category_id,
      visible: document.getElementById("fc_vis").value === "true",
      updatedAt: now,
    };
    let next;
    if (isNew) next = [...list, row];
    else
      next = list.map((x) => {
        if (x.id !== row.id) return x;
        const merged = { ...x, ...row };
        delete merged.sortOrder;
        return merged;
      });
    saveFacilities(next);
    navigate(`facilities/${seg}`);
  });
}

function selectRangeOptions(min, max, selected) {
  let html = "";
  for (let i = min; i <= max; i++) {
    html += `<option value="${i}" ${Number(selected) === i ? "selected" : ""}>${i}</option>`;
  }
  return html;
}

function renderRoomMastersPage(main, tab) {
  ensureRoomMasters();
  const t = tab === "beds" ? "beds" : "types"; // v0.5: 객실특징(traits) 탭 제거 — 객실/객실유형에서 특징 미사용
  const tabs = [
    { id: "types", label: "객실유형", href: "#/room-masters/types" },
    { id: "beds", label: "침대유형", href: "#/room-masters/beds" },
  ];
  const tabPills = tabs
    .map(
      (x) =>
        `<a class="room-master-tab ${t === x.id ? "active" : ""}" href="${x.href}">${escapeHtml(x.label)}</a>`
    )
    .join("");

  let list = [];
  let title = "";
  let storageHint = "";
  if (t === "types") {
    list = loadRoomTypes();
    title = "객실유형";
    storageHint = STORAGE_ROOM_TYPES;
  } else if (t === "traits") {
    list = loadRoomTraits();
    title = "객실특징";
    storageHint = STORAGE_ROOM_TRAITS;
  } else {
    list = loadBedTypes();
    title = "침대유형";
    storageHint = STORAGE_BED_TYPES;
  }

  const rows = list
    .slice()
    .sort((a, b) => String(a.code || "").localeCompare(String(b.code || "")))
    .map(
      (row) => `
      <tr>
        <td>${escapeHtml(row.code)}</td>
        <td>${escapeHtml(row.name)}</td>
        <td>${row.visible !== false ? "노출" : "비노출"}</td>
        <td>${formatDate(row.updatedAt)}</td>
        <td>
          <button type="button" class="btn btn-ghost js-rm-edit" data-id="${escapeAttr(row.id)}">수정</button>
          <button type="button" class="btn btn-ghost js-rm-del" data-id="${escapeAttr(row.id)}">삭제</button>
        </td>
      </tr>`
    )
    .join("");

  main.innerHTML = `
    <h2 class="page-title">객실유형관리</h2>
    <p class="page-desc">객실등록 화면에서 사용하는 마스터 태그입니다. 저장소: <code>${escapeHtml(storageHint)}</code></p>
    <div class="room-master-tabs">${tabPills}</div>
    <div class="card">
      <h3 style="margin-top:0">${escapeHtml(title)}</h3>
      <div class="toolbar">
        <input type="text" id="rm_new_name" class="rm-inline-input" placeholder="명칭 입력 후 추가" />
        <button type="button" class="btn btn-primary" id="rm_add">추가</button>
      </div>
      ${
        list.length === 0
          ? `<div class="empty">항목이 없습니다.</div>`
          : `<table>
        <thead><tr><th>코드</th><th>명칭</th><th>노출</th><th>수정일시</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`
      }
      <p id="rm_err" class="error"></p>
    </div>
  `;

  document.getElementById("rm_add").addEventListener("click", () => {
    const name = document.getElementById("rm_new_name").value.trim();
    const err = document.getElementById("rm_err");
    err.textContent = "";
    if (!name) {
      err.textContent = "명칭을 입력하세요.";
      return;
    }
    const now = new Date().toISOString();
    if (t === "types") {
      const list2 = loadRoomTypes();
      list2.push({ id: uid(), code: nextRoomTypeCode(list2), name, visible: true, updatedAt: now });
      saveRoomTypes(list2);
    } else if (t === "traits") {
      const list2 = loadRoomTraits();
      list2.push({ id: uid(), code: nextRoomTraitCode(list2), name, visible: true, updatedAt: now });
      saveRoomTraits(list2);
    } else {
      const list2 = loadBedTypes();
      list2.push({ id: uid(), code: nextBedTypeCode(list2), name, visible: true, updatedAt: now });
      saveBedTypes(list2);
    }
    document.getElementById("rm_new_name").value = "";
    renderRoomMastersPage(main, t);
  });

  main.querySelectorAll(".js-rm-edit").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      let list2;
      let saver;
      if (t === "types") {
        list2 = loadRoomTypes();
        saver = saveRoomTypes;
      } else if (t === "traits") {
        list2 = loadRoomTraits();
        saver = saveRoomTraits;
      } else {
        list2 = loadBedTypes();
        saver = saveBedTypes;
      }
      const row = list2.find((x) => x.id === id);
      if (!row) return;
      const nv = prompt("명칭 수정", row.name);
      if (nv === null) return;
      const name = nv.trim();
      if (!name) return;
      row.name = name;
      row.updatedAt = new Date().toISOString();
      saver(list2);
      renderRoomMastersPage(main, t);
    });
  });

  main.querySelectorAll(".js-rm-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (!confirm("삭제할까요? 객실에서 참조 중이면 오류가 날 수 있습니다.")) return;
      if (t === "types") saveRoomTypes(loadRoomTypes().filter((x) => x.id !== id));
      else if (t === "traits") saveRoomTraits(loadRoomTraits().filter((x) => x.id !== id));
      else saveBedTypes(loadBedTypes().filter((x) => x.id !== id));
      renderRoomMastersPage(main, t);
    });
  });
}

let _mxFrom = "", _mxTo = ""; // 상품 목록 일별 마진 엑셀 기간
let _roomPlaceSel = null; // 객실 목록 숙소 선택(여러 개) — null = 전체 (11-27 개발환경 A-085)
function renderRoomList(main, placeFilterId) {
  ensureRoomMasters();
  const rooms = loadRooms();
  const places = loadPlaces();
  const products = loadProducts();
  const roomProductCount = productCountByRoomId(products); // 숨김(HIDE) 상품 포함
  const placeById = new Map(places.map((p) => [p.id, p]));
  if (placeFilterId) _roomPlaceSel = [placeFilterId]; // 예전 링크(#/rooms/place/ID) 호환
  const sel = new Set(_roomPlaceSel || places.map((p) => p.id));
  const filtered = rooms.filter((r) => sel.has(r.place_id));
  const placeChips = places.map((p) => `<label class="pl-chip ${sel.has(p.id) ? "on" : ""}"><input type="checkbox" class="js-rpl-chk" value="${escapeAttr(p.id)}" ${sel.has(p.id) ? "checked" : ""}/>${escapeHtml(p.place_name)}</label>`).join("");

  const rows = filtered
    .slice()
    .sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""))
    .map((r, i) => {
      const pl = placeById.get(r.place_id);
      const nProd = roomProductCount.get(r.id) || 0;
      return `
      <tr>
        <td>${i + 1}</td>
        <td>${pl ? escapeHtml(pl.place_name) : "?"}</td>
        <td>${r.rm_typ_cd ? `<span class="badge" style="background:#eef;color:#4457c7">${escapeHtml(r.rm_typ_cd)}</span>` : "-"}</td>
        <td>${escapeHtml(r.room_name || "-")}<br><span style="font-size:11px;color:#888">· ${escapeHtml(r.room_code || "-")}</span></td>
        <td>기준 ${escapeHtml(String(r.standard_occupancy ?? "-"))} / 최대 ${escapeHtml(String(r.max_occupancy ?? "-"))}</td>
        <td><span class="badge ${r.visibility === "HIDE" ? "off" : "on"}">${visibilityLabel(r.visibility)}</span></td>
        <td><a class="btn btn-ghost" href="#/products/room/${escapeAttr(r.id)}" title="이 객실의 상품만 보기 (숨김 상품 포함)">${nProd}</a></td>
        <td>${formatDate(r.updated_at)}</td>
        <td><button type="button" class="btn btn-ghost js-room-edit" data-id="${escapeAttr(r.id)}">수정</button></td>
      </tr>`;
    })
    .join("");
  const untranslatedRooms = filtered.filter((r) => !r.room_name_en && r.room_name).length;

  main.innerHTML = `
    <h2 class="page-title">객실관리</h2>
    <p class="page-desc">[PMS 객실 동기화]가 객실을 만들고, 연결 상품과 재고·요금까지 함께 갱신합니다. [수정]은 기본정보 · 재고·요금 탭을 엽니다. 동기화 뒤 이미지 · 한국어 이름 · 설명 등은 여기서 편집합니다.<br>상품 수는 숨김(HIDE) 상품을 포함합니다 · 숫자를 누르면 그 객실의 상품만 봅니다. 재고·입금가는 같은 RM_TYP_CD 객실끼리 공유합니다.</p>
    <div class="card pl-search">
      <div class="pl-search-row">
        <span class="pl-search-k">Places</span>
        <div class="pl-chips">${placeChips}</div>
        <span style="display:flex;gap:6px;margin-left:auto"><button type="button" class="btn btn-sm" id="rpl_all">전체 선택</button><button type="button" class="btn btn-sm" id="rpl_clear">해제</button></span>
      </div>
    </div>
    <div class="card">
      <div class="toolbar room-list-toolbar" style="justify-content:space-between">
        <span style="font-size:13px;color:#555">객실 <b>${filtered.length}</b>개 / 전체 ${rooms.length}개</span>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-primary js-pms-room-sync">PMS 객실 동기화</button>
          <button type="button" class="btn js-ai-room-translate"${untranslatedRooms ? "" : " disabled"}>누락된 필드 AI 번역${untranslatedRooms ? ` (${untranslatedRooms})` : ""}</button>
        </div>
      </div>
      ${
        filtered.length === 0
          ? `<div class="empty"><strong>동기화된 객실이 없습니다.</strong> 상단 <strong>[PMS 객실 동기화]</strong> 버튼을 눌러 PMS에서 객실을 불러오세요. (숙소를 먼저 동기화해야 합니다 · 최초 1회 필수)</div>`
          : `<div class="room-list-table-wrap">
      <table class="room-list-table">
        <thead><tr>
          <th>No.</th><th>숙소</th><th>PMS 객실타입코드</th><th>객실명 · 객실코드</th><th>Base / Max</th>
          <th>노출 여부</th><th>연결 상품</th><th>수정일시</th><th>수정</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`
      }
    </div>
  `;

  const rerenderSel = (ids) => { _roomPlaceSel = ids; if (placeFilterId) navigate("rooms"); else renderRoomList(main, null); };
  main.querySelectorAll(".js-rpl-chk").forEach((c) => c.addEventListener("change", () => rerenderSel([...main.querySelectorAll(".js-rpl-chk")].filter((x) => x.checked).map((x) => x.value))));
  document.getElementById("rpl_all")?.addEventListener("click", () => rerenderSel(null));
  document.getElementById("rpl_clear")?.addEventListener("click", () => rerenderSel([]));

  const roomSyncBtn = main.querySelector(".js-pms-room-sync");
  if (roomSyncBtn) {
    roomSyncBtn.addEventListener("click", () => {
      if (loadPlaces().length === 0) {
        alert("먼저 숙소관리에서 [PMS 동기화]로 숙소를 불러오세요.");
        return;
      }
      if (!confirm("PMS에서 객실 · 연결 상품 · 재고·요금을 한 번에 동기화합니다.\nRM_TYP_CD·객실명·인원 등 PMS 수신 항목과 날짜별 재고·요금이 갱신되고, 관리자 보완 항목(이름·이미지·시설·침대구성 등)은 유지됩니다. 패키지·수기 상품은 그대로 둡니다.\n(프로토타입은 선택과 관계없이 전체 숙소를 갱신합니다)\n진행할까요?")) return;
      const n = syncPmsRooms();
      const np = syncPmsProducts(); // 11-27 개발환경 기준(A-086): 객실 + 연결 상품 + 재고·요금 한 번에
      syncPmsRoomInventory();
      alert(`PMS 객실 동기화 완료 — 객실 ${n}건 · 룸온리 상품 ${np}건 · 재고·요금 반영되었습니다.`);
      renderRoomList(main, placeFilterId);
    });
  }

  const invSyncBtn = main.querySelector(".js-pms-inv-sync");
  if (invSyncBtn) {
    invSyncBtn.addEventListener("click", () => {
      if (loadRooms().length === 0) {
        alert("먼저 [PMS 객실 동기화]로 객실을 불러오세요.");
        return;
      }
      if (!confirm("PMS에서 재고·요금을 동기화합니다. (객실 정보 동기화와 별개)\n2026-07-01 ~ 08-31 날짜별 재고·요금이 채워집니다.\n진행할까요?")) return;
      const n = syncPmsRoomInventory();
      alert(`재고·요금 동기화 완료 — 객실 ${n}건에 7/1~8/31 인벤토리(재고 30)가 반영되었습니다.`);
      renderRoomList(main, placeFilterId);
    });
  }

  const aiRoomBtn = main.querySelector(".js-ai-room-translate");
  if (aiRoomBtn) {
    aiRoomBtn.addEventListener("click", () => {
      const n = aiTranslateRoomNames();
      alert(n ? `AI 번역 완료 — 객실 영문명 ${n}건 자동 입력되었습니다. (더미)` : "번역할 미입력 영문명이 없습니다.");
      renderRoomList(main, placeFilterId);
    });
  }

  main.querySelectorAll(".js-room-edit").forEach((btn) => {
    btn.addEventListener("click", () => navigate(`rooms/edit/${btn.getAttribute("data-id")}`));
  });
}

function normalizeRoomBedRows(existing) {
  if (Array.isArray(existing?.bed_rows) && existing.bed_rows.length) {
    return existing.bed_rows.map((r) => ({
      bed_type_id: r.bed_type_id,
      count: Math.max(1, parseInt(r.count, 10) || 1),
    }));
  }
  return [];
}

/** 객실크기(㎡): 숫자와 소수점 한 개만 허용 */
function sanitizeRoomSizeSqmInput(raw) {
  let s = String(raw ?? "").replace(/[^\d.]/g, "");
  const dot = s.indexOf(".");
  if (dot >= 0) {
    s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, "");
  }
  return s;
}

function renderRoomForm(main, editId, presetPlaceId) {
  ensureRoomMasters();
  ensureFacilityStores();

  const masters = {
    roomTypes: loadRoomTypes().filter((x) => x.visible !== false),
    traits: loadRoomTraits().filter((x) => x.visible !== false),
    bedTypes: loadBedTypes().filter((x) => x.visible !== false),
  };

  const places = loadPlaces();
  const allRooms = loadRooms();
  const existing = editId ? allRooms.find((r) => r.id === editId) : null;
  const isEdit = !!existing;

  const state = {
    id: existing?.id || uid(),
    place_id: existing?.place_id || presetPlaceId || places[0]?.id || "",
    room_code: existing?.room_code || (isEdit ? "" : nextRoomCode(allRooms)),
    room_type_id: existing?.room_type_id || "",
    rm_typ_cd: existing?.rm_typ_cd || "",
    bed_rows: normalizeRoomBedRows(existing),
    standard_occupancy: existing?.standard_occupancy ?? 2,
    max_occupancy: existing?.max_occupancy ?? 4,
    facility_ids: Array.isArray(existing?.facility_ids) ? [...existing.facility_ids] : [],
    featured_facility_ids: normalizeFeaturedFacilityIds(
      existing?.featured_facility_ids,
      existing?.facility_ids || []
    ),
    pickerCategoryId: "",
    room_size_sqm: existing?.room_size_sqm ?? "",
    ...(() => { const o = {}; [...ROOM_ML_TEXT, ...ROOM_ML_RICH].forEach((b) => ML_LANGS.forEach(([suf]) => { o[b + suf] = existing?.[b + suf] || ""; })); return o; })(),
    check_in_time: existing?.check_in_time || places.find((p) => p.id === (existing?.place_id || presetPlaceId))?.check_in_time || "15:00",
    check_out_time: existing?.check_out_time || places.find((p) => p.id === (existing?.place_id || presetPlaceId))?.check_out_time || "11:00",
    translate_overwrite: false,
    description_en: existing?.description_en || "",
    description_zh: existing?.description_zh || "",
    policy_html_en: existing?.policy_html_en || "",
    policy_html_zh: existing?.policy_html_zh || "",
    guide_html_en: existing?.guide_html_en || "",
    guide_html_zh: existing?.guide_html_zh || "",
    visibility: existing?.visibility === "HIDE" ? "HIDE" : "SHOW",
    image_meta: Array.isArray(existing?.image_meta) ? [...existing.image_meta] : [],
    image_storage_warning: "",
    rfTab: "basic",
    invPage: 0, // 재고·요금 50일 단위 (A-139)
    invDraft: {}, // 판매 ON/OFF 바꾼 날짜 { date: closed } — [저장] 전까지 초안 (A-131)
  };

  const roomCats = categoriesForRoomFacilities()
    .filter((c) => c.visible !== false)
    .slice()
    .sort((a, b) => a.code.localeCompare(b.code));
  if (!state.pickerCategoryId && roomCats[0]) state.pickerCategoryId = roomCats[0].id;

  function syncBedCountsFromDom() {
    // 침대 행 = 드롭다운 + 개수 (11-27 개발환경 A-096)
    document.querySelectorAll(".js-bed-sel").forEach((sel) => {
      const i = parseInt(sel.getAttribute("data-i"), 10);
      if (state.bed_rows[i]) state.bed_rows[i].bed_type_id = sel.value;
    });
    document.querySelectorAll(".js-bed-count").forEach((inp) => {
      const i = parseInt(inp.getAttribute("data-i"), 10);
      if (state.bed_rows[i]) state.bed_rows[i].count = Math.max(1, parseInt(inp.value, 10) || 1);
    });
  }

  function applyRoomFacilityPickerFromDom() {
    const catId = state.pickerCategoryId;
    if (!catId) return { ok: true };
    const inCat = loadFacilities()
      .filter((f) => f.category_id === catId)
      .map((f) => f.id);
    const listEl = document.getElementById("room_fac_right_list");
    if (!listEl) return { ok: true };
    const applyIds = [];
    const featIds = [];
    listEl.querySelectorAll(".fac-picker-row").forEach((row) => {
      const id = row.getAttribute("data-fac-id");
      if (!id || !inCat.includes(id)) return;
      const applyCb = row.querySelector(".js-fac-apply");
      const featCb = row.querySelector(".js-fac-featured");
      if (applyCb?.checked) applyIds.push(id);
      if (applyCb?.checked && featCb?.checked && !featCb.disabled) featIds.push(id);
    });
    const rest = state.facility_ids.filter((id) => !inCat.includes(id));
    const nextFac = [...new Set([...rest, ...applyIds])];
    const restFeat = state.featured_facility_ids.filter((id) => !inCat.includes(id));
    const mergedFeat = [...new Set([...restFeat, ...featIds])].filter((id) => nextFac.includes(id));
    if (mergedFeat.length > 10) {
      return {
        ok: false,
        msg: `대표 객실시설 노출은 최대 10개까지입니다. (현재 적용 결과 ${mergedFeat.length}개)`,
      };
    }
    state.facility_ids = nextFac;
    state.featured_facility_ids = mergedFeat;
    return { ok: true };
  }

  function roomFacilityChipsHtml() {
    const cats = roomCats;
    const facs = loadFacilities();
    const parts = state.facility_ids
      .map((id) => {
        const f = facs.find((x) => x.id === id);
        if (!f) return "";
        const c = cats.find((x) => x.id === f.category_id);
        const cname = c ? c.name : "?";
        const feat = state.featured_facility_ids.includes(id);
        const badge = feat ? `<span class="facility-chip-badge" aria-hidden="true">대표</span>` : "";
        return `<span class="facility-chip${feat ? " facility-chip--featured" : ""}">${badge}<span class="facility-chip-text">${escapeHtml(cname)} : ${escapeHtml(f.name)}</span>
      <button type="button" class="facility-chip-x js-room-chip-remove" data-fac-id="${escapeAttr(id)}" aria-label="삭제">×</button></span>`;
      })
      .filter(Boolean);
    return parts.length
      ? `<div class="facility-chips">${parts.join("")}</div>`
      : `<p style="color:var(--muted);font-size:14px;margin:0 0 16px;">선택된 객실 시설이 없습니다. 카테고리를 바꾸거나 저장하면 현재 카테고리 선택이 자동 반영됩니다.</p>`;
  }

  function persistFromDom() {
    state.image_meta = imgUrlRead("rf_img", state.image_meta || []);
    state.place_id = document.getElementById("rf_place")?.value || "";
    mlRead("rf_", [...ROOM_ML_TEXT, ...ROOM_ML_RICH], state);
    state.check_in_time = document.getElementById("rf_ci")?.value || state.check_in_time;
    state.check_out_time = document.getElementById("rf_co")?.value || state.check_out_time;
    state.standard_occupancy = parseInt(document.getElementById("rf_std_occ")?.value, 10) || 1;
    state.max_occupancy = parseInt(document.getElementById("rf_max_occ")?.value, 10) || 1;
    state.room_size_sqm = sanitizeRoomSizeSqmInput(document.getElementById("rf_size")?.value ?? "");
    state.visibility = document.getElementById("rf_vis")?.value || "SHOW";
    syncBedCountsFromDom();
  }

  function validateRoom(st) {
    if (!st.place_id) return "숙소를 선택하세요.";
    if (!st.room_type_id) return "객실유형을 선택하세요.";
    st.bed_rows = st.bed_rows.filter((br) => br.bed_type_id); // 고르지 않은 빈 행은 버림
    for (const br of st.bed_rows) {
      if (!br.count || br.count < 1) return "침대 개수는 각 1 이상이어야 합니다.";
    }
    if (!String(st.room_name || "").trim()) return "객실명(KO)을 입력하세요.";
    if (!String(st.room_name_en || "").trim()) return "객실명(EN)은 필수입니다. 하단 [한 번에 번역]으로 채울 수 있습니다.";
    if (st.max_occupancy < st.standard_occupancy) return "최대인원은 기준인원 이상이어야 합니다.";
    const sz = String(sanitizeRoomSizeSqmInput(st.room_size_sqm || "")).trim();
    if (sz && Number.isNaN(Number(sz))) return "객실크기는 숫자만 입력하세요.";
    return "";
  }

  function render() {
    const placeOpts = places
      .map((p) => `<option value="${escapeAttr(p.id)}" ${state.place_id === p.id ? "selected" : ""}>${escapeHtml(p.place_code)} · ${escapeHtml(p.place_name)}</option>`)
      .join("");

    const rtPills = masters.roomTypes
      .map(
        (x) =>
          `<button type="button" class="tag-pill ${state.room_type_id === x.id ? "active" : ""} js-rt" data-id="${escapeAttr(x.id)}">${escapeHtml(x.name)}</button>`
      )
      .join("");

    const bedOpts = (sel) => `<option value="">선택</option>` + loadBedTypes().filter((x) => x.visible !== false || x.id === sel).map((x) => `<option value="${escapeAttr(x.id)}" ${x.id === sel ? "selected" : ""}>${escapeHtml(x.name)}${x.visible === false ? " (비활성)" : ""}</option>`).join("");
    const bedRowsHtml = state.bed_rows.map((row, i) => `<div class="bed-row"><select class="js-bed-sel" data-i="${i}">${bedOpts(row.bed_type_id)}</select><input type="number" class="js-bed-count" data-i="${i}" min="1" step="1" value="${escapeAttr(String(row.count))}" /><button type="button" class="img-url-del js-bed-del" data-i="${i}" aria-label="삭제">✕</button></div>`).join("");
    const bp = bedLinePreview(state.bed_rows, loadBedTypes());

    const catButtons = roomCats
      .map(
        (c) =>
          `<button type="button" class="facility-cat-btn js-room-pick-cat ${state.pickerCategoryId === c.id ? "active" : ""}" data-cat-id="${c.id}">${escapeHtml(c.name)} <small style="opacity:.85">${escapeHtml(c.code)}</small></button>`
      )
      .join("");

    const facs = loadFacilities().filter((f) => f.visible !== false);
    const nFeatured = state.featured_facility_ids.length;
    const maxFeatured = nFeatured >= 10;
    const catFacs = facs
      .filter((f) => f.category_id === state.pickerCategoryId)
      .slice()
      .sort((a, b) => a.name.localeCompare(b.name, "ko"));
    const rightItems = catFacs
      .map((f) => {
        const applied = state.facility_ids.includes(f.id);
        const feat = state.featured_facility_ids.includes(f.id);
        const featDisabled = !applied || (maxFeatured && !feat);
        return `<div class="fac-picker-row" data-fac-id="${escapeAttr(f.id)}">
            <label class="fac-picker-apply">
              <input type="checkbox" class="js-fac-apply" value="${escapeAttr(f.id)}" ${applied ? "checked" : ""} />
              <span>${escapeHtml(f.name)} <small style="color:var(--muted)">(${escapeHtml(f.code)})</small></span>
            </label>
            <label class="fac-picker-feat"${featDisabled ? ' title="적용된 시설만 대표 지정 · 최대 10개"' : ""}>
              <input type="checkbox" class="js-fac-featured" value="${escapeAttr(f.id)}" ${feat ? "checked" : ""} ${
          featDisabled ? "disabled" : ""
        } />
              <span class="fac-picker-feat-label">대표</span>
            </label>
          </div>`;
      })
      .join("");

    main.innerHTML = `
      <div class="page-back-row"><a href="#/rooms" class="btn">‹ Back</a></div>
      <h2 class="page-title">${isEdit ? "객실 수정" : "객실 등록"}</h2>
      <p class="page-desc">숙소에 종속된 객실입니다. 객실코드는 PMS 동기화로 정해지며 목록에서 확인합니다.</p>

      <div class="pf-form-tabs" role="tablist" aria-label="객실 수정 탭">
        <button type="button" role="tab" class="pf-tab ${state.rfTab === "basic" ? "is-active" : ""}" id="rf_tab_basic">기본정보</button>
        <button type="button" role="tab" class="pf-tab ${state.rfTab === "inv" ? "is-active" : ""}" id="rf_tab_inv">재고·요금</button>
      </div>

      <div id="rf_panel_basic" style="display:${state.rfTab === "basic" ? "block" : "none"}">
      <div class="card">
        <h3 class="section-title">기본 정보</h3>
        <div class="form-grid">
          <label class="field"><span>숙소 <b style="color:#dc2626">*</b></span>
            <select id="rf_place" ${isEdit ? 'disabled title="등록한 객실의 숙소는 바꿀 수 없습니다"' : ""}>${placeOpts || '<option value="">숙소를 먼저 등록하세요</option>'}</select>
          </label>
          <label class="field"><span>PMS 객실타입코드 (RM_TYP_CD)</span>
            <input type="text" id="rf_rm_typ_cd" value="${escapeAttr(state.rm_typ_cd || "")}" readonly placeholder="PMS 동기화 시 자동" style="background:#f5f5f5;color:#555" />
          </label>
          <label class="field"><span>운영</span>
            <select id="rf_vis">
              <option value="SHOW" ${state.visibility === "SHOW" ? "selected" : ""}>노출</option>
              <option value="HIDE" ${state.visibility === "HIDE" ? "selected" : ""}>비노출</option>
            </select>
          </label>
        </div>
        <div class="tag-section"><strong>객실유형 <b style="color:#dc2626">*</b> <span class="muted" style="font-weight:400">(1개)</span></strong><div class="tag-pool">${rtPills || "<span class='muted'>마스터 없음</span>"}</div></div>
        <div class="tag-section"><strong>침대유형 (Bed Type)</strong>
          <div id="rf_bed_rows">${bedRowsHtml || "<p class='muted small' style='margin:4px 0'>침대가 없습니다. [+ 침대유형]으로 추가하세요.</p>"}</div>
          <button type="button" class="btn btn-sm" id="rf_bed_add">+ 침대유형</button>
          <p class="field-hint" style="margin:4px 0 0">비활성 침대유형도 이미 골라 둔 값이면 그대로 남아 저장이 막히지 않습니다.</p>
        </div>
        ${bp ? `<div class="bed-preview"><div class="bed-preview-h">C-SIDE BED LINE PREVIEW <span class="muted">(예시 표기 · 글로서리 확정 전)</span></div><div>KO · ${escapeHtml(bp.ko)}</div><div>EN · ${escapeHtml(bp.en)}</div><div>ZH · ${escapeHtml(bp.zh)}</div><div>zh-hant · ${escapeHtml(bp.zh_hant)}</div></div>` : ""}
        ${mlTextHtml("rf_", "room_name", "객실명 (Room Name)", state, { req: true, enReq: true })}
        <div class="form-grid" style="margin-top:8px">
          <label class="field"><span>체크인</span><input type="time" id="rf_ci" value="${escapeAttr(state.check_in_time)}" /></label>
          <label class="field"><span>체크아웃</span><input type="time" id="rf_co" value="${escapeAttr(state.check_out_time)}" /></label>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">인원 · 크기</h3>
        <div class="form-grid">
          <label class="field"><span>기준인원 (검색 기준)</span>
            <select id="rf_std_occ">${selectRangeOptions(1, 30, state.standard_occupancy)}</select>
          </label>
          <label class="field"><span>최대인원 (추가 요금 안내용)</span>
            <select id="rf_max_occ">${selectRangeOptions(1, 30, state.max_occupancy)}</select>
          </label>
          <label class="field"><span>객실크기 (㎡)</span>
            <input type="text" id="rf_size" class="js-room-size-sqm" inputmode="decimal" autocomplete="off" placeholder="숫자만 (소수점 허용)" value="${escapeAttr(
              state.room_size_sqm === undefined || state.room_size_sqm === null
                ? ""
                : String(sanitizeRoomSizeSqmInput(state.room_size_sqm))
            )}" />
          </label>
        </div>
      </div>

      <div class="card">
        <h3 class="section-title">객실 설명 (Room Description)</h3>
        <div class="notice ml-notice" style="margin:0 0 6px">한국어가 원본입니다. 영어 · 간체 · 번체는 하단 <b>[한 번에 번역]</b>으로 채웁니다. 영어는 필수 번역 대상입니다.</div>
        ${mlRichHtml("rf_", "description", "", state, 120)}
      </div>

      <div class="card">
        <h3 class="section-title">객실 이미지 (Image URLs)</h3>
        ${imgUrlListHtml("rf_img", state.image_meta)}
        ${state.image_storage_warning ? `<p class="field-warn">${escapeHtml(state.image_storage_warning)}</p>` : ""}
      </div>

      <div class="card">
        <div class="facility-step-banner">
          <span class="facility-step-banner-stat">대표 객실시설 <strong>${nFeatured}</strong> / 10</span>
          <span class="facility-step-banner-hint">객실 시설 카테고리(구분: 객실) 아래 시설을 선택합니다. 카테고리 전환·저장 시 선택이 자동 반영됩니다. 「카테고리 관리 → 객실」에서 카테고리를 먼저 등록하세요.</span>
        </div>
        <div class="facility-picker">
          <div class="facility-picker-col">
            <h4>카테고리</h4>
            <div class="facility-cat-list">${catButtons || "<p class='muted'>객실 도메인 카테고리가 없습니다.</p>"}</div>
          </div>
          <div class="facility-picker-col">
            <h4>객실 시설 선택</h4>
            ${
              catFacs.length
                ? `<div class="fac-picker-head"><span>적용</span><span>대표</span></div><div id="room_fac_right_list">${rightItems}</div>`
                : "<p class='muted'>이 카테고리에 시설이 없습니다.</p>"
            }
          </div>
        </div>
        <hr style="border:0;border-top:1px solid var(--border);margin:16px 0;" />
        <h4 style="margin:0 0 10px;">적용된 객실 시설</h4>
        ${roomFacilityChipsHtml()}
      </div>

      <div class="card">
        <h3 class="section-title">객실 안내 (Room Guide)</h3>
        ${mlRichHtml("rf_", "guide_html", "", state, 120)}
      </div>
      <div class="card">
        <h3 class="section-title">객실 정책 (Room Policy)</h3>
        ${mlRichHtml("rf_", "policy_html", "", state, 120)}
      </div>

      <div class="wizard-actions wizard-actions--sticky">
        <label class="pf-radio" style="font-size:12px"><input type="checkbox" id="rf_tr_overwrite" ${state.translate_overwrite ? "checked" : ""}/> 기존 번역 덮어쓰기</label>
        <div class="wizard-actions-trailing">
          <a href="#/rooms" class="btn">취소</a>
          <button type="button" class="btn" id="rf_translate">한 번에 번역</button>
          <button type="button" class="btn btn-primary" id="rf_save">${isEdit ? "저장" : "등록"}</button>
        </div>
      </div>
      </div><!-- /rf_panel_basic -->

      <div id="rf_panel_inv" style="display:${state.rfTab === "inv" ? "block" : "none"}">
        <div class="card">
          <h3 class="section-title">재고·요금 (PMS 동기화 · 객실 타입 단위)</h3>
          <div class="notice" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:6px;padding:9px 12px;font-size:13px;color:#1a4fa0;margin-bottom:10px">
            재고(총운영/예약/잔여)·요금은 <strong>PMS 동기화로 채워지는 조회 전용</strong> 데이터입니다. 상품(S06)에서도 읽기전용으로 참조합니다. (RM_TYP_CD: <strong>${escapeHtml(state.rm_typ_cd || "-")}</strong>)
          </div>
          <div class="toolbar" style="margin-bottom:10px;">
            <button type="button" class="btn" id="rf_inv_sync">이 객실 재고·요금 동기화</button>
          </div>
          <div style="background:#fef9c3;border:1px solid #f59e0b;border-radius:6px;padding:9px 12px;font-size:13px;color:#7a5c00;margin-bottom:10px">
            ⚠️ <strong>주의</strong> — 판매 ON/OFF를 바꾸면 우측 <strong>[판매 ON/OFF 저장]</strong>이 켜지고, 눌러야 반영됩니다. 마감(OFF) 처리 시 <strong>해당 일자 예약이 즉시 차단</strong>되며, 이 객실에 연결된 <strong>모든 상품</strong>에 적용됩니다. 신중히 확인 후 저장하세요.
          </div>
          ${(() => {
            const rfInv = (Array.isArray(existing?.inventory) ? existing.inventory : []).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
            const at = existing?.inventory_synced_at;
            const nDraft = Object.keys(state.invDraft).length;
            const head = `<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:6px;gap:12px;">
            <p class="field-hint" style="margin:0;">잔여 재고가 0이면 자동 SOLD OUT. 판매 ON/OFF로 <strong>재고와 무관하게 강제 마감</strong>(CLSE_YN)할 수 있습니다.<br>Last sync: <b>${at ? escapeHtml(at.replace("T", " ").slice(0, 19)) : "-"}</b></p>
            <span style="display:flex;gap:8px;align-items:center;flex-shrink:0">${nDraft ? `<span style="font-size:12px;color:#b45309;font-weight:600">저장 안 된 변경 ${nDraft}건</span>` : ""}<button type="button" class="btn btn-primary" id="rf_inv_save" ${nDraft ? "" : 'disabled title="판매 ON/OFF를 바꾼 뒤 저장할 수 있습니다"'}>판매 ON/OFF 저장</button></span>
          </div>`;
            if (!rfInv.length)
              return head + `<p class="muted" style="padding:8px 0;">재고·요금이 없습니다. <strong>[이 객실 재고·요금 동기화]</strong> 또는 객실 목록의 <strong>[PMS 객실 동기화]</strong>를 실행하세요. ${isEdit ? "" : "(신규 등록은 저장 후 동기화 가능)"}</p>`;
            const PER = 50, pages = Math.ceil(rfInv.length / PER);
            state.invPage = Math.min(Math.max(0, state.invPage), pages - 1);
            const rows = rfInv
              .slice(state.invPage * PER, state.invPage * PER + PER)
              .map((r) => {
                const avlb = r.avlb_cnt ?? r.stock ?? 0;
                const closed = r.date in state.invDraft ? state.invDraft[r.date] : r.closed === true;
                const status =
                  avlb <= 0
                    ? `<span style="color:#e74c3c;font-weight:600">SOLD OUT</span>`
                    : closed
                      ? `<span style="color:#b45309;font-weight:600">마감(강제)</span>`
                      : `<span style="color:#166534">판매중</span>`;
                const hasPrice = r.price !== undefined && r.price !== null && r.price !== "" && Number(r.price) > 0;
                return `<tr data-date="${escapeAttr(r.date)}"${r.date in state.invDraft ? ' style="background:#fffbeb"' : ""}>
                  <td>${escapeHtml(r.date)}</td>
                  <td style="color:#555">${hasPrice ? escapeHtml(Number(r.price).toLocaleString()) : "—"}</td>
                  <td style="color:#555;text-align:center">${escapeHtml(String(r.oper_cnt ?? r.stock ?? 0))}</td>
                  <td style="color:#555;text-align:center">${escapeHtml(String(r.rsv_cnt ?? 0))}</td>
                  <td style="color:#1a6fb8;text-align:center;font-weight:600">${escapeHtml(String(avlb))}</td>
                  <td>${status}</td>
                  <td style="text-align:center"><input type="checkbox" class="rf-inv-onoff" data-date="${escapeAttr(r.date)}" data-orig="${r.closed === true ? "1" : "0"}" ${closed ? "" : "checked"} title="해제 시 해당 일자 강제 마감" /></td>
                </tr>`;
              })
              .join("");
            return head + `<div class="product-inv-wrap"><table class="room-list-table"><thead><tr><th>날짜(체크인)</th><th>입금가</th><th>총재고</th><th>예약</th><th>잔여</th><th>판매상태</th><th>판매 ON/OFF</th></tr></thead><tbody>${rows}</tbody></table></div>
              <div class="inv-pager" style="display:flex;align-items:center;gap:8px;margin-top:6px"><button type="button" class="btn btn-sm" id="rf_inv_prev" ${state.invPage <= 0 ? "disabled" : ""}>‹</button><span style="font-size:12px">${state.invPage + 1} / ${pages} · ${rfInv.length} day(s)</span><button type="button" class="btn btn-sm" id="rf_inv_next" ${state.invPage >= pages - 1 ? "disabled" : ""}>›</button></div>
              <p class="field-hint" style="margin-top:6px;">재고 3값(총운영/예약/잔여, PMS API 4) · 입금가가 없는 날은 「—」 · 예약조건(최소/최대박·컷오프)은 상품(S06)에서 관리합니다. 페이지를 넘겨도 바꾼 ON/OFF는 [저장] 전까지 유지됩니다.</p>`;
          })()}
          <div class="wizard-actions" style="margin-top:12px"><span></span><div class="wizard-actions-trailing"><a href="#/rooms" class="btn">취소</a></div></div>
        </div>
      </div>
      <p id="rf_err" class="error" style="min-height:20px;"></p>
    `;

    const errEl = () => document.getElementById("rf_err");

    document.getElementById("rf_tab_basic")?.addEventListener("click", () => {
      persistFromDom();
      state.rfTab = "basic";
      render();
    });
    document.getElementById("rf_tab_inv")?.addEventListener("click", () => {
      persistFromDom();
      state.rfTab = "inv";
      render();
    });
    document.getElementById("rf_inv_sync")?.addEventListener("click", () => {
      if (!isEdit) {
        alert("객실을 먼저 저장한 뒤 재고·요금을 동기화할 수 있습니다.");
        return;
      }
      if (!confirm("이 객실의 재고·요금을 PMS에서 동기화합니다.\n2026-07-01 ~ 08-31 · 재고 30이 채워집니다.\n진행할까요?")) return;
      const price = RM_TYP_RATE_MAP[state.rm_typ_cd] || 300000;
      const list = loadRooms();
      const idx = list.findIndex((r) => r.id === state.id);
      const prevClosed = new Map(
        (idx >= 0 && Array.isArray(list[idx].inventory) ? list[idx].inventory : []).map((r) => [r.date, r.closed === true])
      );
      const inv = buildDummyRoomInventory(price, 30).map((r) => ({ ...r, closed: prevClosed.get(r.date) === true }));
      if (idx >= 0) {
        list[idx].inventory = inv;
        list[idx].inventory_synced_at = new Date().toISOString();
        saveRooms(list);
      }
      if (existing) existing.inventory = inv;
      alert("재고·요금 동기화 완료 — 7/1~8/31 재고 30 반영되었습니다.");
      render();
    });

    // 판매 ON/OFF — 바꾸면 초안에만 담고, [판매 ON/OFF 저장]에서 확인 팝업 후 반영 (11-27 개발환경 A-131 · 사업부 15.1)
    main.querySelectorAll(".rf-inv-onoff").forEach((cb) => cb.addEventListener("change", () => {
      const d = cb.getAttribute("data-date"), orig = cb.getAttribute("data-orig") === "1", closed = !cb.checked;
      if (closed === orig) delete state.invDraft[d]; else state.invDraft[d] = closed;
      render();
    }));
    document.getElementById("rf_inv_prev")?.addEventListener("click", () => { state.invPage--; render(); });
    document.getElementById("rf_inv_next")?.addEventListener("click", () => { state.invPage++; render(); });
    document.getElementById("rf_inv_save")?.addEventListener("click", async () => {
      const list = loadRooms();
      const idx = list.findIndex((r) => r.id === state.id);
      if (idx < 0 || !Array.isArray(list[idx].inventory) || !list[idx].inventory.length) {
        alert("동기화된 재고·요금이 없습니다. 먼저 [이 객실 재고·요금 동기화]를 실행하세요.");
        return;
      }
      const dates = Object.keys(state.invDraft).sort();
      if (!dates.length) return;
      const ok = await adminConfirm({ title: "판매 ON/OFF를 저장하시겠습니까?", rows: dates.map((d) => [`${d} 판매`, state.invDraft[d] ? "ON" : "OFF (마감)", state.invDraft[d] ? "OFF (마감)" : "ON"]), note: "마감(OFF)한 날짜는 이 객실에 연결된 모든 상품에서 예약이 바로 막힙니다.", okText: "저장" });
      if (!ok) return;
      list[idx].inventory.forEach((r) => { if (r.date in state.invDraft) r.closed = state.invDraft[r.date]; });
      saveRooms(list);
      if (existing) existing.inventory = list[idx].inventory;
      state.invDraft = {};
      alert("판매 ON/OFF 변경사항이 저장되었습니다. 연결된 상품에 반영됩니다.");
      render();
    });

    main.querySelectorAll(".js-rt").forEach((btn) => {
      btn.addEventListener("click", () => {
        persistFromDom();
        state.room_type_id = btn.getAttribute("data-id");
        render();
      });
    });

    document.getElementById("rf_bed_add")?.addEventListener("click", () => { persistFromDom(); state.bed_rows.push({ bed_type_id: "", count: 1 }); render(); });
    main.querySelectorAll(".js-bed-del").forEach((b) => b.addEventListener("click", () => { persistFromDom(); state.bed_rows.splice(parseInt(b.getAttribute("data-i"), 10), 1); render(); }));
    main.querySelectorAll(".js-bed-sel, .js-bed-count").forEach((el) => el.addEventListener("change", () => { persistFromDom(); render(); }));
    document.getElementById("rf_tr_overwrite")?.addEventListener("change", (e) => { state.translate_overwrite = e.target.checked; });
    document.getElementById("rf_translate")?.addEventListener("click", () => {
      persistFromDom();
      if (!state.room_name) { errEl().textContent = "번역할 객실명(KO)을 먼저 입력하세요."; return; }
      const n = mlFillDummy([...ROOM_ML_TEXT, ...ROOM_ML_RICH], state, state.translate_overwrite);
      render();
      alert(`한 번에 번역 (프로토타입 목업) — 빈 칸 ${n}개를 한국어 원문으로 채웠습니다. 실제 번역은 하지 않습니다.`);
    });

    const sizeInp = document.getElementById("rf_size");
    if (sizeInp) {
      const applySize = () => {
        const next = sanitizeRoomSizeSqmInput(sizeInp.value);
        if (sizeInp.value !== next) sizeInp.value = next;
      };
      sizeInp.addEventListener("beforeinput", (e) => {
        if (e.inputType === "insertFromPaste") return;
        const t = e.data;
        if (t == null) return;
        if (/^\d$/.test(t)) return;
        if (t === "." && !String(sizeInp.value + "").includes(".")) return;
        e.preventDefault();
      });
      sizeInp.addEventListener("paste", (e) => {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData)?.getData("text") || "";
        const cur = sizeInp.value;
        const start = sizeInp.selectionStart ?? cur.length;
        const end = sizeInp.selectionEnd ?? cur.length;
        const merged = cur.slice(0, start) + paste + cur.slice(end);
        sizeInp.value = sanitizeRoomSizeSqmInput(merged);
      });
      sizeInp.addEventListener("input", applySize);
    }

    main.querySelectorAll(".js-room-pick-cat").forEach((btn) => {
      btn.addEventListener("click", () => {
        persistFromDom();
        const r = applyRoomFacilityPickerFromDom();
        if (r && r.ok === false) {
          errEl().textContent = r.msg;
          return;
        }
        errEl().textContent = "";
        state.pickerCategoryId = btn.getAttribute("data-cat-id");
        render();
      });
    });

    const applyFacBtn = document.getElementById("btn_room_fac_apply");
    if (applyFacBtn) {
      applyFacBtn.addEventListener("click", () => {
        persistFromDom();
        const r = applyRoomFacilityPickerFromDom();
        if (r && r.ok === false) {
          errEl().textContent = r.msg;
          return;
        }
        errEl().textContent = "";
        render();
      });
    }

    main.querySelectorAll(".js-room-chip-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        persistFromDom();
        const fid = btn.getAttribute("data-fac-id");
        state.facility_ids = state.facility_ids.filter((x) => x !== fid);
        state.featured_facility_ids = state.featured_facility_ids.filter((x) => x !== fid);
        render();
      });
    });

    function mergeRoomFacilitiesFromPickerOrBail() {
      const r = applyRoomFacilityPickerFromDom();
      if (r && r.ok === false) {
        errEl().textContent = r.msg;
        render();
        return false;
      }
      errEl().textContent = "";
      render();
      return true;
    }

    main.querySelectorAll(".js-fac-apply").forEach((cb) => {
      cb.addEventListener("change", () => {
        const row = cb.closest(".fac-picker-row");
        const feat = row?.querySelector(".js-fac-featured");
        if (!feat) return;
        if (!cb.checked) {
          feat.checked = false;
          feat.disabled = true;
        } else {
          const n = state.featured_facility_ids.length;
          const id = cb.value;
          feat.disabled = n >= 10 && !state.featured_facility_ids.includes(id);
        }
        mergeRoomFacilitiesFromPickerOrBail();
      });
    });
    main.querySelectorAll(".js-fac-featured").forEach((cb) => {
      if (!cb.closest("#room_fac_right_list")) return;
      cb.addEventListener("change", () => {
        mergeRoomFacilitiesFromPickerOrBail();
      });
    });

    main.querySelectorAll("textarea.js-image-paste").forEach((ta) => attachClipboardImagePaste(ta));
    wireRichEditors(main);

    wireImgUrlList("rf_img", () => state.image_meta || [], (m) => { state.image_meta = m; state.image_storage_warning = ""; }, () => persistFromDom(), () => render(), (msg) => { errEl().textContent = msg; });

    document.getElementById("rf_save").addEventListener("click", () => {
      persistFromDom();
      const r = applyRoomFacilityPickerFromDom();
      if (r && r.ok === false) {
        errEl().textContent = r.msg;
        return;
      }
      const err = validateRoom(state);
      if (err) {
        errEl().textContent = err;
        return;
      }
      const now = new Date().toISOString();
      const record = {
        id: state.id,
        place_id: state.place_id,
        room_code: state.room_code,
        room_name: state.room_name.trim(),
        room_type_id: state.room_type_id,
        rm_typ_cd: state.rm_typ_cd || "",
        bed_rows: state.bed_rows.map((r) => ({
          bed_type_id: r.bed_type_id,
          count: Math.max(1, parseInt(r.count, 10) || 1),
        })),
        standard_occupancy: state.standard_occupancy,
        max_occupancy: state.max_occupancy,
        facility_ids: [...state.facility_ids],
        featured_facility_ids: normalizeFeaturedFacilityIds(state.featured_facility_ids, state.facility_ids),
        room_size_sqm:
          String(sanitizeRoomSizeSqmInput(state.room_size_sqm || "")).trim() === ""
            ? ""
            : Number(String(sanitizeRoomSizeSqmInput(state.room_size_sqm)).trim()),
        ...Object.fromEntries([...ROOM_ML_TEXT, ...ROOM_ML_RICH].flatMap((b) => ML_LANGS.map(([suf]) => [b + suf, state[b + suf] || ""]))), // 4개 언어 (11-27)
        room_name: state.room_name.trim(),
        check_in_time: state.check_in_time,
        check_out_time: state.check_out_time,
        visibility: state.visibility,
        image_meta: imgUrlClean(state.image_meta),
        updated_at: now,
        updated_by: "admin",
      };
      let list = loadRooms();
      try {
        state.image_storage_warning = "";
        if (isEdit) {
          const idx = list.findIndex((x) => x.id === state.id);
          if (idx >= 0) {
            list[idx] = { ...list[idx], ...record };
            delete list[idx].initial_name_autofill_done;
          }
        } else {
          record.created_at = now;
          list.push(record);
        }
        saveRooms(list);
      } catch (e) {
        if (isStorageQuotaExceeded(e)) {
          state.image_storage_warning =
            "저장 용량 부족으로 등록에 실패했습니다. 이미지 영역(대표/추가)에서 파일을 줄이거나 삭제한 뒤 다시 저장해 주세요.";
          render();
          document.getElementById("rf_err").textContent =
            "이미지 영역에서 용량을 줄인 뒤 다시 저장해 주세요.";
          return;
        }
        throw e;
      }
      navigate(`rooms/place/${state.place_id}`);
    });
  }

  render();
}

// --- Products (§5.10 정책 반영, 판매상태 필드 없음) ---

/* 상품관리 목록 — 검색(숙소 다중 · 유형 · 노출 · 판매기간 겹침 · 상품명/객실명) · 전체 폭 (PO 11-25) */
let _prodFilter = null;
function renderProductList(main, placeFilterId) {
  main.classList.add("main-wide");
  fillStayPeriodOnce();
  if (!_prodFilter) _prodFilter = { places: [], type: "", vis: "", saleFrom: "", saleTo: "", q: "" };
  if (placeFilterId) _prodFilter.places = [placeFilterId]; // 예전 링크(#/products/place/ID) 호환
  const F = _prodFilter;
  const places = loadPlaces();
  const rooms = loadRooms();
  const products = loadProducts();
  const placeById = new Map(places.map((p) => [p.id, p]));
  const roomById = new Map(rooms.map((r) => [r.id, r]));

  const placeSet = new Set(F.places);
  const q = String(F.q || "").trim().toLowerCase();
  let filtered = products.filter((p) => {
    const r = roomById.get(p.room_id);
    if (placeSet.size && !(r && placeSet.has(r.place_id))) return false;
    if (F.room && p.room_id !== F.room) return false;
    if (F.type && (p.product_type || PRODUCT_TYPE.ROOM_ONLY) !== F.type) return false;
    if (F.vis && (p.visibility === "N" ? "N" : "Y") !== F.vis) return false;
    if (F.saleFrom || F.saleTo) {
      // 판매기간이 검색 기간과 하루라도 겹치면 포함 (빈 판매기간 = 제한 없음)
      const s = String(p.sale_start_date || "0000-00-00").slice(0, 10);
      const e = String(p.sale_end_date || "9999-12-31").slice(0, 10);
      const from = F.saleFrom || "0000-00-00";
      const to = F.saleTo || "9999-12-31";
      if (!(s <= to && e >= from)) return false;
    }
    if (q) {
      const hay = [p.name_ko, p.name_en, p.name_zh, p.name_zh_hant, p.name, r && r.room_name, r && r.room_name_en, r && r.room_code, r && r.rm_typ_cd, p.product_code]
        .filter(Boolean).join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  filtered.sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""));

  const typeLabel = (t) =>
    t === PRODUCT_TYPE.PACKAGE ? "패키지" : t === PRODUCT_TYPE.ROOM_ONLY ? "룸온리" : escapeHtml(String(t || "-"));

  const rows = filtered
    .map((p) => {
      const r = roomById.get(p.room_id);
      const pl = r ? placeById.get(r.place_id) : null;
      const vis = p.visibility === "N" ? "N" : "Y";
      const sale = `${escapeHtml(p.sale_start_date || "-")} ~ ${escapeHtml(p.sale_end_date || "-")}`;
      const linked = p.pms_linked ? `<span class="badge on">PMS연동</span>` : `<span class="badge">수기</span>`;
      const dispName = p.name_ko || p.name_en || p.name || "-";
      return `<tr>
        <td>${escapeHtml(p.product_code || "-")}</td>
        <td>${pl ? escapeHtml(pl.place_name) : "?"}</td>
        <td>${r ? escapeHtml(r.room_name || r.room_code || "-") : "?"}</td>
        <td>${typeLabel(p.product_type)}${p.product_type === PRODUCT_TYPE.PACKAGE ? `<br><span style="font-size:10px;color:#6d28d9">티켓 ${Array.isArray(p.pkg_tickets) ? p.pkg_tickets.length : 0}종</span>${pkgSellableTicketCount(p) === 0 ? `<br><span class="pkg-nosale-badge" title="결합 티켓이 모두 숨김 · 판매기간 밖 · 삭제 · 한도 0이라 프런트에 노출되지 않습니다">프런트 미노출 — 판매 가능한 결합 티켓 없음</span>` : ""}` : ""}</td>
        <td>${escapeHtml(dispName)}${p.name_ko && p.name_en ? `<br><span style="font-size:10px;color:#888">${escapeHtml(p.name_en)}</span>` : ""}</td>
        <td>${linked}</td>
        <td><span class="room-yn">${escapeHtml(vis)}</span></td>
        <td>${sale}</td>
        <td>${escapeHtml(p.stay_start_date || "-")}</td>
        <td>${escapeHtml(p.stay_end_date || "-")}</td>
        <td>${formatDate(p.updated_at)}</td>
        <td>
          <button type="button" class="btn btn-ghost js-pf-edit" data-id="${escapeAttr(p.id)}">수정</button>
          <button type="button" class="btn btn-ghost js-pf-del" data-id="${escapeAttr(p.id)}">삭제</button>
        </td>
      </tr>`;
    })
    .join("");
  const untranslatedProducts = products.filter((p) => !p.name_en).length;
  const placeChips = places.map((p) => `<label class="pl-chip ${placeSet.has(p.id) ? "on" : ""}"><input type="checkbox" class="js-pl-chk" value="${escapeAttr(p.id)}" ${placeSet.has(p.id) ? "checked" : ""}/>${escapeHtml(p.place_name)}</label>`).join("");

  main.innerHTML = `
    <h2 class="page-title">상품관리</h2>
    <p class="page-desc">숙소 상품(SKU)을 관리합니다. 룸온리는 [PMS 상품정보 동기화]로 불러오거나 [+ 상품 등록]으로 만들고, <strong>패키지(룸온리 + 티켓)는 [+ 상품 등록]에서 상품 유형 '패키지'</strong>로 만듭니다.</p>
    <div class="card pl-search">
      <div class="pl-search-row">
        <span class="pl-search-k">숙소 <span style="font-weight:400;color:#888">(여러 개 선택)</span></span>
        <div class="pl-chips"><label class="pl-chip ${placeSet.size ? "" : "on"}"><input type="checkbox" id="pl_all" ${placeSet.size ? "" : "checked"}/>전체</label>${placeChips}</div>
      </div>
      <div class="pl-search-grid">
        <label class="pl-f"><span>유형</span><select id="pl_type"><option value="">전체</option><option value="${PRODUCT_TYPE.ROOM_ONLY}" ${F.type === PRODUCT_TYPE.ROOM_ONLY ? "selected" : ""}>룸온리</option><option value="${PRODUCT_TYPE.PACKAGE}" ${F.type === PRODUCT_TYPE.PACKAGE ? "selected" : ""}>패키지</option></select></label>
        <label class="pl-f"><span>노출 여부</span><select id="pl_vis"><option value="">전체</option><option value="Y" ${F.vis === "Y" ? "selected" : ""}>Y (노출)</option><option value="N" ${F.vis === "N" ? "selected" : ""}>N (비노출)</option></select></label>
        <label class="pl-f pl-f-date"><span>판매기간 <span style="font-weight:400;color:#888">(하루라도 겹치면 포함)</span></span><span class="pl-range"><input type="date" id="pl_from" value="${escapeAttr(F.saleFrom)}"/> ~ <input type="date" id="pl_to" value="${escapeAttr(F.saleTo)}"/></span></label>
        <label class="pl-f pl-f-q"><span>상품명 · 객실명</span><input type="text" id="pl_q" value="${escapeAttr(F.q)}" placeholder="직접 입력 (상품명 KO/EN/ZH · 객실명 · 코드)"/></label>
        <div class="pl-f pl-f-btn"><button type="button" class="btn btn-primary" id="pl_go">검색</button><button type="button" class="btn" id="pl_reset">초기화</button></div>
      </div>
    </div>
    <div class="card">
      <div class="toolbar room-list-toolbar" style="justify-content:space-between">
        <div style="font-size:13px;color:#555">검색 결과 <b>${filtered.length}</b>건 / 전체 ${products.length}건${F.room ? ` · <span class="pl-chip on">객실: ${escapeHtml(roomById.get(F.room)?.room_name || F.room)} <a href="javascript:void(0)" id="pl_room_x" title="객실 조건 해제">✕</a></span>` : ""}</div>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-primary" id="pl_new">+ 상품 등록</button>
          <button type="button" class="btn js-pms-product-sync">PMS 상품정보 동기화</button>
          <button type="button" class="btn js-ai-product-translate"${untranslatedProducts ? "" : " disabled"}>누락된 필드 AI 번역${untranslatedProducts ? ` (${untranslatedProducts})` : ""}</button>
        </div>
      </div>
      <div class="toolbar mg-xl-bar">
        <span class="mg-xl-k">일별 마진 엑셀</span>
        <label>From <input type="month" id="mx_from" value="${escapeAttr(_mxFrom || new Date().toISOString().slice(0, 7))}" /></label>
        <label>To <input type="month" id="mx_to" value="${escapeAttr(_mxTo || new Date().toISOString().slice(0, 7))}" /></label>
        <button type="button" class="btn btn-sm" id="mx_blank">빈 마진 템플릿</button>
        <button type="button" class="btn btn-sm" id="mx_export">캘린더 내보내기</button>
        <label class="btn btn-sm" style="cursor:pointer">일자별 마진 가져오기<input type="file" id="mx_import" accept=".csv,text/csv" style="display:none" /></label>
        <span class="field-hint" style="margin:0">원화 정수 마진금액만 · 숫자 칸만 덮어씀 · 0·음수 불가 · 패키지 제외 (프로토타입은 CSV)</span>
      </div>
      ${
        rooms.length === 0
          ? `<div class="empty"><strong>객실이 없습니다.</strong> 먼저 객실관리에서 <strong>[PMS 객실 동기화]</strong>로 객실을 불러오세요.</div>`
          : filtered.length === 0
            ? `<div class="empty">${products.length ? "검색 조건에 맞는 상품이 없습니다." : "<strong>상품이 없습니다.</strong> [PMS 상품정보 동기화] 또는 [+ 상품 등록]으로 추가하세요."}</div>`
            : `<div class="product-inv-wrap">
        <table class="room-list-table product-master-table">
          <thead><tr>
            <th>상품코드</th><th>숙소</th><th>객실</th><th>유형</th><th>상품명</th><th>연동</th><th>노출</th>
            <th>판매기간</th><th>투숙 시작일</th><th>투숙 종료일</th><th>수정일시</th><th>수정/삭제</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`
      }
    </div>
  `;

  const readF = () => {
    F.places = [...main.querySelectorAll(".js-pl-chk")].filter((c) => c.checked).map((c) => c.value);
    F.type = main.querySelector("#pl_type").value;
    F.vis = main.querySelector("#pl_vis").value;
    F.saleFrom = main.querySelector("#pl_from").value;
    F.saleTo = main.querySelector("#pl_to").value;
    F.q = main.querySelector("#pl_q").value;
  };
  const apply = () => {
    readF();
    if (F.saleFrom && F.saleTo && F.saleFrom > F.saleTo) { alert("판매기간 시작일이 종료일보다 늦습니다."); return; }
    if (placeFilterId) navigate("products"); else renderProductList(main, null);
  };
  main.querySelectorAll(".js-pl-chk").forEach((c) => c.addEventListener("change", apply));
  main.querySelector("#pl_all").addEventListener("change", () => { main.querySelectorAll(".js-pl-chk").forEach((c) => { c.checked = false; }); apply(); });
  ["#pl_type", "#pl_vis", "#pl_from", "#pl_to"].forEach((id) => main.querySelector(id).addEventListener("change", apply));
  main.querySelector("#pl_q").addEventListener("keydown", (e) => { if (e.key === "Enter") apply(); });
  main.querySelector("#pl_go").addEventListener("click", apply);
  main.querySelector("#pl_room_x")?.addEventListener("click", () => { F.room = ""; renderProductList(main, null); });
  main.querySelector("#pl_reset").addEventListener("click", () => {
    _prodFilter = { places: [], type: "", vis: "", saleFrom: "", saleTo: "", q: "" };
    if (placeFilterId) navigate("products"); else renderProductList(main, null);
  });
  main.querySelector("#pl_new").addEventListener("click", () => navigate("products/new"));
  // 일별 마진 엑셀 (A-160~A-163 · 통합정책서 4.3)
  const mxRange = () => { _mxFrom = main.querySelector("#mx_from").value; _mxTo = main.querySelector("#mx_to").value; if (!_mxFrom || !_mxTo || _mxFrom > _mxTo) { alert("From · To 월을 바르게 고르세요."); return null; } return [_mxFrom, _mxTo]; };
  main.querySelector("#mx_blank")?.addEventListener("click", () => { const r = mxRange(); if (r) downloadText(`margin_template_${r[0]}_${r[1]}.csv`, marginSheetCsv(r[0], r[1], false)); });
  main.querySelector("#mx_export")?.addEventListener("click", () => { const r = mxRange(); if (r) downloadText(`margin_calendar_${r[0]}_${r[1]}.csv`, marginSheetCsv(r[0], r[1], true)); });
  main.querySelector("#mx_import")?.addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const plan = marginImportPlan(await f.text());
    e.target.value = "";
    if (plan.error) { alert("가져오기 실패 — " + plan.error); return; }
    if (!plan.cells.length) { alert(`반영할 숫자 칸이 없습니다.${plan.warns.length ? "\n\n경고 " + plan.warns.length + "건\n" + plan.warns.slice(0, 10).join("\n") : ""}`); return; }
    const byLabel = {}; plan.cells.forEach((c) => { (byLabel[c.label] = byLabel[c.label] || []).push(c); });
    const rows = Object.entries(byLabel).map(([k, v]) => [k, "기존 값", `${v.length}일 · ${v[0].date} ~ ${v[v.length - 1].date} · 마진금액`]);
    if (!(await adminConfirm({ title: "일자별 마진을 가져오시겠습니까?", rows, note: `숫자가 있는 칸 ${plan.cells.length}개만 덮어씁니다. 빈 칸은 그대로입니다.${plan.warns.length ? ` 경고 ${plan.warns.length}건은 건너뜁니다.` : ""}`, okText: "가져오기" }))) return;
    const n = marginImportApply(plan.cells);
    alert(`일자별 마진 가져오기 완료 — 상품 날짜 ${n}칸에 반영했습니다.${plan.warns.length ? "\n\n경고 " + plan.warns.length + "건\n" + plan.warns.slice(0, 10).join("\n") : ""}`);
    renderProductList(main, placeFilterId);
  });

  const prodSyncBtn = main.querySelector(".js-pms-product-sync");
  if (prodSyncBtn) {
    prodSyncBtn.addEventListener("click", () => {
      if (loadRooms().length === 0) {
        alert("먼저 객실관리에서 [PMS 객실 동기화]로 객실을 불러오세요.");
        return;
      }
      if (!confirm("PMS에서 상품 정보를 동기화(갱신)합니다.\n각 객실당 룸온리 상품이 생성·갱신되며, 취소정책은 PMS(API 9), 재고·요금은 S04-INV 연동입니다.\n패키지·수기 상품은 그대로 둡니다.\n진행할까요?")) return;
      const n = syncPmsProducts();
      alert(`PMS 상품정보 동기화 완료 — 룸온리 상품 ${n}건 반영되었습니다. (패키지·수기 상품 유지)`);
      renderProductList(main, placeFilterId);
    });
  }

  const aiProdBtn = main.querySelector(".js-ai-product-translate");
  if (aiProdBtn) {
    aiProdBtn.addEventListener("click", () => {
      const n = aiTranslateProductNames();
      alert(n ? `AI 번역 완료 — 상품 영문명 ${n}건 자동 입력되었습니다. (더미)` : "번역할 미입력 영문명이 없습니다.");
      renderProductList(main, placeFilterId);
    });
  }
  main.querySelectorAll(".js-pf-edit").forEach((btn) => {
    btn.addEventListener("click", () => navigate(`products/edit/${btn.getAttribute("data-id")}`));
  });
  main.querySelectorAll(".js-pf-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (!confirm("이 상품을 삭제할까요?")) return;
      saveProducts(loadProducts().filter((x) => x.id !== id));
      renderProductList(main, placeFilterId);
    });
  });
}

function validateProduct(st) {
  if (!st.room_id) return "객실을 선택하세요.";
  for (const r of Array.isArray(st.inventory) ? st.inventory : []) { const e = marginRateErr(r.margin_type, r.margin_value); if (e) return `${r.date} 마진: ${e}`; }
  for (const it of Array.isArray(st.pkg_tickets) ? st.pkg_tickets : []) { if (it.margin_source !== "manual") continue; const e = marginRateErr(it.margin_type, it.margin_value); if (e) return `결합 티켓 ${it.coupon_id || ""} 마진: ${e}`; }
  if (!String(st.name_ko || "").trim()) return "상품명(국문)을 입력하세요.";
  if (!String(st.name_en || "").trim()) return "상품명(EN)을 입력하세요.";
  const sd = String(st.sale_start_date || "").trim();
  const ed = String(st.sale_end_date || "").trim();
  if (!sd || !ed) return "판매기간(시작일·종료일)을 입력하세요.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(sd) || !/^\d{4}-\d{2}-\d{2}$/.test(ed)) return "판매 시작일·종료일을 YYYY-MM-DD 형식으로 입력하세요.";
  if (sd > ed) return "판매 종료일은 판매 시작일 이상이어야 합니다.";
  if (st.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS) {
    const n = parseInt(st.cancel_free_days_before, 10);
    if (Number.isNaN(n) || n < 0) return "무료취소 N일 전에는 0 이상의 정수를 입력하세요.";
  }
  const inv = Array.isArray(st.inventory) ? st.inventory : [];
  for (const row of inv) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(row.date || "").trim())) return `인벤토리에 잘못된 날짜가 있습니다: ${row.date}`;
  }
  const dates = inv.map((r) => r.date);
  if (new Set(dates).size !== dates.length) return "인벤토리에 동일 날짜가 중복되었습니다.";
  if (st.product_type === PRODUCT_TYPE.PACKAGE) {
    const items = Array.isArray(st.pkg_tickets) ? st.pkg_tickets : [];
    if (!items.length) return "패키지 상품은 결합 티켓을 1개 이상 추가해야 합니다. (탭 1 ⑤ 결합 티켓)";
    if (items.every((it) => String(it.limit) === "0")) return "결합 티켓의 수량 한도가 모두 0입니다. 1장 이상 살 수 있는 티켓이 있어야 합니다.";
    const txt = (h) => String(h || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
    if (!txt(st.pkg_desc_en)) return "패키지 설명(EN)은 필수입니다. (탭 1 ⑥ 패키지 전용 정보)";
    if (!txt(st.pkg_guide_html_en)) return "패키지 안내(EN)는 필수입니다. (탭 1 ⑥ 패키지 전용 정보)";
    if (!txt(st.pkg_policy_html_en)) return "패키지 정책(EN)은 필수입니다. (탭 1 ⑥ 패키지 전용 정보)";
  }
  return "";
}

function renderProductForm(main, editId, presetRoomId) {
  const places = loadPlaces();
  const rooms = loadRooms().slice().sort((a, b) => (a.room_code || "").localeCompare(b.room_code || ""));
  const allProducts = loadProducts();
  const existing = editId ? allProducts.find((p) => p.id === editId) : null;
  const isEdit = !!existing;
  const today = new Date().toISOString().slice(0, 10);

  const migrateInv = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.map((x) => normalizeInventoryRow(x)).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.date));
  };

  const initialInv = migrateInv(existing?.inventory);
  initialInv.sort((a, b) => a.date.localeCompare(b.date));
  const defaultCalMonth = initialInv.length ? initialInv[0].date.slice(0, 7) : today.slice(0, 7);
  const invInDefaultMonth = initialInv
    .filter((r) => r.date.startsWith(defaultCalMonth))
    .sort((a, b) => a.date.localeCompare(b.date));
  const defaultCalSelected = invInDefaultMonth[0]?.date || `${defaultCalMonth}-01`;
  const CANCEL_N_SELECT_MAX = 60;

  const state = {
    id: existing?.id || uid(),
    product_code: existing?.product_code || (isEdit ? "" : nextProductCode(allProducts)),
    // 11-27 개발환경 기준(A-189 · A-190): 새 상품은 숙소·객실을 고르지 않은 상태로 시작
    room_id:
      existing?.room_id ||
      (presetRoomId && rooms.some((r) => r.id === presetRoomId) ? presetRoomId : ""),
    product_type:
      existing?.product_type === PRODUCT_TYPE.PACKAGE ? PRODUCT_TYPE.PACKAGE : PRODUCT_TYPE.ROOM_ONLY,
    pms_linked: existing ? !!existing.pms_linked : false, // 11-27 개발환경 기준(A-188 · 통합정책서 3.4): 신규 기본 = 수기관리
    place_id: "",
    itm_id: existing?.itm_id || "",
    itm_room: existing?.itm_id ? existing.room_id : "",
    name_ko: existing?.name_ko || "",
    name_zh_hant: existing?.name_zh_hant || "",
    admin_cancel_override: !!existing?.admin_cancel_override,
    translate_overwrite: false,
    stay_start_date: existing?.stay_start_date || "",
    stay_end_date: existing?.stay_end_date || "",
    name_en: existing?.name_en || "",
    name_zh: existing?.name_zh || "",
    // v1.3(콘텐츠=객실 통일): 상품 설명·안내/정책 폐지 — 콘텐츠는 객실(Room)이 소유
    visibility: existing?.visibility === "N" ? "N" : "Y",
    // 11-27 개발환경 기준(A-192): 새 상품은 판매기간을 비워 둔다 · 저장 시 필수 검사는 유지
    sale_start_date: String(existing?.sale_start_date || "").slice(0, 10),
    sale_end_date: String(existing?.sale_end_date || "").slice(0, 10),
    cancel_policy_type:
      existing?.cancel_policy_type === PRODUCT_CANCEL_POLICY.NON_REFUNDABLE
        ? PRODUCT_CANCEL_POLICY.NON_REFUNDABLE
        : PRODUCT_CANCEL_POLICY.FREE_N_DAYS,
    cancel_free_days_before: existing?.cancel_free_days_before ?? 3, // 하이원 기준(4일 전 23:59까지 무료) = 3
    inventory: initialInv,
    /** 패키지 결합 티켓 (product_type=PACKAGE일 때만 저장) */
    pkg_tickets: Array.isArray(existing?.pkg_tickets) ? existing.pkg_tickets.map((x) => ({ ...x })) : [],
    /** 패키지 전용 정보 (PO 11-26) — 썸네일(없으면 객실 첫 사진) · 설명 · 안내 · 정책 (EN 필수 · ZH 선택) */
    pkg_thumb: Array.isArray(existing?.pkg_thumb) ? existing.pkg_thumb.map((x) => ({ ...x })) : [],
    pkg_desc_en: existing?.pkg_desc_en || "", pkg_desc_zh: existing?.pkg_desc_zh || "",
    pkg_guide_html_en: existing?.pkg_guide_html_en || "", pkg_guide_html_zh: existing?.pkg_guide_html_zh || "",
    pkg_policy_html_en: existing?.pkg_policy_html_en || "", pkg_policy_html_zh: existing?.pkg_policy_html_zh || "",
    pkgCat1: "",
    pkgCat2: "",
    /** 1: 상품·취소, 2: 재고·요금 */
    pfTab: 1,
    invPage: 0, invFrom: "", invTo: "", // 탭2 50일 단위 · 조회 기간 (A-206 · A-217)
    /** Tab2 데일리: list | calendar */
    dailyMode: "list",
    calMonth: defaultCalMonth,
    calSelected: defaultCalSelected,
  };
  if (state.cancel_free_days_before > CANCEL_N_SELECT_MAX) state.cancel_free_days_before = CANCEL_N_SELECT_MAX;
  {
    const r0 = rooms.find((r) => r.id === state.room_id);
    state.place_id = r0?.place_id || "";
    // 국문 상품명이 없던 기존 상품 — 객실명으로 미리 채움(수정 가능)
    if (existing && !state.name_ko && r0) state.name_ko = `${r0.room_name || r0.rm_typ_cd || ""} ${state.product_type === PRODUCT_TYPE.PACKAGE ? "패키지" : "룸온리"}`.trim();
  }

  const placeById = new Map(places.map((p) => [p.id, p]));
  const roomOpts = rooms
    .map((r) => {
      const pl = placeById.get(r.place_id);
      const label = `${r.room_code || ""} · ${r.room_name || ""}${pl ? " (" + pl.place_name + ")" : ""}`;
      return `<option value="${escapeAttr(r.id)}" ${state.room_id === r.id ? "selected" : ""}>${escapeHtml(label)}</option>`;
    })
    .join("");

  function sortInv() {
    state.inventory.sort((a, b) => a.date.localeCompare(b.date));
  }

  function adjustCalSelectedForMonth() {
    const ym = String(state.calMonth || "").trim();
    if (!/^\d{4}-\d{2}$/.test(ym)) return;
    if (state.calSelected && state.calSelected.startsWith(ym) && /^\d{4}-\d{2}-\d{2}$/.test(state.calSelected)) {
      return;
    }
    const inM = state.inventory
      .filter((r) => r.date.startsWith(ym))
      .sort((a, b) => a.date.localeCompare(b.date));
    state.calSelected = inM[0]?.date || `${ym}-01`;
  }

  function inventoryRowOrDefault(ymd) {
    const found = state.inventory.find((r) => r.date === ymd);
    if (found) return found;
    return normalizeInventoryRow({
      date: ymd,
      price: 0,
      stock: 0,
      checkin_allowed: true,
      min_stay_nights: 1,
      max_stay_nights: 30,
      cutoff_days_before_checkin: 0,
    });
  }

  /** 신규 일자로 오인되는 기본 패널 값(아직 inventory에 없는 날짜) */
  function isBlankInventoryTemplate(row) {
    return (
      row.price === 0 &&
      row.stock === 0 &&
      row.checkin_allowed === true &&
      row.min_stay_nights === 1 &&
      row.max_stay_nights === 30 &&
      row.cutoff_days_before_checkin === 0
    );
  }

  /**
   * 월 캘린더 우측 패널 → state.inventory 병합(해당 일자만).
   * `force`: true면 「이 날짜에 반영」— 기본값만 있어도 행 생성.
   * 그 외에는 해당 날짜가 기존에 없고 패널이 빈 템플릿이면 병합하지 않음(선택일만 보고 생기는 유령 행 방지).
   */
  function flushCalendarPanelToInv(opts) {
    const force = !!(opts && opts.force);
    const d = String(document.getElementById("pf_cal_sel_date")?.value || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return;
    const price = Math.max(
      0,
      parseInt(String(document.getElementById("pf_cal_price")?.value || "").replace(/\D/g, ""), 10) || 0
    );
    const stock = Math.max(
      0,
      parseInt(String(document.getElementById("pf_cal_stock")?.value || "").replace(/\D/g, ""), 10) || 0
    );
    const checkin_allowed = !!document.getElementById("pf_cal_allow")?.checked;
    const min_stay_nights = Math.max(1, parseInt(document.getElementById("pf_cal_min")?.value, 10) || 1);
    const max_stay_nights = Math.max(
      min_stay_nights,
      parseInt(document.getElementById("pf_cal_max")?.value, 10) || 30
    );
    const cutoff_days_before_checkin = Math.max(
      0,
      parseInt(String(document.getElementById("pf_cal_cutoff")?.value || "").replace(/\D/g, ""), 10) || 0
    );
    const map = invMapFromRows(state.inventory);
    const existedBefore = map.has(d);
    const normalized = normalizeInventoryRow({
      date: d,
      price,
      stock,
      checkin_allowed,
      min_stay_nights,
      max_stay_nights,
      cutoff_days_before_checkin,
    });
    if (!force && !existedBefore && isBlankInventoryTemplate(normalized)) {
      return;
    }
    map.set(d, normalized);
    state.inventory = [...map.values()].sort((a, b) => a.date.localeCompare(b.date));
  }

  function persistInventoryFromDom() {
    const tb = document.getElementById("pf_inv_tbody");
    if (!tb) return;
    // 재고·요금(price/stock)은 room 소스라 유지, 예약조건(체크인허용·최소/최대박·컷오프)만 DOM에서 반영
    const condMap = new Map();
    tb.querySelectorAll("tr.js-inv-row").forEach((tr) => {
      const date = tr.getAttribute("data-date");
      if (!date) return;
      condMap.set(date, {
        min_stay_nights: Math.max(1, parseInt(tr.querySelector(".js-inv-min")?.value, 10) || 1),
        max_stay_nights: Math.max(1, parseInt(tr.querySelector(".js-inv-max")?.value, 10) || 30),
        cutoff_days_before_checkin: Math.max(
          0,
          parseInt(String(tr.querySelector(".js-inv-cutoff")?.value || "").replace(/\D/g, ""), 10) || 0
        ),
        margin_type: tr.querySelector(".js-inv-margin-type")?.value || "",
        margin_value: String(tr.querySelector(".js-inv-margin-value")?.value || "").trim(),
      });
    });
    state.inventory = state.inventory.map((row) => {
      const c = condMap.get(row.date);
      return c ? normalizeInventoryRow({ ...row, ...c }) : row;
    });
  }

  /** 탭 1 마스터·취소 — DOM → state (탭이 숨겨져 있어도 요소는 DOM에 남음) */
  function persistMasterFromDom() {
    const el = (id) => document.getElementById(id);
    const plc = el("pf_place");
    if (plc) state.place_id = String(plc.value || "");
    const room = el("pf_room");
    if (room) state.room_id = String(room.value || "");
    const mode = document.querySelector('input[name="pf_mode"]:checked');
    if (mode && !mode.disabled) state.pms_linked = mode.value === "PMS";
    const nmKo = el("pf_name_ko");
    if (nmKo) state.name_ko = String(nmKo.value || "").trim();
    const nmHant = el("pf_name_zh_hant");
    if (nmHant) state.name_zh_hant = String(nmHant.value || "").trim();
    const ovr = el("pf_cancel_override");
    if (ovr) state.admin_cancel_override = !!ovr.checked;
    const trw = el("pf_tr_overwrite");
    if (trw) state.translate_overwrite = !!trw.checked;
    const typ = el("pf_type");
    if (typ) state.product_type = typ.value || PRODUCT_TYPE.ROOM_ONLY;
    const vis = el("pf_vis");
    if (vis) state.visibility = vis.value === "N" ? "N" : "Y";
    const ss = el("pf_sale_s");
    if (ss) state.sale_start_date = String(ss.value || "").slice(0, 10);
    const se = el("pf_sale_e");
    if (se) state.sale_end_date = String(se.value || "").slice(0, 10);
    const sts = el("pf_stay_s");
    if (sts) state.stay_start_date = String(sts.value || "").slice(0, 10);
    const ste = el("pf_stay_e");
    if (ste) state.stay_end_date = String(ste.value || "").slice(0, 10);
    const nmEn = el("pf_name_en");
    if (nmEn) state.name_en = String(nmEn.value || "").trim();
    const nmZh = el("pf_name_zh");
    if (nmZh) state.name_zh = String(nmZh.value || "").trim();
    // v1.3: 상품 설명·안내/정책 폐지 (콘텐츠=객실 통일)
    const ct = el("pf_cancel_t");
    if (ct) state.cancel_policy_type = ct.value || PRODUCT_CANCEL_POLICY.NON_REFUNDABLE;
    const cn = el("pf_cancel_n");
    if (cn) state.cancel_free_days_before = Math.max(0, parseInt(String(cn.value), 10) || 0);
  }

  /** 결합 티켓 — 수량 한도(탭1)·마진(탭2) DOM → state */
  function persistPkgFromDom() {
    document.querySelectorAll(".js-pkg-limit").forEach((inp) => {
      const it = state.pkg_tickets[parseInt(inp.getAttribute("data-i"), 10)];
      if (!it) return;
      const raw = String(inp.value || "").replace(/\D/g, "");
      it.limit = raw === "" ? "" : String(parseInt(raw, 10));
    });
    document.querySelectorAll("tr.js-pkg-mrow").forEach((tr) => {
      const it = state.pkg_tickets[parseInt(tr.getAttribute("data-i"), 10)];
      if (!it || it.margin_source !== "manual") return;
      it.margin_type = tr.querySelector(".js-pkg-mtype")?.value || it.margin_type || "amount";
      it.margin_value = String(tr.querySelector(".js-pkg-mvalue")?.value || "").trim();
    });
    const c1 = document.getElementById("pkg_cat1");
    if (c1) state.pkgCat1 = c1.value;
    const c2 = document.getElementById("pkg_cat2");
    if (c2) state.pkgCat2 = c2.value;
  }

  function persistPkgInfoFromDom() {
    const v = (id) => document.getElementById(id);
    if (v("pf_pkg_desc_en")) state.pkg_desc_en = v("pf_pkg_desc_en").value;
    if (v("pf_pkg_desc_zh")) state.pkg_desc_zh = v("pf_pkg_desc_zh").value;
    ["guide", "policy"].forEach((k) => ["en", "zh"].forEach((l) => { const el = v(`pf_pkg_${k}_${l}`); if (el) state[`pkg_${k}_html_${l}`] = el.innerHTML; }));
  }
  function syncAllFromDomBeforeRender() {
    persistPkgInfoFromDom();
    persistPkgFromDom();
    persistInventoryFromDom();
    if (state.dailyMode === "calendar" && document.getElementById("pf_cal_sel_date")) {
      flushCalendarPanelToInv();
    }
    persistMasterFromDom();
  }

  /** 탭2 — 조회 기간으로 거른 뒤 50일 단위로 자른 행 (A-206 · A-217) */
  function invFiltered() {
    return state.inventory.filter((r) => (!state.invFrom || r.date >= state.invFrom) && (!state.invTo || r.date <= state.invTo));
  }
  function invViewRows() {
    const all = invFiltered();
    const pages = Math.max(1, Math.ceil(all.length / 50));
    state.invPage = Math.min(Math.max(0, state.invPage), pages - 1);
    return all.slice(state.invPage * 50, state.invPage * 50 + 50);
  }
  /** 탭2 달력 보기 (A-198) — 읽기 전용 · 날짜를 누르면 목록 보기의 그 날짜로 이동 */
  function invCalViewHtml() {
    const ym = /^\d{4}-\d{2}$/.test(state.calMonth) ? state.calMonth : today.slice(0, 7);
    const map = new Map(state.inventory.map((r) => [r.date, r]));
    const cells = calendarMonthCellDates(ym).map((d) => {
      const r = map.get(d); const inM = d.slice(0, 7) === ym;
      if (!r || !inM) return `<div class="inv-cal-c ${inM ? "" : "oom"}"><span class="dn">${parseInt(d.slice(8), 10)}</span></div>`;
      const avlb = r.avlb_cnt ?? r.stock ?? 0; const closed = r.closed === true || avlb <= 0;
      const sell = computeSellPrice(r.price, r.margin_type || "", r.margin_value);
      return `<button type="button" class="inv-cal-c ${closed ? "closed" : ""}" data-cal-go="${escapeAttr(d)}"><span class="dn">${parseInt(d.slice(8), 10)}</span><b>${sell.toLocaleString()}</b><span>${closed ? (avlb <= 0 ? "SOLD OUT" : "마감") : "잔여 " + avlb}</span></button>`;
    }).join("");
    return `<div class="inv-cal-bar"><button type="button" class="btn btn-sm" id="pf_ical_prev">‹</button><b>${ym}</b><button type="button" class="btn btn-sm" id="pf_ical_next">›</button><span class="field-hint" style="margin:0">판매가 · 잔여 (읽기 전용) · 날짜를 누르면 목록에서 그 날짜를 고칩니다</span></div>
      <div class="inv-cal">${["일", "월", "화", "수", "목", "금", "토"].map((w) => `<div class="inv-cal-w">${w}</div>`).join("")}${cells}</div>`;
  }

  function invRowsHtml() {
    const room = rooms.find((r) => r.id === state.room_id);
    if (!Array.isArray(room?.inventory) || !room.inventory.length) {
      return `<tr><td colspan="8" class="muted" style="padding:12px;">재고·요금이 없습니다. <strong>객실관리 → [재고·요금 동기화]</strong> 후 이용하세요.</td></tr>`;
    }
    sortInv();
    return invViewRows()
      .map((row) => {
        const avlb = row.avlb_cnt ?? row.stock ?? 0;
        const off = row.closed === true;
        const soldout = avlb <= 0;
        const status = soldout
          ? `<span style="color:#e74c3c;font-weight:600">SOLD OUT</span>`
          : off
            ? `<span style="color:#b45309;font-weight:600">마감</span>`
            : `<span style="color:#166534">판매중</span>`;
        const rowStyle = off || soldout ? ' style="background:#f3f4f6;color:#9ca3af;"' : "";
        const mt = row.margin_type || "";
        const sell = computeSellPrice(row.price, mt, row.margin_value);
        const zeroM = marginIsZero(mt, row.margin_value); // 마진 0원 = 그날 예약 불가 (통합정책서 4.1-05)
        return `<tr class="js-inv-row" data-date="${escapeAttr(row.date)}"${rowStyle}>
        <td>${escapeHtml(row.date)}</td>
        <td style="color:#888">${escapeHtml(Number(row.price || 0).toLocaleString())} <span style="font-size:10px;color:#aaa">읽기전용</span></td>
        <td style="white-space:nowrap"><select class="js-inv-margin-type" style="width:112px;padding:6px 8px;">
          <option value="" ${!mt ? "selected" : ""}>전역 기본</option>
          <option value="amount" ${mt === "amount" ? "selected" : ""}>마진금액</option>
          <option value="rate" ${mt === "rate" ? "selected" : ""}>마진율%</option>
        </select> <input type="text" class="js-inv-margin-value" inputmode="numeric" value="${escapeAttr(String(row.margin_value ?? ""))}" style="width:72px;" ${!mt ? "disabled" : ""} /> ${row.margin_source === "manual" ? '<span style="font-size:9px;color:#b45309">개별</span>' : '<span style="font-size:9px;color:#6366f1;border:1px solid #c7d2fe;border-radius:6px;padding:0 4px">Inherit</span>'}</td>
        <td style="color:#1a6fb8;font-weight:600">${escapeHtml(sell.toLocaleString())}${zeroM ? '<div style="font-size:10px;color:#b91c1c;font-weight:600">마진 0원 · 예약 불가</div>' : ""}</td>
        <td style="text-align:center;color:#555">${escapeHtml(String(avlb))}</td>
        <td style="text-align:center;">${status}</td>
        <td style="text-align:center;color:#555" title="객실 재고·요금 탭의 판매 ON/OFF (읽기 전용)">${off ? "N" : "Y"}</td>
        <td><input type="number" class="js-inv-min" min="1" max="365" value="${escapeAttr(String(row.min_stay_nights))}" style="width:56px;" /></td>
        <td><input type="number" class="js-inv-max" min="1" max="365" value="${escapeAttr(String(row.max_stay_nights))}" style="width:56px;" /></td>
        <td><input type="text" class="js-inv-cutoff" inputmode="numeric" value="${escapeAttr(String(row.cutoff_days_before_checkin))}" style="width:52px;" title="체크인 N일 전 00:00부터 예약 불가" /></td>
      </tr>`;
      })
      .join("");
  }

  function calGridHtml() {
    const cells = calendarMonthCellDates(state.calMonth);
    const map = invMapFromRows(state.inventory);
    const sel = state.calSelected;
    const wdLabels = ["일", "월", "화", "수", "목", "금", "토"];
    const head = wdLabels.map((w) => `<div class="pf-cal-wd">${w}</div>`).join("");
    const body = cells
      .map((ymd) => {
        const inMonth = ymd.slice(0, 7) === state.calMonth;
        const row = map.get(ymd);
        const dow = new Date(ymd + "T12:00:00").getDay();
        const wkend = dow === 0 || dow === 6;
        const closed = row && (!row.checkin_allowed || row.stock <= 0);
        const cls = [
          "pf-cal-cell",
          !inMonth ? "pf-cal-cell--oom" : "",
          wkend && inMonth ? "pf-cal-cell--wkend" : "",
          closed && inMonth ? "pf-cal-cell--closed" : "",
          sel === ymd ? "pf-cal-cell--selected" : "",
        ]
          .filter(Boolean)
          .join(" ");
        const dayNum = parseInt(ymd.slice(8), 10);
        const meta = row ? `${row.stock} / ${row.price}` : "—";
        return `<button type="button" class="${cls}" data-cal-d="${escapeAttr(ymd)}">
      <span class="pf-cal-dn">${dayNum}</span>
      <span class="pf-cal-meta">${escapeHtml(meta)}</span>
    </button>`;
      })
      .join("");
    return `<div class="pf-cal-wd-row">${head}</div><div class="pf-cal-cells">${body}</div>`;
  }

  function calAsideHtml() {
    const r = inventoryRowOrDefault(state.calSelected);
    return `
    <h4 class="pf-cal-aside-title">선택일 편집</h4>
    <p class="field-hint" style="margin-top:0;">${escapeHtml(state.calSelected)} · 「이 날짜에 반영」 또는 다른 날짜를 누르면 입력이 저장됩니다.</p>
    <input type="hidden" id="pf_cal_sel_date" value="${escapeAttr(state.calSelected)}" />
    <label class="field"><span>판매가</span>
      <input type="text" id="pf_cal_price" inputmode="numeric" value="${escapeAttr(String(r.price))}" />
    </label>
    <label class="field"><span>재고</span>
      <input type="text" id="pf_cal_stock" inputmode="numeric" value="${escapeAttr(String(r.stock))}" style="max-width:120px;" />
    </label>
    <label class="row-inline" style="gap:8px;"><input type="checkbox" id="pf_cal_allow" ${r.checkin_allowed ? "checked" : ""} /><span>체크인 허용</span></label>
    <div class="form-grid">
      <label class="field"><span>최소 숙박</span>
        <input type="number" id="pf_cal_min" min="1" max="365" value="${escapeAttr(String(r.min_stay_nights))}" />
      </label>
      <label class="field"><span>최대 숙박</span>
        <input type="number" id="pf_cal_max" min="1" max="365" value="${escapeAttr(String(r.max_stay_nights))}" />
      </label>
    </div>
    <label class="field"><span>컷오프 N (체크인 N일 전 00:00)</span>
      <input type="text" id="pf_cal_cutoff" inputmode="numeric" value="${escapeAttr(String(r.cutoff_days_before_checkin))}" style="max-width:120px;" />
    </label>
    <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
      <button type="button" class="btn btn-primary" id="pf_cal_apply">이 날짜에 반영</button>
    </div>`;
  }

  const pkgWon = (n) => Number(n || 0).toLocaleString();
  const pkgUse = (spec) => (spec ? `${spec.use_start_date || "-"} ~ ${spec.use_end_date || "-"}` : "-");
  /** 결합 티켓의 판매 상태 — 원래 티켓 상품(S14) 상태를 따른다 (PO 11-25) */
  function pkgItemState(it) {
    const { tp, spec, active } = pkgItemInfo(it);
    if (!tp || !spec) return { ok: false, label: "티켓 없음" };
    if (!active) return { ok: false, label: "스펙 OFF" };
    if (tp.visibility === "N") return { ok: false, label: "미노출" };
    const s = ticketSaleStatus(tp);
    if (s.key !== "on") return { ok: false, label: s.label };
    if (String(it.limit) === "0") return { ok: false, label: "판매 안 함(한도 0)" };
    return { ok: true, label: "판매중" };
  }

  /** 탭1 ⑤ 결합 티켓 — 1뎁스 → 2뎁스 → 티켓 상품 선택 + 수량 한도 */
  /** 패키지 전용 정보 (탭1 마스터 카드 안 · 취소 정책 바로 위) — 썸네일 · 설명 · 안내 · 정책 (프런트 패키지 상세 팝업 오른쪽 · 목록 카드 썸네일) */
  const PKG_SRC_ON = false; // [원본 불러오기] 숨김 (PO 11-26 — 필요하면 다시 켬)
  function pkgInfoHtml() {
    if (state.product_type !== PRODUCT_TYPE.PACKAGE) return "";
    const room = rooms.find((r) => r.id === state.room_id);
    const roomImg = room && Array.isArray(room.image_meta) && room.image_meta.find((m) => m && m.data_url);
    const th = state.pkg_thumb[0];
    const src = `<select class="pf-pkg-src" data-k="__K__"><option value="">원본 불러오기 ▼</option><option value="room_guide">객실 안내</option><option value="room_policy">객실 정책</option><option value="tk_guide">결합 티켓 안내 (카테고리)</option><option value="tk_policy">결합 티켓 정책 (카테고리)</option></select>`;
    return `<div class="pf-pkginfo">
      <h3 class="pf-live-h">패키지 전용 정보 <span class="pf-pkginfo-sub">프런트 패키지 상세 팝업 · 목록 카드에 쓰입니다 · EN 필수 / ZH 선택</span></h3>
      <div class="pf-pkginfo-row">
        <div class="pf-pkginfo-k">썸네일</div>
        <div>
          <div class="pf-thumb-box">
            ${th ? `<img src="${escapeAttr(th.data_url)}" alt="">` : roomImg ? `<img src="${escapeAttr(roomImg.data_url)}" alt="" class="is-fallback"><span class="pf-thumb-fb">객실 첫 사진 사용 중</span>` : `<span class="pf-thumb-fb">이미지 없음</span>`}
          </div>
          <div class="pf-thumb-act"><button type="button" class="btn" id="pf_pkg_thumb_btn">${th ? "바꾸기" : "이미지 올리기"}</button>${th ? ` <button type="button" class="btn btn-ghost btn-danger" id="pf_pkg_thumb_del">삭제</button>` : ""}<input type="file" id="pf_pkg_thumb_file" accept="image/*" hidden></div>
          <p class="field-hint">검색 결과 · 숙소 목록 · 홈 추천 카드에 쓰는 대표 이미지 1장. <b>없으면 객실 첫 사진</b>을 씁니다. 상세 팝업 사진은 썸네일 → 객실 사진 → 결합 티켓 사진 순서입니다.</p>
        </div>
      </div>
      <div class="pf-pkginfo-row">
        <div class="pf-pkginfo-k">패키지 설명 <span style="color:#e74c3c">*</span></div>
        <div class="pf-pkginfo-2">
          <label><span>EN <span style="color:#e74c3c">*</span></span><textarea id="pf_pkg_desc_en" rows="3" placeholder="Stay at … with ski lift passes">${escapeHtml(state.pkg_desc_en)}</textarea></label>
          <label><span>ZH <span class="muted">선택 · 비면 EN</span></span><textarea id="pf_pkg_desc_zh" rows="3">${escapeHtml(state.pkg_desc_zh)}</textarea></label>
        </div>
      </div>
      ${[["guide", "패키지 안내"], ["policy", "패키지 정책"]].map(([k, lb]) => `<div class="pf-pkginfo-row">
        <div class="pf-pkginfo-k">${lb} <span style="color:#e74c3c">*</span>${PKG_SRC_ON ? `<div class="pf-pkg-srcw">${src.replace("__K__", k)}</div>` : ""}</div>
        <div class="pf-pkginfo-2">
          <div><div class="pf-pkginfo-lang">EN <span style="color:#e74c3c">*</span></div>${richEditorHtml(`pf_pkg_${k}_en`, state[`pkg_${k}_html_en`], { minHeight: 110 })}</div>
          <div><div class="pf-pkginfo-lang">ZH <span class="muted">선택 · 비면 EN</span></div>${richEditorHtml(`pf_pkg_${k}_zh`, state[`pkg_${k}_html_zh`], { minHeight: 110 })}</div>
        </div>
      </div>`).join("")}
      <p class="field-hint">프런트 패키지 상세에는 이 안내 · 정책만 보입니다. 원래 객실 · 티켓 안내 글은 따로 보여 주지 않습니다.</p>
    </div>`;
  }
  /** 원본 글 모으기 — 객실 안내·정책 / 결합 티켓 1뎁스 카테고리(S17)의 안내·정책 */
  function pkgSourceHtml(kind, lang) {
    const room = rooms.find((r) => r.id === state.room_id) || {};
    if (kind === "room_guide") return room[`guide_html_${lang}`] || (lang === "en" ? room.guide_html : "") || "";
    if (kind === "room_policy") return room[`policy_html_${lang}`] || (lang === "en" ? room.policy_html : "") || "";
    const field = kind === "tk_guide" ? "guide_html_" : "policy_html_";
    const tps = loadTicketProducts(), cats = loadTicketCategories();
    const seen = new Set(), out = [];
    state.pkg_tickets.forEach((it) => {
      const tp = tps.find((x) => x.id === it.ticket_product_id);
      const c1 = (tp && tp.category_1) || it.cat1, c2 = (tp && tp.category_2) || it.cat2;
      const top = cats.find((c) => c.name_ko === c1 && !c.parent_id);
      if (!top) return;
      // 안내·정책 글은 말단 카테고리(S17)에 있다 — 2뎁스가 있으면 2뎁스, 없으면 1뎁스
      const leaf = (c2 && cats.find((c) => c.parent_id === top.id && c.name_ko === c2)) || top;
      if (seen.has(leaf.id)) return; seen.add(leaf.id);
      const h = leaf[field + lang] || (leaf !== top ? top[field + lang] : "");
      if (h) out.push(`<h3>${escapeHtml([top.name_en || c1, leaf !== top ? leaf.name_en || c2 : ""].filter(Boolean).join(" > "))}</h3>${h}`);
    });
    return out.join("");
  }

  function pkgPickHtml() {
    if (state.product_type !== PRODUCT_TYPE.PACKAGE) return "";
    const cats = loadTicketCategories();
    const byOrder = (a, b) => (a.order || 0) - (b.order || 0);
    const tops = cats.filter((c) => !c.parent_id).sort(byOrder);
    const top = tops.find((t) => t.name_ko === state.pkgCat1);
    const subs = top ? cats.filter((c) => c.parent_id === top.id).sort(byOrder) : [];
    const added = new Set(state.pkg_tickets.map((x) => x.ticket_product_id));
    const gmap = groupCouponSpecs(loadCouponSpecs());
    const cands = state.pkgCat1
      ? loadTicketProducts().filter((p) => p.date_mode !== "date" && p.category_1 === state.pkgCat1 && (!state.pkgCat2 || (p.category_2 || "") === state.pkgCat2))
      : [];
    const levelRows = (p) => {
      const g = gmap.get(p.spec_coupon_id);
      if (!g) return [];
      return Array.isArray(p.spec_levels) && p.spec_levels.length ? g.rows.filter((r) => p.spec_levels.includes(r.level)) : g.rows;
    };
    const candHtml = !state.pkgCat1
      ? `<div class="pkp-empty">1뎁스를 고르면 결합할 수 있는 티켓 상품이 나옵니다.</div>`
      : cands.length
        ? `<table class="pkp-table"><thead><tr><th>티켓 상품 (S14)</th><th>카테고리</th><th>레벨</th><th>사용기간</th><th>판매상태</th><th style="width:110px"></th></tr></thead><tbody>${cands.map((p) => {
            const rows = levelRows(p);
            const st = ticketSaleStatus(p);
            const isAdded = added.has(p.id);
            return `<tr class="${isAdded ? "pkp-added" : ""}">
              <td class="pkp-name"><b>${escapeHtml(p.name_en || p.product_code)}</b><div class="pkp-sub">${escapeHtml(p.product_code || "")}</div></td>
              <td>${escapeHtml(p.category_1 || "")}${p.category_2 ? " > " + escapeHtml(p.category_2) : ""}</td>
              <td>${rows.map((r) => `LV.${r.level}${r.level_name ? " " + escapeHtml(r.level_name) : ""}`).join("<br>") || "-"}</td>
              <td>${rows.map((r) => escapeHtml(pkgUse(r))).join("<br>") || "-"}</td>
              <td>${escapeHtml(st.label)}${p.visibility === "N" ? " · 미노출" : ""}</td>
              <td>${isAdded ? `<span class="pkp-done">✓ 추가됨</span>` : `<button type="button" class="btn btn-primary btn-sm pkp-add" data-add-tp="${escapeAttr(p.id)}">+ 추가</button>`}</td>
            </tr>`;
          }).join("")}</tbody></table>`
        : `<div class="pkp-empty">이 카테고리에 결합할 수 있는 오픈형 티켓 상품이 없습니다.</div>`;

    const groups = new Map();
    state.pkg_tickets.forEach((it, i) => {
      const key = it.cat2 ? `${it.cat1} > ${it.cat2}` : (it.cat1 || "-");
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push({ it, i });
    });
    const selHtml = state.pkg_tickets.length
      ? `<table class="pkp-table pkp-result"><thead><tr><th>티켓 상품</th><th>레벨 · 쿠폰명</th><th>입금가</th><th>사용기간 (레벨)</th><th style="width:140px">수량 한도</th><th style="width:90px"></th></tr></thead><tbody>${[...groups.entries()].map(([key, arr]) =>
          `<tr class="pkp-grp"><td colspan="6">${escapeHtml(key)} <span>${arr.length}개</span></td></tr>` + arr.map(({ it, i }) => {
          const { tp, spec } = pkgItemInfo(it);
          return `<tr>
            <td class="pkp-name">${escapeHtml(tp ? tp.name_en : "(삭제된 티켓)")}</td>
            <td><b>LV.${escapeHtml(String(it.level))}</b>${spec && spec.level_name ? " " + escapeHtml(spec.level_name) : ""}<div class="pkp-sub">${escapeHtml(spec ? spec.coupon_name || "" : "")}</div></td>
            <td>${spec ? pkgWon(spec.price) + "원" : "-"}</td>
            <td>${escapeHtml(pkgUse(spec))}</td>
            <td><input type="text" class="js-pkg-limit pkp-limit" data-i="${i}" inputmode="numeric" value="${escapeAttr(String(it.limit ?? ""))}" placeholder="제한 없음" /></td>
            <td><button type="button" class="btn btn-ghost btn-sm pkp-del" data-del-i="${i}">삭제</button></td>
          </tr>`;
        }).join("")).join("")}</tbody></table>`
      : `<div class="pkp-empty">아직 결합한 티켓이 없습니다. 위 <b>1 티켓 고르기</b>에서 [+ 추가]를 누르세요.</div>`;

    return `
      <div class="card">
        <h3 class="section-title">⑤ 결합 티켓 <span style="font-size:12px;font-weight:400;color:#888">(패키지 전용)</span></h3>
        <ul class="pkp-guide">
          <li>오픈형 티켓만 결합할 수 있습니다. 판매기간·노출은 원래 티켓 상품(S14) 상태를 따릅니다.</li>
          <li>고객은 티켓을 <b>1장 이상</b> 골라야 결제할 수 있습니다. 고를 수 있는 티켓이 없으면 이 패키지는 프런트에 노출되지 않습니다.</li>
        </ul>

        <section class="pkp-box pkp-pick">
          <div class="pkp-box-h"><span class="pkp-step">1</span>티켓 고르기<em>1뎁스 → 2뎁스를 고르고 티켓 상품을 [+ 추가] · 레벨이 모두 함께 들어갑니다</em></div>
          <div class="pkp-filters">
            <label><span>1뎁스</span><select id="pkg_cat1"><option value="">선택</option>${tops.map((t) => `<option value="${escapeAttr(t.name_ko)}" ${state.pkgCat1 === t.name_ko ? "selected" : ""}>${escapeHtml(t.name_ko)}</option>`).join("")}</select></label>
            <span class="pkp-arrow">›</span>
            <label><span>2뎁스</span><select id="pkg_cat2" ${subs.length ? "" : "disabled"}><option value="">${subs.length ? "전체" : "2뎁스 없음"}</option>${subs.map((x) => `<option value="${escapeAttr(x.name_ko)}" ${state.pkgCat2 === x.name_ko ? "selected" : ""}>${escapeHtml(x.name_ko)}</option>`).join("")}</select></label>
          </div>
          ${candHtml}
        </section>

        <div class="pkp-flow">▼ [+ 추가]한 티켓이 아래에 들어갑니다</div>

        <section class="pkp-box pkp-res">
          <div class="pkp-box-h"><span class="pkp-step">2</span>결합한 티켓 <b class="pkp-count">${state.pkg_tickets.length}</b><em>수량 한도 = 객실 1개당 최대 장수 · 빈칸 = 제한 없음 · 0 = 판매 안 함</em></div>
          ${selHtml}
          <p class="pkp-foot">티켓 마진은 <b>탭2 표의 [수정]</b>에서 넣습니다(모든 날짜 공통). 기본값 = 공통관리 › 마진관리 › 티켓 탭의 '패키지' 칸.</p>
        </section>
      </div>`;
  }

  /** 탭2 결합 티켓 판매가 — 날짜 없음 · 티켓마다 입금가 + 마진 */
  function pkgPriceHtml() {
    if (state.product_type !== PRODUCT_TYPE.PACKAGE) return "";
    const rows = state.pkg_tickets.map((it, i) => {
      const { tp, spec } = pkgItemInfo(it);
      const m = pkgItemMargin(it);
      const manual = it.margin_source === "manual";
      const dep = spec ? Number(spec.price) || 0 : 0;
      const sell = computeSellPrice(dep, m.type, m.value);
      const st = pkgItemState(it);
      const mLabel = m.type === "rate" ? `${m.value}%` : `${pkgWon(m.value)}원`;
      return `<tr class="js-pkg-mrow" data-i="${i}" ${st.ok ? "" : 'style="background:#f3f4f6;color:#9ca3af;"'}>
        <td>${escapeHtml(tp ? tp.name_en : "(삭제된 티켓)")}<br><span style="font-size:10px;color:#888">${escapeHtml(it.cat1 || "")}${it.cat2 ? " > " + escapeHtml(it.cat2) : ""}</span></td>
        <td style="font-size:11px">LV.${escapeHtml(String(it.level))} ${escapeHtml(spec ? spec.level_name || "" : "")}</td>
        <td style="color:#888">${pkgWon(dep)} <span style="font-size:10px;color:#aaa">읽기전용</span></td>
        <td><select class="js-pkg-mtype" style="width:96px;">
          <option value="" ${!manual ? "selected" : ""}>상속</option>
          <option value="amount" ${manual && m.type === "amount" ? "selected" : ""}>마진금액</option>
          <option value="rate" ${manual && m.type === "rate" ? "selected" : ""}>마진율%</option>
        </select> ${manual ? '<span style="font-size:9px;color:#b45309">개별</span>' : `<span style="font-size:9px;color:#999">${escapeHtml(pkgMarginSourceLabel(m.source))}</span>`}</td>
        <td>${manual ? `<input type="text" class="js-pkg-mvalue" inputmode="numeric" value="${escapeAttr(String(it.margin_value ?? ""))}" style="width:72px;" />` : `<span style="color:#888">${escapeHtml(mLabel)}</span>`}</td>
        <td style="color:#1a6fb8;font-weight:600">${pkgWon(sell)}</td>
        <td style="font-size:11px">${escapeHtml(pkgUse(spec))}</td>
        <td style="text-align:center">${String(it.limit ?? "") === "" ? "제한 없음" : escapeHtml(String(it.limit))}</td>
        <td style="font-size:11px">${st.ok ? `<span style="color:#166534">판매중</span>` : `<span style="color:#b45309">${escapeHtml(st.label)}</span>`}</td>
      </tr>`;
    }).join("");
    return `
      <div class="card">
        <h3 class="section-title">결합 티켓 판매가 <span style="font-size:12px;font-weight:400;color:#888">(패키지 · 날짜 구분 없음)</span></h3>
        <p class="field-hint" style="margin:0 0 8px;">티켓 판매가 = 입금가 ÷ (1 − 마진율), 10원 단위 올림 (마진율 -49~+99 정수) / 마진금액이면 입금가 + 금액. '상속'은 공통관리 > 마진관리 > 패키지의 티켓 카테고리 값을 씁니다.<br>
        프런트 패키지 가격 = <strong>그날 숙소 판매가(위 표) + 고객이 고른 티켓 판매가 × 장수</strong></p>
        <div class="product-inv-wrap">
          <table class="room-list-table product-inv-table">
            <thead><tr><th>티켓</th><th>레벨</th><th>입금가</th><th>마진유형</th><th>마진값</th><th>판매가</th><th>사용기간</th><th>수량 한도</th><th>판매상태</th></tr></thead>
            <tbody id="pf_pkg_tbody">${rows || `<tr><td colspan="9" class="muted" style="padding:12px;">결합한 티켓이 없습니다. 탭 1 ⑤에서 추가하세요.</td></tr>`}</tbody>
          </table>
        </div>
      </div>`;
  }

  /* ═══ 패키지 탭2 — 날짜별 '객실 1 : 쿠폰 N' 표 (PO 11-25)
   * 날짜(체크인) | 패키지 판매가(= 그날 숙소 판매가 + 그 티켓 1장) | 숙소 판매가(마진) | 쿠폰명 | 티켓 판매가(마진) | 판매 ON/OFF | 컷오프 | [수정]
   * 티켓 2종 이상이면 접힌 상태 기본 · 기간 필터 + 60일 페이지 · 판매 ON/OFF = 패키지 날짜 스위치(숙소 PMS 마감이면 OFF 고정)
   * 티켓 마진은 날짜와 무관하게 하나 — [수정] 팝업에서 바꾸면 모든 날짜에 반영 ═══ */
  const PKD_PAGE = 60;
  if (!state.pkgView) state.pkgView = { from: "", to: "", page: 0, open: {} };
  const pkdWon = (n) => Number(n || 0).toLocaleString();
  const pkdMargin = (t, v) => (t === "rate" ? `${v}%` : t === "amount" ? `${pkdWon(v)}원` : "전역 기본 30,000원");
  function pkdItems() {
    return state.pkg_tickets.map((it, i) => {
      const { tp, spec } = pkgItemInfo(it);
      const m = pkgItemMargin(it);
      const dep = spec ? Number(spec.price) || 0 : 0;
      return { i, it, tp, spec, m, dep, sell: computeSellPrice(dep, m.type, m.value), st: pkgItemState(it) };
    }).sort((a, b) => (a.st.ok === b.st.ok ? a.sell - b.sell || a.i - b.i : a.st.ok ? -1 : 1)); // 최저가가 맨 위 (PO 11-25)
  }
  function pkdRange() {
    const inv = state.inventory;
    const from = state.pkgView.from || (inv[0] && inv[0].date) || "";
    const to = state.pkgView.to || (inv.length && inv[inv.length - 1].date) || "";
    return { from, to, rows: inv.filter((r) => (!from || r.date >= from) && (!to || r.date <= to)) };
  }
  function pkgDailyHtml() {
    const items = pkdItems();
    const { from, to, rows } = pkdRange();
    const pages = Math.max(1, Math.ceil(rows.length / PKD_PAGE));
    if (state.pkgView.page >= pages) state.pkgView.page = pages - 1;
    const pg = state.pkgView.page;
    const slice = rows.slice(pg * PKD_PAGE, (pg + 1) * PKD_PAGE);
    const multi = items.length >= 2;
    const okItems = items.filter((x) => x.st.ok);
    const cheapest = okItems.length ? okItems.reduce((a, b) => (b.sell < a.sell ? b : a)) : null;
    const body = slice.map((row) => {
      const d = row.date;
      const roomSell = computeSellPrice(row.price, row.margin_type, row.margin_value);
      const roomOff = row.closed === true;
      const soldout = (Number(row.stock) || 0) <= 0;
      const pkgOn = !roomOff && row.pkg_sale !== "N";
      const rowCls = soldout ? "pkd-soldout" : !pkgOn ? "pkd-offrow" : "";
      const open = multi && !!state.pkgView.open[d];
      const rs = open ? items.length : 1;
      const dateCell = `<td rowspan="${rs}" class="pkd-date"><div class="pkd-d">${escapeHtml(d)}</div>${soldout ? '<span class="pkd-so">SOLD OUT</span>' : ""}</td>`;
      const roomCell = `<td rowspan="${rs}" class="pkd-room"><div class="pkd-amt">${pkdWon(roomSell)}</div><div class="pkd-sub">${pkdWon(row.price)} + ${escapeHtml(pkdMargin(row.margin_type, row.margin_value))}${row.margin_source === "manual" ? ' <span class="pkd-tag m">개별</span>' : ""}</div></td>`;
      const swCell = `<td rowspan="${rs}">${roomOff
        ? `<span class="pkd-sw off locked" title="숙소(PMS) 마감 — 패키지도 판매하지 않습니다">OFF</span><div class="pkd-sub">숙소 마감</div>`
        : `<button type="button" class="pkd-sw ${pkgOn ? "on" : "off"}" data-pkd-sw="${escapeAttr(d)}">${pkgOn ? "ON" : "OFF"}</button>`}</td>`;
      const tailCells = `<td rowspan="${rs}" class="pkd-cut">${escapeHtml(String(row.cutoff_days_before_checkin))}</td><td rowspan="${rs}"><button type="button" class="btn btn-sm pkd-edit" data-pkd-edit="${escapeAttr(d)}">수정</button></td>`;
      const foldBtn = (isOpen) => `<button type="button" class="pkd-fold ${isOpen ? "on" : ""}" data-pkd-open="${escapeAttr(d)}">${isOpen ? "▾ 접기" : `▸ 티켓 ${items.length}종 펼치기`}</button>`;
      const ticketCells = (x, extra, btn) => {
        const off = !x.st.ok;
        return `<td class="pkd-pkg ${off ? "pkd-dim" : ""}"><div class="pkd-amt pkg">${pkdWon(roomSell + x.sell)}${extra ? "~" : ""}</div>${off ? `<div class="pkd-sub">${escapeHtml(x.st.label)}</div>` : ""}</td>
          <td class="pkd-cpn ${off ? "pkd-dim" : ""}"><div class="pkd-cpn-wrap"><div class="pkd-cpn-txt"><div class="pkd-cpn-n">${escapeHtml(x.spec ? x.spec.coupon_name || "" : "(스펙 없음)")}</div><div class="pkd-sub">${escapeHtml(x.tp ? x.tp.name_en : "")} · LV.${escapeHtml(String(x.it.level))}${extra ? ` · <b>최저가</b> (외 ${items.length - 1}종)` : ""}</div></div>${btn || ""}</div></td>
          <td class="pkd-tk ${off ? "pkd-dim" : ""}"><div class="pkd-amt">${pkdWon(x.sell)}</div><div class="pkd-sub">${pkdWon(x.dep)} + ${escapeHtml(pkdMargin(x.m.type, x.m.value))}${x.m.source === "manual" ? ' <span class="pkd-tag m">개별</span>' : ""}</div></td>`;
      };
      if (!items.length) return `<tr class="${rowCls}">${dateCell}<td>—</td><td colspan="2" class="muted">결합 티켓 없음</td>${roomCell}${swCell}${tailCells}</tr>`;
      if (!open) {
        // 접힌 줄 = 최저가 쿠폰 하나 (PO 11-25)
        const x = cheapest || items[0];
        return `<tr class="${rowCls}">${dateCell}${ticketCells(x, multi, multi ? foldBtn(false) : "")}${roomCell}${swCell}${tailCells}</tr>`;
      }
      return items.map((x, n) => `<tr class="${rowCls} ${n ? "pkd-sub-row" : ""}">${n === 0 ? dateCell : ""}${ticketCells(x, false, n === 0 ? foldBtn(true) : "")}${n === 0 ? roomCell + swCell + tailCells : ""}</tr>`).join("");
    }).join("");
    return `
      <div class="pkd-toolbar">
        <div class="pkd-tb-group">
          <span class="pkd-tb-k">기간</span>
          <input type="date" id="pkd_from" value="${escapeAttr(from)}" /><span>~</span><input type="date" id="pkd_to" value="${escapeAttr(to)}" />
          <button type="button" class="btn" id="pkd_go">조회</button>
        </div>
        <div class="pkd-tb-group pkd-tb-bulk">
          <span class="pkd-tb-k">이 기간 일괄</span>
          <label>컷오프 <input type="text" id="pkd_bulk_cut" inputmode="numeric" placeholder="변경없음" /></label>
          <label>패키지 판매 <select id="pkd_bulk_sale"><option value="">변경없음</option><option value="Y">ON</option><option value="N">OFF</option></select></label>
          <button type="button" class="btn btn-primary" id="pkd_bulk_go">일괄 적용</button>
        </div>
        <span style="flex:1"></span>
        ${multi ? `<div class="pkd-tb-group"><button type="button" class="btn" id="pkd_open_all">전체 펼치기</button><button type="button" class="btn" id="pkd_close_all">전체 접기</button></div>` : ""}
      </div>
      <div class="product-inv-wrap">
        <table class="room-list-table product-inv-table pkd-table">
          <thead><tr><th style="width:120px">날짜(체크인)</th><th>패키지 판매가<div class="pkd-sub">숙소 + 티켓 1장</div></th><th>쿠폰명</th><th>티켓 판매가<div class="pkd-sub">입금가 + 마진</div></th><th>숙소 판매가<div class="pkd-sub">입금가 + 마진</div></th><th style="width:110px">판매 ON/OFF</th><th style="width:80px">컷오프</th><th style="width:80px">수정</th></tr></thead>
          <tbody id="pf_pkd_tbody">${body || `<tr><td colspan="8" class="muted" style="padding:16px">이 기간에 재고·요금이 없습니다.</td></tr>`}</tbody>
        </table>
      </div>
      <div class="pkd-pager">
        <span>${pg + 1} / ${pages} · ${rows.length}일</span>
        <span style="flex:1"></span>
        <button type="button" class="btn btn-sm" id="pkd_prev" ${pg <= 0 ? "disabled" : ""}>‹</button>
        <b>${pg + 1} / ${pages} 페이지</b>
        <button type="button" class="btn btn-sm" id="pkd_next" ${pg >= pages - 1 ? "disabled" : ""}>›</button>
      </div>
      <p class="field-hint" style="margin-top:8px">판매 ON/OFF = 그날 패키지만 판매하거나 멈춥니다. <b>숙소(PMS) 마감인 날은 패키지도 OFF로 고정</b>됩니다 · 연박 중 하루라도 OFF면 예약할 수 없습니다. 티켓 판매가는 날짜와 상관없이 같습니다.</p>`;
  }

  /* 팝업이 떠 있는 동안 뒤 화면 스크롤 고정 */
  function pkdLock(on) {
    const m = document.getElementById("main");
    if (on) { document.body.dataset.pkdOv = document.body.style.overflow || ""; document.body.style.overflow = "hidden"; if (m) { m.dataset.pkdOv = m.style.overflow || ""; m.style.overflow = "hidden"; } }
    else { document.body.style.overflow = document.body.dataset.pkdOv || ""; if (m) m.style.overflow = m.dataset.pkdOv || ""; }
  }

  /** [수정] 팝업 — 그날 숙소 설정 + 결합 티켓 설정(티켓은 모든 날짜 공통). [적용] 후 하단 [저장]으로 확정 */
  function openPkgDayModal(date) {
    const row = state.inventory.find((r) => r.date === date);
    if (!row) return;
    const items = pkdItems();
    const roomOff = row.closed === true;
    const manual = row.margin_source === "manual";
    const wrap = document.createElement("div");
    wrap.className = "rsv-modal-back pkd-modal-wrap";
    wrap.innerHTML = `<div class="rsv-modal pkd-modal" role="dialog" aria-modal="true">
      <div class="pkd-modal-h"><div><div class="pkd-modal-t">${escapeHtml(date)} 패키지 설정</div><div class="pkd-sub">숙소는 이 날짜만 · 티켓은 모든 날짜에 함께 바뀝니다</div></div><button type="button" class="pkd-x" data-x aria-label="닫기">✕</button></div>
      <div class="pkd-modal-b">
        <section class="pkd-sec">
          <div class="pkd-sec-h">숙소 <span>이 날짜만</span></div>
          <div class="pkd-facts">
            <div><span>입금가</span><b>${pkdWon(row.price)}원</b></div>
            <div><span>잔여 객실</span><b>${escapeHtml(String(row.stock))}실</b></div>
            <div><span>숙소 판매 (PMS)</span><b class="${roomOff ? "pkd-red" : "pkd-green"}">${roomOff ? "OFF · 마감" : "ON"}</b></div>
            <div><span>숙소 판매가</span><b id="pm_rs"></b></div>
          </div>
          <div class="pkd-form">
            <label class="pkd-f"><span>마진</span><div class="pkd-f-in"><select id="pm_mt"><option value="" ${!manual ? "selected" : ""}>상속 (기본값)</option><option value="amount" ${manual && row.margin_type === "amount" ? "selected" : ""}>마진금액</option><option value="rate" ${manual && row.margin_type === "rate" ? "selected" : ""}>마진율%</option></select>
              <input type="text" id="pm_mv" inputmode="numeric" value="${escapeAttr(String(row.margin_value ?? ""))}" ${!manual ? "disabled" : ""}/></div></label>
            <label class="pkd-f"><span>컷오프 N</span><div class="pkd-f-in"><input type="text" id="pm_cut" inputmode="numeric" value="${escapeAttr(String(row.cutoff_days_before_checkin))}"/><em>체크인 N일 전 00:00부터 예약 불가 · 패키지 권장 3</em></div></label>
            <label class="pkd-f"><span>최소박 / 최대박</span><div class="pkd-f-in"><input type="number" id="pm_min" min="1" value="${escapeAttr(String(row.min_stay_nights))}"/><span>/</span><input type="number" id="pm_max" min="1" value="${escapeAttr(String(row.max_stay_nights))}"/></div></label>
            <div class="pkd-f"><span>패키지 판매</span><div class="pkd-f-in">${roomOff
              ? `<b class="pkd-red">OFF</b><em>숙소 마감이라 바꿀 수 없습니다</em>`
              : `<label class="pkd-chk"><input type="radio" name="pm_sale" value="Y" ${row.pkg_sale !== "N" ? "checked" : ""}/> ON</label><label class="pkd-chk"><input type="radio" name="pm_sale" value="N" ${row.pkg_sale === "N" ? "checked" : ""}/> OFF</label>`}</div></div>
          </div>
        </section>
        <section class="pkd-sec">
          <div class="pkd-sec-h">결합 티켓 <span>모든 날짜 공통</span></div>
          ${items.length ? `<table class="pkd-mtable"><thead><tr><th>쿠폰명</th><th>입금가</th><th>마진</th><th>값</th><th>판매가</th><th>수량 한도</th><th>상태</th></tr></thead><tbody>${items.map((x) => {
            const man = x.it.margin_source === "manual";
            return `<tr data-pi="${x.i}"><td class="pkd-mt-name"><div class="pkd-cpn-n">${escapeHtml(x.spec ? x.spec.coupon_name || "" : "")}</div><div class="pkd-sub">${escapeHtml(x.tp ? x.tp.name_en : "")} · LV.${escapeHtml(String(x.it.level))}</div></td>
              <td>${pkdWon(x.dep)}</td>
              <td><select class="pm-tt"><option value="" ${!man ? "selected" : ""}>상속 · ${escapeHtml(pkgMarginSourceLabel(man ? "" : x.m.source))}</option><option value="amount" ${man && x.m.type === "amount" ? "selected" : ""}>마진금액</option><option value="rate" ${man && x.m.type === "rate" ? "selected" : ""}>마진율%</option></select></td>
              <td><input type="text" class="pm-tv" inputmode="numeric" value="${escapeAttr(man ? String(x.it.margin_value ?? "") : x.m.value)}" ${!man ? "disabled" : ""}/></td>
              <td class="pm-ts"><b>${pkdWon(x.sell)}</b></td>
              <td><input type="text" class="pm-tl" inputmode="numeric" value="${escapeAttr(String(x.it.limit ?? ""))}" placeholder="제한 없음"/></td>
              <td><span class="pkd-st ${x.st.ok ? "ok" : ""}">${escapeHtml(x.st.label)}</span></td></tr>`;
          }).join("")}</tbody></table>` : `<p class="muted">결합 티켓이 없습니다. 탭1 ⑤에서 추가하세요.</p>`}
        </section>
      </div>
      <div class="pkd-modal-f"><span class="pkd-sub">[적용]하면 표에 바로 보이고, 하단 [저장]을 눌러야 확정됩니다.</span><span style="flex:1"></span><button type="button" class="btn" data-x>닫기</button><button type="button" class="btn btn-primary" id="pm_apply">적용</button></div>
    </div>`;
    document.body.appendChild(wrap);
    pkdLock(true);
    const close = () => { wrap.remove(); pkdLock(false); };
    wrap.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", close));
    wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
    const $ = (sel) => wrap.querySelector(sel);
    const roomPrev = () => {
      const t = $("#pm_mt").value;
      $("#pm_rs").textContent = t ? `${pkdWon(computeSellPrice(row.price, t, $("#pm_mv").value))}원` : (() => { const dm = row.margin_source === "manual" ? getPkgRoomMargin(rooms.find((r) => r.id === state.room_id)?.rm_typ_cd) : { type: row.margin_type, value: row.margin_value }; return `${pkdWon(computeSellPrice(row.price, dm.type, dm.value))}원 (기본값)`; })();
    };
    $("#pm_mt").addEventListener("change", () => { $("#pm_mv").disabled = !$("#pm_mt").value; roomPrev(); });
    $("#pm_mv").addEventListener("input", roomPrev);
    roomPrev();
    wrap.querySelectorAll("tr[data-pi]").forEach((tr) => {
      const x = items.find((y) => String(y.i) === tr.getAttribute("data-pi"));
      const upd = () => {
        const t = tr.querySelector(".pm-tt").value;
        tr.querySelector(".pm-tv").disabled = !t;
        const m = t ? { type: t, value: tr.querySelector(".pm-tv").value } : getPkgTicketMargin(x.it.coupon_id, x.it.cat1, x.it.cat2);
        tr.querySelector(".pm-ts").innerHTML = `<b>${pkdWon(computeSellPrice(x.dep, m.type, m.value))}</b>`;
      };
      tr.querySelector(".pm-tt").addEventListener("change", upd);
      tr.querySelector(".pm-tv").addEventListener("input", upd);
    });
    $("#pm_apply").addEventListener("click", async () => {
      // 바뀐 항목만 모아 확인 (PO 11-25 — 민감정보 변경 확인)
      const diffs = [];
      const curM = row.margin_source === "manual" ? acfMargin(row.margin_type, row.margin_value) : `상속 (${acfMargin(row.margin_type, row.margin_value)})`;
      const nt = $("#pm_mt").value;
      const newM = nt ? acfMargin(nt, String($("#pm_mv").value || "").trim()) : `상속 (${acfMargin(getPkgRoomMargin(rooms.find((r) => r.id === state.room_id)?.rm_typ_cd).type, getPkgRoomMargin(rooms.find((r) => r.id === state.room_id)?.rm_typ_cd).value)})`;
      if ((row.margin_source === "manual") !== !!nt || (nt && (nt !== row.margin_type || String($("#pm_mv").value || "").trim() !== String(row.margin_value)))) diffs.push(["숙소 마진", curM, newM]);
      const nCut = Math.max(0, parseInt(String($("#pm_cut").value || "").replace(/\D/g, ""), 10) || 0);
      if (nCut !== row.cutoff_days_before_checkin) diffs.push(["컷오프", row.cutoff_days_before_checkin, nCut]);
      const nMin = Math.max(1, parseInt($("#pm_min").value, 10) || 1);
      const nMax = Math.max(nMin, parseInt($("#pm_max").value, 10) || 30);
      if (nMin !== row.min_stay_nights) diffs.push(["최소박", row.min_stay_nights, nMin]);
      if (nMax !== row.max_stay_nights) diffs.push(["최대박", row.max_stay_nights, nMax]);
      const sl = wrap.querySelector('input[name="pm_sale"]:checked');
      if (sl && sl.value !== (row.pkg_sale === "N" ? "N" : "Y")) diffs.push(["패키지 판매", row.pkg_sale === "N" ? "OFF" : "ON", sl.value === "N" ? "OFF" : "ON"]);
      wrap.querySelectorAll("tr[data-pi]").forEach((tr) => {
        const it = state.pkg_tickets[parseInt(tr.getAttribute("data-pi"), 10)];
        if (!it) return;
        const nm = (pkgItemInfo(it).spec || {}).coupon_name || "티켓";
        const tt = tr.querySelector(".pm-tt").value;
        const tv = String(tr.querySelector(".pm-tv").value || "").trim();
        const was = it.margin_source === "manual";
        const curT = was ? acfMargin(it.margin_type, it.margin_value) : "상속";
        const newT = tt ? acfMargin(tt, tv) : "상속";
        if (was !== !!tt || (tt && (tt !== it.margin_type || tv !== String(it.margin_value)))) diffs.push([`${nm} 마진 (모든 날짜)`, curT, newT]);
        const lr = String(tr.querySelector(".pm-tl").value || "").replace(/\D/g, "");
        const nl = lr === "" ? "" : String(parseInt(lr, 10));
        if (nl !== String(it.limit ?? "")) diffs.push([`${nm} 수량 한도`, String(it.limit ?? "") === "" ? "제한 없음" : it.limit, nl === "" ? "제한 없음" : nl]);
      });
      if (!diffs.length) { close(); return; }
      if (!(await adminConfirm({ title: `${date} 패키지 설정을 변경하시겠습니까?`, rows: diffs, note: "티켓 마진·한도는 모든 날짜에 함께 바뀝니다. 하단 [저장]을 눌러야 확정됩니다.", okText: "변경" }))) return;
      const t = $("#pm_mt").value;
      if (t) { row.margin_source = "manual"; row.margin_type = t; row.margin_value = String($("#pm_mv").value || "").trim(); }
      else { row.margin_source = "master"; }
      row.cutoff_days_before_checkin = Math.max(0, parseInt(String($("#pm_cut").value || "").replace(/\D/g, ""), 10) || 0);
      row.min_stay_nights = Math.max(1, parseInt($("#pm_min").value, 10) || 1);
      row.max_stay_nights = Math.max(row.min_stay_nights, parseInt($("#pm_max").value, 10) || 30);
      const sale = wrap.querySelector('input[name="pm_sale"]:checked');
      if (sale) row.pkg_sale = sale.value === "N" ? "N" : "Y";
      wrap.querySelectorAll("tr[data-pi]").forEach((tr) => {
        const it = state.pkg_tickets[parseInt(tr.getAttribute("data-pi"), 10)];
        if (!it) return;
        const tt = tr.querySelector(".pm-tt").value;
        if (tt) { it.margin_source = "manual"; it.margin_type = tt; it.margin_value = String(tr.querySelector(".pm-tv").value || "").trim(); }
        else { it.margin_source = "master"; it.margin_type = ""; it.margin_value = ""; }
        const raw = String(tr.querySelector(".pm-tl").value || "").replace(/\D/g, "");
        it.limit = raw === "" ? "" : String(parseInt(raw, 10));
      });
      close();
      render();
    });
  }
  function wirePkgDaily() {
    const tb = document.getElementById("pf_pkd_tbody");
    if (!tb) return;
    tb.querySelectorAll("[data-pkd-open]").forEach((b) => b.addEventListener("click", () => {
      const d = b.getAttribute("data-pkd-open");
      state.pkgView.open[d] = !state.pkgView.open[d];
      render();
    }));
    tb.querySelectorAll("[data-pkd-sw]").forEach((b) => b.addEventListener("click", async () => {
      const row = state.inventory.find((r) => r.date === b.getAttribute("data-pkd-sw"));
      if (!row || row.closed === true) return;
      const cur = row.pkg_sale === "N" ? "OFF" : "ON";
      const nxt = cur === "ON" ? "OFF" : "ON";
      if (!(await adminConfirm({ title: "패키지 판매를 변경하시겠습니까?", rows: [[`${row.date} 패키지 판매`, cur, nxt]], note: nxt === "OFF" ? "OFF로 바꾸면 이 날짜가 들어간 패키지 예약을 받지 않습니다. 하단 [저장]을 눌러야 확정됩니다." : "하단 [저장]을 눌러야 확정됩니다." }))) return;
      row.pkg_sale = nxt === "OFF" ? "N" : "Y";
      render();
    }));
    tb.querySelectorAll("[data-pkd-edit]").forEach((b) => b.addEventListener("click", () => openPkgDayModal(b.getAttribute("data-pkd-edit"))));
    document.getElementById("pkd_go")?.addEventListener("click", () => {
      state.pkgView.from = document.getElementById("pkd_from").value;
      state.pkgView.to = document.getElementById("pkd_to").value;
      state.pkgView.page = 0;
      render();
    });
    document.getElementById("pkd_bulk_go")?.addEventListener("click", async () => {
      const a = document.getElementById("pkd_from").value;
      const b = document.getElementById("pkd_to").value;
      const cutRaw = String(document.getElementById("pkd_bulk_cut").value || "").replace(/\D/g, "");
      const sale = document.getElementById("pkd_bulk_sale").value;
      if (cutRaw === "" && !sale) { alert("일괄로 바꿀 값(컷오프 또는 패키지 판매)을 넣으세요."); return; }
      if (!a || !b || a > b) { alert("기간을 확인하세요."); return; }
      const tgt = state.inventory.filter((r) => r.date >= a && r.date <= b);
      const rowsC = [["기간", "-", `${a} ~ ${b} (${tgt.length}일)`]];
      if (cutRaw !== "") rowsC.push(["컷오프", acfSame(tgt.map((r) => r.cutoff_days_before_checkin)), parseInt(cutRaw, 10)]);
      if (sale) rowsC.push(["패키지 판매", acfSame(tgt.map((r) => (r.pkg_sale === "N" ? "OFF" : "ON"))), sale === "N" ? "OFF" : "ON"]);
      if (!(await adminConfirm({ title: "선택 기간에 일괄 적용하시겠습니까?", rows: rowsC, note: "숙소(PMS) 마감인 날은 패키지 판매가 OFF로 고정됩니다. 하단 [저장]을 눌러야 확정됩니다.", okText: "일괄 적용" }))) return;
      let n = 0;
      state.inventory.forEach((r) => {
        if (r.date < a || r.date > b) return;
        if (cutRaw !== "") r.cutoff_days_before_checkin = parseInt(cutRaw, 10);
        if (sale === "Y" || sale === "N") r.pkg_sale = sale;
        n++;
      });
      state.pkgView.from = a; state.pkgView.to = b;
      render();
    });
    document.getElementById("pkd_open_all")?.addEventListener("click", () => { pkdRange().rows.forEach((r) => { state.pkgView.open[r.date] = true; }); render(); });
    document.getElementById("pkd_close_all")?.addEventListener("click", () => { state.pkgView.open = {}; render(); });
    document.getElementById("pkd_prev")?.addEventListener("click", () => { state.pkgView.page = Math.max(0, state.pkgView.page - 1); render(); });
    document.getElementById("pkd_next")?.addEventListener("click", () => { state.pkgView.page += 1; render(); });
  }

  function render() {
    const room = rooms.find((r) => r.id === state.room_id);
    const placeId = room?.place_id || "";
    // 재고·요금은 객실(room.inventory) 소스(읽기전용), 예약조건은 기존 state.inventory 유지 — 매 렌더 병합
    {
      const roomInv = Array.isArray(room?.inventory) ? room.inventory : [];
      const condMap = invMapFromRows(state.inventory);
      state.inventory = roomInv.map((ri) => {
        const c = condMap.get(ri.date);
        // 관리자가 개별 설정한(manual) 마진만 유지, 그 외(상속/미설정)는 공통관리 마스터 최신값 반영
        const isManual = c && c.margin_source === "manual" && (c.margin_type === "amount" || c.margin_type === "rate");
        // 공통관리 마진 마스터(객실 타입별) 디폴트 — 패키지 상품은 패키지 마진(숙소분) 마스터
        const dm = state.product_type === PRODUCT_TYPE.PACKAGE ? getPkgRoomMargin(room?.rm_typ_cd) : getMarginMaster(room?.rm_typ_cd);
        return normalizeInventoryRow({
          date: ri.date,
          price: ri.price,
          stock: ri.stock,
          closed: ri.closed,
          checkin_allowed: c ? c.checkin_allowed : true,
          min_stay_nights: c ? c.min_stay_nights : 1,
          max_stay_nights: c ? c.max_stay_nights : 30,
          cutoff_days_before_checkin: c ? c.cutoff_days_before_checkin : 0,
          pkg_sale: c ? c.pkg_sale : "Y",
          margin_type: isManual ? c.margin_type : dm.type,
          margin_value: isManual ? c.margin_value : dm.value,
          margin_source: isManual ? "manual" : "master",
        });
      });
    }
    // 숙소 → 객실 (라이브 동일) · PMS 상품 ID 예시값
    const placeOptsF = `<option value="" ${state.place_id ? "" : "selected"}>숙소 선택</option>` + places.map((p) => `<option value="${escapeAttr(p.id)}" ${p.id === state.place_id ? "selected" : ""}>${escapeHtml(p.place_name)}</option>`).join("");
    const roomOptsF = rooms.filter((r) => r.place_id === state.place_id)
      .map((r) => `<option value="${escapeAttr(r.id)}" ${state.room_id === r.id ? "selected" : ""}>${escapeHtml(r.room_name || r.room_code || "")} (${escapeHtml(r.rm_typ_cd || "")})</option>`).join("");
    if (state.pms_linked && room && state.itm_room !== state.room_id) {
      state.itm_id = existing && existing.room_id === state.room_id && existing.itm_id ? existing.itm_id : pmsItmIdForRoom(room);
      state.itm_room = state.room_id;
    }
    const nClamped = Math.min(CANCEL_N_SELECT_MAX, Math.max(0, parseInt(String(state.cancel_free_days_before), 10) || 0));
    const cancelNOptions = Array.from({ length: CANCEL_N_SELECT_MAX + 1 }, (_, i) => {
      const sel = i === nClamped ? "selected" : "";
      return `<option value="${i}" ${sel}>${i}</option>`;
    }).join("");

    const listDailyBlock = `
        <div class="toolbar" style="margin:12px 0;">
          <button type="button" class="btn" id="pf_inv_add">행 추가 (날짜 직접 수정 가능)</button>
        </div>
        <div class="product-inv-wrap">
          <table class="room-list-table product-inv-table">
            <thead><tr>
              <th>날짜(체크인)</th><th>판매가</th><th>재고</th><th>체크인허용</th><th>최소박</th><th>최대박</th><th>컷오프N</th><th></th>
            </tr></thead>
            <tbody id="pf_inv_tbody">${invRowsHtml()}</tbody>
          </table>
        </div>`;

    const calendarDailyBlock = `
        <div class="toolbar" style="margin:12px 0;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn" id="pf_inv_add">행 추가 (다음 날짜)</button>
        </div>
        <div class="pf-cal-layout">
          <div class="pf-cal-left">
            <div class="pf-cal-toolbar">
              <button type="button" class="btn" id="pf_cal_prev" aria-label="이전 달">◀</button>
              <input type="month" id="pf_cal_month_input" value="${escapeAttr(state.calMonth)}" />
              <button type="button" class="btn" id="pf_cal_next" aria-label="다음 달">▶</button>
            </div>
            <p class="pf-cal-legend"><span class="pf-legend-swatch pf-legend-swatch--closed"></span> 재고 0 또는 체크인 불가 · 주말 열은 배경 구분</p>
            <div id="pf_cal_grid" class="pf-cal-grid-wrap">${calGridHtml()}</div>
          </div>
          <aside class="pf-cal-aside" id="pf_cal_detail">${calAsideHtml()}</aside>
        </div>`;

    main.innerHTML = `
      <div class="page-back-row"><a href="#/products" class="btn">‹ Back</a></div>
      <h2 class="page-title">${isEdit ? `상품 수정 — ${escapeHtml(state.name_ko || state.name_en || state.product_code)}` : "상품 등록"}</h2>
      <p class="page-desc">코드 <code>${escapeHtml(state.product_code)}</code> · 객실 1개당 상품 개수 제한 없음 · 취소정책은 상품만 적용(§5.10) · <strong>탭 2</strong>에서 일자별 재고·요금 관리</p>

      <div class="pf-form-tabs" role="tablist" aria-label="상품 등록 단계">
        <button type="button" role="tab" class="pf-tab ${state.pfTab === 1 ? "is-active" : ""}" id="pf_tab1" aria-selected="${state.pfTab === 1 ? "true" : "false"}">탭1 — 상품 마스터·취소정책</button>
        <button type="button" role="tab" class="pf-tab ${state.pfTab === 2 ? "is-active" : ""}" id="pf_tab2" aria-selected="${state.pfTab === 2 ? "true" : "false"}">탭2 — 재고·요금</button>
      </div>

      <div id="pf_panel1" class="pf-tab-panel" style="display:${state.pfTab === 1 ? "block" : "none"}">
      <div class="card pf-live">
        <h3 class="pf-live-h">상품 기본 정보</h3>
        <div class="pf-live-note">콘텐츠 소유(v1.5): 객실 설명·안내·정책은 객실(S04)에서 관리. 상품 탭1은 상품명·판매기간·투숙기간·취소정책. 마진·예약조건은 탭2 재고·요금(S06-B).</div>
        <div class="pf-live-row"><span class="pf-live-k">연동 모드 <i>*</i></span><div>
          <label class="pf-radio"><input type="radio" name="pf_mode" value="PMS" ${state.pms_linked ? "checked" : ""} ${isEdit ? "disabled" : ""}/> PMS연동</label>
          <label class="pf-radio"><input type="radio" name="pf_mode" value="MANUAL" ${!state.pms_linked ? "checked" : ""} ${isEdit ? "disabled" : ""}/> 수기관리</label>
          <div class="pf-live-hint">등록 후 변경 불가. 전환 시 현재 상품 OFF 후 신규 생성.</div></div></div>
        <div class="pf-live-row"><span class="pf-live-k">숙소 <i>*</i></span><div>
          <select id="pf_place" style="min-width:200px">${placeOptsF}</select></div></div>
        <div class="pf-live-row"><span class="pf-live-k">객실 <i>*</i></span><div>
          ${state.place_id
            ? `<select id="pf_room" style="min-width:260px"><option value="" ${state.room_id ? "" : "selected"}>객실 선택</option>${roomOptsF}</select>`
            : `<select id="pf_room" style="min-width:260px" disabled><option value="">숙소를 먼저 선택하세요</option></select>`}</div></div>
        ${state.pms_linked ? `<div class="pf-live-row"><span class="pf-live-k">PMS 상품 ID (ITM_ID)</span><div>
          <input type="text" id="pf_itm" value="${escapeAttr(state.itm_id)}" readonly />
          ${state.pms_linked ? `<div class="pf-live-hint">객실을 고르면 PMS 상품 정보에서 자동으로 채워집니다. <span style="color:#b45309">(프로토타입 예시값)</span>${state.product_type === PRODUCT_TYPE.PACKAGE ? " · 패키지도 객실은 이 룸온리 상품 코드로 예약합니다 [가정 — 하이원 확인 필요]" : ""}</div>` : ""}</div></div>` : ""}
        <div class="pf-live-row"><span class="pf-live-k">상품 유형 <i>*</i></span><div>
          <select id="pf_type" ${isEdit ? "disabled" : ""}>
            <option value="${PRODUCT_TYPE.ROOM_ONLY}" ${state.product_type === PRODUCT_TYPE.ROOM_ONLY ? "selected" : ""}>ROOM_ONLY (룸온리)</option>
            <option value="${PRODUCT_TYPE.PACKAGE}" ${state.product_type === PRODUCT_TYPE.PACKAGE ? "selected" : ""}>PACKAGE (패키지)</option>
          </select>
          <div class="pf-live-hint">${isEdit ? "등록 후 변경 불가." : "패키지를 고르면 아래에 ⑤ 결합 티켓, 탭2에 결합 티켓 판매가가 나타납니다. 위에서 입력한 값은 그대로 유지됩니다."}</div></div></div>
        <div class="pf-live-row"><span class="pf-live-k">상품명 <i>*</i></span><div><input type="text" id="pf_name_ko" value="${escapeAttr(state.name_ko)}" placeholder="관리용 국문 상품명 (예: 인바운드/해외홈페이지-VST)" /></div></div>
        <div class="pf-live-row"><span class="pf-live-k">상품명 (EN) <i>*</i></span><div><input type="text" id="pf_name_en" value="${escapeAttr(state.name_en)}" placeholder="e.g. Valley Standard Twin" /></div></div>
        <div class="pf-live-row"><span class="pf-live-k">상품명 (ZH)</span><div><input type="text" id="pf_name_zh" value="${escapeAttr(state.name_zh)}" placeholder="中文(简体)" /></div></div>
        <div class="pf-live-row"><span class="pf-live-k">상품명 (zh-hant)</span><div><input type="text" id="pf_name_zh_hant" value="${escapeAttr(state.name_zh_hant)}" placeholder="中文(繁體)" /></div></div>
        <div class="pf-live-row"><span class="pf-live-k">노출 여부</span><div>
          <select id="pf_vis"><option value="Y" ${state.visibility === "Y" ? "selected" : ""}>SHOW (Y)</option><option value="N" ${state.visibility === "N" ? "selected" : ""}>HIDE (N)</option></select></div></div>

        <h3 class="pf-live-h">판매 기간</h3>
        <div class="pf-live-row"><span class="pf-live-k">기간</span><div class="pf-live-range">
          <input type="date" id="pf_sale_s" value="${escapeAttr(state.sale_start_date)}" /> ~ <input type="date" id="pf_sale_e" value="${escapeAttr(state.sale_end_date)}" /></div></div>

        <h3 class="pf-live-h">입실 기간 (Stay Period)</h3>
        <div class="pf-live-row"><span class="pf-live-k">입실 가능 기간</span><div>
          <div class="pf-live-range"><input type="date" id="pf_stay_s" value="${escapeAttr(state.stay_start_date)}" /> ~ <input type="date" id="pf_stay_e" value="${escapeAttr(state.stay_end_date)}" /></div>
          <div class="pf-live-hint">비우면 제한 없음(재고/판매기간만 적용). 둘 다 채워야 하며, 투숙 일자 전부가 이 구간에 포함되어야 예약 가능합니다. PMS 동기화는 덮어쓰지 않습니다.</div></div></div>

        ${pkgInfoHtml()}
        <h3 class="pf-live-h">④ 취소 정책</h3>
        ${state.pms_linked ? `
        <div class="pf-live-hint" style="margin:0 0 8px">PMS 연동 상품 — 기본은 API 9 표시·동결 / 취소 대조는 API 10. 관리자 취소 정책 사용 시 표시·동결·취소 대조가 수기 상품과 동일하게 Admin 정책을 따릅니다.</div>
        <div class="pf-api9">
          <div class="pf-api9-t">PMS 기본 정책 (참고 · API 9)</div>
          <table><thead><tr><th>기준일</th><th>위약금율</th></tr></thead><tbody>
            <tr><td>4일전</td><td>0% 위약금</td></tr><tr><td>3일전</td><td>100% 위약금</td></tr><tr><td>2일전</td><td>100% 위약금</td></tr>
            <tr><td>1일전</td><td>100% 위약금</td></tr><tr><td>당일 24시 이전</td><td>100% 위약금</td></tr><tr><td>당일 24시 이후(NO SHOW)</td><td>100% 위약금</td></tr>
          </tbody></table>
          <div class="pf-live-hint" style="margin-top:4px">프로토타입 예시값 — 2026-08-06 확인한 하이원 해외(EXT) 규정</div>
        </div>
        <label class="pf-override"><input type="checkbox" id="pf_cancel_override" ${state.admin_cancel_override ? "checked" : ""}/> <b>관리자 취소 정책 사용 (PMS 정책 강제 덮어쓰기)</b>
          <span class="pf-live-hint" style="display:block;margin-left:22px">켜면 표시·신규 주문 동결·취소 대조가 Admin 정책을 따릅니다. 기존 주문 동결은 바뀌지 않습니다.</span></label>` : ""}
        ${!state.pms_linked || state.admin_cancel_override ? `
        <div class="pf-live-row"><span class="pf-live-k">유형</span><div>
          <input type="hidden" id="pf_cancel_t" value="${escapeAttr(state.cancel_policy_type)}" />
          <div class="pf-cx-btns">
            <button type="button" class="btn js-cx-type ${state.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS ? "btn-primary" : ""}" data-v="${PRODUCT_CANCEL_POLICY.FREE_N_DAYS}">체크인 N일 전 무료취소</button>
            <button type="button" class="btn js-cx-type ${state.cancel_policy_type === PRODUCT_CANCEL_POLICY.NON_REFUNDABLE ? "btn-primary" : ""}" data-v="${PRODUCT_CANCEL_POLICY.NON_REFUNDABLE}">환불불가</button>
          </div>
          <div class="pf-live-hint">수기 상품은 두 가지 중 하나만 고릅니다. N=0은 체크인 당일까지 무료취소입니다.</div>
          ${state.cancel_policy_type === PRODUCT_CANCEL_POLICY.NON_REFUNDABLE ? `<div class="pf-live-hint" style="color:#b91c1c">환불불가 — 언제 취소해도 위약금 100%이며 날짜별 구간이 없습니다. 고객 화면에는 빨간 굵은 글씨로 보이고, 예약 뒤 고객 [취소] 버튼은 숨겨집니다.</div>` : ""}</div></div>
        <div class="pf-live-row"><span class="pf-live-k">무료취소 N일 전</span><div>
          <select id="pf_cancel_n" class="pf-cancel-n-select" aria-label="체크인 며칠 전까지 무료취소" ${state.cancel_policy_type === PRODUCT_CANCEL_POLICY.NON_REFUNDABLE ? "disabled" : ""}>${cancelNOptions}</select>
          <span class="pf-live-hint">체크인 당일=0, 하루 전=1 … (N=3 → 체크인 4일 전 23:59까지 무료)</span></div></div>` : ""}
        ${state.product_type === PRODUCT_TYPE.PACKAGE ? `<p class="field-hint" style="margin-top:8px;color:#1a4fa0;">패키지는 <strong>숙소 취소 규정(하이원 기준)</strong>을 따르고 패키지 전체로만 취소됩니다. 하이원 기준(체크인 4일 전 23:59까지 무료 · 3일 전부터 환불 없음)을 따릅니다. 티켓을 1장이라도 쓰면 취소할 수 없습니다.</p>` : ""}
      </div>

      ${pkgPickHtml()}

      </div>

      <div id="pf_panel2" class="pf-tab-panel" style="display:${state.pfTab === 2 ? "block" : "none"}">
      <div class="card">
        <h3 class="section-title">재고·요금 (읽기전용) · 예약조건 (편집)</h3>
        ${(() => { const rm = rooms.find((r) => r.id === state.room_id); const pl = rm ? placeById.get(rm.place_id) : null; return `<div class="inv-editing">편집 대상 · <b>${escapeHtml(pl?.place_name || "-")}</b> › <b>${escapeHtml(rm?.room_name || "-")}</b> · 상품: <b>${escapeHtml(state.name_ko || state.name_en || state.product_code)}</b> · ${state.pms_linked ? "PMS 연동" : "수기관리"}</div>`; })()}
        <div class="notice" style="background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:9px 12px;font-size:12px;color:#713f12;margin-bottom:10px;line-height:1.7">
          <strong>컷오프 N</strong> = 체크인 <strong>N일 전 00:00(KST)부터</strong> 예약을 받지 않습니다.<br>
          예) 체크인 12-23 · 컷오프 3 → <strong>12-20 00:00부터 예약 불가</strong> (12-19까지 예약 가능)<br>
          0 = 체크인 당일까지 예약 가능 · 날짜(행)마다 따로 넣거나 ${state.product_type === PRODUCT_TYPE.PACKAGE ? "표 위 [이 기간 일괄]" : "아래 [일괄 적용]"}으로 넣습니다.<br>
          <strong>읽기 전용</strong> = 입금가 · 잔여 · 판매상태(PMS 값) / <strong>여기서 고치는 것</strong> = 마진 · 최소박 · 최대박 · 컷오프<br>
          <strong>판매가</strong> = 입금가 ÷ (1 − 마진율), 10원 단위 올림 · 또는 입금가 + 마진금액 · 마진을 정하지 않으면 전역 기본 30,000원
          ${state.product_type === PRODUCT_TYPE.PACKAGE ? `<br><strong>패키지 상품은 3을 넣습니다.</strong> 하이원 위약 기간(체크인 3일 전부터)에는 쿠폰을 하이원에 등록할 수 없어서, 그 기간에는 예약을 받지 않습니다. (하이원 기준이 바뀌면 이 값도 바꿉니다)` : ""}
        </div>
        ${state.product_type === PRODUCT_TYPE.PACKAGE ? "" : `<div class="product-bulk-bar" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;">
          <span class="product-bulk-title" style="width:100%;margin-bottom:2px;">예약조건·마진 구간 일괄</span>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">시작일
            <input type="date" id="pf_bulk_a" style="width:132px;" /></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">종료일
            <input type="date" id="pf_bulk_b" style="width:132px;" /></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">최소박
            <input type="number" id="pf_bulk_min" min="1" value="1" style="width:56px;" /></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">최대박
            <input type="number" id="pf_bulk_max" min="1" value="30" style="width:56px;" /></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">컷오프N
            <input type="text" id="pf_bulk_cut" inputmode="numeric" value="1" style="width:56px;" /></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">마진 유형
            <select id="pf_bulk_margin_type" style="width:104px;">
              <option value="">변경없음</option>
              <option value="global">전역 기본</option>
              <option value="amount">마진금액</option>
              <option value="rate">마진율%</option>
            </select></label>
          <label style="display:flex;flex-direction:column;gap:2px;font-size:10px;color:#888;">마진 값
            <input type="text" id="pf_bulk_margin_value" inputmode="numeric" style="width:76px;" /></label>
          <button type="button" class="btn btn-primary" id="pf_bulk_go" style="height:34px;">적용</button>
        </div>`}
        ${state.product_type === PRODUCT_TYPE.PACKAGE ? pkgDailyHtml() : `
        <div class="inv-toolbar">
          <span class="inv-view-btns"><button type="button" class="btn btn-sm ${state.dailyMode !== "calendar" ? "btn-primary" : ""}" data-inv-view="list">목록</button><button type="button" class="btn btn-sm ${state.dailyMode === "calendar" ? "btn-primary" : ""}" data-inv-view="calendar">달력</button></span>
          ${state.dailyMode === "calendar" ? "" : `<span class="inv-q">조회 기간 <input type="date" id="pf_inv_from" value="${escapeAttr(state.invFrom)}" /> ~ <input type="date" id="pf_inv_to" value="${escapeAttr(state.invTo)}" /> <button type="button" class="btn btn-sm" id="pf_inv_query">조회</button></span>
          <span class="inv-pager">${(() => { const n = invFiltered().length, pages = Math.max(1, Math.ceil(n / 50)); return `<button type="button" class="btn btn-sm" id="pf_inv_prev" ${state.invPage <= 0 ? "disabled" : ""}>‹</button> ${Math.min(state.invPage, pages - 1) + 1} / ${pages} · ${n} day(s) <button type="button" class="btn btn-sm" id="pf_inv_next" ${state.invPage >= pages - 1 ? "disabled" : ""}>›</button>`; })()}</span>`}
        </div>
        ${state.dailyMode === "calendar" ? invCalViewHtml() : `<div class="product-inv-wrap">
          <table class="room-list-table product-inv-table">
            <thead><tr>
              <th>날짜(체크인)</th><th>입금가</th><th>마진</th><th>판매가</th><th>잔여</th><th>판매상태</th><th>판매 ON/OFF</th><th>최소박</th><th>최대박</th><th>컷오프N</th>
            </tr></thead>
            <tbody id="pf_inv_tbody">${invRowsHtml()}</tbody>
          </table>
        </div>`}`}
      </div>
      </div>

      <div class="wizard-actions wizard-actions--sticky">
        <label class="pf-radio" style="font-size:12px"><input type="checkbox" id="pf_tr_overwrite" ${state.translate_overwrite ? "checked" : ""}/> 기존 번역 덮어쓰기</label>
        <div class="wizard-actions-trailing">
          ${isEdit ? '<button type="button" class="btn" id="pf_copy">복사하기</button>' : ""}
          <a href="#/products" class="btn">취소</a>
          <button type="button" class="btn" id="pf_translate">한 번에 번역</button>
          <button type="button" class="btn btn-primary" id="pf_save">${isEdit ? "저장" : "등록"}</button>
        </div>
      </div>
      <p id="pf_err" class="error" style="min-height:20px;"></p>
    `;

    const errEl = () => document.getElementById("pf_err");
    wirePkgDaily();
    main.querySelectorAll("[data-inv-view]").forEach((b) => b.addEventListener("click", () => { syncAllFromDomBeforeRender(); state.dailyMode = b.getAttribute("data-inv-view"); if (state.dailyMode === "calendar" && !/^\d{4}-\d{2}$/.test(state.calMonth)) state.calMonth = today.slice(0, 7); render(); }));
    document.getElementById("pf_inv_query")?.addEventListener("click", () => { syncAllFromDomBeforeRender(); state.invFrom = document.getElementById("pf_inv_from").value; state.invTo = document.getElementById("pf_inv_to").value; if (state.invFrom && state.invTo && state.invFrom > state.invTo) { alert("조회 시작일이 종료일보다 늦습니다."); return; } state.invPage = 0; render(); });
    document.getElementById("pf_inv_prev")?.addEventListener("click", () => { syncAllFromDomBeforeRender(); state.invPage--; render(); });
    document.getElementById("pf_inv_next")?.addEventListener("click", () => { syncAllFromDomBeforeRender(); state.invPage++; render(); });
    const ymShift = (k) => { const [y, m] = state.calMonth.split("-").map(Number); const d = new Date(y, m - 1 + k, 1); state.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; render(); };
    document.getElementById("pf_ical_prev")?.addEventListener("click", () => ymShift(-1));
    document.getElementById("pf_ical_next")?.addEventListener("click", () => ymShift(1));
    main.querySelectorAll("[data-cal-go]").forEach((b) => b.addEventListener("click", () => { const d = b.getAttribute("data-cal-go"); state.dailyMode = "list"; state.invFrom = d; state.invTo = ""; state.invPage = 0; render(); }));
    { // 일괄 마진 값 — 「변경없음」·「전역 기본」이면 값 칸 비활성 (A-204)
      const bt = document.getElementById("pf_bulk_margin_type"), bv = document.getElementById("pf_bulk_margin_value");
      const syncBv = () => { if (bt && bv) { const on = bt.value === "amount" || bt.value === "rate"; bv.disabled = !on; if (!on) bv.value = ""; } };
      bt?.addEventListener("change", syncBv); syncBv();
    }
    { // 수정 화면 [저장] — 바꾼 것이 없으면 비활성 (A-218). 무엇이든 입력·선택하면 켜진다
      const sv = document.getElementById("pf_save");
      if (isEdit && sv && !state._dirty) { sv.disabled = true; sv.title = "바꾼 내용이 없습니다"; }
      const mark = (e) => { if (e.target.closest && e.target.closest("#pf_inv_from, #pf_inv_to, [data-inv-view]")) return; state._dirty = true; if (sv) { sv.disabled = false; sv.title = ""; } };
      ["pf_panel1", "pf_panel2"].forEach((id) => { const p = document.getElementById(id); if (p) { // capture — 화면을 다시 그리는 칸도 그리기 전에 「바뀜」을 잡는다
        p.addEventListener("input", mark, true); p.addEventListener("change", mark, true);
        p.addEventListener("click", (e) => { if (e.target.closest && e.target.closest(".js-cx-type, [data-add-tp], .js-pkg-del, #pf_bulk_go, .tm-toggle, [data-pkd-edit]")) mark(e); }, true); } });
    }

    document.getElementById("pf_tab1")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      state.pfTab = 1;
      errEl().textContent = "";
      render();
    });
    document.getElementById("pf_tab2")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      state.pfTab = 2;
      errEl().textContent = "";
      render();
    });

    document.getElementById("pf_dm_list")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      state.dailyMode = "list";
      errEl().textContent = "";
      render();
    });
    document.getElementById("pf_dm_cal")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      state.dailyMode = "calendar";
      if (!/^\d{4}-\d{2}$/.test(state.calMonth)) state.calMonth = today.slice(0, 7);
      adjustCalSelectedForMonth();
      errEl().textContent = "";
      render();
    });

    document.getElementById("pf_cal_prev")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      const [Y, M] = state.calMonth.split("-").map((x) => parseInt(x, 10));
      const d = new Date(Y, M - 2, 1);
      state.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      adjustCalSelectedForMonth();
      errEl().textContent = "";
      render();
    });
    document.getElementById("pf_cal_next")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      const [Y, M] = state.calMonth.split("-").map((x) => parseInt(x, 10));
      const d = new Date(Y, M, 1);
      state.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      adjustCalSelectedForMonth();
      errEl().textContent = "";
      render();
    });
    document.getElementById("pf_cal_month_input")?.addEventListener("change", (e) => {
      syncAllFromDomBeforeRender();
      const v = String(e.target.value || "").trim();
      if (/^\d{4}-\d{2}$/.test(v)) state.calMonth = v;
      adjustCalSelectedForMonth();
      errEl().textContent = "";
      render();
    });

    document.getElementById("pf_cal_grid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cal-d]");
      if (!btn) return;
      syncAllFromDomBeforeRender();
      state.calSelected = btn.getAttribute("data-cal-d") || state.calSelected;
      errEl().textContent = "";
      render();
    });

    document.getElementById("pf_cal_apply")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      flushCalendarPanelToInv({ force: true });
      errEl().textContent = "";
      render();
    });

    document.getElementById("pf_room")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      errEl().textContent = "";
      render();
    });
    document.getElementById("pf_place")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      state.room_id = ""; // 숙소를 바꾸면 객실을 다시 고른다
      errEl().textContent = "";
      render();
    });
    document.querySelectorAll('input[name="pf_mode"]').forEach((r) => r.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      state.itm_room = ""; // PMS연동으로 바꾸면 상품 ID 다시 채움
      render();
    }));
    document.getElementById("pf_cancel_override")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      render();
    });
    // 한 번에 번역 (목업) — 국문 상품명 기준. '기존 번역 덮어쓰기'를 켜야 이미 있는 값도 바꿈
    document.getElementById("pf_translate")?.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      if (!state.name_ko) { errEl().textContent = "번역할 상품명(국문)을 먼저 입력하세요."; return; }
      const rm = rooms.find((r) => r.id === state.room_id);
      const base = rm?.room_name_en || rm?.room_name || "Room";
      const kind = state.product_type === PRODUCT_TYPE.PACKAGE ? "Package" : "Room Only";
      const put = (k, v) => { if (state.translate_overwrite || !state[k]) state[k] = v; };
      put("name_en", `${base} ${kind}`);
      put("name_zh", `【AI 번역 예시】${state.name_ko}`);
      put("name_zh_hant", `【AI 번역 예시】${state.name_ko}`);
      render();
      alert("한 번에 번역 (프로토타입 목업) — EN·ZH·zh-hant 중 빈 칸을 채웠습니다.\n'기존 번역 덮어쓰기'를 켜면 이미 있는 값도 바꿉니다.");
    });
    // 복사하기 — 저장된 상품을 복사해 새 상품(비노출)을 만들고 그 수정 화면으로 이동
    document.getElementById("pf_copy")?.addEventListener("click", () => {
      if (!isEdit) return;
      if (!confirm("이 상품(저장된 내용)을 복사해 새 상품을 만듭니다.\n복사본은 '비노출(N)'로 저장되고, 복사본 수정 화면으로 이동합니다.")) return;
      const list = loadProducts();
      const src = list.find((x) => x.id === state.id) || {};
      const now = new Date().toISOString();
      const copy = JSON.parse(JSON.stringify(src));
      copy.id = uid(); copy.product_code = nextProductCode(list); copy.visibility = "N";
      copy.name_ko = `(복사) ${src.name_ko || state.name_ko || ""}`.trim();
      copy.created_at = now; copy.updated_at = now; copy.updated_by = "admin(복사)";
      list.push(copy); saveProducts(list);
      navigate(`products/edit/${copy.id}`);
    });
    document.getElementById("pf_type")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      errEl().textContent = "";
      render();
    });

    /* ── 패키지 결합 티켓 ── */
    document.getElementById("pkg_cat1")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      state.pkgCat2 = "";
      render();
    });
    document.getElementById("pkg_cat2")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      render();
    });
    main.querySelectorAll("[data-add-tp]").forEach((btn) => btn.addEventListener("click", () => {
      syncAllFromDomBeforeRender();
      const tp = loadTicketProducts().find((x) => x.id === btn.getAttribute("data-add-tp"));
      const g = tp && groupCouponSpecs(loadCouponSpecs()).get(tp.spec_coupon_id);
      if (!tp || !g) { alert("티켓 상품의 쿠폰 스펙을 찾을 수 없습니다."); return; }
      const rows = Array.isArray(tp.spec_levels) && tp.spec_levels.length ? g.rows.filter((r) => tp.spec_levels.includes(r.level)) : g.rows;
      rows.forEach((r) => state.pkg_tickets.push({
        ticket_product_id: tp.id, coupon_id: tp.spec_coupon_id, level: r.level,
        cat1: tp.category_1 || "", cat2: tp.category_2 || "",
        limit: "", margin_type: "", margin_value: "", margin_source: "master",
      }));
      errEl().textContent = "";
      render();
    }));
    main.querySelectorAll("[data-del-i]").forEach((btn) => btn.addEventListener("click", async () => {
      syncAllFromDomBeforeRender();
      const it = state.pkg_tickets[parseInt(btn.getAttribute("data-del-i"), 10)];
      const inf = it ? pkgItemInfo(it) : {};
      if (!(await adminConfirm({ title: "결합 티켓을 삭제하시겠습니까?", rows: [["결합 티켓", `${inf.tp ? inf.tp.name_en : ""} · LV.${it ? it.level : ""} ${(inf.spec || {}).coupon_name || ""}`, "삭제"]], note: "하단 [저장]을 눌러야 확정됩니다.", okText: "삭제" }))) return;
      state.pkg_tickets.splice(parseInt(btn.getAttribute("data-del-i"), 10), 1);
      render();
    }));
    document.getElementById("pf_pkg_tbody")?.addEventListener("change", (e) => {
      const t = e.target;
      if (!t || !t.classList.contains("js-pkg-mtype")) return;
      syncAllFromDomBeforeRender();
      const it = state.pkg_tickets[parseInt(t.closest("tr").getAttribute("data-i"), 10)];
      if (!it) return;
      if (t.value === "amount" || t.value === "rate") {
        const cur = pkgItemMargin(it);
        it.margin_source = "manual";
        it.margin_type = t.value;
        if (it.margin_value === "" || it.margin_value == null) it.margin_value = cur.type === t.value ? cur.value : "";
      } else {
        it.margin_source = "master"; it.margin_type = ""; it.margin_value = "";
      }
      render();
    });
    document.getElementById("pf_pkg_tbody")?.addEventListener("input", (e) => {
      const t = e.target;
      if (!t || !t.classList.contains("js-pkg-mvalue")) return;
      const tr = t.closest("tr");
      const it = state.pkg_tickets[parseInt(tr.getAttribute("data-i"), 10)];
      if (!it) return;
      it.margin_value = String(t.value || "").trim();
      const spec = pkgItemInfo(it).spec;
      tr.children[5].textContent = Number(computeSellPrice(spec ? spec.price : 0, it.margin_type, it.margin_value)).toLocaleString();
    });
    main.querySelectorAll(".js-cx-type").forEach((b) => b.addEventListener("click", () => {
      document.getElementById("pf_cancel_t").value = b.getAttribute("data-v");
      syncAllFromDomBeforeRender();
      render();
    }));
    document.getElementById("pf_cancel_t")?.addEventListener("change", () => {
      syncAllFromDomBeforeRender();
      errEl().textContent = "";
      render();
    });

    main.querySelectorAll("textarea.js-image-paste").forEach((ta) => attachClipboardImagePaste(ta));
    wireRichEditors(main);
    // ⑥ 패키지 전용 정보 — 썸네일 · 원본 불러오기
    document.getElementById("pf_pkg_thumb_btn")?.addEventListener("click", () => document.getElementById("pf_pkg_thumb_file").click());
    document.getElementById("pf_pkg_thumb_file")?.addEventListener("change", async (e) => {
      const fl = e.target.files && e.target.files[0]; if (!fl) return;
      syncAllFromDomBeforeRender();
      try { state.pkg_thumb = [await buildImageMetaSmart(fl, 5)]; } catch (er) { alert(er.message || "이미지 추가 실패"); }
      render();
    });
    document.getElementById("pf_pkg_thumb_del")?.addEventListener("click", () => { syncAllFromDomBeforeRender(); state.pkg_thumb = []; render(); });
    main.querySelectorAll(".pf-pkg-src").forEach((sel) => sel.addEventListener("change", () => {
      const kind = sel.value; const k = sel.getAttribute("data-k"); sel.value = "";
      if (!kind) return;
      let n = 0;
      ["en", "zh"].forEach((l) => {
        const h = pkgSourceHtml(kind, l); const ed = document.getElementById(`pf_pkg_${k}_${l}`);
        if (h && ed) { ed.innerHTML = (ed.innerHTML.trim() ? ed.innerHTML + "<br>" : "") + h; n++; }
      });
      persistPkgInfoFromDom();
      if (!n) alert("불러올 원본 글이 없습니다.");
    }));

    // 예약조건 구간 일괄(벌크) — 재고·요금은 room 소스라 제외, room.inventory에 있는 날짜만 적용
    document.getElementById("pf_bulk_go")?.addEventListener("click", async () => {
      syncAllFromDomBeforeRender();
      const a = document.getElementById("pf_bulk_a")?.value;
      const b = document.getElementById("pf_bulk_b")?.value;
      if (!a || !b || a > b) { errEl().textContent = "일괄 적용 기간(시작일·종료일)을 확인하세요."; return; }
      {
        const tg = state.inventory.filter((r) => r.date >= a && r.date <= b);
        const mn = Math.max(1, parseInt(document.getElementById("pf_bulk_min")?.value, 10) || 1);
        const mx = Math.max(mn, parseInt(document.getElementById("pf_bulk_max")?.value, 10) || 30);
        const ct = Math.max(0, parseInt(String(document.getElementById("pf_bulk_cut")?.value || "").replace(/\D/g, ""), 10) || 0);
        const mt = document.getElementById("pf_bulk_margin_type")?.value || "";
        const mv = String(document.getElementById("pf_bulk_margin_value")?.value || "").trim();
        const rowsC = [["기간", "-", `${a} ~ ${b} (${tg.length}일)`], ["최소박", acfSame(tg.map((r) => r.min_stay_nights)), mn], ["최대박", acfSame(tg.map((r) => r.max_stay_nights)), mx], ["컷오프", acfSame(tg.map((r) => r.cutoff_days_before_checkin)), ct]];
        if (mt) rowsC.push(["마진", acfSame(tg.map((r) => acfMargin(r.margin_type, r.margin_value))), acfMargin(mt, mv)]);
        if (!(await adminConfirm({ title: "선택 기간에 일괄 적용하시겠습니까?", rows: rowsC, note: "하단 [저장]을 눌러야 확정됩니다.", okText: "일괄 적용" }))) return;
      }
      const min_stay_nights = Math.max(1, parseInt(document.getElementById("pf_bulk_min")?.value, 10) || 1);
      const max_stay_nights = Math.max(
        min_stay_nights,
        parseInt(document.getElementById("pf_bulk_max")?.value, 10) || 30
      );
      const cutoff_days_before_checkin = Math.max(
        0,
        parseInt(String(document.getElementById("pf_bulk_cut")?.value || "").replace(/\D/g, ""), 10) || 0
      );
      const bmt = document.getElementById("pf_bulk_margin_type")?.value || "";
      const bmv = String(document.getElementById("pf_bulk_margin_value")?.value || "").trim();
      const map = new Map(state.inventory.map((r) => [r.date, { ...r }]));
      eachDateInclusive(a, b, (ymd) => {
        const cur = map.get(ymd);
        if (!cur) return; // room 재고·요금이 없는 날짜는 건너뜀
        const next = { ...cur, min_stay_nights, max_stay_nights, cutoff_days_before_checkin };
        const ps = document.getElementById("pf_bulk_pkgsale")?.value || "";
        if (ps === "Y" || ps === "N") next.pkg_sale = ps; // 패키지 날짜 판매 ON/OFF (숙소 마감일은 화면에서 OFF 고정)
        // 마진 유형을 '변경없음'이 아닌 값으로 선택했을 때만 마진 일괄 적용 (개별=manual)
        if (bmt === "amount" || bmt === "rate") {
          next.margin_type = bmt;
          next.margin_value = bmv;
          next.margin_source = "manual";
        } else if (bmt === "global") { // 전역 기본 30,000원 (A-203)
          next.margin_type = "";
          next.margin_value = "";
          next.margin_source = "manual";
        }
        map.set(ymd, next);
      });
      state.inventory = [...map.values()].map((x) => normalizeInventoryRow(x));
      errEl().textContent = "";
      render();
    });

    // 일자별 마진 유형/값 변경 시 판매가·입력 활성화 즉시 갱신
    document.getElementById("pf_inv_tbody")?.addEventListener("change", async (e) => {
      const t = e.target;
      if (t && (t.classList.contains("js-inv-margin-type") || t.classList.contains("js-inv-margin-value"))) {
        const tr = t.closest("tr[data-date]");
        const date = tr?.getAttribute("data-date");
        const before = state.inventory.find((r) => r.date === date);
        const old = before ? { margin_type: before.margin_type, margin_value: before.margin_value, margin_source: before.margin_source } : null;
        syncAllFromDomBeforeRender();
        const row = state.inventory.find((r) => r.date === date);
        if (!row || !old) { render(); return; }
        const ok = await adminConfirm({ title: "마진을 변경하시겠습니까?", rows: [[`${date} 마진`, acfMargin(old.margin_type, old.margin_value), acfMargin(row.margin_type, row.margin_value)], [`${date} 판매가`, Number(computeSellPrice(row.price, old.margin_type, old.margin_value)).toLocaleString() + "원", Number(computeSellPrice(row.price, row.margin_type, row.margin_value)).toLocaleString() + "원"]], note: "하단 [저장]을 눌러야 확정됩니다." });
        if (!ok) Object.assign(row, old); // 취소 → 이전 값으로
        else row.margin_source = "manual"; // 관리자 개별 설정 → 마스터 상속 해제
        render();
      }
    });

    document.getElementById("pf_save")?.addEventListener("click", async () => {
      syncAllFromDomBeforeRender();

      const err = validateProduct(state);
      if (err) {
        errEl().textContent = err;
        return;
      }
      // 저장 전 확인 — 바뀐 항목 요약 (PO 11-25)
      {
        const ex = existing || {};
        const yn = (v) => (v === "N" ? "N (비노출)" : "Y (노출)");
        const per = (a, b) => (a || b ? `${a || "-"} ~ ${b || "-"}` : "제한 없음");
        const cxl = (p) => (p.pms_linked && !p.admin_cancel_override ? "PMS 규정 (API 9)" : p.cancel_policy_type === PRODUCT_CANCEL_POLICY.NON_REFUNDABLE ? "환불불가" : `체크인 ${p.cancel_free_days_before}일 전까지 무료`);
        const rowsC = [];
        if (!isEdit) {
          rowsC.push(["상품 유형", "-", state.product_type === PRODUCT_TYPE.PACKAGE ? "패키지" : "룸온리"], ["상품명", "-", state.name_ko], ["노출", "-", yn(state.visibility)], ["판매기간", "-", per(state.sale_start_date, state.sale_end_date)]);
        } else {
          if ((ex.name_ko || "") !== state.name_ko || (ex.name_en || "") !== state.name_en) rowsC.push(["상품명", ex.name_ko || ex.name_en || "-", state.name_ko || state.name_en]);
          if ((ex.visibility === "N" ? "N" : "Y") !== state.visibility) rowsC.push(["노출", yn(ex.visibility), yn(state.visibility)]);
          if ((ex.sale_start_date || "") !== state.sale_start_date || (ex.sale_end_date || "") !== state.sale_end_date) rowsC.push(["판매기간", per(ex.sale_start_date, ex.sale_end_date), per(state.sale_start_date, state.sale_end_date)]);
          if ((ex.stay_start_date || "") !== state.stay_start_date || (ex.stay_end_date || "") !== state.stay_end_date) rowsC.push(["투숙 가능 기간", per(ex.stay_start_date, ex.stay_end_date), per(state.stay_start_date, state.stay_end_date)]);
          const exC = cxl(ex), nwC = cxl({ pms_linked: state.pms_linked, admin_cancel_override: state.admin_cancel_override, cancel_policy_type: state.cancel_policy_type, cancel_free_days_before: state.cancel_free_days_before });
          if (exC !== nwC) rowsC.push(["취소 정책", exC, nwC]);
          if (state.product_type === PRODUCT_TYPE.PACKAGE && ["pkg_desc_en", "pkg_desc_zh", "pkg_guide_html_en", "pkg_guide_html_zh", "pkg_policy_html_en", "pkg_policy_html_zh"].some((k) => (ex[k] || "") !== (state[k] || ""))) rowsC.push(["패키지 설명·안내·정책", "-", "변경"]);
          if (state.product_type === PRODUCT_TYPE.PACKAGE && JSON.stringify(ex.pkg_thumb || []) !== JSON.stringify(state.pkg_thumb)) rowsC.push(["패키지 썸네일", (ex.pkg_thumb || []).length ? "있음" : "객실 첫 사진", state.pkg_thumb.length ? "새 이미지" : "객실 첫 사진"]);
          if (state.product_type === PRODUCT_TYPE.PACKAGE && JSON.stringify(ex.pkg_tickets || []) !== JSON.stringify(state.pkg_tickets)) rowsC.push(["결합 티켓·마진·한도", `${(ex.pkg_tickets || []).length}개`, `${state.pkg_tickets.length}개 (변경 있음)`]);
          const exInv = new Map((ex.inventory || []).map((r) => [r.date, r]));
          const keyOf = (r) => [r.margin_source === "manual" ? r.margin_type + ":" + r.margin_value : "master", r.cutoff_days_before_checkin, r.min_stay_nights, r.max_stay_nights, r.pkg_sale === "N" ? "N" : "Y"].join("|");
          const nDay = state.inventory.filter((r) => { const o = exInv.get(r.date); return o && keyOf(normalizeInventoryRow(o)) !== keyOf(r); }).length;
          if (nDay) rowsC.push(["날짜별 설정(마진·컷오프·숙박일·판매)", "-", `${nDay}일 변경`]);
        }
        if (isEdit && !rowsC.length) { errEl().textContent = "바뀐 내용이 없습니다."; return; }
        if (!(await adminConfirm({ title: isEdit ? "변경 내용을 저장하시겠습니까?" : "상품을 등록하시겠습니까?", rows: rowsC, note: "저장하면 프런트 판매에 바로 반영됩니다.", okText: isEdit ? "저장" : "등록" }))) return;
      }
      sortInv();
      const now = new Date().toISOString();
      const record = {
        id: state.id,
        product_code: state.product_code,
        room_id: state.room_id,
        product_type: state.product_type,
        pms_linked: state.pms_linked,
        itm_id: state.pms_linked ? state.itm_id : "",
        name_ko: state.name_ko,
        name_en: state.name_en,
        name_zh: state.name_zh,
        name_zh_hant: state.name_zh_hant,
        admin_cancel_override: state.pms_linked ? state.admin_cancel_override : false,
        // v1.3: 상품 설명·안내/정책 폐지 (콘텐츠=객실)
        visibility: state.visibility,
        sale_start_date: state.sale_start_date,
        sale_end_date: state.sale_end_date,
        stay_start_date: state.stay_start_date,
        stay_end_date: state.stay_end_date,
        // PMS연동 = API 9 (관리자 취소 정책 사용 시 Admin 정책) · 수기 = Admin 정책
        cancel_policy_type: state.pms_linked && !state.admin_cancel_override ? "PMS_API9" : state.cancel_policy_type,
        cancel_free_days_before:
          (!state.pms_linked || state.admin_cancel_override) && state.cancel_policy_type === PRODUCT_CANCEL_POLICY.FREE_N_DAYS ? state.cancel_free_days_before : null,
        inventory: state.inventory.map((r) => normalizeInventoryRow(r)),
        pkg_tickets: state.product_type === PRODUCT_TYPE.PACKAGE ? state.pkg_tickets.map((x) => ({ ...x })) : [],
        ...(state.product_type === PRODUCT_TYPE.PACKAGE ? {
          pkg_thumb: state.pkg_thumb.map((x) => ({ ...x })),
          pkg_desc_en: state.pkg_desc_en.trim(), pkg_desc_zh: state.pkg_desc_zh.trim(),
          pkg_guide_html_en: state.pkg_guide_html_en, pkg_guide_html_zh: state.pkg_guide_html_zh,
          pkg_policy_html_en: state.pkg_policy_html_en, pkg_policy_html_zh: state.pkg_policy_html_zh,
        } : {}),
        updated_at: now,
        updated_by: "admin",
      };
      let list = loadProducts();
      try {
        if (isEdit) {
          const idx = list.findIndex((x) => x.id === state.id);
          if (idx >= 0) list[idx] = { ...list[idx], ...record };
          else list.push(record);
        } else {
          record.created_at = now;
          list.push(record);
        }
        saveProducts(list);
      } catch (e) {
        if (isStorageQuotaExceeded(e)) {
          errEl().textContent = "브라우저 저장공간이 부족합니다. 안내 HTML·이미지를 줄여 주세요.";
          return;
        }
        throw e;
      }
      const r = rooms.find((x) => x.id === state.room_id);
      navigate(r ? `products/place/${r.place_id}` : "products");
    });
  }

  render();
}


/* =====================================================================
 * 티켓 도메인 (Phase 1) — S17 카테고리 · S13 쿠폰 스펙 · S14-A/B 상품
 * 정책서: 티켓쿠폰연동-정책서-v0.8.md / 개발스펙 준용
 * 범위: 어드민 등록 흐름(카테고리→스펙→상품). POS 시뮬레이터·S15/S16은 이후 단계.
 * ===================================================================== */

/** 티켓 전역 기본 마진 (마스터 미설정 쿠폰ID에 적용) */
const DEFAULT_TICKET_MARGIN = { type: "amount", value: "30000" }; // 전역 디폴트 (정책 v0.11 §11)

/** 취소정책 기준일 옵션 (이용일 기준) */
const TICKET_CXL_BASES = [
  { value: "3plus", label: "이용일 3일 이상 전" },
  { value: "2", label: "이용일 2일 전" },
  { value: "1", label: "이용일 1일 전" },
  { value: "today", label: "이용일 당일 24시 이전" },
];
function ticketCxlBaseLabel(v) {
  return (TICKET_CXL_BASES.find((x) => x.value === v) || {}).label || v || "-";
}

/* ── load / save ── */
function loadTicketCategories() {
  try { const r = localStorage.getItem(STORAGE_TICKET_CATEGORIES); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveTicketCategories(list) { localStorage.setItem(STORAGE_TICKET_CATEGORIES, JSON.stringify(list || [])); }

function loadCouponSpecs() {
  try { const r = localStorage.getItem(STORAGE_COUPON_SPECS); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveCouponSpecs(list) { localStorage.setItem(STORAGE_COUPON_SPECS, JSON.stringify(list || [])); }

function loadTicketProducts() {
  try { const r = localStorage.getItem(STORAGE_TICKET_PRODUCTS); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveTicketProducts(list) { localStorage.setItem(STORAGE_TICKET_PRODUCTS, JSON.stringify(list || [])); }

/* ── S15/S16 티켓 주문·발급쿠폰 (프런트가 생성, 어드민은 조회·상태변경) ── */
function loadTicketOrders() {
  try { const r = localStorage.getItem(STORAGE_TICKET_ORDERS); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveTicketOrders(list) { localStorage.setItem(STORAGE_TICKET_ORDERS, JSON.stringify(list || [])); }
function loadTicketCoupons() {
  try { const r = localStorage.getItem(STORAGE_TICKET_COUPONS); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveTicketCoupons(list) { localStorage.setItem(STORAGE_TICKET_COUPONS, JSON.stringify(list || [])); }

/** 티켓 마진 스키마 정규화 — { categories:{}, overrides:{} }. 구(flat) 스키마는 overrides로 이관. */
function normalizeTicketMargin(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  if (r.categories || r.overrides) return { categories: r.categories || {}, overrides: r.overrides || {} };
  // 레거시 flat { COUPON: {type,value} } → overrides로 취급
  return { categories: {}, overrides: { ...r } };
}
function loadTicketMarginMaster() {
  try { const r = localStorage.getItem(STORAGE_TICKET_MARGIN_MASTER); return normalizeTicketMargin(r ? JSON.parse(r) : {}); } catch { return { categories: {}, overrides: {} }; }
}
function saveTicketMarginMaster(map) { localStorage.setItem(STORAGE_TICKET_MARGIN_MASTER, JSON.stringify(normalizeTicketMargin(map))); }
const isMarginEntry = (e) => e && (e.type === "amount" || e.type === "rate");
/** 쿠폰ID의 카테고리(1뎁스/2뎁스) 조회 (스펙 기준) */
function ticketCouponCat(couponId) {
  const g = groupCouponSpecs(loadCouponSpecs()).get(couponId);
  return { cat1: g ? g.category || "" : "", cat2: g ? g.product_type || "" : "" };
}
/**
 * 쿠폰ID 적용 마진 (우선순위: 쿠폰ID 개별 > 2뎁스 마스터 > 1뎁스 마스터 > 전역 디폴트) — 정책 v0.11 §11.3
 * source: override | cat2 | cat1 | default
 */
function getTicketMargin(couponId) {
  const m = loadTicketMarginMaster();
  const ov = couponId && m.overrides[couponId];
  if (isMarginEntry(ov)) return { type: ov.type, value: String(ov.value ?? ""), source: "override" };
  const { cat1, cat2 } = ticketCouponCat(couponId);
  const key2 = cat1 && cat2 ? `${cat1}>${cat2}` : "";
  if (key2 && isMarginEntry(m.categories[key2])) return { type: m.categories[key2].type, value: String(m.categories[key2].value ?? ""), source: "cat2" };
  if (cat1 && isMarginEntry(m.categories[cat1])) return { type: m.categories[cat1].type, value: String(m.categories[cat1].value ?? ""), source: "cat1" };
  return { type: DEFAULT_TICKET_MARGIN.type, value: DEFAULT_TICKET_MARGIN.value, source: "default" };
}

function loadTicketUploadHistory() {
  try { const r = localStorage.getItem(STORAGE_TICKET_UPLOAD_HISTORY); return r ? JSON.parse(r) : []; } catch { return []; }
}
function saveTicketUploadHistory(list) { localStorage.setItem(STORAGE_TICKET_UPLOAD_HISTORY, JSON.stringify(list || [])); }

/* ── 코드 채번 ── */
function nextTicketCategoryCode(list) {
  let max = 0;
  (list || []).forEach((c) => { const m = /^TC-(\d+)$/.exec(c.code || ""); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return "TC-" + String(max + 1).padStart(3, "0");
}
function nextTicketProductCode(list) {
  let max = 0;
  (list || []).forEach((p) => { const m = /^PR-T(\d+)$/.exec(p.product_code || ""); if (m) max = Math.max(max, parseInt(m[1], 10)); });
  return "PR-T" + String(max + 1).padStart(4, "0");
}

/* ── 헬퍼 ── */
/** 1뎁스 카테고리 목록 (order순) */
function ticketTopCategories() {
  return loadTicketCategories().filter((c) => !c.parent_id).sort((a, b) => (a.order || 0) - (b.order || 0));
}
/** 특정 1뎁스의 2뎁스(상품유형) 목록 */
function ticketSubCategories(parentId) {
  return loadTicketCategories().filter((c) => c.parent_id === parentId).sort((a, b) => (a.order || 0) - (b.order || 0));
}
/** name_ko(관리명)로 카테고리 존재 검증용 집합 */
function ticketCategoryKoSet() {
  const set = new Set();
  loadTicketCategories().forEach((c) => { if (c.name_ko) set.add(c.name_ko); });
  return set;
}
/** 쿠폰ID별 스펙 묶음 (레벨 행 그룹핑) */
function groupCouponSpecs(specs) {
  const map = new Map();
  (specs || []).forEach((s) => {
    if (!map.has(s.coupon_id)) {
      map.set(s.coupon_id, { coupon_id: s.coupon_id, pass_name: s.pass_name, category: s.category, product_type: s.product_type, active: s.active !== false, rows: [] });
    }
    const g = map.get(s.coupon_id);
    g.rows.push(s);
    if (s.active === false) g.active = false;
  });
  map.forEach((g) => g.rows.sort((a, b) => (a.level || 0) - (b.level || 0)));
  return map;
}
function ticketProductCountByCoupon(couponId) {
  return loadTicketProducts().filter((p) => p.spec_coupon_id === couponId).length;
}
/** 판매기간 기준 판매상태 (v0.9) — 판매시작 전/판매중/판매종료 */
function ticketSaleStatus(p) {
  const today = new Date().toISOString().slice(0, 10);
  const s = p.sale_start_date || "";
  const e = p.sale_end_date || "";
  if (s && today < s) return { key: "before", label: "판매전" };
  if (e && today > e) return { key: "after", label: "판매종료" };
  return { key: "on", label: "판매중" };
}
function fmtSalePeriod(p) {
  const s = p.sale_start_date || "";
  const e = p.sale_end_date || "";
  if (!s && !e) return "상시(노출 토글 제어)";
  return `${s || "즉시"} ~ ${e || "무기한"}`;
}
/** 자산 없이 렌더용 SVG 플레이스홀더 이미지 (data URL) */
function svgPlaceholder(label, bg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="384"><rect width="640" height="384" fill="${bg}"/><text x="320" y="205" font-family="sans-serif" font-size="30" fill="#ffffff" text-anchor="middle">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function seedDetailHtml(title, color) {
  return `<h3>${title}</h3><p>상품 상세 소개 영역(프로토타입 더미). 어드민 S14-B 상세정보 탭에서 이미지 붙여넣기·텍스트로 자유 구성합니다.</p><img src="${svgPlaceholder(title, color)}" style="max-width:100%;height:auto;display:block;border-radius:8px;margin-top:8px" />`;
}
/** 상품 카드/히어로용 이미지 (썸네일 우선 → 히어로 → 서브) */
function ticketProductImg(p) {
  const pick = (a) => (a && a[0] && a[0].data_url) || "";
  return pick(p.thumb_meta) || pick(p.hero_meta) || pick(p.hero_image_meta) || pick(p.image_meta) || "";
}
/** 카테고리(뎁스) 히어로 이미지 */
function ticketCatImg(c) { return (c && c.hero_image_meta && c.hero_image_meta[0] && c.hero_image_meta[0].data_url) || ""; }

const TICKET_ADDR = "265, High1-gil, Gohan-eup, Jeongseon-gun, Gangwon-do, Korea";

/* ── 더미 시드 ── */
function ensureTicketStores() {
  // 시드 버전이 최신이면 재주입 생략(관리자 입력 보존). 버전이 바뀌면 카테고리·스펙·마진·상품 재주입.
  if (localStorage.getItem(STORAGE_TICKET_SEED_VER) === String(TICKET_SEED_VER)) return;

  const T = "2026-07-09T00:00:00.000Z";
  // 뎁스(카테고리) 콘텐츠 — 히어로·개요·상세·안내·정책·주소 (A안: 콘텐츠는 뎁스 소유)
  const catImg = (label, color) => [{ data_url: svgPlaceholder(label, color), name: label }];
  const catC = (label, color, overview) => ({
    hero_image_meta: catImg(label, color),
    overview_en: overview, overview_zh: "",
    detail_html_en: `<h3>${label}</h3><p>${label} 상세 소개(프로토타입 더미). 어드민 S17 카테고리 콘텐츠에서 이미지·텍스트로 구성합니다.</p><img src="${svgPlaceholder(label + " Detail", color)}" style="max-width:100%;height:auto;display:block;border-radius:8px;margin-top:8px" />`,
    detail_html_zh: "",
    guide_html_en: `<ul><li>Show the issued 12-digit coupon barcode at the on-site POS/KIOSK.</li><li>Open ticket — free entry within the valid period.</li><li>One coupon per person.</li></ul>`,
    guide_html_zh: "",
    policy_html_en: `<ul><li>Cancellation follows the valid end date — full refund if unused before the end date.</li><li>No refund after on-site use.</li></ul>`,
    policy_html_zh: "",
    address_en: TICKET_ADDR, address_zh: "",
  });
  saveTicketCategories([
    { id: "tc_ski", code: "TC-001", name_ko: "스키", name_en: "Ski", name_zh: "滑雪", parent_id: null, order: 1, updatedAt: T, hero_image_meta: catImg("Ski", "#6366f1") }, // 상위(자식보유) — 콘텐츠는 2뎁스 소유
    { id: "tc_ski_lift", code: "TC-002", name_ko: "리프트권", name_en: "Lift Pass", name_zh: "缆车票", parent_id: "tc_ski", order: 1, updatedAt: T, ...catC("Ski Lift Pass", "#6366f1", "High1 ski resort lift pass. Peak / off season, 4-hour / 7-hour / all-day.") },
    { id: "tc_ski_rental", code: "TC-003", name_ko: "렌탈", name_en: "Equipment Rental", name_zh: "器材租赁", parent_id: "tc_ski", order: 2, updatedAt: T, ...catC("Ski Equipment Rental", "#8b5cf6", "Ski/board equipment rental. 4-hour / 7-hour / all-day, adult / child.") },
    { id: "tc_waterpark", code: "TC-004", name_ko: "워터파크", name_en: "Water Park", name_zh: "水上乐园", parent_id: null, order: 2, updatedAt: T, ...catC("Water Park", "#38bdf8", "High1 Waterworld — indoor/outdoor water park. Peak / off / middle season.") },
    { id: "tc_facility", code: "TC-005", name_ko: "부대시설", name_en: "Facilities", name_zh: "附属设施", parent_id: null, order: 3, updatedAt: T, ...catC("Facilities", "#f59e0b", "Resort facilities — Korean sauna & jjimjilbang.") },
    { id: "tc_untango", code: "TC-006", name_ko: "운탄고도", name_en: "Untangodo", name_zh: "运炭高道", parent_id: null, order: 4, updatedAt: T, ...catC("High1 Cable Car", "#10b981", "Untangodo High1 Cable Car — round trip.") },
  ]);

  // 쿠폰 스펙 — 하이원 원본 xls 기준(외국인 판매페이지 티켓). 한 코드 = LV.1~N 고유 레벨.
  // 각 레벨이 고유한 쿠폰명·입금가·사용기간을 가짐. 상품(S14)은 이 레벨을 다중선택(spec_levels)해 구성.
  const specs = [];
  const addSpec = (coupon_id, pass_name, category, product_type, rows) => {
    rows.forEach((r) => specs.push({ id: "s_" + coupon_id + "_" + r.level, coupon_id, pass_name, category, product_type, level: r.level, level_name: r.pt, coupon_name: r.name, price: r.price, discount_target: r.disc || "", use_start_date: r.us, use_end_date: r.ue, active: true, created_at: T, updated_at: T }));
  };
  // 리프트(DET) — level은 성인/아동이 아니라 코드 내 상품 구분 인덱스. 성수기 LV.1~3 / 비수기 전반 LV.4~6 / 비수기 후반 LV.7~9.
  // 비수기는 사용기간이 두 구간(개장~12/17, 2/1~폐장)이라 상품 2개(전반·후반)로 나눠 노출/미노출로 운영. 리프트는 성인/아동 구분 없음(level_name 비움).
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
  // 렌탈(DEU) — 시간(4h LV.1~2 / 7h LV.3~4 / 종일 LV.5~6) × 성인/아동.
  addSpec("DEU", "OAT_외국인_렌탈", "스키", "렌탈", [
    { level: 1, pt: "", name: "4-hour equipment rental (Adult)", price: 14391, us: "2026-09-01", ue: "2027-03-31" },
    { level: 2, pt: "", name: "4-hour equipment rental (Child)", price: 11193, us: "2026-09-01", ue: "2027-03-31" },
    { level: 3, pt: "", name: "7-hour equipment rental (Adult)", price: 19721, us: "2026-09-01", ue: "2027-03-31" },
    { level: 4, pt: "", name: "7-hour equipment rental (Child)", price: 14391, us: "2026-09-01", ue: "2027-03-31" },
    { level: 5, pt: "", name: "All-day equipment rental (Adult)", price: 28782, us: "2026-09-01", ue: "2027-03-31" },
    { level: 6, pt: "", name: "All-day equipment rental (Child)", price: 21853, us: "2026-09-01", ue: "2027-03-31" },
  ]);
  // 워터월드(DF4) — 시즌(성수기 LV.1~2 / 비수기 LV.3~4 / 중간 LV.5~6) × 성인/아동. 시즌별 사용기간 상이.
  addSpec("DF4", "OAT_외국인_워터월드", "워터파크", "", [
    { level: 1, pt: "", name: "Waterworld (Adult / winter peak)", price: 26568, us: "2026-12-18", ue: "2027-03-01" },
    { level: 2, pt: "", name: "Waterworld (Child / winter peak)", price: 22632, us: "2026-12-18", ue: "2027-03-01" },
    { level: 3, pt: "", name: "Waterworld (Adult / off season)", price: 22632, us: "2026-10-19", ue: "2026-12-17" },
    { level: 4, pt: "", name: "Waterworld (Child / off season)", price: 19188, us: "2026-10-19", ue: "2026-12-17" },
    { level: 5, pt: "", name: "Waterworld (Adult / middle season)", price: 31488, us: "2026-09-01", ue: "2026-10-18" },
    { level: 6, pt: "", name: "Waterworld (Child / middle season)", price: 26076, us: "2026-09-01", ue: "2026-10-18" },
  ]);
  // 사우나(DF6) — 성인/아동.
  addSpec("DF6", "OAT_외국인_사우나", "부대시설", "", [
    { level: 1, pt: "", name: "Valley Condo Korean Sauna (Adult)", price: 6150, us: "2026-09-01", ue: "2027-03-31" },
    { level: 2, pt: "", name: "Valley Condo Korean Sauna (Child)", price: 4100, us: "2026-09-01", ue: "2027-03-31" },
  ]);
  // 케이블카(DER) — 운탄고도 단일 카테고리(2뎁스 없음). (CSV 외 추가, 원본 xls 기준)
  addSpec("DER", "OAT_외국인_케이블카", "운탄고도", "", [
    { level: 1, pt: "", name: "High1 Cable car (Adult)", price: 9922, us: "2026-09-01", ue: "2027-03-31" },
    { level: 2, pt: "", name: "High1 Cable car (Child)", price: 7938, us: "2026-09-01", ue: "2027-03-31" },
  ]);
  saveCouponSpecs(specs);

  // 마진 마스터 — 카테고리 마스터 + 쿠폰ID 오버라이드 (정책 v0.11 §11)
  saveTicketMarginMaster({
    categories: {
      "스키>리프트권": { type: "rate", value: "10" },
      "스키>렌탈": { type: "amount", value: "3000" },
      "워터파크": { type: "amount", value: "4000" },
      "부대시설": { type: "amount", value: "2000" },
      "운탄고도": { type: "amount", value: "2000" },
    },
    overrides: {},
  });

  // 티켓 상품 — 코드의 레벨을 다중선택(spec_levels)해 구성. 상품 1개 = 프런트 상품(섹션) 1개.
  // 오픈형 취소 특례(정책 v0.13 §8.2): 취소·환불은 레벨(쿠폰)별 사용종료일 기준. cancel_policy는 미사용(참고 보존).
  const OPEN_CXL = [{ base: "end", penalty: 0 }];
  const pimg = (label, color) => ({ thumb_meta: [{ data_url: svgPlaceholder(label, color), name: label }] });
  const mk = (over) => ({ id: uid(), visibility: "Y", date_mode: "open", cutoff: { n: 0, unit: "day", time: "23:59" }, cancel_policy: OPEN_CXL, created_at: T, updated_at: T, ...over });
  saveTicketProducts([
    // 스키 > 리프트권 (DET) — 성수기 LV.1~3 / 비수기 LV.4~6
    // 스키 > 리프트권 (DET) — 성수기 LV.1~3 / 비수기 전반 LV.4~6 / 비수기 후반 LV.7~9. 비수기 2상품은 노출/미노출로 운영.
    mk({ product_code: "PR-T0001", name_en: "Ski Lift Pass (Peak Season)", name_zh: "滑雪缆车票（旺季）", category_1: "스키", category_2: "리프트권", spec_coupon_id: "DET", spec_levels: [1, 2, 3], sale_start_date: "2026-09-01", sale_end_date: "2027-01-31", ...pimg("Peak Season Lift", "#6366f1") }),
    mk({ product_code: "PR-T0002", name_en: "Ski Lift Pass (Off Season · Early)", name_zh: "滑雪缆车票（平季·前段）", category_1: "스키", category_2: "리프트권", spec_coupon_id: "DET", spec_levels: [4, 5, 6], sale_start_date: "2026-09-01", sale_end_date: "2026-12-17", ...pimg("Off Season Lift (Early)", "#818cf8") }),
    mk({ product_code: "PR-T0003", name_en: "Ski Lift Pass (Off Season · Late)", name_zh: "滑雪缆车票（平季·后段）", category_1: "스키", category_2: "리프트권", spec_coupon_id: "DET", spec_levels: [7, 8, 9], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("Off Season Lift (Late)", "#a5b4fc") }),
    // 스키 > 렌탈 (DEU) — 4시간 LV.1~2 / 7시간 LV.3~4 / 종일 LV.5~6
    mk({ product_code: "PR-T0004", name_en: "Ski Equipment Rental (4-Hour)", name_zh: "滑雪装备租赁（4小时）", category_1: "스키", category_2: "렌탈", spec_coupon_id: "DEU", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("4-Hour Rental", "#8b5cf6") }),
    mk({ product_code: "PR-T0005", name_en: "Ski Equipment Rental (7-Hour)", name_zh: "滑雪装备租赁（7小时）", category_1: "스키", category_2: "렌탈", spec_coupon_id: "DEU", spec_levels: [3, 4], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("7-Hour Rental", "#a78bfa") }),
    mk({ product_code: "PR-T0006", name_en: "Ski Equipment Rental (All-Day)", name_zh: "滑雪装备租赁（全日）", category_1: "스키", category_2: "렌탈", spec_coupon_id: "DEU", spec_levels: [5, 6], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("All-Day Rental", "#7c3aed") }),
    // 워터파크 (DF4) — 성수기 LV.1~2 / 비수기 LV.3~4 / 중간 LV.5~6
    mk({ product_code: "PR-T0007", name_en: "Waterworld (Winter Peak)", name_zh: "水世界（冬季旺季）", category_1: "워터파크", category_2: "", spec_coupon_id: "DF4", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-01", ...pimg("Waterworld Peak", "#38bdf8") }),
    mk({ product_code: "PR-T0008", name_en: "Waterworld (Off Season)", name_zh: "水世界（平季）", category_1: "워터파크", category_2: "", spec_coupon_id: "DF4", spec_levels: [3, 4], sale_start_date: "2026-09-01", sale_end_date: "2026-12-17", ...pimg("Waterworld Off", "#0ea5e9") }),
    mk({ product_code: "PR-T0009", name_en: "Waterworld (Middle Season)", name_zh: "水世界（中间季）", category_1: "워터파크", category_2: "", spec_coupon_id: "DF4", spec_levels: [5, 6], sale_start_date: "2026-09-01", sale_end_date: "2026-10-18", ...pimg("Waterworld Middle", "#0284c7") }),
    // 부대시설 (DF6)
    mk({ product_code: "PR-T0010", name_en: "Valley Condo Korean Sauna", name_zh: "溪谷公寓韩式桑拿", category_1: "부대시설", category_2: "", spec_coupon_id: "DF6", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("Korean Sauna", "#f59e0b") }),
    // 운탄고도 (DER) — 2뎁스 없음
    mk({ product_code: "PR-T0011", name_en: "High1 Cable Car", name_zh: "High1 缆车", category_1: "운탄고도", category_2: "", spec_coupon_id: "DER", spec_levels: [1, 2], sale_start_date: "2026-09-01", sale_end_date: "2027-03-31", ...pimg("High1 Cable Car", "#10b981") }),
  ]);

  if (!localStorage.getItem(STORAGE_TICKET_UPLOAD_HISTORY)) saveTicketUploadHistory([]);
  // 데모용 티켓 추천 섹션(메인) — 티켓 섹션이 없을 때만 1건 추가 (숙소 섹션 보존)
  try {
    const secs = JSON.parse(localStorage.getItem(STORAGE_MAIN_SECTION) || "[]");
    if (!secs.some((s) => s.type === "ticket")) {
      secs.push({ id: "sec_ticket_demo", type: "ticket", title_ko: "인기 티켓", title_en: "Popular Tickets", subtitle_ko: "워터파크·스키 추천 상품", subtitle_en: "Water Park & Ski picks", visible: true, viewall_use: true, ticket_mode: "auto", ticket_sort: "price", ticket_cats: [], ticket_product_ids: [], order: 90 });
      localStorage.setItem(STORAGE_MAIN_SECTION, JSON.stringify(secs));
    }
  } catch (e) {}
  localStorage.setItem(STORAGE_TICKET_SEED_VER, String(TICKET_SEED_VER));
}

/* =========================== S17 티켓 카테고리관리 =========================== */
function renderTicketCategoryList(main) {
  ensureTicketStores();
  const tops = ticketTopCategories();
  const products = loadTicketProducts();
  const countByKo = (ko) => products.filter((p) => p.category_1 === ko || p.category_2 === ko).length;

  // 카드형(A안): 1뎁스 = 카드(헤더), 2뎁스(상품유형) = 카드 안 하위 테이블
  const cards = tops.map((t) => {
    const subs = ticketSubCategories(t.id);
    const linked1 = countByKo(t.name_ko);
    const topHidden = t.visibility === "N";
    const subRows = subs.map((s) => {
      const linked2 = countByKo(s.name_ko);
      const subOwn = s.visibility !== "N";
      const subVisBadge = topHidden ? `<span class="badge off">강제 미노출 🔒</span>` : (subOwn ? `<span class="badge on">노출중</span>` : `<span class="badge off">미노출</span>`);
      const subVisBtn = topHidden ? "" : `<button type="button" class="btn btn-ghost js-tc-vis" data-id="${escapeAttr(s.id)}">${subOwn ? "미노출로" : "노출로"}</button>`;
      return `
        <tr>
          <td><span class="tk-lv-pill">2뎁스</span> <strong>${escapeHtml(s.name_en)}</strong>${s.name_zh ? ` <span style="color:var(--muted)">${escapeHtml(s.name_zh)}</span>` : ""}</td>
          <td><span class="tk-ko-chip">${escapeHtml(s.name_ko)}</span></td>
          <td>${escapeHtml(s.code)}</td>
          <td>${s.order || 0}</td>
          <td>${linked2 ? `<span class="badge on">연결상품 ${linked2}</span>` : `<span class="badge">0</span>`}</td>
          <td style="white-space:nowrap">${subVisBadge} ${subVisBtn}</td>
          <td style="text-align:right;white-space:nowrap"><button type="button" class="btn btn-ghost js-tc-content" data-id="${escapeAttr(s.id)}">콘텐츠</button> <button type="button" class="btn btn-ghost js-tc-edit" data-id="${escapeAttr(s.id)}">수정</button></td>
        </tr>`;
    }).join("");
    return `
      <div class="tk-card">
        <div class="tk-card-head cat">
          <span class="tk-code tk-code-cat">${escapeHtml(t.code)}</span>
          <span class="tk-head-title">${escapeHtml(t.name_en)}${t.name_zh ? ` <span style="color:var(--muted);font-weight:400">${escapeHtml(t.name_zh)}</span>` : ""}</span>
          <span class="tk-head-meta">관리명 <strong>${escapeHtml(t.name_ko)}</strong> · 순서 ${t.order || 0} · 2뎁스 ${subs.length}개${linked1 ? ` · 연결상품 ${linked1}` : ""}</span>
          <span class="tk-head-actions">
            <span class="badge ${topHidden ? "off" : "on"}">${topHidden ? "미노출" : "노출중"}</span>
            <button type="button" class="btn btn-ghost js-tc-vis" data-id="${escapeAttr(t.id)}">${topHidden ? "노출로" : "미노출로"}</button>
            ${subs.length === 0 ? `<button type="button" class="btn btn-ghost js-tc-content" data-id="${escapeAttr(t.id)}">콘텐츠</button>` : ""}
            <button type="button" class="btn btn-ghost js-tc-edit" data-id="${escapeAttr(t.id)}">수정</button>
            <button type="button" class="btn btn-ghost js-tc-addsub" data-id="${escapeAttr(t.id)}">+ 하위(2뎁스) 추가</button>
          </span>
        </div>
        ${subs.length
          ? `<table class="tk-lv-table"><thead><tr><th>상품유형(2뎁스)</th><th style="width:130px">관리명</th><th style="width:90px">코드</th><th style="width:70px">순서</th><th style="width:120px">연결상품</th><th style="width:150px">노출</th><th style="width:80px"></th></tr></thead><tbody>${subRows}</tbody></table>`
          : `<div class="tk-cat-empty">하위 상품유형(2뎁스) 없음 — 1뎁스 단독 카테고리입니다.</div>`}
      </div>`;
  }).join("");

  const d1 = tops.length;
  const d2 = loadTicketCategories().filter((c) => c.parent_id).length;

  main.innerHTML = `
    <h2 class="page-title">티켓 카테고리관리 <span class="badge" style="background:#eef2ff;color:#6366f1">공통관리</span></h2>
    <p class="page-desc">티켓 상품(S14)의 카테고리 드롭다운 소스이자 <strong>S13 쿠폰 스펙 업로드 시 검증 기준</strong>입니다. <strong>카드 = 1뎁스 카테고리, 카드 안 행 = 2뎁스(상품유형)</strong>. 최대 2뎁스. 삭제는 없고 <strong>노출/미노출 토글</strong>로 운영합니다(추가·수정·노출토글). <strong>1뎁스 미노출 시 하위 2뎁스·연결 상품 전부 강제 미노출(🔒)</strong>. 저장소: <code>${STORAGE_TICKET_CATEGORIES}</code></p>
    <div class="card">
      <div class="toolbar" style="justify-content:space-between">
        <span style="color:var(--muted);font-size:13px">등록: 1뎁스 ${d1}개 · 2뎁스 ${d2}개</span>
        <button type="button" class="btn btn-primary js-tc-add1">+ 1뎁스 카테고리 추가</button>
      </div>
      <div class="notice" style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:6px;padding:8px 12px;font-size:12px;color:#3730a3;margin-bottom:12px">
        <strong>관리명(KO)</strong>은 내부 식별·CSV 매칭용이며, <strong>EN/ZH</strong>는 고객 화면 표시명입니다. 레벨(대인/소인)은 카테고리가 아니라 상품 옵션이므로 트리에 넣지 않습니다.
      </div>
      ${cards}
    </div>
  `;

  main.querySelector(".js-tc-add1").addEventListener("click", () => openTicketCategoryModal(main, { parentId: null, editId: null }));
  main.querySelectorAll(".js-tc-addsub").forEach((b) => b.addEventListener("click", () => openTicketCategoryModal(main, { parentId: b.getAttribute("data-id"), editId: null })));
  main.querySelectorAll(".js-tc-edit").forEach((b) => b.addEventListener("click", () => openTicketCategoryModal(main, { parentId: null, editId: b.getAttribute("data-id") })));
  main.querySelectorAll(".js-tc-content").forEach((b) => b.addEventListener("click", () => navigate("ticket-categories/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-tc-vis").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id");
    const list = loadTicketCategories();
    const c = list.find((x) => x.id === id); if (!c) return;
    const turningOff = c.visibility !== "N";
    const isTop = !c.parent_id;
    const nSub = isTop ? list.filter((x) => x.parent_id === id).length : 0;
    const nProd = loadTicketProducts().filter((p) => p.category_1 === c.name_ko || p.category_2 === c.name_ko).length;
    let msg;
    if (turningOff) {
      msg = `[${c.name_ko}] 카테고리를 미노출 처리하시겠습니까?\n프런트에서 숨겨집니다.`;
      if (isTop && (nSub || nProd)) msg += `\n하위 2뎁스 ${nSub}개·연결 상품 ${nProd}개가 함께 강제 미노출(🔒)됩니다.`;
      else if (nProd) msg += `\n연결 상품 ${nProd}개가 함께 미노출됩니다.`;
    } else {
      msg = `[${c.name_ko}] 카테고리를 노출 처리하시겠습니까?`;
      if (isTop && nSub) msg += `\n하위 2뎁스 ${nSub}개도 모두 노출 처리됩니다.`;
    }
    if (!confirm(msg)) return;
    c.visibility = turningOff ? "N" : "Y";
    // 1뎁스를 노출 처리하면 하위 2뎁스도 전부 노출로 강제(강제 미노출 상태 해제)
    if (!turningOff && isTop) list.forEach((x) => { if (x.parent_id === id) x.visibility = "Y"; });
    saveTicketCategories(list);
    renderTicketCategoryList(main);
  }));
}

/* S17 뎁스 콘텐츠 편집 — 히어로·개요·상세설명·이용안내·정책·위치 (프런트 브릿지 매핑) */
function renderTicketCategoryContent(main, id) {
  ensureTicketStores();
  const list = loadTicketCategories();
  const c = list.find((x) => x.id === id);
  if (!c) { main.innerHTML = `<div class="card"><div class="empty">카테고리를 찾을 수 없습니다.</div></div>`; return; }
  const parent = c.parent_id ? list.find((x) => x.id === c.parent_id) : null;
  const label = `${parent ? parent.name_ko + " › " : ""}${c.name_ko} (${c.name_en})`;
  const st = {
    hero_image_meta: c.hero_image_meta ? c.hero_image_meta.map((m) => ({ ...m })) : [],
    overview_en: c.overview_en || "", overview_zh: c.overview_zh || "",
    detail_html_en: c.detail_html_en || "", detail_html_zh: c.detail_html_zh || "",
    guide_html_en: c.guide_html_en || "", guide_html_zh: c.guide_html_zh || "",
    policy_html_en: c.policy_html_en || "", policy_html_zh: c.policy_html_zh || "",
    address_en: c.address_en || "", address_zh: c.address_zh || "",
  };
  const RICH_KEYS = ["overview_en", "overview_zh", "detail_html_en", "detail_html_zh", "guide_html_en", "guide_html_zh", "policy_html_en", "policy_html_zh"];
  const sync = () => {
    const q = (s) => main.querySelector(s);
    ["address_en", "address_zh"].forEach((k) => { const el = q("#cc_" + k); if (el) st[k] = el.value; });
    RICH_KEYS.forEach((k) => { const el = q("#cc_" + k); if (el) st[k] = el.innerHTML.trim(); });
  };
  const ta = "width:100%;margin:6px 0 0;padding:10px;border:1px solid #ddd;border-radius:6px;font-family:inherit";
  const inp = "width:100%;padding:8px;border:1px solid #ddd;border-radius:6px";
  function render() {
    const heroThumbs = st.hero_image_meta.length
      ? st.hero_image_meta.map((m, i) => `<div class="image-meta-item"><img src="${escapeAttr(m.data_url)}" alt="" style="width:100%;height:90px;object-fit:cover;border-radius:6px"><button type="button" class="image-meta-delete js-cch-del" data-i="${i}">×</button></div>`).join("")
      : `<div style="color:var(--muted);font-size:13px;padding:8px 0">등록된 히어로 이미지가 없습니다.</div>`;
    main.innerHTML = `
      <h2 class="page-title">카테고리/컨텐츠 관리 <span class="badge" style="background:#eef2ff;color:#6366f1">티켓관리</span></h2>
      <p class="page-desc"><strong>${escapeHtml(label)}</strong> — 프런트 브릿지의 히어로·상세설명·이용안내·정책·위치에 매핑됩니다. (뎁스 단위 공통 콘텐츠) 저장소: <code>${STORAGE_TICKET_CATEGORIES}</code></p>
      <div class="card">
        <h3 style="margin-top:0">① 히어로 이미지 <span class="badge">브릿지 상단</span></h3>
        <div class="image-meta-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;margin-bottom:10px">${heroThumbs}</div>
        <input type="file" id="cc_hero_img" accept="image/*" multiple>
      </div>
      <div class="card">
        <h3 style="margin-top:0">② 개요(요약) <span class="badge">리치 에디터</span></h3>
        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">개요 (EN)</label>
        ${richEditorHtml("cc_overview_en", st.overview_en, { minHeight: 90 })}
        <label style="font-size:13px;font-weight:600;display:block;margin:14px 0 4px">개요 (ZH)</label>
        ${richEditorHtml("cc_overview_zh", st.overview_zh, { minHeight: 80 })}
      </div>
      <div class="card">
        <h3 style="margin-top:0">③ 상세설명 <span class="badge">리치 에디터</span></h3>
        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">상세설명 (EN)</label>
        ${richEditorHtml("cc_detail_html_en", st.detail_html_en, { minHeight: 180 })}
        <label style="font-size:13px;font-weight:600;display:block;margin:14px 0 4px">상세설명 (ZH)</label>
        ${richEditorHtml("cc_detail_html_zh", st.detail_html_zh, { minHeight: 120 })}
      </div>
      <div class="card">
        <h3 style="margin-top:0">④ 이용안내 <span class="badge">리치 에디터</span></h3>
        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">이용안내 (EN)</label>
        ${richEditorHtml("cc_guide_html_en", st.guide_html_en, { minHeight: 140 })}
        <label style="font-size:13px;font-weight:600;display:block;margin:14px 0 4px">이용안내 (ZH)</label>
        ${richEditorHtml("cc_guide_html_zh", st.guide_html_zh, { minHeight: 110 })}
      </div>
      <div class="card">
        <h3 style="margin-top:0">⑤ 유의사항 / 정책 <span class="badge">리치 에디터</span></h3>
        <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px">유의사항/정책 (EN)</label>
        ${richEditorHtml("cc_policy_html_en", st.policy_html_en, { minHeight: 140 })}
        <label style="font-size:13px;font-weight:600;display:block;margin:14px 0 4px">유의사항/정책 (ZH)</label>
        ${richEditorHtml("cc_policy_html_zh", st.policy_html_zh, { minHeight: 110 })}
      </div>
      <div class="card">
        <h3 style="margin-top:0">⑥ 위치(주소)</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
          <label style="font-size:13px">주소 (EN)<br><input type="text" id="cc_address_en" value="${escapeAttr(st.address_en)}" style="${inp}"></label>
          <label style="font-size:13px">주소 (ZH)<br><input type="text" id="cc_address_zh" value="${escapeAttr(st.address_zh)}" style="${inp}"></label>
        </div>
      </div>
      <div class="toolbar" style="gap:8px">
        <button type="button" class="btn js-cc-cancel">목록으로</button>
        <button type="button" class="btn btn-primary js-cc-save">저장</button>
      </div>`;
    const hi = main.querySelector("#cc_hero_img");
    if (hi) hi.addEventListener("change", async () => {
      sync();
      for (const f of Array.from(hi.files || [])) { try { const src = await resolveImageSrc(f); st.hero_image_meta.push({ data_url: src, name: f.name }); } catch (e) { alert(e.message || "이미지 추가 실패"); } }
      render();
    });
    main.querySelectorAll(".js-cch-del").forEach((b) => b.addEventListener("click", () => { sync(); st.hero_image_meta.splice(parseInt(b.getAttribute("data-i"), 10), 1); render(); }));
    wireRichEditors(main);
    main.querySelector(".js-cc-cancel").addEventListener("click", () => navigate("ticket-categories"));
    main.querySelector(".js-cc-save").addEventListener("click", () => {
      sync();
      const list2 = loadTicketCategories();
      const row = list2.find((x) => x.id === id);
      Object.assign(row, st, { updatedAt: new Date().toISOString() });
      try {
        saveTicketCategories(list2);
      } catch (e) {
        if (isStorageQuotaExceeded(e)) {
          alert("저장 공간(브라우저 localStorage)이 부족합니다.\n\n붙여넣은 이미지 총량이 브라우저 한도(약 5MB)를 넘었습니다.\n· 이미지 개수를 줄이거나\n· 더 작은 이미지를 사용해 주세요.\n(이미지는 자동 축소되지만 여러 장이 쌓이면 한도를 넘을 수 있습니다.)");
        } else {
          alert("저장에 실패했습니다: " + (e && e.message || e));
        }
        return;
      }
      alert("콘텐츠가 저장되었습니다.");
      navigate("ticket-categories");
    });
  }
  render();
}

function openTicketCategoryModal(main, { parentId, editId }) {
  const list = loadTicketCategories();
  const editing = editId ? list.find((c) => c.id === editId) : null;
  const parent = editing ? (editing.parent_id ? list.find((c) => c.id === editing.parent_id) : null) : (parentId ? list.find((c) => c.id === parentId) : null);
  const parentLabel = parent ? `${parent.name_ko} (${parent.name_en})` : "최상위 (1뎁스)";

  const dim = document.createElement("div");
  dim.id = "tc_modal_dim";
  dim.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:1000";
  dim.innerHTML = `
    <div style="background:#fff;border-radius:10px;padding:22px;width:440px;max-width:92vw;box-shadow:0 12px 40px rgba(0,0,0,.2)">
      <h3 style="margin:0 0 14px">${editing ? "카테고리 수정" : "카테고리 등록"}</h3>
      <div style="display:flex;flex-direction:column;gap:12px">
        <label style="font-size:13px">상위 카테고리<br><input type="text" value="${escapeAttr(parentLabel)}" readonly style="width:100%;margin-top:4px;background:#f5f5f5;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">관리명 (KO) <span style="color:#d33">*</span> <span style="color:var(--muted)">— 내부·CSV 매칭용</span><br><input type="text" id="tc_ko" value="${escapeAttr(editing?.name_ko || "")}" placeholder="예: 워터파크" style="width:100%;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">카테고리명 (EN) <span style="color:#d33">*</span><br><input type="text" id="tc_en" value="${escapeAttr(editing?.name_en || "")}" placeholder="e.g. Water Park" style="width:100%;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">카테고리명 (ZH) <span style="color:var(--muted)">— 선택</span><br><input type="text" id="tc_zh" value="${escapeAttr(editing?.name_zh || "")}" placeholder="选填" style="width:100%;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">노출 순서<br><input type="number" id="tc_order" value="${editing?.order || (list.filter((c) => (parent ? c.parent_id === parent.id : !c.parent_id)).length + 1)}" min="1" style="width:120px;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <p id="tc_err" class="error" style="margin:0"></p>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px">
        <button type="button" class="btn js-tc-cancel">취소</button>
        <button type="button" class="btn btn-primary js-tc-save">저장</button>
      </div>
    </div>`;
  document.body.appendChild(dim);
  const close = () => dim.remove();
  dim.addEventListener("click", (e) => { if (e.target === dim) close(); });
  dim.querySelector(".js-tc-cancel").addEventListener("click", close);
  dim.querySelector(".js-tc-save").addEventListener("click", () => {
    const ko = dim.querySelector("#tc_ko").value.trim();
    const en = dim.querySelector("#tc_en").value.trim();
    const zh = dim.querySelector("#tc_zh").value.trim();
    const order = parseInt(dim.querySelector("#tc_order").value, 10) || 1;
    const err = dim.querySelector("#tc_err");
    err.textContent = "";
    if (!ko) { err.textContent = "관리명(KO)을 입력하세요."; return; }
    if (!en) { err.textContent = "카테고리명(EN)은 필수입니다."; return; }
    const list2 = loadTicketCategories();
    const pid = editing ? editing.parent_id : (parent ? parent.id : null);
    const dupe = list2.find((c) => c.id !== editId && c.name_ko === ko && (c.parent_id || null) === (pid || null));
    if (dupe) { err.textContent = "같은 뎁스에 동일 관리명이 이미 있습니다."; return; }
    const now = new Date().toISOString();
    if (editing) {
      const row = list2.find((c) => c.id === editId);
      Object.assign(row, { name_ko: ko, name_en: en, name_zh: zh, order, updatedAt: now });
    } else {
      list2.push({ id: uid(), code: nextTicketCategoryCode(list2), name_ko: ko, name_en: en, name_zh: zh, parent_id: pid || null, order, updatedAt: now });
    }
    saveTicketCategories(list2);
    close();
    renderTicketCategoryList(main);
  });
}

/* =========================== S13 쿠폰 스펙 관리 =========================== */
/** 더미 CSV 업로드 데이터셋 (버튼 클릭 시 주입 — 파일 I/O 대체).
 *  기존 DET LV.1(덮어쓰기) + 신규 DZ1 2레벨(추가) + 카테고리 오류행(실패) 을 섞어 검증·이력을 시연. */
function ticketDummyUploadRows() {
  const su = { use_start: "2026-09-01", use_end: "2027-03-31" };
  return [
    { category: "스키", product_type: "리프트권", coupon_id: "DET", pass_name: "OAT_외국인_리프트", level: 1, coupon_name: "4 hour lift pass (peak season)", price: 41902, discount: "4시간권 등 4종", use_start: "2026-12-18", use_end: "2027-01-31" },
    { category: "부대시설", product_type: "", coupon_id: "DZ1", pass_name: "OAT_외국인_밸리사우나_신규", level: 1, coupon_name: "Valley Condo Sauna Plus (Adult)", price: 7000, discount: "", ...su },
    { category: "부대시설", product_type: "", coupon_id: "DZ1", pass_name: "OAT_외국인_밸리사우나_신규", level: 2, coupon_name: "Valley Condo Sauna Plus (Child)", price: 5000, discount: "", ...su },
    { category: "카트레이싱", product_type: "", coupon_id: "DK1", pass_name: "OAT_카트_1회", level: 1, coupon_name: "카트 1회권", price: 25000, discount: "", use_start: "2026-07-10", use_end: "2026-12-31" },
  ];
}

function runTicketDummyUpload(main) {
  const rows = ticketDummyUploadRows();
  const koSet = ticketCategoryKoSet();
  const specs = loadCouponSpecs();
  const existsKey = new Set(specs.map((s) => s.coupon_id + "|" + s.level));

  // 1) 검증 + 기존 존재 여부 판정
  const report = [];
  const overwriteTargets = [];
  const validAdds = [];
  rows.forEach((r, i) => {
    const line = i + 1;
    if (!koSet.has(r.category)) { report.push({ line, coupon_id: r.coupon_id, level: r.level, status: "fail", reason: `카테고리 불일치 ("${r.category}" 미등록)` }); return; }
    if (r.product_type && !koSet.has(r.product_type)) { report.push({ line, coupon_id: r.coupon_id, level: r.level, status: "fail", reason: `상품유형 불일치 ("${r.product_type}" 미등록)` }); return; }
    if (existsKey.has(r.coupon_id + "|" + r.level)) { overwriteTargets.push(r); report.push({ line, coupon_id: r.coupon_id, level: r.level, status: "overwrite", reason: "기존 스펙 덮어쓰기" }); }
    else { validAdds.push(r); report.push({ line, coupon_id: r.coupon_id, level: r.level, status: "success", reason: "신규 등록" }); }
  });

  // 2) 덮어쓰기 확인
  if (overwriteTargets.length) {
    if (!confirm(`${overwriteTargets.length}건이 이미 존재합니다(쿠폰코드+레벨 동일). 덮어쓰시겠습니까?\n[취소] 시 업로드를 중단합니다.`)) {
      alert("업로드를 중단했습니다. 변경사항이 없습니다.");
      return;
    }
  }

  // 3) 반영
  const now = new Date().toISOString();
  const toRow = (r) => ({
    id: uid(), coupon_id: r.coupon_id, pass_name: r.pass_name, category: r.category, product_type: r.product_type || "",
    level: r.level, level_name: r.level === 1 ? "대인" : r.level === 2 ? "소인" : "LV." + r.level,
    coupon_name: r.coupon_name, price: r.price, discount_target: r.discount || "",
    use_start_date: r.use_start, use_end_date: r.use_end, active: true, created_at: now, updated_at: now,
  });
  overwriteTargets.forEach((r) => {
    const idx = specs.findIndex((s) => s.coupon_id === r.coupon_id && s.level === r.level);
    const keepActive = idx >= 0 ? specs[idx].active : true;
    const nr = toRow(r); nr.active = keepActive !== false;
    if (idx >= 0) specs[idx] = { ...specs[idx], ...nr }; else specs.push(nr);
  });
  validAdds.forEach((r) => specs.push(toRow(r)));
  saveCouponSpecs(specs);

  const success = report.filter((x) => x.status !== "fail").length;
  const fail = report.filter((x) => x.status === "fail").length;
  const hist = loadTicketUploadHistory();
  hist.unshift({ id: uid(), at: now, filename: "waterpark_ski_specs_dummy.csv", total: report.length, success, fail, uploader: "admin", rows: report });
  saveTicketUploadHistory(hist.slice(0, 50));

  alert(`업로드 완료 — 전체 ${report.length}건 · 성공 ${success} · 실패 ${fail}\n(성공에는 덮어쓰기 ${overwriteTargets.length}건 포함)`);
  renderCouponSpecPage(main, "list");
}

function renderCouponSpecPage(main, tab) {
  ensureTicketStores();
  const t = tab === "history" ? "history" : "list";
  const tabPills = `
    <a class="room-master-tab ${t === "list" ? "active" : ""}" href="#/coupon-specs">업로드 & 스펙 목록</a>
    <a class="room-master-tab ${t === "history" ? "active" : ""}" href="#/coupon-specs/history">업로드 이력</a>`;

  if (t === "history") {
    const hist = loadTicketUploadHistory();
    const rows = hist.map((h, i) => `
      <tr class="js-hist-row" data-idx="${i}" style="cursor:pointer">
        <td>${formatDate(h.at)}</td><td>${escapeHtml(h.filename)}</td>
        <td>${h.total}</td><td style="color:#1a7f37">${h.success}</td><td style="color:#d33">${h.fail}</td>
        <td><span class="link">상세 보기 ▾</span></td>
      </tr>
      <tr class="js-hist-detail" data-idx="${i}" style="display:none"><td colspan="6" style="background:#fafafa">
        <table style="margin:6px 0"><thead><tr><th>라인</th><th>쿠폰코드</th><th>레벨</th><th>결과</th><th>사유</th></tr></thead>
        <tbody>${h.rows.map((r) => `<tr><td>${r.line}</td><td>${escapeHtml(r.coupon_id)}</td><td>${r.level}</td><td>${r.status === "fail" ? '<span class="badge off">실패</span>' : r.status === "overwrite" ? '<span class="badge">덮어쓰기</span>' : '<span class="badge on">성공</span>'}</td><td>${escapeHtml(r.reason)}</td></tr>`).join("")}</tbody></table>
      </td></tr>`).join("");
    main.innerHTML = `
      <h2 class="page-title">쿠폰 스펙 관리 <span class="badge" style="background:#fce7f3;color:#ec4899">티켓관리</span></h2>
      <p class="page-desc">High1 마케팅팀 제공 스펙을 등록·관리합니다. 저장소: <code>${STORAGE_COUPON_SPECS}</code></p>
      <div class="room-master-tabs">${tabPills}</div>
      <div class="card">
        ${hist.length === 0 ? `<div class="empty">업로드 이력이 없습니다. [업로드 & 스펙 목록] 탭에서 <strong>샘플 스펙 불러오기</strong>를 눌러보세요.</div>`
          : `<table><thead><tr><th>업로드 일시</th><th>파일명</th><th>전체</th><th>성공</th><th>실패</th><th>상세</th></tr></thead><tbody>${rows}</tbody></table>`}
      </div>`;
    main.querySelectorAll(".js-hist-row").forEach((tr) => tr.addEventListener("click", () => {
      const d = main.querySelector(`.js-hist-detail[data-idx="${tr.getAttribute("data-idx")}"]`);
      if (d) d.style.display = d.style.display === "none" ? "" : "none";
    }));
    return;
  }

  // 탭A — 업로드 & 스펙 목록
  const specs = loadCouponSpecs();
  const groups = Array.from(groupCouponSpecs(specs).values());
  // 카드형(A안): 쿠폰ID = 그룹 카드, 레벨 = 카드 내 하위 테이블
  let cards = "";
  groups.forEach((g) => {
    const linked = ticketProductCountByCoupon(g.coupon_id);
    const issued = 0; // Phase 1: 발급 쿠폰(S16) 미구현 → 0 고정
    const canDelete = linked === 0 && issued === 0;
    const catCol = `${escapeHtml(g.category)}${g.product_type ? " › " + escapeHtml(g.product_type) : ""}`;
    const lvRows = g.rows.map((r) => `
        <tr>
          <td><span class="tk-lv-pill ${r.level_name === "아동" ? "lv2" : ""}">LV.${r.level}</span> ${escapeHtml(r.level_name)}</td>
          <td>${escapeHtml(r.coupon_name)}</td>
          <td>${catCol}</td>
          <td>${Number(r.price).toLocaleString()}원</td>
          <td>${escapeHtml(r.discount_target || "-")}</td>
          <td>${escapeHtml(r.use_start_date)} ~ ${escapeHtml(r.use_end_date)}</td>
        </tr>`).join("");
    cards += `
      <div class="tk-card ${g.active ? "" : "is-off"}">
        <div class="tk-card-head">
          <span class="tk-code">${escapeHtml(g.coupon_id)}</span>
          <span class="tk-head-title">${escapeHtml(g.pass_name)}</span>
          <span class="tk-head-meta">레벨 ${g.rows.length} · 연결상품 ${linked} · 발급 ${issued}</span>
          <span class="tk-head-actions">
            <span class="badge ${g.active ? "on" : "off"}">${g.active ? "노출 ON" : "노출 OFF 🔒"}</span>
            <button type="button" class="btn btn-ghost js-cs-toggle" data-cid="${escapeAttr(g.coupon_id)}">${g.active ? "노출 OFF" : "노출 ON"}</button>
            <button type="button" class="btn btn-ghost js-cs-del" data-cid="${escapeAttr(g.coupon_id)}" ${canDelete ? "" : `disabled title="연결 상품 ${linked}개 / 발급 쿠폰 ${issued}개가 있어 삭제할 수 없습니다"`}>삭제</button>
          </span>
        </div>
        <div class="tk-lv-scroll"><table class="tk-lv-table">
          <thead><tr><th style="width:110px">레벨</th><th style="min-width:180px">쿠폰명</th><th style="width:130px">카테고리</th><th style="width:95px">입금가</th><th style="min-width:200px">할인대상내역</th><th style="width:180px">사용기간</th></tr></thead>
          <tbody>${lvRows}</tbody>
        </table></div>
      </div>`;
  });

  main.innerHTML = `
    <h2 class="page-title">쿠폰 스펙 관리 <span class="badge" style="background:#fce7f3;color:#ec4899">티켓관리</span></h2>
    <p class="page-desc">High1 제공 쿠폰 스펙을 등록·관리합니다. <strong>카드 = 쿠폰ID(코드), 카드 안 행 = 레벨(대인/소인)</strong>. 스펙은 S14 상품의 연결 소스입니다. 저장소: <code>${STORAGE_COUPON_SPECS}</code></p>
    <div class="room-master-tabs">${tabPills}</div>
    <div class="card">
      <div class="toolbar" style="justify-content:space-between">
        <span style="color:var(--muted);font-size:13px">등록된 스펙 ${groups.length}종 (레벨행 ${specs.length}건)</span>
        <span style="display:flex;gap:8px">
          <button type="button" class="btn js-cs-template">⭳ CSV 템플릿</button>
          <button type="button" class="btn btn-primary js-cs-upload">⭱ 샘플 스펙 불러오기 (더미)</button>
        </span>
      </div>
      <div class="notice" style="background:#fdf2f8;border:1px solid #fbcfe8;border-radius:6px;padding:8px 12px;font-size:12px;color:#9d174d;margin-bottom:12px">
        프로토타입: 실제 파일 업로드 대신 <strong>[샘플 스펙 불러오기]</strong> 버튼이 더미 CSV(리프트 DET LV.1 덮어쓰기 + 부대시설 DZ1 2레벨 신규 + 카테고리 오류행 1건)를 주입해 <strong>검증·덮어쓰기 확인·이력</strong>을 시연합니다. S17 미등록 카테고리 행은 실패 처리됩니다.
      </div>
      ${groups.length === 0 ? `<div class="empty">등록된 스펙이 없습니다. <strong>[샘플 스펙 불러오기]</strong>를 눌러 주입하세요.</div>` : cards}
    </div>`;

  main.querySelector(".js-cs-upload").addEventListener("click", () => runTicketDummyUpload(main));
  main.querySelector(".js-cs-template").addEventListener("click", () => {
    const header = ["카테고리", "상품유형", "쿠폰코드", "이용권명", "레벨", "쿠폰명", "입금가", "할인대상내역", "사용시작일", "사용종료일"];
    const sample = ["스키", "리프트권", "DET", "OAT_외국인_리프트", "1", "4 hour lift pass (peak season)", "41902", "4시간권 등 4종", "2026-12-18", "2027-01-31"];
    const csv = "﻿" + header.join(",") + "\n" + sample.join(",") + "\n";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "coupon_spec_template.csv"; a.click(); URL.revokeObjectURL(a.href);
  });
  main.querySelectorAll(".js-cs-toggle").forEach((b) => b.addEventListener("click", () => {
    const cid = b.getAttribute("data-cid");
    const list = loadCouponSpecs();
    const curOn = list.filter((s) => s.coupon_id === cid).every((s) => s.active !== false);
    if (!confirm(curOn ? `쿠폰 ${cid}를 미노출 처리하시겠습니까?\n연결된 티켓 상품이 전부 강제 미노출(🔒)됩니다.` : `쿠폰 ${cid}를 노출 처리하시겠습니까?`)) return;
    list.forEach((s) => { if (s.coupon_id === cid) s.active = !curOn; });
    saveCouponSpecs(list);
    renderCouponSpecPage(main, "list");
  }));
  main.querySelectorAll(".js-cs-del").forEach((b) => b.addEventListener("click", () => {
    const cid = b.getAttribute("data-cid");
    if (!confirm(`쿠폰 스펙 ${cid}를 삭제할까요? (연결 상품·발급 쿠폰이 0건일 때만 가능)`)) return;
    saveCouponSpecs(loadCouponSpecs().filter((s) => s.coupon_id !== cid));
    renderCouponSpecPage(main, "list");
  }));
}

/* =========================== S14-A 티켓 상품 목록 =========================== */
function renderTicketProductList(main) {
  ensureTicketStores();
  const products = loadTicketProducts();
  const specs = loadCouponSpecs();
  const specByCoupon = groupCouponSpecs(specs);
  const allCats = loadTicketCategories();
  // 카테고리 체인 노출 여부 (1뎁스 미노출 → 하위·상품 강제 미노출)
  const catChainVisible = (p) => {
    const c1 = allCats.find((c) => !c.parent_id && c.name_ko === p.category_1);
    if (c1 && c1.visibility === "N") return false;
    if (p.category_2) { const c2 = allCats.find((c) => c.parent_id === (c1 && c1.id) && c.name_ko === p.category_2); if (c2 && c2.visibility === "N") return false; }
    return true;
  };

  // 카드형(A안): 상품 = 그룹 카드(헤더=상품명·쿠폰ID·카테고리·노출·액션), 레벨 = 카드 내 하위 테이블(입금가·마진·판매가)
  const cards = products
    .slice()
    .sort((a, b) => String(a.product_code || "").localeCompare(String(b.product_code || ""))) // 11-27 개발환경 기준(B-111): 상품번호 순
    .map((p) => {
      const g = specByCoupon.get(p.spec_coupon_id);
      const specOn = g ? g.active : false;
      const catOn = catChainVisible(p);
      const sale = ticketSaleStatus(p);
      const forcedHide = !specOn || !catOn; // 스펙 OFF 또는 카테고리 미노출 → 강제 미노출
      const shown = p.visibility !== "N" && specOn && catOn && sale.key === "on"; // 노출 = 스펙ON AND 카테고리ON AND 상품ON AND 판매중
      const margin = getTicketMargin(p.spec_coupon_id);
      const marginLabel = margin.type === "rate" ? `${margin.value}%` : `+${Number(margin.value).toLocaleString()}원`;
      const saleBadgeCls = sale.key === "on" ? "on" : "off";
      const catCol = `${escapeHtml(p.category_1)}${p.category_2 ? " › " + escapeHtml(p.category_2) : ""}`;
      const saleCol = escapeHtml(fmtSalePeriod(p));
      const plevels = Array.isArray(p.spec_levels) && p.spec_levels.length ? p.spec_levels : (g ? g.rows.map((r) => r.level) : []);
      const selRows = g ? g.rows.filter((r) => plevels.includes(r.level)) : [];
      const lvRows = g ? selRows.map((r) => {
        const sell = computeSellPrice(r.price, margin.type, margin.value);
        return `
        <tr>
          <td><span class="tk-lv-pill ${r.level_name === "아동" ? "lv2" : ""}">LV.${r.level}</span> ${escapeHtml(r.level_name)}</td>
          <td>${escapeHtml(r.coupon_name)}</td>
          <td>${catCol}</td>
          <td>${saleCol}</td>
          <td>${escapeHtml(r.use_start_date)} ~ ${escapeHtml(r.use_end_date)}</td>
          <td>${Number(r.price).toLocaleString()}원</td>
          <td>${marginLabel}</td>
          <td class="tk-sell">${sell.toLocaleString()}원</td>
        </tr>`;
      }).join("") : `<tr><td colspan="8" style="color:#d33">⚠ 연결 스펙(${escapeHtml(p.spec_coupon_id)})을 찾을 수 없습니다.</td></tr>`;
      const thumb = ticketProductImg(p) ? `<img src="${escapeAttr(ticketProductImg(p))}" alt="" style="width:44px;height:30px;object-fit:cover;border-radius:4px;flex-shrink:0">` : "";
      return `
      <div class="tk-card ${shown ? "" : "is-off"}">
        <div class="tk-card-head">
          ${thumb}
          <span class="tk-code tk-code-prod">${escapeHtml(p.spec_coupon_id)}</span>
          <span class="tk-head-title">${escapeHtml(p.name_en)}${p.name_zh ? ` <span style="color:var(--muted);font-weight:400">${escapeHtml(p.name_zh)}</span>` : ""}</span>
          <span class="tk-head-actions">
            <span class="badge ${saleBadgeCls}">${sale.label}</span>
            ${forcedHide ? '<span class="badge off">강제 미노출 🔒</span>' : `<span class="badge ${shown ? "on" : "off"}">${shown ? "노출중" : "미노출"}</span>`}
            <button type="button" class="btn btn-ghost js-tp-toggle" data-id="${escapeAttr(p.id)}" ${forcedHide ? "disabled title=\"연결 스펙이 미노출(OFF)이라 제어할 수 없습니다\"" : ""}>${p.visibility === "N" ? "노출" : "미노출"}</button>
            <button type="button" class="btn btn-ghost js-tp-edit" data-id="${escapeAttr(p.id)}">수정</button>
            <button type="button" class="btn btn-ghost js-tp-del" data-id="${escapeAttr(p.id)}">삭제</button>
          </span>
        </div>
        <div class="tk-lv-scroll"><table class="tk-lv-table">
          <thead><tr><th style="width:110px">레벨</th><th style="min-width:180px">쿠폰명</th><th style="width:130px">카테고리</th><th style="width:170px">판매기간</th><th style="width:170px">사용기간</th><th style="width:95px">입금가</th><th style="width:95px">적용 마진</th><th style="width:105px">판매가</th></tr></thead>
          <tbody>${lvRows}</tbody>
        </table></div>
      </div>`;
    }).join("");

  main.innerHTML = `
    <h2 class="page-title">티켓 상품 <span class="badge" style="background:#fce7f3;color:#ec4899">티켓관리</span></h2>
    <p class="page-desc">S13 쿠폰 스펙 기반 판매 상품입니다(코드 1 : 상품 N). <strong>카드 = 상품, 카드 안 행 = 이 상품에 선택된 레벨</strong>(상품 등록 시 코드의 레벨을 다중선택). 마진은 쿠폰ID 단위(S11 티켓 탭)로 관리되며 여기선 판매가로 표시만 됩니다. 저장소: <code>${STORAGE_TICKET_PRODUCTS}</code></p>
    <div class="card">
      <div class="toolbar" style="justify-content:space-between">
        <span style="color:var(--muted);font-size:13px">총 ${products.length}개 상품</span>
        <button type="button" class="btn btn-primary js-tp-new">+ 상품 등록</button>
      </div>
      ${products.length === 0 ? `<div class="empty">등록된 티켓 상품이 없습니다. <strong>[+ 상품 등록]</strong>으로 추가하세요. (먼저 S13에 스펙이 있어야 합니다)</div>` : cards}
    </div>`;

  const newBtn = main.querySelector(".js-tp-new");
  if (newBtn) newBtn.addEventListener("click", () => {
    if (loadCouponSpecs().length === 0) { alert("먼저 S13 쿠폰 스펙 관리에서 스펙을 등록하세요."); return; }
    navigate("ticket-products/new");
  });
  main.querySelectorAll(".js-tp-edit").forEach((b) => b.addEventListener("click", () => navigate("ticket-products/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-tp-del").forEach((b) => b.addEventListener("click", async () => {
    const tid = b.getAttribute("data-id");
    const tp = loadTicketProducts().find((x) => x.id === tid) || {};
    const linked = pkgProductsUsingTicket(tid);
    const ok = await adminConfirm({
      title: "티켓 상품을 삭제하시겠습니까?",
      desc: linked.length ? `이 티켓은 패키지 ${linked.length}개에 결합되어 있습니다. 삭제하면 그 패키지에서 이 티켓을 고를 수 없고, 고를 티켓이 없어지는 패키지는 프런트에 노출되지 않습니다.` : "",
      rows: [["티켓 상품", tp.name_en || tp.product_code || tid, "삭제"]].concat(linked.map((p) => ["결합된 패키지", `${p.product_code} · ${p.name_ko || p.name_en || ""}`, "이 티켓 빠짐"])),
      okText: "삭제",
    });
    if (!ok) return;
    saveTicketProducts(loadTicketProducts().filter((x) => x.id !== tid));
    renderTicketProductList(main);
  }));
  main.querySelectorAll(".js-tp-toggle").forEach((b) => b.addEventListener("click", async () => {
    const list = loadTicketProducts();
    const p = list.find((x) => x.id === b.getAttribute("data-id"));
    if (!p) return;
    const linked = pkgProductsUsingTicket(p.id);
    if (!(await adminConfirm({ title: "노출 여부를 바꾸시겠습니까?",
      desc: linked.length && p.visibility !== "N" ? `이 티켓은 패키지 ${linked.length}개에 결합되어 있습니다. 숨기면 그 패키지에서도 이 티켓을 고를 수 없습니다.` : "",
      rows: [["노출 여부 · " + (p.name_en || p.product_code || ""), p.visibility === "N" ? "숨김" : "노출", p.visibility === "N" ? "노출" : "숨김"]].concat(p.visibility !== "N" ? linked.map((x) => ["결합된 패키지", `${x.product_code} · ${x.name_ko || x.name_en || ""}`, "이 티켓 고를 수 없음"]) : []) }))) return;
    p.visibility = p.visibility === "N" ? "Y" : "N";
    p.updated_at = new Date().toISOString();
    saveTicketProducts(list);
    renderTicketProductList(main);
  }));
}

/* =========================== S14-B 티켓 상품 마스터 (+탭2 커트오프) =========================== */
function renderTicketProductForm(main, id) {
  ensureTicketStores();
  const editing = id ? loadTicketProducts().find((x) => x.id === id) : null;
  const specGroups = Array.from(groupCouponSpecs(loadCouponSpecs()).values());

  const state = {
    tab: "master",
    name_en: editing?.name_en || "",
    name_zh: editing?.name_zh || "",
    cat1: editing?.category_1 || "",
    cat2: editing?.category_2 || "",
    spec_coupon_id: editing?.spec_coupon_id || "",
    spec_levels: editing?.spec_levels ? editing.spec_levels.slice() : [], // 이 상품에 포함할 레벨(다중선택). 빈 배열이면 render에서 전체 기본선택.
    visibility: editing?.visibility || "Y",
    sale_start_date: editing?.sale_start_date || "",
    sale_end_date: editing?.sale_end_date || "",
    date_mode: "open", // 오픈형 고정 (v0.4·항목4)
    cutoff: editing?.cutoff ? { ...editing.cutoff } : { n: 1, unit: "day", time: "23:59" },
    // 오픈형은 취소 특례(사용종료일 기준)를 적용하므로 이용일 구간은 편집하지 않음(항목5·v0.11 8.2).
    // 날짜지정형 전환 대비 기본값만 보존.
    cancel_policy: editing?.cancel_policy ? editing.cancel_policy.map((c) => ({ ...c })) : [{ base: "3plus", penalty: 0 }, { base: "today", penalty: 100 }],
    // 상품 이미지 — 썸네일만(검색결과·브릿지 카드·메인 추천). 상세설명·안내·정책·위치·히어로는 뎁스(S17 카테고리/컨텐츠) 소유.
    thumb_meta: editing?.thumb_meta ? editing.thumb_meta.map((m) => ({ ...m })) : [],
  };

  function syncFromDom() {
    const q = (id2) => main.querySelector(id2);
    if (state.tab === "master") {
      if (q("#tp_en")) state.name_en = q("#tp_en").value;
      if (q("#tp_zh")) state.name_zh = q("#tp_zh").value;
      if (q("#tp_sale_s")) state.sale_start_date = q("#tp_sale_s").value;
      if (q("#tp_sale_e")) state.sale_end_date = q("#tp_sale_e").value;
    } else if (state.tab === "date") {
      if (q("#tp_cutn")) state.cutoff.n = parseInt(q("#tp_cutn").value, 10) || 0;
      if (q("#tp_cutunit")) state.cutoff.unit = q("#tp_cutunit").value;
      if (q("#tp_cuttime")) state.cutoff.time = q("#tp_cuttime").value;
    }
    // 썸네일은 파일 입력·state 직접 관리라 sync 불필요
  }

  function render() {
    const tops = ticketTopCategories();
    const subs = state.cat1 ? ticketSubCategories((tops.find((t) => t.name_ko === state.cat1) || {}).id) : [];
    // 항목3: 카테고리1(+2) 선택 → 연결 스펙 필터. 1개면 자동선택.
    const filteredSpecs = state.cat1
      ? specGroups.filter((sg) => sg.category === state.cat1 && (state.cat2 ? sg.product_type === state.cat2 : true))
      : [];
    if (state.spec_coupon_id && !filteredSpecs.some((s) => s.coupon_id === state.spec_coupon_id)) state.spec_coupon_id = "";
    if (!state.spec_coupon_id && filteredSpecs.length === 1) state.spec_coupon_id = filteredSpecs[0].coupon_id;

    const g = specGroups.find((x) => x.coupon_id === state.spec_coupon_id);
    // 스펙 선택 시 레벨 미선택이면 전체 기본선택(관리자는 체크 해제로 좁힘). 최소 1개는 저장 시 검증.
    if (g && state.spec_levels.length === 0) state.spec_levels = g.rows.map((r) => r.level);
    const margin = getTicketMargin(state.spec_coupon_id);
    const marginLabel = margin.type === "rate" ? `${margin.value}%` : `+${Number(margin.value).toLocaleString()}원`;
    const useEnd = g && g.rows.length ? g.rows[0].use_end_date : "";

    const tabPills = `
      <a class="room-master-tab ${state.tab === "master" ? "active" : ""}" href="javascript:void(0)" data-tab="master">탭1 · 상품 마스터</a>
      <a class="room-master-tab ${state.tab === "date" ? "active" : ""}" href="javascript:void(0)" data-tab="date">탭2 · 날짜 설정</a>`;

    const thumbCardHtml = () => {
      const grid = "display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-bottom:10px";
      const thumbs = state.thumb_meta.length
        ? state.thumb_meta.map((m, i) => `<div class="image-meta-item"><img src="${escapeAttr(m.data_url)}" alt="" style="width:100%;height:90px;object-fit:cover;border-radius:6px"><button type="button" class="image-meta-delete js-tpt-del" data-i="${i}">×</button></div>`).join("")
        : `<div style="color:var(--muted);font-size:13px;padding:8px 0">등록된 썸네일이 없습니다.</div>`;
      return `<div class="card">
          <h3 style="margin-top:0">③ 썸네일 <span class="badge">검색결과·브릿지 카드·메인 추천</span></h3>
          <div class="notice" style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:6px;padding:8px 12px;font-size:12px;color:#3730a3;margin:0 0 10px">상세설명·이용안내·정책·위치·히어로 이미지는 <strong>카테고리/컨텐츠 관리(S17)</strong>에서 뎁스 단위로 관리합니다. 상품엔 목록 대표 <strong>썸네일</strong>만 등록합니다. (${PLACE_IMAGE_MAX_MB}MB 이하, 첫 장이 대표)</div>
          <div class="image-meta-list" style="${grid}">${thumbs}</div>
          <input type="file" id="tp_thumb_img" accept="image/*" multiple>
        </div>`;
    };

    const inputStyle = "width:100%;padding:8px;border:1px solid #ddd;border-radius:6px";
    let panel = "";
    if (state.tab === "master") {
      const levelRows = g ? g.rows.map((r) => {
        const sell = computeSellPrice(r.price, margin.type, margin.value);
        const checked = state.spec_levels.includes(r.level) ? "checked" : "";
        return `<tr><td style="text-align:center"><input type="checkbox" class="js-tp-lv" data-lv="${r.level}" ${checked}></td><td><span class="tk-lv-pill">LV.${r.level}</span> ${escapeHtml(r.coupon_name)}</td><td>${Number(r.price).toLocaleString()}원</td><td><strong>${sell.toLocaleString()}원</strong></td><td style="font-size:12px;color:var(--muted)">${escapeHtml(r.use_start_date)} ~ ${escapeHtml(r.use_end_date)}</td></tr>`;
      }).join("") : `<tr><td colspan="5" style="color:var(--muted)">카테고리를 선택하면 연결 스펙이 좁혀지고, 스펙 선택 시 레벨 목록이 표시됩니다.</td></tr>`;
      // 항목3: 필터된 스펙 드롭다운 (카테고리 미선택 시 안내)
      const specOptions = !state.cat1
        ? `<option value="">먼저 카테고리를 선택하세요</option>`
        : filteredSpecs.length === 0
          ? `<option value="">이 카테고리에 연결 가능한 스펙 없음</option>`
          : `<option value="">선택</option>` + filteredSpecs.map((sg) => `<option value="${escapeAttr(sg.coupon_id)}" ${state.spec_coupon_id === sg.coupon_id ? "selected" : ""}>${escapeHtml(sg.coupon_id)} — ${escapeHtml(sg.pass_name)}</option>`).join("");
      panel = `
        <div class="card">
          <h3 style="margin-top:0">① 기본정보</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            <label style="font-size:13px">상품명 (EN) <span style="color:#d33">*</span><br><input type="text" id="tp_en" value="${escapeAttr(state.name_en)}" style="${inputStyle}"></label>
            <label style="font-size:13px">상품명 (ZH) <span style="color:var(--muted)">선택</span><br><input type="text" id="tp_zh" value="${escapeAttr(state.name_zh)}" style="${inputStyle}"></label>
            <label style="font-size:13px">카테고리 1뎁스 <span style="color:#d33">*</span><br>
              <select id="tp_cat1" style="${inputStyle}"><option value="">선택</option>${tops.map((t) => `<option value="${escapeAttr(t.name_ko)}" ${state.cat1 === t.name_ko ? "selected" : ""}>${escapeHtml(t.name_ko)} (${escapeHtml(t.name_en)})</option>`).join("")}</select></label>
            <label style="font-size:13px">카테고리 2뎁스 (상품유형)<br>
              <select id="tp_cat2" style="${inputStyle}" ${subs.length ? "" : "disabled"}><option value="">${subs.length ? "전체(상품유형 무관)" : "— 없음"}</option>${subs.map((s) => `<option value="${escapeAttr(s.name_ko)}" ${state.cat2 === s.name_ko ? "selected" : ""}>${escapeHtml(s.name_ko)}</option>`).join("")}</select></label>
            <label style="font-size:13px">연결 스펙 (쿠폰ID) <span style="color:#d33">*</span> <span style="color:var(--muted)">— 카테고리로 자동 필터</span><br>
              <select id="tp_spec" style="${inputStyle}" ${state.cat1 && filteredSpecs.length ? "" : "disabled"}>${specOptions}</select></label>
            <label style="font-size:13px">노출 여부<br>
              <select id="tp_vis" style="${inputStyle}"><option value="Y" ${state.visibility !== "N" ? "selected" : ""}>노출</option><option value="N" ${state.visibility === "N" ? "selected" : ""}>미노출</option></select></label>
            <label style="font-size:13px">판매 시작일 <span style="color:var(--muted)">선택·미설정 시 즉시</span><br><input type="date" id="tp_sale_s" value="${escapeAttr(state.sale_start_date)}" style="${inputStyle}"></label>
            <label style="font-size:13px">판매 종료일 <span style="color:var(--muted)">선택·경과 시 자동 미노출</span><br><input type="date" id="tp_sale_e" value="${escapeAttr(state.sale_end_date)}" style="${inputStyle}"></label>
          </div>
          <div class="notice" style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:6px;padding:8px 12px;font-size:12px;color:#1e40af;margin-top:10px">판매기간(우리 홈페이지 판매 가능 기간)은 High1 사용기간(현장 입장 가능 기간)과 별개입니다. 판매종료일 자정 경과 시 프런트 자동 미노출(v0.9).</div>
        </div>
        <div class="card">
          <h3 style="margin-top:0">② 레벨 구성 (다중선택) & 판매가 <span class="badge">마진 읽기전용</span></h3>
          <p class="page-desc" style="margin-top:0">이 코드의 레벨 중 <strong>이 상품에 포함할 레벨을 선택</strong>합니다(최소 1개). 선택한 레벨이 프런트 옵션이 됩니다. 마진: 쿠폰ID <strong>${escapeHtml(state.spec_coupon_id || "-")}</strong> 기준 <strong>${state.spec_coupon_id ? marginLabel : "-"}</strong> · <span class="link js-margin-link" style="cursor:pointer">편집: S11 마진관리 티켓 탭 →</span></p>
          <table><thead><tr><th style="width:44px">선택</th><th>레벨 / 쿠폰명</th><th>입금가</th><th>판매가</th><th style="width:180px">사용기간</th></tr></thead><tbody>${levelRows}</tbody></table>
          <p class="page-desc" style="margin:8px 0 0;font-size:12px">선택 <strong id="tp_lvcount">${state.spec_levels.length}</strong>개 · 레벨마다 쿠폰명·입금가·사용기간이 다릅니다(성수기/비수기 등). 취소·환불은 각 레벨(쿠폰)의 사용종료일 기준으로 판정됩니다.</p>
        </div>
        <div class="card">
          <h3 style="margin-top:0">③ 취소/환불 정책 <span class="badge" style="background:#ecfdf5;color:#047857">오픈형 고정</span></h3>
          <p class="page-desc" style="margin-top:0">오픈형 상품은 이용일이 없어 <strong>이용일 기준 구간을 설정하지 않습니다.</strong> 아래 <strong>사용기간 종료일 기준</strong> 규칙이 자동 적용됩니다. (정책 v0.11 8.2절)</p>
          <p class="page-desc" style="margin-top:0;font-size:12px">기준일 = <strong>각 레벨(쿠폰)의 사용종료일</strong>. 한 상품에 사용기간이 다른 레벨이 섞여도 쿠폰별로 개별 판정합니다.</p>
          <table><thead><tr><th>취소 시점</th><th>쿠폰 상태</th><th>환불</th></tr></thead><tbody>
            <tr><td>해당 레벨 사용종료일 이전</td><td>미사용 (SOLD)</td><td style="color:#1a7f37;font-weight:600">전액 환불</td></tr>
            <tr><td>해당 레벨 사용종료일 이후</td><td>미사용 (SOLD)</td><td style="color:#d33;font-weight:600">환불 불가</td></tr>
            <tr><td>사용 완료 후</td><td>사용됨 (USED)</td><td style="color:#d33;font-weight:600">환불 불가</td></tr>
          </tbody></table>
        </div>
        ${thumbCardHtml()}`;
    } else if (state.tab === "date") {
      const isOpen = state.date_mode === "open";
      panel = `
        <div class="card">
          <h3 style="margin-top:0">날짜 방식</h3>
          <div style="display:flex;align-items:center;gap:8px;font-size:14px"><span class="badge on">오픈형 (고정)</span> 사용기간 내 자유 사용 — 현재 운영 방식</div>
          <div class="notice" style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:6px;padding:8px 12px;font-size:12px;color:#065f46;margin-top:10px">오픈형은 날짜별 한도·입금가 설정이 없습니다. 사용기간은 스펙(사용시작/종료일)을 표시용으로만 사용하며 날짜 유효성 체크는 하지 않습니다(DBER31/32 미발생). ※ 날짜지정형은 정책상 기능 유지이나 현재 프로토타입 범위 밖.</div>
        </div>
        ${isOpen
          ? `<div class="card"><h3 style="margin-top:0">커트오프 (예약 마감)</h3><div class="notice" style="background:#f8f9fb;border:1px solid #e5e7eb;border-radius:6px;padding:8px 12px;font-size:12px;color:var(--muted)">커트오프는 <strong>이용일 기준 마감</strong>이라 이용일이 없는 <strong>오픈형에는 적용되지 않습니다.</strong> 날짜지정형에서만 설정합니다.</div></div>`
          : `<div class="card">
          <h3 style="margin-top:0">커트오프 (예약 마감)</h3>
          <p class="page-desc" style="margin-top:0">미설정 시 이용일 당일 자정까지 구매 가능.</p>
          <div style="display:flex;align-items:center;gap:8px">
            이용일 <input type="number" id="tp_cutn" value="${state.cutoff.n}" min="0" style="width:70px;padding:6px">
            <select id="tp_cutunit" style="padding:6px"><option value="day" ${state.cutoff.unit === "day" ? "selected" : ""}>일</option><option value="hour" ${state.cutoff.unit === "hour" ? "selected" : ""}>시간</option></select>
            전 <input type="time" id="tp_cuttime" value="${escapeAttr(state.cutoff.time)}" style="padding:6px"> 까지
          </div>
        </div>`}`;
    }

    main.innerHTML = `
      <h2 class="page-title">${editing ? "티켓 상품 수정" : "티켓 상품 등록"} <span class="badge" style="background:#fce7f3;color:#ec4899">티켓관리</span></h2>
      <p class="page-desc">${editing ? `상품코드 ${escapeHtml(editing.product_code)}` : "신규 상품"} · 저장소: <code>${STORAGE_TICKET_PRODUCTS}</code></p>
      <div class="room-master-tabs">${tabPills}</div>
      ${panel}
      <p id="tp_err" class="error"></p>
      <div class="toolbar" style="gap:8px">
        <button type="button" class="btn js-tp-cancel">취소</button>
        <button type="button" class="btn btn-primary js-tp-save">저장</button>
      </div>`;

    // 탭 전환
    main.querySelectorAll(".room-master-tab[data-tab]").forEach((el) => el.addEventListener("click", () => { syncFromDom(); state.tab = el.getAttribute("data-tab"); render(); }));
    // master 탭 컨트롤
    const cat1 = main.querySelector("#tp_cat1");
    if (cat1) cat1.addEventListener("change", () => { syncFromDom(); state.cat1 = cat1.value; state.cat2 = ""; state.spec_coupon_id = ""; state.spec_levels = []; render(); });
    const cat2 = main.querySelector("#tp_cat2");
    if (cat2) cat2.addEventListener("change", () => { syncFromDom(); state.cat2 = cat2.value; state.spec_coupon_id = ""; state.spec_levels = []; render(); });
    const spec = main.querySelector("#tp_spec");
    if (spec) spec.addEventListener("change", () => { syncFromDom(); state.spec_coupon_id = spec.value; state.spec_levels = []; render(); });
    // 레벨 다중선택 체크박스 (재렌더 없이 state만 갱신)
    main.querySelectorAll(".js-tp-lv").forEach((cb) => cb.addEventListener("change", () => {
      const lv = parseInt(cb.getAttribute("data-lv"), 10);
      if (cb.checked) { if (!state.spec_levels.includes(lv)) state.spec_levels.push(lv); }
      else { state.spec_levels = state.spec_levels.filter((x) => x !== lv); }
      const cnt = main.querySelector("#tp_lvcount"); if (cnt) cnt.textContent = String(state.spec_levels.length);
    }));
    const vis = main.querySelector("#tp_vis");
    if (vis) vis.addEventListener("change", () => { state.visibility = vis.value; });
    const mlink = main.querySelector(".js-margin-link");
    if (mlink) mlink.addEventListener("click", () => alert("S11 마진관리 티켓 탭은 이후 단계에서 구현됩니다. (Phase 1은 더미 마진 읽기전용 표시)"));

    // 썸네일 업로드·삭제 (탭1 하단)
    const thumbInput = main.querySelector("#tp_thumb_img");
    if (thumbInput) thumbInput.addEventListener("change", async () => {
      syncFromDom();
      for (const f of Array.from(thumbInput.files || [])) {
        try { const src = await resolveImageSrc(f); state.thumb_meta.push({ data_url: src, name: f.name }); }
        catch (e) { alert(e.message || "이미지 추가 실패"); }
      }
      render();
    });
    main.querySelectorAll(".js-tpt-del").forEach((b) => b.addEventListener("click", () => { state.thumb_meta.splice(parseInt(b.getAttribute("data-i"), 10), 1); render(); }));

    main.querySelector(".js-tp-cancel").addEventListener("click", () => navigate("ticket-products"));
    main.querySelector(".js-tp-save").addEventListener("click", () => {
      syncFromDom();
      const err = main.querySelector("#tp_err"); err.textContent = "";
      const fail = (msg) => { state.tab = "master"; render(); main.querySelector("#tp_err").textContent = msg; };
      if (!state.name_en.trim()) return fail("상품명(EN)은 필수입니다.");
      if (!state.cat1) return fail("카테고리(1뎁스)를 선택하세요.");
      if (!state.spec_coupon_id) return fail("연결 스펙(쿠폰ID)을 선택하세요. (카테고리를 고르면 해당 스펙만 표시됩니다)");
      if (!state.spec_levels || state.spec_levels.length < 1) return fail("레벨을 1개 이상 선택하세요. (선택한 레벨이 프런트 옵션이 됩니다)");
      if (state.sale_start_date && state.sale_end_date && state.sale_start_date > state.sale_end_date) return fail("판매 종료일이 시작일보다 빠릅니다.");
      // 오픈형 취소정책은 각 레벨(쿠폰)의 사용종료일 기준 고정 — 구간 유효성 검사 없음.
      const list = loadTicketProducts();
      const now = new Date().toISOString();
      const payload = { name_en: state.name_en.trim(), name_zh: state.name_zh.trim(), category_1: state.cat1, category_2: state.cat2, spec_coupon_id: state.spec_coupon_id, spec_levels: state.spec_levels.slice().sort((a, b) => a - b), visibility: state.visibility, sale_start_date: state.sale_start_date, sale_end_date: state.sale_end_date, date_mode: "open", cutoff: state.cutoff, cancel_policy: state.cancel_policy, thumb_meta: state.thumb_meta };
      if (editing) {
        Object.assign(list.find((x) => x.id === editing.id), payload, { updated_at: now });
      } else {
        list.push({ id: uid(), product_code: nextTicketProductCode(list), ...payload, created_at: now, updated_at: now });
      }
      try {
        saveTicketProducts(list);
      } catch (e) {
        if (isStorageQuotaExceeded(e)) return fail("저장 공간(localStorage)이 부족합니다. 썸네일 이미지 용량을 줄여주세요.");
        return fail("저장 실패: " + (e && e.message || e));
      }
      alert("저장되었습니다.");
      navigate("ticket-products");
    });
  }

  render();
}

/** textarea 본문 삽입 시 파서 깨짐 방지(그 외는 원문 유지 — HTML·이미지 붙여넣기 대응) */
function escapeForTextarea(s) {
  return String(s ?? "").replace(/<\/textarea/gi, "<\\/textarea");
}

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/'/g, "&#39;");
}

function buildImageMetaWithDataUrl(file, maxMB = PLACE_IMAGE_MAX_MB) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    const maxBytes = maxMB * 1024 * 1024;
    if (file.size > maxBytes) {
      return reject(
        new Error(`이미지 '${file.name}' 용량이 ${maxMB}MB를 초과합니다.`)
      );
    }
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        name: file.name,
        size: file.size,
        type: file.type,
        data_url: String(reader.result || ""),
      });
    };
    reader.onerror = () => reject(new Error(`이미지 '${file.name}' 읽기에 실패했습니다.`));
    reader.readAsDataURL(file);
  });
}

/** textarea: 클립보드 이미지 → Data URL img 태그 삽입 (프로토타입) */
const CLIPBOARD_IMAGE_PASTE_MAX_MB = 2;

function insertAtCursor(textarea, text) {
  const start = textarea.selectionStart ?? textarea.value.length;
  const end = textarea.selectionEnd ?? textarea.value.length;
  const val = textarea.value;
  textarea.value = val.slice(0, start) + text + val.slice(end);
  const pos = start + text.length;
  textarea.selectionStart = textarea.selectionEnd = pos;
  textarea.focus();
}

function attachClipboardImagePaste(textarea) {
  textarea.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items?.length) return;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.type.startsWith("image/")) continue;
      const file = item.getAsFile();
      if (!file) continue;
      e.preventDefault();
      const maxBytes = CLIPBOARD_IMAGE_PASTE_MAX_MB * 1024 * 1024;
      if (file.size > maxBytes) {
        alert(
          `이미지 용량이 ${CLIPBOARD_IMAGE_PASTE_MAX_MB}MB를 초과합니다. 크기를 줄이거나 이미지 파일 선택으로 추가해 주세요.`
        );
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const raw = String(reader.result);
        const safeSrc = raw.replace(/"/g, "&quot;");
        const img = `\n<img src="${safeSrc}" alt="" style="max-width:100%;height:auto;display:block;" />\n`;
        insertAtCursor(textarea, img);
      };
      reader.readAsDataURL(file);
      return;
    }
  });
}

/* =========================================================================
 * 리치 에디터 (프로토타입) — contenteditable + 툴바
 *  - [이미지 불러오기] 파일 선택 / Ctrl+V 이미지 붙여넣기 / 굵게·제목·목록
 *  - HTML 문자열을 읽고 씀. 대용량 콘텐츠 필드(설명·안내·정책·상품상세)에 공용 사용.
 * =====================================================================*/
const RICH_IMG_MAX_MB = 2;

function richEditorHtml(id, html, opts) {
  opts = opts || {};
  const minH = opts.minHeight || 160;
  return `
    <div class="rich-ed" data-ed="${id}">
      <div class="rich-tb">
        <button type="button" class="rich-btn" data-cmd="bold" title="굵게"><b>B</b></button>
        <button type="button" class="rich-btn" data-cmd="italic" title="기울임"><i>I</i></button>
        <button type="button" class="rich-btn" data-cmd="underline" title="밑줄"><u>U</u></button>
        <button type="button" class="rich-btn" data-cmd="formatBlock" data-val="h3" title="제목">H3</button>
        <button type="button" class="rich-btn" data-cmd="insertUnorderedList" title="글머리 목록">• 목록</button>
        <button type="button" class="rich-btn" data-cmd="insertOrderedList" title="번호 목록">1. 목록</button>
        <button type="button" class="rich-btn" data-cmd="createLink" data-ask="링크 주소(URL)를 넣으세요" title="링크">URL</button>
        <button type="button" class="rich-btn" data-cmd="insertImage" data-ask="이미지 주소(URL)를 넣으세요" title="이미지 URL 넣기">IMG</button>
        <span class="rich-tb-div"></span>
        <button type="button" class="rich-btn rich-img-btn" title="이미지 파일 올리기">🖼 이미지 업로드</button>
        <span class="rich-tb-hint">이미지는 Ctrl+V 붙여넣기도 됩니다</span>
        <input type="file" class="rich-file" accept="image/*" multiple hidden />
      </div>
      <div id="${id}" class="rich-area" contenteditable="true" style="min-height:${minH}px">${html || ""}</div>
      <div class="rich-imghint">🖼 이미지는 프런트에서 <b>화면 폭에 맞춰 자동 축소</b> 표시됩니다. 가로가 긴 이미지 권장(권장 폭 800px 이상) · <b>세로로 매우 긴 이미지·문서/화면 캡처는 피해주세요</b>.</div>
    </div>`;
}

/* ── Cloudinary 이미지 업로드 (프로토타입: 무인증 업로드) ──
 * 붙여넣은/불러온 이미지를 Cloudinary에 올리고 URL만 localStorage에 저장.
 * → base64 미저장 → 용량 문제 해소. 업로드 실패 시 압축 base64로 폴백. */
const CLOUDINARY = { cloud: "gu089qzz", preset: "high1_unsigned" };

/** 캔버스로 리사이즈 후 Blob(JPEG) 반환 — 업로드 대역폭 절약 */
function compressImageToBlob(fileOrBlob, maxDim, quality) {
  maxDim = maxDim || 1600;
  quality = quality || 0.82;
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(fileOrBlob);
    const img = new Image();
    img.onload = () => {
      let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      const s = Math.min(1, maxDim / Math.max(w, h || 1));
      w = Math.max(1, Math.round(w * s)); h = Math.max(1, Math.round(h * s));
      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const cx = cv.getContext("2d");
      cx.fillStyle = "#ffffff"; cx.fillRect(0, 0, w, h);
      cx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      cv.toBlob((b) => (b ? resolve(b) : reject(new Error("이미지 처리 실패"))), "image/jpeg", quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("이미지를 불러올 수 없습니다.")); };
    img.src = url;
  });
}

/** Cloudinary 업로드 → secure_url 반환 */
function uploadToCloudinary(fileOrBlob) {
  return compressImageToBlob(fileOrBlob).then((blob) => {
    const fd = new FormData();
    fd.append("upload_preset", CLOUDINARY.preset);
    fd.append("file", blob);
    return fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY.cloud}/image/upload`, { method: "POST", body: fd })
      .then((r) => r.json())
      .then((j) => { if (j && j.secure_url) return j.secure_url; throw new Error((j && j.error && j.error.message) || "업로드 실패"); });
  });
}

/** 이미지 소스 확보: Cloudinary URL(우선) → 실패 시 압축 base64 폴백 */
function resolveImageSrc(fileOrBlob) {
  return uploadToCloudinary(fileOrBlob).catch((e) => {
    console.warn("Cloudinary 업로드 실패 → base64 폴백:", e && e.message);
    return compressImageToDataUrl(fileOrBlob);
  });
}

/** 이미지 메타 객체 확보(숙소·객실용) — Cloudinary URL 우선, 실패 시 base64 메타 폴백 */
function buildImageMetaSmart(file, maxMB) {
  return uploadToCloudinary(file)
    .then((url) => ({ name: file.name, size: file.size, type: "image/jpeg", data_url: url, cdn: true }))
    .catch((e) => { console.warn("Cloudinary 업로드 실패 → base64 폴백:", e && e.message); return buildImageMetaWithDataUrl(file, maxMB); });
}

/**
 * 이미지 자동 축소 — 캔버스 리사이즈 + JPEG 압축으로 data URL 크기 대폭 감소.
 * localStorage 용량 초과 방지(폴백용). 화면 확인용 화질로 충분.
 */
function compressImageToDataUrl(fileOrBlob, maxDim, quality) {
  maxDim = maxDim || 1400;
  quality = quality || 0.72;
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(fileOrBlob);
    const img = new Image();
    img.onload = () => {
      let w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
      const scale = Math.min(1, maxDim / Math.max(w, h || 1));
      w = Math.max(1, Math.round(w * scale));
      h = Math.max(1, Math.round(h * scale));
      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const cx = cv.getContext("2d");
      cx.fillStyle = "#ffffff"; cx.fillRect(0, 0, w, h); // JPEG 투명 배경 대비 흰 배경
      cx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      let out;
      try { out = cv.toDataURL("image/jpeg", quality); } catch (e) { out = cv.toDataURL(); }
      resolve(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("이미지를 불러올 수 없습니다.")); };
    img.src = url;
  });
}

function _richInsertImageSrc(area, src) {
  const safe = String(src).replace(/"/g, "&quot;");
  area.focus();
  document.execCommand(
    "insertHTML",
    false,
    `<img src="${safe}" alt="" style="max-width:100%;height:auto;display:block;border-radius:6px;margin:8px 0;" />`
  );
}

function wireRichEditors(scope) {
  scope.querySelectorAll(".rich-ed").forEach((ed) => {
    const area = ed.querySelector(".rich-area");
    const file = ed.querySelector(".rich-file");
    // [FIX] 에디터를 감싼 <label>이 툴바의 첫 <button>과 연결돼 클릭 시 포커스가 버튼으로 튀어
    //       contenteditable에 입력이 안 되는 문제 → label.for를 contenteditable(비-labelable) id로 지정해 연결 해제.
    //       추가 안전장치: 에디터 클릭 시 label 활성화(포커스 리다이렉트) 차단 + 직접 포커스.
    const lab = ed.closest("label");
    if (lab && area && area.id && !lab.getAttribute("for")) lab.setAttribute("for", area.id);
    if (area) area.addEventListener("mousedown", (e) => { e.stopPropagation(); });
    // 서식 버튼 (mousedown로 선택영역 유지)
    ed.querySelectorAll(".rich-btn[data-cmd]").forEach((b) => {
      b.addEventListener("mousedown", (e) => {
        e.preventDefault();
        area.focus();
        const ask = b.getAttribute("data-ask"); // 링크·이미지 URL (11-27 개발환경 A-022)
        let val = b.getAttribute("data-val") || null;
        if (ask) { val = prompt(ask, "https://"); if (!val || val === "https://") return; area.focus(); }
        document.execCommand(b.getAttribute("data-cmd"), false, val);
      });
    });
    // 이미지 불러오기
    ed.querySelector(".rich-img-btn").addEventListener("click", () => file.click());
    file.addEventListener("change", async () => {
      for (const f of Array.from(file.files || [])) {
        try {
          const src = await resolveImageSrc(f); // Cloudinary URL(우선) / base64 폴백
          _richInsertImageSrc(area, src);
        } catch (err) {
          alert(err.message || "이미지 추가 실패");
        }
      }
      file.value = "";
    });
    // 이미지 붙여넣기 — 업로드 후 URL 삽입
    area.addEventListener("paste", (e) => {
      const items = e.clipboardData && e.clipboardData.items;
      if (!items || !items.length) return;
      for (let i = 0; i < items.length; i++) {
        if (!items[i].type.startsWith("image/")) continue;
        const f = items[i].getAsFile();
        if (!f) continue;
        e.preventDefault();
        resolveImageSrc(f)
          .then((src) => _richInsertImageSrc(area, src))
          .catch((err) => alert(err.message || "이미지 붙여넣기 실패"));
        return;
      }
    });
  });
}

function readRichEditor(scope, id) {
  const el = scope.querySelector("#" + id);
  return el ? el.innerHTML.trim() : "";
}

/* ===================================================================
 * 화면관리 > FAQ 관리 (S20 — 2026-09-30 번호 확정. S19는 투어)
 *  - 구조: 1뎁스 카테고리 ▸ 2뎁스 카테고리 ▸ 질문(Q) ▸ 답변(A)
 *  - 카테고리: {id, name_en(필수), name_zh(선택), depth(1|2), parent_id, order, visibility}
 *  - Q&A: {id, cat1_id, cat2_id(선택), question_en/zh, answer_en/zh(html), order, pinned, visibility}
 *  - 삭제(A안): 연결(하위 2뎁스/Q&A)이 있으면 삭제 불가 → 먼저 [연결해제] 후 삭제
 *    (쿠폰 스펙·시설 카테고리 삭제 정책과 동일). 연결해제=매핑만 해제(콘텐츠 보존·재연결 가능)
 *  - 미분류(연결해제됨) 보관함: orphan 2뎁스(parent_id=null·depth=2)·Q&A(cat1_id=null) 재연결/삭제
 *  - 노출 Cascade: 1뎁스 미노출 시 하위 2뎁스·Q&A 프런트 강제 미노출
 *  - 답변: 공용 richEditor(서식 + 이미지 삽입/붙여넣기·URL 저장)
 *  - 저장키: high1_faq_categories_v1 / high1_faq_items_v1 (어드민 write → 프런트 read)
 * =================================================================== */
const uiFaq = { filterCat: "", tab: "cat" };
function loadFaqCategories() { try { const a = JSON.parse(localStorage.getItem(STORAGE_FAQ_CATEGORIES) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } }
function saveFaqCategories(v) { localStorage.setItem(STORAGE_FAQ_CATEGORIES, JSON.stringify(v || [])); }
function loadFaqItems() { try { const a = JSON.parse(localStorage.getItem(STORAGE_FAQ_ITEMS) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } }
function saveFaqItems(v) { localStorage.setItem(STORAGE_FAQ_ITEMS, JSON.stringify(v || [])); }
function faqCatById(id) { return loadFaqCategories().find((c) => c.id === id) || null; }

// FAQ 데모 시드(어드민·프런트·모바일 3곳 동일 유지) — 시드만 있을 때 버전 갱신 시 덮어씀. 운영자 추가분(uid) 있으면 보존.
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
// 시드 덮어쓰기 가능 여부: 비어 있거나, 모든 카테고리가 시드(fc_) — 운영자 추가분(uid)이 있으면 보존
function faqCanReseed() {
  try {
    const cats = JSON.parse(localStorage.getItem(STORAGE_FAQ_CATEGORIES) || "[]");
    const items = JSON.parse(localStorage.getItem(STORAGE_FAQ_ITEMS) || "[]");
    if ((!cats || !cats.length) && (!items || !items.length)) return true;
    return Array.isArray(cats) && cats.every((c) => /^fc_/.test(c.id));
  } catch (e) { return true; }
}
function ensureFaqStores() {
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

function faqCatLabel(c) { return c ? escapeHtml(c.name_en) + (c.name_zh ? ` <span style="color:#888;font-weight:400">${escapeHtml(c.name_zh)}</span>` : "") : "-"; }

function renderFaqAdmin(main) {
  ensureFaqStores();
  const cats = loadFaqCategories();
  const items = loadFaqItems();
  const tops = cats.filter((c) => c.depth === 1).sort((a, b) => (a.order || 0) - (b.order || 0));
  const orphanSubs = cats.filter((c) => c.depth === 2 && !c.parent_id);
  const orphanItems = items.filter((q) => !q.cat1_id);

  // ── 카테고리 트리 ──
  const cardHtml = tops.map((t) => {
    const subs = cats.filter((c) => c.depth === 2 && c.parent_id === t.id).sort((a, b) => (a.order || 0) - (b.order || 0));
    const directQ = items.filter((q) => q.cat1_id === t.id && !q.cat2_id).length;
    const topHidden = t.visibility === "N";
    const canDelTop = subs.length === 0 && directQ === 0;
    const subRows = subs.map((s) => {
      const qn = items.filter((q) => q.cat2_id === s.id).length;
      const subHidden = s.visibility === "N";
      const canDelSub = qn === 0;
      return `<tr>
        <td>${faqCatLabel(s)}</td>
        <td style="width:60px">${s.order || 0}</td>
        <td style="width:110px" title="연결된 Q&A ${qn}건">${qn ? `<span class="badge on">Q&A ${qn}</span>` : `<span class="badge">0</span>`}</td>
        <td style="width:150px;white-space:nowrap"><span class="badge ${subHidden ? "off" : "on"}">${subHidden ? "미노출" : "노출중"}</span> <button type="button" class="btn btn-ghost js-fc-vis" data-id="${escapeAttr(s.id)}">${subHidden ? "노출" : "미노출"}</button></td>
        <td style="text-align:right;white-space:nowrap">
          <button type="button" class="btn btn-ghost js-fc-edit" data-id="${escapeAttr(s.id)}">수정</button>
          <button type="button" class="btn btn-ghost js-fc-detach" data-id="${escapeAttr(s.id)}" title="상위 연결을 해제해 미분류로 이동(콘텐츠 보존)">연결해제</button>
          <button type="button" class="btn btn-ghost js-fc-del" data-id="${escapeAttr(s.id)}" ${canDelSub ? 'style="color:#dc2626;border-color:#dc2626"' : `disabled title="연결 Q&A ${qn}건이 있어 삭제할 수 없습니다. 먼저 Q&A 연결을 해제하세요."`}>삭제</button>
        </td></tr>`;
    }).join("");
    return `<div class="tk-card">
      <div class="tk-card-head cat">
        <span class="tk-head-title">${faqCatLabel(t)}</span>
        <span class="tk-head-meta">순서 ${t.order || 0} · 연결 2뎁스 ${subs.length}개${directQ ? ` · 직속 Q&A ${directQ}` : ""}</span>
        <span class="tk-head-actions">
          <span class="badge ${topHidden ? "off" : "on"}">${topHidden ? "미노출" : "노출중"}</span>
          <button type="button" class="btn btn-ghost js-fc-vis" data-id="${escapeAttr(t.id)}">${topHidden ? "노출" : "미노출"}</button>
          <button type="button" class="btn btn-ghost js-fc-edit" data-id="${escapeAttr(t.id)}">수정</button>
          <button type="button" class="btn btn-ghost js-fc-addsub" data-id="${escapeAttr(t.id)}">+ 하위(2뎁스)</button>
          <button type="button" class="btn btn-ghost js-fc-del" data-id="${escapeAttr(t.id)}" ${canDelTop ? 'style="color:#dc2626;border-color:#dc2626"' : `disabled title="하위 2뎁스 ${subs.length}개·직속 Q&A ${directQ}건이 있어 삭제할 수 없습니다. 먼저 연결을 해제하세요."`}>삭제</button>
        </span>
      </div>
      ${subs.length
        ? `<table class="tk-lv-table"><thead><tr><th>2뎁스 카테고리</th><th>순서</th><th>연결</th><th>노출</th><th></th></tr></thead><tbody>${subRows}</tbody></table>`
        : `<div class="tk-cat-empty">하위 2뎁스 없음 — 1뎁스 직속 Q&A로 운영할 수 있습니다.</div>`}
    </div>`;
  }).join("");

  // ── 미분류 보관함 ──
  const orphanSubRows = orphanSubs.map((s) => {
    const qn = items.filter((q) => q.cat2_id === s.id).length;
    const remapOpts = tops.map((t) => `<option value="${escapeAttr(t.id)}">${escapeHtml(t.name_en)}</option>`).join("");
    return `<tr>
      <td>${faqCatLabel(s)} <span class="badge off">미분류 2뎁스</span></td>
      <td style="width:110px">${qn ? `<span class="badge on">Q&A ${qn}</span>` : `<span class="badge">0</span>`}</td>
      <td style="white-space:nowrap;text-align:right"><select class="js-fc-remap-sel" style="padding:5px;border:1px solid #ddd;border-radius:6px"><option value="">1뎁스 선택…</option>${remapOpts}</select> <button type="button" class="btn btn-ghost js-fc-remap" data-id="${escapeAttr(s.id)}">재연결</button> <button type="button" class="btn btn-ghost js-fc-del" data-id="${escapeAttr(s.id)}" ${qn === 0 ? 'style="color:#dc2626;border-color:#dc2626"' : 'disabled title="연결 Q&A가 있어 삭제 불가"'}>삭제</button></td>
    </tr>`;
  }).join("");
  const orphanItemRows = orphanItems.map((q) => `<tr>
      <td>${escapeHtml(q.question_en || "(제목 없음)")} <span class="badge off">미분류 Q&A</span></td>
      <td style="white-space:nowrap;text-align:right"><button type="button" class="btn btn-ghost js-fq-edit" data-id="${escapeAttr(q.id)}">수정(재연결)</button> <button type="button" class="btn btn-ghost js-fq-del" data-id="${escapeAttr(q.id)}" style="color:#dc2626;border-color:#dc2626">삭제</button></td>
    </tr>`).join("");
  const orphanCard = (orphanSubs.length || orphanItems.length) ? `
    <div class="card" style="border-color:#f59e0b">
      <h3 class="section-title" style="color:#b45309">미분류 (연결 해제됨)</h3>
      <p class="field-hint">상위 연결이 해제된 항목입니다. <strong>콘텐츠는 보존</strong>되며, 재연결하면 프런트에 다시 노출됩니다. 연결 Q&A가 없으면 삭제할 수 있습니다.</p>
      ${orphanSubs.length ? `<table class="tk-lv-table"><thead><tr><th>미분류 2뎁스</th><th>Q&A</th><th></th></tr></thead><tbody>${orphanSubRows}</tbody></table>` : ""}
      ${orphanItems.length ? `<div style="margin-top:10px"><table class="room-list-table"><thead><tr><th>미분류 Q&A</th><th style="width:240px"></th></tr></thead><tbody>${orphanItemRows}</tbody></table></div>` : ""}
    </div>` : "";

  // ── Q&A 목록 ──
  const qFilter = uiFaq.filterCat || "";
  const filterOpts = `<option value="">전체 카테고리</option>` + tops.map((t) => {
    const subOpt = cats.filter((c) => c.depth === 2 && c.parent_id === t.id).map((s) => `<option value="${escapeAttr(s.id)}" ${qFilter === s.id ? "selected" : ""}>— ${escapeHtml(s.name_en)}</option>`).join("");
    return `<option value="${escapeAttr(t.id)}" ${qFilter === t.id ? "selected" : ""}>${escapeHtml(t.name_en)}</option>${subOpt}`;
  }).join("");
  let qList = items.filter((q) => q.cat1_id);
  if (qFilter) qList = qList.filter((q) => q.cat1_id === qFilter || q.cat2_id === qFilter);
  qList = qList.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (a.order || 0) - (b.order || 0));
  const catPath = (q) => { const c1 = cats.find((c) => c.id === q.cat1_id); const c2 = q.cat2_id ? cats.find((c) => c.id === q.cat2_id) : null; return escapeHtml((c1 ? c1.name_en : "?") + (c2 ? " › " + c2.name_en : "")); };
  const qRows = qList.length ? qList.map((q) => `<tr>
      <td style="font-weight:600">${escapeHtml(q.question_en || "-")}${q.question_zh ? `<div style="font-size:11px;color:#888;font-weight:400">${escapeHtml(q.question_zh)}</div>` : ""}</td>
      <td style="font-size:12px">${catPath(q)}</td>
      <td style="width:56px">${q.order || 0}</td>
      <td style="width:56px;text-align:center"><span class="badge ${q.pinned ? "on" : ""}" title="상단고정 여부">${q.pinned ? "Y" : "N"}</span></td>
      <td style="width:130px;white-space:nowrap"><span class="badge ${q.visibility === "N" ? "off" : "on"}">${q.visibility === "N" ? "미노출" : "노출중"}</span> <button type="button" class="btn btn-ghost js-fq-vis" data-id="${escapeAttr(q.id)}">${q.visibility === "N" ? "노출" : "미노출"}</button></td>
      <td style="white-space:nowrap;text-align:right"><button type="button" class="btn btn-ghost js-fq-edit" data-id="${escapeAttr(q.id)}">수정</button> <button type="button" class="btn btn-ghost js-fq-del" data-id="${escapeAttr(q.id)}" style="color:#dc2626;border-color:#dc2626">삭제</button></td>
    </tr>`).join("") : `<tr><td colspan="6" class="muted" style="padding:12px">해당 조건의 Q&A가 없습니다.</td></tr>`;

  const tab = uiFaq.tab === "qa" ? "qa" : "cat";
  const totalQ = items.filter((q) => q.cat1_id).length;
  const catTabHtml = `
    <div class="card">
      <div class="toolbar" style="justify-content:space-between">
        <span style="color:var(--muted);font-size:13px">카테고리: 1뎁스 ${tops.length}개 · 2뎁스 ${cats.filter((c) => c.depth === 2 && c.parent_id).length}개</span>
        <button type="button" class="btn btn-primary js-fc-add1">+ 1뎁스 카테고리</button>
      </div>
      ${cardHtml || `<div class="tk-cat-empty">카테고리가 없습니다. [+ 1뎁스 카테고리]로 시작하세요.</div>`}
    </div>
    ${orphanCard}`;
  const qaTabHtml = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <div style="display:flex;align-items:center;gap:8px"><span style="font-size:13px;color:#888">카테고리</span><select class="js-fq-filter" style="padding:6px;border:1px solid #ddd;border-radius:6px">${filterOpts}</select></div>
        <a href="#/faq/new" class="btn btn-primary" style="background:#10b981;border-color:#10b981">+ Q&A 등록</a>
      </div>
      <div class="product-inv-wrap"><table class="room-list-table"><thead><tr><th>질문</th><th>카테고리</th><th>순서</th><th>고정</th><th>노출</th><th>작업</th></tr></thead><tbody>${qRows}</tbody></table></div>
      <p class="field-hint" style="margin-top:8px">정렬: 상단고정(고정) 먼저 → 순서 오름차순. 조회수/인기순은 없습니다.</p>
    </div>`;

  main.innerHTML = `
    <h2 class="page-title">FAQ 관리 <span style="font-size:12px;font-weight:400;color:#888">— 화면관리 &gt; FAQ 관리</span></h2>
    <p class="page-desc">고객 FAQ를 <strong>1뎁스 ▸ 2뎁스 ▸ 질문 ▸ 답변</strong> 구조로 관리합니다. 프런트는 카테고리 필터·검색·아코디언으로 노출됩니다. <strong>1뎁스 미노출 시 하위·Q&A 강제 미노출</strong>. 삭제는 <strong>연결(하위·Q&A)이 없을 때만</strong> 가능하며, 있으면 먼저 <strong>연결 해제</strong> 후 삭제합니다. <span style="color:#888">언어: EN 필수 · ZH 선택.</span></p>

    <div class="room-master-tabs">
      <a class="room-master-tab ${tab === "cat" ? "active" : ""}" href="javascript:void(0)" data-faqtab="cat">카테고리관리 <span style="opacity:.7;font-weight:400">· ${tops.length}</span></a>
      <a class="room-master-tab ${tab === "qa" ? "active" : ""}" href="javascript:void(0)" data-faqtab="qa">Q&amp;A 목록 <span style="opacity:.7;font-weight:400">· ${totalQ}</span></a>
    </div>

    ${tab === "qa" ? qaTabHtml : catTabHtml}`;

  main.querySelectorAll(".room-master-tab[data-faqtab]").forEach((el) => el.addEventListener("click", () => { uiFaq.tab = el.getAttribute("data-faqtab"); renderFaqAdmin(main); }));

  // wiring — 카테고리
  main.querySelector(".js-fc-add1")?.addEventListener("click", () => openFaqCatModal(main, { depth: 1, parentId: null, editId: null }));
  main.querySelectorAll(".js-fc-addsub").forEach((b) => b.addEventListener("click", () => openFaqCatModal(main, { depth: 2, parentId: b.getAttribute("data-id"), editId: null })));
  main.querySelectorAll(".js-fc-edit").forEach((b) => b.addEventListener("click", () => { const c = faqCatById(b.getAttribute("data-id")); if (c) openFaqCatModal(main, { depth: c.depth, parentId: c.parent_id, editId: c.id }); }));
  main.querySelectorAll(".js-fc-vis").forEach((b) => b.addEventListener("click", () => faqToggleCatVis(main, b.getAttribute("data-id"))));
  main.querySelectorAll(".js-fc-detach").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id"); const c = faqCatById(id); if (!c) return;
    const qn = loadFaqItems().filter((q) => q.cat2_id === id).length;
    if (!confirm(`[${c.name_en}] 2뎁스의 상위 연결을 해제할까요?\n미분류로 이동하며, 하위 Q&A ${qn}건은 함께 보존됩니다(프런트 미노출).\n이후 상위 1뎁스를 삭제하거나 다른 1뎁스로 재연결할 수 있습니다.`)) return;
    const list = loadFaqCategories(); const row = list.find((x) => x.id === id); if (row) { row.parent_id = null; saveFaqCategories(list); } renderFaqAdmin(main);
  }));
  main.querySelectorAll(".js-fc-del").forEach((b) => b.addEventListener("click", () => {
    if (b.disabled) return;
    const id = b.getAttribute("data-id"); const c = faqCatById(id); if (!c) return;
    if (!confirm(`[${c.name_en}] 카테고리를 삭제할까요?\n연결된 하위·Q&A가 없어 안전하게 삭제됩니다.`)) return;
    saveFaqCategories(loadFaqCategories().filter((x) => x.id !== id)); renderFaqAdmin(main);
  }));
  main.querySelectorAll(".js-fc-remap").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id"); const sel = b.parentElement.querySelector(".js-fc-remap-sel"); const pid = sel ? sel.value : "";
    if (!pid) { alert("재연결할 1뎁스 카테고리를 선택하세요."); return; }
    const list = loadFaqCategories(); const row = list.find((x) => x.id === id); if (row) { row.parent_id = pid; row.visibility = "Y"; saveFaqCategories(list); } renderFaqAdmin(main);
  }));
  // wiring — Q&A
  main.querySelector(".js-fq-filter")?.addEventListener("change", (e) => { uiFaq.filterCat = e.target.value; renderFaqAdmin(main); });
  main.querySelectorAll(".js-fq-vis").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id"); const list = loadFaqItems(); const q = list.find((x) => x.id === id); if (!q) return;
    const off = q.visibility !== "N";
    if (!confirm(off ? "이 Q&A를 미노출 처리할까요?" : "이 Q&A를 노출 처리할까요?")) return;
    q.visibility = off ? "N" : "Y"; q.updated = new Date().toISOString(); saveFaqItems(list); renderFaqAdmin(main);
  }));
  main.querySelectorAll(".js-fq-edit").forEach((b) => b.addEventListener("click", () => navigate("faq/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-fq-del").forEach((b) => b.addEventListener("click", () => {
    if (!confirm("이 Q&A를 삭제할까요?")) return;
    saveFaqItems(loadFaqItems().filter((x) => x.id !== b.getAttribute("data-id"))); renderFaqAdmin(main);
  }));
}

function faqToggleCatVis(main, id) {
  const list = loadFaqCategories(); const c = list.find((x) => x.id === id); if (!c) return;
  const off = c.visibility !== "N"; const isTop = c.depth === 1;
  const nSub = isTop ? list.filter((x) => x.depth === 2 && x.parent_id === id).length : 0;
  const items = loadFaqItems();
  const nQ = items.filter((q) => q.cat1_id === id || q.cat2_id === id).length;
  let msg = off ? "이 카테고리를 미노출 처리할까요?\n프런트에서 숨겨집니다." : "이 카테고리를 노출 처리할까요?";
  if (off && isTop && (nSub || nQ)) msg += `\n하위 2뎁스 ${nSub}개·연결 Q&A ${nQ}건이 함께 강제 미노출됩니다.`;
  else if (off && nQ) msg += `\n연결 Q&A ${nQ}건이 함께 미노출됩니다.`;
  else if (!off && isTop && nSub) msg += `\n하위 2뎁스 ${nSub}개도 모두 노출 처리됩니다.`;
  if (!confirm(msg)) return;
  c.visibility = off ? "N" : "Y";
  if (!off && isTop) list.forEach((x) => { if (x.depth === 2 && x.parent_id === id) x.visibility = "Y"; });
  saveFaqCategories(list); renderFaqAdmin(main);
}

function openFaqCatModal(main, { depth, parentId, editId }) {
  const list = loadFaqCategories();
  const editing = editId ? list.find((c) => c.id === editId) : null;
  const parent = editing ? (editing.parent_id ? list.find((c) => c.id === editing.parent_id) : null) : (parentId ? list.find((c) => c.id === parentId) : null);
  const dpt = editing ? editing.depth : depth;
  const dim = document.createElement("div");
  dim.id = "fc_modal_dim";
  dim.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;z-index:1000";
  dim.innerHTML = `
    <div style="background:#fff;border-radius:10px;padding:22px;width:440px;max-width:92vw;box-shadow:0 12px 40px rgba(0,0,0,.2)">
      <h3 style="margin:0 0 14px">${editing ? "카테고리 수정" : (dpt === 2 ? "2뎁스 카테고리 등록" : "1뎁스 카테고리 등록")}</h3>
      <div style="display:flex;flex-direction:column;gap:12px">
        <label style="font-size:13px">상위 카테고리<br><input type="text" value="${escapeAttr(dpt === 2 && parent ? parent.name_en : "최상위 (1뎁스)")}" readonly style="width:100%;margin-top:4px;background:#f5f5f5;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">카테고리명 (EN) <span style="color:#d33">*</span><br><input type="text" id="fc_en" value="${escapeAttr(editing?.name_en || "")}" placeholder="e.g. Lift Pass" style="width:100%;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">카테고리명 (ZH) <span style="color:var(--muted)">— 선택</span><br><input type="text" id="fc_zh" value="${escapeAttr(editing?.name_zh || "")}" placeholder="选填" style="width:100%;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <label style="font-size:13px">노출 순서<br><input type="number" id="fc_order" min="1" value="${editing?.order || (list.filter((c) => dpt === 2 ? c.parent_id === (parent && parent.id) : c.depth === 1).length + 1)}" style="width:120px;margin-top:4px;padding:8px;border:1px solid #ddd;border-radius:6px"></label>
        <p id="fc_err" class="error" style="margin:0"></p>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px">
        <button type="button" class="btn js-fcx-cancel">취소</button>
        <button type="button" class="btn btn-primary js-fcx-save">저장</button>
      </div>
    </div>`;
  document.body.appendChild(dim);
  const close = () => dim.remove();
  dim.addEventListener("click", (e) => { if (e.target === dim) close(); });
  dim.querySelector(".js-fcx-cancel").addEventListener("click", close);
  dim.querySelector(".js-fcx-save").addEventListener("click", () => {
    const en = dim.querySelector("#fc_en").value.trim();
    const zh = dim.querySelector("#fc_zh").value.trim();
    const order = parseInt(dim.querySelector("#fc_order").value, 10) || 1;
    const err = dim.querySelector("#fc_err"); err.textContent = "";
    if (!en) { err.textContent = "카테고리명(EN)은 필수입니다."; return; }
    const l2 = loadFaqCategories(); const now = new Date().toISOString();
    if (editing) { const row = l2.find((c) => c.id === editId); Object.assign(row, { name_en: en, name_zh: zh, order, updated: now }); }
    else { l2.push({ id: uid(), name_en: en, name_zh: zh, depth: dpt, parent_id: dpt === 2 ? (parent && parent.id) || null : null, order, visibility: "Y", updated: now }); }
    saveFaqCategories(l2); close(); renderFaqAdmin(main);
  });
}

function renderFaqItemForm(main, editId) {
  ensureFaqStores();
  const cats = loadFaqCategories(); const list = loadFaqItems();
  const existing = editId ? list.find((q) => q.id === editId) : null;
  const q = { id: existing?.id || uid(), cat1_id: existing?.cat1_id || "", cat2_id: existing?.cat2_id || "", question_en: existing?.question_en || "", question_zh: existing?.question_zh || "", answer_en: existing?.answer_en || "", answer_zh: existing?.answer_zh || "", visibility: existing?.visibility || "Y", pinned: existing?.pinned || false, order: existing?.order || 1 };
  const tops = cats.filter((c) => c.depth === 1).sort((a, b) => (a.order || 0) - (b.order || 0));
  const cat1Opts = `<option value="">— 선택 —</option>` + tops.map((t) => `<option value="${escapeAttr(t.id)}" ${q.cat1_id === t.id ? "selected" : ""}>${escapeHtml(t.name_en)}</option>`).join("");
  const subsFor = (cid) => cats.filter((c) => c.depth === 2 && c.parent_id === cid).sort((a, b) => (a.order || 0) - (b.order || 0));
  const cat2Opts = (cid) => `<option value="">— 없음(1뎁스 직속) —</option>` + subsFor(cid).map((s) => `<option value="${escapeAttr(s.id)}" ${q.cat2_id === s.id ? "selected" : ""}>${escapeHtml(s.name_en)}</option>`).join("");

  main.innerHTML = `
    <h2 class="page-title">FAQ ${existing ? "수정" : "등록"}</h2>
    <p class="page-desc">질문·답변을 등록합니다. <span style="color:#888">EN 필수 · ZH 선택(미입력 시 EN 대체).</span></p>
    <div class="card">
      <h3 class="section-title">① 카테고리</h3>
      <div class="form-grid">
        <label class="field"><span>1뎁스 <span style="color:#e74c3c">*</span></span><select id="fq_cat1">${cat1Opts}</select></label>
        <label class="field"><span>2뎁스 <span style="color:#888;font-weight:400">선택</span></span><select id="fq_cat2">${cat2Opts(q.cat1_id)}</select></label>
      </div>
    </div>
    <div class="card">
      <h3 class="section-title">② 질문 <span style="font-size:12px;font-weight:400;color:#888">(EN 필수 · ZH 선택)</span></h3>
      <label class="field"><span>질문 (EN) <span style="color:#e74c3c">*</span></span><input id="fq_q_en" type="text" value="${escapeAttr(q.question_en)}" placeholder="Question (English)"></label>
      <label class="field"><span>질문 (ZH) <span style="color:#888;font-weight:400">선택</span></span><input id="fq_q_zh" type="text" value="${escapeAttr(q.question_zh)}" placeholder="问题 (中文, 可选)"></label>
    </div>
    <div class="card">
      <h3 class="section-title">③ 답변 <span style="font-size:12px;font-weight:400;color:#888">(리치에디터 · 이미지 삽입 가능)</span></h3>
      <div style="margin:6px 0 4px"><div style="font-size:13px;font-weight:600;margin-bottom:6px">답변 (EN) <span style="color:#e74c3c">*</span></div>${richEditorHtml("fq_a_en", q.answer_en, { minHeight: 180 })}</div>
      <div style="margin:14px 0 4px"><div style="font-size:13px;font-weight:600;margin-bottom:6px">답변 (ZH) <span style="color:#888;font-weight:400">선택 · 미입력 시 EN</span></div>${richEditorHtml("fq_a_zh", q.answer_zh, { minHeight: 140 })}</div>
    </div>
    <div class="card">
      <h3 class="section-title">④ 노출 설정</h3>
      <div class="form-grid">
        <label class="field"><span>노출 여부</span><select id="fq_vis"><option value="Y" ${q.visibility !== "N" ? "selected" : ""}>노출</option><option value="N" ${q.visibility === "N" ? "selected" : ""}>미노출</option></select></label>
        <label class="field"><span>노출 순서</span><input id="fq_order" type="number" min="1" value="${q.order}" style="width:120px"></label>
      </div>
      <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;margin-top:8px"><input type="checkbox" id="fq_pin" ${q.pinned ? "checked" : ""}> 상단 고정 (자주 묻는 질문 상단 노출)</label>
    </div>
    <div class="wizard-actions wizard-actions--sticky">
      <a href="#/faq" class="btn">목록</a>
      <div class="wizard-actions-trailing">
        <a href="#/faq" class="btn">취소</a>
        ${existing ? `<button type="button" class="btn btn-ghost" id="fq_del" style="color:#dc2626;border-color:#dc2626">삭제</button>` : ""}
        <button type="button" class="btn btn-primary" id="fq_save" style="background:#10b981;border-color:#10b981">${existing ? "저장" : "등록"}</button>
      </div>
    </div>
    <p id="fq_err" class="error" style="min-height:20px"></p>`;
  wireRichEditors(main);
  const cat1El = document.getElementById("fq_cat1"), cat2El = document.getElementById("fq_cat2");
  cat1El.addEventListener("change", () => { q.cat2_id = ""; cat2El.innerHTML = cat2Opts(cat1El.value); });
  document.getElementById("fq_save").addEventListener("click", () => {
    const err = document.getElementById("fq_err"); err.textContent = "";
    const cat1 = cat1El.value; const qen = document.getElementById("fq_q_en").value.trim(); const aen = readRichEditor(main, "fq_a_en");
    if (!cat1) { err.textContent = "1뎁스 카테고리를 선택하세요."; return; }
    if (!qen) { err.textContent = "질문(EN)은 필수입니다."; return; }
    if (!aen || aen === "<br>") { err.textContent = "답변(EN)은 필수입니다."; return; }
    if (!confirm("저장할까요?")) return;
    q.cat1_id = cat1; q.cat2_id = cat2El.value || null; q.question_en = qen; q.question_zh = document.getElementById("fq_q_zh").value.trim();
    q.answer_en = aen; q.answer_zh = readRichEditor(main, "fq_a_zh"); q.visibility = document.getElementById("fq_vis").value;
    q.pinned = document.getElementById("fq_pin").checked; q.order = Math.max(1, parseInt(document.getElementById("fq_order").value, 10) || 1); q.updated = new Date().toISOString();
    const all = loadFaqItems(); const idx = all.findIndex((x) => x.id === q.id); if (idx >= 0) all[idx] = q; else all.push(q); saveFaqItems(all);
    alert("저장되었습니다."); navigate("faq");
  });
  document.getElementById("fq_del")?.addEventListener("click", () => { if (!confirm("이 Q&A를 삭제할까요?")) return; saveFaqItems(loadFaqItems().filter((x) => x.id !== q.id)); navigate("faq"); });
}

/* ===================================================================
 * 투어관리 (S19) — 투어 상품 정책서 v0.4 기준 (2026-09-30)
 *  - S19-CAT 카테고리 · S19-A 상품 목록 · S19-B 상품 등록/수정(탭 5) · S19-C 날짜별 요금·현황(2차) · S19-D 투어 예약(3차)
 *  - 계층: 카테고리(1뎁스) → 상품 → 옵션 → 수량유형(가격). 콘텐츠는 상품이 소유(티켓과 반대, 정책 §2.2)
 *  - 판매가: 공통 신공식 ceil(입금가 ÷ (1 − 마진율) ÷ 10) × 10 → tourSellPrice() (기존 computeSellPrice는 건드리지 않음)
 *  - 저장키: high1_tour_categories_v1 / high1_tour_products_v1 / (3차) high1_tour_orders_v1
 * =================================================================== */
const STORAGE_TOUR_CATEGORIES = "high1_tour_categories_v1";
const STORAGE_TOUR_PRODUCTS = "high1_tour_products_v1";
const STORAGE_TOUR_ORDERS = "high1_tour_orders_v1"; // S19-D(3차)에서 생성. 지금은 삭제 보호 판정용으로만 읽음
const STORAGE_TOUR_RATES = "high1_tour_rates_v1"; // S19-C 날짜별 입금가·마진·판매 마감 { "상품|옵션": { 날짜: { p:{수량유형:입금가}, m:{t:"rate"|"amount", v}, closed(=미노출) } } }
const STORAGE_TOUR_SEED_VER = "high1_tour_seed_ver";
const TOUR_SEED_VER = 11; // v11: 카테고리 Day Tour · Private Tour 2개(구 Ski·Water Park·Golf·Casino 정리 · PO 2026-10-26) · v10: 프라이빗 데모 예약 6건(PO 2026-10-13) · v9: 프라이빗 도착 고객 지정 · 출발 1곳 · 도착 안내 문구(사업부 협의 2026-10-13) · v8: 프라이빗 데모 상품 추가 · v7: 프런트 PC·모바일 시연용 재세팅(PO 2026-09-30) · v6: 날짜별 마진 유형+값 · v5: 날짜별 마진(개별/상속) · v4: 데모 예약·날짜별 요금(S19-C) · v3: 포함/불포함 옵션별 · v2: 옵션별 일정표(출발지·프로그램·도착지) · 대기 폐지 · 무료취소 일/시간
const TOUR_MARGIN_RATE_MIN = MARGIN_RATE_MIN; // 공통 범위 (통합정책서 4.1)
const TOUR_MARGIN_RATE_MAX = MARGIN_RATE_MAX;

// 코드 데이터(정책 §4.1·§4.2) — EN/ZH 문구는 글로서리(Track A) 매핑 대상. 어드민은 선택만
const TOUR_TYPES = [
  { code: "JOIN", ko: "조인 그룹", en: "Join-in group", zh: "拼团" },
  { code: "PRIVATE", ko: "프라이빗", en: "Private tour", zh: "私人团" },
];
const TOUR_MEETING = [
  { code: "MEETING_POINT", ko: "지정장소 미팅", en: "Meet at designated spot", zh: "指定地点集合" },
  { code: "HOTEL_PICKUP", ko: "호텔 픽업", en: "Hotel pickup", zh: "酒店接送", disabled: true }, // 1단계 비활성
  { code: "CUSTOMER_PICKUP", ko: "고객 지정 장소", en: "Pickup at your location", zh: "指定地点接送" }, // 프라이빗 전용(2026-10-13 PO) — 투어 형태로 자동 결정
];
/** 미팅 방식은 투어 형태로 자동 결정 — 조인 = 지정장소 미팅 / 프라이빗 = 고객 지정 장소 */
function tourMeetingFor(type) { return type === "PRIVATE" ? "CUSTOMER_PICKUP" : "MEETING_POINT"; }
const TOUR_GUIDE_LANGS = [
  { code: "EN", ko: "영어" }, { code: "ZH", ko: "중국어" }, { code: "KO", ko: "한국어" }, { code: "JA", ko: "일본어" },
];
// 무료취소 기준(정책 §4.4 v0.4-10) — **이용일 N일 전(1~31)으로 통일**(PO 2026-09-30, ~~시간 단위~~ 폐지). 기준 시각 = 이용일 00:00
const TOUR_FREE_CANCEL_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const TOUR_FREE_CANCEL_DEF = 2;
/** 구 시간 단위 → 일 단위 변환(올림: 12·24→1일, 48→2일, 72→3일) */
function tourFcToDays(fc) {
  if (!fc) return { unit: "DAY", value: TOUR_FREE_CANCEL_DEF };
  const n = Number(fc.value) || 0;
  const d = fc.unit === "HOUR" ? Math.max(1, Math.ceil(n / 24)) : n;
  return { unit: "DAY", value: TOUR_FREE_CANCEL_DAYS.includes(d) ? d : TOUR_FREE_CANCEL_DEF };
}
const TOUR_PROGRAM_IMG_MAX = 5; // 프로그램당 이미지 최대 5장 (2026-09-30 PO 확정)
const TOUR_WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const TOUR_TABS = [
  { key: "basic", label: "1 · 기본정보" }, { key: "option", label: "2 · 옵션·가격" }, { key: "itin", label: "3 · 일정표 & 포함사항" },
  { key: "content", label: "4 · 콘텐츠" }, { key: "guide", label: "5 · 안내·정책" },
];

function tourCodeLabel(list, code) { const x = list.find((i) => i.code === code); return x ? x.ko : (code || "-"); }
function tourTip(text) { return `<span class="tour-tip" tabindex="0" data-tip="${escapeAttr(text)}">i</span>`; }
function tourGet(o, path) { return path.split(".").reduce((a, k) => (a == null ? a : a[k]), o); }
function tourSet(o, path, val) {
  const ks = path.split("."); let cur = o;
  for (let i = 0; i < ks.length - 1; i++) { if (cur[ks[i]] == null) cur[ks[i]] = {}; cur = cur[ks[i]]; }
  cur[ks[ks.length - 1]] = val;
}
function tourClone(x) { return JSON.parse(JSON.stringify(x)); }
function tourWon(n) { return n == null || n === "" ? "-" : Number(n).toLocaleString() + "원"; }

/** 판매가(정책 §6.2 공통식). 부동소수 오차를 피하려고 정수 연산: b ÷ (1 − r/100) ÷ 10 = b·100 ÷ ((100 − r)·10) */
function tourSellPrice(base, type, value) { return calcSellPrice(base, type, value); } // 공통 함수 (통합정책서 4.1)

function loadTourJson(k) { try { const a = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } }
function loadTourCategories() { return loadTourJson(STORAGE_TOUR_CATEGORIES); }
function saveTourCategories(v) { localStorage.setItem(STORAGE_TOUR_CATEGORIES, JSON.stringify(v || [])); }
function loadTourProducts() { return loadTourJson(STORAGE_TOUR_PRODUCTS).map(tourNormalizeProduct); }
function saveTourProducts(v) { localStorage.setItem(STORAGE_TOUR_PRODUCTS, JSON.stringify(v || [])); }
function loadTourOrders() { return loadTourJson(STORAGE_TOUR_ORDERS); }
const tourByOrder = (a, b) => (a.order || 0) - (b.order || 0);

// 삭제 보호(정책 §4.5) — 예약(취소·이관 포함) 참조 수
function tourProductOrderCount(pid) { return loadTourOrders().filter((o) => o.product_id === pid).length; }
function tourOptionOrderCount(pid, oid) { return loadTourOrders().filter((o) => o.product_id === pid && o.option_id === oid).length; }
function tourQtyOrderCount(pid, oid, qid) {
  return loadTourOrders().filter((o) => o.product_id === pid && o.option_id === oid && (o.qty || []).some((x) => x.qty_type === qid)).length;
}

/* ── 일정표(옵션별) — 출발지(1+) → 프로그램(0+) → 도착지(1+) · 정책 §7 v0.4 ── */
function tourBlankStop() { return { id: "tstop_" + uid(), time: "", name_en: "", name_zh: "", detail_en: "", detail_zh: "", map_url: "" }; }
/* 프라이빗 · 고객 지정 출발지·도착지(2026-10-13 PO · 사업부 협의 반영)
 *  - 출발지 kind="CUSTOMER": time~time_to = 출발 가능 시간, detail = 안내. 고객 입력 pickup_custom = { time(10분 단위), place } — 1곳 · 지도 링크 없음
 *  - 도착지 kind="CUSTOMER": 도착 시각 없음(정시 도착 컴플레인 방지) · 옵션당 1곳. 고객 입력 dropoff_custom = { place } (10-13 '출발 장소와 동일' 체크 폐지 · 구 데이터 same:true는 출발 장소로 표시) */
function tourStopIsCustom(s) { return !!(s && s.kind === "CUSTOMER"); }
function tourStopTime(s) { return s ? (tourStopIsCustom(s) && s.time_to ? `${s.time}–${s.time_to}` : s.time || "") : ""; }
function tourPickupSlots(s) {
  const a = tourMin(s && s.time), b = tourMin(s && (s.time_to || s.time)); const out = [];
  if (a == null || b == null) return out;
  for (let m = a; m <= b; m += 10) out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return out;
}
/** 고객 입력 출발 정보 — 구 데이터(배열 · 최대 3곳)는 첫 장소만 사용 */
function tourPickupOf(o) { const v = o && o.pickup_custom; return Array.isArray(v) ? (v[0] || null) : (v || null); }
function tourArrCustom(op) { return op && op.itin ? (op.itin.arrivals || []).find(tourStopIsCustom) || null : null; }
/** 예약 출발 정보 한 줄 — 고객 지정이면 고객이 입력한 시간·장소 */
function tourPickupText(o, pick) {
  if (tourStopIsCustom(pick)) { const x = tourPickupOf(o); return x ? `${x.time} ${x.place}` : "-"; }
  return pick ? `${pick.time} ${pick.name_en || ""}` : "-";
}
/** 예약 도착 정보 — 고객 지정 도착지일 때만 */
function tourDropoffText(o, pick) {
  const d = o && o.dropoff_custom; if (!d) return "-";
  if (d.same) { const x = tourPickupOf(o); return `출발 장소와 동일${x ? ` (${x.place})` : pick && !tourStopIsCustom(pick) ? ` (${pick.name_en || ""})` : ""}`; }
  return d.place || "-";
}
function tourBlankProgram() { return { id: "tprg_" + uid(), time_from: "", time_to: "", stay_min: "", name_en: "", name_zh: "", desc_en: "", desc_zh: "", images: [] }; }
function tourBlankItin() { return { departures: [tourBlankStop()], programs: [], arrivals: [tourBlankStop()], notice_en: "", notice_zh: "", arr_notice_en: "", arr_notice_zh: "" }; }
/** 운행 시각 표기 — 도착 시각이 없으면(고객 지정 도착) 시작만 "06:00~" */
function tourRangeText(t) { return t.start ? (t.end ? `${t.start} ~ ${t.end}` : `${t.start} ~`) : "-"; }
function tourMin(t) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "")); return m ? Number(m[1]) * 60 + Number(m[2]) : null; }
function tourFmtMin(n) {
  if (n === "" || n == null || Number.isNaN(Number(n))) return "";
  n = Number(n); const h = Math.floor(n / 60), m = n % 60;
  return [h ? `${h}시간` : "", m || !h ? `${m}분` : ""].filter(Boolean).join(" ");
}
/** 체류시간 자동 계산(분) — 시작·종료가 모두 있고 종료 > 시작일 때만 */
function tourStayMin(from, to) { const a = tourMin(from), b = tourMin(to); return a != null && b != null && b > a ? b - a : ""; }
/** 옵션 출발·종료 시각 — 출발 = 가장 이른 출발지 시각, 종료 = 가장 늦은 도착지 시각 */
function tourOptionTimes(p, opt) {
  const it = (opt && opt.itin) || {};
  const pick = (list) => (list || []).map((s) => s.time).filter((t) => tourMin(t) != null).sort();
  const dep = pick(it.departures), arr = pick(it.arrivals);
  return { start: dep[0] || "", end: arr.length ? arr[arr.length - 1] : "" };
}
/** 프로그램 시각이 출발~도착 범위를 벗어나면 주의 문구(저장은 막지 않음 — 2026-09-30 PO 확정) */
function tourProgramWarn(g, t) {
  const s = tourMin(t.start), e = tourMin(t.end), a = tourMin(g.time_from), b = tourMin(g.time_to);
  if (a != null && s != null && a < s) return `시작 시각이 출발(${t.start})보다 이릅니다`;
  const last = b != null ? b : a;
  if (last != null && e != null && last > e) return `시각이 도착(${t.end})보다 늦습니다`;
  return "";
}
/** 무료취소 마감 문구(정책 §4.4) — 기준 = 이용일 00:00. 예) 3일 → 이용일 3일 전 00:00 / 12시간 → 이용일 1일 전 12:00 */
function tourFreeCancelLabel(fc) {
  const n = Number(fc && fc.value);
  if (!fc || !n) return "미설정";
  const hours = fc.unit === "DAY" ? n * 24 : n;
  const d = Math.ceil(hours / 24), clock = d * 24 - hours;
  return `이용일 ${d}일 전 ${String(clock).padStart(2, "0")}:00까지`;
}
function tourOptionSells(opt) {
  return (opt.qty_types || []).map((q) => tourSellPrice(q.base_price, opt.margin?.type, opt.margin?.value)).filter((x) => x != null);
}
/** 상품 대표가(정책 §2.3 v0.3) — 노출 중인 옵션의 전 수량유형 중 최저 판매가. 기본 입금가 기준 */
function tourProductFromPrice(p) {
  const vals = [];
  (p.options || []).filter((o) => o.visibility !== "N").forEach((o) => vals.push(...tourOptionSells(o)));
  return vals.length ? Math.min(...vals) : null;
}
/** 오늘(KST) — 무료취소 마감 · 지난 날짜 판정 기준(B-6 · 2026-10-14 · 프런트와 동일) */
function tourTodayKst() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }
function tourYmd(dt) { return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`; }
/** 요일 반복 + 기간에 해당하는 기본 판매일인가 */
function tourIsBaseDate(opt, ds) {
  const d = opt.dates || {};
  if (!d.from || !d.to || ds < d.from || ds > d.to) return false;
  return (d.weekdays || []).includes(new Date(ds + "T00:00:00").getDay());
}
/** 예약 가능 날짜 목록(요일 반복 + 기간 + 추가 − 제외, 오름차순). 추가·제외는 달력에서 고른 날짜 배열 */
function tourCountDates(opt) { return tourSaleDates(opt).length; }
function tourSaleDates(opt) {
  const d = opt.dates || {};
  const set = new Set();
  if (d.from && d.to && d.from <= d.to) {
    const cur = new Date(d.from + "T00:00:00"); const end = new Date(d.to + "T00:00:00"); let guard = 0;
    while (cur <= end && guard++ < 800) { const ds = tourYmd(cur); if (tourIsBaseDate(opt, ds)) set.add(ds); cur.setDate(cur.getDate() + 1); }
  }
  (d.add || []).forEach((x) => set.add(x));
  (d.exclude || []).forEach((x) => set.delete(x));
  return [...set].sort();
}
const TOUR_ORDER_ACTIVE = ["CONFIRMED", "PARTIAL"]; // 인원 집계 대상 — 취소완료·이관완료 제외
function tourOrderHeads(o) { return (o.qty || []).reduce((s, q) => s + (Number(q.count) || 0), 0); }
function loadTourRates() { try { const v = JSON.parse(localStorage.getItem(STORAGE_TOUR_RATES) || "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch { return {}; } }
function saveTourRates(v) { localStorage.setItem(STORAGE_TOUR_RATES, JSON.stringify(v || {})); }
/** 구 구조(v0.7.43: 기본/개별 일정표·확정방식·N시간·쉼표 날짜) → 신 구조. 운영자가 입력한 기존 상품 보존용 */
function tourNormalizeProduct(p) {
  if (!p || typeof p !== "object") return p;
  p.images = p.images || {};
  // 이미지 구좌 정리(PO 2026-10-01): ~~thumb_pc·thumb_mo·hero_pc·hero_mo·gallery~~ → pc[] · mo[] (각 최대 10장 · 1번 = 대표 · 썸네일 겸용)
  if (!Array.isArray(p.images.pc) || !Array.isArray(p.images.mo)) {
    const im = p.images, g = im.gallery || [];
    const pc = [].concat(im.hero_pc || [], g); if (!pc.length) pc.push(...(im.thumb_pc || []));
    const mo = [].concat(im.hero_mo || [], g); if (!mo.length) mo.push(...(im.thumb_mo || []), ...pc);
    p.images = { pc: pc.filter((m) => m && m.data_url).slice(0, 10), mo: mo.filter((m) => m && m.data_url).slice(0, 10) };
  }

  if (!p.free_cancel) { const h = Number(p.free_cancel_hours); p.free_cancel = h ? { unit: "HOUR", value: h } : null; }
  p.free_cancel = tourFcToDays(p.free_cancel); // v0.4-10: 일 단위로 통일
  const oldBase = p.itinerary || [];
  const para = (t) => (t ? `<p>${escapeHtml(t)}</p>` : "");
  (p.options || []).forEach((o) => {
    const d = o.dates || (o.dates = { weekdays: [0, 1, 2, 3, 4, 5, 6], from: "", to: "" });
    const arr = (v) => (Array.isArray(v) ? v : String(v || "").split(/[,\s]+/).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)));
    d.add = arr(d.add); d.exclude = arr(d.exclude);
    if (!o.itin) {
      const rows = o.itinerary_mode === "CUSTOM" ? (o.itinerary || []) : oldBase;
      const it = { departures: [], programs: [], arrivals: [], notice_en: "", notice_zh: "" };
      rows.forEach((r) => {
        if (r.kind === "DEPART") it.departures.push({ ...tourBlankStop(), time: r.time_from || "", name_en: r.place_en || "", name_zh: r.place_zh || "", detail_en: para(r.detail_en), detail_zh: para(r.detail_zh) });
        else if (r.kind === "RETURN") it.arrivals.push({ ...tourBlankStop(), time: r.time_to || r.time_from || "", name_en: r.place_en || "", name_zh: r.place_zh || "", detail_en: para(r.detail_en), detail_zh: para(r.detail_zh) });
        else it.programs.push({ ...tourBlankProgram(), time_from: r.time_from || "", time_to: r.time_to || "", stay_min: tourStayMin(r.time_from, r.time_to), name_en: r.place_en || "", name_zh: r.place_zh || "", desc_en: r.detail_en || "", desc_zh: r.detail_zh || "" });
      });
      if (!it.departures.length) it.departures.push({ ...tourBlankStop(), time: o.depart_time || "" });
      if (!it.arrivals.length) it.arrivals.push({ ...tourBlankStop(), time: o.end_time || "" });
      o.itin = it;
    }
    if (!Array.isArray(o.included)) o.included = tourClone((p.content && p.content.included) || []);
    if (!Array.isArray(o.excluded)) o.excluded = tourClone((p.content && p.content.excluded) || []);
    ["depart_time", "end_time", "min_check_days", "itinerary_mode", "itinerary"].forEach((k) => delete o[k]);
  });
  if (p.content) { delete p.content.included; delete p.content.excluded; }
  ["destination_en", "destination_zh", "confirm_mode", "confirm_deadline_hours", "free_cancel_hours", "itinerary", "itinerary_enabled"].forEach((k) => delete p[k]);
  return p;
}
function tourCategoryVisible(catId) { const c = loadTourCategories().find((x) => x.id === catId); return !c || c.visibility !== "N"; }

/* ── 데모 시드 v7 (2026-09-30 PO 요청: 프런트 PC·모바일 기능을 모두 확인할 수 있게 재세팅) ──
 *  캡처 확인값: 상품 구조·옵션 A~D·출발지 2곳(홍대입구역 8번 06:40 / 명동역 1번 07:00)·판매가(A 스키 ₩98,000 · B 스키 ₩88,700 · D 편도 ₩33,300 / 왕복 ₩46,700)
 *  데모값(Demo): 스노보드·C 가격, 도착지·도착 시각, 이미지(placehold.co), 최소/최대인원, 날짜별 요금, 예약, 문구 일부
 *  시연 포인트: 캘린더 4상태(확정/모집 중/예약마감 검정/판매일 아님) · 옵션별 마감 · 최대인원 도달 · 추가·제외일 · 수량유형 혼합
 *               · 접기/펼치기(개요·Story·Guide) · 더보기(포함/불포함) · 이미지 확대 · 프로그램 없는 옵션 · ZH 대체 표시 */
function tourSeedData() {
  const now = new Date().toISOString();
  const ph = (w, h, t, c) => ({ data_url: `https://placehold.co/${w}x${h}/${c}/ffffff?text=${encodeURIComponent(t)}`, name: t, demo: true });
  const cats = [
    // v11(PO 2026-10-26): 프런트 Tour 메뉴 = 카테고리 2개(Day Tour · Private Tour). 메뉴는 카테고리로 자동 구성(하드코딩 없음)
    { id: "tcat_day", name_en: "Day Tour", name_zh: "一日游", order: 1, visibility: "Y", updated: now },
    { id: "tcat_private", name_en: "Private Tour", name_zh: "私人团", order: 2, visibility: "Y", updated: now },
  ];
  const mapImg = (t) => `<p><img src="https://placehold.co/560x280/e2e8f0/475569?text=${encodeURIComponent(t)}" alt="" style="max-width:100%;height:auto;display:block;border-radius:6px;margin:8px 0;" /></p>`;
  const stop = (id, time, en, zh, den, dzh, mapT) => ({ id, time, name_en: en, name_zh: zh, detail_en: (mapT ? mapImg(mapT) : "") + `<p>${den}</p>`, detail_zh: `<p>${dzh}</p>`, map_url: "https://maps.google.com/?q=" + encodeURIComponent(en) });
  const DEPS = () => [
    stop("tstop_dep_hongik", "06:40", "Hongik Univ. Station Exit 8", "弘大入口站8号出口", "Go straight 100 m from Exit 8 and meet in front of Starbucks (Airport Railroad branch).", "8号出口直行100米，在星巴克（机场铁路店）前集合。", "Map - Hongik Univ. Stn Exit 8 (Demo)"),
    stop("tstop_dep_myeongdong", "07:00", "Myeongdong Station Exit 1", "明洞站1号出口", "Meet in front of Myeongdong Station Exit 1.", "在明洞站1号出口前集合。", "Map - Myeongdong Stn Exit 1 (Demo)"),
  ];
  const ARRS = () => [
    stop("tstop_arr_myeongdong", "19:10", "Myeongdong Station Exit 1", "明洞站1号出口", "Drop-off near Myeongdong Station Exit 1. Time may vary with traffic.", "明洞站1号出口附近下车。时间视交通情况而定。"),
    stop("tstop_arr_hongik", "19:30", "Hongik Univ. Station Exit 8", "弘大入口站8号出口", "Final drop-off near Hongik Univ. Station Exit 8.", "弘大入口站8号出口附近终点下车。"),
  ];
  const img = (t, c) => ph(640, 420, t, c);
  const prog = (id, tf, tt, en, zh, den, dzh, imgs) => ({ id, time_from: tf, time_to: tt, stay_min: tourStayMin(tf, tt), name_en: en, name_zh: zh, desc_en: den, desc_zh: dzh, images: imgs || [] });
  const RENT = (k, n) => prog(`tprg_${k}_rental`, "09:30", "10:00", "High1 Ski Rental Shop", "High1滑雪租赁店", "Pick up your ski or snowboard gear and ski wear. Staff help you find the right size.", "领取滑雪或单板装备及滑雪服，工作人员协助挑选尺码。",
    ["Rental Shop", "Ski Wear Corner", "Boots Fitting", "Helmet Rack", "Snowboard Zone"].slice(0, n).map((t, i) => img(`${t} (Demo)`, ["0f766e", "115e59", "134e4a", "0e7490", "155e75"][i])));
  const FREE = (k, tf) => prog(`tprg_${k}_free`, tf, "16:30", "Free Skiing at High1 Resort", "High1度假村自由滑雪", "Enjoy the slopes at your own pace. Your guide stays at the lounge for help.", "按自己的节奏畅滑，导游在休息室随时提供帮助。");
  const NOTICE = { notice_en: "Please arrive at the meeting point 10 minutes before departure. No refund for no-shows or late arrivals.", notice_zh: "请于出发前10分钟到达集合地点。未到场或迟到不予退款。",
    arr_notice_en: "Arrival times may vary with traffic and weather.", arr_notice_zh: "抵达时间视交通和天气情况而定。" };
  const itin = (programs) => ({ departures: DEPS(), programs, arrivals: ARRS(), ...NOTICE });
  const L2 = (en, zh) => ({ en, zh });
  const I = {
    bus: L2("Round-trip shuttle bus from Seoul", "首尔往返班车"), guide: L2("English / Chinese / Korean guide", "英语/中文/韩语导游"),
    equip: L2("Ski or snowboard equipment", "滑雪或单板装备"), wear: L2("Ski wear (jacket & pants)", "滑雪服（上衣和裤子）"), lift: L2("Lift & gondola pass (all day)", "吊椅和缆车通票（全天）"),
    lesson: L2("1-hour small-group lesson (max. 10)", "1小时小班课程（最多10人）"), lounge: L2("Lounge with free coffee, tea and water", "休息室（免费咖啡、茶和饮用水）"), snow: L2("Snow World admission", "雪世界门票"),
    stay: L2("Accommodation", "住宿"), meal: L2("Meals and drinks", "餐饮"), pers: L2("Personal expenses", "个人消费"), ins: L2("Travel insurance", "旅行保险"),
    gear: L2("Helmet, goggles and gloves", "头盔、护目镜和手套"),
  };
  const ALL = [0, 1, 2, 3, 4, 5, 6];
  const opt = (id, order, en, zh, min, max, weekdays, dates, it, inc, exc, qty) => ({
    id, order, name_en: en, name_zh: zh, visibility: "Y", min_pax: min, max_pax: max, margin: { type: "rate", value: 18 },
    dates: Object.assign({ weekdays, from: "2026-12-05", to: "2027-03-01", add: [], exclude: [] }, dates), itin: it, included: inc, excluded: exc, qty_types: qty,
  });
  const q = (id, en, zh, base) => ({ id, name_en: en, name_zh: zh, base_price: base });
  // 입금가 = 마진 18% 적용 시 판매가가 되도록 역산. A 스키 98,000 · B 스키 88,700 · D 33,300/46,700 = 캡처값, 나머지 Demo
  const options = [
    opt("topt_a", 1, "Shuttle + Guide + Ski Gear + Ski Wear + Lift & Gondola + 1-hr Lesson", "班车+导游+滑雪装备+滑雪服+吊椅缆车+1小时课程", 4, 20, ALL,
      { add: ["2027-03-07"], exclude: ["2026-12-25"] }, // 추가일(기간 밖) · 제외일 시연
      itin([RENT("a", 5), prog("tprg_a_lesson", "10:30", "11:30", "1-hour Ski Lesson", "1小时滑雪课程", "Small-group lesson with an ISIA-certified instructor (max. 10 people).", "由ISIA认证教练授课的小班课程（最多10人）。", [img("Ski Lesson 1 (Demo)", "1d4ed8"), img("Ski Lesson 2 (Demo)", "1e40af")]), FREE("a", "11:30")]),
      [I.bus, I.guide, I.equip, I.wear, I.lift, I.lesson, I.lounge], [I.stay, I.meal, I.pers, I.ins, I.gear],
      [q("tqty_a_ski", "Ski", "滑雪", 80360), q("tqty_a_sb", "Snowboard", "单板滑雪", 84460)]),
    opt("topt_b", 2, "Shuttle + Guide + Ski Gear + Ski Wear + Lift & Gondola (No Lesson)", "班车+导游+滑雪装备+滑雪服+吊椅缆车（不含课程）", 4, 20, ALL, {},
      itin([RENT("b", 3), FREE("b", "10:00")]),
      [I.bus, I.guide, I.equip, I.wear, I.lift, I.lounge], [I.lesson, I.stay, I.meal, I.pers, I.ins, I.gear],
      [q("tqty_b_ski", "Ski", "滑雪", 72730), q("tqty_b_sb", "Snowboard", "单板滑雪", 76830)]),
    opt("topt_c", 3, "Snow World (Winter Playground) + Shuttle + Guide", "雪世界（冬季乐园）+班车+导游", 2, 6, [0, 6], {}, // 토·일만 · 최대 6명
      itin([prog("tprg_c_snow", "09:30", "16:00", "High1 Snow World", "High1雪世界", "Winter playground with sledding, snow tubing and snow play for all ages.", "适合全年龄的冬季乐园，可体验雪橇、雪圈和玩雪。", [img("Snow World 1 (Demo)", "0369a1"), img("Snow World 2 (Demo)", "075985")])]),
      [I.bus, I.guide, I.snow, I.lounge], [I.equip, I.wear, I.lift, I.lesson, I.meal, I.pers, I.ins],
      [q("tqty_c_adult", "Adult", "成人", 50840), q("tqty_c_child", "Child", "儿童", 41000)]),
    opt("topt_d", 4, "Round-trip Shuttle Bus + Guide", "往返班车+导游", 1, "", ALL, {}, itin([]), // 버스 왕복만 — 프로그램 없음
      [I.bus, I.guide], [I.equip, I.wear, I.lift, I.lesson, I.snow, I.lounge, I.meal, I.pers, I.ins],
      [q("tqty_d_ow", "One-way", "单程", 27300), q("tqty_d_rt", "Round-trip", "往返", 38290)]),
  ];
  const gal = ["Slope View", "Gondola", "Ski Lesson", "Lounge", "Snow World", "Night Skiing"].map((t, i) => ph(1200, 800, `${t} (Demo)`, ["0ea5e9", "06b6d4", "0284c7", "0369a1", "7c3aed", "1e3a8a"][i]));
  const product = {
    id: "tprd_high1_ski_day", code: "TP-0001", category_id: "tcat_day",
    name_en: "High1 Resort Ski & Snow World Day Tour (from Seoul)", name_zh: "High1度假村滑雪&雪世界一日游（首尔出发）",
    tour_type: "JOIN", meeting_type: "MEETING_POINT", guide_langs: ["EN", "ZH", "KO"],
    free_cancel: { unit: "DAY", value: 2 },
    visibility: "Y", sale_start_date: "2026-09-01", sale_end_date: "2027-03-15", days: 1,
    images: { // PC · 모바일 상세 이미지 각 최대 10장 · 1번 = 대표(썸네일 겸용) — PO 2026-10-01
      pc: [ph(1600, 600, "Detail PC 1 (Demo)", "1e3a8a")].concat(gal),
      mo: [ph(750, 900, "Detail MO 1 (Demo)", "1e3a8a")].concat(gal),
    },
    options,
    content: {
      overview_en: "Premium day trip: enjoy a full day of skiing at High1 Resort, one of Korea's largest ski resorts, with round-trip transfers from Seoul. Beginners can use the Valley Condo lift for free, and the long, gentle courses make it easy to learn. Your guide takes care of everything from the moment you board the bus — rental, lift pass and lessons are all arranged in advance, so you can spend more time on the snow.",
      overview_zh: "高端一日游：从首尔往返，在韩国最大的滑雪场之一High1度假村畅滑一整天。初学者可免费使用Valley Condo吊椅，长而平缓的雪道便于学习。从上车起导游全程照顾，租赁、缆车票和课程均已提前安排。",
      story_en: "<h3>The ultimate High1 ski experience</h3><p>As an official tour partner of High1 Resort, we run a day ski tour that puts your safety and comfort first.</p><ul><li><strong>Full-day care</strong> — your guide manages the whole schedule from the moment you board the bus.</li><li><strong>No crowds</strong> — enjoy wide slopes in a quiet, uncrowded environment.</li><li><strong>Certified instructors</strong> — ISIA-certified instructors teach in several languages.</li></ul><p><img src=\"https://placehold.co/960x480/7c3aed/ffffff?text=High1%20Ski%20Day%20Tour%20(Demo)\" alt=\"\"></p><h3>Not all slopes open in March</h3><p>High1 has 16 slopes in total, but only 3–4 slopes are usually open in March. Please check before you book a late-season date.</p><p><img src=\"https://placehold.co/960x480/1e3a8a/ffffff?text=High1%20Slopes%20(Demo)\" alt=\"\"></p><h3>Why travelers choose this tour</h3><p>Rental, lift pass and lesson are prepared before you arrive, so there is no waiting in line at the resort. The guide speaks English, Chinese and Korean.</p>",
      story_zh: "",
      guide_en: "<h3>Lift &amp; gondola by option</h3><p><strong>Options A &amp; B:</strong> all lifts and gondolas at High1 Resort are available.</p><p><strong>Option C:</strong> only the Valley Condo gondola is available. Lift passes are not included — a valid ticket is required to enter the slopes.</p><h3>Slopes for beginners</h3><ul><li>Athena 3 — beginner, 1,809 m</li><li>Athena 3-1 — beginner, 1,162 m</li></ul><h3>Lounge</h3><p>A dedicated information desk operates in the foreign-visitor lounge (language support, coffee, tea).</p><h3>On-site rental prices</h3><ul><li>Visor (helmet + goggles): ₩20,000</li><li>Helmet: ₩10,000</li><li>Gloves: ₩5,000 (Demo)</li></ul><h3>What to bring</h3><ul><li>Passport (required for rental)</li><li>Warm inner layers, gloves and a neck warmer</li><li>Sunscreen and lip balm</li></ul>",
      guide_zh: "",
      policy_en: "<ul><li>Children under 7 must be accompanied by an adult. (Demo)</li><li>The schedule may change due to road or weather conditions. (Demo)</li></ul>",
      policy_zh: "",
    },
    created_at: now, updated_at: now,
  };
  // v8 프라이빗 데모(2026-10-13 PO) — 출발지 유형 '고객 지정'(픽업 가능 시간) · 지정 장소 혼합 옵션 · 프로그램 없는 옵션
  const CPICK = (id, from, to) => ({ id, kind: "CUSTOMER", time: from, time_to: to, name_en: "Pickup at your hotel or address (Seoul)", name_zh: "首尔市内酒店或指定地址接送",
    detail_en: "<p>We pick you up anywhere in Seoul (Gangnam, Jongno, Jung-gu, Mapo, Yongsan, Songpa). Enter your departure time and your hotel name or address when booking. Your driver will message you the evening before. (Demo)</p>",
    detail_zh: "<p>首尔市内（江南、钟路、中区、麻浦、龙山、松坡）均可接送。预订时请填写出发时间及酒店名称或地址。司机将于前一晚与您联系。（演示）</p>", map_url: "" });
  const DROP = (id) => ({ id, kind: "CUSTOMER", time: "", name_en: "Drop-off at your chosen location", name_zh: "送至您指定的地点", detail_en: "<p>Enter your drop-off place (hotel name or address) when booking. (Demo)</p>", detail_zh: "<p>预订时请填写下车地点（酒店名或地址）。（演示）</p>", map_url: "" });
  const PNOTICE = { notice_en: "Please be ready in the hotel lobby 10 minutes before your departure time.", notice_zh: "请于出发时间前10分钟在酒店大堂等候。",
    arr_notice_en: "We do not guarantee an arrival time. Arrival depends on traffic and weather.", arr_notice_zh: "不保证抵达时间，视交通和天气情况而定。" };
  const privOptions = [
    opt("topt_pa", 1, "Private Van + Guide + Ski Gear & Lift (up to 4 guests)", "私人专车+导游+滑雪装备和吊椅（最多4人）", 1, "", ALL, {},
      { departures: [CPICK("tstop_pdep_a", "06:00", "08:00"), stop("tstop_pdep_a_hongik", "06:40", "Hongik Univ. Station Exit 8", "弘大入口站8号出口", "Meet your private driver at Exit 8.", "在8号出口与专属司机会合。")], programs: [RENT("pa", 3), FREE("pa", "10:30")], arrivals: [DROP("tstop_parr_a")], ...PNOTICE },
      [I.guide, I.equip, I.wear, I.lift, I.lounge, L2("Private van with driver (up to 4 guests)", "私人专车含司机（最多4人）")], [I.lesson, I.meal, I.pers, I.ins, I.gear],
      [q("tqty_pa_van", "Private van (1-4 guests)", "私人专车（1-4人）", 320000)]),
    opt("topt_pb", 2, "Private Van Round-trip Transfer Only (up to 6 guests)", "私人专车往返接送（最多6人）", 1, "", ALL, {},
      { departures: [CPICK("tstop_pdep_b", "06:00", "09:00")], programs: [], arrivals: [DROP("tstop_parr_b")], ...PNOTICE },
      [L2("Private van with driver (up to 6 guests)", "私人专车含司机（最多6人）"), L2("Tolls and parking", "过路费和停车费")], [I.guide, I.equip, I.wear, I.lift, I.meal, I.pers, I.ins],
      [q("tqty_pb_van", "Private van (1-6 guests)", "私人专车（1-6人）", 230000)]),
  ];
  const privGal = ["Private Van", "Slope View", "Gondola", "Lounge"].map((t, i) => ph(1200, 800, `${t} (Demo)`, ["4c1d95", "0ea5e9", "06b6d4", "0369a1"][i]));
  const privProduct = {
    id: "tprd_high1_ski_private", code: "TP-0002", category_id: "tcat_private",
    name_en: "High1 Resort Private Ski Day Tour with Hotel Pickup (Seoul)", name_zh: "High1度假村私人滑雪一日游（首尔酒店接送）",
    tour_type: "PRIVATE", meeting_type: "CUSTOMER_PICKUP", guide_langs: ["EN", "ZH"],
    free_cancel: { unit: "DAY", value: 3 },
    visibility: "Y", sale_start_date: "2026-09-01", sale_end_date: "2027-03-15", days: 1,
    images: { pc: [ph(1600, 600, "Private Detail PC 1 (Demo)", "4c1d95")].concat(privGal), mo: [ph(750, 900, "Private Detail MO 1 (Demo)", "4c1d95")].concat(privGal) },
    options: privOptions,
    content: {
      overview_en: "Private day trip for your group only: our driver picks you up at your hotel in Seoul and takes you to High1 Resort and back. Choose your own pickup time and place. (Demo)",
      overview_zh: "仅限您一行的私人一日游：司机在首尔酒店接您前往High1度假村并送回。接送时间和地点由您自选。（演示）",
      story_en: "<h3>Your own van, your own time</h3><p>No waiting for other travelers. Pick a time that suits you and we will come to your hotel. (Demo)</p>", story_zh: "",
      guide_en: "<h3>How pickup works</h3><p>Choose your departure time and enter your hotel or address when booking. Then enter your drop-off place. (Demo)</p>", guide_zh: "",
      policy_en: "<ul><li>Pickup is available within Seoul only. (Demo)</li></ul>", policy_zh: "",
    },
    created_at: now, updated_at: now,
  };
  return { cats, products: [product, privProduct] };
}
/* 데모 예약 — 캘린더·옵션 상태 시연용 (demo:true · 이름·연락처 데모) */
function tourSeedOrders() {
  const P = "tprd_high1_ski_day"; let n = 0;
  const mk = (oid, date, qty, lang, pickup, status) => {
    n++; return { id: `TR-20260925-${String(n).padStart(5, "0")}`, product_id: P, option_id: oid, date, status: status || "CONFIRMED", pay_status: status === "CANCELLED" ? "refunded" : "paid",
      qty: qty.map(([qt, c, sp]) => ({ qty_type: qt, count: c, sell_price: sp })), lang, pickup_id: pickup, request: "",
      bookers: [{ last_name: "DEMO", first_name: `GUEST ${n}`, nationality: lang === "ZH" ? "China" : lang === "KO" ? "Korea" : "United States", email: `demo${n}@example.com`, phone: "+00-000-0000", messenger: null }],
      created_at: "2026-09-25T10:00:00", demo: true };
  };
  // v0.7.56: 취소 데모는 수량을 cancelled[]로 옮겨 둔다(결제 상태 = 환불 금액 기준)
  const cx = (o) => { if (o.status !== "CANCELLED") return o; o.cancelled = o.qty.map((q) => ({ ...q, refund: q.sell_price * q.count, at: "2026-09-27T09:00:00", by: "customer", reason: "CHANGE_OF_MIND" })); o.qty = []; o.cancelled_at = "2026-09-27T09:00:00"; return o; };
  const H = "tstop_dep_hongik", M = "tstop_dep_myeongdong";
  // 프라이빗 데모 — 수량 = 차량 대수 · 판매가 = 입금가 ÷ (1 − 18%) 10원 올림(A 320,000 → 390,250 / B 230,000 → 280,490)
  const PV = (oid, date, vans, lang, pickup, pc, dc, x) => {
    const sp = oid === "topt_pa" ? 390250 : 280490; const qt = oid === "topt_pa" ? "tqty_pa_van" : "tqty_pb_van";
    const o = Object.assign(mk(oid, date, [[qt, vans, sp]], lang, pickup), { product_id: "tprd_high1_ski_private", dropoff_custom: dc, request: (x && x.request) || "" });
    if (pc) o.pickup_custom = pc;
    if (x && x.cx) { // 취소 n대 — 남은 수량 0이면 취소완료, 아니면 부분취소(결제 상태 = 환불 금액 기준)
      const n = x.cx.n; o.qty[0].count -= n; o.cancelled = [{ qty_type: qt, count: n, sell_price: sp, refund: sp * n, at: "2026-10-10T11:00:00", by: x.cx.by, reason: x.cx.reason }];
      if (!o.qty[0].count) { o.qty = []; o.status = "CANCELLED"; o.pay_status = "refunded"; o.cancelled_at = "2026-10-10T11:00:00"; } else { o.status = "PARTIAL"; o.pay_status = "partial_refunded"; }
    }
    return o;
  };
  return [
    mk("topt_a", "2026-12-05", [["tqty_a_ski", 2, 98000]], "EN", H),
    mk("topt_a", "2026-12-05", [["tqty_a_sb", 1, 103000]], "ZH", M),                      // 12/05 A 3명 → 모집 중
    mk("topt_b", "2026-12-05", [["tqty_b_ski", 3, 88700], ["tqty_b_sb", 1, 93700]], "KO", H), // 12/05 B 4명 → 출발 확정 → 달력 초록
    mk("topt_d", "2026-12-05", [["tqty_d_ow", 1, 33300], ["tqty_d_rt", 2, 46700]], "EN", H),
    mk("topt_c", "2026-12-06", [["tqty_c_adult", 1, 62000]], "ZH", M),                     // 12/06 C 1명 → 모집 중
    mk("topt_a", "2026-12-12", [["tqty_a_ski", 3, 98000]], "EN", H),
    mk("topt_a", "2026-12-12", [["tqty_a_sb", 2, 103000]], "ZH", H),                       // 12/12 A 5명 → 출발 확정
    mk("topt_c", "2026-12-19", [["tqty_c_adult", 4, 62000], ["tqty_c_child", 2, 50000]], "KO", M), // 12/19 C 6명 = 최대 → C 예약마감
    cx(mk("topt_a", "2026-12-19", [["tqty_a_ski", 2, 98000]], "EN", M, "CANCELLED")),     // 취소 → 인원 집계 제외
    // ── 프라이빗 데모 6건(v10 · PO 2026-10-13) — 옵션 A/B · 고객 지정/지정 장소 출발 · 도착 동일/다른 장소 · 확정/부분취소/취소 ──
    PV("topt_pa", "2026-12-12", 1, "EN", "tstop_pdep_a", { time: "06:30", place: "Lotte Hotel Seoul, main entrance" }, { place: "Myeongdong Station Exit 6" }),
    PV("topt_pa", "2026-12-19", 1, "ZH", "tstop_pdep_a_hongik", null, { place: "Hongik Univ. Station Exit 8" }),                                   // 지정 장소(홍대) 출발 + 도착 = 출발 장소와 동일
    PV("topt_pb", "2026-12-20", 2, "EN", "tstop_pdep_b", { time: "07:10", place: "Signiel Seoul (Lotte World Tower)" }, { place: "Signiel Seoul (Lotte World Tower)" }, { request: "Two vans, please keep them together." }),
    PV("topt_pb", "2026-12-27", 2, "KO", "tstop_pdep_b", { time: "06:00", place: "Grand Hyatt Seoul, lobby" }, { place: "Seoul Station, Exit 1" }, { cx: { n: 1, by: "op", reason: "OPERATION" } }), // 부분취소(관리자 · 운영 불가)
    PV("topt_pa", "2027-01-09", 1, "EN", "tstop_pdep_a", { time: "06:20", place: "The Shilla Seoul" }, { place: "Lotte Hotel Seoul" }, { cx: { n: 1, by: "customer", reason: "CHANGE_OF_MIND" } }), // 전체 취소(고객)
    PV("topt_pb", "2027-02-14", 1, "ZH", "tstop_pdep_b", { time: "08:30", place: "12 Yeonhui-ro, Mapo-gu (Airbnb)" }, { place: "Hongik Univ. Station Exit 9" }, { request: "We have 2 kids (5 and 8). Child seats needed." }),
  ];
}
/** 데모 날짜별 요금 — 연말 성수기 A·B 개별 입금가 · 12/31 A 마진 개별 22% · 12/31 B 미노출 · 1/1 판매 옵션 전부 미노출(→ 달력 검정 예약마감) */
function tourSeedRates() {
  const a = {}, b = {};
  for (let d = 24; d <= 31; d++) { a[`2026-12-${d}`] = { p: { tqty_a_ski: 90000, tqty_a_sb: 94000 } }; b[`2026-12-${d}`] = { p: { tqty_b_ski: 82000, tqty_b_sb: 86000 } }; }
  delete a["2026-12-25"]; // A 제외일
  a["2026-12-31"].m = { t: "rate", v: 22 };
  b["2026-12-31"].closed = true;
  a["2027-01-01"] = { closed: true }; b["2027-01-01"] = { closed: true };
  return { "tprd_high1_ski_day|topt_a": a, "tprd_high1_ski_day|topt_b": b, "tprd_high1_ski_day|topt_d": { "2027-01-01": { closed: true } } };
}
/** 시드 반영 — **없는 데모 항목만 추가**하고 이미 있는 항목(어드민에서 고친 데모 상품·예약·요금 포함)은 덮어쓰지 않는다(PO 2026-10-13).
 *  처음 상태로 되돌리려면 seed-data.html [투어만 재주입]을 쓴다(전체 덮어쓰기). */
function ensureTourStores() {
  if (localStorage.getItem(STORAGE_TOUR_SEED_VER) === String(TOUR_SEED_VER)) { tourPatchDemoSnaps(); return; }
  const s = tourSeedData();
  const addMissing = (cur, seed, key) => { const have = new Set(cur.map((x) => x[key])); return cur.concat(seed.filter((x) => !have.has(x[key]))); };
  saveTourCategories(addMissing(loadTourCategories(), s.cats, "id"));
  saveTourProducts(addMissing(loadTourProducts(), s.products, "id"));
  localStorage.setItem(STORAGE_TOUR_ORDERS, JSON.stringify(addMissing(loadTourOrders(), tourSeedOrders(), "id")));
  const r = loadTourRates(); const sr = tourSeedRates(); Object.keys(sr).forEach((k) => { if (!r[k]) r[k] = sr[k]; }); saveTourRates(r); // 상품|옵션 키 단위로 없을 때만
  // v11 이관 — 데모 상품을 새 카테고리로 옮기고, 연결 상품이 없는 구 데모 카테고리(Ski 등)는 정리. 고친 상품 내용은 그대로 둔다
  const prev = Number(localStorage.getItem(STORAGE_TOUR_SEED_VER) || 0);
  if (prev < 11) {
    const move = { tprd_high1_ski_day: "tcat_day", tprd_high1_ski_private: "tcat_private" };
    const OLD = ["tcat_ski", "tcat_water", "tcat_golf", "tcat_casino"];
    const ps = loadTourProducts(); ps.forEach((p) => { if (move[p.id] && OLD.includes(p.category_id)) p.category_id = move[p.id]; }); saveTourProducts(ps);
    saveTourCategories(loadTourCategories().filter((c) => !OLD.includes(c.id) || ps.some((p) => p.category_id === c.id)));
  }
  localStorage.setItem(STORAGE_TOUR_SEED_VER, String(TOUR_SEED_VER));
  tourPatchDemoSnaps();
}

/** 간단 모달 */
function tourModal(title, bodyHtml, onMount, width) {
  const dim = document.createElement("div");
  dim.className = "tour-dim";
  dim.innerHTML = `<div class="tour-modal" style="width:${width || 460}px"><h3 style="margin:0 0 14px">${title}</h3>${bodyHtml}</div>`;
  document.body.appendChild(dim);
  const close = () => dim.remove();
  dim.addEventListener("click", (e) => { if (e.target === dim) close(); });
  onMount(dim, close);
}

/* ═══════════════ S19-CAT 투어 카테고리 관리 ═══════════════ */
function renderTourCategories(main) {
  ensureTourStores();
  const cats = loadTourCategories().slice().sort(tourByOrder);
  const prods = loadTourProducts();
  const rows = cats.map((c) => {
    const n = prods.filter((p) => p.category_id === c.id).length;
    const off = c.visibility === "N";
    const delBtn = n
      ? `<span title="연결된 상품 ${n}개가 있어 삭제할 수 없습니다. [이동 후 삭제]로 상품을 다른 카테고리로 옮긴 뒤 삭제하세요."><button type="button" class="btn btn-ghost" disabled>삭제</button></span>
         <button type="button" class="btn btn-ghost js-tcat-move" data-id="${escapeAttr(c.id)}">이동 후 삭제</button>`
      : `<button type="button" class="btn btn-ghost js-tcat-del" data-id="${escapeAttr(c.id)}" style="color:#dc2626;border-color:#dc2626">삭제</button>`;
    return `<tr class="${off ? "tour-row-off" : ""}">
      <td><strong>${escapeHtml(c.name_en)}</strong>${c.name_zh ? ` <span style="color:var(--muted)">${escapeHtml(c.name_zh)}</span>` : ""}</td>
      <td style="width:70px">${c.order || 0}</td>
      <td style="width:110px"><span class="badge ${n ? "on" : ""}">상품 ${n}</span></td>
      <td style="width:190px;white-space:nowrap"><span class="badge ${off ? "off" : "on"}">${off ? "미노출" : "노출중"}</span> <button type="button" class="btn btn-ghost js-tcat-vis" data-id="${escapeAttr(c.id)}">${off ? "노출" : "미노출"}</button></td>
      <td style="text-align:right;white-space:nowrap"><button type="button" class="btn btn-ghost js-tcat-edit" data-id="${escapeAttr(c.id)}">수정</button> ${delBtn}</td>
    </tr>`;
  }).join("") || `<tr><td colspan="5" class="muted" style="padding:14px">카테고리가 없습니다. [+ 카테고리 등록]으로 시작하세요.</td></tr>`;

  main.innerHTML = `
    <h2 class="page-title">투어 카테고리 관리 <span style="font-size:12px;font-weight:400;color:#888">— S19-CAT · 투어관리</span></h2>
    <p class="page-desc">투어 상품을 분류하는 <strong>1뎁스 카테고리</strong>입니다. 카테고리는 <strong>이름·순서·노출만</strong> 가지며 콘텐츠를 갖지 않습니다(히어로·일정·안내는 상품이 소유). 상품 등록 시 카테고리를 반드시 선택합니다.</p>
    <div class="tour-rules">
      <strong>운영 규칙</strong> ${tourTip("투어 상품 정책서 §3.1")}<br>
      · <strong>이름·순서는 자유롭게 수정</strong>할 수 있습니다. 예약·상품 연결에 영향이 없습니다.<br>
      · <strong>미노출</strong>로 바꾸면 하위 상품이 모두 <strong>강제 미노출(🔒)</strong>됩니다. 다시 <strong>노출</strong>하면 상품은 각자의 노출 설정대로 돌아옵니다.<br>
      · <strong>상품이 연결된 카테고리는 삭제할 수 없습니다.</strong> [이동 후 삭제]로 상품을 다른 카테고리로 옮긴 뒤 삭제합니다. 상품은 항상 카테고리를 가져야 합니다.
    </div>
    <div class="card" style="margin-top:12px">
      <div class="toolbar" style="justify-content:space-between">
        <span style="color:var(--muted);font-size:13px">카테고리 ${cats.length}개 · 저장소 <code>${STORAGE_TOUR_CATEGORIES}</code></span>
        <button type="button" class="btn btn-primary js-tcat-add">+ 카테고리 등록</button>
      </div>
      <table class="room-list-table"><thead><tr><th>카테고리명 (EN · ZH)</th><th>순서</th><th>연결 상품</th><th>노출 ${tourTip("미노출 시 하위 상품 전체가 프런트에서 숨겨집니다(강제 미노출 🔒). 상품 각자의 노출 설정은 바뀌지 않습니다.")}</th><th></th></tr></thead><tbody>${rows}</tbody></table>
    </div>`;

  main.querySelector(".js-tcat-add")?.addEventListener("click", () => openTourCatModal(main, null));
  main.querySelectorAll(".js-tcat-edit").forEach((b) => b.addEventListener("click", () => openTourCatModal(main, b.getAttribute("data-id"))));
  main.querySelectorAll(".js-tcat-vis").forEach((b) => b.addEventListener("click", () => {
    const list = loadTourCategories(); const c = list.find((x) => x.id === b.getAttribute("data-id")); if (!c) return;
    const n = loadTourProducts().filter((p) => p.category_id === c.id).length;
    const toOff = c.visibility !== "N";
    const msg = toOff
      ? `[${c.name_en}] 카테고리를 미노출할까요?\n하위 상품 ${n}개가 프런트에서 모두 숨겨집니다(강제 미노출 🔒).\n상품 각자의 노출 설정은 바뀌지 않습니다.`
      : `[${c.name_en}] 카테고리를 노출할까요?\n하위 상품 ${n}개는 각자의 노출 설정대로 다시 보입니다.`;
    if (!confirm(msg)) return;
    c.visibility = toOff ? "N" : "Y"; c.updated = new Date().toISOString(); saveTourCategories(list); renderTourCategories(main);
  }));
  main.querySelectorAll(".js-tcat-del").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id"); const c = loadTourCategories().find((x) => x.id === id); if (!c) return;
    if (loadTourProducts().some((p) => p.category_id === id)) { alert("연결된 상품이 있어 삭제할 수 없습니다."); return; }
    if (!confirm(`[${c.name_en}] 카테고리를 삭제할까요?\n연결된 상품이 없어 안전하게 삭제됩니다.`)) return;
    saveTourCategories(loadTourCategories().filter((x) => x.id !== id)); renderTourCategories(main);
  }));
  main.querySelectorAll(".js-tcat-move").forEach((b) => b.addEventListener("click", () => openTourCatMoveModal(main, b.getAttribute("data-id"))));
}

function openTourCatModal(main, id) {
  const list = loadTourCategories();
  const c = id ? list.find((x) => x.id === id) : null;
  const nextOrder = list.reduce((m, x) => Math.max(m, x.order || 0), 0) + 1;
  tourModal(c ? "카테고리 수정" : "카테고리 등록", `
    <label class="tour-lbl">카테고리명 (EN) <span class="tour-req">*</span><input class="tour-in" id="tc_en" value="${escapeAttr(c?.name_en || "")}" placeholder="e.g. Ski"></label>
    <label class="tour-lbl" style="margin-top:10px">카테고리명 (ZH) <span style="color:var(--muted)">선택 · 비우면 EN 표시</span><input class="tour-in" id="tc_zh" value="${escapeAttr(c?.name_zh || "")}"></label>
    <div class="tour-grid2" style="margin-top:10px">
      <label class="tour-lbl">표시 순서<input class="tour-in" id="tc_order" type="number" min="1" value="${c?.order || nextOrder}"></label>
      <label class="tour-lbl">노출<select class="tour-in" id="tc_vis"><option value="Y" ${c?.visibility !== "N" ? "selected" : ""}>노출</option><option value="N" ${c?.visibility === "N" ? "selected" : ""}>미노출</option></select></label>
    </div>
    <p id="tc_err" class="tour-err"></p>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px"><button type="button" class="btn btn-ghost" id="tc_cancel">취소</button><button type="button" class="btn btn-primary" id="tc_save">저장</button></div>`,
  (dim, close) => {
    dim.querySelector("#tc_cancel").addEventListener("click", close);
    dim.querySelector("#tc_save").addEventListener("click", () => {
      const en = dim.querySelector("#tc_en").value.trim();
      if (!en) { dim.querySelector("#tc_err").textContent = "카테고리명(EN)은 필수입니다."; return; }
      const all = loadTourCategories(); const now = new Date().toISOString();
      const payload = { name_en: en, name_zh: dim.querySelector("#tc_zh").value.trim(), order: Math.max(1, parseInt(dim.querySelector("#tc_order").value, 10) || 1), visibility: dim.querySelector("#tc_vis").value, updated: now };
      if (c) Object.assign(all.find((x) => x.id === c.id), payload); else all.push({ id: "tcatu_" + uid(), ...payload });
      saveTourCategories(all); close(); renderTourCategories(main);
    });
  });
}

function openTourCatMoveModal(main, id) {
  const cats = loadTourCategories(); const src = cats.find((x) => x.id === id); if (!src) return;
  const prods = loadTourProducts().filter((p) => p.category_id === id);
  const targets = cats.filter((x) => x.id !== id).sort(tourByOrder);
  if (!targets.length) { alert("옮길 다른 카테고리가 없습니다. 먼저 카테고리를 하나 더 등록하세요."); return; }
  tourModal("이동 후 삭제", `
    <p style="font-size:13px;line-height:1.7;margin:0 0 10px"><strong>[${escapeHtml(src.name_en)}]</strong>에 연결된 상품 <strong>${prods.length}개</strong>를 아래 카테고리로 옮긴 뒤, 이 카테고리를 삭제합니다.</p>
    <ul style="font-size:12px;color:var(--muted);margin:0 0 12px;padding-left:18px">${prods.map((p) => `<li>${escapeHtml(p.code || "")} ${escapeHtml(p.name_en)}</li>`).join("")}</ul>
    <label class="tour-lbl">옮길 카테고리 <span class="tour-req">*</span><select class="tour-in" id="tm_target"><option value="">선택</option>${targets.map((t) => `<option value="${escapeAttr(t.id)}">${escapeHtml(t.name_en)}${t.visibility === "N" ? " (미노출)" : ""}</option>`).join("")}</select></label>
    <div class="tour-hint">옮겨도 예약에는 영향이 없습니다(예약은 상품을 참조). 옮길 카테고리가 미노출이면 상품도 강제 미노출됩니다.</div>
    <p id="tm_err" class="tour-err"></p>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px"><button type="button" class="btn btn-ghost" id="tm_cancel">취소</button><button type="button" class="btn btn-primary" id="tm_go" style="background:#dc2626;border-color:#dc2626">이동하고 삭제</button></div>`,
  (dim, close) => {
    dim.querySelector("#tm_cancel").addEventListener("click", close);
    dim.querySelector("#tm_go").addEventListener("click", () => {
      const to = dim.querySelector("#tm_target").value;
      if (!to) { dim.querySelector("#tm_err").textContent = "옮길 카테고리를 선택하세요."; return; }
      const all = loadTourProducts(); const now = new Date().toISOString();
      all.forEach((p) => { if (p.category_id === id) { p.category_id = to; p.updated_at = now; } });
      saveTourProducts(all);
      saveTourCategories(loadTourCategories().filter((x) => x.id !== id));
      close(); alert(`상품 ${prods.length}개를 옮기고 카테고리를 삭제했습니다.`); renderTourCategories(main);
    });
  }, 480);
}

/* ═══════════════ S19-A 투어 상품 목록 ═══════════════ */
const uiTour = { filterCat: "" };
function renderTourProductList(main) {
  ensureTourStores();
  const cats = loadTourCategories().slice().sort(tourByOrder);
  const catName = (id) => { const c = cats.find((x) => x.id === id); return c ? c.name_en : "(카테고리 없음)"; };
  let prods = loadTourProducts().slice().sort((a, b) => (b.updated_at || "").localeCompare(a.updated_at || ""));
  if (uiTour.filterCat) prods = prods.filter((p) => p.category_id === uiTour.filterCat);

  const cards = prods.map((p) => {
    const catOn = tourCategoryVisible(p.category_id);
    const shown = catOn && p.visibility !== "N";
    const from = tourProductFromPrice(p);
    const orders = tourProductOrderCount(p.id);
    const thumb = p.images?.pc?.[0]?.data_url; // 대표 이미지 = PC 1번
    const optRows = (p.options || []).slice().sort(tourByOrder).map((o, i) => {
      const t = tourOptionTimes(p, o);
      const qtys = (o.qty_types || []).map((q) => `${escapeHtml(q.name_en || "-")} <strong>${tourWon(tourSellPrice(q.base_price, o.margin?.type, o.margin?.value))}</strong>`).join("<br>");
      return `<tr class="${o.visibility === "N" ? "tour-row-off" : ""}">
        <td><span class="tour-opt-letter">${String.fromCharCode(65 + i)}</span> ${escapeHtml(o.name_en || "-")}</td>
        <td style="white-space:nowrap">${escapeHtml(tourRangeText(t))}</td>
        <td style="white-space:nowrap">최소 ${o.min_pax || 1}${o.min_pax == 1 ? " <span style=\"color:var(--muted)\">(조건 없음)</span>" : ""} · 최대 ${o.max_pax === "" || o.max_pax == null ? "무제한" : o.max_pax}</td>
        <td>${qtys || "-"}</td>
        <td style="white-space:nowrap">출발 ${(o.itin?.departures || []).length} · 프로그램 ${(o.itin?.programs || []).length}</td>
        <td><span class="badge ${o.visibility === "N" ? "off" : "on"}">${o.visibility === "N" ? "미노출" : "노출"}</span></td>
      </tr>`;
    }).join("");
    const delBtn = orders
      ? `<span title="예약 ${orders}건(취소·이관 포함)이 있어 삭제할 수 없습니다. 판매를 멈추려면 미노출로 바꾸세요."><button type="button" class="btn btn-ghost" disabled>삭제</button></span>`
      : `<button type="button" class="btn btn-ghost js-tpr-del" data-id="${escapeAttr(p.id)}" style="color:#dc2626;border-color:#dc2626">삭제</button>`;
    const visBtn = catOn
      ? `<button type="button" class="btn btn-ghost js-tpr-vis" data-id="${escapeAttr(p.id)}">${p.visibility === "N" ? "노출" : "미노출"}</button>`
      : `<span title="카테고리가 미노출이라 제어할 수 없습니다. 카테고리를 노출하면 이 상품의 설정대로 돌아옵니다."><button type="button" class="btn btn-ghost" disabled>${p.visibility === "N" ? "노출" : "미노출"}</button></span>`;
    return `<div class="tk-card ${shown ? "" : "is-off"}">
      <div class="tk-card-head">
        ${thumb ? `<img src="${escapeAttr(thumb)}" alt="" style="width:52px;height:34px;object-fit:cover;border-radius:4px;flex-shrink:0">` : ""}
        <span class="tk-code tk-code-prod">${escapeHtml(p.code || "-")}</span>
        <span class="tk-head-title">${escapeHtml(p.name_en)}<span class="tour-sub">${escapeHtml(catName(p.category_id))} · 무료취소 ${escapeHtml(tourFreeCancelLabel(p.free_cancel))} · From <strong>${tourWon(from)}</strong></span></span>
        <span class="tk-head-actions">
          ${catOn ? `<span class="badge ${shown ? "on" : "off"}">${shown ? "노출중" : "미노출"}</span>` : `<span class="badge off">강제 미노출 🔒</span>`}
          ${visBtn}
          <button type="button" class="btn btn-ghost js-tpr-edit" data-id="${escapeAttr(p.id)}">수정</button>
          <button type="button" class="btn btn-ghost js-tpr-rates" data-id="${escapeAttr(p.id)}">날짜별 요금</button>
          ${delBtn}
        </span>
      </div>
      <div class="tk-lv-scroll"><table class="tk-lv-table"><thead><tr><th style="min-width:260px">옵션</th><th style="width:120px">출발~종료</th><th style="width:200px">인원</th><th style="width:210px">수량유형 · 판매가</th><th style="width:130px">일정표</th><th style="width:70px">노출</th></tr></thead><tbody>${optRows || `<tr><td colspan="6" class="muted">옵션이 없습니다.</td></tr>`}</tbody></table></div>
    </div>`;
  }).join("");

  main.innerHTML = `
    <h2 class="page-title">투어 상품 <span style="font-size:12px;font-weight:400;color:#888">— S19-A · 투어관리</span></h2>
    <p class="page-desc">카드 = 상품, 카드 안 행 = 옵션. 가격은 <strong>수량유형</strong>에 붙으며, 판매가는 <strong>입금가(원가) ÷ (1 − 마진율)</strong>을 10원 단위로 올려 자동 계산됩니다. <strong>From</strong> 가격 = 노출 중인 옵션의 전 수량유형 중 최저 판매가. 특정 날짜만 다른 요금은 <strong>[날짜별 요금]</strong>에서 덮어씁니다.</p>
    <div class="card">
      <div class="toolbar" style="justify-content:space-between">
        <span style="display:flex;align-items:center;gap:8px"><span style="font-size:13px;color:var(--muted)">카테고리</span>
          <select class="tour-in js-tpr-filter" style="width:auto"><option value="">전체</option>${cats.map((c) => `<option value="${escapeAttr(c.id)}" ${uiTour.filterCat === c.id ? "selected" : ""}>${escapeHtml(c.name_en)}</option>`).join("")}</select>
          <span style="color:var(--muted);font-size:13px">${prods.length}개 상품</span></span>
        <button type="button" class="btn btn-primary js-tpr-new">+ 상품 등록</button>
      </div>
      ${cards || `<div class="tk-cat-empty">상품이 없습니다.</div>`}
    </div>`;

  main.querySelector(".js-tpr-filter")?.addEventListener("change", (e) => { uiTour.filterCat = e.target.value; renderTourProductList(main); });
  main.querySelector(".js-tpr-new")?.addEventListener("click", () => {
    if (!loadTourCategories().length) { alert("먼저 카테고리를 등록하세요. (투어관리 > 카테고리 관리)"); navigate("tour-categories"); return; }
    navigate("tour-products/new");
  });
  main.querySelectorAll(".js-tpr-edit").forEach((b) => b.addEventListener("click", () => navigate("tour-products/edit/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-tpr-rates").forEach((b) => b.addEventListener("click", () => navigate("tour-rates/" + b.getAttribute("data-id"))));
  main.querySelectorAll(".js-tpr-vis").forEach((b) => b.addEventListener("click", () => {
    const all = loadTourProducts(); const p = all.find((x) => x.id === b.getAttribute("data-id")); if (!p) return;
    p.visibility = p.visibility === "N" ? "Y" : "N"; p.updated_at = new Date().toISOString(); saveTourProducts(all); renderTourProductList(main);
  }));
  main.querySelectorAll(".js-tpr-del").forEach((b) => b.addEventListener("click", () => {
    const id = b.getAttribute("data-id"); const p = loadTourProducts().find((x) => x.id === id); if (!p) return;
    if (tourProductOrderCount(id)) { alert("예약이 있어 삭제할 수 없습니다."); return; }
    if (!confirm(`[${p.name_en}] 상품을 삭제할까요?\n예약이 없어 삭제할 수 있습니다. 되돌릴 수 없습니다.`)) return;
    saveTourProducts(loadTourProducts().filter((x) => x.id !== id)); renderTourProductList(main);
  }));
}

/* ═══════════════ S19-B 투어 상품 등록/수정 (탭 5) ═══════════════ */
function tourBlankQty() { return { id: "tqtyu_" + uid(), name_en: "", name_zh: "", base_price: "" }; }
function tourBlankOption(order) {
  return { id: "toptu_" + uid(), order: order || 1, name_en: "", name_zh: "", visibility: "Y",
    min_pax: 1, max_pax: "", margin: { type: "rate", value: 18 },
    dates: { weekdays: [0, 1, 2, 3, 4, 5, 6], from: "", to: "", add: [], exclude: [] },
    itin: tourBlankItin(), included: [], excluded: [], qty_types: [tourBlankQty()] };
}
function tourBlankProduct() {
  return { id: null, code: "", category_id: "", name_en: "", name_zh: "",
    tour_type: "JOIN", meeting_type: "MEETING_POINT", guide_langs: ["EN"], free_cancel: { unit: "DAY", value: TOUR_FREE_CANCEL_DEF },
    visibility: "Y", sale_start_date: "", sale_end_date: "", days: 1,
    images: { pc: [], mo: [] },
    options: [tourBlankOption(1)],
    content: { overview_en: "", overview_zh: "", story_en: "", story_zh: "", guide_en: "", guide_zh: "", policy_en: "", policy_zh: "" } };
}

function renderTourProductForm(main, id, initTab) {
  ensureTourStores();
  const editing = id ? loadTourProducts().find((x) => x.id === id) : null;
  if (id && !editing) { main.innerHTML = `<div class="card"><div class="empty">상품을 찾을 수 없습니다.</div></div>`; return; }
  const st = editing ? tourClone(editing) : tourBlankProduct();
  // open/itinOpen = 펼친 옵션 번호(-1 = 모두 접힘, 진입 시 기본) · cal = 옵션별 달력 표시 월
  const ui = { tab: initTab || "basic", open: -1, itinOpen: -1, cal: {}, paxCustom: {}, errors: [] };
  // 리치 에디터: 렌더 때 id → 저장 경로를 등록하고, 구조 변경·탭 이동 전에 captureRich()로 st에 반영
  let richMap = {};
  const rich = (rid, path, minH) => { richMap[rid] = path; return richEditorHtml(rid, tourGet(st, path) || "", { minHeight: minH || 120 }); };
  const captureRich = () => Object.keys(richMap).forEach((rid) => { if (main.querySelector("#" + rid)) tourSet(st, richMap[rid], readRichEditor(main, rid)); });
  const act = (fn) => { captureRich(); fn(); render(); };
  const L = (oi) => String.fromCharCode(65 + oi);

  const inp = (path, o = {}) => {
    const v = tourGet(st, path);
    return `<input class="tour-in" type="${o.type || "text"}" data-b="${path}" ${o.num ? "data-num" : ""} ${o.rr ? "data-rr" : ""} value="${escapeAttr(v == null ? "" : v)}" ${o.ph ? `placeholder="${escapeAttr(o.ph)}"` : ""} ${o.min != null ? `min="${o.min}"` : ""} ${o.max != null ? `max="${o.max}"` : ""} ${o.ro ? "readonly" : ""}>`;
  };
  const ta = (path, rows, ph) => `<textarea class="tour-in" data-b="${path}" rows="${rows || 3}" ${ph ? `placeholder="${escapeAttr(ph)}"` : ""}>${escapeHtml(tourGet(st, path) || "")}</textarea>`;
  const req = `<span class="tour-req">*</span>`;
  const opt = `<span style="color:var(--muted);font-weight:400">선택</span>`;
  const hint = (t) => `<div class="tour-hint">${t}</div>`;

  function sellCell(oi, qi) {
    const o = st.options[oi]; const q = o.qty_types[qi];
    const s = tourSellPrice(q.base_price, o.margin?.type, o.margin?.value);
    return s == null ? `<span style="color:#d33">마진율 확인</span>` : `<strong>${s.toLocaleString()}원</strong>`;
  }
  /** 마진금액 = 판매가 − 입금가 (마진율이면 판매가 = ceil(입금가 ÷ (1 − 마진율) ÷ 10) × 10 적용 결과) */
  function profitCell(oi, qi) {
    const o = st.options[oi]; const q = o.qty_types[qi];
    const s = tourSellPrice(q.base_price, o.margin?.type, o.margin?.value);
    if (s == null) return `<span style="color:#9ca3af">-</span>`;
    const pr = s - (Math.max(0, parseInt(String(q.base_price ?? "").replace(/[^\d]/g, ""), 10) || 0));
    return `<strong style="color:${pr < 0 ? "#dc2626" : "#15803d"}">${pr.toLocaleString()}원</strong>`;
  }
  /** 최소·최대인원 셀렉트 — 1~30 + 직접 입력(숫자만). 최대인원은 '무제한'(빈값) 포함 */
  const PAX_MAX_SEL = 30;
  const paxSel = (oi, key) => {
    const v = st.options[oi][key]; const isMax = key === "max_pax"; const empty = v === "" || v == null;
    const custom = !!ui.paxCustom[`${oi}.${key}`] || (!empty && !(Number(v) >= 1 && Number(v) <= PAX_MAX_SEL && Number.isInteger(Number(v))));
    const cur = custom ? "CUSTOM" : empty ? "" : String(Number(v));
    const opts = (isMax ? `<option value="" ${cur === "" ? "selected" : ""}>무제한</option>` : (empty && !custom ? `<option value="" selected>선택</option>` : ""))
      + Array.from({ length: PAX_MAX_SEL }, (_, k) => k + 1).map((n) => `<option value="${n}" ${cur === String(n) ? "selected" : ""}>${n}명${!isMax && n === 1 ? " (조건 없음)" : ""}</option>`).join("")
      + `<option value="CUSTOM" ${custom ? "selected" : ""}>직접 입력</option>`;
    return `<div style="display:flex;gap:6px;margin-top:4px"><select class="tour-in js-tpax" data-o="${oi}" data-k="${key}" style="margin-top:0">${opts}</select>${custom ? `<input class="tour-in js-tpax-in" data-o="${oi}" data-k="${key}" type="text" inputmode="numeric" value="${escapeAttr(empty ? "" : v)}" placeholder="숫자만" style="max-width:120px;margin-top:0">` : ""}</div>`;
  };
  function refreshSells() {
    main.querySelectorAll("[data-profit]").forEach((el) => { const [oi, qi] = el.getAttribute("data-profit").split("-").map(Number); if (st.options[oi] && st.options[oi].qty_types[qi]) el.innerHTML = profitCell(oi, qi); });
    main.querySelectorAll("[data-sell]").forEach((el) => { const [oi, qi] = el.getAttribute("data-sell").split("-").map(Number); if (st.options[oi] && st.options[oi].qty_types[qi]) el.innerHTML = sellCell(oi, qi); });
    main.querySelectorAll("[data-optfrom]").forEach((el) => { const o = st.options[Number(el.getAttribute("data-optfrom"))]; const v = o ? tourOptionSells(o) : []; el.textContent = v.length ? `최저 ${Math.min(...v).toLocaleString()}원` : ""; });
  }
  const rowBtns = (path, i, n, minKeep) => `<span style="white-space:nowrap"><button type="button" class="btn btn-ghost js-trow-up" data-p="${path}" data-i="${i}" ${i === 0 ? "disabled" : ""}>▲</button> <button type="button" class="btn btn-ghost js-trow-down" data-p="${path}" data-i="${i}" ${i === n - 1 ? "disabled" : ""}>▼</button> <button type="button" class="btn btn-ghost js-trow-del" data-p="${path}" data-i="${i}" ${n <= (minKeep || 0) ? `disabled title="최소 ${minKeep}개가 필요합니다"` : ""}>삭제</button></span>`;

  /* ── 탭1 기본정보 ── */
  function tabBasic() {
    const cats = loadTourCategories().slice().sort(tourByOrder);
    const imgSlot = (key, label, multi, sz) => {
      const arr = st.images[key] || [];
      const thumbs = arr.length ? arr.map((m, i) => `<div class="tour-imgbox"><img src="${escapeAttr(m.data_url)}" alt="">${i === 0 ? `<span class="tour-img-main">대표</span>` : `<button type="button" class="tour-img-tomain js-timg-main" data-k="${key}" data-i="${i}">대표로</button>`}<button type="button" class="image-meta-delete js-timg-del" data-k="${key}" data-i="${i}">×</button></div>`).join("") : `<div class="tour-hint" style="margin:0">이미지 없음</div>`;
      return `<div class="tour-imgslot"><div style="font-size:13px;font-weight:600;margin-bottom:6px">${label} ${multi ? opt : req} <span style="color:var(--muted);font-weight:400;font-size:11px">${sz}</span></div><div class="tour-imgrow">${thumbs}</div><input type="file" accept="image/*" ${multi ? "multiple" : ""} data-img="${key}" style="margin-top:6px;font-size:12px"></div>`;
    };
    const fc = (st.free_cancel = tourFcToDays(st.free_cancel));
    return `
      <div class="card"><h3 style="margin-top:0">① 상품 기본</h3>
        <div class="tour-grid2">
          <label class="tour-lbl">상품명 (EN) ${req}${inp("name_en", { ph: "e.g. High1 Resort Ski Day Tour (from Seoul)" })}</label>
          <label class="tour-lbl">상품명 (ZH) ${opt}${inp("name_zh")}${hint("비우면 프런트 중국어 화면에 EN 표시")}</label>
          <label class="tour-lbl">카테고리 ${req}<select class="tour-in" data-b="category_id"><option value="">선택</option>${cats.map((c) => `<option value="${escapeAttr(c.id)}" ${st.category_id === c.id ? "selected" : ""}>${escapeHtml(c.name_en)}${c.visibility === "N" ? " (미노출)" : ""}</option>`).join("")}</select>${hint("카테고리가 미노출이면 이 상품도 강제 미노출됩니다.")}</label>
          <label class="tour-lbl">노출<select class="tour-in" data-b="visibility"><option value="Y" ${st.visibility !== "N" ? "selected" : ""}>노출</option><option value="N" ${st.visibility === "N" ? "selected" : ""}>미노출</option></select></label>
          <label class="tour-lbl">판매 시작일 ${opt}${inp("sale_start_date", { type: "date" })}${hint("비우면 저장 즉시 판매")}</label>
          <label class="tour-lbl">판매 종료일 ${opt}${inp("sale_end_date", { type: "date" })}${hint("지나면 프런트 자동 미노출")}</label>
        </div>
      </div>
      <div class="card"><h3 style="margin-top:0">② 투어 형태 · 미팅 · 가이드</h3>
        <div class="tour-grid3">
          <label class="tour-lbl">투어 형태 ${req} ${tourTip("코드값으로 저장되고, 프런트 EN/ZH 문구는 글로서리에서 자동으로 붙습니다.")}<select class="tour-in" data-b="tour_type" data-rr>${TOUR_TYPES.map((t) => `<option value="${t.code}" ${st.tour_type === t.code ? "selected" : ""}>${t.ko} · ${t.en}</option>`).join("")}</select>${hint(st.tour_type === "PRIVATE" ? "프런트 상단 배지 · 프라이빗 = 탭3 출발지에서 <b>고객 지정</b>(픽업 가능 시간) 사용 가능" : "프런트 상단 배지")}</label>
          <label class="tour-lbl">미팅 방식 ${req} ${tourTip("투어 형태에 따라 자동으로 정해집니다. 조인 = 지정장소 미팅(탭3 출발지 중 고객이 1곳 선택) / 프라이빗 = 고객 지정 장소(탭3 출발지 유형 '고객 지정' — 고객이 픽업 시간·장소를 직접 입력).")}<select class="tour-in" data-b="meeting_type" disabled title="투어 형태에 따라 자동으로 정해집니다">${TOUR_MEETING.map((t) => `<option value="${t.code}" ${st.meeting_type === t.code ? "selected" : ""} ${t.disabled ? "disabled" : ""}>${t.ko} · ${t.en}${t.disabled ? " (준비중)" : ""}</option>`).join("")}</select>${hint("투어 형태로 자동 결정 · 프런트 상단 배지")}</label>
          <div class="tour-lbl">가이드 언어 ${req} ${tourTip("가이드가 구사할 수 있는 언어만 선택합니다. 고객은 예약할 때 이 중 선호 언어 1개를 고릅니다.")}
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">${TOUR_GUIDE_LANGS.map((l) => `<label style="font-size:13px"><input type="checkbox" class="js-tlang" value="${l.code}" ${st.guide_langs.includes(l.code) ? "checked" : ""}> ${l.ko}</label>`).join("")}</div>${hint("프런트 상단 배지 + 예약 화면 '선호 언어' 선택지")}</div>
        </div>
      </div>
      <div class="card"><h3 style="margin-top:0">③ 취소 기준</h3>
        <div class="tour-rules">예약은 <strong>결제 즉시 확정</strong>됩니다('확정 대기' 상태 없음). 특이사항이 생기면 관리자가 고객과 직접 해결합니다.</div>
        <div class="tour-grid3" style="margin-top:12px">
          <label class="tour-lbl">무료취소 기준 ${req} ${tourTip("이용일 N일 전으로 정합니다(1~31일). 기준 시각은 이용일 00:00입니다(옵션 출발 시각과 무관). 고객 변심 취소는 마감 전까지 전액 환불, 이후 환불 불가. 관리자 취소(운영 불가·기타 당사 귀책)는 시점과 무관하게 전액 환불합니다.")}
            <select class="tour-in" data-b="free_cancel.value" data-num data-rr>${TOUR_FREE_CANCEL_DAYS.map((v) => `<option value="${v}" ${Number(fc.value) === v ? "selected" : ""}>이용일 ${v}일 전</option>`).join("")}</select></label>
          <div class="tour-hint" style="align-self:end;grid-column:span 2">고객 변심 취소 무료 마감 → <strong>${tourFreeCancelLabel(fc)}</strong></div>
        </div>
        ${hint("예) 2일 → 이용일 2일 전 00:00까지 무료 취소(12/05 이용이면 12/03 00:00까지). 이 시각은 고객 셀프 수정 마감(§9.7)과도 같습니다.")}
      </div>
      <div class="card"><h3 style="margin-top:0">④ 이미지 <span class="badge">스토리지 업로드 후 URL 저장</span></h3>
        ${hint("PC용 · 모바일용 상세 이미지를 각각 최대 10장 올립니다. <b>1번 이미지 = 대표 이미지</b>로 상세 상단에 먼저 보이고, 예약 요약·마이페이지 썸네일로도 쓰입니다(가운데 기준으로 잘림). [대표로]로 순서를 바꿀 수 있습니다.")}
        <div class="tour-grid2">${imgSlot("pc", "PC 상세 이미지", false, "가로형 · 1600×600 권장 · 최대 10장")}${imgSlot("mo", "모바일 상세 이미지", false, "세로형 · 750×900 권장 · 최대 10장")}</div>
        <button type="button" class="btn btn-ghost js-tdemo-img" style="margin-top:10px">데모 이미지로 빈 칸 채우기</button><span class="tour-hint" style="display:inline;margin-left:8px">프로토타입 확인용 — 실제 운영에서는 사용하지 않습니다.</span>
      </div>`;
  }

  /* ── 탭2 옵션·가격 ── */
  function calHtml(oi) {
    const o = st.options[oi]; const d = o.dates;
    const ym = ui.cal[oi] || (d.from || tourYmd(new Date())).slice(0, 7);
    const [y, m] = ym.split("-").map(Number);
    const first = new Date(y, m - 1, 1).getDay(), last = new Date(y, m, 0).getDate();
    let cells = TOUR_WEEKDAYS.map((w) => `<span class="tour-cal-wd">${w}</span>`).join("");
    for (let i = 0; i < first; i++) cells += "<span></span>";
    for (let day = 1; day <= last; day++) {
      const ds = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cls = d.exclude.includes(ds) ? "x" : d.add.includes(ds) ? "add" : tourIsBaseDate(o, ds) ? "on" : "";
      const tip = { x: "제외됨 — 누르면 해제", add: "추가됨 — 누르면 해제", on: "판매일 — 누르면 제외" }[cls] || "판매일 아님 — 누르면 추가";
      cells += `<button type="button" class="tour-cal-d ${cls} js-tcal-d" data-o="${oi}" data-d="${ds}" title="${tip}">${day}</button>`;
    }
    const chips = (key, label, cls) => d[key].length
      ? `<div class="tour-chips"><strong>${label} ${d[key].length}</strong>${d[key].slice().sort().map((x) => `<span class="tour-chip ${cls}">${x}<button type="button" class="js-tcal-rm" data-o="${oi}" data-k="${key}" data-d="${x}" title="해제">×</button></span>`).join("")}</div>` : "";
    return `<div class="tour-cal-wrap">
        <div class="tour-cal"><div class="tour-cal-nav"><button type="button" class="btn btn-ghost js-tcal-nav" data-o="${oi}" data-m="-1">‹</button><strong>${y}년 ${m}월</strong><button type="button" class="btn btn-ghost js-tcal-nav" data-o="${oi}" data-m="1">›</button></div>
          <div class="tour-cal-grid">${cells}</div></div>
        <div class="tour-cal-side">
          <div class="tour-cal-legend"><span><i style="background:#dbeafe"></i>판매일(요일+기간)</span><span><i style="background:#16a34a"></i>추가</span><span><i style="background:#fee2e2"></i>제외</span></div>
          ${hint("판매일(파랑)을 누르면 <strong>제외</strong>, 판매일이 아닌 날을 누르면 <strong>추가</strong>됩니다. 다시 누르면 해제됩니다. 여러 날짜를 계속 눌러 고르면 됩니다.")}
          ${chips("add", "추가", "add")}${chips("exclude", "제외", "x")}
        </div></div>`;
  }
  function tabOption() {
    const opts = st.options;
    const body = opts.map((o, oi) => {
      const open = ui.open === oi;
      const t = tourOptionTimes(st, o);
      const orders = st.id ? tourOptionOrderCount(st.id, o.id) : 0;
      const days = tourCountDates(o);
      const sells = tourOptionSells(o);
      const head = `<div class="tour-opt-head js-topt-toggle" data-i="${oi}">
          <span class="tour-opt-letter">${L(oi)}</span>
          <strong style="flex:1">${escapeHtml(o.name_en || "(옵션명 미입력)")}</strong>
          <span class="tour-hint" style="margin:0">${escapeHtml(tourRangeText(t))}</span>
          <span class="tour-hint" style="margin:0" data-optfrom="${oi}">${sells.length ? `최저 ${Math.min(...sells).toLocaleString()}원` : ""}</span>
          <span class="badge ${o.visibility === "N" ? "off" : "on"}">${o.visibility === "N" ? "미노출" : "노출"}</span>
          <span style="color:var(--muted)">${open ? "▲" : "▼"}</span></div>`;
      if (!open) return `<div class="tour-opt">${head}</div>`;
      const qRows = o.qty_types.map((q, qi) => {
        const qo = st.id ? tourQtyOrderCount(st.id, o.id, q.id) : 0;
        const del = qo ? `<span title="예약 ${qo}건이 이 수량유형을 사용해 삭제할 수 없습니다. 이름·입금가는 수정할 수 있습니다."><button type="button" class="btn btn-ghost" disabled>삭제</button></span>`
          : `<button type="button" class="btn btn-ghost js-tq-del" data-o="${oi}" data-q="${qi}" ${o.qty_types.length <= 1 ? "disabled title=\"수량유형은 최소 1개가 필요합니다\"" : ""}>삭제</button>`;
        return `<tr><td>${inp(`options.${oi}.qty_types.${qi}.name_en`, { ph: "e.g. Round-trip" })}</td><td>${inp(`options.${oi}.qty_types.${qi}.name_zh`, { ph: "선택" })}</td><td>${inp(`options.${oi}.qty_types.${qi}.base_price`, { type: "number", num: true, min: 0, ph: "원가" })}</td><td data-profit="${oi}-${qi}" style="white-space:nowrap">${profitCell(oi, qi)}</td><td data-sell="${oi}-${qi}" style="white-space:nowrap">${sellCell(oi, qi)}</td><td>${del}</td></tr>`;
      }).join("");
      const optDel = orders ? `<span title="예약 ${orders}건(취소·이관 포함)이 있어 삭제할 수 없습니다. 판매를 멈추려면 옵션을 미노출로 바꾸세요."><button type="button" class="btn btn-ghost" disabled>옵션 삭제</button></span>`
        : `<button type="button" class="btn btn-ghost js-topt-del" data-i="${oi}" style="color:#dc2626;border-color:#dc2626" ${opts.length <= 1 ? "disabled title=\"옵션은 최소 1개가 필요합니다\"" : ""}>옵션 삭제</button>`;
      const minN = Number(o.min_pax) || 1;
      return `<div class="tour-opt">${head}<div class="tour-opt-body">
        <div class="tour-grid2">
          <label class="tour-lbl">옵션명 (EN) ${req}${inp(`options.${oi}.name_en`, { ph: "e.g. Shuttle Bus + Guide" })}</label>
          <label class="tour-lbl">옵션명 (ZH) ${opt}${inp(`options.${oi}.name_zh`)}</label>
        </div>
        <div class="tour-grid3" style="margin-top:12px">
          <label class="tour-lbl">노출<select class="tour-in" data-b="options.${oi}.visibility" data-rr><option value="Y" ${o.visibility !== "N" ? "selected" : ""}>노출</option><option value="N" ${o.visibility === "N" ? "selected" : ""}>미노출</option></select></label>
          <div class="tour-hint" style="align-self:end;grid-column:span 2">프런트 노출 순서는 아래 <strong>▲ 위로 / ▼ 아래로</strong>로 바꿉니다. 출발·종료 시각은 <strong>탭3 일정표 &amp; 포함사항</strong>에서 관리합니다.</div>
        </div>
        <h4 class="tour-h4">인원 ${tourTip("프런트에는 인원 숫자를 표시하지 않습니다. 예약은 결제 즉시 확정됩니다.")}</h4>
        <div class="tour-grid2">
          <div class="tour-lbl">최소인원 ${req} ${tourTip("정보용입니다. 예약을 막지 않고 결제 즉시 확정됩니다. 다른 채널과 함께 조인 행사로 진행하므로 미달이어도 행사는 진행되며, 프런트에 미달 안내나 출발 확정/모집 중 배지를 표시하지 않습니다(PO 2026-10-01).")}${paxSel(oi, "min_pax")}${hint("정보용 — 프런트 노출 없음 · 예약을 막지 않음")}</div>
          <div class="tour-lbl">최대인원 ${opt} ${tourTip("기본은 무제한입니다. 차량을 증차하면 되므로 정원으로 막지 않는 것이 원칙입니다. 숫자를 고르면 날짜마다 그 인원에 도달하는 순간 해당 날짜가 '예약마감'이 됩니다.")}${paxSel(oi, "max_pax")}${hint("무제한 = 정원 없음 · 숫자를 고르면 도달한 날짜는 예약마감. 특정 날짜만 막으려면 [날짜별 요금·현황]에서 미노출로 바꿉니다.")}</div>
        </div>
        <h4 class="tour-h4">예약 가능 날짜 ${req} <span class="tour-hint" style="display:inline;margin-left:6px">판매일 <strong>${days}</strong>일</span></h4>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px">${TOUR_WEEKDAYS.map((w, wi) => `<label style="font-size:13px"><input type="checkbox" class="js-twd" data-o="${oi}" value="${wi}" ${(o.dates.weekdays || []).includes(wi) ? "checked" : ""}> ${w}</label>`).join("")}</div>
        <div class="tour-grid4" style="margin-bottom:10px">
          <label class="tour-lbl">기간 시작 ${req}${inp(`options.${oi}.dates.from`, { type: "date", rr: true })}</label>
          <label class="tour-lbl">기간 종료 ${req}${inp(`options.${oi}.dates.to`, { type: "date", rr: true })}</label>
        </div>
        <div class="tour-lbl" style="margin-bottom:6px">추가 · 제외 날짜 ${opt} ${tourTip("요일+기간으로 정한 판매일에서 예외만 달력으로 고릅니다. 특정 날짜의 미노출·요금 변경은 [날짜별 요금·현황]에서 합니다.")}</div>
        ${calHtml(oi)}
        <h4 class="tour-h4">가격 — 수량유형 ${tourTip("가격은 옵션이 아니라 수량유형(왕복/편도, 대인/소인 등)에 붙습니다. 한 예약에 여러 수량유형을 섞을 수 있습니다.")}</h4>
        <div class="tour-grid3" style="margin-bottom:8px">
          <label class="tour-lbl">마진 유형<select class="tour-in" data-b="options.${oi}.margin.type" data-rr><option value="rate" ${o.margin.type === "rate" ? "selected" : ""}>정률 (%)</option><option value="amount" ${o.margin.type === "amount" ? "selected" : ""}>정액 (원)</option></select></label>
          <label class="tour-lbl">${o.margin.type === "rate" ? "마진율 (%)" : "정액 (원)"} ${req} ${tourTip(o.margin.type === "rate" ? `판매가 = 입금가 ÷ (1 − 마진율), 10원 단위 올림. 예) 입금가 70,000원 · 18% → 85,370원. ${TOUR_MARGIN_RATE_MIN}% ~ ${TOUR_MARGIN_RATE_MAX}% 정수만 입력(99% 상한은 잠정 · 미결 T-09).` : "판매가 = 입금가 + 마진금액")}${inp(`options.${oi}.margin.value`, { type: "number", num: true, min: o.margin.type === "rate" ? TOUR_MARGIN_RATE_MIN : undefined, max: o.margin.type === "rate" ? TOUR_MARGIN_RATE_MAX : undefined })}</label>
          <div class="tour-hint" style="align-self:end">여기서 정한 마진은 옵션 기본값입니다. 날짜별 입금가·마진은 [날짜별 요금·현황](S19-C)에서 따로 바꿀 수 있습니다.</div>
        </div>
        <table class="room-list-table"><thead><tr><th>수량명 (EN) ${req}</th><th>수량명 (ZH)</th><th>입금가 (원가) ${req} ${tourTip("우리가 쓰는 실제 비용(차량·가이드·장비·리프트권 등)의 합입니다. 고객에게 보이지 않습니다.")}</th><th>마진금액 (자동) ${tourTip("마진금액 = 판매가 − 입금가. 마진율이면 판매가 = 입금가 ÷ (1 − 마진율)을 10원 단위로 올린 값이므로, 올림 차액까지 마진금액에 포함됩니다. 예) 입금가 70,000원 · 18% → 판매가 85,370원 · 마진금액 15,370원")}</th><th>판매가 (자동)</th><th style="width:80px"></th></tr></thead><tbody>${qRows}</tbody></table>
        <button type="button" class="btn btn-ghost js-tq-add" data-o="${oi}" style="margin-top:8px">+ 수량유형 추가</button>
        <div style="display:flex;justify-content:space-between;margin-top:14px;padding-top:12px;border-top:1px solid #eee">
          <span><button type="button" class="btn btn-ghost js-topt-up" data-i="${oi}" ${oi === 0 ? "disabled" : ""}>▲ 위로</button> <button type="button" class="btn btn-ghost js-topt-down" data-i="${oi}" ${oi === opts.length - 1 ? "disabled" : ""}>▼ 아래로</button></span>
          ${optDel}
        </div>
      </div></div>`;
    }).join("");
    return `<div class="card"><h3 style="margin-top:0">옵션 · 가격 <span class="badge">옵션 ${opts.length}개</span></h3>
      <p class="page-desc" style="margin-top:0">옵션 = 상품 안의 구성 차이(레슨 포함/미포함 등). 옵션마다 날짜·인원·가격이 다릅니다. 옵션을 누르면 펼쳐집니다.</p>
      ${body}<button type="button" class="btn btn-primary js-topt-add" style="margin-top:4px">+ 옵션 추가</button></div>`;
  }

  /* ── 탭3 일정표 (옵션별) ── */
  function stopEditor(oi, key, label) {
    const base = `options.${oi}.itin.${key}`;
    const list = st.options[oi].itin[key];
    const canCustom = st.tour_type === "PRIVATE"; // 고객 지정은 프라이빗만(출발지·도착지)
    const isDep = key === "departures";
    const rows = list.map((s, i) => { const cu = canCustom && tourStopIsCustom(s); return `<div class="tour-stop ${cu ? "custom" : ""}">
        <div class="tour-stop-head"><span class="tour-stop-tag ${key === "departures" ? "dep" : "arr"}">${label} ${i + 1}${cu ? " · 고객 지정" : ""}</span>${canCustom ? `<select class="tour-in tour-kind" data-b="${base}.${i}.kind" data-rr title="출발지 유형"><option value="" ${cu ? "" : "selected"}>지정 장소 — 우리가 정한 장소</option><option value="CUSTOMER" ${cu ? "selected" : ""}>${isDep ? "고객 지정 — 고객이 출발 시간·장소 입력" : "고객 지정 — 고객이 도착 장소 입력"}</option></select>${tourTip(isDep ? "고객 지정: 고객이 예약할 때 아래 출발 가능 시간 안에서 시간(10분 단위)을 고르고 출발 장소(호텔명·주소)를 직접 입력합니다(1곳). 상세정보는 고객 안내로 보입니다." : "고객 지정: 고객이 예약할 때 도착 장소(호텔명·주소)를 입력합니다([출발 장소와 동일] 기본 체크). 도착 시각은 두지 않습니다(정시 도착 컴플레인 방지 · 사업부). 고객 지정 도착지는 옵션당 1곳만 둡니다.")}` : ""}<span style="flex:1"></span>${rowBtns(base, i, list.length, 1)}</div>
        <div class="tour-grid3" style="grid-template-columns:${cu ? "260px" : "150px"} 1fr 1fr">
          ${cu ? (isDep ? `<div class="tour-lbl">출발 가능 시간 ${req}<div style="display:flex;gap:6px;align-items:center">${inp(`${base}.${i}.time`, { type: "time", rr: true })}<span>~</span>${inp(`${base}.${i}.time_to`, { type: "time", rr: true })}</div></div>` : `<div class="tour-lbl">도착 시각<div class="tour-hint" style="margin-top:10px">없음 — 고객 지정 도착은 시각을 안내하지 않습니다</div></div>`) : `<label class="tour-lbl">${label} 시각 ${req}${inp(`${base}.${i}.time`, { type: "time", rr: true })}</label>`}
          <label class="tour-lbl">${cu ? "표시명" : `${label}지명`} (EN) ${req}${inp(`${base}.${i}.name_en`, { ph: cu ? (isDep ? "e.g. Pickup at your hotel (Seoul)" : "e.g. Drop-off at your chosen location") : "e.g. Hongik Univ. Station Exit 8" })}</label>
          <label class="tour-lbl">${cu ? "표시명" : `${label}지명`} (ZH) ${opt}${inp(`${base}.${i}.name_zh`)}</label>
        </div>
        <div class="tour-grid2" style="margin-top:8px">
          <div><div class="tour-lbl">${cu ? "고객 안내" : "상세정보"} (EN) ${opt}</div>${rich(`tre_${oi}_${key}_${i}_en`, `${base}.${i}.detail_en`, 80)}</div>
          <div><div class="tour-lbl">${cu ? "고객 안내" : "상세정보"} (ZH) ${opt}</div>${rich(`tre_${oi}_${key}_${i}_zh`, `${base}.${i}.detail_zh`, 80)}</div>
        </div>
        ${cu ? `<div class="tour-hint" style="margin-top:6px">${isDep ? "고객이 출발 시간·출발 장소를 직접 입력합니다(지도 링크 없음). 고객 안내에 서비스 가능 지역 · 주의사항을 적어 주세요." : "고객이 도착 장소를 직접 입력합니다(지도 링크 없음 · 도착 시각 없음)."}</div>` : `<label class="tour-lbl" style="margin-top:8px">지도 링크 ${opt}${inp(`${base}.${i}.map_url`, { ph: "https://maps.google.com/…" })}</label>`}
      </div>`; }).join("");
    return `${rows}<button type="button" class="btn btn-ghost js-trow-add" data-p="${base}" data-kind="stop">+ ${label}지 추가</button>`;
  }
  function programEditor(oi) {
    const o = st.options[oi]; const base = `options.${oi}.itin.programs`; const list = o.itin.programs; const t = tourOptionTimes(st, o);
    const rows = list.map((g, i) => {
      const p = `${base}.${i}`; const warn = tourProgramWarn(g, t); const imgs = g.images || [];
      const full = imgs.length >= TOUR_PROGRAM_IMG_MAX;
      return `<div class="tour-stop">
        <div class="tour-stop-head"><span class="tour-stop-tag prg">프로그램 ${i + 1}</span>${warn ? `<span class="tour-warn">주의: ${escapeHtml(warn)}</span>` : ""}<span style="flex:1"></span>${rowBtns(base, i, list.length, 0)}</div>
        <div class="tour-grid3" style="grid-template-columns:150px 150px 1fr">
          <label class="tour-lbl">시작 시각 ${req}${inp(`${p}.time_from`, { type: "time", rr: true })}</label>
          <label class="tour-lbl">종료 시각 ${opt}${inp(`${p}.time_to`, { type: "time", rr: true })}</label>
          <label class="tour-lbl">체류시간 (분) ${opt} ${tourTip("시작·종료 시각을 모두 넣으면 자동으로 계산됩니다. 직접 고칠 수 있지만, 시각을 다시 바꾸면 자동 계산값으로 덮어씁니다.")}${inp(`${p}.stay_min`, { type: "number", num: true, min: 0, rr: true, ph: "자동 계산" })}${hint(g.stay_min !== "" && g.stay_min != null ? `= ${tourFmtMin(g.stay_min)} · 프런트 "${tourFmtMin(g.stay_min)} 체류"` : "시작·종료 입력 시 자동 계산")}</label>
        </div>
        <div class="tour-grid2" style="margin-top:8px">
          <label class="tour-lbl">프로그램명 (EN) ${req}${inp(`${p}.name_en`, { ph: "e.g. High1 Ski Rental Shop" })}</label>
          <label class="tour-lbl">프로그램명 (ZH) ${opt}${inp(`${p}.name_zh`)}</label>
          <label class="tour-lbl">설명 (EN) ${opt}${ta(`${p}.desc_en`, 2)}</label>
          <label class="tour-lbl">설명 (ZH) ${opt}${ta(`${p}.desc_zh`, 2)}</label>
        </div>
        <div class="tour-lbl" style="margin-top:8px">이미지 ${opt} <span style="color:var(--muted);font-weight:400">${imgs.length}/${TOUR_PROGRAM_IMG_MAX}장 · 프런트에서 가로로 넘겨 봄</span></div>
        <div class="tour-imgrow" style="margin-top:6px">${imgs.map((m, k) => `<div class="tour-imgbox"><img src="${escapeAttr(m.data_url)}" alt=""><button type="button" class="image-meta-delete js-tpg-imgdel" data-p="${p}.images" data-i="${k}">×</button></div>`).join("")}</div>
        ${full ? hint(`최대 ${TOUR_PROGRAM_IMG_MAX}장까지 등록했습니다. 바꾸려면 먼저 삭제하세요.`)
          : `<div style="display:flex;gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap"><input type="file" accept="image/*" multiple data-pimg="${p}.images" style="font-size:12px"><div class="tour-paste" tabindex="0" data-pimg="${p}.images">여기를 클릭한 뒤 Ctrl+V로 이미지 붙여넣기</div></div>`}
      </div>`;
    }).join("");
    return `${rows || hint("프로그램이 없습니다. 버스 왕복만 있는 옵션은 비워두어도 됩니다.")}<button type="button" class="btn btn-ghost js-trow-add" data-p="${base}" data-kind="program" style="margin-top:6px">+ 프로그램 추가</button>`;
  }
  function tabItin() {
    const rows = st.options.map((o, oi) => {
      const open = ui.itinOpen === oi; const t = tourOptionTimes(st, o); const it = o.itin;
      const warnN = it.programs.filter((g) => tourProgramWarn(g, t)).length;
      const head = `<div class="tour-opt-head js-titin-toggle" data-i="${oi}">
          <span class="tour-opt-letter">${L(oi)}</span>
          <strong style="flex:1">${escapeHtml(o.name_en || "(옵션명 미입력)")}</strong>
          <span class="tour-hint" style="margin:0">${escapeHtml(tourRangeText(t))} · 출발 ${it.departures.length} · 프로그램 ${it.programs.length} · 도착 ${it.arrivals.length}</span>
          ${warnN ? `<span class="badge warn">주의 ${warnN}</span>` : ""}
          <span style="color:var(--muted)">${open ? "▲" : "▼"}</span></div>`;
      if (!open) return `<div class="tour-opt">${head}</div>`;
      const others = st.options.map((x, k) => ({ x, k })).filter(({ k }) => k !== oi);
      const copy = others.length ? `<div class="tour-copy">다른 옵션 일정 복사 ${tourTip("선택한 옵션의 출발지·프로그램·도착지·포함/불포함·출발 안내를 이 옵션에 그대로 복사합니다(덮어쓰기). 복사한 뒤 이 옵션만 따로 고칠 수 있습니다.")}
          <select class="tour-in" id="tcopy_${oi}">${others.map(({ x, k }) => `<option value="${k}">옵션 ${L(k)} · ${escapeHtml((x.name_en || "").slice(0, 40))}</option>`).join("")}</select>
          <button type="button" class="btn btn-ghost js-tcopy" data-o="${oi}">복사</button></div>` : "";
      return `<div class="tour-opt">${head}<div class="tour-opt-body">
        ${copy}
        <h4 class="tour-h4 first">출발지 ${req} ${tourTip("1곳 이상 필수. 같은 시각에 여러 곳에서 출발할 수 있습니다. 고객은 예약할 때 이 중 1곳을 고릅니다. 가장 이른 시각이 옵션 출발 시각(프런트 '06:40부터')입니다.")}</h4>
        ${stopEditor(oi, "departures", "출발")}
        <div class="tour-notice"><div class="tour-lbl">출발 안내 문구 ${opt}</div>
          <div class="tour-grid2">
            <label class="tour-lbl">EN${ta(`options.${oi}.itin.notice_en`, 2, "e.g. Please arrive at the designated location 10 minutes before departure. No refund for no-shows or late arrivals.")}</label>
            <label class="tour-lbl">ZH${ta(`options.${oi}.itin.notice_zh`, 2)}</label>
          </div>${hint("프런트 출발 일정 맨 아래 · 예약 화면 출발 정보에 표시됩니다.")}</div>
        <h4 class="tour-h4">프로그램 ${opt} ${tourTip("출발 뒤 진행하는 일정입니다. 순서대로 프로그램 1, 2, 3…으로 번호가 붙습니다. ▲▼로 순서를 바꾸면 번호도 바뀝니다.")}</h4>
        ${programEditor(oi)}
        <h4 class="tour-h4">도착지 ${req} ${tourTip("1곳 이상 필수. 여러 곳에 차례로 내려줄 수 있습니다. 고객이 고르지 않고 안내로만 봅니다. 가장 늦은 시각이 옵션 종료 시각입니다.")}</h4>
        ${stopEditor(oi, "arrivals", "도착")}
        <div class="tour-notice"><div class="tour-lbl">도착 안내 문구 ${opt}</div>
          <div class="tour-grid2">
            <label class="tour-lbl">EN${ta(`options.${oi}.itin.arr_notice_en`, 2, "e.g. Drop-off times may vary with traffic and weather.")}</label>
            <label class="tour-lbl">ZH${ta(`options.${oi}.itin.arr_notice_zh`, 2)}</label>
          </div>${hint("프런트 도착 일정 맨 아래 · 예약 화면 도착 정보에 표시됩니다.")}</div>
        <h4 class="tour-h4">포함 / 불포함 ${opt} ${tourTip("옵션마다 포함 내역이 다릅니다(예: 왕복버스 옵션은 장비·리프트·레슨이 전부 불포함). 프런트 Included 섹션은 고객이 고른 옵션의 목록으로 바뀝니다. 앞 3개가 대표로 먼저 보이고 나머지는 [Show all]로 펼쳐집니다.")}</h4>
        ${hint("<strong>앞 3개가 프런트 대표로 노출</strong>됩니다. 중요한 항목을 위에 적어 주세요.")}
        <div class="tour-grid2"><div>${listEditor(`options.${oi}.included`, "포함 항목", "✓")}</div><div>${listEditor(`options.${oi}.excluded`, "불포함 항목", "✕")}</div></div>
      </div></div>`;
    }).join("");
    return `<div class="card"><h3 style="margin-top:0">일정표 &amp; 포함사항 <span class="badge">옵션별</span></h3>
      <p class="page-desc" style="margin-top:0">옵션마다 <strong>출발지(1곳 이상) → 프로그램(선택) → 도착지(1곳 이상)</strong> 순서로 일정을 입력하고, 아래에 <strong>포함 / 불포함</strong>을 적습니다. 옵션을 누르면 펼쳐집니다.</p>
      <div class="tour-rules" style="margin-bottom:12px">
        · <strong>옵션 출발 시각</strong> = 가장 이른 출발지 시각(프런트 "06:40부터"), <strong>종료 시각</strong> = 가장 늦은 도착지 시각<br>
        · 출발지는 여러 곳을 둘 수 있습니다(같은 시각도 가능). 고객은 예약할 때 이 중 1곳을 고릅니다.<br>
        · <b>프라이빗 투어</b>는 출발지·도착지 유형을 <b>고객 지정</b>으로 바꿀 수 있습니다 — 출발은 출발 가능 시간(시작~종료)만 적으면 고객이 시간·출발 장소를 입력하고, 도착은 시각 없이 고객이 도착 장소를 입력합니다(각 1곳 · 지도 링크 없음).<br>
        · 프로그램이 없는 옵션(버스 왕복만)도 등록할 수 있습니다.<br>
        · 프로그램 시각이 출발~도착 범위를 벗어나면 <strong>주의</strong>만 표시하고 저장은 막지 않습니다.</div>
      ${rows}
      ${hint("프런트 일정표 미리보기는 프런트 화면을 만든 뒤 연결합니다.")}</div>`;
  }

  /* ── 탭4 콘텐츠 ── */
  function listEditor(path, label, icon) {
    const rows = tourGet(st, path) || [];
    return `<h4 class="tour-h4">${icon} ${label}</h4>
      ${rows.map((r, i) => `<div class="tour-grid2" style="grid-template-columns:1fr 1fr auto;margin-bottom:6px">${inp(`${path}.${i}.en`, { ph: "EN (필수)" })}${inp(`${path}.${i}.zh`, { ph: "ZH (선택)" })}<button type="button" class="btn btn-ghost js-tl-del" data-p="${path}" data-i="${i}">삭제</button></div>`).join("") || `<div class="tour-hint">항목이 없습니다.</div>`}
      <button type="button" class="btn btn-ghost js-tl-add" data-p="${path}">+ 항목 추가</button>`;
  }
  function tabContent() {
    return `<div class="card"><h3 style="margin-top:0">개요 <span class="badge">Overview</span></h3>
        <div class="tour-grid2"><label class="tour-lbl">개요 (EN) ${req}${ta("content.overview_en", 4)}</label><label class="tour-lbl">개요 (ZH) ${opt}${ta("content.overview_zh", 4)}</label></div>
        ${hint("상세 페이지 상단의 짧은 소개 문단")}</div>
      <div class="card"><h3 style="margin-top:0">투어스토리 <span class="badge">Story</span></h3>
        ${hint("투어를 자세히 소개하는 본문입니다. 서식·이미지를 넣을 수 있습니다.")}
        <div class="tour-lbl" style="margin-top:8px">투어스토리 (EN) ${req}</div>${rich("tr_story_en", "content.story_en", 180)}
        <div class="tour-lbl" style="margin-top:12px">투어스토리 (ZH) ${opt}</div>${rich("tr_story_zh", "content.story_zh", 120)}</div>`;
  }

  /* ── 탭5 안내·정책 ── */
  function tabGuide() {
    return `<div class="card"><h3 style="margin-top:0">이용안내 <span class="badge">Guide</span></h3>
        ${hint("준비물·리프트 이용·현장 렌탈 요금 등 이용에 필요한 안내입니다.")}
        <div class="tour-lbl" style="margin-top:8px">이용안내 (EN) ${req}</div>${rich("tr_guide_en", "content.guide_en", 180)}
        <div class="tour-lbl" style="margin-top:12px">이용안내 (ZH) ${opt}</div>${rich("tr_guide_zh", "content.guide_zh", 120)}</div>
      <div class="card"><h3 style="margin-top:0">정책 <span class="badge">Policy</span></h3>
        <div class="tour-rules" style="margin-bottom:10px"><strong>취소·환불 (자동 표시 — 편집 불가)</strong> ${tourTip("탭1의 무료취소 기준으로 자동 생성됩니다. 아래 '추가 정책'은 그 밑에 덧붙는 문구입니다.")}<br>
          · 고객 변심: <strong>${tourFreeCancelLabel(st.free_cancel)}</strong> 전액 환불, 이후 환불 불가<br>
          · 당사 사유 취소(운영 불가·기상 등): 시점과 무관하게 <strong>전액 환불</strong></div>
        <div class="tour-lbl">추가 정책 (EN) ${opt}</div>${rich("tr_policy_en", "content.policy_en", 110)}
        <div class="tour-lbl" style="margin-top:12px">추가 정책 (ZH) ${opt}</div>${rich("tr_policy_zh", "content.policy_zh", 90)}</div>`;
  }

  /* ── 검증 (오류 = 저장 불가 / 주의 = 확인 후 저장) ── */
  function validate() {
    const E = []; const add = (tab, msg, oi) => E.push({ tab, msg, oi });
    const isInt = (v) => v !== "" && v != null && Number.isInteger(Number(v));
    if (!String(st.name_en || "").trim()) add("basic", "상품명(EN)은 필수입니다.");
    if (!st.category_id) add("basic", "카테고리를 선택하세요.");
    if (!st.guide_langs || !st.guide_langs.length) add("basic", "가이드 언어를 1개 이상 선택하세요.");
    if (!(st.free_cancel && st.free_cancel.unit === "DAY" && TOUR_FREE_CANCEL_DAYS.includes(Number(st.free_cancel.value)))) add("basic", "무료취소 기준(이용일 N일 전)을 선택하세요.");
    if (st.sale_start_date && st.sale_end_date && st.sale_start_date > st.sale_end_date) add("basic", "판매 종료일이 시작일보다 빠릅니다.");
    [["pc", "PC 상세 이미지"], ["mo", "모바일 상세 이미지"]].forEach(([k, lb]) => { const n = (st.images[k] || []).length; if (!n) add("basic", `${lb}를 1장 이상 올리세요(1번 = 대표 이미지).`); else if (n > 10) add("basic", `${lb}는 최대 10장입니다.`); });
    if (!st.options.length) add("option", "옵션을 1개 이상 등록하세요.");
    st.options.forEach((o, oi) => {
      const N = `옵션 ${L(oi)}`;
      if (!String(o.name_en || "").trim()) add("option", `${N}: 옵션명(EN)은 필수입니다.`, oi);
      if (!(isInt(o.min_pax) && Number(o.min_pax) >= 1)) add("option", `${N}: 최소인원은 1 이상 정수입니다(1 = 조건 없음).`, oi);
      if (o.max_pax !== "" && o.max_pax != null) {
        if (!(isInt(o.max_pax) && Number(o.max_pax) >= 1)) add("option", `${N}: 최대인원은 비우거나 1 이상 정수로 입력하세요.`, oi);
        else if (Number(o.max_pax) < Number(o.min_pax)) add("option", `${N}: 최대인원이 최소인원보다 작습니다.`, oi);
      }
      if (o.margin.type === "rate") {
        if (!isInt(o.margin.value) || Number(o.margin.value) < TOUR_MARGIN_RATE_MIN || Number(o.margin.value) > TOUR_MARGIN_RATE_MAX) add("option", `${N}: 마진율은 ${TOUR_MARGIN_RATE_MIN}~${TOUR_MARGIN_RATE_MAX}% 정수입니다(100% 이상은 계산 불가).`, oi);
      } else if (!isInt(o.margin.value)) add("option", `${N}: 정액은 정수로 입력하세요.`, oi);
      if (!o.dates.from || !o.dates.to) add("option", `${N}: 예약 가능 기간(시작·종료)을 입력하세요.`, oi);
      else if (o.dates.from > o.dates.to) add("option", `${N}: 예약 가능 기간의 종료일이 시작일보다 빠릅니다.`, oi);
      if (tourCountDates(o) === 0) add("option", `${N}: 판매 가능한 날짜가 0일입니다(요일·기간·달력을 확인하세요).`, oi);
      if (!o.qty_types.length) add("option", `${N}: 수량유형이 1개 이상 필요합니다.`, oi);
      o.qty_types.forEach((q, qi) => {
        if (!String(q.name_en || "").trim()) add("option", `${N} 수량유형 ${qi + 1}: 수량명(EN)은 필수입니다.`, oi);
        if (!(isInt(q.base_price) && Number(q.base_price) >= 0)) add("option", `${N} 수량유형 ${qi + 1}: 입금가(원가)를 0 이상 정수로 입력하세요.`, oi);
      });
      // 일정표
      const it = o.itin;
      [["departures", "출발지"], ["arrivals", "도착지"]].forEach(([k, lb]) => {
        if (!it[k].length) add("itin", `${N}: ${lb}를 1곳 이상 등록하세요.`, oi);
        it[k].forEach((s, i) => {
          if (tourMin(s.time) == null && !(k === "arrivals" && tourStopIsCustom(s))) add("itin", `${N} ${lb} ${i + 1}: 시각은 필수입니다.`, oi);
          if (k === "arrivals" && tourStopIsCustom(s)) {
            if (st.tour_type !== "PRIVATE") add("itin", `${N} ${lb} ${i + 1}: 고객 지정 도착지는 프라이빗 투어에서만 쓸 수 있습니다.`, oi);
            if (it.arrivals.length > 1) add("itin", `${N}: 고객 지정 도착지를 쓰면 도착지는 1곳만 둘 수 있습니다(지정 장소와 함께 쓸 수 없음).`, oi);
          }
          if (k === "departures" && tourStopIsCustom(s)) {
            if (st.tour_type !== "PRIVATE") add("itin", `${N} ${lb} ${i + 1}: 고객 지정 출발지는 프라이빗 투어에서만 쓸 수 있습니다.`, oi);
            if (tourMin(s.time_to) == null) add("itin", `${N} ${lb} ${i + 1}: 출발 가능 시간의 종료 시각은 필수입니다.`, oi);
            else if (tourMin(s.time) != null && tourMin(s.time_to) < tourMin(s.time)) add("itin", `${N} ${lb} ${i + 1}: 출발 가능 시간의 종료가 시작보다 이릅니다.`, oi);
          }
          if (!String(s.name_en || "").trim()) add("itin", `${N} ${lb} ${i + 1}: ${lb}명(EN)은 필수입니다.`, oi);
        });
      });
      const t = tourOptionTimes(st, o);
      if (t.start && t.end && t.end <= t.start) add("itin", `${N}: 가장 늦은 도착 시각(${t.end})이 가장 이른 출발 시각(${t.start})보다 늦어야 합니다(당일 투어).`, oi);
      it.programs.forEach((g, i) => {
        if (!String(g.name_en || "").trim()) add("itin", `${N} 프로그램 ${i + 1}: 프로그램명(EN)은 필수입니다.`, oi);
        if (tourMin(g.time_from) == null) add("itin", `${N} 프로그램 ${i + 1}: 시작 시각은 필수입니다.`, oi);
        else if (tourMin(g.time_to) != null && tourMin(g.time_to) <= tourMin(g.time_from)) add("itin", `${N} 프로그램 ${i + 1}: 종료 시각이 시작 시각보다 늦어야 합니다.`, oi);
        if (g.stay_min !== "" && g.stay_min != null && !(isInt(g.stay_min) && Number(g.stay_min) >= 0)) add("itin", `${N} 프로그램 ${i + 1}: 체류시간은 0 이상 정수(분)입니다.`, oi);
      });
    });
    if (!String(st.content.overview_en || "").trim()) add("content", "개요(EN)는 필수입니다.");
    st.options.forEach((o, oi) => ["included", "excluded"].forEach((k) => (o[k] || []).forEach((r, i) => { if (!String(r.en || "").trim()) add("itin", `옵션 ${L(oi)} ${k === "included" ? "포함" : "불포함"} ${i + 1}번: EN 문구가 비었습니다(삭제하거나 입력하세요).`, oi); })));
    const plain = (h) => String(h || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
    if (!plain(st.content.story_en) && !/<img/i.test(st.content.story_en || "")) add("content", "투어스토리(EN)는 필수입니다.");
    if (!plain(st.content.guide_en)) add("guide", "이용안내(EN)는 필수입니다.");
    return E;
  }
  function warnings() {
    const W = [];
    st.options.forEach((o, oi) => { const t = tourOptionTimes(st, o); o.itin.programs.forEach((g, i) => { const w = tourProgramWarn(g, t); if (w) W.push(`옵션 ${L(oi)} 프로그램 ${i + 1}: ${w}`); }); });
    return W;
  }

  function render() {
    richMap = {};
    const tabBody = { basic: tabBasic, option: tabOption, itin: tabItin, content: tabContent, guide: tabGuide }[ui.tab]();
    const errTabs = new Set(ui.errors.map((e) => e.tab));
    const errBox = ui.errors.length ? `<div class="tour-errbox"><strong>저장할 수 없습니다 — ${ui.errors.length}건 확인 필요</strong><ul style="margin:6px 0 0;padding-left:18px">${ui.errors.map((e, k) => `<li><a href="javascript:void(0)" class="js-terr" data-k="${k}">[${TOUR_TABS.find((t) => t.key === e.tab).label}]</a> ${escapeHtml(e.msg)}</li>`).join("")}</ul></div>` : "";
    main.innerHTML = `
      <h2 class="page-title">${editing ? "투어 상품 수정" : "투어 상품 등록"} <span style="font-size:12px;font-weight:400;color:#888">— S19-B · ${editing ? escapeHtml(st.code) : "신규"}</span></h2>
      <p class="page-desc">탭을 오가도 입력값은 유지되며, <strong>[저장]</strong>을 눌러야 반영됩니다. 필수 항목은 <span class="tour-req">*</span>, 설명이 필요한 항목은 <span class="tour-tip" style="cursor:default">i</span>에 마우스를 올려 확인하세요.</p>
      ${errBox}
      <div class="room-master-tabs">${TOUR_TABS.map((t) => `<a class="room-master-tab ${ui.tab === t.key ? "active" : ""}" href="javascript:void(0)" data-ttab="${t.key}">${t.label}${errTabs.has(t.key) ? ' <span style="color:#dc2626">●</span>' : ""}</a>`).join("")}</div>
      ${tabBody}
      <div class="card" style="display:flex;justify-content:space-between;align-items:center;position:sticky;bottom:0;z-index:5">
        <span class="tour-hint" style="margin:0">${editing ? `마지막 저장 ${escapeHtml((editing.updated_at || "").slice(0, 16).replace("T", " "))}` : "신규 상품"}</span>
        <span style="display:flex;gap:8px">${editing ? `<button type="button" class="btn btn-ghost js-tf-rates">날짜별 요금</button>` : ""}<button type="button" class="btn btn-ghost js-tf-cancel">목록으로</button><button type="button" class="btn btn-primary js-tf-save">저장</button></span>
      </div>`;
    wire();
  }
  const goError = (e) => { ui.tab = e.tab; if (e.oi != null) { if (e.tab === "option") ui.open = e.oi; if (e.tab === "itin") ui.itinOpen = e.oi; } };

  async function addProgramImages(path, files) {
    const list = tourGet(st, path); let skipped = 0;
    for (const f of files) {
      if (list.length >= TOUR_PROGRAM_IMG_MAX) { skipped++; continue; }
      try { list.push({ data_url: await resolveImageSrc(f), name: f.name || "pasted.jpg" }); }
      catch (e) { alert(e.message || "이미지 추가 실패"); }
    }
    if (skipped) alert(`프로그램 이미지는 최대 ${TOUR_PROGRAM_IMG_MAX}장입니다. ${skipped}장은 추가하지 않았습니다.`);
    act(() => {});
  }

  function wire() {
    wireRichEditors(main);
    const on = (sel, fn) => main.querySelectorAll(sel).forEach((el) => el.addEventListener("click", (e) => fn(el, e)));
    main.querySelectorAll("[data-b]").forEach((el) => {
      const handler = (ev) => {
        const path = el.getAttribute("data-b");
        if (el.type === "radio" && !el.checked) return;
        let v = el.value;
        if (path === "tour_type" && v !== st.tour_type) {
          if (editing && loadTourOrders().some((o) => o.product_id === editing.id)) { alert("예약이 있는 상품은 투어 형태를 바꿀 수 없습니다(기존 예약의 출발 정보 구조가 달라집니다)."); el.value = st.tour_type; return; }
          if (v === "JOIN") {
            const n = st.options.reduce((k, o) => k + o.itin.departures.concat(o.itin.arrivals).filter(tourStopIsCustom).length, 0);
            if (n && !confirm(`조인 투어로 바꾸면 고객 지정 출발지·도착지 ${n}곳이 지정 장소로 바뀝니다(시각을 다시 입력해야 합니다). 계속할까요?`)) { el.value = st.tour_type; return; }
            st.options.forEach((o) => o.itin.departures.concat(o.itin.arrivals).forEach((d) => { if (tourStopIsCustom(d)) { delete d.kind; delete d.time_to; } }));
          }
          st.meeting_type = tourMeetingFor(v);
        }
        if (el.hasAttribute("data-num")) v = v === "" ? "" : Number(v);
        tourSet(st, path, v);
        const pm = /^(options\.\d+\.itin\.programs\.\d+)\.time_(from|to)$/.exec(path); // 체류시간 자동 계산 — 시각이 바뀌면 덮어씀
        if (pm) { const g = tourGet(st, pm[1]); const s = tourStayMin(g.time_from, g.time_to); if (s !== "") g.stay_min = s; }
        if (path.includes(".margin.") || path.includes(".base_price")) refreshSells();
        if (ev.type === "change" && el.hasAttribute("data-rr")) act(() => {});
      };
      el.addEventListener("input", handler); el.addEventListener("change", handler);
    });
    on("[data-ttab]", (el) => act(() => { ui.tab = el.getAttribute("data-ttab"); }));
    on(".js-terr", (el) => act(() => goError(ui.errors[Number(el.getAttribute("data-k"))])));
    // 탭1
    main.querySelectorAll(".js-tlang").forEach((cb) => cb.addEventListener("change", () => {
      st.guide_langs = Array.from(main.querySelectorAll(".js-tlang")).filter((x) => x.checked).map((x) => x.value);
    }));
    main.querySelectorAll("input[type=file][data-img]").forEach((fi) => fi.addEventListener("change", async () => {
      const key = fi.getAttribute("data-img"); const MAX = 10; st.images[key] = st.images[key] || [];
      const files = Array.from(fi.files || []); const room = MAX - st.images[key].length;
      if (files.length > room) alert(`이미지는 최대 ${MAX}장입니다. ${Math.max(0, room)}장만 추가합니다.`);
      for (const f of files.slice(0, Math.max(0, room))) {
        try { const src = await resolveImageSrc(f); st.images[key].push({ data_url: src, name: f.name }); }
        catch (e) { alert(e.message || "이미지 추가 실패"); }
      }
      act(() => {});
    }));
    on(".js-timg-del", (b) => act(() => st.images[b.getAttribute("data-k")].splice(Number(b.getAttribute("data-i")), 1)));
    on(".js-timg-main", (b) => act(() => { const a = st.images[b.getAttribute("data-k")]; const [m] = a.splice(Number(b.getAttribute("data-i")), 1); a.unshift(m); })); // 1번 = 대표
    on(".js-tdemo-img", () => act(() => {
      const ph = (w, h, t, c) => ({ data_url: `https://placehold.co/${w}x${h}/${c}/ffffff?text=${encodeURIComponent(t)}`, name: t, demo: true });
      const fill = { pc: ph(1600, 600, "Detail PC 1 (Demo)", "1e3a8a"), mo: ph(750, 900, "Detail MO 1 (Demo)", "1e3a8a") };
      Object.keys(fill).forEach((k) => { if (!(st.images[k] || []).length) st.images[k] = [fill[k]]; });
    }));
    // 탭2
    on(".js-topt-toggle", (h) => act(() => { const i = Number(h.getAttribute("data-i")); ui.open = ui.open === i ? -1 : i; }));
    on(".js-topt-add", () => act(() => { st.options.push(tourBlankOption(st.options.length + 1)); ui.open = st.options.length - 1; }));
    on(".js-topt-del", (b) => {
      const i = Number(b.getAttribute("data-i")); const o = st.options[i];
      if (st.id && tourOptionOrderCount(st.id, o.id)) { alert("예약이 있어 삭제할 수 없습니다."); return; }
      if (!confirm(`옵션 ${L(i)}를 삭제할까요? 이 옵션의 일정표도 함께 삭제됩니다. (저장해야 반영)`)) return;
      act(() => { st.options.splice(i, 1); ui.open = -1; ui.itinOpen = -1; ui.paxCustom = {}; });
    });
    const moveOpt = (i, d) => { const j = i + d; if (j < 0 || j >= st.options.length) return; act(() => { [st.options[i], st.options[j]] = [st.options[j], st.options[i]]; st.options.forEach((o, k) => { o.order = k + 1; }); ui.open = j; ui.paxCustom = {}; }); };
    on(".js-topt-up", (b) => moveOpt(Number(b.getAttribute("data-i")), -1));
    on(".js-topt-down", (b) => moveOpt(Number(b.getAttribute("data-i")), 1));
    main.querySelectorAll(".js-twd").forEach((cb) => cb.addEventListener("change", () => act(() => {
      const oi = Number(cb.getAttribute("data-o"));
      st.options[oi].dates.weekdays = Array.from(main.querySelectorAll(`.js-twd[data-o="${oi}"]`)).filter((x) => x.checked).map((x) => Number(x.value));
    })));
    main.querySelectorAll(".js-tpax").forEach((s) => s.addEventListener("change", () => act(() => {
      const oi = Number(s.getAttribute("data-o")), k = s.getAttribute("data-k"), key = `${oi}.${k}`;
      if (s.value === "CUSTOM") { ui.paxCustom[key] = true; return; }
      delete ui.paxCustom[key]; st.options[oi][k] = s.value === "" ? "" : Number(s.value);
    })));
    main.querySelectorAll(".js-tpax-in").forEach((el) => {
      el.addEventListener("input", () => { el.value = el.value.replace(/\D/g, ""); st.options[Number(el.getAttribute("data-o"))][el.getAttribute("data-k")] = el.value === "" ? "" : Number(el.value); });
      el.addEventListener("change", () => act(() => {}));
    });
    on(".js-tcal-d", (b) => act(() => {
      const o = st.options[Number(b.getAttribute("data-o"))]; const ds = b.getAttribute("data-d"); const d = o.dates;
      if (d.exclude.includes(ds)) d.exclude = d.exclude.filter((x) => x !== ds);
      else if (d.add.includes(ds)) d.add = d.add.filter((x) => x !== ds);
      else if (tourIsBaseDate(o, ds)) d.exclude.push(ds);
      else d.add.push(ds);
    }));
    on(".js-tcal-nav", (b) => act(() => {
      const oi = Number(b.getAttribute("data-o")); const o = st.options[oi];
      const [y, m] = (ui.cal[oi] || (o.dates.from || tourYmd(new Date())).slice(0, 7)).split("-").map(Number);
      ui.cal[oi] = tourYmd(new Date(y, m - 1 + Number(b.getAttribute("data-m")), 1)).slice(0, 7);
    }));
    on(".js-tcal-rm", (b) => act(() => { const d = st.options[Number(b.getAttribute("data-o"))].dates; const k = b.getAttribute("data-k"); d[k] = d[k].filter((x) => x !== b.getAttribute("data-d")); }));
    on(".js-tq-add", (b) => act(() => st.options[Number(b.getAttribute("data-o"))].qty_types.push(tourBlankQty())));
    on(".js-tq-del", (b) => {
      const o = st.options[Number(b.getAttribute("data-o"))]; const qi = Number(b.getAttribute("data-q"));
      if (st.id && tourQtyOrderCount(st.id, o.id, o.qty_types[qi].id)) { alert("예약이 있어 삭제할 수 없습니다."); return; }
      act(() => o.qty_types.splice(qi, 1));
    });
    // 탭3
    on(".js-titin-toggle", (h) => act(() => { const i = Number(h.getAttribute("data-i")); ui.itinOpen = ui.itinOpen === i ? -1 : i; }));
    on(".js-tcopy", (b) => {
      const to = Number(b.getAttribute("data-o")); const from = Number(main.querySelector(`#tcopy_${to}`).value);
      if (!confirm(`옵션 ${L(from)}의 일정(출발지·프로그램·도착지·포함/불포함·출발 안내)을 옵션 ${L(to)}에 복사할까요?\n옵션 ${L(to)}의 기존 일정은 덮어씁니다.`)) return;
      act(() => {
        const it = tourClone(st.options[from].itin);
        it.departures.forEach((s) => { s.id = "tstop_" + uid(); }); it.arrivals.forEach((s) => { s.id = "tstop_" + uid(); }); it.programs.forEach((g) => { g.id = "tprg_" + uid(); });
        st.options[to].itin = it;
        st.options[to].included = tourClone(st.options[from].included || []); st.options[to].excluded = tourClone(st.options[from].excluded || []);
      });
    });
    const listAt = (p) => tourGet(st, p);
    on(".js-trow-add", (b) => act(() => listAt(b.getAttribute("data-p")).push(b.getAttribute("data-kind") === "program" ? tourBlankProgram() : tourBlankStop())));
    on(".js-trow-del", (b) => { if (!confirm("이 항목을 삭제할까요? (저장해야 반영)")) return; act(() => listAt(b.getAttribute("data-p")).splice(Number(b.getAttribute("data-i")), 1)); });
    const moveRow = (p, i, d) => { const a = listAt(p); const j = i + d; if (j < 0 || j >= a.length) return; act(() => { [a[i], a[j]] = [a[j], a[i]]; }); };
    on(".js-trow-up", (b) => moveRow(b.getAttribute("data-p"), Number(b.getAttribute("data-i")), -1));
    on(".js-trow-down", (b) => moveRow(b.getAttribute("data-p"), Number(b.getAttribute("data-i")), 1));
    main.querySelectorAll("input[type=file][data-pimg]").forEach((fi) => fi.addEventListener("change", () => addProgramImages(fi.getAttribute("data-pimg"), Array.from(fi.files || []))));
    main.querySelectorAll(".tour-paste[data-pimg]").forEach((z) => z.addEventListener("paste", (e) => {
      const files = Array.from((e.clipboardData && e.clipboardData.items) || []).filter((it) => it.type.startsWith("image/")).map((it) => it.getAsFile()).filter(Boolean);
      if (!files.length) return;
      e.preventDefault(); addProgramImages(z.getAttribute("data-pimg"), files);
    }));
    on(".js-tpg-imgdel", (b) => act(() => listAt(b.getAttribute("data-p")).splice(Number(b.getAttribute("data-i")), 1)));
    // 탭4
    on(".js-tl-add", (b) => act(() => { const p = b.getAttribute("data-p"); if (!Array.isArray(tourGet(st, p))) tourSet(st, p, []); tourGet(st, p).push({ en: "", zh: "" }); }));
    on(".js-tl-del", (b) => act(() => tourGet(st, b.getAttribute("data-p")).splice(Number(b.getAttribute("data-i")), 1)));
    // 하단
    on(".js-tf-cancel", () => navigate("tour-products"));
    on(".js-tf-rates", () => navigate("tour-rates/" + st.id));
    on(".js-tf-save", () => {
      captureRich();
      ui.errors = validate();
      if (ui.errors.length) { goError(ui.errors[0]); render(); window.scrollTo(0, 0); return; }
      const W = warnings();
      if (W.length && !confirm(`주의 ${W.length}건이 있습니다. 그래도 저장할까요?\n\n${W.join("\n")}`)) { ui.tab = "itin"; render(); return; }
      const all = loadTourProducts(); const now = new Date().toISOString();
      st.options.forEach((o, k) => { o.order = k + 1; o.dates.add.sort(); o.dates.exclude.sort(); }); // 순서 = ▲▼ 결과(입력 필드 없음)
      st.meeting_type = tourMeetingFor(st.tour_type); // 미팅 방식 = 투어 형태로 자동
      if (editing) { const idx = all.findIndex((x) => x.id === editing.id); all[idx] = { ...st, updated_at: now }; }
      else {
        const n = all.reduce((m, x) => Math.max(m, parseInt(String(x.code || "").replace(/\D/g, ""), 10) || 0), 0) + 1;
        st.id = "tprdu_" + uid(); st.code = "TP-" + String(n).padStart(4, "0"); st.created_at = now;
        all.push({ ...st, updated_at: now });
      }
      try { saveTourProducts(all); }
      catch (e) { alert(isStorageQuotaExceeded(e) ? "저장 공간(localStorage)이 부족합니다. 이미지 용량을 줄여주세요." : "저장 실패: " + (e && e.message || e)); return; }
      alert("저장되었습니다.");
      // 저장 후 목록으로 가지 않고 수정 화면에 머무름(PO 2026-09-30). 신규는 저장된 상품의 수정 화면으로 이동
      if (location.hash === "#/tour-products/edit/" + st.id) renderTourProductForm(main, st.id, ui.tab);
      else navigate("tour-products/edit/" + st.id);
    });
  }

  render();
}

/* ═══════════════ S19-C · S19-D (2차·3차 예정 — 자리표시) ═══════════════ */
/* ═══════════════ S19-C 날짜별 요금 · 현황 (정책 §5.4 · §6.3 · §12 · §13.3) ═══════════════
 *  - 옵션 1개 × 오늘 이후 예약 가능 날짜만 표로 표시(PO 2026-09-30). 입금가(수량유형별) · 마진유형+값(날짜당 1개, 숙소 S06-B와 동일) 개별/상속 · 판매가·마진금액 자동 · 노출여부
 *  - 구간 일괄은 체크한 날짜에만 적용(기간·요일은 [조건으로 선택] 도우미)
 *  - 인원·언어별 인원·상태는 v0.7.47에서 제외. ~~S19-D 날짜·옵션별 현황~~도 v0.7.55에서 폐지(PO 2026-10-01 — 최소인원 = 안내용, 조인 행사)
 *  - 저장: high1_tour_rates_v1 = { "상품id|옵션id": { "YYYY-MM-DD": { p: { 수량유형id: 입금가 }, m: { t, v }, closed: true(=미노출) } } } — 변경 즉시 저장 */
const uiTourRates = { pid: "", opt: 0, month: "", bulk: null, sel: [] }; // sel = 체크한 날짜(구간 일괄 적용 대상)
function renderTourRates(main, productId) {
  ensureTourStores();
  const prods = loadTourProducts();
  if (productId && productId !== uiTourRates.pid) { uiTourRates.pid = productId; uiTourRates.opt = 0; uiTourRates.month = ""; uiTourRates.bulk = null; uiTourRates.sel = []; }
  if (!Array.isArray(uiTourRates.sel)) uiTourRates.sel = [];
  const p = prods.find((x) => x.id === uiTourRates.pid) || null;
  const WD = TOUR_WEEKDAYS;
  const prodSel = `<div class="card"><label class="tour-lbl" style="max-width:520px">상품<select class="tour-in js-trs-prod"><option value="">선택</option>${prods.map((x) => `<option value="${escapeAttr(x.id)}" ${p && p.id === x.id ? "selected" : ""}>${escapeHtml(x.code || "")} ${escapeHtml(x.name_en)}</option>`).join("")}</select></label></div>`;
  const title = `<h2 class="page-title">날짜별 요금 · 현황 <span style="font-size:12px;font-weight:400;color:#888">— S19-C · 투어관리</span></h2>
    <p class="page-desc">옵션의 <strong>오늘 이후 예약 가능 날짜</strong>만 표시합니다. 탭2의 기본 <strong>입금가 · 마진</strong>을 그대로 쓰면 <span class="tour-ovb">상속</span>, 날짜별로 바꾸면 <span class="tour-ovb ov">개별</span>입니다. <strong>판매가 · 마진금액은 자동 계산</strong>되며, 변경은 즉시 저장됩니다.</p>`;
  const wireProd = () => main.querySelector(".js-trs-prod")?.addEventListener("change", (e) => navigate("tour-rates" + (e.target.value ? "/" + e.target.value : "")));
  if (!p) { main.innerHTML = title + prodSel + `<div class="card"><div class="empty">상품을 선택하세요.</div></div>`; wireProd(); return; }

  const opts = (p.options || []).slice().sort(tourByOrder);
  if (!opts.length) { main.innerHTML = title + prodSel + `<div class="card"><div class="empty">옵션이 없습니다.</div></div>`; wireProd(); return; }
  if (uiTourRates.opt >= opts.length) uiTourRates.opt = 0;
  const o = opts[uiTourRates.opt];
  const today = tourTodayKst();
  const all = tourSaleDates(o).filter((d) => d >= today); // 지난 날짜는 표시하지 않음(PO 2026-09-30)
  const months = [...new Set(all.map((d) => d.slice(0, 7)))];
  if (uiTourRates.month !== "ALL" && !months.includes(uiTourRates.month)) uiTourRates.month = "ALL"; // 기본 = 전체 기간(PO)
  const month = uiTourRates.month;
  const rates = loadTourRates(); const key = `${p.id}|${o.id}`; const R = rates[key] || {};
  const dates = all.filter((d) => month === "ALL" || d.startsWith(month));
  const sel = new Set(uiTourRates.sel.filter((d) => dates.includes(d))); uiTourRates.sel = [...sel];
  const qts = o.qty_types || []; const multi = qts.length > 1;
  const baseT = o.margin?.type === "amount" ? "amount" : "rate"; const baseV = Number(o.margin?.value);
  const unitOf = (t) => (t === "rate" ? "%" : "원");
  const isOvP = (d, qid) => !!(R[d] && R[d].p && R[d].p[qid] !== undefined && R[d].p[qid] !== "");
  const mOf = (d) => { const m = R[d] && R[d].m; if (m == null || m === "") return null; return typeof m === "object" ? { t: m.t === "amount" ? "amount" : "rate", v: Number(m.v) } : { t: baseT, v: Number(m) }; }; // 구버전(숫자) 호환
  const badge = (ov) => `<span class="tour-ovb ${ov ? "ov" : ""}">${ov ? "개별" : "상속"}</span>`;
  const qLabel = (q) => (multi ? `<span class="tour-rc-q">${escapeHtml(q.name_en || "-")}</span>` : "");
  const cnt = { p: 0, m: 0, hid: 0 };
  const rows = dates.map((d) => {
    const hidden = !!(R[d] && R[d].closed); // closed = 미노출(프런트 달력 선택 불가)
    const pOv = qts.some((q) => isOvP(d, q.id)); const mo = mOf(d); const mOv = !!mo;
    if (pOv) cnt.p++; if (mOv) cnt.m++; if (hidden) cnt.hid++;
    const mt = mOv ? mo.t : baseT, mv = mOv ? mo.v : baseV;
    const vals = qts.map((q) => { const ov = isOvP(d, q.id); const base = ov ? R[d].p[q.id] : q.base_price; const sell = tourSellPrice(base, mt, mv); return { q, ov, base, sell, pr: sell == null ? null : sell - (Number(base) || 0) }; });
    const inCell = vals.map((v) => `<div class="tour-rc">${qLabel(v.q)}<input class="tour-in js-trate" data-d="${d}" data-q="${escapeAttr(v.q.id)}" type="number" min="0" value="${escapeAttr(v.base)}" style="width:105px;margin-top:0">${badge(v.ov)}</div>`).join("");
    const mtCell = `<div class="tour-rc"><select class="tour-in js-trmt" data-d="${d}" style="width:120px;margin-top:0"><option value="rate" ${mt === "rate" ? "selected" : ""}>정률 (%)</option><option value="amount" ${mt === "amount" ? "selected" : ""}>정액 (원)</option></select>${badge(mOv)}</div>`;
    const mvCell = `<div class="tour-rc"><input class="tour-in js-trmv" data-d="${d}" type="number" value="${escapeAttr(mv)}" ${mt === "rate" ? `min="${TOUR_MARGIN_RATE_MIN}" max="${TOUR_MARGIN_RATE_MAX}"` : ""} style="width:${mt === "rate" ? 70 : 100}px;margin-top:0"><span style="font-size:12px;color:var(--muted)">${unitOf(mt)}</span></div>`;
    const sellCell = vals.map((v) => `<div class="tour-rc">${qLabel(v.q)}<strong>${v.sell == null ? `<span style="color:#d33">마진 확인</span>` : v.sell.toLocaleString() + "원"}</strong></div>`).join("");
    const prCell = vals.map((v) => `<div class="tour-rc">${qLabel(v.q)}<span style="font-weight:600;color:${v.pr != null && v.pr < 0 ? "#dc2626" : "#15803d"}">${v.pr == null ? "-" : v.pr.toLocaleString() + "원"}</span></div>`).join("");
    const dow = new Date(d + "T00:00:00").getDay();
    const extra = (o.dates.add || []).includes(d) ? ` <span class="badge" style="background:#dcfce7;color:#166534">추가일</span>` : "";
    return `<tr class="${pOv || mOv ? "tour-row-ov" : ""} ${hidden ? "tour-row-hid" : ""}">
      <td style="width:34px"><input type="checkbox" class="js-trsel" data-d="${d}" ${sel.has(d) ? "checked" : ""}></td>
      <td style="white-space:nowrap"><strong>${d.slice(5).replace("-", "/")}</strong> <span style="color:${dow === 0 ? "#dc2626" : dow === 6 ? "#2563eb" : "var(--muted)"}">(${WD[dow]})</span>${extra}</td>
      <td>${inCell}</td><td>${mtCell}</td><td>${mvCell}</td><td>${prCell}</td><td>${sellCell}</td>
      <td style="white-space:nowrap"><span class="badge ${hidden ? "off" : "on"}">${hidden ? "미노출" : "노출중"}</span> <button type="button" class="btn btn-ghost js-trvis" data-d="${d}">${hidden ? "노출" : "미노출"}</button></td>
      <td style="white-space:nowrap">${pOv || mOv ? `<button type="button" class="btn btn-ghost js-trreset" data-d="${d}" title="이 날짜의 개별 입금가·마진을 지우고 탭2 기본값(상속)으로 되돌립니다">초기화</button>` : ""}</td>
    </tr>`;
  }).join("");

  // 구간 일괄 — 체크한 날짜에만 적용. ① 날짜 선택 도우미 ② 입금가 ③ 마진 ④ 노출여부
  const B = uiTourRates.bulk || (uiTourRates.bulk = { from: dates[0] || "", to: dates[dates.length - 1] || "", wds: [0, 1, 2, 3, 4, 5, 6], q: "ALL", pamt: "", mt: baseT, mv: "" });
  const nSel = sel.size;
  const bulk = `<div class="card tour-bulk">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><strong>구간 일괄</strong> ${tourTip("표에서 체크한 날짜에만 적용합니다. ①로 기간·요일에 맞는 날짜를 한 번에 체크할 수 있습니다. 판매가·마진금액은 자동 계산됩니다.")}
        <span class="badge ${nSel ? "on" : ""}">선택 ${nSel}일</span><span class="tour-hint" style="margin:0">체크한 날짜에만 적용</span></div>
      <div class="tour-bulk-grid">
        <div class="tour-bulk-g"><div class="tour-bulk-h">① 날짜 선택</div>
          <div class="tour-bf"><span class="tour-bf-l">기간</span><div style="display:flex;gap:4px;align-items:center"><input class="tour-in js-tb" data-k="from" type="date" value="${B.from}" style="margin-top:0">~<input class="tour-in js-tb" data-k="to" type="date" value="${B.to}" style="margin-top:0"></div></div>
          <div class="tour-bf"><span class="tour-bf-l">요일</span><div style="display:flex;gap:8px;flex-wrap:wrap">${WD.map((w, i) => `<label style="font-size:13px"><input type="checkbox" class="js-tb-wd" value="${i}" ${B.wds.includes(i) ? "checked" : ""}> ${w}</label>`).join("")}</div></div>
          <div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="btn btn-ghost js-tb-pick">조건으로 선택</button><button type="button" class="btn btn-ghost js-tb-clear" ${nSel ? "" : "disabled"}>선택 해제</button></div>
        </div>
        <div class="tour-bulk-g"><div class="tour-bulk-h">② 입금가</div>
          <div class="tour-bf"><span class="tour-bf-l">수량유형</span><select class="tour-in js-tb" data-k="q" style="margin-top:0"><option value="ALL" ${B.q === "ALL" ? "selected" : ""}>전체 수량유형</option>${qts.map((q) => `<option value="${escapeAttr(q.id)}" ${B.q === q.id ? "selected" : ""}>${escapeHtml(q.name_en || "-")}</option>`).join("")}</select></div>
          <div class="tour-bf"><span class="tour-bf-l">입금가 (원)</span><input class="tour-in js-tb" data-k="pamt" type="number" min="0" value="${escapeAttr(B.pamt)}" placeholder="예) 90000" style="margin-top:0"></div>
          <div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="btn btn-primary js-tb-papply" ${nSel ? "" : "disabled"}>적용</button><button type="button" class="btn btn-ghost js-tb-preset" ${nSel ? "" : "disabled"} title="선택한 날짜의 입금가를 탭2 기본값(상속)으로 되돌립니다">초기화</button></div>
        </div>
        <div class="tour-bulk-g"><div class="tour-bulk-h">③ 마진</div>
          <div class="tour-bf"><span class="tour-bf-l">마진 유형</span><select class="tour-in js-tb" data-k="mt" style="margin-top:0"><option value="rate" ${B.mt === "rate" ? "selected" : ""}>정률 (%)</option><option value="amount" ${B.mt === "amount" ? "selected" : ""}>정액 (원)</option></select></div>
          <div class="tour-bf"><span class="tour-bf-l">마진 값 (${unitOf(B.mt)})</span><input class="tour-in js-tb" data-k="mv" type="number" value="${escapeAttr(B.mv)}" placeholder="${B.mt === "rate" ? `${TOUR_MARGIN_RATE_MIN} ~ ${TOUR_MARGIN_RATE_MAX}` : "예) 30000"}" style="margin-top:0"></div>
          <div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="btn btn-primary js-tb-mapply" ${nSel ? "" : "disabled"}>적용</button><button type="button" class="btn btn-ghost js-tb-mreset" ${nSel ? "" : "disabled"} title="선택한 날짜의 마진을 탭2 기본값(상속)으로 되돌립니다">초기화</button></div>
        </div>
        <div class="tour-bulk-g"><div class="tour-bulk-h">④ 노출여부</div>
          <div class="tour-hint" style="margin:0 0 10px">미노출 날짜는 프런트 달력에서 고를 수 없습니다. 이미 받은 예약은 유지됩니다.</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn btn-ghost js-tb-show" ${nSel ? "" : "disabled"}>노출</button><button type="button" class="btn btn-ghost js-tb-hide" ${nSel ? "" : "disabled"} style="color:#dc2626;border-color:#dc2626">미노출</button></div>
        </div>
      </div></div>`;

  const optTabs = `<div class="room-master-tabs">${opts.map((x, i) => `<a class="room-master-tab ${i === uiTourRates.opt ? "active" : ""}" href="javascript:void(0)" data-topt="${i}" title="${escapeAttr(x.name_en || "")}"><span class="tour-opt-letter" style="width:18px;height:18px;font-size:11px">${String.fromCharCode(65 + i)}</span> ${escapeHtml((x.name_en || "").slice(0, 28))}${(x.name_en || "").length > 28 ? "…" : ""}${x.visibility === "N" ? " (미노출)" : ""}</a>`).join("")}</div>`;
  const t = tourOptionTimes(p, o);
  const L = String.fromCharCode(65 + uiTourRates.opt);
  const info = `<div class="tour-optcard">
      <div class="tour-optcard-t"><span class="tour-opt-letter">${L}</span><strong>${escapeHtml(o.name_en || "(옵션명 미입력)")}</strong>${o.visibility === "N" ? ' <span class="badge off">미노출 옵션</span>' : ""}</div>
      <div class="tour-optcard-r"><span class="tour-kv"><em>판매기간</em>${p.sale_start_date || p.sale_end_date ? `${escapeHtml(p.sale_start_date || "즉시")} ~ ${escapeHtml(p.sale_end_date || "종료일 없음")}` : `<small>미설정 (즉시 판매 · 종료일 없음)</small>`}</span><span class="tour-kv"><em>예약 가능 날짜</em>${o.dates?.from && o.dates?.to ? `${escapeHtml(o.dates.from)} ~ ${escapeHtml(o.dates.to)}` : "-"}</span></div>
      <div class="tour-optcard-r"><span class="tour-optcard-lb">기본값 <span class="tour-ovb">상속</span></span>${qts.map((q) => `<span class="tour-kv"><em>입금가 · ${escapeHtml(q.name_en || "-")}</em>${tourWon(q.base_price)}</span>`).join("")}<span class="tour-kv"><em>${baseT === "rate" ? "정률" : "정액"}</em>${baseT === "rate" ? `${baseV}%` : `${baseV.toLocaleString()}원`}</span>
        <a href="javascript:void(0)" class="js-trs-edit tour-optcard-a">기본값 수정 (상품 등록) ↗</a></div>
    </div>`;
  const listHead = `<div class="tour-listhead">
      <span style="display:flex;gap:6px;flex-wrap:wrap;font-size:12px">
        <span class="badge">표시 ${dates.length}일</span><span class="badge" style="background:#eef2ff;color:#4338ca">개별 입금가 ${cnt.p}일</span><span class="badge" style="background:#eef2ff;color:#4338ca">개별 마진 ${cnt.m}일</span><span class="badge off">미노출 ${cnt.hid}일</span>
      </span>
      <select class="tour-in js-trs-month" style="width:auto;margin-top:0"><option value="ALL" ${month === "ALL" ? "selected" : ""}>전체 기간</option>${months.map((m) => `<option value="${m}" ${month === m ? "selected" : ""}>${m.replace("-", "년 ")}월</option>`).join("")}</select>
    </div>`;
  const legend = `<div class="tour-hint" style="margin:0 0 8px"><span class="tour-ovb">상속</span> 탭2 기본값을 그대로 사용 · <span class="tour-ovb ov">개별</span> 이 날짜만 따로 설정(행 배경 강조) — 기본값과 같게 입력하거나 [초기화]를 누르면 상속으로 돌아갑니다</div>`;
  const allOn = dates.length && dates.every((d) => sel.has(d));
  const table = `<div class="tk-lv-scroll"><table class="room-list-table tour-rate-table"><thead><tr>
      <th style="width:34px"><input type="checkbox" class="js-trsel-all" ${allOn ? "checked" : ""} title="표시된 날짜 전체 선택"></th>
      <th>날짜</th><th>입금가 ${tourTip("수량유형별 입금가(원가). 탭2 기본값과 다르게 입력하면 이 날짜만 개별이 됩니다.")}</th>
      <th>마진유형 ${tourTip("날짜마다 1개, 이 옵션의 모든 수량유형에 적용됩니다. 유형과 값이 모두 기본값과 같으면 상속입니다.")}</th><th>마진값</th>
      <th>마진금액 (자동) ${tourTip("마진금액 = 판매가 − 입금가")}</th><th>판매가 (자동) ${tourTip("정률: 판매가 = 입금가 ÷ (1 − 마진율), 10원 단위 올림 / 정액: 판매가 = 입금가 + 정액")}</th>
      <th>노출여부 ${tourTip("미노출 날짜는 프런트 달력에서 고를 수 없습니다. 이미 받은 예약은 그대로 유지됩니다.")}</th><th></th>
    </tr></thead><tbody>${rows || `<tr><td colspan="9" class="muted" style="padding:14px">표시할 예약 가능 날짜가 없습니다. 예약 가능 날짜는 상품 등록 탭2에서 설정합니다.</td></tr>`}</tbody></table></div>`;

  main.innerHTML = title + prodSel + `<div class="card">${optTabs}${info}</div>` + bulk + `<div class="card">${listHead}${legend}${table}</div>`;
  wireProd();

  const rerender = () => { const y = window.scrollY; renderTourRates(main, p.id); window.scrollTo(0, y); };
  const save = (mut) => {
    const all2 = loadTourRates(); const cur = all2[key] || (all2[key] = {}); mut(cur);
    Object.keys(cur).forEach((d) => { const e = cur[d]; if (e.p && !Object.keys(e.p).length) delete e.p; if (e.m == null || e.m === "") delete e.m; if (!e.p && e.m === undefined && !e.closed) delete cur[d]; });
    if (!Object.keys(cur).length) delete all2[key]; saveTourRates(all2); rerender();
  };
  const badMargin = (t2, v) => (t2 === "rate" ? !(Number.isInteger(v) && v >= TOUR_MARGIN_RATE_MIN && v <= TOUR_MARGIN_RATE_MAX) : !Number.isInteger(v));
  const marginMsg = (t2) => (t2 === "rate" ? `마진율은 ${TOUR_MARGIN_RATE_MIN}~${TOUR_MARGIN_RATE_MAX}% 정수입니다.` : "정액은 정수로 입력하세요.");
  const setM = (e, t2, v) => { if (t2 === baseT && v === baseV) delete e.m; else e.m = { t: t2, v }; }; // 유형·값 모두 기본값이면 상속
  main.querySelectorAll("[data-topt]").forEach((a) => a.addEventListener("click", () => { uiTourRates.opt = Number(a.getAttribute("data-topt")); uiTourRates.month = ""; uiTourRates.bulk = null; uiTourRates.sel = []; renderTourRates(main, p.id); }));
  main.querySelector(".js-trs-edit")?.addEventListener("click", () => navigate("tour-products/edit/" + p.id));
  main.querySelector(".js-trs-month")?.addEventListener("change", (e) => { uiTourRates.month = e.target.value; uiTourRates.bulk = null; uiTourRates.sel = []; renderTourRates(main, p.id); });
  // 선택
  main.querySelectorAll(".js-trsel").forEach((cb) => cb.addEventListener("change", () => { const d = cb.getAttribute("data-d"); const s = new Set(uiTourRates.sel); if (cb.checked) s.add(d); else s.delete(d); uiTourRates.sel = [...s]; rerender(); }));
  main.querySelector(".js-trsel-all")?.addEventListener("change", (e) => { uiTourRates.sel = e.target.checked ? dates.slice() : []; rerender(); });
  // 행 편집
  main.querySelectorAll(".js-trate").forEach((el) => el.addEventListener("change", () => {
    const d = el.getAttribute("data-d"), qid = el.getAttribute("data-q"); const q = qts.find((x) => x.id === qid); const raw = el.value.trim();
    if (raw !== "" && !(Number.isInteger(Number(raw)) && Number(raw) >= 0)) { alert("입금가는 0 이상 정수로 입력하세요."); rerender(); return; }
    save((cur) => { const e = cur[d] || (cur[d] = {}); e.p = e.p || {}; if (raw === "" || Number(raw) === Number(q.base_price)) delete e.p[qid]; else e.p[qid] = Number(raw); });
  }));
  // 마진유형 변경 — 기본 유형으로 바꾸면 기본값, 다른 유형이면 기본 제안값(정률 18% / 정액 30,000원)
  main.querySelectorAll(".js-trmt").forEach((el) => el.addEventListener("change", () => {
    const d = el.getAttribute("data-d"); const t2 = el.value;
    save((cur) => { const e = cur[d] || (cur[d] = {}); setM(e, t2, t2 === baseT ? baseV : (t2 === "rate" ? 18 : 30000)); });
  }));
  main.querySelectorAll(".js-trmv").forEach((el) => el.addEventListener("change", () => {
    const d = el.getAttribute("data-d"); const mo = mOf(d); const t2 = mo ? mo.t : baseT; const raw = el.value.trim();
    if (raw === "") { save((cur) => { if (cur[d]) delete cur[d].m; }); return; }
    const v = Number(raw); if (badMargin(t2, v)) { alert(marginMsg(t2)); rerender(); return; }
    save((cur) => { const e = cur[d] || (cur[d] = {}); setM(e, t2, v); });
  }));
  main.querySelectorAll(".js-trreset").forEach((b) => b.addEventListener("click", () => save((cur) => { const e = cur[b.getAttribute("data-d")]; if (e) { delete e.p; delete e.m; } })));
  main.querySelectorAll(".js-trvis").forEach((b) => b.addEventListener("click", () => {
    const d = b.getAttribute("data-d"); const hidden = !!(R[d] && R[d].closed);
    const n = loadTourOrders().filter((x) => x.product_id === p.id && x.option_id === o.id && x.date === d && TOUR_ORDER_ACTIVE.includes(x.status)).length;
    if (!hidden && !confirm(`${d}을(를) 미노출할까요?\n프런트 달력에서 이 날짜를 고를 수 없게 됩니다.${n ? `\n이미 받은 예약 ${n}건은 그대로 유지됩니다.` : ""}`)) return;
    save((cur) => { const e = cur[d] || (cur[d] = {}); if (hidden) delete e.closed; else e.closed = true; });
  }));
  // 구간 일괄
  main.querySelectorAll(".js-tb").forEach((el) => el.addEventListener("change", () => { const k = el.getAttribute("data-k"); B[k] = el.value; if (k === "mt") { B.mv = ""; rerender(); } }));
  main.querySelectorAll(".js-tb-wd").forEach((cb) => cb.addEventListener("change", () => { B.wds = Array.from(main.querySelectorAll(".js-tb-wd")).filter((x) => x.checked).map((x) => Number(x.value)); }));
  main.querySelector(".js-tb-pick")?.addEventListener("click", () => {
    const hit = dates.filter((d) => (!B.from || d >= B.from) && (!B.to || d <= B.to) && B.wds.includes(new Date(d + "T00:00:00").getDay()));
    if (!hit.length) { alert("표시된 날짜 중 조건에 맞는 날짜가 없습니다."); return; }
    uiTourRates.sel = [...new Set(uiTourRates.sel.concat(hit))]; rerender();
  });
  main.querySelector(".js-tb-clear")?.addEventListener("click", () => { uiTourRates.sel = []; rerender(); });
  const S = () => uiTourRates.sel.slice().sort();
  const Q = () => (B.q === "ALL" ? qts : qts.filter((q) => q.id === B.q));
  const qName = () => (B.q === "ALL" ? "전체 수량유형" : (Q()[0] && Q()[0].name_en));
  main.querySelector(".js-tb-papply")?.addEventListener("click", () => {
    if (B.pamt === "" || !(Number.isInteger(Number(B.pamt)) && Number(B.pamt) >= 0)) { alert("입금가를 0 이상 정수로 입력하세요."); return; }
    const v = Number(B.pamt); if (!confirm(`선택한 ${S().length}일 · ${qName()}의 입금가를 ${v.toLocaleString()}원으로 적용할까요?`)) return;
    save((cur) => S().forEach((d) => { const e = cur[d] || (cur[d] = {}); e.p = e.p || {}; Q().forEach((q) => { if (v === Number(q.base_price)) delete e.p[q.id]; else e.p[q.id] = v; }); }));
  });
  main.querySelector(".js-tb-preset")?.addEventListener("click", () => {
    if (!confirm(`선택한 ${S().length}일 · ${qName()}의 입금가를 초기화할까요?\n(탭2 기본값 = 상속으로 돌아갑니다)`)) return;
    save((cur) => S().forEach((d) => { const e = cur[d]; if (e && e.p) Q().forEach((q) => delete e.p[q.id]); }));
  });
  main.querySelector(".js-tb-mapply")?.addEventListener("click", () => {
    const v = Number(B.mv); if (B.mv === "" || badMargin(B.mt, v)) { alert(marginMsg(B.mt)); return; }
    if (!confirm(`선택한 ${S().length}일의 마진을 ${B.mt === "rate" ? `정률 ${v}%` : `정액 ${v.toLocaleString()}원`}으로 적용할까요?`)) return;
    save((cur) => S().forEach((d) => { const e = cur[d] || (cur[d] = {}); setM(e, B.mt, v); }));
  });
  main.querySelector(".js-tb-mreset")?.addEventListener("click", () => {
    if (!confirm(`선택한 ${S().length}일의 마진을 초기화할까요?\n(탭2 기본값 = 상속으로 돌아갑니다)`)) return;
    save((cur) => S().forEach((d) => { if (cur[d]) delete cur[d].m; }));
  });
  const bulkVis = (show) => { if (!confirm(`선택한 ${S().length}일을 ${show ? "노출" : "미노출"}할까요?${show ? "" : "\n프런트 달력에서 고를 수 없게 됩니다. 이미 받은 예약은 유지됩니다."}`)) return;
    save((cur) => S().forEach((d) => { const e = cur[d] || (cur[d] = {}); if (show) delete e.closed; else e.closed = true; })); };
  main.querySelector(".js-tb-show")?.addEventListener("click", () => bulkVis(true));
  main.querySelector(".js-tb-hide")?.addEventListener("click", () => bulkVis(false));
}

/* ═══════════════ S19-D 투어 예약관리 (정책 §9 · §11 · §12 — v0.4-17 PO 2026-10-01) ═══════════════
 *  - 예약 목록 + 예약 상세 2화면. ~~출발 현황(날짜·옵션별)~~ · ~~미달 표시~~ 없음 — 최소인원은 안내용(조인 행사, 미달이어도 진행)
 *  - 결제 축 = 결제완료 / 부분환불 / 환불완료 — 취소 즉시 PG 환불(티켓과 동일). ~~환불대기~~ 없음
 *  - 예약 축 = 확정 / 부분취소 / 취소완료 — ~~이관~~ 1단계 제외
 *  - 관리자 취소 = 수량 단위 + 사유 필수: 고객 요청(무료취소 마감 기준 자동, 환불액 수정 가능) / 운영 불가 · 기타 당사 귀책(시점 무관 전액)
 *  - 관리자 정보 수정 = 기간 제한 없음(고객은 무료취소 마감까지). 변경은 이력으로만 확인(~~확인 완료~~ 없음) */
const TOUR_ORD_ST = { CONFIRMED: ["확정", "on"], PARTIAL: ["부분취소", "warn"], CANCELLED: ["취소완료", "off"], TRANSFERRED: ["이관완료(구)", "off"] };
const TOUR_PAY_ST = { // 표시는 tourPayStatus(o) — 환불 금액 기준
  paid: ["결제완료", "on"], partial_refunded: ["부분환불", "warn"], refunded: ["환불완료", "off"], refund_pending: ["환불완료", "off"] }; // refund_pending = 구 데이터 → 환불완료로 표시
const TOUR_CX_REASONS = [
  { code: "CUSTOMER_REQUEST", ko: "고객 요청", rule: "fc", desc: "고객이 전화·메일로 요청한 취소를 대신 처리. 무료취소 마감 전 = 전액 / 이후 = 0원(자동). 예외 협의 시 환불액 수정 가능" },
  { code: "OPERATION", ko: "운영 불가 (차량·가이드 수배 불가 등)", rule: "full", desc: "당사 사유 — 시점과 무관하게 전액 환불" },
  { code: "OUR_FAULT", ko: "기타 당사 귀책 (기상·운행 중단 등)", rule: "full", desc: "당사 사유 — 시점과 무관하게 전액 환불" },
];
const TOUR_CX_LABEL = { CHANGE_OF_MIND: "고객 셀프 취소", ...Object.fromEntries(TOUR_CX_REASONS.map((r) => [r.code, r.ko])) };
const TOUR_MSG_A = [{ code: "WECHAT", label: "WeChat", kind: "phone" }, { code: "WHATSAPP", label: "WhatsApp", kind: "phone" }, { code: "LINE", label: "LINE", kind: "id" }, { code: "KAKAO", label: "KakaoTalk", kind: "id" }];
const TOUR_NATIONS_A = ["Korea", "China", "Japan", "United States", "Taiwan", "Hong Kong", "Singapore", "Thailand", "Vietnam", "Philippines", "Malaysia", "Indonesia", "Other"];
let _tourOrdF = { by: "use", from: "", to: "", opt: "", type: "", st: "", pay: "", q: "" };
/** 이력 전·후 값 표시 — 문자열은 그대로, 구 데이터(객체)는 읽을 수 있게 변환(2026-10-13 대조검토 A-1) */
function tourHistVal(v) {
  if (v == null) return "-"; if (typeof v !== "object") return String(v);
  const lab = { bookers: "예약자", pickup_id: "출발지", pickup_custom: "출발 장소", dropoff_custom: "도착 장소", lang: "선호 언어", request: "요청사항" };
  const one = (k, x) => x == null ? "-" : Array.isArray(x) ? x.map((g) => (g && g.first_name ? `${g.first_name} ${g.last_name}` : g && g.place ? `${g.time || ""} ${g.place}` : JSON.stringify(g))).join(", ") : typeof x === "object" ? (x.same ? "출발 장소와 동일" : `${x.time || ""} ${x.place || ""}`.trim() || "-") : String(x);
  return Object.keys(v).map((k) => `${lab[k] || k}: ${one(k, v[k])}`).join(" / ");
}
/** 투어 형태 배지 — 조인 / 프라이빗 (S19-D 목록·상세 · PO 2026-10-13) */
function tourTypeBadge(p) { const pv = p && p.tour_type === "PRIVATE"; return `<span class="tord-type ${pv ? "pv" : "jn"}">${pv ? "프라이빗" : "조인"}</span>`; }
/** 조인 도착지 안내 — 옵션 도착지(시각순) 첫 곳 + 외 N곳 */
function tourArrGuide(op) { const a = ((op && op.itin && op.itin.arrivals) || []).filter((x) => !tourStopIsCustom(x)).slice().sort((x, y) => String(x.time).localeCompare(String(y.time))); return a.length ? `${a[0].time} ${a[0].name_en || ""}${a.length > 1 ? ` 외 ${a.length - 1}곳` : ""}` : "-"; }
function saveTourOrders(v) { localStorage.setItem(STORAGE_TOUR_ORDERS, JSON.stringify(v || [])); }
function tourOrdBadge(map, k) { const x = map[k] || [k || "-", ""]; return `<span class="tord-b ${x[1]}">${escapeHtml(x[0])}</span>`; }
/** 예약 1건의 금액 — 총 결제(취소분 포함 원금) · 환불 합계 · 실 결제 */
function tourOrderMoney(o) {
  const cx = o.cancelled || [];
  const gross = (o.qty || []).reduce((s, q) => s + q.sell_price * q.count, 0) + cx.reduce((s, c) => s + c.sell_price * c.count, 0);
  const refund = cx.reduce((s, c) => s + (c.refund != null ? Number(c.refund) : c.sell_price * c.count), 0);
  return { gross, refund, net: gross - refund };
}
function tourOrderCtx(o) {
  const p = loadTourProducts().find((x) => x.id === o.product_id) || null;
  const op = p && (p.options || []).find((x) => x.id === o.option_id) || null;
  const letter = p && op ? String.fromCharCode(65 + (p.options || []).slice().sort(tourByOrder).findIndex((x) => x.id === op.id)) : "";
  const qn = (qt) => { const q = op && (op.qty_types || []).find((x) => x.id === qt); return q ? (q.name_en || q.id) : qt; };
  const pick = op && (op.itin.departures || []).find((d) => d.id === o.pickup_id) || null;
  const fcd = p && p.free_cancel ? Number(p.free_cancel.value) || 0 : 0;
  const deadline = fcd ? tourYmd(new Date(new Date(o.date + "T00:00:00").getTime() - fcd * 86400000)) : ""; // 이 날 00:00까지 무료취소
  return { p, op, letter, qn, pick, deadline };
}
/** 결제 상태 = 환불 금액 기준 (PO 2026-10-01): 환불 0 = 결제완료 · 일부 = 부분환불 · 결제금액 전액(실 결제 0) = 환불완료 */
function tourPayStatus(o) { const m = tourOrderMoney(o); if (!m.refund) return "paid"; return m.refund >= m.gross ? "refunded" : "partial_refunded"; }
/** 날짜별 입금가·마진(S19-C 개별/상속) — 수량유형별 { deposit, margin:{t,v} } */
function tourDaySnap(pid, opt, ds, rates) {
  const e = ((rates || loadTourRates())[`${pid}|${opt.id}`] || {})[ds] || {};
  let t = opt.margin && opt.margin.type === "amount" ? "amount" : "rate", v = opt.margin ? Number(opt.margin.value) || 0 : 0;
  if (e.m != null && e.m !== "") { if (typeof e.m === "object") { t = e.m.t === "amount" ? "amount" : "rate"; v = Number(e.m.v) || 0; } else v = Number(e.m) || 0; }
  const out = {}; (opt.qty_types || []).forEach((q) => { out[q.id] = { deposit: e.p && e.p[q.id] !== undefined && e.p[q.id] !== "" ? Number(e.p[q.id]) : Number(q.base_price) || 0, margin: { t, v } }; });
  return out;
}
/** 예약 시점 입금가·마진·판매가 — 예약에 저장된 값(qty[]·cancelled[]) 우선, 없으면 현재 요금표 기준 추정(est) */
function tourOrderSnap(o, qt, c) {
  const line = (o.qty || []).find((q) => q.qty_type === qt && q.deposit != null) || (o.cancelled || []).find((x) => x.qty_type === qt && x.deposit != null);
  const sell = (((o.qty || []).find((q) => q.qty_type === qt)) || ((o.cancelled || []).find((x) => x.qty_type === qt)) || {}).sell_price || 0;
  if (line) return { deposit: Number(line.deposit) || 0, margin: line.margin || null, sell, est: false };
  const s = c && c.op ? (tourDaySnap(o.product_id, c.op, o.date)[qt] || {}) : {};
  return { deposit: s.deposit || 0, margin: s.margin || null, sell, est: true };
}
function tourMarginText(mg) { if (!mg) return "-"; return mg.t === "amount" ? `정액 ${Number(mg.v || 0).toLocaleString()}원` : `정률 ${mg.v}%`; } // PO 2026-10-01: 유형 = 정률/정액
/** 데모 예약에 예약 시점 입금가·마진 채우기(구 데이터 보정 — 상품·요금은 건드리지 않음) */
function tourPatchDemoSnaps() {
  const all = loadTourOrders(); let changed = false; const prods = loadTourProducts(); const rates = loadTourRates();
  all.filter((o) => o.demo && o.status === "CANCELLED" && !(o.cancelled || []).length && (o.qty || []).length).forEach((o) => {
    o.cancelled = o.qty.map((q) => ({ ...q, refund: q.sell_price * q.count, at: "2026-09-27T09:00:00", by: "customer", reason: "CHANGE_OF_MIND" })); o.qty = []; o.cancelled_at = "2026-09-27T09:00:00"; o.pay_status = "refunded"; changed = true; });
  all.filter((o) => o.demo).forEach((o) => { const p = prods.find((x) => x.id === o.product_id); const op = p && (p.options || []).find((x) => x.id === o.option_id); if (!op) return;
    const snap = tourDaySnap(o.product_id, op, o.date, rates);
    (o.qty || []).concat(o.cancelled || []).forEach((q) => { if (q.deposit == null && snap[q.qty_type]) { q.deposit = snap[q.qty_type].deposit; q.margin = snap[q.qty_type].margin; changed = true; } }); });
  if (changed) localStorage.setItem(STORAGE_TOUR_ORDERS, JSON.stringify(all));
}
function tourQtyText(o, qn) { const a = (o.qty || []).filter((q) => q.count > 0); return a.length ? a.map((q) => `${qn(q.qty_type)} ${q.count}`).join(" · ") : "—"; }

/* ── S19-D 예약 목록 ── */
function renderTourOrders(main) {
  ensureTourStores();
  const f = _tourOrdF;
  const prods = loadTourProducts();
  const orders = loadTourOrders().slice().sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
  const rows = orders.map((o) => ({ o, c: tourOrderCtx(o), m: tourOrderMoney(o), heads: tourOrderHeads(o) }));
  const inR = (v) => (!f.from || v >= f.from) && (!f.to || v <= f.to);
  const list = rows.filter(({ o, c }) => {
    const base = f.by === "use" ? o.date : (o.created_at || "").slice(0, 10);
    if ((f.from || f.to) && !inR(base)) return false;
    if (f.type && ((c.p && c.p.tour_type) || "JOIN") !== f.type) return false;
    if (f.st && o.status !== f.st) return false;
    if (f.pay && tourPayStatus(o) !== f.pay) return false;
    if (f.q) { const b = (o.bookers || []).map((g) => `${g.first_name} ${g.last_name} ${g.last_name} ${g.first_name} ${g.email} ${g.phone}`).join(" "); if (!`${o.id} ${b}`.toLowerCase().includes(f.q.toLowerCase())) return false; }
    return true;
  });
  const sel = (id, opts, v) => `<select class="input rsv-sel" id="${id}">${opts.map(([k, lb]) => `<option value="${escapeAttr(k)}" ${v === k ? "selected" : ""}>${escapeHtml(lb)}</option>`).join("")}</select>`;
  const cnt = (st) => rows.filter((r) => r.o.status === st).length;
  const body = list.length ? list.map(({ o, c, m, heads }) => {
    const g = (o.bookers || [])[0] || {};
    return `<tr class="tord-row js-tord" data-id="${escapeAttr(o.id)}">
      <td class="rsv-td-code">${escapeHtml(o.id)}${o.demo ? ` <span class="rsv-demo" title="데모 데이터">데모</span>` : ""}</td>
      <td>${escapeHtml(`${g.first_name || ""} ${g.last_name || ""}`.trim() || "-")}<div style="font-size:11px;color:#999">${escapeHtml(g.nationality || "-")}${(o.bookers || []).length > 1 ? ` · 외 ${(o.bookers || []).length - 1}명` : ""}</div></td>
      <td class="rsv-td-c" style="font-size:12px">${escapeHtml(g.phone || "-")}</td>
      <td><div class="tord-prod" title="${escapeAttr(c.p ? c.p.name_en : o.product_id)}">${tourTypeBadge(c.p)} ${escapeHtml(c.p ? c.p.name_en : o.product_id)}</div><div class="tord-opt" title="${escapeAttr(c.op ? c.op.name_en : o.option_id)}"><strong>${escapeHtml(c.letter)}</strong> ${escapeHtml(c.op ? c.op.name_en : o.option_id)}</div></td>
      <td class="rsv-td-c">${escapeHtml(o.date)}</td>
      <td style="font-size:12px">${escapeHtml(tourQtyText(o, c.qn))}</td>
      <td class="rsv-td-c">${tourOrdBadge(TOUR_ORD_ST, o.status)}</td>
      <td class="rsv-td-c">${tourOrdBadge(TOUR_PAY_ST, tourPayStatus(o))}</td>
      <td class="rsv-td-r">${tourWon(m.net)}${m.refund ? `<div style="font-size:11px;color:#b91c1c">환불 ${tourWon(m.refund)}</div>` : ""}</td>
      <td class="rsv-td-r" style="color:#888;font-size:12px">${rsvFmtDT(o.created_at)}</td>
      <td class="rsv-td-c"><button type="button" class="btn btn-ghost btn-sm js-tord" data-id="${escapeAttr(o.id)}">상세</button></td>
    </tr>`;
  }).join("") : `<tr><td colspan="11" class="empty" style="padding:24px">조회 조건에 맞는 투어 예약이 없습니다. (프런트에서 투어를 예약하면 표시됩니다)</td></tr>`;
  main.innerHTML = `
    <h2 class="page-title">투어 예약 <span style="font-size:12px;font-weight:400;color:#888">— S19-D · 예약관리</span></h2>
    <p class="page-desc">결제 즉시 확정(대기 없음) · 취소 즉시 환불. 행을 누르면 예약 상세(정보 수정 · 관리자 취소 · 이력)로 이동합니다. 저장소: <code>${STORAGE_TOUR_ORDERS}</code></p>
    <div class="rsv-filter card">
      <div class="rsv-filter-row">
        ${sel("tof-by", [["use", "이용일"], ["booked", "예약일"]], f.by)}
        <input class="input rsv-date" type="date" id="tof-from" value="${f.from}"><span class="rsv-sep">~</span><input class="input rsv-date" type="date" id="tof-to" value="${f.to}">
      </div>
      <div class="rsv-filter-row">
        <span class="rsv-flabel">투어 형태</span>${sel("tof-type", [["", "전체"], ["JOIN", "조인"], ["PRIVATE", "프라이빗"]], f.type)}
        <span class="rsv-flabel" style="margin-left:10px">예약상태</span>${sel("tof-st", [["", "전체"], ["CONFIRMED", "확정"], ["PARTIAL", "부분취소"], ["CANCELLED", "취소완료"]], f.st)}
        <span class="rsv-flabel" style="margin-left:10px">결제상태</span>${sel("tof-pay", [["", "전체"], ["paid", "결제완료"], ["partial_refunded", "부분환불"], ["refunded", "환불완료"]], f.pay)}
        <span class="rsv-flabel" style="margin-left:10px">통합검색</span>
        <input class="input" style="width:230px" type="text" id="tof-q" value="${escapeAttr(f.q)}" placeholder="예약번호 · 예약자명 · 이메일 · 연락처">
        <button type="button" class="btn btn-primary btn-sm" id="tof-search" style="margin-left:8px">검색</button>
        <button type="button" class="btn btn-ghost btn-sm" id="tof-reset">초기화</button>
      </div>
    </div>
    <div class="rsv-meta">총 <strong>${list.length}</strong>건 <span class="tord-sum">확정 ${cnt("CONFIRMED")} · 부분취소 ${cnt("PARTIAL")} · 취소완료 ${cnt("CANCELLED")}</span></div>
    <div class="card" style="padding:0;overflow-x:auto">
      <table class="rsv-table">
        <thead><tr><th style="width:150px">예약번호</th><th>예약자(대표)</th><th style="width:118px">연락처</th><th style="width:280px">상품 · 옵션</th><th style="width:92px">이용일</th><th style="width:150px">수량</th><th style="width:76px">예약상태</th><th style="width:76px">결제상태</th><th style="width:100px">결제금액</th><th style="width:112px">예약일시</th><th style="width:56px"></th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>`;
  const read = () => { f.by = main.querySelector("#tof-by").value; f.from = main.querySelector("#tof-from").value; f.to = main.querySelector("#tof-to").value; f.type = main.querySelector("#tof-type").value; f.st = main.querySelector("#tof-st").value; f.pay = main.querySelector("#tof-pay").value; f.q = main.querySelector("#tof-q").value.trim(); };
  main.querySelector("#tof-search").addEventListener("click", () => { read(); renderTourOrders(main); });
  main.querySelector("#tof-q").addEventListener("keydown", (e) => { if (e.key === "Enter") { read(); renderTourOrders(main); } });
  ["#tof-by", "#tof-type", "#tof-st", "#tof-pay", "#tof-from", "#tof-to"].forEach((s) => main.querySelector(s).addEventListener("change", () => { read(); renderTourOrders(main); }));
  main.querySelector("#tof-reset").addEventListener("click", () => { _tourOrdF = { by: "use", from: "", to: "", opt: "", type: "", st: "", pay: "", q: "" }; renderTourOrders(main); });
  main.querySelectorAll(".js-tord").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); location.hash = "#/tour-orders/" + encodeURIComponent(el.dataset.id); }));
}

/* ── S19-D 예약 상세 — 티켓 주문 상세(S15-B) 구성에 맞춤 (PO 2026-10-01) ──
 *  헤더 → 상품·이용 정보 → 예약자 정보 → 예약 정보 → 수량 내역(입금가·마진·판매가) → 결제·환불 내역(+취소 내역) → 처리 이력 → 관리자 취소 */
function renderTourOrderDetail(main, id) {
  ensureTourStores();
  const o = loadTourOrders().find((x) => x.id === id);
  if (!o) { renderComingSoon(main, "투어 예약을 찾을 수 없습니다.", false); return; }
  const c = tourOrderCtx(o); const m = tourOrderMoney(o); const t = c.p && c.op ? tourOptionTimes(c.p, c.op) : {};
  const today = tourTodayKst();
  const fcOpen = c.deadline && today < c.deadline;
  const cx = o.cancelled || [];
  const cByQ = {}; cx.forEach((x) => { cByQ[x.qty_type] = (cByQ[x.qty_type] || 0) + x.count; });
  const qIds = [...new Set((o.qty || []).map((q) => q.qty_type).concat(Object.keys(cByQ)))];
  const left = (qt) => ((o.qty || []).find((q) => q.qty_type === qt) || {}).count || 0;
  const booked = (qt) => left(qt) + (cByQ[qt] || 0);
  const snap = (qt) => tourOrderSnap(o, qt, c);
  const anyEst = qIds.some((qt) => snap(qt).est);
  const qtyRows = qIds.map((qt) => { const s = snap(qt);
    return `<tr><td>${escapeHtml(c.qn(qt))}</td><td class="rsv-td-r" style="color:#888">${tourWon(s.deposit)}${s.est ? "*" : ""}</td><td class="rsv-td-r">${tourWon(s.sell)}</td><td class="rsv-td-c">${booked(qt)}</td><td class="rsv-td-c" style="color:${cByQ[qt] ? "#b91c1c" : "#aaa"}">${cByQ[qt] || 0}</td><td class="rsv-td-c"><strong>${left(qt)}</strong></td></tr>`; }).join("");
  const payRows = qIds.map((qt) => { const s = snap(qt); return `<tr><td>${escapeHtml(c.qn(qt))}</td><td class="rsv-td-c">${booked(qt)}</td><td class="rsv-td-r" style="color:#888">${tourWon(s.deposit * booked(qt))}</td><td class="rsv-td-r">${tourWon(s.sell * booked(qt))}</td></tr>`; }).join("");
  const grossDeposit = qIds.reduce((s, qt) => s + snap(qt).deposit * booked(qt), 0);
  const bk = (o.bookers || []).map((g, i) => { const ms = g.messenger && TOUR_MSG_A.find((x) => x.code === g.messenger.type);
    return `<tr><td class="rsv-td-c">${i + 1}${i === 0 ? ` <span class="tord-rep">대표</span>` : ""}</td><td><strong>${escapeHtml(`${g.first_name || ""} ${g.last_name || ""}`)}</strong></td><td>${escapeHtml(g.nationality || "-")}</td><td>${escapeHtml(g.email || "-")}</td><td>${escapeHtml(g.phone || "-")}</td><td>${ms ? `${escapeHtml(ms.label)} · ${escapeHtml(g.messenger.id || "")}` : "-"}</td></tr>`; }).join("");
  const cxRows = cx.slice().sort((a, b) => (b.at || "").localeCompare(a.at || "")).map((x) => `<tr><td style="font-size:12px">${rsvFmtDT(x.at)}</td><td class="rsv-td-c">${x.by === "customer" ? "고객" : "관리자"}</td><td>${escapeHtml(c.qn(x.qty_type))} × ${x.count}</td><td>${escapeHtml(TOUR_CX_LABEL[x.reason] || x.reason || "-")}</td><td class="rsv-td-r">${tourWon(x.refund != null ? x.refund : x.sell_price * x.count)}</td></tr>`).join("");
  const hist = [{ at: o.created_at, by: "customer", summary: `예약 접수 · 결제 완료 → 확정 (${tourWon(m.gross)})` }].concat(o.history || []).concat((o.mails || []).map((x) => ({ at: x.at, by: "system", summary: `메일 발송(목업) — ${({ CONFIRMED: "예약 확정", CANCELLED: "취소·환불 안내", INFO_CHANGED: "정보 변경 확인", CHANGED: "정보 변경 확인" })[x.type] || x.type} → ${(x.to || []).length}명` })))
    .filter((h) => h.at).sort((a, b) => (b.at || "").localeCompare(a.at || ""));
  const HIST_MAX = 10; // PO 2026-10-01: 카드에는 최신 10건, 초과분은 [전체 이력 보기] 팝업
  const histRow = (h) => `<div class="tk-hist-row"><span class="tk-hist-dt">${rsvFmtDT(h.at)}</span><span class="tord-by ${h.by}">${({ customer: "고객", op: "관리자", system: "시스템" })[h.by] || h.by}</span><span class="tk-hist-tx">${escapeHtml(h.summary || "")}${h.before != null && h.after != null ? `<div class="tord-diff"><s>${escapeHtml(tourHistVal(h.before))}</s> → <b>${escapeHtml(tourHistVal(h.after))}</b></div>` : ""}</span></div>`;
  const histHtml = hist.slice(0, HIST_MAX).map(histRow).join("");
  const canCancel = (o.qty || []).some((q) => q.count > 0);
  const allCx = !canCancel;
  main.innerHTML = `
    <div style="margin-bottom:12px"><a href="#/tour-orders" class="btn btn-ghost btn-sm">← 투어 예약 목록</a></div>
    <h2 class="page-title">투어 예약 상세 <span style="font-size:12px;font-weight:400;color:#888">— S19-D · 예약관리</span></h2>
    <div class="rsv-meta" style="margin-bottom:14px">예약번호 <strong>${escapeHtml(o.id)}</strong> &nbsp;|&nbsp; 예약일시 ${rsvFmtDT(o.created_at)} &nbsp; ${tourOrdBadge(TOUR_ORD_ST, o.status)} ${tourOrdBadge(TOUR_PAY_ST, tourPayStatus(o))}${o.demo ? ` <span class="rsv-demo">데모</span>` : ""}</div>

    <div class="card tord-card"><h3>상품 · 이용 정보</h3>
      <table class="rsv-detail-tbl">
        <tr><th style="width:110px">상품</th><td colspan="3">${escapeHtml(c.p ? c.p.name_en : o.product_id)}</td></tr>
        <tr><th>투어 형태</th><td colspan="3">${tourTypeBadge(c.p)} <span style="color:#666;font-size:12px">${c.p && c.p.tour_type === "PRIVATE" ? "고객 지정 장소(출발·도착을 고객이 입력)" : "지정장소 미팅(옵션 출발지 중 고객이 선택)"}</span></td></tr>
        <tr><th>옵션</th><td colspan="3"><strong style="color:#6d28d9">${escapeHtml(c.letter)}</strong> ${escapeHtml(c.op ? c.op.name_en : o.option_id)}</td></tr>
        <tr><th>이용일</th><td>${escapeHtml(o.date)}${t.start ? ` · 운행 ${escapeHtml(tourRangeText(t))}` : ""}</td><th style="width:110px">무료취소 마감</th><td>${c.deadline ? `${escapeHtml(c.deadline)} 00:00 ${fcOpen ? `<span class="tord-b on">마감 전</span>` : `<span class="tord-b off">마감 지남</span>`}` : "-"}</td></tr>
      </table></div>

    <div class="card tord-card"><div class="tord-h"><h3>예약자 정보 <span style="font-weight:400;color:#888">(${(o.bookers || []).length}/5)</span></h3><button type="button" class="btn btn-ghost btn-sm" id="tod-edit-bk">수정</button></div>
      <table class="rsv-detail-tbl"><tr><th style="width:70px">#</th><th>이름</th><th>국적</th><th>이메일</th><th>연락처</th><th>메신저</th></tr>${bk}</table></div>

    <div class="card tord-card"><div class="tord-h"><h3>예약 정보</h3><button type="button" class="btn btn-ghost btn-sm" id="tod-edit-info">수정</button></div>
      <table class="rsv-detail-tbl">
        <tr><th style="width:110px">출발지</th><td colspan="3">${c.pick ? (tourStopIsCustom(c.pick) ? `<span class="tord-cpick">고객 지정 · 출발 가능 ${escapeHtml(tourStopTime(c.pick))}</span> ${escapeHtml(tourPickupText(o, c.pick))}` : `<strong>${escapeHtml(c.pick.time)}</strong> ${escapeHtml(c.pick.name_en || "")}`) : escapeHtml(o.pickup_id || "-")}</td></tr>
        <tr><th>도착지</th><td colspan="3">${tourArrCustom(c.op) ? `<span class="tord-cpick">고객 지정</span> ${escapeHtml(tourDropoffText(o, c.pick) || "-")}` : `${escapeHtml(tourArrGuide(c.op))} <span style="color:#999;font-size:12px">(옵션 도착지 안내 · 고객 선택 없음)</span>`}</td></tr>
        <tr><th>선호 언어</th><td colspan="3">${escapeHtml(tourCodeLabel(TOUR_GUIDE_LANGS, o.lang))}</td></tr>
        <tr><th>요청사항</th><td colspan="3">${escapeHtml(o.request || "-")}</td></tr>
      </table>
      <div class="tour-hint" style="margin-top:6px">관리자는 기간 제한 없이 수정할 수 있습니다(고객 셀프 수정은 무료취소 마감까지). 수정하면 처리 이력에 기록 + 예약자 전원에게 변경 확인 메일(목업).</div></div>

    <div class="card" style="padding:0;margin-bottom:14px;overflow-x:auto">
      <div style="padding:14px 16px 6px"><h3 style="font-size:14px;margin:0">수량 내역 <span style="color:#888;font-weight:400">(${qIds.reduce((s, qt) => s + booked(qt), 0)}개)</span> <span class="badge" style="background:#fef3c7;color:#92400e">입금가 = 원가(어드민 전용)</span> <span class="badge" style="background:#f1f1ec;color:#666">입금가 · 판매가 = 예약 시점 값</span></h3></div>
      <table class="rsv-table">
        <thead><tr><th>수량유형</th><th style="width:100px">입금가</th><th style="width:100px">판매가</th><th style="width:70px">예약</th><th style="width:70px">취소</th><th style="width:70px">잔여</th></tr></thead>
        <tbody>${qtyRows}</tbody>
      </table>
      ${anyEst ? `<div style="padding:8px 16px 0;font-size:11.5px;color:#b45309">* 예약 시점 값이 저장되지 않은 예약입니다 — 현재 요금표(S19-C) 기준으로 표시합니다.</div>` : ""}
      <div style="height:10px"></div>
    </div>

    <div class="card" style="padding:0;margin-bottom:14px;overflow-x:auto">
      <div style="padding:14px 16px 6px"><h3 style="font-size:14px;margin:0">결제 · 환불 내역</h3></div>
      <table class="rsv-table">
        <thead><tr><th>수량유형</th><th style="width:100px">수량</th><th style="width:120px">입금가 합</th><th style="width:130px">판매가 합</th></tr></thead>
        <tbody>${payRows}</tbody>
        <tfoot>
          <tr class="tk-pay-total"><td>총 결제금액</td><td></td><td class="rsv-td-r" style="color:#888">${tourWon(grossDeposit)}</td><td class="rsv-td-r"><strong>${tourWon(m.gross)}</strong></td></tr>
          ${m.refund || cx.length ? `<tr class="tk-pay-refund"><td colspan="3">환불액 (${allCx ? "전체취소" : "부분취소"})</td><td class="rsv-td-r" style="color:#c0392b">−${tourWon(m.refund)}</td></tr>
          <tr class="tk-pay-net"><td colspan="3">실 결제금액</td><td class="rsv-td-r"><strong>${tourWon(m.net)}</strong></td></tr>` : ""}
        </tfoot>
      </table>
      <div style="padding:8px 16px 14px;font-size:12px;color:#888">결제수단 · 신용카드 (목업) · 취소 시 PG 즉시 환불 · 정산은 관리자 수기 처리(1단계)</div>
      ${cxRows ? `<div style="padding:0 16px 16px"><h4 class="tord-sub" style="margin-top:0">취소 내역</h4><table class="rsv-detail-tbl"><tr><th style="width:130px">일시</th><th style="width:70px">처리</th><th>수량</th><th>사유</th><th style="width:110px">환불액</th></tr>${cxRows}</table></div>` : ""}
    </div>

    <div class="card tord-card"><h3>처리 이력 <span style="font-weight:400;color:#888">(${hist.length}건${hist.length > HIST_MAX ? ` · 최신 ${HIST_MAX}건 표시` : ""})</span></h3><div class="tord-hist">${histHtml || `<div class="empty">이력이 없습니다.</div>`}</div>
      ${hist.length > HIST_MAX ? `<div style="margin-top:12px;text-align:center"><button type="button" class="btn btn-ghost btn-sm" id="tod-hist-all">전체 이력 보기 (${hist.length}건)</button></div>` : ""}</div>

    <div class="card" style="padding:16px">
      <h3 style="font-size:14px;margin:0 0 8px">관리자 취소</h3>
      <p style="font-size:12.5px;color:#555;margin:0 0 12px;line-height:1.7">수량유형별 <strong>수량 단위</strong>로 취소합니다(전부 = 예약 전체 취소). <strong>사유 필수</strong> — 고객 요청(무료취소 마감 기준 자동 · 환불액 수정 가능) / 운영 불가 · 기타 당사 귀책(시점 무관 전액). 확인 즉시 PG 환불(목업)되며 되돌릴 수 없습니다.</p>
      ${canCancel ? `<button type="button" class="btn btn-primary" id="tod-cancel">부분취소 / 취소 처리</button>` : `<button type="button" class="btn" disabled style="opacity:.5">취소 가능한 수량 없음</button>`}
    </div>`;
  const rerender = () => renderTourOrderDetail(main, id);
  main.querySelector("#tod-edit-info").addEventListener("click", () => tourEditInfoModal(o.id, rerender));
  main.querySelector("#tod-edit-bk").addEventListener("click", () => tourEditBookersModal(o.id, rerender));
  main.querySelector("#tod-cancel")?.addEventListener("click", () => tourAdminCancelModal(o.id, rerender));
  main.querySelector("#tod-hist-all")?.addEventListener("click", () => tourModal(`처리 이력 — ${escapeHtml(o.id)} <span style="font-size:13px;font-weight:400;color:#888">(${hist.length}건 · 최신순)</span>`,
    `<div class="tord-hist tord-hist-all">${hist.map(histRow).join("")}</div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button type="button" class="btn btn-ghost" id="toh-x">닫기</button></div>`,
    (dim, close) => dim.querySelector("#toh-x").addEventListener("click", close), 760));
}
function tourOrderMutate(id, fn) { const all = loadTourOrders(); const o = all.find((x) => x.id === id); if (!o) return null; const r = fn(o); saveTourOrders(all); return r; }

/** 관리자 정보 수정 — 출발지(고객 지정이면 시간·장소) · 도착(고객 지정) · 선호 언어 · 요청사항 (기간 제한 없음) */
function tourEditInfoModal(id, done) {
  const o = loadTourOrders().find((x) => x.id === id); const c = tourOrderCtx(o);
  const deps = c.op ? c.op.itin.departures : []; const langs = (c.p && c.p.guide_langs) || [o.lang]; const arrC = tourArrCustom(c.op);
  const pk0 = tourPickupOf(o) || { time: "", place: "" }; const dp0 = o.dropoff_custom || { place: "" };
  tourModal(`예약 정보 수정 — ${escapeHtml(o.id)}`, `
    <div class="tour-lbl">출발지</div><select class="input" id="tei-pick" style="width:100%">${deps.map((d) => `<option value="${escapeAttr(d.id)}" ${d.id === o.pickup_id ? "selected" : ""}>${escapeHtml(tourStopTime(d))} ${escapeHtml(d.name_en || "")}${tourStopIsCustom(d) ? " (고객 지정)" : ""}</option>`).join("")}</select>
    <div class="tour-hint" id="tei-note" style="margin-top:4px"></div>
    <div id="tei-pc" class="tei-pc-row" style="margin-top:6px"><select class="input" id="tei-pc-time"></select><input class="input" id="tei-pc-place" placeholder="출발 장소(호텔명·주소)" value="${escapeAttr(pk0.place || "")}"></div>
    ${arrC ? `<div class="tour-lbl" style="margin-top:10px">도착 장소 <span class="tord-cpick">고객 지정</span></div>
      <input class="input" id="tei-dp-place" style="width:100%;margin-top:4px" placeholder="도착 장소(호텔명·주소)" value="${escapeAttr(dp0.same ? (pk0.place || "") : (dp0.place || ""))}">` : ""}
    <div class="tour-lbl" style="margin-top:10px">선호 언어</div><select class="input" id="tei-lang" style="width:100%">${langs.map((l) => `<option value="${l}" ${l === o.lang ? "selected" : ""}>${escapeHtml(tourCodeLabel(TOUR_GUIDE_LANGS, l))}</option>`).join("")}</select>
    <div class="tour-lbl" style="margin-top:10px">요청사항 <span style="color:#999;font-weight:400">(최대 200자)</span></div><textarea class="input" id="tei-req" maxlength="200" rows="3" style="width:100%">${escapeHtml(o.request || "")}</textarea>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px"><button type="button" class="btn btn-ghost" id="tei-x">닫기</button><button type="button" class="btn btn-primary" id="tei-ok">저장</button></div>`, (dim, close) => {
    const $q = (sel) => dim.querySelector(sel);
    const curStop = () => deps.find((x) => x.id === $q("#tei-pick").value);
    const drawPc = () => { // 고객 지정 출발지 — 시간(10분 단위) · 장소 1곳
      const d = curStop(); const box = $q("#tei-pc");
      box.style.display = tourStopIsCustom(d) ? "" : "none"; if (!tourStopIsCustom(d)) return;
      const cur = $q("#tei-pc-time").value || pk0.time;
      $q("#tei-pc-time").innerHTML = `<option value="">--:--</option>` + tourPickupSlots(d).map((t) => `<option ${cur === t ? "selected" : ""}>${t}</option>`).join("");
    };
    const note = () => { const d = curStop(); $q("#tei-note").textContent = d && d.id !== o.pickup_id && !tourStopIsCustom(d) ? `출발 시각이 ${d.time}(으)로 바뀝니다. 변경 확인 메일에 새 출발 시각이 표기됩니다.` : tourStopIsCustom(d) ? `출발 가능 시간 ${tourStopTime(d)} 안에서 10분 단위로 고릅니다.` : ""; drawPc(); };
    $q("#tei-pick").addEventListener("change", note); 
    note();
    $q("#tei-x").addEventListener("click", close);
    $q("#tei-ok").addEventListener("click", () => {
      const nv = { pickup_id: $q("#tei-pick").value, lang: $q("#tei-lang").value, request: $q("#tei-req").value.trim().slice(0, 200) };
      const pn = (pid) => { const d = deps.find((x) => x.id === pid); return d ? `${tourStopTime(d)} ${d.name_en || ""}` : pid || "-"; };
      const diffs = [];
      if (nv.pickup_id !== o.pickup_id) diffs.push({ k: "출발지", b: pn(o.pickup_id), a: pn(nv.pickup_id) });
      const cd = curStop(); let npc = null, ndp = null;
      if (tourStopIsCustom(cd)) {
        npc = { time: $q("#tei-pc-time").value, place: $q("#tei-pc-place").value.trim() };
        if (!tourPickupSlots(cd).includes(npc.time) || !npc.place) { alert(`출발 시간(${tourStopTime(cd)} 안)과 출발 장소를 입력하세요.`); return; }
      }
      if (arrC) {
        ndp = { place: $q("#tei-dp-place").value.trim() };
        if (!ndp.place) { alert("도착 장소(호텔명·주소)를 입력하세요."); return; }
      }
      const pcTxt = (x) => (x ? `${x.time} ${x.place}` : "-");
      if (JSON.stringify(npc) !== JSON.stringify(tourPickupOf(o))) diffs.push({ k: "출발 장소", b: pcTxt(tourPickupOf(o)), a: pcTxt(npc) });
      if (arrC && JSON.stringify(ndp) !== JSON.stringify(o.dropoff_custom || null)) diffs.push({ k: "도착 장소", b: tourDropoffText(o, c.pick), a: tourDropoffText({ ...o, pickup_custom: npc, dropoff_custom: ndp }, cd) });
      if (nv.lang !== o.lang) diffs.push({ k: "선호 언어", b: tourCodeLabel(TOUR_GUIDE_LANGS, o.lang), a: tourCodeLabel(TOUR_GUIDE_LANGS, nv.lang) });
      if (nv.request !== (o.request || "")) diffs.push({ k: "요청사항", b: o.request || "-", a: nv.request || "-" });
      if (!diffs.length) { alert("변경된 내용이 없습니다."); return; }
      const now = new Date().toISOString();
      tourOrderMutate(id, (x) => { Object.assign(x, nv); if (npc) x.pickup_custom = npc; else delete x.pickup_custom; if (ndp) x.dropoff_custom = ndp; x.history = x.history || []; diffs.forEach((d) => x.history.push({ at: now, by: "op", type: "EDIT_INFO", summary: `관리자 수정 — ${d.k}`, before: d.b, after: d.a })); x.mails = x.mails || []; x.mails.push({ type: "INFO_CHANGED", to: (x.bookers || []).map((g) => g.email), at: now }); });
      close(); done(); alert(`저장했습니다. ${diffs.map((d) => d.k).join(" · ")} 변경 · 예약자 전원에게 변경 확인 메일 발송(목업)`);
    });
  }, 480);
}

/** 관리자 예약자 수정 — 1~5명, 1번(대표) 삭제 불가, 기간 제한 없음 */
function tourEditBookersModal(id, done) {
  const o = loadTourOrders().find((x) => x.id === id);
  let rows = tourClone(o.bookers || []).map((g) => ({ ...g, messenger: g.messenger ? { ...g.messenger } : null }));
  tourModal(`예약자 정보 수정 — ${escapeHtml(o.id)}`, `<div id="teb-body"></div>
    <div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px"><button type="button" class="btn btn-ghost btn-sm" id="teb-add">+ 예약자 추가</button><span><button type="button" class="btn btn-ghost" id="teb-x">닫기</button> <button type="button" class="btn btn-primary" id="teb-ok">저장</button></span></div>`, (dim, close) => {
    const body = dim.querySelector("#teb-body");
    const draw = () => {
      body.innerHTML = rows.map((g, i) => `<div class="teb-card" data-i="${i}"><div class="teb-h"><strong>예약자 ${i + 1}</strong>${i === 0 ? ` <span class="tord-rep">대표 · 삭제 불가</span>` : `<button type="button" class="btn btn-ghost btn-sm js-teb-del" data-i="${i}" style="color:#dc2626">삭제</button>`}</div>
        <div class="teb-g">
          <label>영문 성 *<input class="input js-teb" data-k="last_name" value="${escapeAttr(g.last_name || "")}"></label>
          <label>영문 이름 *<input class="input js-teb" data-k="first_name" value="${escapeAttr(g.first_name || "")}"></label>
          <label>국적 *<select class="input js-teb" data-k="nationality"><option value="">선택</option>${TOUR_NATIONS_A.map((n) => `<option ${g.nationality === n ? "selected" : ""}>${n}</option>`).join("")}</select></label>
          <label>이메일 *<input class="input js-teb" data-k="email" value="${escapeAttr(g.email || "")}"></label>
          <label>연락처 *<input class="input js-teb" data-k="phone" value="${escapeAttr(g.phone || "")}" placeholder="+82 1012345678"></label>
          <label>메신저<span style="display:flex;gap:4px"><select class="input js-teb" data-k="mtype" style="width:110px"><option value="">없음</option>${TOUR_MSG_A.map((x) => `<option value="${x.code}" ${g.messenger && g.messenger.type === x.code ? "selected" : ""}>${x.label}</option>`).join("")}</select><input class="input js-teb" data-k="mid" value="${escapeAttr((g.messenger && g.messenger.id) || "")}" placeholder="${g.messenger ? ((TOUR_MSG_A.find((x) => x.code === g.messenger.type) || {}).kind === "phone" ? "전화번호" : "아이디") : "메신저 선택 후 입력"}" ${g.messenger ? "" : "disabled"}></span></label>
        </div><div class="teb-err"></div></div>`).join("");
      dim.querySelector("#teb-add").disabled = rows.length >= 5;
      body.querySelectorAll(".js-teb").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", () => {
        const g = rows[Number(el.closest(".teb-card").dataset.i)]; const k = el.dataset.k;
        if (k === "mtype") { g.messenger = el.value ? { type: el.value, id: (g.messenger && g.messenger.id) || "" } : null; draw(); return; }
        if (k === "mid") { if (g.messenger) g.messenger.id = el.value; return; }
        g[k] = el.value;
      }));
      body.querySelectorAll(".js-teb-del").forEach((b) => b.addEventListener("click", () => { rows.splice(Number(b.dataset.i), 1); draw(); }));
    };
    draw();
    dim.querySelector("#teb-add").addEventListener("click", () => { if (rows.length < 5) { rows.push({ last_name: "", first_name: "", nationality: "", email: "", phone: "", messenger: null }); draw(); } });
    dim.querySelector("#teb-x").addEventListener("click", close);
    dim.querySelector("#teb-ok").addEventListener("click", () => {
      let bad = 0;
      body.querySelectorAll(".teb-card").forEach((card) => { const g = rows[Number(card.dataset.i)]; const e = [];
        if (!/^[A-Za-z][A-Za-z \-']*$/.test((g.last_name || "").trim()) || !/^[A-Za-z][A-Za-z \-']*$/.test((g.first_name || "").trim())) e.push("영문 성·이름");
        if (!g.nationality) e.push("국적"); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((g.email || "").trim())) e.push("이메일 형식"); { const pm = /^\+\d{1,4}\s+(.+)$/.exec((g.phone || "").trim()); if (!pm || !/^\d{6,15}$/.test(pm[1].replace(/[\s-]/g, ""))) e.push("연락처(+국가번호 띄우고 숫자 6~15자리)"); }
        if (g.messenger && !(g.messenger.id || "").trim()) e.push("메신저 아이디/전화번호");
        card.querySelector(".teb-err").textContent = e.length ? `확인 필요: ${e.join(" · ")}` : ""; if (e.length) bad++; });
      if (bad) return;
      const fmt = (g) => `${(g.first_name || "").trim()} ${(g.last_name || "").trim().toUpperCase()} · ${g.nationality} · ${(g.email || "").trim()} · ${(g.phone || "").trim()}${g.messenger ? ` · ${g.messenger.type} ${g.messenger.id}` : ""}`;
      const clean = rows.map((g) => ({ last_name: g.last_name.trim().toUpperCase(), first_name: g.first_name.trim().toUpperCase(), nationality: g.nationality, email: g.email.trim(), phone: g.phone.trim(), messenger: g.messenger ? { type: g.messenger.type, id: g.messenger.id.trim() } : null }));
      const before = (o.bookers || []).map(fmt).join(" / "), after = clean.map(fmt).join(" / ");
      if (before === after) { alert("변경된 내용이 없습니다."); return; }
      const now = new Date().toISOString();
      tourOrderMutate(id, (x) => { x.bookers = clean; x.history = x.history || []; x.history.push({ at: now, by: "op", type: "EDIT_BOOKERS", summary: `관리자 수정 — 예약자 정보 (${(o.bookers || []).length}명 → ${clean.length}명)`, before, after }); x.mails = x.mails || []; x.mails.push({ type: "INFO_CHANGED", to: clean.map((g) => g.email), at: now }); });
      close(); done(); alert("저장했습니다. 예약자 전원에게 변경 확인 메일 발송(목업)");
    });
  }, 760);
}

/** 관리자 취소 — 수량 단위 + 사유 필수. 취소 즉시 PG 환불(목업) */
function tourAdminCancelModal(id, done) {
  const o = loadTourOrders().find((x) => x.id === id); const c = tourOrderCtx(o);
  const today = tourTodayKst(); const fcOpen = c.deadline && today < c.deadline;
  const lines = (o.qty || []).filter((q) => q.count > 0).map((q) => ({ qt: q.qty_type, unit: q.sell_price, max: q.count }));
  const sel = Object.fromEntries(lines.map((l) => [l.qt, 0]));
  let reason = "", manual = null; // manual = OP가 직접 고친 환불액(고객 요청만)
  tourModal(`관리자 취소 — ${escapeHtml(o.id)}`, `
    <div class="tour-lbl">취소할 수량</div>
    <div class="tac-lines">${lines.map((l) => `<div class="tac-line" data-q="${escapeAttr(l.qt)}"><span>${escapeHtml(c.qn(l.qt))} <em>${tourWon(l.unit)} · 잔여 ${l.max}</em></span><span class="tac-step"><button type="button" class="btn btn-ghost btn-sm js-tac" data-d="-1">−</button><b>0</b><button type="button" class="btn btn-ghost btn-sm js-tac" data-d="1">+</button><button type="button" class="btn btn-ghost btn-sm js-tac-all">전부</button></span></div>`).join("")}</div>
    <div class="tour-lbl" style="margin-top:12px">취소 사유 <span style="color:#dc2626">*</span></div>
    <select class="input" id="tac-reason" style="width:100%"><option value="">사유를 선택하세요</option>${TOUR_CX_REASONS.map((r) => `<option value="${r.code}">${escapeHtml(r.ko)}</option>`).join("")}</select>
    <div class="tour-hint" id="tac-desc" style="margin-top:4px">무료취소 마감 ${c.deadline ? `${c.deadline} 00:00 — ${fcOpen ? "마감 전" : "마감 지남"}` : "-"}</div>
    <div class="tac-refund"><span>환불액</span><input class="input" id="tac-amt" type="number" min="0" step="10" disabled style="width:140px;text-align:right"><span id="tac-auto" class="tour-hint"></span></div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px"><button type="button" class="btn btn-ghost" id="tac-x">닫기</button><button type="button" class="btn tord-cxbtn" id="tac-ok" disabled>취소 실행</button></div>`, (dim, close) => {
    const sum = () => lines.reduce((s, l) => s + sel[l.qt] * l.unit, 0), cnt = () => lines.reduce((s, l) => s + sel[l.qt], 0);
    const rule = () => (TOUR_CX_REASONS.find((r) => r.code === reason) || {}).rule;
    const auto = () => (rule() === "full" ? sum() : rule() === "fc" ? (fcOpen ? sum() : 0) : 0);
    const amtEl = dim.querySelector("#tac-amt");
    const refresh = () => {
      dim.querySelectorAll(".tac-line").forEach((row) => { row.querySelector("b").textContent = sel[row.dataset.q]; });
      const r = TOUR_CX_REASONS.find((x) => x.code === reason);
      dim.querySelector("#tac-desc").textContent = r ? r.desc : `무료취소 마감 ${c.deadline ? `${c.deadline} 00:00 — ${fcOpen ? "마감 전" : "마감 지남"}` : "-"}`;
      amtEl.disabled = rule() !== "fc" || !cnt(); // 고객 요청만 환불액 수정 가능(예외 협의)
      if (rule() !== "fc") manual = null;
      const v = manual != null ? Math.min(manual, sum()) : auto();
      if (document.activeElement !== amtEl) amtEl.value = cnt() && reason ? v : "";
      dim.querySelector("#tac-auto").textContent = cnt() && reason ? `자동 계산 ${tourWon(auto())}${manual != null && manual !== auto() ? " · 직접 수정됨" : ""}` : "";
      dim.querySelector("#tac-ok").disabled = !cnt() || !reason;
    };
    dim.querySelectorAll(".tac-line").forEach((row) => { const l = lines.find((x) => x.qt === row.dataset.q);
      row.querySelectorAll(".js-tac").forEach((b) => b.addEventListener("click", () => { sel[l.qt] = Math.max(0, Math.min(l.max, sel[l.qt] + Number(b.dataset.d))); manual = null; refresh(); }));
      row.querySelector(".js-tac-all").addEventListener("click", () => { sel[l.qt] = l.max; manual = null; refresh(); }); });
    dim.querySelector("#tac-reason").addEventListener("change", (e) => { reason = e.target.value; manual = null; refresh(); });
    amtEl.addEventListener("input", () => { const v = Math.floor(Number(amtEl.value)); manual = Number.isFinite(v) && v >= 0 ? v : 0; refresh(); });
    dim.querySelector("#tac-x").addEventListener("click", close);
    dim.querySelector("#tac-ok").addEventListener("click", () => {
      const n = cnt(), total = sum(); if (!n || !reason) return;
      const refund = Math.max(0, Math.min(total, manual != null ? manual : auto()));
      const allOut = lines.every((l) => sel[l.qt] === l.max);
      if (!confirm(`${allOut ? "예약 전체" : `${n}개`}를 취소합니다.\n사유: ${TOUR_CX_LABEL[reason]}\n환불액: ${tourWon(refund)} (PG 즉시 환불 · 목업)\n\n취소 후 되돌릴 수 없습니다.`)) return;
      const now = new Date().toISOString(); const picked = lines.filter((l) => sel[l.qt] > 0);
      let rest = refund; // 환불액을 수량유형별로 나눠 기록(직접 수정 시 비율 배분, 끝 행에 나머지)
      tourOrderMutate(id, (x) => {
        x.cancelled = x.cancelled || [];
        picked.forEach((l, i) => { const k = sel[l.qt]; const share = i === picked.length - 1 ? rest : Math.floor(total ? refund * (l.unit * k) / total : 0); rest -= share;
          const q = x.qty.find((y) => y.qty_type === l.qt); q.count -= k; x.cancelled.push({ qty_type: l.qt, count: k, sell_price: l.unit, deposit: q.deposit, margin: q.margin, refund: share, at: now, by: "op", reason }); });
        x.qty = x.qty.filter((q) => q.count > 0);
        x.status = x.qty.length ? "PARTIAL" : "CANCELLED"; x.cancelled_at = now;
        x.pay_status = tourPayStatus(x); // 환불 금액 기준(PO)
        x.history = x.history || []; x.history.push({ at: now, by: "op", type: "CANCEL", summary: `관리자 취소 — ${picked.map((l) => `${c.qn(l.qt)} ${sel[l.qt]}`).join(" · ")} · 사유 ${TOUR_CX_LABEL[reason]} · 환불 ${tourWon(refund)}` });
        x.mails = x.mails || []; x.mails.push({ type: "CANCELLED", to: (x.bookers || []).map((g) => g.email), at: now });
      });
      close(); done(); alert(`취소했습니다. 환불 ${tourWon(refund)} (PG 즉시 환불 · 목업) · 예약자 전원에게 취소·환불 안내 메일 발송(목업)`);
    });
    refresh();
  }, 520);
}

window.addEventListener("DOMContentLoaded", () => {
  ensureFacilityStores();
  ensureRoomMasters();
  ensureTicketStores();
  ensureFaqStores();
  ensureTourStores();
  boot();
});

/* 프런트 폴더 사진 경로 보정 (12-02) — 시드의 사진 경로는 프런트 기준(assets/d3/…)이라 어드민 폴더에서는 깨짐.
   사진을 못 불러오면 프런트 폴더(../front-prototype/ · 배포 ../front/)에서 다시 찾는다. 업로드한 사진(Cloudinary·base64)에는 영향 없음 */
window.addEventListener("error", (e) => {
  const im = e.target; if (!im || im.tagName !== "IMG") return;
  const raw = im.dataset.fxRaw || im.getAttribute("src") || ""; if (!/^(\.\/)?assets\//.test(raw)) return;
  im.dataset.fxRaw = raw;
  const tried = Number(im.dataset.fxTry || 0); const bases = ["../front-prototype/", "../front/"];
  if (tried >= bases.length) return;
  im.dataset.fxTry = String(tried + 1);
  im.src = bases[tried] + raw.replace(/^\.\//, "");
}, true);
