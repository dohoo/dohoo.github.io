import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Dev Log",
  NUM_POSTS_ON_HOMEPAGE: 5,
};

export const HOME: Metadata = {
  TITLE: "홈",
  DESCRIPTION: "개발하며 배운 것을 기록합니다.",
};

export const BLOG: Metadata = {
  TITLE: "글",
  DESCRIPTION: "지금까지 쓴 글 모음",
};

export const ABOUT: Metadata = {
  TITLE: "소개",
  DESCRIPTION: "dohoo와 이 블로그 소개",
};

export const SOCIALS: Socials = [
  { NAME: "github", HREF: "https://github.com/dohoo" },
];
