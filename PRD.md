# 부산 축제 정보 안내 웹 서비스 (Busan Festival Web App) - PRD

본 문서는 부산광역시 공공데이터포털 API를 활용하여 실시간 부산 축제 정보를 시각적으로 제공하고 탐색할 수 있는 Next.js 기반 웹 애플리케이션의 제품 요구사항 정의서(PRD)입니다.

---

## 1. 프로젝트 개요 (Project Overview)

* **서비스명**: 부산 축제 가이드 (Busan Festival Guide)
* **개발 목표**: 공공데이터 API를 연동하여 부산의 다양한 사계절 축제 정보를 지도 및 카드 그리드 형태로 제공하고, 반응형 다크 모드 UI와 함께 검색 및 정교한 지역 필터를 통해 사용자가 빠르고 간편하게 행사 정보를 탐색할 수 있도록 합니다.
* **배포 환경**: Vercel에 최적화된 빌드 환경을 구축하여 즉시 배포할 수 있는 상태로 완성합니다.

---

## 2. 기술 스택 (Technology Stack)

* **Core Framework**: **Next.js v16.2.9** (App Router 구조)
* **View Library**: **React v19.2.4**
* **Styling (CSS)**: **Tailwind CSS v4.0.0** (신형 PostCSS 플러그인 연동 및 새로운 컴파일 방식 활용)
* **Mapping Engine**: **React Leaflet v5.0.0** & **Leaflet v1.9.4** (OpenStreetMap 레이아웃 기반 인터랙티브 지도 구현)
* **Icons**: **Lucide React v1.21.0**
* **Package Manager**: **npm**
* **Target Platforms**: 모바일/태블릿/데스크톱 반응형 웹 브라우저, Vercel 클라우드 호스팅

---

## 3. 핵심 기능 요구사항 (Core Feature Requirements)

### 3.1. 실시간 데이터 패칭 및 복원력 (Data Fetching & Resilience)
* **실시간 Open API 연동**: 부산광역시 축제 서비스 API(`getFestivalKr`)를 이용해 실시간으로 100개 이상의 행사를 조회합니다.
* **장애 극복 (Fallback) 매커니즘**: 공공데이터 API 서버의 속도 저하나 오프라인 상태(Timeout 8초 기준)에 대비하여, 빌드 시점이나 서버 런타임에 실패하면 로컬 백업 파일(`festival_sample.json`)에서 자동으로 데이터를 읽어와 중단 없는 서비스를 제공합니다.
* **점진적 정적 재생성 (ISR)**: Next.js의 `revalidate = 3600`(1시간 단위) 설정을 활용해 최신 정보를 유지하면서도 서버 부하와 API 쿼터 한도를 보호합니다.

### 3.2. 메인 대시보드 (Dashboard Layout)
* **비주얼 헤더 및 테마 토글**: 서비스 제목 및 실시간 축제 통계 요약과 함께 우측 상단에 **다크/라이트 모드 간편 전환 버튼** 탑재.
* **웰컴 히어로 배너 (Welcome Banner)**: 대시보드 최상단에 글래스모피즘 스타일의 환영 문구("부산에 오신 것을 환영합니다!") 배너를 배치하여 사용자 친화적인 첫인상 전달.
* **뷰 모드 전환 (View Mode Toggle)**: 
  * **카드 보기 (Grid View)**: 각 축제의 대표 썸네일 이미지, 주요 일시, 장소, 요금을 카드로 표시.
  * **지도 보기 (Map View)**: 지도 영역에 핀 마커를 표시하여 시각적 위치 파악 용이.

### 3.3. 검색 및 상세 필터링 (Search & Filters)
* **통합 검색 (Search Bar)**: 축제 이름(MAIN_TITLE), 소제목(SUBTITLE), 내용(ITEMCNTNTS), 장소(PLACE)를 아우르는 실시간 텍스트 검색 제공.
* **구/군 행정구역 필터**: 부산의 각 구/군(해운대구, 수영구, 영도구 등)을 추출하여 가로 스크롤형 태그 필터 버튼 형태로 제공. '전체' 선택 시 모든 지역을 표시.
* **실시간 통계 알림**: 전체 축제 수 대비 검색/필터링 조건과 일치하는 축제 수를 실시간으로 계산하여 피드백 제공.

### 3.4. 축제 상세정보 슬라이드-오버 모달 (Detailed Slide-over Modal)
* 각 카드를 클릭하거나 지도 핀의 '상세 정보 보기' 버튼을 클릭하면 슬라이드-오버 모달이 활성화됩니다.
* **모달 수록 항목**:
  * 대표 고화질 이미지
  * 구/군 행정구역 및 요금 무료 여부 뱃지
  * 정식 축제명 및 부제
  * 상세 소개 텍스트 (줄바꿈 원본 반영)
  * 일시, 정확한 주소, 문의 전화번호, 교통편 정보(지하철/버스 편), 편의시설 정보
  * 개별 축제의 상세 위치를 보여주는 마이크로 지도(Leaflet Mini-Map) 연동
  * 해당 축제의 공식 웹사이트로 아웃링크 연결 단추 제공

---

## 4. 데이터 명세 (Data Schema & API Reference)

공공데이터로부터 제공받는 개별 축제 레코드(`FestivalItem`)의 타입 정의는 다음과 같습니다.

| 필드명 | 타입 | 설명 |
| :--- | :--- | :--- |
| `UC_SEQ` | `number` | 축제 고유 식별자 (ID) |
| `MAIN_TITLE` | `string` | 대표 축제 명칭 |
| `GUGUN_NM` | `string` | 개최 구/군 지역구 분류 (예: 해운대구, 기장군) |
| `LAT` | `number` | 위도 (Latitude) |
| `LNG` | `number` | 경도 (Longitude) |
| `PLACE` | `string` | 상세 장소명 |
| `TITLE` | `string` | 보조 타이틀 |
| `SUBTITLE` | `string` | 한 줄 요약 혹은 부제 |
| `MAIN_PLACE` | `string` | 주 행사장소 |
| `ADDR1` / `ADDR2` | `string` | 상세 도로명 주소 |
| `CNTCT_TEL` | `string` | 주최측 문의 전화번호 |
| `HOMEPAGE_URL` | `string` | 공식 웹사이트 주소 |
| `TRFC_INFO` | `string` | 대중교통 및 주차 등 교통 정보 |
| `USAGE_DAY` | `string` | 개최 일자 정보 |
| `USAGE_DAY_WEEK_AND_TIME` | `string` | 개최 기간 및 운영 요일/시간 |
| `USAGE_AMOUNT` | `string` | 이용료 및 입장료 상세 정보 (무료/유료 안내) |
| `MAIN_IMG_NORMAL` | `string` | 대표 이미지 (원본 크기) |
| `MAIN_IMG_THUMB` | `string` | 대표 이미지 (썸네일 크기) |
| `ITEMCNTNTS` | `string` | 행사 상세 설명 텍스트 |
| `MIDDLE_SIZE_RM1` | `string` | 편의 사항 및 기타 안내 사항 |

---

## 5. 디자인 및 사용자 인터페이스 (Visual & UI Guidelines)

* **라이트 & 다크 테마 지원**: CSS 변수를 활용한 전역 테마 관리를 구현하여 라이트 모드(slate-50 배경, slate-900 텍스트)와 다크 모드(slate-950 배경, slate-100 텍스트)를 자유롭게 전환할 수 있습니다.
* **테마 일치형 컴포넌트**: 카드 그리드, 구/군 태그 필터, 검색바, 상세 모달뿐 아니라 **Leaflet 지도 줌 버튼 및 내부 팝업 말풍선**까지 변수 색상이 동기화되어 리로딩 없이 일체감 있게 동작합니다.
* **마이크로 애니메이션 & 호버 트랜지션**:
  * 카드 요소 마우스 호버 시 줌인 효과 및 상향 플로팅 트랜지션(`hover:-translate-y-1 hover:border-blue-500/50`).
  * 탭, 버튼, 토글들의 부드러운 배경색 변화 및 포커스 링 애니메이션 적용.
* **Slim Scrollbar**: 긴 설명 텍스트와 구/군 필터 컴포넌트에 슬림하고 세련된 반투명 블루 스크롤바 커스터마이징 적용.

---

## 6. 빌드 및 배포 가이드 (Build & Deployment)

### 6.1. 로컬 환경 테스트
```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드 테스트
npm run build
```

### 6.2. Vercel 배포 시 주의 사항
1. **ISR 빌드 안전성**: 빌드 런타임에 외부 공공데이터 API 서버에 장애가 발생하더라도 예외 처리를 갖춘 Fetching 함수가 타임아웃을 거쳐 로컬 `festival_sample.json`을 바인딩하므로 빌드 실패가 유발되지 않습니다.
2. **클라이언트 사이드 전용 라이브러리(Leaflet) 우회**: Leaflet 라이브러리는 브라우저의 `window` 객체에 의존하므로 SSR 빌드 중 에러를 유발합니다. 이를 위해 Next.js의 `dynamic` API를 사용하여 `{ ssr: false }` 옵션으로 동적 로딩 처리되어 완벽한 정적 빌드가 가능합니다.
3. **TypeScript 무경고 빌드**: 뷰포트 메타데이터와 관련된 Next.js 경고를 분리형 `viewport` 상수로 수정 완료하여, 빌드 및 린트 과정에서 경고나 오류가 발견되지 않습니다.
