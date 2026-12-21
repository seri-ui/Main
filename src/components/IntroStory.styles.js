import styled from "styled-components";
import { media } from "../styles/breakpoints.js";

export const IntroCopy = styled.div`
  position: absolute;
  z-index: 2;
  left: 5.15%;
  top: 52%;
  transform: translate3d(
    0,
    calc(-28% - (1 - var(--intro-opacity, 1)) * 16%),
    0
  );
  width: min(43%, 620px);
  color: var(--color-text-white);
  opacity: var(--intro-opacity, 1);
  pointer-events: ${({ $interactive }) => ($interactive ? "auto" : "none")};
  text-shadow: 0 1px 22px var(--color-overlay-dark-40);

  ${media.mobile} {
    left: 6%;
    top: auto;
    bottom: 23%;
    transform: translate3d(0, calc(-14px * (1 - var(--intro-opacity, 1))), 0);
    width: 88%;
  }
`;

export const IntroLabel = styled.div`
  color: var(--color-secondary-200);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  margin-bottom: 20px;
  ${media.mobile} {
    margin-bottom: 12px;
    font-size: 11px;
  }
`;

export const IntroTitle = styled.h1`
  margin: 0;
  font-size: clamp(40px, 4.5vw, 78px);
  font-weight: 650;
  letter-spacing: -0.048em;
  line-height: 1.17;
  word-break: keep-all;
  ${media.mobile} {
    font-size: clamp(29px, 7.9vw, 44px);
  }
`;

export const IntroDescription = styled.p`
  margin: 20px 0 0;
  max-width: 360px;
  color: var(--color-gray-100);
  font-size: clamp(15px, 1.15vw, 18px);
  line-height: 1.75;
  word-break: keep-all;
  ${media.mobile} {
    font-size: 14px;
    margin-top: 14px;
  }
`;

export const IntroAction = styled.div`
  margin-top: 28px;
  display: flex;
  ${media.mobile} {
    margin-top: 18px;
  }
`;
