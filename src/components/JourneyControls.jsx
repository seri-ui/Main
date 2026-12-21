import React, { useSyncExternalStore } from "react";
import { chapters } from "../data/chapters.js";
import { INTRO_PORTION } from "../data/mediaConfig.js";
import { Footer, ScrollButton, ScrollArrow, Counter } from "./JourneyControls.styles.js";
import { Button } from "./common/Button.jsx";
import Icon from "./common/Icon.jsx";

function ProgressCounter({ store }) {
  const value = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  return <Counter><span>{String(value).padStart(2, "0")}</span><span>/ 100</span></Counter>;
}

function JourneyControls({ chapter, counterStore, intro, atStart, go, advanceDetail, onSkip }) {
  const next = chapter < 4 ? chapters[chapter + 1].at : 0;

  const handleScroll = () => {
    if (intro) go(INTRO_PORTION, true);
    else if (!advanceDetail()) go(chapter === 4 ? 1 : next);
  };

  return (
    <Footer>
      {atStart && (
        <ScrollButton type="button" onClick={handleScroll} aria-label="아래로 스크롤">
          <span>SCROLL DOWN</span>
          <ScrollArrow><Icon name="scroll" size={24} /></ScrollArrow>
        </ScrollButton>
      )}
      {chapter === 0 ? (
        <Button variant="text" tone="inverse" size="medium" onClick={onSkip} showBackground={false}>
          건너뛰기
        </Button>
      ) : (
        <ProgressCounter store={counterStore} />
      )}
    </Footer>
  );
}

export default React.memo(JourneyControls);
