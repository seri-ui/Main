import React from "react";
import { INTRO_SECONDS } from "../data/mediaConfig.js";
import { Experience, Film, Poster, FilmCanvas, FilmVideo, Grade, ShadowOverlay } from "../App.styles.js";

export default function CinematicFilm({ filmRef, canvasRef, videoRef, detailVideoRef, intro, detail }) {
  return (
    <Experience>
      <Film ref={filmRef} aria-label="휴대폰에서 시작하는 차량의 점검, 촬영, 선적, 출항 여정">
        <Poster
          src={INTRO_SECONDS ? "./images/intro-poster.webp?v=2" : "./images/arrival.webp"}
          fetchPriority="high" alt="" draggable={false}
        />
        <FilmCanvas ref={canvasRef} aria-hidden="true" />
        <FilmVideo ref={videoRef} preload="none" muted playsInline
          disablePictureInPicture aria-hidden="true" />
        <FilmVideo ref={detailVideoRef} preload="none" muted playsInline
          disablePictureInPicture aria-hidden="true" data-quality="closeup" />
      </Film>
      <Grade $intro={intro} $side="left" $active={detail?.side !== "right"} />
      <Grade $intro={intro} $side="right" $active={detail?.side === "right"} />
      <ShadowOverlay />
    </Experience>
  );
}
