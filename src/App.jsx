import React, { useRef } from "react";
import { Journey, Viewport, MediaStatus, Finale, FinaleTitle } from "./App.styles.js";
import { GlobalStyles } from "./GlobalStyles.js";
import { ColorStyles } from "./components/ColorStyles.js";
import SiteHeader from "./components/Header.jsx";
import { chapters } from "./data/chapters.js";
import { detailAt } from "./data/details.js";
import { introActive, journeyProgress } from "./data/mediaConfig.js";
import useCinemaScroll from "./hooks/useCinemaScroll.js";
import CinematicFilm from "./components/CinematicFilm.jsx";
import JourneyStory from "./components/JourneyStory.jsx";
import JourneyControls from "./components/JourneyControls.jsx";

export default function App() {
  const root = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const detailVideo = useRef(null);
  const film = useRef(null);

  const { progress, chapter, mediaStatus, scrollTo, advanceDetail, atStart } = useCinemaScroll({
    root, canvas, video, detailVideo, film
  });

  const current = journeyProgress(progress);
  const intro = introActive(progress);
  const detail = intro ? null : detailAt(current);
  const finaleProgress = Math.min(1, Math.max(0, (current - .94) / .06));
  const moving = intro ||
    (chapter === 1 && current >= .365) ||
    (chapter === 2 && current >= .65);

  const go = (p, raw = false, instant = false) => scrollTo(p, raw, instant);
  const skip = () => go(1, true, true);

  return (
    <>
      <GlobalStyles />
      <ColorStyles />
      <Journey ref={root}>
        <Viewport>
          <CinematicFilm filmRef={film} canvasRef={canvas} videoRef={video} detailVideoRef={detailVideo} intro={intro} detail={detail} />
          <SiteHeader />
          {!moving && finaleProgress < 1 && (
            <JourneyStory key={detail?.title || chapter}
              chapter={chapter} chapterData={chapters[chapter]} detail={detail} go={go} />
          )}
          {finaleProgress < 1 && (
            <JourneyControls chapter={chapter} progress={progress} intro={intro} atStart={atStart}
              go={go} advanceDetail={advanceDetail} onSkip={skip} />
          )}
          {mediaStatus === "buffering" && finaleProgress < .95 && (
            <MediaStatus role="status">영상 프레임 불러오는 중…</MediaStatus>
          )}
          <Finale id="main-test" $progress={finaleProgress} aria-hidden={finaleProgress <= 0}>
            <FinaleTitle>main test</FinaleTitle>
          </Finale>
        </Viewport>
      </Journey>
    </>
  );
}
