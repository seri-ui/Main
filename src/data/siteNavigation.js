const SITE_BASE = "https://stage.mangoworldcar.com/ko";

export const siteHref = (path = "") => SITE_BASE + path;

export const siteNavigation = [
  { label: "차량검색", path: "/car-normal-search-list" },
  { label: "내차 팔기", path: "/sell-car" },
  { label: "엔카 제휴관", path: "/encar-showroom" },
  {
    label: "망고카 소개",
    children: [
      { label: "회사소개", path: "/service-info" },
      { label: "직원소개", path: "/team-mangocar" },
      {
        label: "서비스 소개",
        children: [
          { label: "망고패키지", path: "/mango-package" },
          { label: "MIT", path: "/mit-info" },
        ],
      },
    ],
  },
  {
    label: "커뮤니티",
    children: [
      { label: "망고카 매거진", path: "/magazine" },
      { label: "FAQ", path: "/faq" },
    ],
  },
  { label: "Sales history", path: "/sales-history" },
];
