import styled from "styled-components";
import { media, headerHeights } from "./styles/breakpoints.js";

export const Journey = styled.main`
  position: relative;
  height: 2150vh;
  ${media.mobile} {
    height: 1978vh;
  }
`;

export const Viewport = styled.section`
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
  background: radial-gradient(ellipse at 65% 50%, #414b47, #15221d);
`;

export const MediaStatus = styled.div`
  position: absolute;
  z-index: 3;
  bottom: 86px;
  right: 5.15%;
  font-size: 11px;
  color: #e2ece2;
  text-shadow: 0 1px 4px #000;
  padding: 7px 10px;
  background: #14221bd9;
  border-radius: 4px;
  pointer-events: none;
  ${media.mobile} {
    bottom: 75px;
    right: 6%;
  }
`;

export const Finale = styled.section`
  position: absolute;
  inset: 0;
  z-index: 8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${headerHeights.wide}px 24px 40px;
  background: var(--color-gray-0);
  color: var(--color-text-primary);
  transform: translate3d(0, var(--finale-offset, 100%), 0);
  visibility: ${({ $visible }) => ($visible ? "visible" : "hidden")};
  will-change: ${({ $visible, $complete }) =>
    $visible && !$complete ? "transform" : "auto"};
  pointer-events: ${({ $interactive }) => ($interactive ? "auto" : "none")};
  ${media.mobile} {
    padding-top: ${headerHeights.compact}px;
  }
`;

export const FinaleTitle = styled.h2`
  margin: 0;
  padding: 0;
  font-size: clamp(56px, 10vw, 144px);
  font-weight: 660;
  line-height: 1;
  letter-spacing: -0.075em;
`;
