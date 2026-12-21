import { css } from "styled-components";

const scrollbarSizes = { small: 4, medium: 8 };

export function scrollbarStyles(size = "small") {
  const thickness = scrollbarSizes[size] ?? scrollbarSizes.small;

  return css`
    --scrollbar-thumb: var(--color-text-tertiary);
    --scrollbar-track: var(--color-gray-100);

    &::-webkit-scrollbar {
      width: ${thickness}px;
      height: ${thickness}px;
    }

    &::-webkit-scrollbar-track,
    &::-webkit-scrollbar-thumb {
      border-radius: 999px;
    }

    &::-webkit-scrollbar-track {
      background: var(--scrollbar-track);
    }

    &::-webkit-scrollbar-thumb {
      background: var(--scrollbar-thumb);
    }

    @supports not selector(::-webkit-scrollbar) {
      scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
      scrollbar-width: thin;
    }
  `;
}
