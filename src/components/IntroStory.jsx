import React from "react";
import { IntroCopy, IntroLabel, IntroTitle, IntroDescription, IntroAction } from "../App.styles.js";
import { Button } from "./Button.jsx";

export default function IntroStory({ chapterData, progress, atStart, playing, onBegin }) {
  const opacity = 1 - Math.min(1, progress / .024);
  return (
    <IntroCopy $opacity={opacity} $interactive={atStart && !playing} inert={!atStart || playing}>
      <IntroLabel>{chapterData.en}</IntroLabel>
      <IntroTitle>
        {chapterData.kr.split("\n").map((line, index) => (
          <React.Fragment key={line}>{index > 0 && <br />}{line}</React.Fragment>
        ))}
      </IntroTitle>
      <IntroDescription>{chapterData.desc}</IntroDescription>
      <IntroAction>
        <Button variant="outline" tone="inverse" size="large" onClick={onBegin}
          tabIndex={atStart && !playing ? 0 : -1}>
          여정 시작하기
        </Button>
      </IntroAction>
    </IntroCopy>
  );
}
