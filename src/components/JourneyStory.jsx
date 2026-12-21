import React from "react";
import { chapters } from "../data/chapters.js";
import Icon from "./common/Icon.jsx";
import {
  Story,
  StoryTitle,
  StoryDescription,
  ChapterLabel,
  Indicator,
  StoryAction,
} from "./JourneyStory.styles.js";

function JourneyStory({ chapter, chapterData, detail, go, storyRef }) {
  const title = detail?.title || chapterData.kr;
  const description = detail?.desc || chapterData.desc;
  const isDetail = Boolean(detail);
  return (
    <Story
      ref={storyRef}
      $detail={isDetail}
      $side={detail?.side}
      $top={detail?.top}
      data-detail={detail?.part}
      data-side={detail?.side}
    >
      <ChapterLabel>
        <Indicator />
        {chapterData.en}
      </ChapterLabel>
      <StoryTitle $detail={isDetail}>
        {title.split("\n").map((line, index) => (
          <React.Fragment key={index}>
            {index > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </StoryTitle>
      <StoryDescription $detail={isDetail}>{description}</StoryDescription>
      {chapter === 0 && (
        <StoryAction
          variant="outline"
          tone="inverse"
          onClick={() => go(chapters[1].at)}
          trailingIcon={<Icon name="scroll" size={18} />}
        >
          여정 시작하기
        </StoryAction>
      )}
      {chapter === 4 && (
        <StoryAction
          variant="outline"
          tone="inverse"
          onClick={() => go(0)}
          trailingIcon={<Icon name="replay" size={18} />}
        >
          다시 체험하기
        </StoryAction>
      )}
    </Story>
  );
}

export default React.memo(JourneyStory);
