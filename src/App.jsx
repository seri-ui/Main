import React, { useCallback, useRef } from "react";
import { Journey, Viewport, MediaStatus, Finale, FinaleTitle } from "./App.styles.js";
import SiteHeader from "./components/Header.jsx";
import { chapters } from "./data/chapters.js";
import useCinemaScroll from "./hooks/useCinemaScroll.js";
import CinematicFilm from "./components/CinematicFilm.jsx";
import JourneyStory from "./components/JourneyStory.jsx";
import JourneyControls from "./components/JourneyControls.jsx";

export default function App() {
  const root = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const film = useRef(null);
  const finale = useRef(null);

  const { scene, counterStore, mediaStatus, scrollTo, advanceDetail, atStart } = useCinemaScroll({
    root, canvas, video, film, finale
  });
  const { chapter, intro, detail } = scene;
  const go = scrollTo;
  const skip = useCallback(() => scrollTo(1, true, true), [scrollTo]);

  return (
    <Journey ref={root}>
      <Viewport>
        <CinematicFilm
          filmRef={film}
          canvasRef={canvas}
          videoRef={video}
          intro={intro}
          detailSide={detail?.side}
        />
        <SiteHeader />
        {scene.storyVisible && (
          <JourneyStory key={detail?.title || chapter}
            chapterData={chapters[chapter]} detail={detail} />
        )}
        {scene.controlsVisible && (
          <JourneyControls
            chapter={chapter}
            counterStore={counterStore}
            intro={intro}
            atStart={atStart}
            go={go}
            advanceDetail={advanceDetail}
            onSkip={skip}
          />
        )}
        {mediaStatus === "buffering" && scene.loadingVisible && (
          <MediaStatus role="status">영상 프레임 불러오는 중…</MediaStatus>
        )}
        <Finale
          ref={finale}
          id="main-test"
          $interactive={scene.finaleInteractive}
          $visible={scene.finaleVisible}
          $complete={scene.finaleComplete}
          aria-hidden={!scene.finaleVisible}
        >
          <FinaleTitle>main test</FinaleTitle>
        </Finale>
      </Viewport>
    </Journey>
  );
}
