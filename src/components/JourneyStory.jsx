import React from "react";
import { Story, StoryTitle, StoryDescription, ChapterLabel, Indicator } from "./JourneyStory.styles.js";

function JourneyStory({ chapterData, detail }) {
  const title = detail?.title || chapterData.kr;
  const description = detail?.desc || chapterData.desc;
  const isDetail = Boolean(detail);
  return (
    <Story $detail={isDetail} $side={detail?.side} $top={detail?.top} data-detail={detail?.part} data-side={detail?.side}>
      <ChapterLabel><Indicator />{chapterData.en}</ChapterLabel>
      <StoryTitle $detail={isDetail}>
        {title.split("\n").map((line, index) => (
          <React.Fragment key={index}>{index > 0 && <br />}{line}</React.Fragment>
        ))}
      </StoryTitle>
      <StoryDescription $detail={isDetail}>{description}</StoryDescription>
    </Story>
  );
}

export default React.memo(JourneyStory);
