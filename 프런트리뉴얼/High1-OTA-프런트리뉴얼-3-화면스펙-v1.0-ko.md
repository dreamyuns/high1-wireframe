# High1 OTA — 프런트 디자인 리뉴얼 ③ 화면별 상세 스펙 v1.0

- 문서 버전: v1.0 (2026-11-30)
- 기준 프로토타입: 프런트 **v0.8.130** · 리조트 지도 v1.1 · 셔틀버스 v7
- 프로토타입 주소: https://high1-prototype.netlify.app/front/
- 함께 보는 문서
  - ① 변경 요약 — `High1-OTA-프런트리뉴얼-1-변경요약-v1.0-ko.md` (항목 번호 C-01 등)
  - ② 디자인 가이드 — `High1-OTA-프런트리뉴얼-2-디자인가이드-v1.0-ko.md` (색·크기·부품)

---

## 0. 이 문서를 읽는 방법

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
| 금액 | 숫자 + 한 칸 + `KRW` (C-08) | `140,800 KRW` | 사이트 전체 |
| 짧은 날짜 | `MM.DD(요일)` (C-09) | `12.07(Mon)` | 검색 칸 · 달력 요약 · 카드 |
| 긴 날짜 | `YYYY.MM.DD(요일)` (C-09) | `2026.12.07(Mon)` | 예약·구매·결제·완료 화면 · 취소 안내 · 사용기간 |
| 기간 | `시작 – 끝 · N night(s)` | `12.07(Mon) – 12.08(Tue) · 1 night` | 숙소 검색 칸 · 달력 요약 |
| 공지 날짜 | `YYYY.MM.DD` | `2026.10.26` | 공지 목록·상세·팝업 |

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
**들어오는 길:** 티켓 목록에서 수량을 담고 구매 버튼

### 4.1 구매 로그인 필수 · 단계 표시 (T-01 · T-02)

**구매 로그인 필수 (T-01 · 정책 변경)**

- 티켓을 구매하려면 **로그인해야 합니다.**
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

**구성 (위 → 아래):** 제목 `Booking details` · 안내 · `Booker information`(예약자 카드 · [+ Add booker]) · `Departure` · (고객 지정 도착이면) `Drop-off` · `Other information`(선호 언어 · 요청사항) · `Terms` · 수정 안내 · 오류 문구 · [Continue to payment] · `‹ Back to tour`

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

**투어 결제 승인 동의 (R-06 · 신규 개발)**

- 결제 화면에 숙소·티켓과 같은 체크를 **새로 넣습니다.** 필수입니다.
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
- 안내: `A confirmation email was sent to N booker(s).`
- 정보 목록

| 라벨 | 내용 |
|---|---|
| Tour | 상품명 · 그 아래 옵션명 |
| Date | 긴 날짜 · 그 아래 운행 시간 |
| Pickup | 출발지 (지금 개발환경 표시와 같음) |
| Drop-off | 고객 지정 도착일 때만 · 그 아래 `Your chosen location` |
| Guests | 수량 종류별 `이름 × 수` |
| Language | 선호 언어 |
| Bookers | 예약자 이름 줄마다 |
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

- 작은 글자 `FAQ` · 제목 `How can we help you?`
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
| 제목 | `Notices` |
| 부제 | `Check current HIGH1 announcements and service updates.` |
| 줄 | 공지마다 한 줄 · 제목(굵게) · 그 아래 날짜 `YYYY.MM.DD` · 오른쪽 `›` |
| 더 보기 | 처음 10개 · 남으면 [Show more (10/N)] → 10개씩 더 |
| 없음 | `No notices yet.` |

- 순서: 게시 시작일 최신순 (지금 개발환경과 같음)
- **고정 표시 · N(새 글) 배지는 쓰지 않습니다.**
- 노출: 게시 중이고 게시 기간 안인 공지

**상세** — 화면 주소 `#/info/notices/{id}`

- 작은 글자 `Notice` · 제목 · 날짜 · 구분선 · 본문(어드민 입력 그대로) · [Back to list]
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

## 변경 이력

| 버전 | 날짜 | 내용 |
|---|---|---|
| v1.0 | 2026-11-30 | 최초 작성 (프런트 v0.8.130 기준) |
