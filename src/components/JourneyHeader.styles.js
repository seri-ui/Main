import styled, { css } from "styled-components";
import { media } from "../styles/breakpoints.js";
import { fadeUp } from "../styles/motion.js";

export const Header = styled.header`
  position: absolute;
  z-index: 4;
  top: 0;
  left: 0;
  right: 0;
  padding: 32px 5.15%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-shadow: 0 1px 14px #0006;
  ${media.mobile} {
    padding: 22px 5%;
    text-shadow: none;
  }
`;

export const BrandMark = styled.span`
  width: 33px;
  height: 30px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3px;
  align-items: end;
  transform: skew(-20deg);
  i {
    display: block;
    height: 95%;
    background: var(--color-secondary);
    border-radius: 1px;
  }
  i:nth-child(2) {
    height: 65%;
  }
  ${media.mobile} {
    height: 25px;
    width: 28px;
  }
`;
export const Wordmark = styled.button`
  padding: 0;
  display: flex;
  gap: 10px;
  align-items: center;
  text-align: left;
  font-size: 23px;
  line-height: 0.9;
  letter-spacing: -1.2px;
  font-weight: 830;
  color: white;
  > span:last-child > span {
    color: var(--color-secondary);
  }
  small {
    display: block;
    font-size: 8px;
    font-weight: 600;
    margin-top: 6px;
    letter-spacing: 2.1px;
    color: #d1dcd1;
  }
  ${media.mobile} {
    font-size: 20px;
    small {
      font-size: 7px;
      letter-spacing: 1.6px;
    }
  }
`;
export const MenuIcon = styled.span`
  display: grid;
  gap: 7px;
  width: 27px;
  i {
    height: 1px;
    background: #fff;
    display: block;
    transition: transform 0.3s;
  }
  ${media.mobile} {
    width: 23px;
  }
`;
export const MenuToggle = styled.button`
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 2.3px;
  padding: 10px 0 10px 18px;
  ${({ $open }) =>
    $open &&
    css`
      ${MenuIcon} i:first-child {
        transform: translateY(4px) rotate(45deg);
      }
      ${MenuIcon} i:last-child {
        transform: translateY(-4px) rotate(-45deg);
      }
    `}
  ${media.mobile} {
    gap: 11px;
    font-size: 10px;
  }
`;

export const MenuPanel = styled.nav`
  position: absolute;
  z-index: 3;
  top: 95px;
  right: 5.1%;
  padding: 25px;
  width: min(360px, 90vw);
  background: #18241eec;
  backdrop-filter: blur(20px);
  border: 1px solid #ffffff25;
  animation: ${fadeUp} 0.3s both;
  ${media.mobile} {
    top: 77px;
  }
`;
export const PanelTitle = styled.div`
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--color-secondary);
  margin-bottom: 12px;
`;
export const PanelButton = styled.button`
  padding: 17px 0;
  border-bottom: 1px solid #ffffff15;
  display: flex;
  align-items: center;
  width: 100%;
  gap: 15px;
  text-align: left;
  color: ${({ $selected }) =>
    $selected ? "var(--color-secondary)" : "inherit"};
  span:first-child {
    font-size: 17px;
    font-weight: 600;
  }
  span:nth-child(2) {
    font-size: 10px;
    letter-spacing: 1px;
    color: #aeb9b0;
    flex: 1;
  }
  &:hover {
    color: var(--color-secondary);
  }
`;
