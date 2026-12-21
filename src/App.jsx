import React, { useLayoutEffect, useRef } from "react";
import {
  Journey,
  Viewport,
  MediaStatus,
  Finale,
  FinaleTitle,
} from "./App.styles.js";
import { GlobalStyles } from "./GlobalStyles.js";
import { ColorStyles } from "./components/ColorStyles.js";
import SiteHeader from "./components/Header.jsx";
import { chapters } from "./data/chapters.js";
import { INTRO_PORTION } from "./data/mediaConfig.js";
import { getJourneyPresentation } from "./data/journeyPresentation.js";
import useCinemaScroll from "./hooks/useCinemaScroll.js";
import CinematicFilm from "./components/CinematicFilm.jsx";
import JourneyStory from "./components/JourneyStory.jsx";
import JourneyControls from "./components/JourneyControls.jsx";
import IntroStory from "./components/IntroStory.jsx";

export default function App() {
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const root = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const detailVideo = useRef(null);
  const film = useRef(null);
  const finale = useRef(null);

  const {
    progress,
    mediaStatus,
    scrollTo,
    atStart,
    playing,
    togglePlayback,
  } = useCinemaScroll({
    root,
    canvas,
    video,
    detailVideo,
    film,
    finale,
  });

  const {
    chapter,
    intro,
    detail,
    storyVisible,
    controlsVisible,
    loadingVisible,
    finaleVisible,
    finaleProgress,
  } = getJourneyPresentation(progress);

  const go = (p, raw = false, instant = false) => scrollTo(p, raw, instant);
  const skip = () => go(1, true, true);
  const begin = () => go(INTRO_PORTION ? INTRO_PORTION * 0.22 : 0.04, true);

  return (
    <>
      <GlobalStyles />
      <ColorStyles />
      <Journey ref={root}>
        <Viewport>
          <CinematicFilm
            filmRef={film}
            canvasRef={canvas}
            videoRef={video}
            detailVideoRef={detailVideo}
            intro={intro}
            detail={detail}
          />
          <SiteHeader />
          {intro && progress < 0.024 && (
            <IntroStory
              chapterData={chapters[0]}
              progress={progress}
              atStart={atStart}
              playing={playing}
              onBegin={begin}
            />
          )}
          {storyVisible && (
            <JourneyStory
              key={detail?.title || chapter}
              chapter={chapter}
              chapterData={chapters[chapter]}
              detail={detail}
              go={go}
            />
          )}
          {controlsVisible && (
            <JourneyControls
              progress={progress}
              atStart={atStart}
              playing={playing}
              onBegin={begin}
              onTogglePlayback={togglePlayback}
              onSkip={skip}
            />
          )}
          {mediaStatus === "buffering" && loadingVisible && (
            <MediaStatus role="status">영상 프레임 불러오는 중…</MediaStatus>
          )}
          <Finale
            ref={finale}
            id="main-test"
            $progress={finaleProgress}
            aria-hidden={!finaleVisible}
          >
            <FinaleTitle>main test</FinaleTitle>
          </Finale>
        </Viewport>
      </Journey>
    </>
  );
}
