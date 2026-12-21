import styled, { keyframes } from "styled-components";
import { media } from "../styles/breakpoints.js";

const scrollMouseMotion = keyframes`
  0% { transform: translateY(0); opacity: 0; }
  18% { opacity: 1; }
  76% { opacity: 1; }
  100% { transform: translateY(12px); opacity: 0; }
`;

export const Footer = styled.footer`
  position: absolute;
  bottom: max(28px, env(safe-area-inset-bottom, 0px));
  left: 0;
  right: 0;
  z-index: 2;
  min-height: 68px;
  padding: 0 5.15% 12px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  visibility: ${({ $visible }) => ($visible ? "visible" : "hidden")};
  pointer-events: none;

  > button {
    pointer-events: auto;
    text-shadow: 0 1px 8px var(--color-overlay-dark-60);
  }

  ${media.mobile} {
    bottom: max(20px, env(safe-area-inset-bottom, 0px));
    padding: 0 6% 10px;
  }
`;

export const ScrollButton = styled.button`
  position: absolute;
  bottom: 17px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 6px 8px;
  color: var(--color-text-white);
  white-space: nowrap;
  text-shadow: 0 1px 8px var(--color-overlay-dark-60);
  ${media.mobile} {
    bottom: 55px;
  }
`;

export const ScrollMouse = styled.span`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  width: 20px;
  height: 31px;
  padding-top: 5px;
  border: 1.4px solid currentColor;
  border-radius: 12px;

  > span {
    width: 3px;
    height: 6px;
    border-radius: 3px;
    background: currentColor;
    animation: ${scrollMouseMotion} 1.65s ease-in-out infinite;
    ${media.reducedMotion} {
      animation: none;
    }
  }
`;

export const ScrollHint = styled.span`
  font-size: 11px;
  letter-spacing: 0.025em;
  font-weight: 500;
  > span:last-child {
    display: none;
  }
  ${media.mobile} {
    > span:first-child {
      display: none;
    }
    > span:last-child {
      display: inline;
    }
  }
`;

export const JourneyProgress = styled.div`
  position: absolute;
  bottom: 0;
  left: 5.15%;
  right: 5.15%;
  height: 1px;
  overflow: hidden;
  background: var(--color-overlay-white-20);
  > span {
    display: block;
    width: 100%;
    height: 100%;
    background: var(--color-text-white);
    transform: scaleX(var(--journey-progress, 0));
    transform-origin: left;
  }
  ${media.mobile} {
    left: 6%;
    right: 6%;
  }
`;
