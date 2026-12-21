import styled, { css } from "styled-components";
import { media, headerHeights } from "../styles/breakpoints.js";
import { MOBILE_FRAME_HEIGHT_RATIO } from "../data/mediaConfig.js";

export const Experience = styled.div`position: absolute; inset: 0;`;

export const Film = styled.div`
  position: absolute; inset: 0; top: var(--intro-top, ${headerHeights.wide}px); overflow: hidden; background: #1d2b25;
  container-type: size;
  ${media.compactHeader} { top: var(--intro-top, ${headerHeights.compact}px); }
  ${media.mobile} { background: linear-gradient(180deg, #1a231e, #101914); }
`;

export const MediaSurface = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transform: translate3d(var(--shot-dx, 0%), var(--shot-dy, 0%), 0) scale(var(--shot-zoom, 1));
  transform-origin: var(--shot-x, 65%) var(--shot-y, 50%);
  user-select: none;
  pointer-events: none;
  overflow: hidden;
  ${media.mobile} { height: ${MOBILE_FRAME_HEIGHT_RATIO * 100}%; }

  @supports (width: 1cqw) {
    --frame-height: 100cqh;
    --media-width: max(100cqw, calc(var(--frame-height) * 16 / 9));
    --media-height: max(var(--frame-height), calc(100cqw * 9 / 16));
    --zoom: var(--shot-zoom, 1);
    --offset-x: calc((100cqw - var(--media-width) * var(--zoom)) * var(--shot-x-ratio, .65) + 100cqw * var(--shot-dx-ratio, 0));
    --offset-y: calc((var(--frame-height) - var(--media-height) * var(--zoom)) * var(--shot-y-ratio, .5) + var(--frame-height) * var(--shot-dy-ratio, 0));
    width: var(--media-width);
    height: var(--media-height);
    transform-origin: 0 0;
    transform: translate3d(var(--offset-x), var(--offset-y), 0) scale(var(--zoom));
    ${media.mobile} {
      --frame-height: ${MOBILE_FRAME_HEIGHT_RATIO * 100}cqh;
      height: var(--media-height);
    }
  }
`;

const mediaContent = css`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--shot-x, 65%) var(--shot-y, 50%);
  pointer-events: none;
  user-select: none;

  @supports (width: 1cqw) {
    object-fit: fill;
    object-position: center;
  }
`;

export const Poster = styled.img`
  ${mediaContent}
  visibility: visible;
  [data-media="video"] &, [data-media="canvas"] & { visibility: hidden; }
`;
export const FilmCanvas = styled.canvas`
  ${mediaContent}
  display: block; touch-action: pan-y; visibility: hidden;
  &[data-visible="true"] { visibility: visible; }
`;
export const FilmVideo = styled.video`
  ${mediaContent} visibility: hidden;
  &[data-visible="true"] { visibility: visible; }
`;

export const Grade = styled.div`
  position: absolute; inset: 0; pointer-events: none;
  opacity: ${({ $intro, $active }) => ($active ? ($intro ? .62 : 1) : 0)};
  transition: opacity .7s ease;
  background: linear-gradient(${({ $side }) => $side === "right" ? "270deg" : "90deg"}, rgba(5,13,10,.84), rgba(8,17,12,.58) 25%, rgba(10,18,15,.12) 57%, transparent 80%),
              linear-gradient(0deg, rgba(4,12,8,.78), transparent 24%, transparent 80%, rgba(0,0,0,.32));
  ${media.mobile} {
    display: ${({ $side }) => $side === "right" ? "none" : "block"};
    opacity: ${({ $intro }) => $intro ? .62 : 1};
    background: linear-gradient(0deg, #07110c 2%, #0a1711 34%, #0a17118f 45%, transparent 68%),
                linear-gradient(180deg, #07100b62, transparent 22%);
  }
`;
export const ShadowOverlay = styled.div`
  position: absolute; inset: 0; pointer-events: none;
  box-shadow: inset 0 0 100px 15px rgba(0,0,0,.12);
`;
