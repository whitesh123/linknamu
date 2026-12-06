export type LinkItem = {
  /** 클릭 수 집계에 쓰는 고유 ID (바꾸면 기존 집계와 연결이 끊깁니다) */
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로. 비워 두면 이름 첫 글자로 표시합니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 정보로 교체하세요.
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  image: "/profile-placeholder.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
    { id: "blog", title: "블로그", url: "https://example.com/" },
  ],
};
