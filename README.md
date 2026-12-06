# 링크나무

내 모든 링크를 한 페이지에 모아두고, 하나의 URL로 공유하는 서비스입니다.

## 시작하기

```bash
npm install
cp .env.example .env.local   # MongoDB Atlas 연결 문자열 입력
npm run dev                  # http://localhost:3000
```

## 내 정보 바꾸기

`src/data/profile.ts`에서 이름, 소개, 프로필 사진, 링크 목록을 수정합니다.
프로필 사진은 `public/` 폴더에 넣고 `image: "/파일명.jpg"`처럼 지정하세요.

## 구조

| 경로 | 역할 |
| --- | --- |
| `src/app/page.tsx` | 메인 화면 (프로필 + 링크 카드) |
| `src/components/` | `ProfileHeader`, `LinkCard`, `ThemeToggle` |
| `src/app/api/clicks/route.ts` | 클릭 수 기록(POST) / 조회(GET) |
| `src/lib/mongodb.ts` | MongoDB 연결 |

`MONGODB_URI`가 없으면 화면은 정상 동작하고, 클릭 수 API만 503을 반환합니다.
