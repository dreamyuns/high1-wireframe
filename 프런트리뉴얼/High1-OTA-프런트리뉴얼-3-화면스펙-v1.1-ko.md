# High1 OTA — 프런트 디자인 리뉴얼 ③ 화면별 상세 스펙 v1.1

- 문서 버전: v1.1 (2026-12-03)
- 기준 프로토타입: 프런트 **v0.8.159** · 리조트 지도 v1.1 · 셔틀버스 v7
- 프로토타입 주소: https://high1-prototype.netlify.app/front/
- 함께 보는 문서
  - ① 변경 요약 — `High1-OTA-프런트리뉴얼-1-변경요약-v1.1-ko.md` (항목 번호 C-01 등)
  - ② 디자인 가이드 — `High1-OTA-프런트리뉴얼-2-디자인가이드-v1.1-ko.md` (색·크기·부품)

---

## 0. 이 문서를 읽는 방법

**기준:** 화면 모양과 동작은 프로토타입을 따릅니다. 예약·결제·취소 규칙, 금액 계산, 데이터는 지금 라이브 로직을 그대로 씁니다.
문서와 프로토타입이 다르면 **프로토타입을 따릅니다.**

- 절 번호는 ① 변경 요약 표의 「③」 칸 번호와 같습니다.
- 각 절의 순서
  1. **화면 주소 · 들어오는 길**
  2. **구성** — 위에서 아래 순서
  3. **입력 항목** — 필수 여부 · 검사 규칙 · 틀렸을 때 문구
  4. **동작** — 버튼을 누르거나 값을 바꿨을 때
  5. **프로토타입에서 보는 법** — 그 상태를 직접 띄우는 방법
- 화면 문구는 **영문이 기준**이라 영문 그대로 적었습니다. 간체·번체는 프로토타입 화면에서 볼 수 있습니다.
- 「지금 개발환경과 같음」이라고 적은 부분은 동작을 바꾸지 않습니다. 모양만 ②를 따릅니다.
- 프로토타입 시작 방법(시드 데이터 · 데모 계정)은 ① 1장에 있습니다.

**프로토타입에서만 쓰는 것 (개발 대상 아님)**

- 결제 카드 입력은 목업입니다. 화면의 「Prototype only — no real charge (PG mock).」 줄은 만들지 않습니다.
- 인증번호는 아무 6자리 숫자나 통과합니다. 보라색 「Prototype: …」 줄은 만들지 않습니다.
- 비밀번호 화면의 「Demo account password is pre-filled.」 줄은 만들지 않습니다.
- 데이터는 브라우저(localStorage)에 저장됩니다. 실제로는 서버 데이터를 씁니다.

---

## 1. 공통

### 1.1 상단 메뉴 (PC)

**구성 (왼쪽 → 오른쪽)**

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 로고 | 누르면 홈(`/`) |
| 2 | **Stays** | 하위: `Hotel` → 호텔 목록 · `Condominium` → 콘도 목록 |
| 3 | **Tickets** | 하위: 노출 중인 티켓 1단계 카테고리 전체(어드민 순서) → 각 카테고리 목록 |
| 4 | **Tours** | 하위: 노출 상품이 1개 이상 있는 투어 카테고리(어드민 순서) → 각 카테고리 화면 |
| 5 | **Travel info** | 하위: `CS Center` · `Resort Map` · `Shuttle Bus` · `FAQ` · `Notices` |
| 6 | 언어 | 1.3 참고 |
| 7 | 로그인 전: **[Sign in]** / 로그인 후: **My page** | My page 하위: `Profile` · `My bookings` · `Log out` |

- 메뉴 이름은 C-02대로 바꿉니다: Accommodation → Stays · Ticket → Tickets · Tour → Tours · Info → Travel info.
- 하위 줄마다 왼쪽에 선 아이콘, 오른쪽에 `›`가 붙습니다(아이콘 종류는 ② 4.1).

**동작**

- 1단계 메뉴를 **누르면** 하위 상자가 열립니다. 한 번에 하나만 열립니다.
- 열린 메뉴 아래에 보라 선(높이 2)이 붙습니다. 다른 메뉴를 열면 선이 그 메뉴 아래로 미끄러지듯 옮겨 갑니다.
- 메뉴 밖을 누르거나 언어 버튼을 누르면 닫힙니다.
- **로그인 상태 표시 (C-04)**
  - 로그인 전: [Sign in]만 보이고 My page는 숨깁니다.
  - 로그인 후: My page만 보이고 [Sign in]은 숨깁니다.
- `Log out`을 누르면 확인 팝업(1.6)이 뜹니다.
  - 문구 「Do you want to log out?」 · 버튼 [Cancel] [Log out]
  - [Log out]을 누르면 로그아웃하고 홈으로 갑니다.
- 화면 폭 768–1279에서는 언어와 My page 글자를 숨기고 아이콘만 보입니다.

**프로토타입에서 보는 법:** 아무 화면에서 1단계 메뉴를 누릅니다. 로그인 전후는 데모 계정으로 로그인해서 비교합니다.

### 1.2 휴대폰 메뉴판 (767 이하)

**상단 줄 (메뉴판 밖):** 로고 · 🌐 언어 코드(예: `EN`) · 로그인 전 [Sign in] · ≡ 버튼

**≡ 버튼을 누르면 오른쪽에서 메뉴판이 열립니다**

| 위치 | 요소 | 동작 |
|---|---|---|
| 맨 위 왼쪽 | **⌂ Home** | 누르면 홈으로 가고 메뉴판이 닫힘 |
| 맨 위 오른쪽 | × | 메뉴판 닫기 |
| 그 아래 (로그인 전) | [Sign in] | 로그인 화면으로 |
| 목록 | Stays · Tickets · Tours · Travel info · (로그인 후) My page | 줄을 누르면 하위 메뉴가 펼쳐짐 |
| 맨 아래 (로그인 후) | [Log out] | 1.1과 같은 확인 팝업 |

- 로그인 상태에서 메뉴판을 열면 **My page가 맨 위에 펼쳐진 채** 나옵니다. 나머지 메뉴는 닫혀 있습니다.
- 하위 메뉴를 고르면 그 화면으로 가면서 메뉴판이 닫힙니다.
- 화면 주소가 바뀌면 메뉴판은 항상 닫힙니다.

**프로토타입에서 보는 법:** 브라우저 폭을 767px 이하로 줄이고 ≡를 누릅니다.

### 1.3 언어 선택

**언어 목록 (순서 고정)**

| 화면 이름 | 오른쪽 코드 |
|---|---|
| English | EN |
| 简体中文 | ZH |
| 繁體中文 | 繁 |
| 한국어 | KO |

- **PC:** 버튼(지구본 + 지금 언어 이름 + 화살표)을 누르면 아래로 펼침 목록이 열립니다.
  - 목록 맨 위 머리글: `LANGUAGE`
  - 고른 언어 줄은 연보라 바탕 + 보라 굵은 글자
  - 목록 밖을 누르거나 Esc를 누르면 닫힘
- **휴대폰:** 상단의 「🌐 코드」를 누르면 아래에서 목록 시트가 올라옵니다.
  - 딤을 누르거나 × · Esc로 닫힘
- 언어를 고르면 목록이 닫히고 화면 전체가 그 언어로 바뀝니다. 지금 화면은 그대로 둡니다.

### 1.4 하단 정보

**구성**

| 영역 | 내용 |
|---|---|
| 왼쪽 | 로고 · 주소 `265 HIGH1-GIL, SABUK-EUP, JEONGSEON-GUN, GANGWON STATE, SOUTH KOREA` · `TEL +82-1588-7789, +82-033-590-7700` · `COPYRIGHT(C) 2019 BY KANGWON LAND,INC. ALL RIGHTS RESERVED.` |
| 가운데 | 세로 구분선 |
| 오른쪽 | `Inquiries` · `We will help relieve any issues that you have when using High1.` · `CS Email : cs@high1global.com` · `WhatsApp : +82 10 3279 1687` |

- 문구·연락처는 지금 개발환경과 같습니다. 모양만 ② 2.4를 따릅니다.
- 휴대폰에서는 세로로 쌓고 구분선은 숨깁니다.

### 1.5 금액 · 날짜 표기

| 항목 | 규칙 | 예 | 쓰는 곳 |
|---|---|---|---|
| 금액 | `KRW` + 한 칸 + 숫자 (C-08) | `KRW 140,800` | 사이트 전체 |
| 최저가 | 금액 뒤에 ` ~` | `KRW 140,800 ~` | 상세의 가격 상자 · 하단 바 |
| 카드 가격 단위 | 숙소 = 고른 박수 합계 `/ 1 night` · `/ N nights` · 티켓 `/ ticket` · 투어 `/ person` | `KRW 250,000 / 2 nights` | 검색 결과 카드 |
| 짧은 날짜 | `MM.DD(요일)` (C-09) | `12.07(Mon)` | 검색 칸 · 달력 요약 · 카드 |
| 긴 날짜 | `YYYY.MM.DD(요일)` (C-09) | `2026.12.07(Mon)` | 예약·구매·결제·완료 화면 · 취소 안내 · 사용기간 |
| 기간 | `시작 – 끝 · N night(s)` | `12.07(Mon) – 12.08(Tue) · 1 night` | 숙소 검색 칸 · 달력 요약 |
| 공지 날짜 | `YYYY.MM.DD` | `2026.10.26` | 공지 목록·상세·팝업 |

- 가격 위 라벨은 상품 구분 없이 `MEMBER RATE`입니다. 로그인한 회원만 예약할 수 있습니다.
- 요일은 화면 언어로 씁니다: 영문 `Sun Mon Tue Wed Thu Fri Sat` · 간체 `周日 … 周六`.
- 박수는 1이면 `1 night`, 2 이상이면 `N nights`입니다.
- 인원 표기는 `2 adults · 1 child · 1 room`입니다(성인·아동이 1명이면 단수형, 아동 0명이면 아동 부분 생략).

### 1.6 안내 · 확인 팝업 (C-10)

브라우저 기본 알림 창(`alert` · `confirm`)을 **모두** 사이트 팝업으로 바꿉니다.

| 종류 | 버튼 | 쓰는 곳(예) |
|---|---|---|
| 안내 | [OK] 하나 | 「Please select all child ages.」 · 결제 남은 시간이 끝났을 때 · 투어 가격이 바뀌었을 때 |
| 확인 | [Cancel] + [동작 이름] | 로그아웃 확인 |

- 화면 가운데 흰 상자 · 문구 가운데 정렬 · 모양은 ② 3.12.
- 닫히는 경우: 버튼 · 딤 누르기 · Esc. Enter는 보라 버튼과 같습니다.
- 팝업이 뜨면 보라 버튼에 포커스가 갑니다.
- 이전 팝업이 떠 있는 상태에서 새 팝업을 부르면 이전 것을 닫고 새 것을 띄웁니다.

**프로토타입에서 보는 법:** 로그인 후 My page → Log out.

### 1.7 결제 처리 중 (C-11)

- 결제 버튼을 눌러 결제를 진행하는 동안 화면 전체에 딤 + 가운데 흰 카드를 띄웁니다.
- 카드 내용: 보라 원형 진행 표시 · 큰 문구 · 작은 문구 「Please don't close or leave this page.」
- 큰 문구

| 상황 | 문구 |
|---|---|
| 결제 | `Processing…` |
| 숙소 검색 | `Searching…` |
| 티켓 검색 | `Searching tickets…` |
| 투어 검색 | `Searching tours…` |
| 객실에서 예약으로 이동 | `Opening booking…` |

- 이 화면은 누르거나 Esc를 눌러도 닫히지 않습니다. 처리가 끝나면 사라집니다.

### 1.8 입력 검사 표시 (C-12)

예약·구매·결제·로그인·프로필 등 **입력 화면 전체에 같은 규칙**을 씁니다.

**표시**

- 필수 칸: 라벨 뒤 빨간 `*` 하나만 붙입니다.
- 선택 칸: 아무 표시도 없습니다. 「Optional」 「(optional)」 같은 글자를 쓰지 않습니다.

**버튼 상태**

- 필수를 다 채우기 전: 주 버튼이 **회색**입니다. 회색이어도 **누를 수 있습니다.**
- 다 채우면: 보라색으로 바뀝니다. 입력할 때마다 바로 다시 판단합니다.
- 휴대폰 하단 고정 바의 버튼(1.10)도 같은 규칙을 따릅니다.

**버튼을 눌렀는데 틀린 칸이 있으면**

1. 틀린 칸 **전부**에 빨간 테두리(2px `#e5484d`)를 그립니다.
   - 체크박스는 그 동의 줄 전체에 빨간 테두리를 그립니다.
2. 버튼 바로 위에 오류 문구를 보여 줍니다.
   - 한 칸만 틀렸으면: 그 칸의 문구 (각 화면 절에 적음)
   - 두 칸 이상이면: `Please check the fields marked in red.`
3. 첫 번째 틀린 칸이 화면 가운데 오도록 부드럽게 스크롤합니다.

**고치면**

- 그 칸에 글자를 입력하거나(입력 칸) 값을 고르면(선택 상자·체크박스) 그 칸의 빨간 테두리만 바로 지웁니다.
- 빨간 칸이 하나도 남지 않으면 오류 문구도 숨깁니다.

### 1.9 약관 팝업 (C-13)

- 동의 문구 안의 약관 이름은 굵게 + 밑줄로 표시합니다.
- 약관 이름을 누르면 약관 팝업이 뜹니다. **체크박스는 바뀌지 않습니다.**

| 링크 | 팝업 제목 | 내용 |
|---|---|---|
| Terms of Service | `Terms of Service` | 이용약관 전문 |
| Privacy Policy | `Privacy Policy` | 개인정보처리방침 전문 |
| Cancellation & Refund Policy | `Cancellation & Refund Policy` | 취소·환불 규정 전문 |
| transaction notice | 거래 안내 제목 | 거래 안내 전문 |

- 약관 내용은 지금 개발환경에서 쓰는 원문을 그대로 넣습니다. 간체 화면은 간체 원문을 씁니다.
- 본문은 줄바꿈을 그대로 살리고, 길면 팝업 안에서 스크롤합니다.
- 닫기: × · 딤 누르기 · Esc.
- 모양은 ② 3.12.

### 1.10 휴대폰 하단 고정 바 (C-14 · 신규 개발)

**쓰는 화면:** 숙소 예약 정보·결제 · 티켓 구매자 정보·결제 · 투어 예약 정보·결제 (화면 폭 767 이하에서만)

**구성**

| 위치 | 내용 |
|---|---|
| 왼쪽 | `Total` + 총액 |
| 오른쪽 | 주 버튼 |

| 화면 | 버튼 글자 |
|---|---|
| 예약 정보 · 구매자 정보 | `Continue` |
| 결제 | `Pay` |

**동작**

- 하단 바 버튼은 본문의 주 버튼과 **같은 동작**을 합니다. 입력 검사(1.8)도 똑같이 적용합니다.
- 휴대폰에서는 본문의 주 버튼을 숨기고 하단 바 버튼만 보입니다.
- 화면 아래 끝은 기기 안전 영역만큼 여백을 더 둡니다.
- 숙소 환불불가 상품은 바 위에 빨간 띠가 붙습니다(3.5).

---

## 2. 홈

**화면 주소:** `/` (프로토타입 `#/`)

### 2.1 히어로

**구성**

- 큰 사진 슬라이드 (모서리 둥근 사진 · 가운데 제목 · 부제 · 버튼)
- 제목·부제·버튼 글자·연결 주소는 **어드민 「메인관리 > 히어로」 설정값 그대로**입니다.
- 버튼은 어드민에서 「버튼 사용」을 켠 슬라이드에만 나옵니다. 글자 뒤에 ` →`가 붙습니다.
  - 연결 주소가 `http`로 시작하면 새 창으로 엽니다.

**슬라이드가 2장 이상일 때**

| 화면 | 표시 |
|---|---|
| PC | 사진 좌우에 유리 화살표(원형 48) · 검색 카드 위에 「‹ 1 / N ›」 |
| 휴대폰 | 사진 안 오른쪽 아래에 「1 / N」 · 검색 카드 위에 점 |

- 자동 넘김: 어드민의 자동 재생 설정과 간격(초)을 따릅니다.
- 화살표 · 점 · 번호를 누르면 그 슬라이드로 바로 갑니다.

**프로토타입에서 보는 법:** 홈을 엽니다. 슬라이드 수는 어드민 프로토타입의 메인관리에서 바꿀 수 있습니다.

### 2.2 검색 카드

**구성:** 위쪽 탭 3개 + 아래 검색 줄

| 탭 | 검색 줄 | [Search]를 누르면 |
|---|---|---|
| **Stays** | `Dates`(기간) · `Guests` · [Search] | 결제 처리 중 화면(`Searching…`) 뒤 숙소 검색 결과 |
| **Tickets** | `Usage date`(하루) · [Search] | `Searching tickets…` 뒤 티켓 검색 결과 |
| **Tours** | `Tour date`(하루) · [Search] | `Searching tours…` 뒤 투어 검색 결과 |

- 탭을 바꿔도 화면은 이동하지 않습니다. 검색 줄만 바뀝니다.
- 칸 기본값

| 칸 | 기본값 |
|---|---|
| Stays 날짜 | 오늘 + 7일 체크인 · 1박 |
| Tickets 날짜 | 오늘 + 7일 |
| Tours 날짜 | 지금 개발환경 규칙과 같음 (가장 빠른 예약 가능일은 내일) |
| Guests | 성인 2 · 아동 0 · 객실 1 |

- 칸 안 표시: 위에 작은 라벨, 아래에 값입니다.
  - 기간 칸 값: `12.07(Mon) – 12.08(Tue) · 1 night`
  - 인원 칸 값: `2 adults · 1 room`
- 휴대폰에서 날짜·인원 고르기가 열려 있는 동안 검색 카드가 화면 맨 위로 올라와야 합니다(겹침 순서 ② 6.2).

### 2.3 날짜 고르기

**PC (1024 이상) — 검색 칸 아래 펼침 달력**

- 위: `‹` · 제목 · `›`
  - 제목: Stays `Select check-in and check-out` / Tickets·Tours `Select a date`
  - 이번 달보다 앞으로는 갈 수 없습니다(`‹` 회색).
- 가운데: 두 달 나란히 (달 제목 예: `December 2026`)
- 아래: 고른 값 요약 · [Reset] · [Apply]

**태블릿·휴대폰 (1023 이하) — 전체 화면 달력**

- 머리: 제목(`Select dates` / `Select date`) + ×
- 요일 줄은 위에 고정
- 이번 달부터 12달이 세로로 이어집니다.
- 아래 고정 줄: 고른 값 요약 + [Apply]

**고르는 규칙 (Stays · 기간)**

| 지금 상태 | 누른 날 | 결과 |
|---|---|---|
| 아무것도 안 고름 | 아무 날 | 체크인으로 정함 |
| 체크인만 고름 | 체크인보다 뒤 · 6박 이내 | 체크아웃으로 정함 |
| 체크인만 고름 | 체크인과 같은 날 | 체크인을 지움(처음부터) |
| 체크인만 고름 | 체크인보다 앞 | 그 날을 새 체크인으로 |
| 기간을 다 고름 | 아무 날 | 그 날을 새 체크인으로 |

- **최대 6박:** 체크인만 고른 상태에서는 체크인 + 6일보다 뒤의 날을 누를 수 없습니다(회색).
  - 이때 달력 아래에 연보라 안내를 보여 줍니다:
    `Maximum stay is 6 nights. Tap the check-in date again to change it.`
- 오늘보다 앞의 날은 누를 수 없습니다.
- Tickets·Tours는 하루만 고릅니다. 누른 날이 바로 선택됩니다.

**요약 글자**

| 상태 | PC 요약 |
|---|---|
| 아무것도 안 고름 | `Select check-in date` (하루 모드 `Select a date`) |
| 체크인만 | `12.07(Mon) – Select check-out` |
| 기간 다 고름 | `12.07(Mon) – 12.08(Tue) · 1 night` |

- 휴대폰 요약은 더 짧게 씁니다: `Select check-in` · `12.07(Mon) – Check-out?`

**버튼**

- [Apply]: 기간(또는 하루)을 다 골랐을 때만 누를 수 있습니다. 누르면 검색 칸에 반영하고 닫힙니다.
- [Reset]: 고른 값을 지웁니다(달력은 열린 채).
- 닫기(× · 바깥 누르기): 고른 값을 **버리고** 닫습니다. 검색 칸은 열기 전 값 그대로입니다.
- 고르는 동안 검색 칸 글자도 바로 바뀌어 보입니다.

### 2.4 인원 고르기

- **PC:** 검색 칸 아래 펼침 상자(폭 360)
- **1023 이하:** 아래 시트 (머리 `Guests` + ×)

**구성**

| 줄 | 내용 |
|---|---|
| Adults | − 숫자 + · 최소 1 |
| Children | − 숫자 + · 최소 0 |
| Age of child N | 아동 1명마다 한 줄 · 「Select age」 선택 상자 · 값 `Under 1`, `1 year`, `2 years` … `17 years` |
| 안내 | `1 room per booking · up to 8 guests` |
| 버튼 | [Apply] |

- 성인 + 아동 합계가 8명이면 두 `+`를 모두 누를 수 없습니다.
- 객실은 **1개 고정**입니다(지금 개발환경과 같음). 객실 수를 고르는 줄이 없습니다.
- [Apply]를 눌렀는데 나이를 고르지 않은 아동이 있으면 안내 팝업: `Please select all child ages.`
- 닫기(× · 딤 · 바깥 누르기)는 바꾼 값을 버립니다.

### 2.5 추천 섹션

**섹션 머리**

- 제목 · 부제 (어드민 섹션 설정값)
- 「전체 보기」를 켠 섹션: PC는 머리 오른쪽에 보라 글자 `{라벨} →` / 휴대폰은 섹션 맨 아래에 전체 폭 흰 버튼(높이 40) `{라벨} →`
- 탭을 쓰는 섹션: 머리 아래에 칩 줄 `All` + 탭들 (② 3.9)

**배치 — 상품 수에 따라 바뀝니다 (H-05)**

| 그 섹션(탭이면 고른 탭)의 상품 수 | 배치 |
|---|---|
| 0개 | 섹션을 그리지 않음 |
| 1개 | 큰 타일 1장 (높이 440) |
| 2개 | 큰 타일 2장 나란히 (높이 376) |
| 3개 이상 | 세로형 카드 가로 넘김 · 5개 이상이면 PC 좌우 화살표 |

- 탭을 바꾸면 그 탭의 상품 수로 다시 판단합니다.
- 태블릿·휴대폰에서는 큰 타일 2장을 세로로 쌓습니다.

**큰 타일 (H-06 · 신규 디자인)**

| 요소 | 내용 |
|---|---|
| 사진 | 타일 전체 · 위에서 아래로 진해지는 어둡게 깔기 |
| 왼쪽 위 배지 | 매진이면 `Sold Out` |
| 1단계 줄 | 카테고리 이름(연보라) + 종류 배지 |
| 상품명 | **타일 가로 전체** 사용 |
| 가격 | 위에 라벨 한 줄 + 숫자 + `KRW ~` |
| 버튼 | 오른쪽 아래 흰 버튼 [Check] |

- 큰 타일에는 숙소 정보 줄(침대·면적·인원)을 **넣지 않습니다**(PO 결정).
- 가격 줄만 버튼 폭만큼 오른쪽을 비웁니다. 상품명은 비우지 않습니다.

**세로형 카드 (H-07)**

| 요소 | 숙소 | 티켓 | 투어 |
|---|---|---|---|
| 1단계 줄 (보라) | 숙소 이름 + `Room Only` / `Package` 배지 | 카테고리 `1단계 ∙ 2단계` | 투어 카테고리 |
| 상품명 | 2줄까지 | 2줄까지 | 2줄까지 |
| 정보 | 칩 3개: 침대(예 `2 Twin`) · 면적(`33m²`) · 최대 인원(`Max 4`) | 줄 2개: `Open` · 이용 인원 | 없음 |
| 가격 라벨 | 룸온리 `Per night` · 패키지 `Package from` | `From` | `From` |
| 버튼 | [Check] (어두운 버튼) | [Check] | [Check] |

- 큰 타일의 가격 라벨은 대문자로 씁니다: `PER NIGHT` · `PACKAGE FROM` · `FROM`.
- 가격이 없으면 `Ask price`로 씁니다.
- 매진이면 버튼 글자를 `Select Different Date`로 바꿉니다.
- **버튼 이름 (H-09):** Book now → **Check** (타일·카드 공통)
- **침대 표기 (H-10):** 화면 언어로 씁니다. 영문은 `bed`를 빼고 `2 Twin`처럼 씁니다(침대 아이콘이 함께 있음).
  - 여러 종류면 쉼표로 잇습니다: `1 King, 1 Sofa bed`
  - 간체 예: `2张双床`

**섹션 탭 (H-08)**

- 고른 탭(All 제외)이 칩 줄의 **맨 왼쪽**에 오도록 칩 줄을 스크롤합니다.

**카드·타일을 누르면** (지금 개발환경과 같음)

| 상품 | 이동 |
|---|---|
| 숙소 | 그 숙소의 목록 화면 · 패키지 카드면 「패키지」 필터를 켠 채 |
| 티켓 | 그 1단계 카테고리 목록 · 누른 상품을 강조 |
| 투어 | 투어 상품 화면 |

**프로토타입에서 보는 법:** 시드 데이터에 섹션 여러 개가 있습니다. 1·2·3개 이상 배치는 어드민 프로토타입의 메인관리에서 섹션 상품 수를 바꿔 봅니다.

---

## 3. 숙소 예약 (룸온리 · 패키지)

**화면 주소:** `#/booking` → `#/payment` → `#/booking-done`
**들어오는 길:** 숙소 목록·상세에서 상품 선택 → 로그인 전이면 로그인 화면 → 로그인 후 예약 정보로 돌아옴 (지금 개발환경과 같음)

### 3.1 단계 표시 (A-01 · 신규 디자인)

- 화면 맨 위 가운데: `① Guest — ② Payment — ③ Done`
- 지금 단계는 보라 원, 지난 단계는 연보라 원 + ✓, 다음 단계는 회색 원입니다(② 3.5).

| 화면 | 지금 단계 |
|---|---|
| 예약 정보 | 1 Guest |
| 결제 | 2 Payment (Guest = ✓) |
| 예약 완료 | 3 Done (Guest · Payment = ✓) |

- 예약 완료 화면에도 단계 표시를 보여 줍니다.

### 3.2 요약 상자 (A-02 · A-08)

**위치:** PC = 오른쪽(폭 380 · 스크롤해도 위에 붙음) / 태블릿·휴대폰 = 입력 칸 **위**
**예약 정보 · 결제 화면 모두 같은 상자**를 씁니다.

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 사진 | 객실(상품) 대표 사진 |
| 2 | 1단계 줄 | 숙소 이름(보라) + `Room Only` / `Package` 배지 |
| 3 | 상품명 | 화면 언어 |
| 4 | 객실명 | 화면 언어 |
| 5 | 정보 목록 | `Check-in` 긴 날짜 · `Check-out` 긴 날짜 · `Nights` (`1 night`) · `Guests` (`2 adults · 1 room`) |
| 6 | 취소 안내 상자 | 아래 표 |
| 7 | 요금 상세 | `Price details` · `Room 1 × N night(s)` 금액 · (패키지) 티켓 줄 · `VAT` `Included` |
| 8 | 총액 | `Total` + 금액 |

**취소 안내 상자 (A-08)**

| 경우 | 색 | 문구 |
|---|---|---|
| 무료취소 가능 | 초록 | `Free cancellation until 2026.12.04(Fri) 23:59 (KST)` |
| 환불불가 | 빨강 | `Non-refundable` |

- 날짜와 계산 규칙은 지금 개발환경과 같습니다. 문구를 화면 언어로 쓰는 점만 바뀝니다.

**패키지일 때 더 나오는 것**

- 요금 상세에 티켓 줄: `🎫 {티켓 이름} × 수량` + 금액 · 그 아래 작은 글자 `Valid 2026.12.01(Tue) ~ 2027.03.31(Wed)`
- 요금 상세 아래 안내:
  `Cancellation applies to the whole package. It cannot be cancelled once any ticket is used.`

### 3.3 예약 정보 화면

**구성 (위 → 아래)**

1. 단계 표시
2. (패키지만) `Your tickets` — 고른 티켓 목록 · [Change tickets] · 안내 `Each ticket has its own valid period. You can use it after check-out within that period.`
3. 제목 `Who's staying?`
4. 안내 `Guest names must match the valid ID which will be used at check-in.`
5. (프로필 자동 채움을 켠 회원) 연보라 안내 `✓ Loaded default guest info from your profile. Edit if needed.`
6. 입력 칸 (아래 표)
7. 동의 체크 2개 — **버튼 위** (A-03)
8. 오류 문구 자리
9. 주 버튼 **[Continue to payment]** (A-04)

**입력 칸**

| 칸 | 필수 | 기본값 | 검사 | 한 칸만 틀렸을 때 문구 |
|---|---|---|---|---|
| Nationality | * | 프로필 값 / 없으면 Korea | 선택 상자 | — |
| First name | * | 프로필 값 | 비어 있지 않음 | `Enter your first name.` |
| Middle name | | 프로필 값 | 없음 | — |
| Last name | * | 프로필 값 | 비어 있지 않음 | `Enter your last name.` |
| Email | * | 프로필 값 / 로그인 이메일 | 이메일 형식 | 비었을 때 `Enter your email.` / 형식 틀림 `Enter a valid email.` |
| Phone number | * | 국가번호 +82 · 프로필 값 | 숫자 4자리 이상 | `Enter your phone number.` |

- 이름 3칸: PC는 한 줄, 휴대폰은 세로입니다.
- 이메일 칸 아래 안내: `Booking confirmation will be sent to this email.`
- 국적·국가번호 목록은 지금 개발환경과 같습니다.

**동의 체크 (둘 다 필수)**

1. `Passports may be checked on-site (at the front desk or ticket office). This offer is not valid for South Korean passport holders. If a customer is confirmed to be a South Korean national after booking, no refund will be provided.`
2. `I confirm that the information I provided is accurate. I have read and agree to the Terms of Service and Privacy Policy. I acknowledge the Cancellation & Refund Policy.`
   - 밑줄 3개(Terms of Service · Privacy Policy · Cancellation & Refund Policy)는 약관 팝업(1.9)

- 동의를 안 했을 때 문구(한 칸만 틀렸을 때): `Please check both boxes to continue.`

**버튼**

- 필수를 다 채우기 전에는 회색입니다(1.8). 패키지는 티켓을 1장 이상 고른 상태여야 다 채운 것으로 봅니다.
- 문제가 없으면 결제 화면으로 갑니다.
- [Change tickets]: 지금까지 입력한 값과 동의 체크를 그대로 두고 객실 상세 팝업을 다시 엽니다.

### 3.4 결제 화면 (A-05)

**구성 (위 → 아래)**

1. 단계 표시
2. 남은 시간 안내 상자 (연보라 · 시계 아이콘)
   - 문구와 시간은 지금 개발환경과 같습니다.
   - 시간이 끝나면 지금 개발환경과 같은 처리를 합니다. 안내는 사이트 팝업(1.6)으로 띄웁니다.
3. 제목 `Payment`
4. 카드 입력 칸 (아래 표)
5. 결제 승인 동의 1개 — 버튼 위
6. 오류 문구 자리
7. 주 버튼 **[Pay 140,800 KRW]** (금액 = 총액)
8. 링크 `‹ Back to guest info` → 예약 정보 화면

**카드 입력 칸**

| 칸 | 필수 | 입력 보조 | 한 칸만 틀렸을 때 문구 |
|---|---|---|---|
| Card number | * | 숫자만 · 4자리마다 한 칸 띄움 · 최대 16자리 | `Enter a valid card number.` |
| Expiry | * | `MM/YY` · 숫자 2개 뒤 `/` 자동 | `Enter expiry (MM/YY).` |
| CVC | * | 숫자 · 최대 4자리 | `Enter CVC.` |
| Cardholder name | * | 예약 정보의 이름으로 미리 채움 | `Enter cardholder name.` |

- 카드 칸의 검사 기준은 실제 결제(PG) 규격을 따릅니다. 위 문구와 표시 방식(1.8)만 맞춰 주세요.

**결제 승인 동의 (필수)**

- `I authorize payment of the total amount shown below and understand my booking is subject to the transaction notice.`
- 밑줄 `transaction notice`는 약관 팝업(1.9)
- 안 했을 때 문구: `Please authorize the payment to continue.`

**결제 버튼을 누르면:** 결제 처리 중 화면(1.7) → 예약 완료 화면

### 3.5 휴대폰 배치 · 환불불가 띠 (A-06 · A-07)

**휴대폰 배치 (A-06)**

- 요약 상자를 입력 칸 **위**에 놓습니다.
- 화면 아래에 하단 고정 바(1.10)를 붙입니다.
  - 예약 정보: `Total` + [Continue]
  - 결제: `Total` + [Pay]

**환불불가 띠 (A-07 · 신규 개발)**

- **조건:** 휴대폰(767 이하) + 환불불가 상품
- 요약 상자 안의 빨간 `Non-refundable` 줄이 화면 위로 스크롤되어 **사라지면**, 하단 바 바로 위에 같은 문구의 빨간 띠를 보여 줍니다.
- 다시 위로 스크롤해서 그 줄이 보이면 띠를 숨깁니다.
- 예약 정보 화면과 결제 화면 모두 같습니다.
- 무료취소 상품, PC, 티켓·투어에서는 띠가 없습니다.
- 모양: ② 3.13

**프로토타입에서 보는 법:**

1. 시드 페이지에서 [환불불가 상품만 추가]를 누릅니다(하이원 팰리스 「Standard Twin Non-refundable」).
2. 휴대폰 폭에서 그 상품을 예약하고, 예약 정보 화면을 아래로 스크롤합니다.

### 3.6 예약 완료 (A-09)

**구성 (위 → 아래)**

1. 단계 표시 (3 Done)
2. 완료 카드
   - 아이콘 (확정 = 보라 체크 원 / 대기 = 주황 시계 원)
   - 제목: 확정 `Your booking is confirmed` / 대기 `Reservation received`
   - 상태 배지: `Confirmed` / `Pending`
   - 예약번호 상자: 작은 라벨 `Reservation No.` + 큰 번호
   - 안내 문구: 확정 `Your reservation is confirmed. A confirmation email has been sent.` / 대기 지금 개발환경 문구와 같음
3. 정보 목록

| 라벨 | 내용 |
|---|---|
| Stay | 숙소 이름 |
| Room · Product | 객실명 · 그 아래 작은 글자 상품명 |
| Dates | `2026.12.07(Mon) – 2026.12.08(Tue)` · 그 아래 `1 night` |
| Tickets (패키지만) | 티켓 줄마다 `🎫 이름 · 등급 × 수량` · 아래 `Your coupons (barcodes) are in My Bookings.` |
| Guest | 이름 · 그 아래 이메일 |
| Paid | 금액 · 그 아래 거래번호 |

4. 버튼 2개 (높이 52): **[View booking]** → 나의 예약 목록 · **[Home]** → 홈

- 확정/대기 판단은 지금 개발환경과 같습니다.

---

## 4. 티켓 구매

**화면 주소:** `#/ticket/checkout` → `#/ticket/payment` → `#/ticket/done`
**들어오는 길:** 티켓 상세(11장)에서 수량을 담고 [Book now]

### 4.1 구매 로그인 필수 · 단계 표시 (T-01 · T-02)

**구매 로그인 필수 (T-01 · 지금 라이브와 같음)**

- 티켓을 구매하려면 **로그인해야 합니다.** 지금 라이브와 같은 규칙이며, 바뀌는 것은 화면 모양뿐입니다.
- 로그인 전에 구매자 정보 화면으로 가면 로그인 화면으로 보냅니다.
- 로그인을 마치면 **구매자 정보 화면으로 돌아옵니다.** 담아 둔 수량은 그대로입니다.
- 결제 화면도 같은 규칙입니다.

**단계 표시 (T-02 · 신규 디자인):** `① Buyer — ② Payment — ③ Done` · 모양은 3.1과 같음

**담은 상품이 없을 때:** 가운데 `No selection.` + [Tickets] 버튼 → 티켓 목록

### 4.2 구매자 정보 화면 (T-03 · T-04)

숙소 예약 정보(3.3)와 **같은 틀**입니다. 다른 점만 적습니다.

| 항목 | 티켓 |
|---|---|
| 제목 | `Buyer info` |
| 안내 | `Buyer names must match the valid ID which will be used at the venue.` |
| 입력 칸 | 3.3과 같음 (국적* · 이름* · 미들네임 · 성* · 이메일* · 휴대폰*) · 검사·문구도 같음 |
| 이메일 아래 | `Booking confirmation will be sent to this email.` |
| 동의 체크 | 3.3과 같은 2개 · **버튼 위** |
| 주 버튼 | [Continue to payment] · 필수 전 회색 |
| 아래 링크 | `‹ Back to tickets` → 이전 화면 |
| 휴대폰 | 요약 상자 위 · 하단 바 `Total` + [Continue] · 환불불가 띠 없음 |

- 프로필 자동 채움 규칙은 숙소와 같습니다.

### 4.3 요약 상자 (T-05)

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 사진 | 담은 상품 중 사진이 있는 첫 상품 |
| 2 | 1단계 줄 | 카테고리 `1단계 ∙ 2단계`(보라 · 담은 상품의 카테고리가 하나일 때만) + `Ticket` 배지 |
| 3 | 상품별 묶음 | 아래 설명 |
| 4 | VAT | `VAT` `Included` |
| 5 | 총액 | `Total` + 금액 |
| 6 | 취소 규정 | 아래 설명 |

**상품별 묶음**

- 담은 상품마다 묶음 하나를 만듭니다.
- 묶음 제목: 상품명 (14 · 굵기 700)
- 그 아래 옵션 줄마다:
  - 1줄: `{등급} · {쿠폰명} × 수량`(13 · 굵기 500) + 오른쪽 금액(단가 × 수량)
  - 2줄(작은 글자): `Valid 2026.12.01(Tue) ~ 2027.03.31(Wed)`
- 상자 맨 위에 「Order」 같은 제목은 **없습니다.**

**취소 규정**

- 제목 `Cancellation policy` · 부제 `Open ticket`
- 목록 2줄
  - `Unused coupons can be partially cancelled by product and quantity before the valid period ends (full refund).`
  - `Used/expired are non-refundable.`

### 4.4 결제 화면 (T-06)

숙소 결제(3.4)와 **같은 구성**입니다.

- 카드 입력 4칸 · 결제 승인 동의 · [Pay N KRW] · 검사·문구 모두 3.4와 같습니다.
- 아래 링크: `‹ Back to buyer info` → 구매자 정보
- 결제 버튼 → 결제 처리 중(1.7) → 구매 완료

### 4.5 구매 완료 (T-07)

숙소 완료(3.6)와 **같은 틀**입니다.

1. 단계 표시 (3 Done)
2. 완료 카드
   - 제목 `Your purchase is complete` · 배지 `Paid`
   - 번호 상자 `Order No.` + 주문번호
   - 안내 `Your coupons have been issued. A confirmation email has been sent.`
3. 정보 목록

| 라벨 | 내용 |
|---|---|
| Tickets | 줄마다 `🎫 상품명 · 등급 × 수량` |
| Buyer | 이름 · 그 아래 이메일 |
| Paid | 금액 |

4. **발급된 쿠폰 목록**
   - 제목 `Issued coupons (N)`
   - 쿠폰마다 한 줄: 쿠폰번호(고정폭 글꼴) · 쿠폰명 · 사용기간(긴 날짜 `~`)
   - 아래 안내 `Your coupons (barcodes) are in My Bookings.`
5. 버튼 [View booking] → 나의 예약 목록 · [Home]

---

## 5. 투어 예약

**화면 주소:** `#/tour/booking` → `#/tour/payment` → `#/tour/done`
**들어오는 길:** 투어 상품 화면에서 날짜·옵션·수량을 고르고 예약 버튼 → 로그인 전이면 로그인 → 예약 정보 (지금 개발환경과 같음)

### 5.1 화면 틀 (R-01)

- 단계 표시: `① Detail — ② Payment — ③ Done` (3.1과 같은 모양)
- 요약 상자: PC 오른쪽 / 휴대폰 입력 칸 위 (5.2)
- 휴대폰 하단 고정 바(1.10): 예약 정보 `Total` + [Continue] / 결제 `Total` + [Pay]
- 환불불가 띠는 없습니다.

### 5.2 요약 상자 (R-02 · R-03)

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 사진 | 상품 대표 사진(PC 1번) |
| 2 | 1단계 줄 | 투어 카테고리(보라) + `Join-in` / `Private` 배지 |
| 3 | 상품명 | |
| 4 | 옵션 | 옵션 글자(A · B …) + 옵션 이름 |
| 5 | 정보 목록 | `Date` 긴 날짜 · `Time` 운행 시간(있을 때) · `Guests` 수량 종류별 `이름 × 수` 줄 |
| 6 | 무료취소 안내 | 초록 상자 `Free cancellation until 2026.12.04(Fri) 00:00` + 아래 작은 글자 안내 |
| 7 | 요금 상세 | `Price details` · 수량 종류별 `이름 단가 × 수` + 금액 · `VAT` `Included` |
| 8 | 총액 | `Total` + 금액 |

- 무료취소 아래 안내: `No refund after that. If we cancel (operational reasons, weather, etc.), you get a full refund regardless of timing.`
- 무료취소 날짜 계산은 지금 개발환경과 같습니다.
- **본문 정리 (R-03):** 본문에 있던 「Price details」 「Cancellation policy」 절은 지웁니다. 같은 내용을 요약 상자에서 보여 줍니다.

### 5.3 예약 정보 화면 (R-04 · R-05)

**입력 항목·규칙은 지금 개발환경과 같습니다.** 아래 표시 방식만 바꿉니다.

**구성 (위 → 아래):** 제목 `Booking details` · 안내 · `Traveller information`(여행자 카드 · [+ Add traveller] · 13.9) · `Departure` · (고객 지정 도착이면) `Drop-off` · `Other information`(선호 언어 · 요청사항) · `Terms` · 수정 안내 · 오류 문구 · [Continue to payment] · `‹ Back to tour`

**입력 표시 (R-04)**

- 필수 칸 라벨 뒤 빨간 `*` (예약자 이름·성·국적·이메일·연락처 · 메신저를 고른 경우 메신저 정보 · 픽업 지점 · 선호 언어)
- 「(optional)」 표기는 **모두 지웁니다.** 선택 칸(메신저 앱 · 요청사항)은 표시 없음
- 틀린 칸 빨간 테두리 + 칸 바로 아래 그 칸의 문구 + 버튼 위 `Please check the fields marked in red.`
- 고치면 그 칸의 빨간 테두리와 문구를 바로 지웁니다.
- 버튼은 필수를 다 채우기 전 회색(누를 수 있음)

**동의 (R-05 · 모양만)**

- 구성 그대로: `I agree to all` · `[Required] Collection and use of personal information` · `[Required] Provision to third parties and overseas transfer` · `[Optional] Use of personal information for marketing`
- 줄마다 오른쪽 [View] → 약관 팝업(1.9와 같은 틀 · 내용은 지금 개발환경 그대로)
- 필수 동의를 안 하고 누르면 그 줄에 빨간 테두리

### 5.4 결제 화면 (R-06)

숙소 결제(3.4)와 같은 틀입니다.

**카드 입력 칸 (검사 규칙은 지금 개발환경과 같음)**

| 칸 | 한 칸만 틀렸을 때 문구 |
|---|---|
| Card number * | `Enter a 15–16 digit card number.` |
| Expiry * | `Enter a valid expiry (MM/YY).` |
| CVC * | `Enter a 3–4 digit CVC.` |
| Cardholder name * (대표 예약자 이름 대문자로 미리 채움) | `Enter the cardholder name in English.` |

**투어 결제 승인 동의 (R-06 · 지금 라이브와 같음 · 모양만)**

- 라이브에 이미 있는 결제 승인 체크입니다. 처리는 그대로 두고 모양만 숙소·티켓과 같게 합니다. 필수입니다.
  - `I authorize payment of the total amount shown below and understand my booking is subject to the transaction notice.`
  - 밑줄 `transaction notice` → 약관 팝업(1.9)
  - 안 했을 때 문구: `Please authorize the payment to continue.`
- 버튼 위에 둡니다. 체크하기 전에는 결제 버튼이 회색입니다.

**결제 버튼을 누르면**

1. 입력 검사(1.8)
2. 결제 직전 다시 확인 (지금 개발환경과 같음) — 가격이 바뀌었으면 안내 팝업 `The price has changed to N KRW. Please review.` 후 결제 화면을 다시 그림
3. 결제 처리 중(1.7) → 예약 완료

- 아래 링크: `‹ Back to details` → 예약 정보

### 5.5 예약 완료 (R-07)

숙소 완료(3.6)와 같은 틀입니다.

- 제목 `Your booking is confirmed` · 배지 `Confirmed` · 번호 상자 `Booking No.`
- 안내: `A confirmation email was sent to N traveller(s).`
- 정보 목록

| 라벨 | 내용 |
|---|---|
| Tour | 상품명 · 그 아래 옵션명 |
| Date | 긴 날짜 · 그 아래 운행 시간 |
| Pickup | 출발지 (지금 개발환경 표시와 같음) |
| Drop-off | 고객 지정 도착일 때만 · 그 아래 `Your chosen location` |
| Guests | 수량 종류별 `이름 × 수` |
| Language | 선호 언어 |
| Travellers | 여행자 이름 줄마다 |
| Paid | 금액 |

- 버튼: [View booking] → 나의 예약 목록 · [Home]

---

## 6. 로그인 · 회원가입 · 비밀번호 찾기

**화면 주소:** 개발환경 `/sign-in` · `/forgot-password` (프로토타입은 `#/login` 한 주소 안에서 단계가 바뀜)
**공통**

- 가운데 흰 카드(폭 440) 하나에 한 단계씩 보여 줍니다.
- 이메일 화면을 뺀 모든 단계의 카드 아래에 다음 약관 문구가 붙습니다.
  - `By signing in or registering, you are deemed to have agreed to the high1.com Terms of Service and Privacy Policy.`
- 로그인에 성공하면 로그인 전에 가려던 화면으로 돌아갑니다. 없으면 홈으로 갑니다.

### 6.1 이메일 화면 (L-01 · L-02)

| 요소 | 내용 |
|---|---|
| 제목 | `Sign in or create a new account` |
| 부제 | `You can sign in using your High1.com account to access our services.` |
| 칸 | `Email*` · 예시 글자 `E-mail address` |
| 버튼 | [Continue with email] (Enter 키도 같음) |
| 약관 문구 | 위 공통 문구 · **Terms of Service · Privacy Policy를 누르면 약관 팝업**(L-02) |

- **지우는 것 (L-01):** 「New to HIGH1? Sign up」 줄 · 「Lost access? Forgot the password」 줄
  - 이메일 한 칸으로 로그인과 가입을 함께 시작하므로 가입 링크가 필요 없습니다.
  - 비밀번호 찾기는 비밀번호 화면으로 옮깁니다(6.3).
- 이메일 형식이 틀리면 칸 빨간 테두리 + `Enter a valid email.`
- 맞으면
  - 가입된 이메일 → 비밀번호 화면(6.3)
  - 가입되지 않은 이메일 → 인증번호 화면(6.4)

### 6.2 단계 표시 (L-03 · 신규 디자인)

카드 위에 단계 표시를 둡니다. 모양은 ② 3.5입니다.

| 흐름 | 단계 | 화면별 지금 단계 |
|---|---|---|
| 이메일 화면 | **표시 없음** (기존 회원인지 아직 모름) | — |
| 기존 회원 | `Email — Password` | 비밀번호 화면 = 2 |
| 새 회원 | `Email — Verify — Profile` | 인증번호 = 2 · 프로필 입력 = 3 |
| 비밀번호 찾기 | `Email — Code — Password` | 화면마다 1 · 2 · 3 (6.6) |

### 6.3 비밀번호 화면 (L-04)

| 요소 | 내용 |
|---|---|
| 제목 | `Enter your password` |
| 이메일 칸 | 앞에서 넣은 이메일 · **읽기 전용**(회색 바탕) |
| 비밀번호 칸 | `Password*` (Enter 키 = 로그인) |
| 그 바로 아래 | 링크 **`Forgot the password?`** → 비밀번호 찾기(6.6) |
| 완료 안내 | 비밀번호 찾기를 마치고 돌아왔을 때만 초록 상자: `Your password has been reset. Please sign in with your new password.` |
| 버튼 | [Sign in] |
| 아래 링크 | `Back to sign-in` → 이메일 화면 |

- 비밀번호를 비우고 누르면: `Enter your password.`
- 비밀번호가 틀리면: `Incorrect password.` (칸 빨간 테두리)

### 6.4 인증번호 화면 — 새 회원 (L-05 · L-06)

| 요소 | 내용 |
|---|---|
| 제목 | `Verify your email address to sign in` (L-06 오타 수정) |
| 부제 | `We sent a verification code to {이메일 굵게}. Enter this code to continue.` |
| 칸 | `Verification code*` · **6칸 입력**(② 3.4) |
| 회색 안내 상자 | `If this email can be used, a verification code has been sent.` |
| 버튼 | [Verify email] — **6자리를 다 넣기 전에는 누를 수 없음**(회색) |
| 다시 받기 안내 | 아래 표 |
| 아래 링크 줄 | 왼쪽 `Back to sign-in` · 오른쪽 `Request new code` |

**6칸 입력 동작**

- 숫자만 들어갑니다. 한 칸에 1자입니다.
- 입력하면 다음 칸으로 넘어갑니다.
- 빈 칸에서 지우기(Backspace)를 누르면 앞 칸으로 가서 그 칸을 지웁니다.
- 6자리를 붙여 넣으면 6칸에 나눠 들어갑니다.
- 화면이 열리면 첫 칸에 포커스가 갑니다.

**다시 받기 (180초)**

| 상태 | 안내 글 | `Request new code` |
|---|---|---|
| 보낸 지 180초 전 | `Didn't get an email? Check your spam folder or request another code in N seconds.` (L-06 오타 수정 · 1초마다 줄어듦) | 누를 수 없음 |
| 180초 지남 | `Didn't get an email? Check your spam folder or request another code.` | 누를 수 있음 · 누르면 다시 보내고 180초부터 |

- **오타 수정 (L-06)**
  - `Verify your email address to sign` → `…to sign in`
  - `request another codein N seconds` → `…code in N seconds`
- 맞는 번호를 넣고 버튼을 누르면 프로필 입력(6.5)으로 갑니다.

### 6.5 프로필 입력 — 새 회원 (L-07)

**항목은 지금 개발환경과 같습니다.** 휴대폰 번호는 받지 않습니다(마이페이지 프로필에서 선택으로 받음).

- **이름 검사 규칙과 오류 문구는 지금 개발환경 규칙을 그대로 씁니다.** 아래 표의 「검사」「문구」 칸은 프로토타입 예시입니다.

| 요소 | 내용 |
|---|---|
| 제목 | `Enter your password` (지금 개발환경과 같음) |
| 부제 | `Set a password and enter your name and nationality.` |

| 칸 | 필수 | 예시 글자 | 검사 | 한 칸만 틀렸을 때 문구 |
|---|---|---|---|---|
| Email | * | — | 읽기 전용 | — |
| First name | * | `Use only English letters` | 영문자로 시작 · 영문자·공백·`'`·`-`만 | `Enter your first name in English letters.` |
| Middle name | | `Use only English letters` | 넣었다면 위와 같은 검사 | `Use only English letters.` |
| Last name | * | `Use only English letters` | 위와 같음 | `Enter your last name in English letters.` |
| Nationality | * | `Select` | 선택 | `Select your nationality.` |
| Password | * | `Password` | 8자 이상 | `Password must be at least 8 characters.` |
| Confirm password | * | `Confirm password` | 위 비밀번호와 같음 | `Passwords do not match.` |

- 비밀번호 칸 아래 안내 2줄: `Please use at least 8 characters for a safer password.` · `Complete registration within about 10 minutes.`
- 버튼 [Register and sign in] — 필수 전 회색(1.8)
- 아래 링크 `Back to sign-in`
- 가입을 마치면 바로 로그인 상태가 됩니다. 입력한 이름·국적은 프로필 「Default guest information」에 저장하고, 자동 채움을 켠 상태로 둡니다.

### 6.6 비밀번호 찾기 (L-08)

**공통 화면**

- 위: 단계 표시 `Email — Code — Password`
- 머리: 작은 글자 `HIGH1 RESORT` · 제목 `Recover access to your account` · 부제 `Use email verification to set a new password for your account.`
- 카드 제목 `Reset password` · 부제 `Verify your email before creating a new password.`
- 카드 아래: `Remember your password? Sign in` (Sign in → 이메일 화면)

| 단계 | 칸 · 버튼 | 검사 · 문구 | 다음 |
|---|---|---|---|
| 1 Email | `Email*` (비밀번호 화면의 이메일로 미리 채움) · 안내 `We'll send a 6-digit code if this email is registered.` · [Continue with email] | 형식 틀림 `Enter a valid email.` | 2단계 |
| 2 Code | 부제 `Enter the 6-digit code we sent to {이메일}.` · 6칸 입력 · [Verify code] (6자리 전 누를 수 없음) | — | 3단계 |
| 3 Password | `New password*` · 안내 `Please use at least 8 characters for a safer password.` · `Confirm new password*` · [Reset password] | `Password must be at least 8 characters.` · `Passwords do not match.` | 비밀번호 화면 |

- 3단계를 마치면 **비밀번호 화면(6.3)으로 돌아가** 초록 완료 안내를 보여 줍니다.

**프로토타입에서 보는 법:** 처음 보는 이메일(예 `new@test.com`)을 넣으면 새 회원 흐름, `demo@high1.com`이면 기존 회원 흐름입니다.

---

## 7. 마이페이지 — 내 계정정보

**화면 주소:** `#/mypage/profile` (로그인 필수) · My page → `Profile`

### 7.1 화면 구성 (P-01 · P-02 · P-04)

- 제목 `My Profile`
- 화면 위 「← My Bookings」 뒤로가기는 **없습니다**(P-04).

**카드 1 — `Account`**

- 왼쪽: 작은 글자 `Sign-in email` + 로그인 이메일
- 오른쪽: [Change password] → 7.2 팝업

**카드 2 — `Default guest information`**

| 요소 | 내용 |
|---|---|
| 자동 채움 스위치 | 제목 `Set as default guest information for reservation` · 설명 `When on, the info below auto-fills at booking. You can still edit before submitting.` |
| Nationality * | 선택 상자 (`Select`) |
| First name * · Middle name · Last name * | 예시 글자 `Use only English letters` · 검사는 6.5와 같음 |
| Email * | 이메일 형식 · 아래 안내 `Booking confirmation will be sent to this email.` |
| Phone number | **선택** · 국가번호 + 번호 |
| 버튼 | [Cancel] · [Save] |

- 한 칸만 틀렸을 때 문구
  - 국적 `Select your nationality.`
  - 이름 `Enter your first name in English letters.`
  - 미들네임 `Use only English letters.`
  - 성 `Enter your last name in English letters.`
  - 이메일 `Enter a valid email.`
- [Save]: 필수 전 회색. 저장하면 이름을 대문자로 바꿔 저장하고, 나의 예약 목록으로 가면서 알림 `Saved.`를 띄웁니다.
- [Cancel]: 저장하지 않고 나의 예약 목록으로 갑니다.
- 자동 채움을 켜 두면 숙소 예약 정보(3.3)와 티켓 구매자 정보(4.2)에 이 값이 미리 들어갑니다.

### 7.2 비밀번호 변경 팝업 (P-03)

**위치:** PC = 화면 가운데 / 휴대폰 = 아래 시트

| 단계 | 제목 | 내용 | 버튼 |
|---|---|---|---|
| 1 | `Verify your identity` | `Enter the 6-digit code we sent to {이메일}.` · `Verification code*` 6칸 입력(6.4와 같은 동작) | [Verify] — 6자리 전 누를 수 없음 |
| 2 | `Set a new password` | `New password*` + 안내 `Please use at least 8 characters for a safer password.` · `Confirm new password*` | [Update password] |

- 2단계 검사: `Password must be at least 8 characters.` · `Passwords do not match.`
- 변경하면 팝업을 닫고 알림 `Your password has been changed.`를 띄웁니다.
- 닫기: × · 딤 · Esc.

---

## 8. Travel info

### 8.1 고객센터 (I-01 · I-02 · I-03)

**화면 주소:** 개발환경 `/info/customer-center` (프로토타입 `#/info/cs`)
**구성·문구·연락처는 지금 개발환경과 같습니다(I-01).** 회색 바탕 가운데 흰 카드 하나입니다.

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 카드 머리 (어두운 보라) | 말풍선 아이콘 · 제목 `Customer Service` · 부제 `Customer Service Center` |
| 2 | 인사 | `Hello, welcome to High1 CS Center.` |
| 3 | 운영일 2줄 | `Business Days` `Mon ~ Fri` · `Holidays` `Closed weekends`(빨간 글자) |
| 4 | 안내 | `If you have any questions, please contact us via email, WhatsApp, or KakaoTalk below.` |
| 5 | **FAQ 바로가기 (I-02 · 신규 개발)** | 아래 설명 |
| 6 | 연락 카드 3개 | `Email` cs@high1global.com (누르면 메일 쓰기) · `WhatsApp` +82 10 3279 1687 (누르면 WhatsApp 새 창) · `KakaoTalk` (아이디 표시 · 누르는 동작 없음) |
| 7 | 맺음말 | `If email or WhatsApp is inconvenient, feel free to reach us via KakaoTalk.` |

**FAQ 바로가기 (I-02)**

- 위치: 안내 문구(4)와 연락 카드(6) 사이
- 모양: 연보라 줄 하나 — 물음표 아이콘 · 굵은 글자 `Check our FAQ first` · 아래 작은 글자 `Find quick answers to common questions.` · 오른쪽 `›`
- 누르면 FAQ 첫 화면(8.2)으로 갑니다.

**휴대폰 상단 뒤로가기 줄 없음 (I-03)**

- 고객센터·FAQ 화면 맨 위의 「‹ 제목」 줄을 만들지 않습니다. 숙소·티켓·투어 화면과 같습니다.

### 8.2 FAQ (I-04 · I-05 · I-06)

**화면 주소:** 개발환경 `/faq` (프로토타입 `#/faq`) · 로그인 필요 없음
**데이터:** 어드민 FAQ (카테고리 1·2단계 · 질문 · 답 · 노출 · 「상단 고정」) — 지금 개발환경과 같음

**공통 머리 (어두운 보라)**

- 제목 `How can we help you?` (위의 작은 글자 `FAQ`는 없음)
- 검색창: 돋보기 · 예시 글자 `Search FAQs` · 글자가 있으면 지우기 × · [Search]

**화면 1 — FAQ 첫 화면 (검색어 없음 · 카테고리 안 고름)**

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | `Popular questions` | 어드민에서 **「상단 고정」을 켠 질문만** · 카테고리 순서 → 질문 순서 · 펼침 목록 · 고정 질문이 없으면 이 절을 그리지 않음 |
| 2 | `Browse by category` | 노출 중인 1단계 카테고리 카드 · 카드마다 이름 + `N questions` + `›` |
| 3 | 고객센터 안내 | `Still need help?` · `Contact our CS Center by email, WhatsApp or KakaoTalk.` · [Customer Service] → 8.1 |

- 카테고리 카드 열 수: PC 3열 · 태블릿·휴대폰 2열

**화면 2 — 카테고리 화면 (I-05 · 신규 개발)**

- 위: 경로 `FAQ › {카테고리}` (FAQ를 누르면 첫 화면)
- **PC:** 왼쪽에 카테고리 목록, 오른쪽에 질문
  - 왼쪽 목록 맨 위 `All` + 전체 질문 수 → 누르면 **FAQ 첫 화면**
  - 그 아래 1단계 카테고리마다 이름 + 질문 수 · 지금 카테고리는 보라 표시
- **태블릿·휴대폰:** 왼쪽 목록 대신 맨 위에 선택 상자 `{카테고리} (N)`
  - 누르면 아래에서 목록 시트 `Category`가 올라옵니다.
  - 시트 맨 위 `All (N)` → FAQ 첫 화면
  - 그 아래 카테고리마다 이름 + 수 · 지금 카테고리는 ✓
  - 고르면 시트가 닫히고 그 카테고리로 갑니다. 닫기: × · 딤
- 오른쪽(휴대폰은 아래) 질문 영역
  - 제목 = 카테고리 이름
  - 2단계 없이 1단계에 바로 달린 질문을 먼저 보여 줍니다.
  - 그다음 2단계 카테고리마다 소제목 + 질문 목록 (질문이 없는 2단계는 생략)
  - 한 묶음 안의 순서: 「상단 고정」 질문 먼저, 그다음 어드민 순서
  - 질문이 하나도 없으면 `No questions yet.`
  - 맨 아래 고객센터 안내

**화면 3 — 검색 결과 (I-06)**

- 검색창에 글자를 넣으면 **입력할 때마다 바로** 결과를 바꿉니다. [Search]를 눌러도 같습니다.
- 찾는 범위: 질문 + 답 본문(태그를 뺀 글자) · 대소문자 구분 없음
- 결과 머리: `N result(s) for “{검색어}”` (1건이면 `result`)
- 질문마다 위에 작은 글자로 카테고리 경로 `1단계 › 2단계`
- 순서: 카테고리 순서 → 「상단 고정」 먼저 → 질문 순서
- 결과가 없으면: `No results. Try other words or contact our CS Center.` + 고객센터 안내

**질문 펼침 (모든 화면 공통)**

- 질문 줄을 누르면 답이 펼쳐집니다. 다시 누르면 접힙니다. 여러 개를 함께 펼칠 수 있습니다.
- 화면(첫 화면·카테고리·검색)을 바꾸면 펼친 상태를 모두 접고 맨 위로 스크롤합니다.
- 카테고리 아이콘·이모지는 **쓰지 않습니다**(관리 데이터가 없음 · PO 결정).

**노출 규칙 (지금 개발환경과 같음):** 질문 노출 + 1단계 노출 + (2단계가 있으면) 2단계 노출 · 카테고리가 없는 질문은 제외

### 8.3 공지 목록 · 상세 (I-07)

**목록** — 화면 주소 `#/info/notices`

| 요소 | 내용 |
|---|---|
| 머리 | FAQ와 같은 어두운 보라 머리 · 가운데 제목 `Notices` · 부제 `Check current HIGH1 announcements and service updates.` · 검색창 없음 · 작은 글자 없음 |
| 줄 | 둥근 흰 상자 하나 안에 공지 줄 · 줄마다 제목(굵게) · 그 아래 날짜 `YYYY.MM.DD` · 오른쪽 `›` · 줄 사이에만 구분선 |
| 더 보기 | 처음 10개 · 남으면 [Show more (10/N)] → 10개씩 더 |
| 없음 | `No notices yet.` |

- 순서: 게시 시작일 최신순 (지금 개발환경과 같음)
- **고정 표시 · N(새 글) 배지는 쓰지 않습니다.**
- 노출: 게시 중이고 게시 기간 안인 공지

**상세** — 화면 주소 `#/info/notices/{id}`

- 같은 어두운 보라 머리 아래, 둥근 흰 상자 하나 안에 제목 · 날짜 · 구분선 · 본문(어드민 입력 그대로) · 상자 아래 [Back to list]
- 본문 사진은 상자 폭에 맞춰 줄입니다.
- 없는 공지 주소면 목록으로 보냅니다.

### 8.4 공지 팝업 (H-11)

**띄우는 조건 (지금 개발환경과 같음)**

- 게시 중 + 어드민 「팝업 사용」 켬 + 대상 페이지에 지금 화면이 들어 있음

| 대상 페이지 | 화면 |
|---|---|
| 메인 | 홈 |
| 검색 | 숙소 검색 결과 · 숙소 목록 |
| 숙소 상세 | 숙소 상세 레이어가 열렸을 때 |

**구성** (② 3.12)

- 머리: `Notice` + 원형 ×
- 흰 카드: 날짜 · 제목 · 본문(길면 카드 안에서 스크롤) · `View more ›`
- 아래 줄: 체크박스 `Do not show for 24 hours` · (2건 이상) 페이지 넘김 `‹ 1 / N ›`

**동작**

- 띄울 공지가 여러 건이면 **한 장씩** 보여 줍니다. `‹` `›`로 넘기고, 처음·끝에서는 그쪽 화살표를 누를 수 없습니다.
- `View more ›`: 그 공지 상세로 가고 팝업을 닫습니다.
- 닫기(× · 딤)
  - 체크박스를 **켜고** 닫으면: 이번에 뜬 공지 전부를 24시간 동안 다시 띄우지 않습니다.
    - 공지를 수정해 판(버전)이 바뀌면 다시 띄웁니다.
  - 체크 **없이** 닫으면: 이번 방문 동안 그 대상 페이지에서 다시 띄우지 않습니다.
- PC = 화면 가운데 · 휴대폰 = 아래 시트

**프로토타입에서 보는 법:** 홈에 공지 2건이 팝업으로 뜹니다(1 / 2). 다시 보려면 새로 고칩니다. 24시간 숨김을 풀려면 브라우저 저장소의 `high1_notice_popup_hide_v1`을 지웁니다.

### 8.5 리조트 지도 (I-08)

**화면 주소:** 개발환경 Resort Map (프로토타입 `#/info/resort-map` — 지도 페이지를 사이트 안에 끼워 보여 줌)
**지도 데이터·장소·동작은 지금 개발환경과 같습니다.** 모양만 바꿉니다.

| 요소 | 변경 후 |
|---|---|
| 머리 | 어두운 보라 · 제목 `High1 Resort Full Map` · 부제 `Tap a place on the map to see details.` (② 3.14) |
| 지도 | 모서리 16(휴대폰 12) · 그림자 |
| 카테고리 상자 | **지도 위 지금 자리 그대로** · 흰 카드(폭 200 · 모서리 14) · 고른 줄 = 연보라 바탕 + 보라 굵은 글자 + 왼쪽 보라 선 |
| 장소 이름표 | 모서리 8 · 흰 테두리 2 · 그림자 |
| 장소 정보 상자 (PC) | 폭 280 · 모서리 16 · 제목 17 굵게 · 예약 버튼 보라(높이 44 · 모서리 12) · 원형 × |
| 확대·축소 버튼 | 흰 원형 · 그림자 |

**휴대폰 (700 이하)**

- 장소를 누르면 정보 상자를 **화면 가운데 카드**로 띄웁니다(좌우 여백 12 · 사진 높이 200 · 길면 카드 안 스크롤). 뒤에는 딤을 깝니다.
- 카테고리 상자를 접었을 때의 [Menu ☰] 버튼은 **글자 길이만큼** 폭을 줄입니다(흰 알약 모양 · 높이 38).
- 정보 카드가 열린 동안에는 8.7 규칙으로 화면 전체를 덮습니다.

### 8.6 셔틀버스 (I-09 · I-10)

**화면 주소:** 개발환경 Shuttle Bus (프로토타입 `#/info/shuttle-bus`)
**노선·정류장·시간표 데이터와 길찾기·시간표 계산은 지금 개발환경과 같습니다.**

**모양 (I-09)**

- 머리: 어두운 보라 (② 3.14)
- 강조색: 파랑 → 보라 (`#743ba3`). 노선 색(노랑·분홍·보라)은 실제 노선 색이라 그대로 둡니다.
- 이모지 → 선 아이콘 (위치 핀 · 지도 · 시계)
- 출발·도착 선택 상자: ② 3.2 입력 칸 모양
- 카드: 모서리 16 · 테두리 · 약한 그림자

**정류장 팝업 — 휴대폰 (760 이하) = 전체 화면 (I-09)**

- 정류장을 누르면 **화면 전체**를 덮는 팝업을 엽니다.
- 맨 위 오른쪽에 원형 ×(36), 가운데는 정류장 내용(길면 스크롤)입니다.
- 맨 아래에 이전/다음 줄을 고정합니다.

| 버튼 | 모양 | 글자 |
|---|---|---|
| 이전 | 흰 바탕 + 보라 테두리 | `‹ Previous stop` + 아래 작은 글자로 이전 정류장 이름 |
| 가운데 | — | `3 / 11` (지금 순서 / 전체) |
| 다음 | 보라 채움 + 흰 글자 | `Next stop ›` + 아래 작은 글자로 다음 정류장 이름 |

- 첫 정류장에서는 이전을, 마지막 정류장에서는 다음을 누를 수 없습니다(회색).
- 이전/다음을 누르면 팝업을 닫지 않고 내용만 그 정류장으로 바꿉니다.

**전체 시간표 팝업 (I-10)**

- 출발·도착을 고르면 나오는 시간표 상자의 `View full timetable ›` 버튼으로 엽니다.
- **닫기 = 왼쪽 위 `‹`** (원래의 오른쪽 위 ×는 없음)
- 머리: 제목 `All departures: {출발} → {도착}` · 부제 `Korea time (KST) · Grey = already departed · highlighted = next departure · …`
- 본문: **노선마다 흰 카드 하나**
  - 카드 머리 띠 = **노선 색 바탕** · 흰 원 안 노선 번호 · 노선 이름 · 오른쪽 `Next {다음 출발 시각}`
    - 오늘 운행이 끝났으면 운행 종료 문구
  - 머리 띠는 스크롤하면 카드 위에 붙습니다.
  - 아래 표: 시(時)마다 한 줄 · 출발 시각들 · 지난 시각은 흐리게 · 다음 출발은 노선 색으로 강조
- 열면 다음 출발 시각이 보이도록 스크롤합니다.
- 휴대폰은 화면 전체(8.7), PC는 버튼 근처에 띄웁니다.

### 8.7 지도·셔틀 팝업 위치 — 사이트 안에 끼워 보여 줄 때 (I-11)

리조트 지도·셔틀버스를 사이트 안에 끼워(iframe 등) 보여 줄 때의 규칙입니다.

- **휴대폰에서 지도·셔틀 안의 팝업이 열리면**, 끼워 넣은 화면을 **보고 있는 화면 전체**로 펼칩니다.
  - 대상 팝업: 지도 장소 정보 · 셔틀 정류장 팝업 · 셔틀 전체 시간표
  - 펼친 동안 상단 메뉴·하단 정보와 화면에 떠 있는 다른 버튼(오른쪽 아래 「Guide」 버튼 포함)을 **모두 덮습니다**(② 6.2).
  - 펼친 동안 사이트 쪽 화면은 스크롤하지 않게 막습니다.
- **팝업이 닫히면** 원래 자리로 돌아가고, 펼치기 전의 스크롤 위치로 돌려놓습니다.
- 프로토타입 구현 방식 (참고)
  - 지도·셔틀 페이지가 팝업을 열고 닫을 때 사이트에 메시지 `{h1Pop: 1}` / `{h1Pop: 0}`을 보냅니다.
  - 사이트는 그 메시지를 받아 끼워 넣은 화면에 「전체 화면」 표시를 붙였다 뗍니다.
  - 같은 결과가 나오면 개발 방식은 달라도 됩니다.
- 끼워 넣은 페이지를 고쳐 다시 올렸을 때 브라우저가 옛 파일을 쓰지 않도록 주소에 판 번호를 붙여 불러 주세요(프로토타입은 `?v=…`).

**프로토타입에서 보는 법:** 휴대폰 폭에서 Travel info → Shuttle Bus → 정류장을 누릅니다.

---

## 9. 검색 결과 (숙소 · 티켓 · 투어)

**화면 주소**

| 화면 | 프로토타입 주소 |
|---|---|
| 숙소 검색 결과 | `#/search` |
| 티켓 검색 결과 | `#/ticket/search` |
| 투어 검색 결과 | `#/tour/search` |

**들어오는 길:** 홈 검색 카드 [Search] · 검색 결과 화면의 검색 띠 [Search]
- 검색하는 동안 결제 처리 중 화면(1.7)을 띄웁니다: `Searching…` / `Searching tickets…` / `Searching tours…`

### 9.0 1장에 함께 반영할 공통 변경 (S-01 · S-02 · S-15)

이번 화면들을 바꾸면서 사이트 전체 규칙도 바뀌었습니다. 1.5와 ① C-08도 같은 내용으로 고쳤습니다.

**금액 표기 (S-01 · C-08을 다시 바꿈)**

| 항목 | 규칙 | 예 |
|---|---|---|
| 금액 | `KRW` + 한 칸 + 숫자 (통화가 앞) | `KRW 140,800` |
| 최저가 | 금액 뒤에 물결 `~` | `KRW 250,000 ~` |
| 단위 | 금액 뒤에 `/ 단위` | `KRW 250,000 / 1 night` |

- v1.0의 `140,800 KRW`(숫자 뒤 KRW)는 쓰지 않습니다. 사이트 모든 금액을 위 규칙으로 바꿉니다.
- `From` 글자는 쓰지 않습니다. 물결 `~`가 「최저가」라는 뜻입니다.
- 물결은 작은 회색 글자(13 · 보통 굵기)로 씁니다.
- 홈 추천 카드·큰 타일도 같은 순서입니다: `KRW 46,560 ~`.

**가격 라벨 (S-02)**

- 모든 가격 위에 작은 라벨 `MEMBER RATE`를 붙입니다(숙소 · 패키지 · 티켓 · 투어 공통).
  - 이유: 숙소·티켓·투어 모두 로그인한 회원만 예약할 수 있습니다.
- 단위는 상품마다 다릅니다.

| 상품 | 표기 | 뜻 |
|---|---|---|
| 숙소 (룸온리) | `KRW 250,000 / 1 night` · `KRW 440,000 / 2 nights` | 고른 박수 전체 금액 (1박 금액이 아님) |
| 숙소 (패키지) | `KRW 440,000 ~ / 2 nights` | 최저가 |
| 티켓 | `KRW 6,100 ~ / ticket` | 최저가 |
| 투어 | `KRW 55,000 ~ / person` · 프라이빗(차량 단위) `KRW 564,710 ~ / vehicle` | 최저가 |

**그 밖의 공통 변경**

- **휴대폰 상단 뒤로가기 줄 없음 (S-15):** 검색 결과 · 숙소 상세 · 티켓 상세 · 투어 상세 맨 위에 「‹ 제목」 줄을 만들지 않습니다.
- 가이드 플로팅 버튼: 검정 원 + `i` 아이콘으로 바꿉니다. PC는 `i Guide`(아이콘 + 글자)입니다.
  - 자리: PC 오른쪽 40 · 아래 32 / 태블릿 24 / 휴대폰 16
- 휴대폰 메뉴 버튼(≡): 채움 아이콘으로 바꿉니다.

### 9.1 화면 틀 · 검색 띠 (S-03)

**구성 (위 → 아래)**

1. 검색 띠
2. 회원 안내 띠 (로그인 전만 · 9.6)
3. 결과 영역 — PC는 왼쪽 필터 + 오른쪽 목록 / 태블릿·휴대폰은 필터 줄 + 목록

- 큰 화면 제목(「Stays at High1 Resort」 등)은 **화면에 보이지 않게** 합니다. 화면 읽기 프로그램용으로만 남깁니다.
- 검색 띠 아래 설명 줄(날짜·인원 요약)은 없습니다.

**검색 띠**

| 화면 | 칸 |
|---|---|
| 숙소 | `Products` · `Dates` · `Guests` · [Search] |
| 티켓 | `Products` · `Usage date` · [Search] |
| 투어 | `Products` · `Tour date` · [Search] |

- `Products` 칸: 지금 상품 아이콘 + 이름(Stays / Tickets / Tours)
  - PC: 아래로 펼침 목록(폭 240) · 태블릿·휴대폰: 아래 시트(머리 `Products`)
  - 바꿔도 화면은 이동하지 않습니다. 검색 띠의 칸만 바뀌고 [Search]를 눌러야 이동합니다.
- 날짜·인원 고르기는 홈과 같습니다(2.3 · 2.4).
- 날짜·인원을 바꾸는 동안 **검색 띠만 다시 그립니다.** 목록은 깜빡이지 않습니다.
- 카드가 나타나는 효과는 새로 검색했을 때만 씁니다. 필터·정렬을 바꿀 때는 효과가 없습니다.

**화면 폭별 고정**

| 폭 | 고정되는 것 |
|---|---|
| PC (1024 이상) | 상단 메뉴 + 검색 띠가 위에 붙음 · 왼쪽 필터는 그 아래에 붙고, 화면보다 길면 필터 안에서 스크롤 |
| 휴대폰 (767 이하) | 검색 요약 바가 맨 위에 붙음 · 그 아래 필터 줄이 붙음(붙으면 흰 바탕) · 상단 메뉴는 스크롤하면 올라감 |

**휴대폰 검색 요약 바**

- 2줄: 위 = 날짜(숙소 `12.07(Mon) – 12.08(Tue) · 1 night` / 티켓·투어 `12.07(Mon)`) · 아래 = 인원(숙소) 또는 `Tickets` / `Tours`
- 누르면 위에서 「검색 수정 창」이 내려옵니다.
  - 머리 `Edit search` + ×
  - 안에 검색 띠(세로로 쌓음)
  - 날짜는 전체 화면 달력, 인원·상품은 아래 시트
  - 열린 동안 뒤 화면은 스크롤하지 않습니다.

**프로토타입에서 보는 법:** 홈에서 [Search]를 누릅니다. 휴대폰 폭에서 요약 바를 눌러 봅니다.

### 9.2 필터 · 정렬 (S-04)

**필터 묶음**

| 화면 | 묶음 (위 → 아래) | 필터 줄 칩 |
|---|---|---|
| 숙소 | `Product type`(하나만 고름: All · Room only · Package) · `Property`(여러 개) · `Room type`(여러 개) | Property(숙소 이름) |
| 티켓 | `Category`(여러 개 · 1단계 카테고리) | Category |
| 투어 | `Category`(여러 개) | Category |

- 항목마다 오른쪽에 그 항목을 골랐을 때의 결과 개수를 붙입니다.
- 결과가 0개인 항목은 회색으로 누를 수 없습니다(이미 고른 항목은 제외).
- 여러 개 고르는 묶음은 맨 위에 `All`이 있습니다. `All`을 누르면 그 묶음의 선택을 모두 풉니다.
- `Package`는 프로토타입에만 있음, 이번 범위 아님.

**정렬:** `Price: low to high`(기본) · `Price: high to low`

**PC (1024 이상)**

- 왼쪽 사이드바: (리조트 지도 카드 · 9.3) → 필터 묶음 → [Reset filters]
  - [Reset filters]는 고른 필터가 있을 때만 누를 수 있습니다.
- 결과 머리 한 줄: 왼쪽 결과 개수 · 오른쪽 정렬 버튼(누르면 펼침 목록)

**태블릿·휴대폰 (1023 이하)**

- 사이드바와 정렬 버튼을 숨깁니다.
- 필터 줄: 왼쪽 [Filters](고정) · 세로 구분선 · 칩 줄(`All` + 칩들 · 좌우로 밀어서 넘김)
  - [Filters]에는 고른 필터 개수 배지가 붙습니다.
  - 칩은 여러 개 고를 수 있고, 필터 시트와 같은 값을 씁니다.
  - 칩을 눌러도 칩 줄의 가로 위치는 그대로입니다.
- [Filters]를 누르면 아래 시트 `Filters`
  - 맨 위 `Sort by`(정렬) → 필터 묶음
  - 아래 고정: [Reset] · [Show N stays] (티켓 `Show N tickets` / 투어 `Show N options`)
  - [Show …]를 누르면 시트를 닫고 목록 맨 위로 갑니다.

**결과 개수 글자**

| 화면 | 글자 |
|---|---|
| 숙소 | `N stays` (매진 포함 · 「n sold out」 표시 없음) |
| 티켓 | `N ticket(s)` |
| 투어 | `N tour option(s)` |

### 9.3 리조트 지도 (S-05)

- PC: 왼쪽 사이드바 맨 위에 지도 카드(지도 그림 + `Resort map` 버튼 모양 글자)
- 태블릿·휴대폰: 결과 개수 줄 오른쪽에 [Resort map]
- 누르면 리조트 지도 팝업(8.5의 지도 페이지를 팝업 안에 끼워 보여 줌)
  - PC: 화면 가운데 · 최대 1200 × 840 · 머리 `Resort map` + ×
  - 1023 이하: 화면 전체
  - 닫기: × · 딤 누르기
- 숙소 상세 · 티켓 상세에서도 같은 팝업을 씁니다(10.1 · 11.8).

### 9.4 숙소 카드 (S-06 ~ S-11)

**대상 (지금 개발환경과 같음)**

- 노출 중인 숙소의 노출 객실마다, 예약할 수 있는 상품 중 가장 싼 것 1장(룸온리 · 패키지 각각)
- 예약할 수 있는 상품이 없는 객실은 매진 카드 1장
- 요청 인원이 객실 최대 인원보다 많으면 그 객실은 빼고 보여 줍니다.
- 순서: 예약 가능한 카드(정렬 기준) → 매진 카드(맨 뒤)

**배치 (S-06 · 신규 디자인)**

| 폭 | 배치 |
|---|---|
| 1280 이상 | 사진(280) │ 내용 │ 가격(240) 가로 한 줄 |
| 768–1279 | 왼쪽 사진(240) · 오른쪽 위 내용 · 오른쪽 아래 가격 줄 |
| 767 이하 | 사진 → 내용 → 가격 세로 |

**사진**

- 여러 장이면 밀어서 넘김(태블릿·휴대폰) · 좌우 화살표(PC · 마우스 올렸을 때) · 아래 점
- 사진 왼쪽 위 배지
  - 매진: `Sold Out`
  - 남은 객실이 3개 이하: `Only 1 room left` / `Only N rooms left` (남은 객실 = 숙박일 중 가장 적은 재고)
  - 기준 「3개 이하」는 프로토타입 가정입니다. 지금 개발환경 기준이 다르면 개발환경 기준을 따릅니다.

**내용 (위 → 아래)**

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 1단계 줄 (보라 · 대문자) | 숙소 이름 + (패키지면) `Package` 배지 |
| 2 | 작은 글자 | 객실 이름 |
| 3 | 제목 | 상품 이름 — 누르면 객실 정보 팝업 |
| 4 | 정보 줄 | 침대(예 `2 Twin`) · 면적 `33 m²` · `Base 2 / Max 4` (아이콘과 함께) |
| 5 | 편의시설 줄 | 객실의 대표 시설 이름을 ` · `로 이음 |
| 6 | (패키지) 티켓 줄 | 프로토타입에만 있음, 이번 범위 아님 |
| 7 | 추가 요금 안내 (S-08) | 요청 인원이 **기준 인원보다 많을 때만** `Additional per-person charges may apply.` |
| 8 | 취소 줄 | 무료취소 = 초록 체크 + `Free cancellation until 2026.12.04(Fri) 23:59 (KST)` / 환불불가 = 빨간 띠 (S-11) |

- 추가 요금 안내: 지금 개발환경은 항상 보여 줍니다. 리뉴얼 후에는 기준 인원 초과일 때만 보여 줍니다(S-08 · 기능 변경).
- 환불불가 빨간 띠: 연한 빨강 바탕 `#FFF2F0` · 빨간 글자 14 굵게 · 경고 아이콘 · 문구 `Non-refundable`

**가격 칸 (S-07)**

- `MEMBER RATE`
- 금액: 고른 박수 **전체** 금액 + `/ N night(s)` (9.0) · 패키지는 `~` 붙음
- 버튼 하나 [Booking →]
  - 누르면 `Opening booking…`(1.7) 뒤 숙소 예약 정보(3장)
  - 패키지 [Booking]은 프로토타입에만 있음, 이번 범위 아님
- **[Detail] 버튼은 없습니다 (S-09).**

**객실 정보 팝업 여는 곳 (S-09 · 기능 변경)**

- 카드의 **내용 영역**(사진·가격 칸 제외)이나 제목을 누르면 객실 정보 팝업(10.9)을 엽니다.
  - 지금 개발환경: 카드 본문을 눌러도 아무 일도 없고 [Detail] 버튼으로 엽니다.
- PC에서 내용 영역에 마우스를 올리면 제목이 보라 + 밑줄로 바뀝니다.

**매진 카드 (S-10)**

- 카드 전체를 회색으로 그립니다. 취소 줄·추가 요금 안내는 없습니다.
- 가격 칸: `Sold out` + [Change dates]
- [Change dates]를 누르면
  - PC·태블릿: 검색 띠의 날짜 달력을 열고 검색 띠를 잠깐 강조합니다(태블릿은 맨 위로 스크롤).
  - 휴대폰: 검색 수정 창(9.1)을 열고 날짜 달력을 띄웁니다.

**프로토타입에서 보는 법:** 시드 데이터의 시연 재고(팰리스 Standard Twin 2 · 밸리 Standard 1 · 컨벤션 Twin 0)로 「Only N rooms left」와 매진 카드를 볼 수 있습니다.

### 9.5 티켓 카드 · 투어 카드 (S-12 · S-13)

**티켓 카드 (S-12)** — 고른 사용일에 쓸 수 있고 노출 중인 상품만

| 칸 | 내용 |
|---|---|
| 사진 | 상품 사진(여러 장이면 넘김) |
| 1단계 줄 | 카테고리 `1단계 › 2단계` (영문 이름) |
| 제목 | 상품 이름 |
| 정보 줄 3개 | `Valid 2026.12.01 – 2027.03.31` · `Adult·Child available` · `Open ticket` |
| 취소 줄 | 초록 체크 `Free cancel before end date` |
| 가격 칸 | `MEMBER RATE` · `KRW 6,100 ~ / ticket` · [Select →] |

- 카드 **어디를 눌러도** 그 카테고리의 티켓 상세(11장)로 갑니다(Enter 키도 같음). 사진 화살표·점은 예외입니다.
  - 도착하면 누른 상품 카드에 보라 테두리를 두르고, `Select tickets` 영역이 맨 위에 오게 스크롤합니다.
- [Select →]는 모양만 버튼입니다(카드 누르기와 같은 동작).
- 카드에 [Detail] 버튼은 없습니다.
- 사용기간 표기: `YYYY.MM.DD – YYYY.MM.DD` (요일 없음 · 티켓 상세 11.5와 같음)

**투어 카드 (S-13)** — 카드 1장 = 상품 1개의 옵션 1개

| 칸 | 내용 |
|---|---|
| 사진 | 상품 사진 |
| 1단계 줄 | 투어 카테고리 |
| 제목 | 상품 이름 |
| 옵션 줄 | 옵션 글자 원(A · B …) + 옵션 이름 |
| 정보 줄 | 버스 아이콘 `08:00~ · 첫 출발지 이름 +N more` · 달력 아이콘 운행 시간 `08:00–18:00` |
| 취소 줄 | 초록 체크 `Free cancellation until 00:00, 3 days before the tour date` (예약 가능 카드만) |
| 가격 칸 | `MEMBER RATE` · `KRW 55,000 ~ / person` (프라이빗 `/ vehicle`) · [Select →] |

- 그 날 판매하지 않거나 날짜가 노출되지 않은 옵션은 카드를 만들지 않습니다.
- 정원이 찬 옵션은 목록 맨 아래 `Sold out (N)` 제목 밑에 회색 카드로 모읍니다.
  - 사진 배지 `Sold out` · 가격 칸 `Sold out` · 취소 줄 없음
- 가격 단위: 조인 투어 `/ person` · 프라이빗 투어(차량 단위) `/ vehicle`
- 투어 날짜 기본값: 「가장 빠른 판매 시작일」과 「내일」 중 늦은 날 (지금 개발환경 규칙이 다르면 개발환경 규칙을 따릅니다)

**투어 카드를 누르면** — 투어 상세(12장)로 가면서 날짜·옵션을 미리 고릅니다.

| 누른 카드 | 미리 고르는 것 | 상세에서 이동하는 단계 | 안내 문구 |
|---|---|---|---|
| 예약 가능 | 날짜 + 옵션 | ③ 수량 | 없음 |
| 옵션만 마감(그 날 다른 옵션은 가능) | 날짜 | ② 옵션 | `The selected option is sold out on this date. Please choose another option.` |
| 그 날 모든 옵션 마감 | 없음 | ① 날짜 | `All options are sold out on {날짜}. Please choose another date.` |

- 자세한 이동 규칙은 12.4.

### 9.6 회원 안내 띠 · 빈 결과 (S-14)

**회원 안내 띠**

- **로그인 전에만** 보여 줍니다. 로그인하면 띠를 그리지 않습니다.
- 문구: `Signed-in members get member-only rates.` + 링크 `Sign in`
  - [Sign in]을 누르면 로그인 화면 → 로그인 후 이 화면으로 돌아옵니다.
- 모양: 연보라 바탕 · 보라 테두리 · 회원 아이콘

**빈 결과**

| 화면 | 제목 | 설명 | 버튼 |
|---|---|---|---|
| 숙소 | `No stays match your filters` | `Try removing a property or room type.` | [Reset filters] |
| 티켓 | `No tickets match.` | `Try removing a filter or choosing another date.` | [Reset filters] |
| 투어 | `No tours are available on the selected date.` | `Try choosing another date.` | 없음 |

- 숙소에서 날짜가 정해지지 않은 상태로 들어오면: `Set your search and press Search.`

---

## 10. 숙소 상세

**화면 주소:** `#/bridge/HOTEL` · `#/bridge/CONDO`
**들어오는 길:** 상단 메뉴 Stays › `Hotel` / `Condominium` · 홈 추천 카드(2.5)

- 검색한 날짜가 없으면 「오늘 + 7일 체크인 · 1박」으로 자동 검색한 상태로 엽니다.
- 객실 목록의 기준 데이터(노출 · 예약 가능 · 매진)는 9.4와 같습니다. 고른 숙소의 객실만 보여 줍니다.

### 10.1 머리 (D-01)

**구성 (위 → 아래)**

1. 숙소 고르기 칸(세그먼트) — 그 분류(호텔/콘도)에 노출 숙소가 2곳 이상일 때만
   - 칸 하나 = 숙소 이름 · 고른 칸은 흰 바탕 + 굵게
   - 다른 숙소를 고르면 객실 필터를 초기화하고 그 숙소로 다시 그립니다.
   - 휴대폰은 이름이 길면 칸 안에서 줄바꿈합니다.
2. 키커(작은 보라 대문자): `Stays · Hotel` / `Stays · Condo`
3. 숙소 이름 (PC 36 · 태블릿 28 · 휴대폰 24)
4. 주소 줄: 핀 아이콘 · 주소 · 오른쪽 글자 링크 `Resort map`
   - 주소가 줄바꿈되어도 `Resort map`은 오른쪽 위에 그대로 둡니다.
   - `Resort map`을 누르면 리조트 지도 팝업(9.3)
   - 지금 개발환경과 다른 점: [Resort map]이 지도 팝업을 엽니다(D-01).

- 개요 안에 있던 「위치 상자」는 없습니다(맨 위 주소와 겹침).

### 10.2 사진 모자이크 (D-02 · 신규 디자인)

**사진 수별 배치 (PC · 높이 440)**

| 사진 수 | 배치 |
|---|---|
| 1장 | 한 장 가득 |
| 2장 | **50 : 50** 나란히 (PO 결정) |
| 3장 | 왼쪽 큰 1장 + 오른쪽 위아래 2장 |
| 4장 | 큰 1장 + 가운데 세로로 긴 1장 + 오른쪽 위아래 2장 |
| 5장 이상 | 큰 1장(왼쪽 · 위아래 2칸) + 작은 4장 · 6번째부터는 그리지 않음 |

- 사진이 5장보다 많으면 5번째 사진 위에 `See all N photos`를 어둡게 덮어 씁니다.

**태블릿 (768–1023 · 높이 360)**

- 큰 1장 + 오른쪽 위아래 2장만 보여 줍니다.
- 사진이 3장보다 많으면 3번째 사진 위에 `See all N photos`
- 2장이면 50 : 50

**휴대폰 (767 이하 · 높이 260)**

- 한 장씩 가로로 밀어서 넘깁니다. 오른쪽 아래 `1 / N`(1장이면 숨김)
- `See all` 글자는 없습니다.

**사진을 누르면** — 사진 크게 보기 창

- 위 × · 좌우 ‹ › · `n / N` · 아래 썸네일 줄
- 키보드 ← → · Esc
- 휴대폰: 사진이 화면 폭을 꽉 채우고, 손가락으로 밀어 넘깁니다.
- 「See all N photos」를 눌러도 같은 창이 그 사진부터 열립니다.

### 10.3 섹션 탭 (D-03)

- 사진 아래 탭 줄: `Overview` · `Rooms` │ `Guide ›` · `Policy ›` · `Location ›`
  - `Overview` · `Rooms`: 그 절로 부드럽게 스크롤
  - `Guide` · `Policy` · `Location`: 오른쪽 안내 패널(10.8)을 그 탭으로 엽니다. 이름 뒤에 `›`가 붙습니다.
- 스크롤하면 상단 메뉴 바로 아래에 붙습니다. 붙으면 아래 그림자를 넣습니다.
- 지금 보고 있는 절(Overview 또는 Rooms)에 보라 밑줄을 그립니다.
- 높이: PC·태블릿 56 · 휴대폰 48

### 10.4 Overview (D-04 · D-05)

**왼쪽 정보 상자 (위 → 아래)**

| 순서 | 상자 | 내용 |
|---|---|---|
| 1 | 체크인·아웃 | `Check-in` `From 15:00` │ `Check-out` `Until 11:00` (시간 = 숙소 데이터) · 태블릿·휴대폰은 두 줄로 쌓음 |
| 2 | `Main facilities` | 오른쪽 위 링크 `All →`(누르면 Guide 패널) · 숙소 대표 시설 · 아이콘 + 이름 · PC 3열 / 태블릿·휴대폰 2열 · 없으면 `No featured facilities` |
| 3 | `Description` | 아래 설명 |

**Description 상자**

- 제목은 항상 `Description`입니다.
- 본문 첫 줄(숙소 설명의 첫 문단)을 굵게 보여 줍니다.
- 처음에는 **3줄까지** 보이고 끝을 자릅니다. 오른쪽 아래 [Show more ˅]
  - 누르면 전부 펼치고 [Show less ˄]
  - 글머리 목록(•)은 펼쳤을 때만 보여 줍니다.
  - 3줄 이하이고 목록이 없으면 [Show more]를 숨깁니다.
- 숙소 설명이 비어 있으면 상자를 그리지 않습니다.

**시설 분류 아이콘 (D-05 · 신규 개발)**

- 시설 아이콘은 **시설 분류마다 1개**입니다. 시설은 자기 분류의 아이콘을 씁니다.
- 분류 코드 → 아이콘 대응표는 **백엔드(개발사) 설정값**입니다. 어드민 화면은 만들지 않습니다.
- 대응표에 없는 분류는 기본 아이콘을 씁니다.
- **지금은 모든 분류가 체크(✓) 아이콘 하나**입니다(PO 12-02 결정). 분류별 아이콘은 나중에 정합니다.

### 10.5 예약 상자 · 하단 예약바 (D-06)

**PC·태블릿 — 오른쪽 예약 상자** (PC 폭 362 · 1279 이하 300 · 태블릿 280 · 스크롤하면 탭 줄 아래에 붙음)

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 가격 | `MEMBER RATE` + 이 숙소에서 예약 가능한 가장 싼 상품 금액 `KRW 250,000 ~ / 1 night` |
| 2 | 취소 줄 | 그 상품이 무료취소면 초록 체크 + 무료취소 문구 (환불불가면 줄 없음) |
| 3 | 버튼 | [Select room] → Rooms 절로 스크롤 |
| 4 | 회원 안내 | 로그인 전만: `Member-only rates · Sign in` |

- 예약 가능한 객실이 하나도 없으면 가격 자리에 `No rooms available`
- 프로토타입은 룸온리·패키지 중 가장 싼 금액을 보여 줍니다. 패키지는 이번 범위가 아니므로 **룸온리 기준**으로 만듭니다.

**휴대폰 (767 이하) — 하단 예약바**

- 오른쪽 예약 상자를 숨기고 화면 아래에 고정 바를 붙입니다.
  - 왼쪽 `MEMBER RATE` + 금액 · 오른쪽 [Select room]
- **Rooms 절이 화면에 들어오면 바를 숨깁니다.** 위로 올라가면 다시 보입니다.
- 가이드 플로팅 버튼은 바 위로 올립니다.

### 10.6 Rooms (D-07)

- 회색 바탕 절 · 제목 `Select your room`
- 객실 검색 띠: `Dates` · `Guests` · [Search] (`Products` 칸 없음 · 콘텐츠 폭 전체)
  - 휴대폰은 칸을 세로로 쌓고 [Search]를 전체 폭으로
  - [Search] → `Searching…`(1.7) 뒤 목록을 다시 그림
- 그 아래는 **숙소 검색 결과(9.2 · 9.4)와 같은 카드 · 필터**입니다. 다른 점만 적습니다.

| 항목 | 숙소 상세 Rooms |
|---|---|
| 필터 묶음 | `Product type` · `Room type` (Property 없음) |
| 필터 줄 칩 | Room type |
| 리조트 지도 카드·버튼 | 없음 |
| 결과 개수 | `N Lists` (1개면 `1 List`) — 「남은 방 개수」와 헷갈리지 않게 |
| 시트 버튼 | `Show N lists` |
| 필터 줄 고정 | 하지 않음 |
| 빈 결과 | `No rooms match your filters` · `Try other dates or remove a room type.` · [Reset filters] |

- 매진 카드 [Change dates]: 객실 검색 띠의 날짜 달력을 열고 Rooms 절로 스크롤합니다.

### 10.7 프로토타입에서 보는 법

- 상단 메뉴 Stays › Hotel. 세그먼트에서 숙소를 바꿔 사진 수별 모자이크를 봅니다.
- 휴대폰 폭에서 아래로 스크롤해 하단 예약바가 Rooms에서 사라지는지 봅니다.

### 10.8 안내 패널 — Guide · Policy · Location (D-08 · 신규 디자인)

**여는 곳:** 탭 줄의 `Guide ›` `Policy ›` `Location ›` · Main facilities의 `All →`(Guide)

**틀**

- 오른쪽에서 미끄러져 열리는 패널(0.4초 · 닫힐 때 0.26초)
- 폭: PC·태블릿 `min(720, 화면 − 64)` · 휴대폰 화면 전체
- 회색 바탕 · 안의 내용은 흰 상자
- 머리(높이 64 · 휴대폰 56): 왼쪽 탭 3개 `Guide` · `Policy` · `Location`(고른 탭 보라 밑줄) · 오른쪽 ×
- 닫기: × · 딤 누르기
- 열린 동안 뒤 화면은 스크롤하지 않습니다.

| 탭 | 내용 |
|---|---|
| Guide | 제목 `Good to know` + 흰 상자(숙소 이용안내) · 제목 `Facilities & services` + 흰 상자(숙소 시설을 분류별로 · 분류 아이콘 + 분류 이름 + 시설 목록 · 2열) |
| Policy | 제목 `Policy` + 흰 상자(숙소 정책) |
| Location | 아래 설명 |

- 내용이 없으면: `No guide` · `No facilities` · `No policy`

**Location 탭 (위 → 아래)**

1. 주소 상자: 핀 아이콘(연보라 칸) · 작은 글자 `ADDRESS` · 주소(굵게)
   - [Open in Google Maps] — **검정 · 위** · 새 창으로 구글 지도 검색
   - [Copy address] — **흰색 · 아래** · 누르면 주소를 복사하고 1.6초 동안 `Copied`
   - 버튼 배치는 PO 결정입니다(디자인 시안은 흰·검정 나란히).
2. 리조트 지도 그림 — 왼쪽 위 `Resort map` · 누르면 패널을 닫고 리조트 지도 팝업(9.3)
3. (숙소 데이터에 위치 안내가 있으면) 흰 상자에 위치 안내 글

- 티켓 상세 Location(11.8)과 같은 순서입니다.

### 10.9 객실 정보 팝업 (D-09 · 신규 디자인)

**대상:** 룸온리 상품. (패키지 상품과 예약 화면 [Change tickets]에서 여는 팝업은 기존 팝업 · 프로토타입에만 있음, 이번 범위 아님)
**여는 곳:** 숙소 카드의 내용 영역·제목(9.4 · 10.6)

**PC (1024 이상) — 화면 가운데 창**

- 크기: `min(1040, 화면 − 64)` × `min(762, 화면 높이 − 64)`
- 머리: 작은 보라 대문자 숙소 이름 · 객실 이름(22) · ×
- 본문: 왼쪽 사진 │ 오른쪽 정보(폭 400 · 회색 바탕 · 안에서 스크롤)
- 아래 줄(고정): 가격 · 버튼

**태블릿·휴대폰 (1023 이하) — 아래에서 올라오는 시트**

- 높이: 화면 − 24 · 위 손잡이
- 사진 → 정보가 세로로 이어지고 시트 안에서 스크롤
- 사진은 가로로 밀어 넘김(한 장이 폭의 72% · 휴대폰 86%) · 화살표·썸네일 없음

**사진 (PC)**

- 큰 사진 4:3 · 좌우 화살표 · 오른쪽 아래 `n / N` · 아래 썸네일 줄(72 × 54 · 고른 썸네일 보라 테두리)
- 사진이 1장이면 화살표·번호·썸네일을 숨깁니다.

**정보 (위 → 아래)**

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | `DESCRIPTION` | 객실 설명 (비어 있으면 생략) |
| 2 | `INFORMATION` 표 | `Type` 객실 유형 · `Occupancy` `Base 2 / Max 4` · `Bed type` 침대 · `Size` `33m²` |
| 3 | 칩 3개 | `Policy` · `Guide` · `Facilities` (처음 = Policy · 고른 칩 검정) |
| 4 | 흰 상자 | 고른 칩의 내용 (아래 표) |

| 칩 | 상자 제목 | 내용 |
|---|---|---|
| Policy | `Room policy` | 객실 정책 글 + 취소 안내: 무료취소 = 초록 상자(`✓ Cancellation policy` + 무료취소 문구) / 환불불가 = 빨간 띠 `Non-refundable` |
| Guide | `Room guide` | 객실 안내 글 (없으면 `-`) |
| Facilities | `Room facilities` | 객실 시설을 분류별로 · 분류 이름 + 회색 태그들 |

- 마지막으로 고른 칩을 다음에 팝업을 열 때도 기억합니다(프로토타입 동작 · 같은 방문 안).

**아래 줄**

- 왼쪽: `MEMBER RATE` + 고른 박수 전체 금액 `KRW 250,000 / 1 night` (물결 없음)
  - 매진: `Sold out` (회색) · 날짜가 없으면 `-`
- 오른쪽: [Booking →] → `Opening booking…` 뒤 숙소 예약 정보(3장)
  - 매진이면 버튼 글자 `Sold out` · 회색 · 누를 수 없음
- 날짜·인원 요약 줄은 넣지 않습니다.

**닫기:** × · 딤 누르기 · Esc

**프로토타입에서 보는 법:** 숙소 검색 결과에서 룸온리 카드의 내용 영역을 누릅니다. 태블릿 폭(1023 이하)에서는 시트로 열립니다.

---

## 11. 티켓 상세

**화면 주소:** `#/ticket/bridge/{1단계 카테고리}`
**들어오는 길:** 상단 메뉴 Tickets › 카테고리 · 티켓 검색 결과 카드(9.5) · 홈 추천 카드(2.5)

- 장바구니는 1단계 카테고리 단위입니다. 다른 1단계 카테고리로 가면 장바구니를 비웁니다(지금 개발환경과 같음).

### 11.1 머리 (K-01)

**구성 (위 → 아래)**

1. **2단계 세그먼트** — 2단계 카테고리가 있을 때만 (예: `Lift & Gondola Pass` · `Equipment Rental`)
   - 고른 칸은 흰 바탕 + 굵게 · 누르면 그 2단계의 상품·안내로 다시 그림
2. **경로 표시** (작은 대문자): `Tickets › 1단계 › 2단계`
   - **첫 칸 「Tickets」는 글자만입니다. 링크가 아니라 누를 수 없습니다.** (회색 글자)
   - 1단계 · 2단계 칸도 링크가 아닙니다.
3. 제목: `1단계 · 2단계` (2단계가 없으면 1단계만)
4. 배너
   - 1단계 카테고리의 배너 사진 · 모서리 둥근 상자
   - PC: 높이 440 · 위쪽 기준으로 자름(글자가 잘리지 않게)
   - 태블릿·휴대폰: 자르지 않고 원래 비율 그대로
   - 어드민에 태블릿용·휴대폰용 사진이 있으면 화면 폭에 따라 바꿔 씁니다.

### 11.2 섹션 탭 (K-02)

- `Overview` · `Tickets` · `Detail` · `Guide` · `Policy` · `Location`
- 누르면 그 절로 부드럽게 스크롤 · 스크롤하면 상단 메뉴 아래에 붙음 · 지금 절에 보라 밑줄
- 페이지 맨 아래까지 내리면 `Location`을 표시합니다.

### 11.3 본문 배치

| 폭 | 배치 |
|---|---|
| PC (1024 이상) | 왼쪽 절들 │ 오른쪽 장바구니(폭 362 · 스크롤하면 탭 줄 아래에 붙음) |
| 1023 이하 | 절들만 한 줄 · 장바구니 대신 하단 바(11.6) |

**절 순서:** Overview → Tickets(`Select tickets`) → Detail → Guide → Policy → Location

### 11.4 Overview

- 흰 상자 제목 `Description` · 본문 = 카테고리 개요
- 3줄까지 보이고 [Show more] / [Show less] (숙소 10.4와 같은 규칙 · 3줄 이하면 버튼 숨김)

### 11.5 상품 카드 · 옵션 줄 (K-03 · K-04 · K-05)

**절 제목:** `Select tickets`

**상품 순서 (K-05):** 상품의 첫 옵션 **사용기간 시작일 순**

- 지금 개발환경과 다릅니다(12-02 전달 「Differences from live」).

**상품 카드 (K-03)**

| 폭 | 배치 |
|---|---|
| PC | 맨 위 상품 이름 줄(연보라 바탕 · 왼쪽 정렬) → 사진(280) │ 옵션 줄들 |
| 태블릿 | 같음 · 사진 240 |
| 휴대폰 | 상품 이름 → 사진(10:7 · 자르지 않음) → 옵션 줄들 |

- 상품 이름 줄의 연보라 바탕은 상품끼리 구분하려는 것입니다.
- 검색 결과에서 들어온 상품은 카드에 보라 테두리를 두릅니다.
- 상품이 없으면 `No tickets on sale.`

**옵션 줄**

| 칸 | 내용 |
|---|---|
| 이름 | 쿠폰 이름(없으면 등급 `Adult` / `Child`) · 굵게 |
| 사용기간 | 이름 아래 작은 회색 글자 · 달력 아이콘 `2026.12.01 – 2027.03.31` (**옵션 줄마다**) |
| 금액 | `KRW 6,100` (검정 · 보라 아님) |
| 수량 | 원형 [−] 숫자 [+] |

- 태블릿·휴대폰: 1줄 = 이름·사용기간 / 2줄 = 금액(왼쪽) · 수량(오른쪽)
- 수량 = 장바구니 수량입니다. [+]를 누르면 바로 담깁니다(지금 개발환경과 같음).
  - 줄마다 0~20 · 0이면 [−]를 누를 수 없음
- **수량이 1 이상이면 숫자를 보라 굵게** 씁니다.
- 「Prices per person」 줄은 없습니다.

**[Detail] 버튼 삭제 (K-04 · 기능 변경)**

- 상품 카드의 [Detail] 버튼과 상품 상세 팝업을 만들지 않습니다.
  - 지금 개발환경에는 있습니다.

### 11.6 장바구니 (K-06 · K-07)

**PC — 오른쪽 장바구니 (K-06)**

머리: 티켓 아이콘 + `Cart` · (줄이 2개 이상이면) 오른쪽 [Clear all]

| 상태 | 내용 |
|---|---|
| 비었을 때 | `MEMBER RATE` + 이 카테고리 최저가 `KRW 6,100 ~` · 안내 `Your cart is empty. Use + to add tickets.` · [Select tickets] |
| 담았을 때 | 상품별 묶음 → `Total N ticket(s)` + 총액 → [Book now] → (로그인 전만) `✓ Sign in to book · Sign in` |

- **혜택 문구 2줄은 지웠습니다(12-03).** 빈 상태에 혜택 줄을 넣지 않습니다.
- [Select tickets]: `Select tickets` 절로 스크롤
- 상품별 묶음
  - 묶음 제목 = 상품 이름 **한 줄** · 길면 끝을 `…`로
  - 줄마다: 옵션 이름 + `× 수량` **한 줄**(옵션 이름이 길면 `…` · `× n`은 줄바꿈하지 않음) · 오른쪽 금액(단가 × 수량) · × (그 줄 지우기)
  - 묶음에 사용기간은 넣지 않습니다.
- [Clear all]: 장바구니를 모두 비웁니다.
- [Book now]: 티켓 구매자 정보(4장 · 로그인 필수 T-01)

**태블릿·휴대폰 — 하단 바 + 시트 (K-07 · 신규 개발)**

- 오른쪽 장바구니를 숨기고 화면 아래에 고정 바를 붙입니다.

| 상태 | 왼쪽 | 오른쪽 |
|---|---|---|
| 비었을 때 | `MEMBER RATE` + `KRW 6,100 ~` | [Select tickets] (절로 스크롤) |
| 담았을 때 | `N ticket(s)` + `KRW 12,200` + 보라 글자 `View cart ˅` | [Book now] |

- 담았을 때 왼쪽을 누르면 바 위로 **장바구니 시트**가 올라옵니다.
  - 머리 `Cart` · (줄 2개 이상) [Clear all]
  - 내용 = PC 장바구니의 상품별 묶음과 같음
  - 열린 동안 글자는 `Hide ˄` · 뒤 화면은 스크롤하지 않음
  - 닫기: `Hide` · 딤 누르기
- 가이드 플로팅 버튼은 바 위로 올립니다.

### 11.7 Detail · Guide · Policy (K-08)

- 각 절 = 제목 + 흰 상자 하나
- 상자 안 글은 **줄글(문자열)** 입니다. 입력한 줄바꿈을 그대로 살립니다.
  - HTML로 들어온 글이면 HTML 그대로 보여 줍니다.
  - 안쪽 여백 좌우 28(휴대폰 20) · 글머리 목록은 상자 안쪽으로
- 내용이 없으면: `No detail` · `No guide`
- **Policy 상자 맨 위에 취소 규정 초록 상자**를 넣습니다.
  - `✓ Cancellation policy`
  - `Full refund if unused before end date; otherwise no refund`
  - 그 아래 카테고리 정책 글

### 11.8 Location (K-09)

숙소 안내 패널 Location(10.8)과 같은 내용 · 같은 순서입니다.

1. 주소 상자: 핀 · `ADDRESS` · 주소 · [Open in Google Maps](검정 · 위) · [Copy address](흰색 · 아래 · 누르면 `Copied`)
2. 리조트 지도 그림 → 누르면 리조트 지도 팝업(9.3)

- 주소 = 카테고리 주소 데이터. 프로토타입은 비어 있으면 리조트 기본 주소를 넣습니다. 개발에서는 지금 개발환경 처리를 따릅니다.

**프로토타입에서 보는 법:** 티켓 검색 결과에서 카드를 누릅니다. 휴대폰 폭에서 [+]로 담고 하단 바의 `View cart`를 누릅니다.

---

## 12. 투어 상세

**화면 주소:** `#/tour/p/{상품 id}`
**들어오는 길:** 투어 검색 결과 카드(9.5) · 상단 메뉴 Tours › 카테고리(노출 상품이 1개면 바로 상세, 2개 이상이면 목록 — 지금 개발환경과 같음) · 홈 추천 카드

**기능·정책은 지금 개발환경과 같습니다.** 날짜를 먼저 고름 · 옵션별 운영일 · 잔여석 · 최대 20 · 날짜를 바꾸면 안내 후 초기화 · 이용일 전날까지 예약 · 회원만 예약 · 사진 크게 보기. 모양과 아래에 적은 동작만 바뀝니다.

### 12.1 머리 · 섹션 탭 (U-01 · U-02)

**머리 (U-01)**

1. 경로 표시: `Tours › 카테고리` — 「Tours」는 링크(→ 투어 검색 결과)
2. 상품 이름
3. 사진 모자이크 — 숙소 10.2와 같은 규칙(사진 수별 배치 · 휴대폰 밀어 넘기기 + `1 / N`)
   - 사진을 누르면 사진 크게 보기 창(10.2)
   - 휴대폰 사진은 커서 모양만 기본입니다(누르면 크게 보기는 열림).

**섹션 탭 (U-02):** `Overview` · `Tours` · `Itinerary` · `Story` · `Guide` · `Policy`

- 누르면 그 절로 스크롤 · 위에 붙음 · 지금 절 보라 밑줄 · 맨 아래면 마지막 탭

**본문 배치:** 티켓 상세와 같은 틀 — PC 왼쪽 절들 │ 오른쪽 「Your tour」 상자(12.5) / 1023 이하 절들만 + 하단 바

### 12.2 Overview (U-03)

**정보 상자**

| 칸 | 라벨 | 값 (예) |
|---|---|---|
| 1 | `Languages` | `English · Chinese` |
| 2 | `Tour type` | `Join-in group` / `Private tour` |
| 3 | `Meeting` | `Meet at designated spot` / `Hotel pickup` / `Pickup at your location` |

- PC: 3칸 가로(세로 구분선) · 태블릿·휴대폰: 줄마다 라벨 왼쪽 · 값 오른쪽
- 상자 아래쪽 **초록 조건 줄**(구분선 아래)
  - `✓ Free cancellation until 00:00, 3 days before the tour date` (무료취소 설정이 있을 때)
  - `✓ Instant confirmation`

**Description 상자:** 상품 개요 · 3줄 접기 + [Show more] (숙소 10.4와 같은 규칙)

### 12.3 날짜 · 옵션 · 수량 (U-04)

**절 제목:** `Tour date & options` · 무엇이든 고른 뒤에는 오른쪽에 글자 버튼 [Reset]

- [Reset]: 날짜·옵션·수량·안내 문구를 모두 지우고, 자동 이동 기록(12.4)도 처음으로 돌립니다.

세 단계가 위에서 아래로 이어집니다. 단계마다 번호 원 + 제목입니다.

**① `Select a date` — 달력**

- 흰 상자 안 달력. **PC·태블릿(768 이상) 2달 나란히 · 휴대폰 1달**
  - 화면 폭이 768을 넘나들면 1달 ↔ 2달로 다시 그립니다.
- 위 줄: `‹` · 가운데 고른 날짜(`Mon, Dec 7, 2026` 굵게) 또는 `Select a date` · `›`
  - 판매 기간 밖의 달로는 갈 수 없습니다(화살표 회색).
- 날짜 칸
  - 예약 가능: 숫자 아래 보라 점 · 누를 수 있음
  - 판매일이지만 모든 옵션 마감: 회색 점 · 누를 수 없음
  - 판매일 아님 · 오늘·내일 이전: 점 없음 · 누를 수 없음
  - 고른 날: 보라 채움
- 아래 범례: `● Available` · `● Sold out` · 오른쪽 `Book by the day before the tour`
- 예약 가능한 날이 하나도 없으면: `No dates available.`

**② `Select an option` — 옵션 줄**

- 줄마다: 글자 원(A · B …) + 옵션 이름 한 줄 · **금액은 없습니다**(지금 개발환경과 같음)
- **날짜를 고르기 전에는 모든 옵션을 누를 수 없습니다.** 제목 옆 작은 글자 `Select a date first`
- 날짜를 고른 뒤, 그 날 예약할 수 없는 옵션은 회색 + 오른쪽 `Sold out`(정원 마감) / `Not available`(운영하지 않는 날)
- 고른 옵션: 보라 2px 테두리 + 글자 원 보라 채움

**③ `Select quantity` — 수량 상자**

- 옵션을 고르기 전: 상자 안 가운데 `Select an option first`
- 옵션을 고른 뒤
  - **상자 머리** = `{날짜} · {옵션}` (예 `Mon, Dec 7, 2026 · Option A · Day Tour`) + 아래 `Price per person` / `Price per vehicle`
  - **머리 바탕은 옅은 보라**입니다. 아래 수량 줄과 구분하려는 것입니다(티켓 상품 이름 줄과 같은 색).
  - 수량 줄마다: 권종 이름 + 아래 `per person` / `per vehicle` · 금액 · 원형 [−] 숫자 [+]
  - 수량이 1 이상이면 숫자를 보라 굵게
  - 남은 자리가 5 이하면 아래 주황 글자 `Only a few spots left for this date.`
- 수량 제한(지금 개발환경과 같음): 합계가 남은 자리를 넘거나 20이 되면 [+]를 누를 수 없음

**날짜를 바꿀 때 (지금 개발환경과 같음)**

- 고른 옵션이 새 날짜에 안 되면: 옵션·수량을 지우고 안내 `The selected option is not available on this date, so the option and quantity were reset.`
- 옵션이 새 날짜에도 되면: 옵션은 두고 수량만 지웁니다.

**안내 문구 자리:** 안내 문구는 **지금 고를 단계의 제목 바로 위**에 놓습니다.

| 상태 | 안내가 붙는 단계 |
|---|---|
| 날짜를 아직 안 고름 | ① 위 |
| 날짜만 고름 | ② 위 |
| 날짜·옵션을 고름 | ③ 위 |

### 12.4 다음 단계로 자동 이동 (U-05)

**기본 규칙**

| 사용자가 한 일 | 이동 |
|---|---|
| 날짜를 처음 고름 | ② 옵션 단계 맨 위로 스크롤 (이미 옵션이 골라져 있으면 ③으로) |
| 옵션을 처음 고름 | ③ 수량 단계 맨 위로 스크롤 |

- **단계마다 한 번만** 움직입니다. 그 상품 화면에 들어온 뒤 처음 고를 때만입니다.
  - 그 뒤에 날짜·옵션을 바꾸면 움직이지 않습니다.
- [Reset]을 누르면 처음으로 돌아가, 다시 한 번씩 움직입니다.
- 다른 화면에 갔다가 **같은 투어로 돌아오면 움직이지 않습니다**(고른 상태를 그대로 둠).
- 스크롤은 상단 메뉴 + 탭 줄 아래에 단계 제목이 오도록 멈춥니다.

**검색 결과 카드로 들어올 때** (9.5 표와 같음)

| 카드 상태 | 바로 보여 주는 단계 |
|---|---|
| 그 날 그 옵션 예약 가능 | ③ 수량 (날짜·옵션 골라 둠) |
| 그 옵션만 마감 | ② 옵션 (날짜만 골라 둠 · 안내 문구 ② 위) |
| 그 날 모든 옵션 마감 | ① 날짜 (아무것도 안 고름 · 안내 문구 ① 위) |

- 이렇게 들어온 경우, 이미 지나온 단계는 「이동한 것」으로 칩니다. 예: ③으로 들어오면 그 뒤 날짜·옵션을 바꿔도 움직이지 않습니다.

### 12.5 「Your tour」 상자 · 하단 바 (U-06 · U-07)

**PC (1024 이상) — 오른쪽 상자 (U-06)** — 스크롤하면 탭 줄 아래에 붙음

머리: 아이콘 + `Your tour`

| 상태 | 내용 |
|---|---|
| 수량 0 | `MEMBER RATE` + 상품 최저가 `KRW 55,000 ~` · 초록 취소 줄 · 안내(아래) · [Select options] |
| 수량 1 이상 | 요약(`Date` · `Time` · `Option` 글자) → 묶음 → `Total N people` / `Total N vehicles` + 총액 → [Book now] → 초록 취소 줄 → (로그인 전만) `✓ Sign in to book` |

- 수량 0일 때 안내
  - 날짜·옵션을 하나도 안 고름: `Choose a date and an option.`
  - 하나라도 고름: `Choose a quantity to see the total.`
- 초록 취소 줄
  - 날짜를 고르기 전: `Free cancellation until 00:00, 3 days before the tour date`
  - 날짜를 고른 뒤: **실제 무료취소 마감일** `Free cancellation until Dec 4, 2026, 00:00`
- 묶음: 제목 = 옵션(`Option A · 이름`) · 줄마다 권종 `× 수량` · 금액 · × (그 권종 수량 0으로)
- [Select options]: `Tour date & options` 절로 스크롤
- [Book now]: 날짜·옵션·수량이 덜 골라졌으면 그 절로 스크롤 / 다 골랐으면 로그인 확인 → 투어 예약 정보(5장)

**태블릿·휴대폰 (1023 이하) — 하단 바 + 시트 (U-07)**

| 상태 | 왼쪽 | 오른쪽 |
|---|---|---|
| 수량 0 | `MEMBER RATE` + `KRW 55,000 ~` | [Select options] |
| 수량 1 이상 | `N people`(프라이빗 `N vehicles`) + 총액 + 보라 `View ˅` | [Book now] |

- 왼쪽을 누르면 바 위로 시트 `Your tour`: `Date` · `Time` · 묶음 · 초록 취소 줄
  - 열린 동안 `Hide ˄` · 닫기: `Hide` · 딤
- 티켓 하단 바(11.6)와 같은 모양입니다. 글자만 `View cart` 대신 `View`입니다.

### 12.6 Itinerary & inclusions (U-08 · U-09)

**절 제목:** `Itinerary & inclusions`

**옵션 칸** — 옵션이 2개 이상일 때만

- 회색 바탕 칸 안에 옵션마다 버튼: 위 `Option A` · 아래 작은 글자 옵션 이름(길면 `…`)
- 고른 옵션은 흰 바탕 · 이름 보라
- 처음에는 ②에서 고른 옵션(없으면 첫 옵션)의 일정을 보여 줍니다. ②에서 옵션을 고르면 일정도 그 옵션으로 바뀝니다.

**일정 상자 (U-08 · 기능 변경)**

- 머리: 운행 시간 `08:00–18:00` (굵게) · 오른쪽 글자 버튼 **`Expand`** / **`Collapse`**
  - **머리에 투어 유형 글자(`Join-in group` 등)는 넣지 않습니다.**
  - 버튼 글자는 정확히 `Expand` · `Collapse`입니다.
  - 펼칠 내용이 하나도 없으면 버튼을 숨깁니다.
- **세로 타임라인**: 줄마다 `시간 │ 점 │ 내용`
  - 점 사이를 세로 선으로 잇습니다. 마지막 단계(도착)는 점을 채웁니다.
  - 휴대폰: 시간을 내용 위 작은 회색 글자로 옮깁니다(`점 │ 시간 + 내용`).

| 단계 | 시간 | 제목 | 기본으로 보이는 것 | 펼치면 더 보이는 것 |
|---|---|---|---|---|
| 출발 | 첫 출발 `08:00~` | `Departure` | 출발지마다 `시간 이름` · 고객 지정이면 `You choose` 표시 | 출발지마다 상세 글·사진 · `Open map` 링크(고객 지정 제외) · 출발 안내 |
| 프로그램 | `09:30–11:00` | 프로그램 이름 | 체류 시간 `1 hr 30 min stay` | 설명 · 사진 썸네일(누르면 크게 보기) |
| 도착 | 첫 도착 `18:00~` (고객 지정이면 비움) | `Arrival` | 도착지마다 이름 | 도착지 상세 · 도착 안내 |

- `Expand`를 누르면 **모든 단계를 한 번에** 펼칩니다. `Collapse`는 모두 접습니다.
  - 지금 개발환경과 다른 점: 단계별이 아니라 전체를 한 번에 펼칩니다.
- 일정 데이터가 없으면 `No itinerary.`

**포함 · 불포함 상자 (U-09)**

- PC: 2단(`Included` │ `Not included`) · 태블릿·휴대폰: 위아래
- `Included`: 초록 체크 + 항목 / `Not included`: 빨간 × + 항목(회색 글자)
- **모든 항목을 보여 줍니다**(접기 없음). 없으면 `-`

### 12.7 Story · Guide · Policy (U-10)

**Story**

- 흰 상자 · 사진이 길어서 **560에서 접습니다(휴대폰 420)**. 아래를 흐리게 가립니다.
- [Show more] / [Show less]
- 접는 높이보다 짧으면 버튼을 숨깁니다(사진을 다 불러온 뒤 다시 판단).

**Guide · Policy** — 줄글 흰 상자 (안쪽 여백 24 · 28 / 휴대폰 20)

- **Policy 상자 맨 위에 취소 규정 초록 상자**를 먼저 넣고, 그 아래 상품 정책 글을 둡니다.
  - `✓ Cancellation policy`
  - `Change of mind: full refund until 00:00, 3 days before the tour date. No refund after that.`
  - `Cancelled by us (operational reasons, weather, etc.): full refund regardless of timing.`
  - 지금 개발환경과 다른 점: 취소 규정 상자가 새로 생깁니다.
- 예전의 「300px에서 접기」는 없앴습니다. Guide · Policy는 전부 보여 줍니다.

**줄글 공통**

- 글 안의 목록(`•` · `1.`)은 **왼쪽 여백 20**을 줍니다. 머리 기호가 상자 밖으로 나가지 않게 하려는 것입니다.
  - 목록 줄 사이 4
  - Story · Guide · Policy · 출발지 상세 글 모두 같습니다.
- 라이브 글의 빈 줄(`<div><br></div>`)은 숨기고 문단 사이를 12로 맞춥니다.
- 출발지 상세 글 안 사진은 최대 폭 320으로 작게 보여 주고, 누르면 크게 보기 창입니다.

**프로토타입에서 보는 법:** 시드 데이터의 데이투어(`p/2`) · 프라이빗(`p/3`)은 라이브 상품 글·옵션·일정을 옮긴 것입니다. 투어 검색 결과에서 마감 옵션 카드를 눌러 ②로 가는지 봅니다.

---

## 13. 내 예약 (목록 · 상세)

**화면 주소:** 목록 `#/mypage` · 상세 `#/mypage/acc/{예약번호}` · `#/mypage/ticket/{주문번호}` · `#/mypage/tour/{예약번호}` (로그인 필수)
**들어오는 길:** 상단 메뉴 My page › `My bookings` · 예약·구매 완료 화면 [View booking]

**기능·정책은 지금 개발환경과 같습니다.** 취소 · 티켓 부분취소 · 바코드 · 정보 수정 · 일정표 · D-day. 모양과 아래에 적은 것만 바뀝니다.
패키지 예약(목록 `Package` 표시 · 패키지 티켓 상자 · 패키지 취소)은 프로토타입에만 있음, 이번 범위 아님.

### 13.1 목록 — 머리 · 탭 · 칩 (B-01)

**구성 (위 → 아래)**

1. 머리: 작은 회색 대문자 `MY PAGE` · 제목 `My bookings`
2. **상태 탭** (아래 선 · 고른 탭 보라 밑줄): `Upcoming N` · `Past N` · `Cancelled N`
   - 숫자 = 그 탭의 예약 수(고른 상품 칩 기준)
3. **상품 칩**: `All` · `Stays` · `Tickets` · `Tours` (하나만 고름 · 처음 `All`)
4. 카드 목록

**탭 나누는 규칙** (프로토타입 기준 · 지금 개발환경 규칙과 다르면 개발환경 규칙을 따릅니다)

| 상품 | Upcoming | Past | Cancelled |
|---|---|---|---|
| 숙소 | 체크아웃일 ≥ 오늘 | 그 밖 | 취소 |
| 티켓 | 쓸 수 있는 미사용 쿠폰이 있음 | 그 밖 | 쿠폰 전부 취소 |
| 투어 | 이용일 ≥ 오늘 | 그 밖 | 취소 · 이관 |

- 순서: 예약한 때 최신순

**빈 상태**

- 아이콘 · `No upcoming bookings` / `No past bookings` / `No cancelled bookings` · `Try another tab or product filter.`
- Upcoming 탭만 [Find stays] → 홈

### 13.2 목록 — 카드 (B-02 · B-03)

**배치 (B-02)**

- PC: **2열** (간격 24) · 태블릿·휴대폰: **1열**
- **카드 전체가 링크**입니다. 누르면 그 예약 상세로 갑니다.
- 카드에 **금액 줄과 [View details] 버튼은 없습니다.**
- PC에서 마우스를 올리면 카드가 **위로 4 뜨고 그림자**가 생깁니다. 이름은 보라로 바뀝니다.
- 휴대폰(767 이하)은 카드에 **옅은 그림자**(`0 2px 8px rgba(22,27,37,.08)`)를 늘 넣어 카드끼리 구분합니다. 누르면 0.98로 살짝 작아집니다(PO 12-03).

**카드 구성**

| 영역 | 내용 |
|---|---|
| 머리 (왼쪽) | 상품 표시(아이콘 + `Stay` / `Ticket` / `Tour`) · 상태 배지 |
| 머리 (오른쪽) | `Booking no. {번호}`(티켓 `Order no.`) · `Booked {날짜, 시각}` |
| 본문 위 | 왼쪽 사진(104 · 휴대폰 80) + 오른쪽 이름 묶음 |
| 본문 아래 | 정보 줄 — **사진 아래에 카드 폭 전체**로 (위에 구분선) |

**이름 묶음 · 정보 줄 (B-03)**

| 상품 | 작은 글자 | 이름 | 그 아래 | 정보 줄 |
|---|---|---|---|---|
| 숙소 | 숙소 이름 | 객실 이름 | 상품 이름 | 달력 `체크인 – 체크아웃 · N night(s)` · 인원 `2 adults · 1 child` |
| 티켓 | 카테고리 | **첫 상품 이름 + ` +n more`** (상품이 2개 이상일 때) | — | 티켓 아이콘 **`n products · n tickets`** (사용기간 없음) |
| 투어 | 카테고리 | 상품 이름 | 옵션 글자 + 옵션 이름 | 달력 `이용일 · 08:00~` · 핀 출발지 · 인원 `Adult 2 · Child 1` |

**상태 배지**

| 상품 | 배지 |
|---|---|
| 숙소 | `Confirmed` · `Pending` · `Cancelled` |
| 티켓 | `Paid` · `Partly cancelled` · `Cancelled` |
| 투어 | `Confirmed` · `Partly cancelled` · `Cancelled` · `Transferred` |

**색 규칙 (B-03)**

- **Past 탭은 Upcoming 탭과 같은 색**을 씁니다.
- **Cancelled 탭만 회색**입니다: 카드 흐리게 · 사진 흑백 · 배지 회색
- 투어 형태 배지(`Join-in` / `Private`)는 **넣지 않습니다.**
- 패키지의 티켓 사용 상태 배지는 넣지 않습니다(패키지는 이번 범위 아님).

**D-day 배지:** Upcoming 탭의 숙소·투어 카드 사진 왼쪽 위에 `D-3` / `D-DAY` (보라)

**날짜 표기:** 내 예약 목록·상세는 디자인 시안대로 `Dec 7, 2026` · `Sat, Dec 12, 2026` 형식을 씁니다(PO 12-03 결정 · 1.5와 다른 곳은 이 화면뿐).

### 13.3 상세 — 공통 틀 (B-04 · 신규 디자인)

**구성**

- 맨 위: 보라 링크 `‹ Back to My bookings` · 제목(숙소·투어 `Booking details` / 티켓 `Order details`)
- 본문: 왼쪽 상자들 │ 오른쪽(폭 362 · 태블릿 280 · 스크롤하면 위에 붙음) `Cancellation policy` 상자 + `Payment` 상자

**왼쪽 상자 순서**

| 숙소 | 티켓 | 투어 |
|---|---|---|
| 요약 | 요약 | 요약 |
| 상품 | 주문 안내 | 상품 |
| (휴대폰) 취소 규정 | (휴대폰) 취소 규정 | **일정표 배너** |
| Stay details | Your tickets | (휴대폰) 취소 규정 |
| Guest information | Buyer info | Booking info |
| 예약 안내 | 고객센터 | Travellers |
| 고객센터 | | 고객센터 |
| | | 변경 이력(있을 때) |

**휴대폰 (767 이하)**

- 한 줄로 쌓습니다.
- `Cancellation policy` 상자는 **본문 안**으로 옮깁니다.
  - 숙소: `Stay details` 위
  - 티켓: `Your tickets` 위
  - 투어: 일정표 배너 아래 · `Booking info` 위
- `Payment` 상자는 맨 아래에 둡니다.

**공통 상자**

- 요약: 상품 표시 + 상태 배지 · `Booking no.`(티켓 `Order no.`) · `Booked on` · (취소했으면) `Cancelled on`
- `Cancellation policy`: 줄마다 아이콘 + 글
  - 지금 적용되는 무료취소 줄 = 초록 체크 · 취소했거나 지난 예약 = 회색 체크 · 환불불가 = 굵은 글 · 안내 = 회색 ⓘ
- `Payment`: 항목 줄 → `Total` → (환불이 있으면) `Refunded (full/partial)` −금액 · `Net paid` → `Payment method · …`
  - 화면의 `Credit card (mock)`은 프로토타입 전용 — 만들지 않음. 실제 결제수단을 보여 줍니다.
- **고객센터 상자 (B-11)** — 연락처는 라이브와 같습니다.
  - 제목 `Customer support`
  - `Contact number` `+82 10 3279 1687` · 아래 작은 글자 `WhatsApp` (누르면 WhatsApp 새 창)
  - `Email` `cs@high1global.com` (누르면 메일 쓰기)
  - 안내 `Contact support for payment confirmation, booking changes, or cancellation.`

**취소 줄 (모든 상품 공통)**

- 취소할 수 있는 동안, 상품 상자 안 아래에 「안내 글 + 취소 버튼」 줄을 둡니다.
- 안내 글은 **초록**입니다.
  - 숙소: 무료취소일 때 초록 `Free cancellation until Dec 4, 2026, 23:59 (KST)` · 환불불가면 회색 `Non-refundable rate — no refund if you cancel.`
  - 티켓: 초록 `Unused tickets can be cancelled by product and quantity.`
  - 투어: 초록 `Free cancellation by quantity until Dec 4, 2026, 00:00 (KST)`

### 13.4 상세 — 상품별 상자 (B-05 · B-06 · B-08)

**숙소 (B-05)**

| 상자 | 내용 |
|---|---|
| 상품 | 사진(+ D-day) · 숙소 이름 · 객실 이름 · 상품 이름 · 인원 · `N night(s)` |
| `Stay details` | `Check-in` · `Check-out` (요일 포함) · 취소 줄 [Cancel booking] |
| `Guest information` | [Edit](체크인 전날까지) · `Name` · `Email` · `Phone` · `Nationality` · 수정 기한 안내 |
| `Booking notice` | 상태별 한 줄 + 설명 (확정 `Your stay is confirmed` · 대기 `Your booking is pending` · 지남 `Thank you for staying with us` · 취소 `This booking was cancelled`) |
| 취소 규정 | 무료취소: `Free cancellation until …, 23:59 (KST)` + `After that: non-refundable` / 환불불가: `Non-refundable` + `No refund if you cancel this booking.` |
| Payment | `1 room × N night(s)` 금액 · `VAT` `Included` · `Total` |

- 취소 가능: 취소되지 않음 + 체크인 당일 전 (지금 개발환경과 같음)
- 패키지 줄·`Your tickets` 상자는 프로토타입에만 있음, 이번 범위 아님

**티켓 (B-06)**

- **「주문 상품(Products in this order)」 상자는 없습니다.**
- `Order notice`: 상태별 한 줄 (`Your tickets are ready` · `Some tickets were cancelled` · `This order was cancelled` · `This order has been completed`)
- `Your tickets`
  - 상태 칩: `Unused N` · `Used N` · `Cancelled N`
  - 상품별 묶음: 머리 = 상품 이름 + `N tickets`
  - **쿠폰 줄** (왼쪽)
    1. 등급 · 쿠폰 이름 (굵게)
    2. 쿠폰 번호
    3. `Valid : Dec 1, 2026 – Mar 31, 2027` (사용완료면 뒤에 ` · Used {날짜, 시각}`)
  - 오른쪽: 미사용 = [Show barcode] / 그 밖 = 상태 표시(`Used` · `Cancelled`)
  - 미사용 목록 아래 안내 `Tap Show barcode and scan it at the on-site POS or kiosk. One ticket = one person, one venue.`
  - 취소 줄 [Cancel tickets]
- `Buyer info`: [Edit] · `Name` · `Email` · `Phone` · `Nationality`
  - **[Edit]는 쿠폰이 전부 미사용이고 사용기간 안일 때만** 보입니다. 1장이라도 사용·취소되면 숨기고 안내 `Buyer info can't be changed once a ticket has been used or cancelled. Please contact customer support.` (PO 10-23 결정)
  - 사용기간이 모두 끝났으면 `The edit period has ended. Please contact customer support.`
- 취소 규정: `Unused tickets can be cancelled by product and quantity before the valid period ends (full refund).` · `Used or expired tickets are non-refundable.`
- Payment: 상품마다 소제목 + `등급 · 쿠폰 × N` 금액 (취소한 줄은 `(n cancelled)`)

**투어 (B-08)**

| 상자 | 내용 |
|---|---|
| 상품 | 사진 · 카테고리 · 상품 이름 · 옵션 글자 + 이름 · 수량(프라이빗은 차량 아이콘) |
| **일정표 배너** | 아래 설명 · **PC·휴대폰 모두 `Booking info` 위** |
| `Booking info` | [Edit] · `Tour date`(요일 · 운행 시간) · `Pickup` · (고객 지정 도착) `Drop-off` + `Your chosen location` · `Participants` `3 (Adult 2 · Child 1)` · `Language` · `Request` · 취소 줄 [Cancel booking] |
| `Travellers N` | [Edit] · 사람마다 카드: 이름 · `Main contact` / `Traveller n` · `Nationality` · `Phone` · `Email` · `Messenger` · 수정 기한 안내 |
| `Change history` | 있을 때만 · 최신순 · `날짜, 시각 · You / High1 CS` + 내용 |
| 취소 규정 | `Free cancellation until …, 00:00 (KST)`(초록) · `After that: non-refundable` · `Cancelled by us (operational reasons, weather, etc.): full refund regardless of timing.` |
| Payment | 권종마다 `권종 × N` 금액 (취소분 `(n cancelled)`) · Total · 환불 |

- 수정·취소 가능: 확정·부분취소 상태 + 무료취소 마감 전 (지금 개발환경과 같음)

**일정표 배너**

- 연보라 바탕 · 보라 테두리 줄 하나: 달력 아이콘 · 굵은 보라 `View itinerary` · 아래 `Check departure times, pickup points, schedule and inclusions` · 오른쪽 `›`
- 누르면 일정표 팝업(13.6)

### 13.5 바코드 팝업 (B-07)

**여는 곳:** `Your tickets`의 [Show barcode]

**위치:** PC = 화면 가운데(폭 480) / 태블릿·휴대폰 = 아래 시트(손잡이)

**구성 (위 → 아래)**

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 머리 | `Ticket barcode` + × |
| 2 | 상품 · 쿠폰 · 기간 | 작은 글자 상품 이름 · 굵게 `등급 · 쿠폰 이름` · `Valid : Dec 1, 2026 – Mar 31, 2027` (가운데 정렬) |
| 3 | 바코드 카드 | 흰 상자 안 바코드(CODE128 · 높이 96) + 아래 쿠폰 번호 |
| 4 | 팁 | 회색 상자 `Show this barcode at the ticket counter, POS or kiosk. One ticket = one person, one venue. Turn up your screen brightness if it does not scan.` |
| 5 | 넘김 | 쿠폰이 2장 이상일 때만 `‹  n / N  ›` (처음·끝에서 그쪽 화살표 회색) |
| 6 | 작은 링크 | `Mark as used on-site (prototype only)` — **프로토타입 전용 — 만들지 않음** |

- 넘기는 대상: **누른 쿠폰과 같은 상품의 미사용 쿠폰만** (지금 개발환경과 같음 · 다른 영업장 오사용 방지)
- 손가락·마우스로 좌우로 밀어 넘길 수 있습니다. 키보드 ← → 도 같습니다.
- 닫기: × · 딤 누르기 · Esc

### 13.6 일정표 팝업 (B-08)

**위치:** PC = 화면 가운데(폭 `min(1040, 화면 − 64)`) / 태블릿·휴대폰 = 아래 시트(높이 화면 − 24)

**머리:** `Itinerary & Inclusions` + ×

**본문:** PC 왼쪽 일정 │ 오른쪽 포함 사항(폭 360) · 태블릿·휴대폰 위아래

**왼쪽 — 일정**

- 머리: 달력 아이콘 + `Mon, Dec 7, 2026 · 08:00–18:00` · 오른쪽 `Expand` / `Collapse`
- 단계 줄마다: 점 · 시간 · 제목 · (내용이 있으면) ˅
  - **단계 줄을 누르면 그 단계만** 펼치고 접습니다.
  - `Expand` = 모두 펼침 · `Collapse` = 모두 접음
- 펼친 내용
  - 출발: 출발지마다 `시간 이름` · 예약한 출발지에 `Your pickup` 표시 · `Map ↗` 링크(고객 지정 제외) · 고객 지정 출발 정보 · 출발지 상세 · 출발 안내
  - 프로그램: 체류 시간 · 설명 · 사진 썸네일(누르면 크게 보기)
  - 도착: 도착지 · 고객 지정 도착이면 `Your drop-off` 표시 · 도착 안내

**오른쪽 — 포함 사항**

- `Included`: 초록 체크 + 항목 · **전부 표시**
- `Not included`: 빨간 × + 항목 · **처음 3개만** · 더 있으면 `Show all (N)` → 펼치면 `Show less`

**닫기:** × · 딤 누르기 · Esc (사진 크게 보기가 열려 있으면 Esc는 그 창만 닫음)

### 13.7 정보 수정 팝업 (B-09)

**종류 4개**

| 팝업 | 여는 곳 | 제목 | 안내(제목 아래) |
|---|---|---|---|
| 숙소 투숙자 | `Guest information` [Edit] | `Edit guest info` | `Editable until the day before check-in. Use English as on your passport.` |
| 티켓 구매자 | `Buyer info` [Edit] | `Edit buyer info` | `You can edit this only while all tickets are unused and valid. Changing the email resends your tickets to the new address.` |
| 투어 예약 정보 | `Booking info` [Edit] | `Edit booking info` | `Tour, option, date and quantity cannot be changed.` |
| 투어 여행자 | `Travellers` [Edit] | `Edit travellers` | `Up to 5 travellers. The main contact cannot be removed.` |

**틀**

- PC: 화면 가운데 · 폭 `min(640, 화면 − 64)` · 최대 높이 840
- 태블릿·휴대폰: 아래 시트 (높이 화면 − 24)
- 머리: 제목(22 · 휴대폰 18) + 안내 · 오른쪽 ×
- 아래 줄: [Close](흰색) · [Save](**검정** · PC 마우스 올리면 보라) — PC 오른쪽 정렬 · 휴대폰 두 버튼이 폭을 반씩
- 열 때: 태블릿·휴대폰은 아래에서 올라오고(다른 시트와 같음) PC는 살짝 떠오릅니다.
- 닫기: × · [Close] · 딤 누르기

**칸 배치 — 한 줄에 칸 하나 (라이브와 같음)**

- 모든 칸을 세로로 한 줄씩 놓습니다.
- 예외 — 두 쌍만 **나란히** 둡니다.
  - 휴대폰 번호: 국가번호 고르기(136 · 휴대폰 112) + 번호 (네 팝업 모두)
  - 메신저: 메신저 앱 + 메신저 ID (투어 여행자)
- 숙소 투숙자 · 티켓 구매자 팝업의 칸은 **숙소 예약 정보(3.3) · 티켓 구매자 정보(4.2) 화면과 같은 칸 · 같은 순서 · 같은 검사**입니다(PO 12-03).

**칸 목록**

| 팝업 | 칸 |
|---|---|
| 숙소 투숙자 · 티켓 구매자 | Nationality *(고르기) · First name * · Middle name · Last name * · Email *(아래 `Booking confirmation will be sent to this email.`) · Phone number *(국가번호 고르기 + 번호) |
| 투어 예약 정보 | Pickup / meeting point * · (고객 지정 출발) 출발 시간·장소 · (고객 지정 도착) Drop-off · Preferred language * · Special requests (200자 · 글자 수 표시) |
| 투어 여행자 | 여행자 카드마다 First name * · Last name * · Nationality * · Email * · Phone *(국가번호+번호) · Messenger app + ID · [+ Add traveller (n/5)] |

- 투어 예약 정보: 고객 지정 출발 시간·장소도 한 줄에 하나씩입니다. 출발지를 바꾸면 안내 `Changing the pickup point changes the departure time to {시각}.`
- 투어 여행자: 1번 카드 = `Main contact · from your account`(삭제 불가) · 2번부터 [Remove]

**저장 (지금 개발환경과 같음)**

- 틀린 칸이 있으면 본문 아래 오류 문구(숙소·티켓 `Enter your first name.` · `Enter your last name.` · `Enter a valid email.` · `Enter your phone number.` / 투어 `Please check the highlighted fields.`)
- 바뀐 것이 없으면 안내 팝업 `Nothing changed.`
- 저장하면 팝업을 닫고 짧은 알림(예: `Saved. A confirmation email was sent.`)
  - 화면 알림 끝의 `(mock)`은 프로토타입 전용 — 만들지 않음

### 13.8 취소 팝업 (B-10)

**틀:** 바코드 팝업(13.5)과 같음 — PC 화면 가운데(숙소 480 · 티켓·투어 수량 선택 560) / 태블릿·휴대폰 아래 시트 · 머리 제목 + ×

**숙소 (룸온리)**

| 순서 | 요소 | 내용 |
|---|---|---|
| 1 | 머리 | `Cancel this reservation?` |
| 2 | 상품 줄 | 사진(72) · 숙소 이름 · 객실 이름 · `체크인 – 체크아웃` |
| 3 | 금액 상자 (회색) | `Amount paid` · `Cancellation fee` · 구분선 · `Refund` (굵게) |
| 4 | 안내 | 환불이 있으면 초록 `Within the free-cancellation period — full refund to your original payment method.` / 없으면 회색 `Non-refundable — no refund.` |
| 5 | 작은 글자 | `Once cancelled, this can't be restored.` |
| 6 | 버튼 | [Keep booking] (흰색) · [Cancel booking] (검정 · PC 마우스 올리면 보라) |

- 패키지 취소(`Cancel this package?`)는 프로토타입에만 있음, 이번 범위 아님.

**티켓 — 2단계**

1. **수량 고르기** `Cancel tickets`
   - 안내 `Choose how many unused tickets to cancel. Used or expired tickets can't be cancelled.`
   - 상품별 묶음 → 줄마다: `등급 · 쿠폰 이름` · 아래 `KRW 6,100 · unused N` · 오른쪽 [−] 숫자 [+] (0 ~ 미사용 수)
   - 금액 상자: `Tickets to cancel` · `Cancellation fee` `KRW 0` · `Refund`
   - 초록 안내 `Unused tickets get a full refund to your original payment method.`
   - 버튼: [Keep tickets] · 오른쪽 버튼은 0장이면 `Select tickets`(누를 수 없음) / 고르면 `Cancel N ticket(s)`
2. **확인** — 숙소와 같은 확인 팝업
   - 제목 `Cancel N ticket(s)?` · `Tickets to cancel` · `Cancellation fee` · `Refund` · 안내 `Only unused coupons are cancelled. This cannot be undone.`
   - [Keep tickets] · [Cancel N ticket(s)]
   - 확정하면 알림 `Cancelled. Refund KRW 12,200`

**투어 — 2단계**

1. **수량 고르기** `Cancel booking`
   - 상품 줄: 사진 · 상품 이름 · `옵션 이름 · 이용일`
   - 안내 `Choose the quantity to cancel. Cancelling all cancels the whole booking.`
   - 권종마다: 이름 · 아래 `KRW 55,000 · booked N` · [−] 숫자 [+]
   - 금액 상자: `Quantity to cancel` · `Cancellation fee` `KRW 0` · `Refund`
   - 초록 안내 `Within the free-cancellation period — full refund to your original payment method.`
   - 버튼: [Keep booking] · `Select quantity`(0이면 누를 수 없음) / `Cancel N`
2. **확인** — 제목 전부 고르면 `Cancel the whole booking?` / 일부면 `Cancel N item(s)?` · [Keep booking] · [Cancel booking]

- 두 단계 확인은 지금 개발환경과 같이 유지합니다.
- 환불 계산·상태 변경(부분취소 · 전체취소)은 지금 개발환경과 같습니다.

### 13.9 투어 영문 표기 「Travellers」 (B-12)

- 투어 예약자를 가리키는 **영문 단어를 모두 `Travellers`로** 바꿉니다(예전 `Booker` / `Bookers`).
- 한국어 `예약자` · 중국어 `预订人`은 그대로입니다.

| 화면 | 바뀐 영문 |
|---|---|
| 투어 예약 정보 (③ 5.3) | 안내 `Travellers are contact persons (up to 5). … Notices are emailed to all travellers.` · 절 제목 `Traveller information` · 카드 `Traveller 1` · 버튼 `+ Add traveller` · `Up to 5 travellers.` · 수정 안내 `You can edit travellers, pickup point, …` |
| 투어 예약 완료 (③ 5.5) | `A confirmation email was sent to N traveller(s).` · 정보 목록 라벨 `Travellers` |
| 내 예약 상세 | 상자 제목 `Travellers` · 카드 `Traveller n` |
| 수정 팝업 | `Edit travellers` · `+ Add traveller` · 안내 `Up to 5 travellers. …` · 저장 알림 `… emailed to all travellers.` |

- ③ 5.3 · 5.5에 적힌 `Booker information` · `[+ Add booker]` · `Bookers`도 이 표대로 고칩니다.

**프로토타입에서 보는 법:** 데모 계정(`demo@high1.com` / `demo`)으로 로그인 → My page › My bookings. 숙소·티켓·투어 데모 예약이 들어 있습니다. 티켓 상세에서 [Show barcode] → [Cancel tickets]를, 투어 상세에서 `View itinerary` → [Edit] → [Cancel booking]을 차례로 눌러 봅니다.

---

## 변경 이력

| 버전 | 날짜 | 내용 |
|---|---|---|
| v1.1 | 2026-12-03 | 프런트 v0.8.159 기준. 9~13장 신설(검색 결과 · 숙소 상세 · 티켓 상세 · 투어 상세 · 내 예약). 1.5 금액 표기(`KRW` 앞) · 4.1 티켓 로그인 = 라이브와 같음 · 5.4 투어 결제 승인 = 라이브와 같음 · 6.5 이름 검사 = 개발환경 규칙 · 8.2 FAQ 머리 작은 글자 삭제 · 8.3 공지 머리·흰 상자로 정정 · 0장 기준 문장 추가 |
| v1.0 | 2026-11-30 | 최초 작성 (프런트 v0.8.130 기준) |
