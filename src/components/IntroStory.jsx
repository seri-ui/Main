import React from "react";
import {
  IntroCopy,
  IntroLabel,
  IntroTitle,
  IntroDescription,
  IntroAction,
} from "./IntroStory.styles.js";
import { Button } from "./common/Button.jsx";

function IntroStory({ copyRef, chapterData, atStart, playing, onBegin }) {
  const interactive = atStart && !playing;
  return (
    <IntroCopy ref={copyRef} $interactive={interactive} inert={!interactive}>
      <IntroLabel>{chapterData.en}</IntroLabel>
      <IntroTitle>
        {chapterData.kr.split("\n").map((line, index) => (
          <React.Fragment key={index}>
            {index > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </IntroTitle>
      <IntroDescription>{chapterData.desc}</IntroDescription>
      <IntroAction>
        <Button
          variant="outline"
          tone="inverse"
          size="large"
          onClick={onBegin}
          tabIndex={interactive ? 0 : -1}
        >
          여정 시작하기
        </Button>
      </IntroAction>
    </IntroCopy>
  );
}

export default React.memo(IntroStory);
