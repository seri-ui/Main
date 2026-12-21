import React from "react";
import {
  Footer,
  ScrollButton,
  ScrollMouse,
  ScrollHint,
  JourneyProgress,
} from "./JourneyControls.styles.js";
import { Button } from "./common/Button.jsx";
import Icon from "./common/Icon.jsx";

function JourneyControls({
  progressRef,
  visible,
  atStart,
  playing,
  onBegin,
  onTogglePlayback,
  onSkip,
}) {
  return (
    <Footer $visible={visible} aria-hidden={!visible} inert={!visible}>
      <Button
        variant="text"
        tone="inverse"
        size="medium"
        onClick={onTogglePlayback}
        showBackground={false}
        leadingIcon={<Icon name={playing ? "pause" : "play"} />}
        aria-pressed={playing}
      >
        {playing ? "일시정지" : "영상으로 보기"}
      </Button>
      {atStart && !playing && (
        <ScrollButton
          type="button"
          onClick={onBegin}
          aria-label="스크롤로 둘러보기"
        >
          <ScrollMouse aria-hidden="true">
            <span />
          </ScrollMouse>
          <ScrollHint>
            <span>스크롤로 둘러보기</span>
            <span>위로 밀어 둘러보기</span>
          </ScrollHint>
        </ScrollButton>
      )}
      <Button
        variant="text"
        tone="inverse"
        size="medium"
        onClick={onSkip}
        showBackground={false}
      >
        건너뛰기
      </Button>
      <JourneyProgress ref={progressRef} aria-hidden="true">
        <span />
      </JourneyProgress>
    </Footer>
  );
}

export default React.memo(JourneyControls);
