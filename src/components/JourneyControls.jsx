import React from "react";
import { chapters } from "../data/chapters.js";
import { INTRO_PORTION } from "../data/mediaConfig.js";
import { Footer, ScrollButton, ScrollArrow, Counter } from "../App.styles.js";
import { Button } from "./Button.jsx";
import Icon from "./Icon.jsx";

export default function JourneyControls({ chapter, progress, intro, atStart, go, advanceDetail, onSkip }) {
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
        <Counter><span>{String(Math.round(progress * 100)).padStart(2, "0")}</span><span>/ 100</span></Counter>
      )}
    </Footer>
  );
}
