<h1 align="center">STRAVERLY</h1>

<p align="center">하코다테 여행 모바일 웹</p>

<img src="docs/images/banner.png" width="100%" alt="STRAVERLY: 하코다테를 이야기로 여행하고, 짐은 노면전차로 먼저 보내는 모바일 웹 프로토타입입니다.">

<p align="center">
<img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&amp;logoColor=white" height="22" alt="Next.js">
<img src="https://img.shields.io/badge/React-087EA4?logo=react&amp;logoColor=white" height="22" alt="React">
<img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&amp;logoColor=white" height="22" alt="TypeScript">
<img src="https://img.shields.io/badge/Tailwind_CSS-0891B2?logo=tailwindcss&amp;logoColor=white" height="22" alt="Tailwind CSS">
</p>

## 한눈에 보기

<table>
<tr><th width="100" align="left">개요</th><td width="800">하코다테를 이야기로 여행하고, 짐은 노면전차로 먼저 보내는 모바일 웹 프로토타입입니다.</td></tr>
<tr><th width="100" align="left">기간</th><td width="800">2026.02 (6일)</td></tr>
<tr><th width="100" align="left">팀</th><td width="800">한·일 혼성팀</td></tr>
<tr><th width="100" align="left">목적</th><td width="800">짐 걱정 없이 하코다테의 이야기를 따라 여행하게 합니다.</td></tr>
<tr><th width="100" align="left">주요 기능</th><td width="800">• 미스테리, 역사, 음식 같은 주제별 경로<br>• 거점과 시간, 짐 크기를 골라 배송 예약<br>• 짐 위치 확인, 한국어·일본어·영어 지원</td></tr>
<tr><th width="100" align="left">내 역할</th><td width="800"><b>서비스 구현</b></td></tr>
<tr><th width="100" align="left">결과</th><td width="800"><b>건양대–하코다테미래대 글로벌 문제해결 워크숍 우수상 (2026.02).</b> 서버 없이 예시 데이터로 화면 흐름을 보여 주는 단계입니다.</td></tr>
</table>

<p align="center">
<a href="#화면">화면</a> ·
<a href="#기능">기능</a> ·
<a href="#실행">실행</a> ·
<a href="#구조">구조</a>
</p>

## 화면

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
