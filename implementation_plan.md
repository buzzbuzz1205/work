# 부산 축제 정보 웹 서비스 구현 계획서 (Implementation Plan)

본 구현 계획서는 공공데이터 API 연동 및 Next.js + Tailwind CSS 기반의 부산 축제 정보 안내 사이트의 구현 상태를 진단하고, 최종 검증 및 배포 준비 과정을 정의합니다.

## User Review Required

> [!NOTE]
> 핵심 기능 개발 및 Next.js 16 빌드 환경 튜닝은 이미 완료되었습니다. 본 계획서는 최종 동작 검증 및 배포를 위한 가이드라인을 제공합니다.

## Proposed Changes

현재 프로젝트는 핵심 기능이 모두 구현되어 있으며, 최신 Next.js 경고 해결과 환영 배너 및 다크/라이트 테마 전환 연동이 완료되었습니다.

### 1. 설정 및 메타데이터 튜닝 (완료)
* **[layout.tsx](file:///c:/Users/Admin/Desktop/안티에이전트/src/app/layout.tsx)**
  * Next.js 16 규격에 맞추어 `metadata` 객체에서 deprecated된 `viewport` 설정을 제거하고 `export const viewport` 상수로 재정의하여 빌드 경고 해결. Body 태그에 테마 변수 클래스(`bg-bg-primary text-text-primary`) 매핑.

### 2. 환영 문구 및 테마 전환 기능 보완 (완료)
* **[globals.css](file:///c:/Users/Admin/Desktop/안티에이전트/src/app/globals.css)**
  * CSS 변수를 활용한 전역 라이트/다크 테마 색상 팔레트 정의. Tailwind CSS v4 `@theme` 설정에 매핑하여 커스텀 및 Leaflet 컴포넌트까지 테마 동기화.
* **[FestivalApp.tsx](file:///c:/Users/Admin/Desktop/안티에이전트/src/components/FestivalApp.tsx) [NEW]**
  * LocalStorage 연동 테마 제어 및 글래스모피즘 스타일의 환영 히어로 영역("부산에 오신 것을 환영합니다!") 탑재.
* **[page.tsx](file:///c:/Users/Admin/Desktop/안티에이전트/src/app/page.tsx)**, **[FestivalDashboard.tsx](file:///c:/Users/Admin/Desktop/안티에이전트/src/components/FestivalDashboard.tsx)**, **[FestivalCard.tsx](file:///c:/Users/Admin/Desktop/안티에이전트/src/components/FestivalCard.tsx)**, **[FestivalModal.tsx](file:///c:/Users/Admin/Desktop/안티에이전트/src/components/FestivalModal.tsx)**
  * 하드코딩된 다크 테마 클래스를 반응형 테마 변수 유틸 클래스로 전면 이관 및 모달/카드 트랜지션 처리.

### 3. 프로젝트 명세서 추가 (완료)
* **[PRD.md](file:///c:/Users/Admin/Desktop/안티에이전트/PRD.md)**
  * 부산 축제 서비스에 대한 기능적/비기능적 요구사항, 기술 스택 정의, 데이터 매핑 스키마 및 배포 가이드 문서 작성.

### 4. 검증 및 배포 계획
* **개발 서버 작동 검증**: 로컬 환경에서 개발 서버가 에러 없이 가동되는지 확인.
* **프로덕션 빌드 무결성 확인**: `npm run build`를 실행하여 컴파일 오류 및 경고가 완전히 해소되었는지 검증 (완료).

---

## Verification Plan

### Automated Tests
* **빌드 무결성 검증**:
  ```bash
  cmd /c npm run build
  ```
  *(빌드가 에러 및 경고 없이 최적화된 정적 페이지로 출력되는지 재차 확인)*

### Manual Verification
* **개발 서버 테스트**:
  ```bash
  cmd /c npm run dev
  ```
  *(로컬 브라우저에서 접속하여 지도 렌더링, 검색 기능, 지역 필터가 올바르게 작동하는지 확인)*
