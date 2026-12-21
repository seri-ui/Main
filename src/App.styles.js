import styled, { css, keyframes } from "styled-components";

const mobile = "@media (max-width: 700px)";
const reveal = keyframes`
  from { opacity: 0; transform: translateY(-32%); }
  to { opacity: 1; transform: translateY(-41%); }
`;
const detailReveal = keyframes`
  from { opacity: 0; transform: translateY(-34%); }
  to { opacity: 1; transform: translateY(-41%); }
`;
const fadeUp = keyframes`
  from { opacity: 0; translate: 0 8px; }
  to { opacity: 1; translate: 0 0; }
`;
const lineIn = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

export const Journey = styled.main`
  position: relative;
  height: 2150vh;
  ${mobile} { height: 1978vh; }
`;

export const Viewport = styled.section`
  position: fixed; inset: 0 0 auto; height: 100svh; overflow: hidden;
  background: radial-gradient(ellipse at 65% 50%, #414b47, #15221d);
`;

export const Experience = styled.div`position: absolute; inset: 0;`;

export const Film = styled.div`
  position: absolute; inset: 0; top: var(--intro-top, 144px); overflow: hidden; background: #1d2b25;
  @media (max-width: 860px) { top: var(--intro-top, 122px); }
  ${mobile} { background: linear-gradient(180deg, #1a231e, #101914); }
`;

const movieFrame = css`
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: var(--shot-x, 65%) var(--shot-y, 50%);
  transform: translate3d(var(--shot-dx, 0%), var(--shot-dy, 0%), 0) scale(var(--shot-zoom, 1));
  transform-origin: var(--shot-x, 65%) var(--shot-y, 50%);
  user-select: none; pointer-events: none;
  ${mobile} { height: 66%; }
`;

export const Poster = styled.img`${movieFrame} opacity: 1;`;
export const FilmCanvas = styled.canvas`
  ${movieFrame}
  display: block; touch-action: pan-y; opacity: 0;
  &[data-visible="true"] { opacity: 1; }
`;
export const FilmVideo = styled.video`
  ${movieFrame} opacity: 0;
  &[data-visible="true"] { opacity: 1; }
`;

export const Grade = styled.div`
  position: absolute; inset: 0; pointer-events: none;
  opacity: ${({ $intro, $active }) => ($active ? ($intro ? .82 : 1) : 0)};
  transition: opacity .7s ease;
  background: linear-gradient(${({ $side }) => $side === "right" ? "270deg" : "90deg"}, rgba(5,13,10,.84), rgba(8,17,12,.58) 25%, rgba(10,18,15,.12) 57%, transparent 80%),
              linear-gradient(0deg, rgba(4,12,8,.78), transparent 24%, transparent 80%, rgba(0,0,0,.32));
  ${mobile} {
    background: linear-gradient(0deg, #07110c 2%, #0a1711ee 22%, #0a17118f 39%, transparent 66%),
                linear-gradient(180deg, #07100b62, transparent 22%);
  }
`;
export const ShadowOverlay = styled.div`
  position: absolute; inset: 0; pointer-events: none;
  box-shadow: inset 0 0 100px 15px rgba(0,0,0,.12);
`;

export const Header = styled.header`
  position: absolute; z-index: 4; top: 0; left: 0; right: 0;
  padding: 32px 5.15%; display: flex; align-items: center; justify-content: space-between;
  text-shadow: 0 1px 14px #0006;
  ${mobile} { padding: 22px 5%; text-shadow: none; }
`;

export const BrandMark = styled.span`
  width: 33px; height: 30px; display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 3px; align-items: end; transform: skew(-20deg);
  i { display: block; height: 95%; background: var(--color-secondary); border-radius: 1px; }
  i:nth-child(2) { height: 65%; }
  ${mobile} { height: 25px; width: 28px; }
`;
export const Wordmark = styled.button`
  padding: 0; display: flex; gap: 10px; align-items: center; text-align: left;
  font-size: 23px; line-height: .9; letter-spacing: -1.2px; font-weight: 830; color: white;
  > span:last-child > span { color: var(--color-secondary); }
  small { display: block; font-size: 8px; font-weight: 600; margin-top: 6px; letter-spacing: 2.1px; color: #d1dcd1; }
  ${mobile} {
    font-size: 20px;
    small { font-size: 7px; letter-spacing: 1.6px; }
  }
`;
export const MenuIcon = styled.span`
  display: grid; gap: 7px; width: 27px;
  i { height: 1px; background: #fff; display: block; transition: transform .3s; }
  ${mobile} { width: 23px; }
`;
export const MenuToggle = styled.button`
  display: flex; align-items: center; gap: 18px; font-size: 11px;
  font-weight: 650; letter-spacing: 2.3px; padding: 10px 0 10px 18px;
  ${({ $open }) => $open && css`
    ${MenuIcon} i:first-child { transform: translateY(4px) rotate(45deg); }
    ${MenuIcon} i:last-child { transform: translateY(-4px) rotate(-45deg); }
  `}
  ${mobile} { gap: 11px; font-size: 10px; }
`;

export const MenuPanel = styled.nav`
  position: absolute; z-index: 3; top: 95px; right: 5.1%; padding: 25px;
  width: min(360px, 90vw); background: #18241eec; backdrop-filter: blur(20px);
  border: 1px solid #ffffff25; animation: ${fadeUp} .3s both;
  ${mobile} { top: 77px; }
`;
export const PanelTitle = styled.div`
  font-size: 11px; letter-spacing: 2px; color: var(--color-secondary); margin-bottom: 12px;
`;
export const PanelButton = styled.button`
  padding: 17px 0; border-bottom: 1px solid #ffffff15; display: flex;
  align-items: center; width: 100%; gap: 15px; text-align: left;
  color: ${({ $selected }) => ($selected ? "var(--color-secondary)" : "inherit")};
  span:first-child { font-size: 17px; font-weight: 600; }
  span:nth-child(2) { font-size: 10px; letter-spacing: 1px; color: #aeb9b0; flex: 1; }
  &:hover { color: var(--color-secondary); }
`;

export const Story = styled.div`
  position: absolute; z-index: 2;
  left: ${({ $detail, $side }) => $detail ? ($side === "right" ? "auto" : "10%") : "5.4%"};
  right: ${({ $detail, $side }) => $detail && $side === "right" ? "max(13%, 168px)" : "auto"};
  top: ${({ $detail, $top }) => $detail ? $top + "%" : "47%"};
  transform: translateY(-41%);
  width: ${({ $detail, $side }) => $detail ? ($side === "right" ? "min(32%, 500px)" : "min(39%, 560px)") : "auto"};
  max-width: ${({ $detail }) => $detail ? "39%" : "47%"};
  animation: ${({ $detail }) => $detail
    ? css`${detailReveal} .8s cubic-bezier(.22,.82,.2,1) both`
    : css`${reveal} .65s cubic-bezier(.2,.8,.2,1) both`};
  ${mobile} {
    left: ${({ $detail, $side }) => $detail && $side === "right" ? "auto" : "6%"};
    right: ${({ $detail, $side }) => $detail && $side === "right" ? "6%" : "auto"};
    top: auto; bottom: 19%; width: ${({ $detail }) => $detail ? "79%" : "auto"}; max-width: 85%;
    text-align: ${({ $detail, $side }) => $detail && $side === "right" ? "right" : "left"};
    ${({ $detail, $side }) => $detail && $side === "right" && css`
      > div:first-child { justify-content: flex-end; }
      > p, > div:last-child { margin-left: auto; }
    `}
    transform: none; animation: ${fadeUp} .5s both;
  }
`;
export const ChapterLabel = styled.div`
  color: var(--color-secondary-200); font-size: 12px; font-weight: 700; letter-spacing: .23em;
  display: flex; align-items: center; gap: 12px; margin-bottom: 22px;
  ${mobile} { font-size: 10px; gap: 8px; margin-bottom: 12px; }
`;
export const Indicator = styled.span`
  height: 1px; width: 36px; background: var(--color-secondary-200); display: inline-block;
  ${mobile} { width: 24px; }
`;
export const StoryTitle = styled.h1`
  margin: 0; text-wrap: balance; letter-spacing: -.055em; font-weight: 660;
  font-size: ${({ $detail }) => $detail ? "clamp(34px,4.2vw,78px)" : "clamp(34px,4.4vw,72px)"};
  line-height: ${({ $detail }) => $detail ? 1.14 : 1.18};
  ${({ $detail }) => $detail && css`word-break: keep-all;`}
  ${mobile} { font-size: ${({ $detail }) => $detail ? "clamp(30px,7.8vw,46px)" : "clamp(31px,8vw,45px)"}; }
`;
export const StoryDescription = styled.p`
  line-height: 1.8; word-break: keep-all; letter-spacing: -.02em;
  color: ${({ $detail }) => $detail ? "#e1e9e1" : "#d8e0da"};
  margin: ${({ $detail }) => $detail ? "18px" : "24px"} 0 0;
  max-width: ${({ $detail }) => $detail ? "390px" : "385px"};
  font-size: ${({ $detail }) => $detail ? "clamp(15px,1.22vw,19px)" : "clamp(14px,1.15vw,17px)"};
  ${mobile} {
    font-size: ${({ $detail }) => $detail ? "14px" : "13px"};
    margin-top: ${({ $detail }) => $detail ? "14px" : "12px"};
    max-width: ${({ $detail }) => $detail ? "88%" : "310px"};
  }
`;
export const DetailTrack = styled.div`
  height: 1px; width: 68px; background: #ffffff40; margin-top: 28px; overflow: hidden;
  span { display: block; height: 1px; width: 100%; background: var(--color-secondary);
    transform-origin: left center; animation: ${lineIn} .7s ease both; }
  ${mobile} { margin-top: 16px; }
`;
export const PrimaryButton = styled.button`
  display: inline-flex; align-items: center; gap: 22px;
  border: 1px solid rgba(255,255,255,.35); border-radius: 99px; padding: 14px 19px;
  margin-top: 32px; background: rgba(19,31,24,.48); backdrop-filter: blur(8px);
  font-size: 13px; font-weight: 650; transition: background .25s, color .25s, border .25s;
  &:hover { background: var(--color-secondary); color: var(--color-text-white); border-color: var(--color-secondary); }
  ${mobile} { margin-top: 17px; padding: 11px 15px; font-size: 12px; gap: 15px; }
`;

export const IntroCopy = styled.div`
  position: absolute;
  z-index: 2;
  left: 5.15%;
  top: 52%;
  transform: translate3d(0, ${({ $opacity }) => -28 - (1 - $opacity) * 16}%, 0);
  width: min(43%, 620px);
  color: var(--color-text-white);
  opacity: ${({ $opacity }) => $opacity};
  pointer-events: ${({ $interactive }) => $interactive ? "auto" : "none"};
  text-shadow: 0 1px 22px var(--color-overlay-dark-40);

  ${mobile} {
    left: 6%;
    top: auto;
    bottom: 23%;
    transform: translate3d(0, ${({ $opacity }) => -(1 - $opacity) * 14}px, 0);
    width: 88%;
  }
`;

export const IntroLabel = styled.div`
  color: var(--color-secondary-200);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .22em;
  margin-bottom: 20px;
  ${mobile} { margin-bottom: 12px; font-size: 11px; }
`;

export const IntroTitle = styled.h1`
  margin: 0;
  font-size: clamp(40px, 4.5vw, 78px);
  font-weight: 650;
  letter-spacing: -.048em;
  line-height: 1.17;
  word-break: keep-all;
  ${mobile} { font-size: clamp(29px, 7.9vw, 44px); }
`;

export const IntroDescription = styled.p`
  margin: 20px 0 0;
  max-width: 360px;
  color: var(--color-gray-100);
  font-size: clamp(15px, 1.15vw, 18px);
  line-height: 1.75;
  word-break: keep-all;
  ${mobile} { font-size: 14px; margin-top: 14px; }
`;

export const IntroAction = styled.div`
  margin-top: 28px;
  display: flex;
  ${mobile} { margin-top: 18px; }
`;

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
  pointer-events: none;

  > button { pointer-events: auto; text-shadow: 0 1px 8px var(--color-overlay-dark-60); }

  ${mobile} {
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
  ${mobile} { bottom: 55px; }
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
  }
`;

export const ScrollHint = styled.span`
  font-size: 11px;
  letter-spacing: .025em;
  font-weight: 500;
  > span:last-child { display: none; }
  ${mobile} {
    > span:first-child { display: none; }
    > span:last-child { display: inline; }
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
    transform: scaleX(${({ $progress }) => $progress});
    transform-origin: left;
  }
  ${mobile} { left: 6%; right: 6%; }
`;

export const MediaStatus = styled.div`
  position: absolute; z-index: 3; bottom: 86px; right: 5.15%; font-size: 11px;
  color: #e2ece2; text-shadow: 0 1px 4px #000; padding: 7px 10px;
  background: #14221bd9; border-radius: 4px; pointer-events: none;
  ${mobile} { bottom: 75px; right: 6%; }
`;

export const Finale = styled.section`
  position: absolute;
  inset: 0;
  z-index: 8;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 144px 24px 40px;
  background: var(--color-gray-0);
  color: var(--color-text-primary);
  transform: translate3d(0, ${({ $progress }) => (1 - $progress) * 100}%, 0);
  will-change: transform;
  pointer-events: ${({ $progress }) => $progress >= .99 ? "auto" : "none"};
  ${mobile} { padding-top: 122px; }
`;

export const FinaleTitle = styled.h2`
  margin: 0;
  padding: 0;
  font-size: clamp(56px, 10vw, 144px);
  font-weight: 660;
  line-height: 1;
  letter-spacing: -.075em;
`;
