import styled, { css, keyframes } from "styled-components";
import { media } from "../styles/breakpoints.js";
import { fadeUp } from "../styles/motion.js";
import { Button } from "./common/Button.jsx";

const reveal = keyframes`
  from { opacity: 0; transform: translateY(-32%); }
  to { opacity: 1; transform: translateY(-41%); }
`;
const detailReveal = keyframes`
  from { opacity: 0; transform: translateY(-34%); }
  to { opacity: 1; transform: translateY(-41%); }
`;
export const Story = styled.div`
  position: absolute;
  z-index: 2;
  left: ${({ $detail, $side }) =>
    $detail ? ($side === "right" ? "auto" : "10%") : "5.4%"};
  right: ${({ $detail, $side }) =>
    $detail && $side === "right" ? "max(13%, 168px)" : "auto"};
  top: ${({ $detail, $top }) => ($detail ? $top + "%" : "47%")};
  transform: translateY(-41%);
  width: ${({ $detail, $side }) =>
    $detail
      ? $side === "right"
        ? "min(32%, 500px)"
        : "min(39%, 560px)"
      : "auto"};
  max-width: ${({ $detail }) => ($detail ? "39%" : "47%")};
  animation: ${({ $detail }) =>
    $detail
      ? css`
          ${detailReveal} .8s cubic-bezier(.22,.82,.2,1) both
        `
      : css`
          ${reveal} .65s cubic-bezier(.2,.8,.2,1) both
        `};
  ${media.mobile} {
    left: ${({ $detail, $side }) =>
      $detail && $side === "right" ? "auto" : "6%"};
    right: ${({ $detail, $side }) =>
      $detail && $side === "right" ? "6%" : "auto"};
    top: auto;
    bottom: 19%;
    width: ${({ $detail }) => ($detail ? "79%" : "auto")};
    max-width: 85%;
    text-align: ${({ $detail, $side }) =>
      $detail && $side === "right" ? "right" : "left"};
    ${({ $detail, $side }) =>
      $detail &&
      $side === "right" &&
      css`
        > div:first-child {
          justify-content: flex-end;
        }
        > p,
        > div:last-child {
          margin-left: auto;
        }
      `}
    transform: none;
    animation: ${fadeUp} 0.5s both;
  }
`;
export const ChapterLabel = styled.div`
  color: var(--color-secondary-200);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.23em;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
  ${media.mobile} {
    font-size: 10px;
    gap: 8px;
    margin-bottom: 12px;
  }
`;
export const Indicator = styled.span`
  height: 1px;
  width: 36px;
  background: var(--color-secondary-200);
  display: inline-block;
  ${media.mobile} {
    width: 24px;
  }
`;
export const StoryTitle = styled.h1`
  margin: 0;
  text-wrap: balance;
  letter-spacing: -0.055em;
  font-weight: 660;
  font-size: ${({ $detail }) =>
    $detail ? "clamp(34px,4.2vw,78px)" : "clamp(34px,4.4vw,72px)"};
  line-height: ${({ $detail }) => ($detail ? 1.14 : 1.18)};
  ${({ $detail }) =>
    $detail &&
    css`
      word-break: keep-all;
    `}
  ${media.mobile} {
    font-size: ${({ $detail }) =>
      $detail ? "clamp(30px,7.8vw,46px)" : "clamp(31px,8vw,45px)"};
  }
`;
export const StoryDescription = styled.p`
  line-height: 1.8;
  word-break: keep-all;
  letter-spacing: -0.02em;
  color: ${({ $detail }) => ($detail ? "#e1e9e1" : "#d8e0da")};
  margin: ${({ $detail }) => ($detail ? "18px" : "24px")} 0 0;
  max-width: ${({ $detail }) => ($detail ? "390px" : "385px")};
  font-size: ${({ $detail }) =>
    $detail ? "clamp(15px,1.22vw,19px)" : "clamp(14px,1.15vw,17px)"};
  ${media.mobile} {
    font-size: ${({ $detail }) => ($detail ? "14px" : "13px")};
    margin-top: ${({ $detail }) => ($detail ? "14px" : "12px")};
    max-width: ${({ $detail }) => ($detail ? "88%" : "310px")};
  }
`;

export const StoryAction = styled(Button)`
  && {
    display: inline-flex;
    gap: 22px;
    border-radius: 999px;
    margin-top: 32px;
    padding-inline: 19px;
    background: rgba(19, 31, 24, 0.48);
    border-color: rgba(255, 255, 255, 0.35);
    &:hover {
      background: var(--color-secondary);
      border-color: var(--color-secondary);
    }
    ${media.mobile} {
      margin-top: 17px;
      padding-inline: 15px;
      gap: 15px;
    }
  }
`;
