# STRAVERLY

**하코다테를 이야기로 여행하고, 짐은 노면전차로 먼저 보내는 모바일 웹 프로토타입입니다.**

Story와 Travel을 합친 이름입니다. 2026년 2월 건양대–하코다테미래대 글로벌 문제해결 워크숍(6일)에서 만들어 우수상을 받았습니다. 저는 팀에서 서비스 구현을 맡았습니다.

| 홈 | 스토리 탐색 | 짐 배송 예약 | 짐 추적 |
|:---:|:---:|:---:|:---:|
| <img src="docs/images/home.png" width="200" alt="홈 화면"> | <img src="docs/images/explore.png" width="200" alt="스토리 탐색 화면"> | <img src="docs/images/delivery.png" width="200" alt="짐 배송 예약 화면"> | <img src="docs/images/tracking.png" width="200" alt="짐 추적 화면"> |

## 기능

- **스토리 탐색**: 미스테리, 역사, 음식 같은 테마별 경로를 고르고 스토리 포인트를 따라갑니다.
- **짐 배송 예약**: 와카마츠역, 고료카쿠 타워, 하코다테역, 모토마치 공원 사이에서 거점, 날짜, 시간대, 짐 크기를 고릅니다.
- **짐 추적**: 배송 단계와 위치, QR·바코드를 확인합니다.
- **마이페이지**: 여행 기록, 배지, 영수증을 모아 봅니다.
- **다국어**: 한국어, 일본어, 영어를 지원합니다.

> 화면 흐름을 보여주는 프로토타입입니다. 서버는 없으며, 경로·예약·배송 정보는 `lib/mock-data.ts`의 예시 데이터입니다.

## 기술 스택

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · shadcn/ui

## 실행

```bash
npm install --legacy-peer-deps
npm run dev
```

## 구조

```text
app/page.tsx          화면 전환과 언어 상태
components/screens/   홈, 탐색, 짐 배송, 추적, 마이페이지
components/ui/        shadcn/ui 컴포넌트
lib/i18n.ts           한국어·일본어·영어 문구
lib/mock-data.ts      예시 데이터
```
