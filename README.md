# travel-course

지역, 일정, 예산, 관심사를 입력하면 일자별 맞춤 여행 코스를 추천해 주는 웹 서비스입니다.

## 기술 스택

- [Next.js](https://nextjs.org) 16 (App Router)
- TypeScript
- Tailwind CSS 4
- ESLint

## 시작하기

### 준비물

- Node.js 20.9 이상 (22 LTS 권장)
- npm

### 설치와 실행

```bash
git clone https://github.com/geunjungyun/travel-course.git
cd travel-course
npm install
npm run dev
```

브라우저에서 <http://localhost:3000> 을 열면 첫 화면이 보입니다. 코드를 고치면 화면이 자동으로 새로고침됩니다.

### 자주 쓰는 명령

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 빌드 |
| `npm start` | 빌드한 앱 실행 (`npm run build` 이후) |
| `npm run lint` | 코드 검사 |
| `npm run typecheck` | 타입 검사 |

## 폴더 구조

```
src/
  app/
    layout.tsx    # 모든 페이지에 공통으로 쓰는 레이아웃
    page.tsx      # 첫 화면 (/)
    globals.css   # 전역 스타일
  types/
    travel.ts     # 여행 취향, 코스 등 공통 타입
```

## 로드맵

1. [x] 프로젝트 뼈대
2. [ ] 여행 취향 입력 화면 (지역, 일정, 예산, 관심사)
3. [ ] 맞춤 코스 생성 기능 (일자별 코스 추천)
