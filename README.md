# japan2-app

**하코다테(函館) 지역 활성화 프로젝트**에서 사용한 배달/투어 서비스 앱입니다. 일본 하코다테에서 진행한 한일 협업 프로젝트 당시, 지역 소상공인·관광 활성화를 위해 만든 모바일 웹앱(Next.js)입니다.

## 배경

하코다테 현지 협업 프로젝트의 일환으로, 관광객·주민이 지역 상점의 상품을 탐색하고 배달을 요청할 수 있게 하여 **지역 상권 활성화**를 목표로 만들어졌습니다. 기본 언어는 한국어(`lang: "ko"`)로 설정되어 있어 한국인 이용자를 우선 고려해 만들어졌고, 다국어(`lib/i18n`) 지원 구조도 갖추고 있습니다.

## 화면 구성 (`app/page.tsx` 기준)

하단 탭 내비게이션(`BottomNav`)으로 전환되는 5개 화면으로 구성된 모바일 우선(SPA 형태) 앱입니다.

| 화면 | 파일 | 설명 |
|---|---|---|
| Home | `components/screens/home-screen.tsx` | 홈 화면 — 탐색/배달/추적 진입점 |
| Explore | `components/screens/explore-screen.tsx` (30KB, 가장 큰 화면) | 지역 상점/루트 탐색 — 특정 루트(`routeId`) 상세 보기 지원 |
| Delivery | `components/screens/delivery-screen.tsx` (23KB) | 배달 주문 화면, 영수증(`onViewReceipt`) 처리 |
| MyPage | `components/screens/mypage-screen.tsx` (32KB, 가장 큰 파일) | 마이페이지 — 사용자 정보/설정 |
| Tracking | `components/screens/tracking-screen.tsx` | 배달 실시간 추적 화면 (탭 전환과 별개로 오버레이 형태로 표시) |

- `LanguageContext`로 앱 전역에서 언어(`lang`) 상태를 공유
- 홈 → 탐색(특정 루트 클릭) → 배달 → 추적 화면으로 이어지는 배달 플로우가 핵심 사용자 여정

## 기술 스택

- **Next.js 16** (App Router) + React 19 + TypeScript
- **shadcn/ui**(Radix UI 기반 컴포넌트 풀세트) — Accordion, Dialog, Dropdown, Tabs, Toast 등 UI 프리미티브를 광범위하게 설치
- TailwindCSS 3 + `tailwindcss-animate`
- `react-hook-form` + `zod` — 폼 처리 및 검증
- `recharts` — 통계/차트 표시 (아마 마이페이지의 이용 내역 등에 사용)
- `embla-carousel-react` — 탐색 화면의 캐러셀 UI로 추정
- `next-themes` — 다크모드 지원

## 실행 방법

```bash
pnpm install   # pnpm-lock.yaml 존재 — pnpm 사용 권장
pnpm dev
```

## 현재 상태

2026-02-09 단일 "Initial commit" 이후 업데이트가 없습니다. shadcn 컴포넌트가 폭넓게 설치되어 있어 UI 완성도에 신경 쓴 흔적이 있지만, 실제 배달/탐색 API 연동(백엔드) 여부는 `lib/` 폴더 내용을 추가로 확인이 필요합니다. 하코다테 프로젝트 종료 후 별도 유지보수 없이 보관 중인 상태로 보입니다.
