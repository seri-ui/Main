import React, { useEffect, useRef } from "react";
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
import { detailAt } from "./data/details.js";
import {
  introActive,
  journeyProgress,
  INTRO_PORTION,
} from "./data/mediaConfig.js";
import useCinemaScroll from "./hooks/useCinemaScroll.js";
import CinematicFilm from "./components/CinematicFilm.jsx";
import JourneyStory from "./components/JourneyStory.jsx";
import JourneyControls from "./components/JourneyControls.jsx";
import IntroStory from "./components/IntroStory.jsx";

export default function App() {
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  const root = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const detailVideo = useRef(null);
  const film = useRef(null);

  const {
    progress,
    chapter,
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
  });

  const current = journeyProgress(progress);
  const intro = introActive(progress);
  const detail = intro ? null : detailAt(current);
  const finaleProgress = Math.min(1, Math.max(0, (current - 0.94) / 0.06));
  const moving =
    intro ||
    (chapter === 1 && current >= 0.365) ||
    (chapter === 2 && current >= 0.65);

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
          {!moving && finaleProgress < 1 && (
            <JourneyStory
              key={detail?.title || chapter}
              chapter={chapter}
              chapterData={chapters[chapter]}
              detail={detail}
              go={go}
            />
          )}
          {finaleProgress < 1 && (
            <JourneyControls
              progress={progress}
              atStart={atStart}
              playing={playing}
              onBegin={begin}
              onTogglePlayback={togglePlayback}
              onSkip={skip}
            />
          )}
          {mediaStatus === "buffering" && finaleProgress < 0.95 && (
            <MediaStatus role="status">영상 프레임 불러오는 중…</MediaStatus>
          )}
          <Finale
            id="main-test"
            $progress={finaleProgress}
            aria-hidden={finaleProgress <= 0}
          >
            <FinaleTitle>main test</FinaleTitle>
          </Finale>
        </Viewport>
      </Journey>
    </>
  );
}
