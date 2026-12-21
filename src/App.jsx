import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  Journey,
  Viewport,
  MediaStatus,
  Finale,
  FinaleTitle,
} from "./App.styles.js";
import SiteHeader from "./components/Header.jsx";
import CinematicHeader from "./components/CinematicHeader.jsx";
import { chapters } from "./data/chapters.js";
import useCinemaScroll from "./hooks/useCinemaScroll.js";
import CinematicFilm from "./components/CinematicFilm.jsx";
import JourneyStory from "./components/JourneyStory.jsx";
import JourneyControls from "./components/JourneyControls.jsx";
import IntroStory from "./components/IntroStory.jsx";
import { INTRO_PORTION } from "./data/mediaConfig.js";

export default function App() {
  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;

    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });

    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  const root = useRef(null);
  const canvas = useRef(null);
  const video = useRef(null);
  const film = useRef(null);
  const finale = useRef(null);
  const introCopy = useRef(null);
  const progressLine = useRef(null);

  const [showMainHeader, setShowMainHeader] = useState(false);

  const {
    scene,
    mediaStatus,
    scrollTo,
    atStart,
    playing,
    togglePlayback,
    bindIntroCopy,
    bindStory,
  } = useCinemaScroll({
    root,
    canvas,
    video,
    film,
    finale,
    introCopy,
    progressLine,
  });

  useLayoutEffect(() => {
    const element = finale.current;
    const viewport = element?.parentElement;

    if (!element || !viewport) return;

    let frameId;
    let previous = null;

    const updateHeader = () => {
      const finaleRect = element.getBoundingClientRect();
      const viewportRect = viewport.getBoundingClientRect();

      const complete =
        finaleRect.top <= viewportRect.top + 0.5 &&
        finaleRect.bottom >= viewportRect.bottom - 0.5;

      if (previous !== complete) {
        previous = complete;
        setShowMainHeader(complete);
      }

      frameId = requestAnimationFrame(updateHeader);
    };

    updateHeader();

    return () => cancelAnimationFrame(frameId);
  }, []);

  const { chapter, intro, detail } = scene;

  const go = scrollTo;

  const skip = useCallback(() => scrollTo(1, true, true), [scrollTo]);

  const begin = useCallback(
    () => scrollTo(INTRO_PORTION ? INTRO_PORTION * 0.22 : 0.04, true),
    [scrollTo],
  );

  return (
    <Journey ref={root}>
      <Viewport>
        <CinematicFilm
          filmRef={film}
          canvasRef={canvas}
          videoRef={video}
          intro={intro}
          detailSide={chapter === 1 ? undefined : detail?.side}
        />

        {showMainHeader ? <SiteHeader /> : <CinematicHeader />}
        {scene.introCopyVisible && (
          <IntroStory
            copyRef={bindIntroCopy}
            chapterData={chapters[0]}
            atStart={atStart}
            playing={playing}
            onBegin={begin}
          />
        )}

        {scene.storyVisible && !(chapter === 1 && detail) && (
          <JourneyStory
            key={detail?.title || chapter}
            storyRef={bindStory}
            chapter={chapter}
            chapterData={chapters[chapter]}
            detail={detail}
            go={go}
          />
        )}

        <JourneyControls
          progressRef={progressLine}
          visible={scene.controlsVisible}
          atStart={atStart}
          playing={playing}
          onBegin={begin}
          onTogglePlayback={togglePlayback}
          onSkip={skip}
        />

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
