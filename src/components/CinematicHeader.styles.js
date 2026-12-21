import styled from "styled-components";

export const StyledCinematicHeader = styled.header`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 30;
  background: transparent;
  color: #ffffff;
`;

export const HeaderInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 80px;
  padding-inline: 5.4%;
  box-sizing: border-box;

  @media (max-width: 768px) {
    height: 64px;
  }
`;

export const Logo = styled.a`
  flex-shrink: 0;

  img {
    display: block;
    width: 145px;
    height: auto;
    filter: brightness(0) invert(1);
  }

  @media (max-width: 768px) {
    img {
      width: 120px;
    }
  }
`;

export const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(20px, 2vw, 36px);

  a {
    position: relative;
    color: inherit;
    font-size: 14px;
    font-weight: 400;
    text-decoration: none;
    white-space: nowrap;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.6;
    }
  }

  @media (max-width: 1100px) {
    display: none;
  }
`;

export const MobileMenu = styled.details`
  display: none;
  position: relative;

  summary {
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    list-style: none;

    &::-webkit-details-marker {
      display: none;
    }
  }

  nav {
    position: absolute;
    top: 36px;
    right: 0;
    display: flex;
    flex-direction: column;
    min-width: 160px;
    gap: 20px;
    padding: 24px;
    background: rgba(12, 30, 43, 0.9);
    backdrop-filter: blur(16px);
  }

  a {
    color: inherit;
    font-size: 14px;
    text-decoration: none;
    white-space: nowrap;
  }

  @media (max-width: 1100px) {
    display: block;
  }
`;