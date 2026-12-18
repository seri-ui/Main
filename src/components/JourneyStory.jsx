import React from "react";
import { Story, StoryTitle, StoryDescription, ChapterLabel, Indicator, DetailTrack, PrimaryButton } from "../App.styles.js";
import Icon from "./Icon.jsx";

export default function JourneyStory({ chapter, chapterData, detail, go }) {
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
      {/* {detail && <DetailTrack aria-hidden="true"><span /></DetailTrack>} */}
      {/* {chapter === 0 && (
        <PrimaryButton onClick={() => go(.20)}>여정 시작하기 <Icon name="scroll" size={18} /></PrimaryButton>
      )} */}
      {/* {chapter === 4 && (
        <PrimaryButton onClick={() => go(0)}>다시 체험하기 <Icon name="replay" size={18} /></PrimaryButton>
      )} */}
    </Story>
  );
}
