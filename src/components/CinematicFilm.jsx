import React from "react";
import { mediaAssets } from "../data/mediaConfig.js";
import { Experience, Film, MediaSurface, Poster, FilmCanvas, FilmVideo, Grade, ShadowOverlay } from "./CinematicFilm.styles.js";

function CinematicFilm({ filmRef, canvasRef, videoRef, intro, detailSide }) {
  return (
    <Experience>
      <Film ref={filmRef} aria-label="휴대폰에서 시작하는 차량의 점검, 촬영, 선적, 출항 여정">
        <MediaSurface>
          <Poster
            src={mediaAssets.poster}
            fetchPriority="high" alt="" draggable={false}
          />
          <FilmCanvas ref={canvasRef} aria-hidden="true" />
          <FilmVideo ref={videoRef} preload="none" muted playsInline
            disablePictureInPicture aria-hidden="true" />
        </MediaSurface>
      </Film>
      <Grade $intro={intro} $side="left" $active={detailSide !== "right"} />
      <Grade $intro={intro} $side="right" $active={detailSide === "right"} />
      <ShadowOverlay />
    </Experience>
  );
}

export default React.memo(CinematicFilm);
