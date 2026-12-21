import styled, { keyframes } from "styled-components";
import { media } from "../styles/breakpoints.js";

const scrollArrowMotion = keyframes`
  0%, 100% { transform: translateY(0); opacity: .8; }
  50% { transform: translateY(7px); opacity: 1; }
`;

export const Footer = styled.footer`
  position: absolute;
  bottom: max(28px, env(safe-area-inset-bottom, 0px));
  left: 0;
  right: 0;
  z-index: 2;
  min-height: 68px;
  padding: 0 5.15%;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  pointer-events: none;

  > button { pointer-events: auto; }

  ${media.mobile} {
    bottom: max(20px, env(safe-area-inset-bottom, 0px));
    padding: 0 6%;
  }
`;

export const ScrollButton = styled.button`
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-width: 100px;
  padding: 0 8px 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: .13em;
  color: #fff;
  white-space: nowrap;
  text-shadow: 0 1px 8px #0006;

  ${media.mobile} { font-size: 11px; }
`;

export const ScrollArrow = styled.span`
  display: grid;
  place-items: center;
  color: inherit;
  animation: ${scrollArrowMotion} 1.8s ease-in-out infinite;

  ${media.reducedMotion} {
    animation: none;
  }
`;

export const Counter = styled.div`
  display: flex; align-items: baseline; gap: 7px; font-variant-numeric: tabular-nums;
  font-size: 11px; color: #c6d0c4;
  span:first-child { font-size: 27px; line-height: 1; font-weight: 500; letter-spacing: -1.5px; color: #fff; }
  ${media.mobile} { span:first-child { font-size: 22px; } }
`;
