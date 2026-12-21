import React from "react";
import {
  StyledCinematicHeader,
  HeaderInner,
  Logo,
  Navigation,
  MobileMenu,
} from "./CinematicHeader.styles.js";

const SITE_BASE = "https://stage.mangoworldcar.com";

const menus = [
  { label: "차량검색", path: "/ko/car-normal-search-list" },
  { label: "내차 팔기", path: "/ko/sell-car" },
  { label: "엔카 제휴관", path: "/ko/encar-showroom" },
  { label: "망고카 소개", path: "/ko/service-info" },
  { label: "커뮤니티", path: "/ko/magazine" },
  { label: "Sales history", path: "/ko/sales-history" },
  { label: "로그인", path: "/ko/sign-in" },
];

function MenuLinks() {
  return menus.map(({ label, path }) => (
    <a key={path} href={`${SITE_BASE}${path}`}>
      {label}
    </a>
  ));
}

export default function CinematicHeader() {
  return (
    <StyledCinematicHeader>
      <HeaderInner>
        <Logo href={`${SITE_BASE}/ko`}>
          <img
            src={`${import.meta.env.BASE_URL}images/mangocar-logo.webp`}
            alt="MANGOCAR"
          />
        </Logo>

        <Navigation aria-label="주 메뉴">
          <MenuLinks />
        </Navigation>

        <MobileMenu>
          <summary>메뉴</summary>
          <nav aria-label="모바일 주 메뉴">
            <MenuLinks />
          </nav>
        </MobileMenu>
      </HeaderInner>
    </StyledCinematicHeader>
  );
}