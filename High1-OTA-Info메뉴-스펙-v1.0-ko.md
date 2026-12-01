# High1 OTA — Info 메뉴 개발 스펙 v1.0 (고객센터 · 리조트 지도 · 셔틀버스 · FAQ · 공지 · 플로팅 가이드)

| 항목 | 내용 |
|---|---|
| 버전 · 날짜 | v1.0 rev1 · 2026-10-26 |
| 대상 | 개발사(Reotrip) |
| 범위 | 프런트(PC·모바일) Info 메뉴와 하위 화면 5개 · 플로팅 가이드 버튼 · 언어 선택 · 어드민 화면관리 > 셔틀 안내(시간표 업로드) |
| 대체 문서 | `reference/High1-OTA-Shuttle-Bus-Spec-v1.0.md` · `reference/High1_ResortMap_Spec_v1.0_EN.md` (2026-08-12) → **이 문서로 대체** |
| 기준 프로토타입 | 어드민 v0.7.74 · PC v0.8.86 · 모바일 v0.8.16 · 셔틀 안내 v5 |

**프로토타입 링크**

| 화면 | URL |
|---|---|
| PC 고객센터 | https://high1-prototype.netlify.app/front/#/info/cs |
| PC 리조트 지도 | https://high1-prototype.netlify.app/front/#/info/resort-map |
| PC 셔틀버스 | https://high1-prototype.netlify.app/front/#/info/shuttle-bus |
| PC 공지 | https://high1-prototype.netlify.app/front/#/info/notices |
| 모바일 | https://high1-prototype.netlify.app/mobile/ (오른쪽 위 메뉴 > Info) |
| 어드민 셔틀 안내 | https://high1-prototype.netlify.app/admin/#/shuttle |
| 셔틀 안내 단독(시각 고정 시연) | https://high1-prototype.netlify.app/shuttle-prototype/index.html?now=14:05 |

> 프로토타입은 기능·동작 기준이다. PC·모바일은 **기능이 완전히 같고** 배치만 다르다.
> 프로토타입의 언어 선택에는 내부 검토용 **한국어**가 들어 있다. **운영 사이트에는 한국어가 없다**(English · 简体中文 · 繁體中文).

---

## 1. 무엇이 바뀌는가

| # | 변경 | 요약 |
|---|---|---|
| 1 | GNB `Info` 메뉴 신설 | 마이페이지에 있던 고객센터·FAQ·공지를 꺼내고 리조트 지도·셔틀버스를 더해 한 메뉴로 묶는다 |
| 2 | 마이페이지 정리 | 마이페이지 하위에서 FAQ·CS Center(·Notice)를 뺀다 |
| 3 | 리조트 지도 · 셔틀버스 | 사이트 **안의 페이지**로 연다(GNB 유지, 같은 탭). 언어는 사이트 언어를 따른다 |
| 4 | 셔틀 출발 시간 | 출발·도착을 고르면 노선별 다가올 출발 · 다음 출발 시각 표시(한국시간) |
| 5 | 어드민 셔틀 안내 | 화면관리 > 셔틀 안내 — 시간표 엑셀 업로드 · 내려받기 · 노출 스위치 |
| 6 | 플로팅 가이드 버튼 | 모든 페이지 오른쪽 아래 → Resort Map · Shuttle Bus · FAQ (예약·결제 화면 제외) |
| 7 | 언어 선택 | English · 简体中文 · 繁體中文 |

---

## 2. 메뉴 구조

### 2.1 GNB 순서

```
[로고]  [언어]  Accommodation ▾  Ticket ▾  Tour ▾  Info ▾  Mypage ▾  [Sign in]
```

- `Info`는 **Tour 바로 오른쪽**. 다른 GNB 메뉴와 같은 드롭다운(마우스 오버) 방식.
- 모바일은 전체 메뉴(드로어)에서 `Tour` 다음에 `Info` 아코디언.

### 2.2 Info 하위 (PC·모바일 같은 순서)

| 순서 | 라벨 | 이동 | 운영 주소 |
|---|---|---|---|
| 1 | CS Center | 고객센터 | `/info/customer-center` |
| 2 | Resort Map | 리조트 지도 | `/info/resort-map` |
| 3 | Shuttle Bus | 셔틀버스 안내 | `/info/shuttle-bus` |
| 4 | FAQ | FAQ(기존 화면 그대로) | `/faq` |
| 5 | Notice | 공지 목록 | `/info/notices` (상세 `/info/notices/{id}`) |

- 메뉴 라벨은 다른 GNB 메뉴와 같이 영문 표기.
- 모두 **로그인 없이** 볼 수 있다.

### 2.3 마이페이지에 남는 것

| PC `Mypage ▾` | 모바일 드로어 |
|---|---|
| Profile · My Bookings · Log out | My Bookings · Profile |

### 2.4 주소 변경 — 리다이렉트 (필수)

| 옛 주소 | 새 주소 |
|---|---|
| `/my-page/customer-center` | `/info/customer-center` |
| `/my-page/notices` | `/info/notices` |
| `/my-page/notices/{id}` (있는 경우) | `/info/notices/{id}` |

- 영구 이동(301). 외부 링크·검색 결과·북마크로 옛 주소에 들어와도 새 화면이 열려야 한다.
- FAQ는 이미 `/faq`라 변경 없음.

---

## 3. 고객센터 (CS Center)

현재 운영 사이트 `/my-page/customer-center`의 내용을 그대로 옮긴다(문구 변경 없음).

| 요소 | EN 문구 |
|---|---|
| 제목 | Customer Service Center |
| 인사 | Hello, welcome to High1 CS Center. |
| 운영일 | Business Days: Mon ~ Fri |
| 휴무 | Holidays: Closed weekends |
| 안내 | If you have any questions, please contact us via email, WhatsApp, or KakaoTalk below. |
| Email | cs@high1global.com (mailto 링크) |
| WhatsApp | +82 10 3279 1687 |
| KakaoTalk | High1 CS |
| 하단 안내 | If email or WhatsApp is inconvenient, feel free to reach us via KakaoTalk. |

- 简体·繁體 문구는 운영 사이트 기존 번역을 쓴다.

---

## 4. 공지 (Notice)

### 4.1 데이터 — 어드민 화면관리 > 공지사항 (기존)

| 필드 | 설명 |
|---|---|
| title_en / title_zh | 제목. EN 필수 · ZH 선택(없으면 EN 표시) |
| body_en / body_zh | 본문(리치 텍스트). EN 필수 · ZH 선택 |
| published | 게시 여부 |
| start / end | 게시 시작 · 종료 일시(비우면 제한 없음) |
| popup_enabled · target_pages · version | 팝업 설정 — **이 문서 범위 밖**(팝업은 별도) |
| updated | 수정 일시(시스템) |

### 4.2 노출 규칙

- **게시중**만 노출: `published = 켜짐` AND (시작 일시 없음 또는 지남) AND (종료 일시 없음 또는 안 지남).
- 정렬: 게시 시작 일시(없으면 수정 일시) **최신순**.
- 언어: 简体·繁體 화면은 `title_zh`·`body_zh`, 없으면 EN.

### 4.3 화면

| 화면 | 구성 |
|---|---|
| 목록 `/info/notices` | 제목 「Notices」 · 부제 「Check current HIGH1 announcements and service updates.」 · 행 = 제목 + 날짜(YYYY-MM-DD, 게시 시작일 또는 수정일) · 행 클릭 → 상세 · 0건이면 「No notices yet.」 |
| 상세 `/info/notices/{id}` | 제목 · 날짜 · 본문 · [Back to list] · 게시중이 아닌 공지 주소로 들어오면 목록으로 이동 |

---

## 5. 리조트 지도 (Resort Map)

### 5.1 열기

- 사이트 안의 페이지 `/info/resort-map`. **GNB(모바일은 헤더·메뉴)가 그대로 있고 같은 탭**에서 연다.
- 페이지 스크롤은 **1개**(지도 영역 안에 별도 세로 스크롤 없음). 아래에 사이트 푸터.
- **언어는 사이트 언어를 따른다.** 지도 안에 별도 언어 버튼을 두지 않는다.

### 5.2 화면 구성

1. 타이틀 「High1 Resort Full Map」
2. 지도 영역(이미지 1200×820 기준): 배경 일러스트 + 이미지 위 절대좌표 핀(지도 라이브러리 미사용)
3. 오른쪽 위 카드: 카테고리 목록(All · Hotel & Condo · Water World · Ski · Golf · Casino)
4. 정보 팝업: 핀 클릭 시 사진 · 이름 · 도로명주소 · TEL · [Book Details](숙소만)
5. 줌 버튼(모바일만): [＋] / [−]

### 5.3 데이터 — 장소 16곳

필드: `id · cat · pin{l,t} · info{l,t} · name{en,zh,zht} · road{en,zh,zht} · tel` (지번주소는 표시하지 않음)

| id | 카테고리 | 핀 좌표(l,t) | 팝업 좌표(l,t) | 이름(EN) |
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
| unamjeong | (없음) | 950,491 | 779,245 | Unamjeong |
| waterworld | waterworld | 1030,536 | 878,290 | High1 Water World |
| casino | casino | 796,597 | 796,354 | Kangwon Land Casino |

- 이름·주소 전체(EN·简体·繁體)는 프로토타입 `resort-map/index.html`의 `PLACES` · `TABS` · `I18N` 값을 쓴다.

### 5.4 예약 링크(숙소만)

| id | 연결 |
|---|---|
| condo_valley | `/accommodation/condominium?property=05%3A1401&variant=legacy` |
| condo_hill | `/accommodation/condominium?property=05%3A1701&variant=legacy` |
| condo_mountain | `/accommodation/condominium?property=05%3A1501&variant=legacy` |
| hotel_palace | `/accommodation/hotel?property=02%3A1201&variant=legacy` |
| hotel_convetion | `/accommodation/hotel?property=01%3A1301&variant=legacy` |
| hotel_main | 없음 → [Book Details] 미표시 |

- 숙소 외 장소(스키·골프·카지노·워터월드·운암정)는 버튼 없음.

### 5.5 카테고리 · 색

| 카테고리 | EN | 색 |
|---|---|---|
| (전체) | All | #cbd5e1 |
| hotelncondo | Hotel & Condo | #3b82f6 |
| waterworld | Water World | #22d3ee |
| ski | Ski | #a78bfa |
| golf | Golf | #f59e0b |
| casino | Casino | #f43f5e |

- 핀 점 · 라벨 · 카테고리 목록이 같은 색. 지도 배경과 겹치는 초록 계열은 쓰지 않는다.

### 5.6 핀 · 팝업 · 배경

- **All**: 숙소 6곳은 이름 라벨(카테고리 색 배경 + 흰 글자), 나머지 10곳은 작은 점 → 마우스 오버·클릭 시 라벨.
- **카테고리 선택**: 그 카테고리 핀만 라벨로 표시 + 배경을 강조 이미지로 교체(`tab_hotelncondo.jpg` · `tab_waterworld.jpg` · `tab_ski.jpg` · `tab_golf.jpg` · `tab_casino.jpg`, 기본 `fullmap.jpg`).
- 정보 팝업: 열리면 지도 어둡게 · 닫기 = X 버튼 + 팝업 바깥 클릭.
- 구현 주의: 배경 교체는 JS로 `style.backgroundImage` 직접 지정(CSS 속성 선택자 방식은 일부 Chromium에서 다시 그리지 않음) · 크기 조절은 `transform` 대신 `zoom`.

### 5.7 반응형

- **PC**: 지도를 화면 폭에 맞춰 축소(최대 1배). 카테고리 카드 상시 펼침.
- **모바일(≤700px)**: 지도 끌어서 이동 + 두 손가락 확대 + [＋]/[−](처음 0.85배 · 0.5~1.7배) · 카테고리 카드는 접힘(「Menu ☰」 → 펼치면 Menu · ✕) · 정보 팝업은 화면 가운데(좌우 12px · 최대 폭 330px) · 카드·줌 버튼은 지도 이동 중에도 고정.

---

## 6. 셔틀버스 (Shuttle Bus)

### 6.1 열기

- 사이트 안의 페이지 `/info/shuttle-bus`. GNB 유지 · 같은 탭 · 페이지 스크롤 1개 · 아래 사이트 푸터.
- **언어는 사이트 언어를 따른다**(페이지 안 언어 버튼 없음).
- 머리글: 제목 「High1 Resort Shuttle Bus」 · 부제 「Free circular shuttle · 3 routes · 11 stops」.

### 6.2 노선 3개

| # | id | 이름(EN / 简体 / 繁體) | 색 | 정류장 순서 |
|---|---|---|---|---|
| 1 | `palace` | Palace Circular / 宫殿循环 / 宮殿循環 | `#E0A400` | ms → mf → hp → cg → ww → hill → val → gh → cc → pal |
| 2 | `sabuk` | Sabuk Circular / 舍北循环 / 舍北循環 | `#D6006E` | ms → mf → hp → cg → ww → sb |
| 3 | `high1` | high1 Circular / high1循环 / high1循環 | `#7A2A8F` | ms → mf → hp → cg → ww → hill → val |

- 3개 노선 공통 구간: `ms → mf → hp → cg → ww`. 이후 사북 → `sb` / 팰리스·하이원 → `hill → val` / 팰리스만 `gh → cc → pal`.
- 모든 노선은 왕복 순환.

### 6.3 정류장

| id | EN | 简体 | 繁體 | 비고 |
|---|---|---|---|---|
| ms | Mountain Ski House | 山地滑雪之家 | 山地滑雪之家 | |
| mf | Mountain Condo F | 山地公寓F栋 | 山地公寓F棟 | |
| hp | Hill Parking Lot | 山坡停车场 | 山坡停車場 | |
| cg | Casino & Grand Hotel | 赌场&大酒店 | 賭場&大酒店 | 탑승 위치 2곳 |
| ww | Water World | 水上世界 | 水上世界 | |
| hill | Hill Condo | 山丘公寓 | 山丘公寓 | 영업 시 경유 |
| val | Valley Condo | 溪谷公寓 | 溪谷公寓 | 영업 시 경유 |
| gh | Gohan Station | 古汉站 | 古漢站 | 탑승 위치 2곳 |
| cc | High1 CC (Golf) | High1高尔夫 | High1高爾夫 | 탑승 위치 2곳 |
| pal | Palace Hotel | 宫殿酒店 | 宮殿酒店 | |
| sb | Sabuk Station | 舍北站 | 舍北站 | 탑승 위치 + 역 표시 |
| m650 | M650 Museum | — | — | **시간표 전용 코드**(사북 순환 ww–sb 사이). 노선도·출발/도착 선택에는 나오지 않고 시간 계산에만 쓰임 |

- `hill` · `val`에는 「＊ seasonal (when open)」 표시.

### 6.4 탑승 위치 · 방향

| 정류장 | 탑승 위치 | 방향(→ 행선지) |
|---|---|---|
| cg | 2곳 | (a) → mf · (b) → pal, sb, ww |
| gh | 2곳 | (a) → mf, cg · (b) → pal |
| cc | 2곳 | (a) → mf, cg, ww · (b) → pal |
| sb | 탑승 위치 1 + 역 표시 1 | 탑승 위치 + 「Sabuk Station」 표시 라벨 |
| 나머지 | 1곳 | — |

- 탑승 위치 이미지: 정류장마다 1장 `stops/{id}.jpg`(11장, 프로토타입 `shuttle-prototype/stops/`).
- 이미지 위 번역 라벨 좌표(이미지 폭·높이 %, 왼쪽 위 기준) — `to` = 행선지, `plain` = 이름만:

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

- 라벨 모양: 배경 `#1f2a44`, 흰 글자 15px, 아래 줄 11px `#a9c7ff`, 둥근 모서리 · 그림자 · 최대 폭 약 192px. 내용 = 정류장명 + (`to`) 「→ 행선지」 / (1곳) 「Boarding point」 / (`plain`) 이름만.

### 6.5 화면 구성

```
[머리글]
▌Find your route
  Select From and To to see the next departure times.      ← 안내 문구(6.8)
  [From ▾]  →  [To ▾]
  Available routes  (1 Palace Circular) (3 high1 Circular)
[모바일만]  [ 🚏 Boarding & departure times ]               ← 큰 버튼(6.9)
▌Route map & boarding location
  ┌ 노선도(왼쪽) ───────┐ ┌ 탑승 위치 카드(오른쪽, PC) ──────┐
  │ 범례 · 세로 노선도   │ │ 정류장명 · EN명 · 노선 점          │
  │                     │ │ [출발 시간 표(6.7)]                │
  │                     │ │ [탑승 위치 이미지 + 번역 라벨]      │
  └─────────────────────┘ └──────────────────────────────────┘
```

### 6.6 노선 찾기 · 노선도

**노선 찾기**
- `From` · `To` 선택(첫 항목 = 선택 안내 「Select a stop」). 한쪽에서 고른 정류장은 다른 쪽에서 선택 불가.
- 둘 다 고르면: 두 정류장을 모두 지나는 노선을 「Available routes」 색 칩으로 표시 · 없으면 「No single route connects these stops. Transfer at Water World.」 · 노선도 경로 강조 · 탑승 위치 카드 = 출발 정류장.
- 출발만 고르면: 탑승 위치 카드 = 출발 정류장(강조 없음).

**세로 노선도(SVG 1개)**

| 값 | 프로토타입 |
|---|---|
| viewBox 폭 | 410 |
| 행 높이 · 위 여백 | 58 · 34 |
| 노선 세로선 X | sabuk 42 · palace 74 · high1 106 |
| 정류장명 X | 138 |
| 행 순서(위→아래) | ms, mf, hp, cg, ww, sb, hill, val, gh, cc, pal |

- 선: 노선별 색 세로선(두께 4). 정류장마다 지나는 노선 수만큼 원(r 6.5, 흰 바탕 + 노선 색 테두리).
- 정류장명: 15px · 굵기 600(선택 시 700) · 클릭 → 그 정류장 탑승 위치.
- 경로 강조(출발·도착 선택 시): 해당 노선 출발→도착 구간을 두께 7 + 원 채움 · 출발 원 초록(`#16a34a`) · 도착 원 빨강(`#dc2626`) · 구간마다 방향 꺾쇠(∨/∧, `#111827` + 흰 테두리) · 나머지는 흐리게(선 0.16 · 원 0.22 · 글자 0.34).
- 선택한 정류장 원: 파란 점선 테두리(`#2563eb`).

### 6.7 출발 시간 (시간표)

**보이는 조건 — 모두 만족할 때만**
1. 시간표가 등록되어 있다(7장)
2. 어드민 노출 스위치가 켜져 있다
3. 오늘(한국시간)이 적용기간 안이다(시작일 없음 = 바로 · 종료일 없음 = 계속)
4. **출발과 도착을 모두 골랐다**
5. 카드(PC) · 팝업(모바일)에 보이는 정류장이 **출발 정류장**이다(노선도에서 다른 정류장을 누르거나 모바일 이전/다음으로 넘기면 숨김)
6. 두 정류장을 잇는 노선이 1개 이상 있다

조건이 맞지 않으면 **영역 자체를 그리지 않는다**(빈 칸·안내 없음). 시간표가 없으면 탑승 위치 지도만 보인다.

**위치**: PC = 탑승 위치 카드에서 정류장명·노선 점 아래, 이미지 위 / 모바일 = 정류장 팝업의 같은 자리.

**표 구성**

```
🕑 Departures to Casino & Grand Hotel
                          Next     Then
 (1) Palace Circular      14:26    14:46
 (2) Sabuk Circular       14:16    15:06
 (3) high1 Circular       14:36    14:56
 Korea time (KST) · Times may vary with traffic. ＊ seasonal (when open)
```

- 행 = 도착지로 가는 **노선별** 1행(노선 순서 1·2·3). 칸 = 다가올 출발(`Next`) · 다음 출발(`Then`).
- **지난 시각은 보이지 않는다.** 남은 시간(「5분 후」 등)은 표시하지 않는다.
- 다음 출발이 없으면 `Then` 칸 「–」. 남은 차가 없으면 두 칸을 합쳐 「Service ended for today」.
- 출발 또는 도착이 `hill`·`val`이면 하단에 「＊ seasonal (when open)」.
- 시각 기준은 **서버의 현재 한국시간(KST)**. 화면을 열어 둔 동안 1분마다 다시 계산한다.

**계산 규칙**
1. 하루의 끝 = **새벽 4시**. 04:00 전 시각(00:xx 등)은 전날 운행의 마지막 회차로 본다(정렬·비교 시 24시간을 더함). 운행일도 04:00 전이면 전날.
2. 시트(노선·방향)마다: 정류장 순서에서 출발 정류장 다음에 **처음 나오는 도착 정류장**까지를 한 구간으로 본다. 그 사이에 출발 정류장이 다시 나오면 그 구간은 쓰지 않는다(하이원 순환처럼 같은 정류장이 두 번 나오는 한 바퀴 시트 처리).
3. 회차(행)마다 출발·도착 **두 칸 모두 시각이 있는 회차만** 쓴다(빈칸 = 그 회차는 서지 않음).
4. 같은 노선의 시트들에서 모은 출발 시각을 중복 제거 · 정렬 → 현재 시각 이후 2개.
5. 두 정류장을 잇는 구간이 하나도 없는 노선은 행을 만들지 않는다.

**예시(14:05 기준, 2026년 10월 시간표)**

| 출발 → 도착 | 결과 |
|---|---|
| 언덕주차장 → 카지노&그랜드호텔 | Palace 14:26 / 14:46 · Sabuk 14:16 / 15:06 · high1 14:36 / 14:56 |
| 언덕주차장 → 마운틴스키하우스 | Palace 14:07 / 15:27 · Sabuk 14:30 / 14:50 · high1 14:21 / 15:11 |
| 워터월드 → 사북역 (21:35 기준) | Sabuk 「Service ended for today」(밤 회차는 워터월드에 서지 않음) |

> 서버 API는 개발사 설계에 맡긴다. 예: `GET /api/shuttle/departures?from=hp&to=cg` → `[{route:"palace", times:["14:26","14:46"]}, …]` (서버 현재 한국시간 기준 계산).

### 6.8 안내 문구 (노선 찾기 제목 아래)

- 문구: 「Select From and To to see the next departure times.」
- 위치: 「Find your route」 제목 바로 아래, 선택칸 위(PC·모바일 같음). 회색 13px.
- 보이는 조건: 출발 시간 조건 1~3(시간표 있음 · 노출 켜짐 · 적용기간 안)을 만족하고, 출발·도착 중 **하나라도 아직 안 골랐을 때**. 둘 다 고르면 숨김.

### 6.9 모바일 동작

- 모바일(≤760px)은 오른쪽 탑승 위치 카드가 없고 **노선도만** 보인다. 노선도 위에 안내 「Tap a stop on the map to see its boarding location.」, 정류장 행 끝에 `›`.
- 정류장을 누르면 **가운데 팝업**: 내용 = PC 카드와 같음(정류장명 · 노선 점 · 출발 시간 표 · 탑승 위치 이미지) · 닫기 = X + 팝업 바깥 탭(+ESC) · 아래 [‹ Previous stop] · `n / 11` · [Next stop ›](노선도 순서, 끝에서 비활성) · 팝업 열린 동안 뒤 화면 스크롤 잠금 · 팝업은 화면 여백 8px · 최대 폭 560px · 내용이 길면 팝업 안에서 스크롤.
- 출발·도착을 모두 고르면 노선 찾기 카드 **아래 가운데에 큰 버튼**(폭 가득 · 높이 54px · 채운 색): 시간표가 보이는 조건(6.7의 1~3 + 이어지는 노선 있음)이면 「Boarding & departure times」, 아니면 「View boarding location」 → 출발 정류장 팝업을 연다.

### 6.10 문구표 (셔틀)

| 키 | EN | 简体 | 繁體 |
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
| prev / next | Previous stop / Next stop | 上一站 / 下一站 | 上一站 / 下一站 |
| close | Close | 关闭 | 關閉 |

---

## 7. 어드민 — 화면관리 > 셔틀 안내

### 7.1 메뉴

- LNB 화면관리 = 메인관리 · 공지사항 · FAQ 관리 · **셔틀 안내**.
- 범위 = **셔틀 시간표만**. 정류장 이름·이미지·노선은 이 화면에서 관리하지 않는다.
- 시간표 등록은 **선택**. 없으면 고객 화면은 탑승 위치 지도만 보인다.

### 7.2 원칙 — 엑셀이 원본

- 어드민에서 시간을 한 칸씩 고치는 기능은 **없다**. 고칠 때 = [시간표 엑셀 받기] → 엑셀 수정 → [새 엑셀 올리기].
- 올리면 기존 시간표를 **통째로 교체**한다. 시간표는 한 번에 1개만 운영(예정 시간표 없음).
- 삭제 버튼 없음. 고객 화면에서 숨길 때는 노출 스위치를 쓴다.

### 7.3 화면 구성

```
셔틀 안내 — 화면관리 > 셔틀 안내
┌ 셔틀 시간표 [상태 배지]                       [엑셀 양식 받기] ┐
│ 고객 화면 노출   [● ON]                                      │
│ 현재 시간표      파일명                                       │
│ 적용기간         2026-10-14 ~ (종료일 없음)                   │
│ 노선·운행        3개 노선 · 운행 102회 (방향별 합 — 노선별 수)  │
│ 올린 일시        YYYY-MM-DD HH:MM · 처리자                    │
│ [시간표 엑셀 받기]  [새 엑셀 올리기]                           │
│ (검사 결과 영역)                                              │
└──────────────────────────────────────────────────────────┘
┌ 현재 시간표 미리보기 — 시트 탭 5개(행 수) · 표(빈칸 = 서지 않음) ┐
┌ 변경 이력 — 일시 · 처리자 · 내용 · 파일 ┐
```

| 항목 | 정의 |
|---|---|
| 상태 배지 | 고객 화면 노출 중 / 노출 OFF / 적용기간 종료 — 고객 화면 숨김 / 적용 시작 전 — 고객 화면 숨김 / 시간표 없음 (시스템 계산, 한국시간 날짜 기준) |
| 고객 화면 노출 | 스위치. 누르면 확인창(켜기: 「고객 화면에 셔틀 시간표를 노출할까요?」 / 끄기: 「고객 화면에서 셔틀 시간표를 숨길까요? (시간표는 그대로 남습니다)」). OFF = 시간표는 그대로 두고 고객 화면의 출발 시간 영역·안내 문구만 숨김. 시간표가 없으면 비활성 |
| 현재 시간표 | 올린 엑셀 파일명(읽기 전용) |
| 적용기간 | 엑셀 「적용기간」 시트 값. 비어 있으면 「(즉시)」 · 「(종료일 없음)」 |
| 노선·운행 | 노선 수 · 전체 운행(행) 수 · 노선별 운행 수(방향별 합) |
| 올린 일시 | 올린 시각 · 처리자 계정(시스템) |
| 미리보기 | 시트별 탭(시트 이름 + 행 수) → 정류장명·코드 머리글 + 운행 표. 빈칸은 「—」 |
| 변경 이력 | 일시(YYYY-MM-DD HH:MM) · 처리자 · 내용(올리기(교체) / 노출 ON / 노출 OFF) · 그때 파일명. 최신순 |

### 7.4 올리기 흐름

1. [새 엑셀 올리기] → 파일 선택(.xlsx)
2. **검사**(7.6) → 결과 표시
   - 오류가 **1건이라도 있으면 올릴 수 없다**: 빨간 영역 「✖ 오류 N건 — 올릴 수 없습니다. 엑셀을 고친 뒤 다시 올려 주세요.」 + 오류 목록(최대 50건 + 「외 N건」)
   - 통과: 초록 영역 「✔ 검사 통과 — 노선 시트 N개 · 운행 N회 · 적용기간 …」 + 경고(있으면, 주황)
3. 통과하면 **반드시 확인창**: 「「{파일명}」로 셔틀 시간표를 교체할까요? / 노선 시트 N개 · 운행 N회 / 적용기간 … / (경고 N건 — 올리기 가능) / 지금 시간표는 이 파일로 바뀝니다.」
4. [확인] → 교체 저장 · 이력 「올리기(교체)」 · 노출 스위치 상태는 **그대로 유지**(처음 올리면 ON) / [취소] → 아무것도 바뀌지 않음(「올리기를 취소했습니다. 기존 시간표는 그대로입니다.」)

### 7.5 엑셀 양식

[엑셀 양식 받기] = 빈 양식 · [시간표 엑셀 받기] = 지금 시간표가 채워진 같은 양식(그대로 고쳐서 다시 올릴 수 있음).

| 시트 | 내용 |
|---|---|
| 작성안내 | 작성 방법 |
| 적용기간 | A열 항목 · **B열 값** · C열 설명. 2행 = 적용 시작일, 3행 = 적용 종료일(YYYY-MM-DD, 비우면 각각 즉시 · 종료 없음), 4행 기준 자료, 5행 비고 |
| 정류장코드 | 코드 · 한국어 · EN · 비고(참고용) |
| `1_팰리스_정방향` | 마운틴스키하우스 → 팰리스호텔 |
| `1_팰리스_역방향` | 팰리스호텔 → 마운틴스키하우스 |
| `2_사북_정방향` | 마운틴스키하우스 → 사북역 |
| `2_사북_역방향` | 사북역 → 마운틴스키하우스 |
| `3_하이원_순환` | 마운틴스키하우스 → 밸리콘도 → 마운틴스키하우스(한 바퀴) |

**노선 시트 구조**(시트 이름으로 노선을 찾는다 — 이름 수정 금지)

| 행 | 내용 |
|---|---|
| 1 | 제목(참고) |
| 2 | 정류장 이름(참고) |
| 3 | **정류장 코드**(시스템이 이 코드로 정류장을 찾는다) |
| 4~ | 운행 1회당 1행. 시각 `HH:MM`(24시간). **빈칸 = 그 회차는 그 정류장에 서지 않음** |

시트별 정류장 코드 열(현재 양식)

| 시트 | 3행 코드 |
|---|---|
| 1_팰리스_정방향 | ms, mf, hp, cg, ww, hill, val, gh, cc, pal |
| 1_팰리스_역방향 | pal, cc, gh, val, hill, ww, cg, hp, mf, ms |
| 2_사북_정방향 | ms, mf, hp, cg, ww, m650, sb |
| 2_사북_역방향 | sb, m650, ww, cg, hp, mf, ms |
| 3_하이원_순환 | ms, mf, hp, cg, ww, hill, val, val, hill, ww, cg, hp, mf, ms |

- 시각 칸은 문자 「06:00」, 엑셀 시각 값, 날짜·시각 값 모두 `HH:MM`으로 읽는다. 날짜 칸도 문자·엑셀 날짜 값 모두 허용.
- 완전히 빈 줄은 무시한다.

### 7.6 검사 규칙

| 구분 | 규칙 | 메시지 예 |
|---|---|---|
| 오류 | 노선 시트 5개 중 없는 시트 | 시트 「2_사북_역방향」이(가) 없습니다. |
| 오류 | 3행 정류장 코드가 2개 미만 | 「…」 3행 정류장 코드가 없습니다. |
| 오류 | 모르는 정류장 코드 | 「…」 3행 4열: 모르는 정류장 코드 「xx」 |
| 오류 | 시각 형식(`HH:MM`, 00~23 · 00~59) | 「2_사북_정방향」 11행 3열: 시각 형식 오류 「9시」 (HH:MM) |
| 오류 | 시각이 1개뿐인 행 | 「…」 7행: 시각이 1개뿐입니다(운행 1회 = 2개 정류장 이상). |
| 오류 | 한 행 안에서 시각이 줄어듦(04:00 전 = 다음 날로 계산) | 「2_사북_정방향」 10행: 11:30 다음 09:50 — 시각 순서 오류 |
| 오류 | 「적용기간」 시트 없음 · 날짜 형식 오류 · 종료일 < 시작일 | 적용기간: 종료일이 시작일보다 빠릅니다. |
| 오류 | 전체 운행 0건(빈 양식) | 운행이 하나도 없습니다 — 빈 양식은 올릴 수 없습니다. 고객 화면에서 숨기려면 노출 스위치를 OFF로 하세요. |
| 경고 | 노선도에 없는 정류장 코드(m650) | 정류장 코드 「m650」(M650 박물관)는 셔틀 지도에 없는 정류장입니다 — 고객 화면에서 선택할 수 없고 계산에만 쓰입니다. |
| 경고 | 운행이 없는 시트(다른 시트에는 있음) | 「…」에 운행이 없습니다. |

### 7.7 데이터

```json
{
  "visible": true,
  "file_name": "셔틀시간표_26년10월.xlsx",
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

- 이력: `[{ at, by, action: "올리기(교체)" | "노출 ON" | "노출 OFF", file }]`.
- 시트 → 노선 연결: `1_*` = palace · `2_*` = sabuk · `3_*` = high1.
- 프로토타입 데모 데이터 = 2026년 10월 시간표(102회).

---

## 8. 플로팅 가이드 버튼

### 8.1 공통 (PC·모바일)

| 항목 | 사양 |
|---|---|
| 위치 | 화면 오른쪽 아래 고정. 스크롤해도 항상 보임 |
| 기본 모양 | **남색(`#1a1f2e`) 알약 버튼** = 나침반 아이콘 + 「Guide」(선택 언어) + `▴` — 안에 메뉴가 있다는 것을 글자로 알린다. 보라(브랜드 주색)는 쓰지 않는다(화면의 보라 요소와 구분) |
| 누르면 | 위쪽으로 3개가 세로로 펼쳐짐 — 위에서 아래로 **Resort Map → Shuttle Bus → FAQ**, 그 아래 버튼(✕로 바뀜) |
| 각 항목 | **아이콘 + 글자 라벨**(라벨은 선택 언어) · 누르면 해당 페이지로 이동(같은 탭) + 펼침 닫힘 |
| 닫기 | ✕ 버튼 · 바깥 영역 클릭 · ESC |
| 펼친 동안 | 뒤 화면을 어둡게(dim · 검정 계열 70%) |
| 겹침 | 모달·팝업이 뜨면 그 아래로(모달이 위) |
| 처음 방문 | 사이트에 **처음 들어왔을 때 1회** 3초 동안 펼친 상태로 보여 주고 자동으로 접는다(이때는 뒤 화면을 어둡게 하지 않음). 그 3초 안에 누르면 일반 동작. 기기(브라우저)당 1회 |

| 항목 | 이동 | 라벨(EN / 简体 / 繁體) |
|---|---|---|
| (버튼) | — | Guide / 指南 / 指南 |
| Resort Map | `/info/resort-map` | Resort Map / 度假村地图 / 度假村地圖 |
| Shuttle Bus | `/info/shuttle-bus` | Shuttle Bus / 班车 / 班車 |
| FAQ | `/faq` | FAQ / FAQ / FAQ |

### 8.2 숨기는 화면 — 예약·결제만

**예약 정보 입력 · 결제 화면에서만 숨기고 나머지는 전부 보인다**(완료 · 로그인 · 회원가입 · 취소 · 마이페이지 포함).

| 도메인 | 숨김 화면 | 프로토타입 PC | 프로토타입 모바일 |
|---|---|---|---|
| 숙소 | 예약 정보 입력 · 결제 | `#/booking` · `#/payment` | `#/booking/…` · `#/payment/…` |
| 티켓 | 구매(주문 정보·결제) | `#/ticket/checkout` | `#/ticket/checkout` |
| 투어 | 예약 정보 입력 · 결제 | `#/tour/booking` · `#/tour/payment` | `#/tour/booking` · `#/tour/payment` |

### 8.3 모바일 추가 규칙

- 위치: 모바일 콘텐츠 열 오른쪽 기준 **20px · 아래 24px**(+ 기기 안전 영역). PC는 오른쪽·아래 24px.
- **하단 고정 영역이 있으면 그 위에 띄운다**: 버튼 아래 여백 = 화면 아래쪽에 붙어 있는 고정 영역 높이 + 24px. 고정 영역이 나타나거나 사라지면 따라 움직인다. 대상 예: 상세 화면 하단 예약 바, 티켓 장바구니 바, 완료 화면 하단 버튼.
- **드로어 · 하단 시트 · 모달이 열려 있으면 숨긴다.**

---

## 9. 언어 선택

| 항목 | 사양 |
|---|---|
| 선택지 | **English · 简体中文 · 繁體中文** (PC 헤더 select · 모바일 헤더 select) |
| 繁體中文 | 번체 문구는 개발사 번역 기준으로 표시 |
| 지도 · 셔틀 | 사이트 언어를 따른다. 페이지 안 별도 언어 버튼 없음. 언어를 바꾸면 보고 있던 지도·셔틀도 바로 그 언어로 바뀐다 |
| 한국어 | 운영 사이트에 없음(프로토타입의 한국어는 내부 검토용) |

---

## 10. 완료 기준

1. GNB에 Info(Tour 오른쪽)가 있고 하위 5개가 순서대로 이동한다. 모바일 드로어도 같다.
2. 마이페이지에 FAQ · CS Center가 없다.
3. 옛 주소 `/my-page/customer-center` · `/my-page/notices`가 새 주소로 넘어간다.
4. 고객센터 문구가 운영 사이트와 같다.
5. 공지: 게시중만 · 최신순 · ZH 없으면 EN · 상세에서 목록 복귀.
6. 지도 · 셔틀: GNB 유지 · 같은 탭 · 페이지 스크롤 1개 · 사이트 언어 따름(별도 언어 버튼 없음).
7. 셔틀 노선도 · 노선 찾기 · 경로 강조 · 탑승 위치 · 번역 라벨이 6장대로 동작한다(EN · 简体 · 繁體).
8. 출발 시간: 출발·도착 모두 선택 + 출발 정류장일 때만 · 노선별 2개 · 지난 시각 없음 · 남은 시간 없음 · 새벽 4시 기준 · 미정차 회차 제외 · 운행 종료 표시 · 6.7 예시 값과 일치.
9. 안내 문구 · 모바일 큰 버튼이 조건대로 나타나고 사라진다.
10. 어드민: 오류 있는 파일은 올릴 수 없다 · 통과하면 확인창 · 취소 시 변화 없음 · 받은 파일을 그대로 다시 올릴 수 있다 · 노출 OFF면 고객 화면 출발 시간·안내 문구가 사라진다 · 이력이 남는다.
11. 플로팅: 항목 3개 순서 · 예약·결제 화면에서만 숨김 · 모바일 하단 고정 영역 위 · 드로어·시트·모달 열림 시 숨김.
12. PC · 모바일 기능 동일.

---

## 변경 이력

| 버전 | 날짜 | 내용 |
|---|---|---|
| v1.0 rev1 | 2026-10-26 | 8장 플로팅: 남색 「Guide ▴」 글자 버튼 · 처음 방문 1회 3초 펼침 · 모바일 위치 오른쪽 20 · 아래 24 · 딤 70% |
| v1.0 | 2026-10-26 | 신규 — Info 메뉴 · 고객센터 · 공지 · 플로팅 · 언어 선택 + 셔틀버스(v1.0 대체: 언어 · 모바일 팝업 · 출발 시간 · 어드민 셔틀 안내) + 리조트 지도(v1.0 대체: 사이트 안 페이지 · 언어) 통합 |
