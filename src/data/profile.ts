export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID (바꾸면 기존 집계와 연결이 끊깁니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 또는 외부 이미지 URL. 비워 두면 이름 첫 글자로 표시합니다. */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "백승호",
  bio: "세무사 / AI에 관심이 많은",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/whitesh123" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/sosikjar" },
    { id: "email", title: "이메일", url: "mailto:computerbaek@daum.net" },
  ],
};
