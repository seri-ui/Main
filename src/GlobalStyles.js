import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  @font-face {
    font-family: "Noto Sans";
    src: url("${import.meta.env.BASE_URL}fonts/NotoSans.woff2") format("woff2");
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
  }
  @font-face {
    font-family: "Noto Sans KR";
    src: url("${import.meta.env.BASE_URL}fonts/NotoSansKR.woff2") format("woff2");
    font-style: normal;
    font-weight: 100 900;
    font-display: swap;
  }
  :root {
    font-family: "Noto Sans", "Noto Sans KR", sans-serif;
    background: #101714;
    color: var(--color-text-white);
    font-synthesis: none;
    --muted: #d6dbd9;
  }
  * { box-sizing: border-box; }
  html, body, #root { padding: 0; margin: 0; width: 100%; min-height: 100%; }
  html { scrollbar-width: none; }
  body { overscroll-behavior-y: none; }
  body::-webkit-scrollbar { display: none; }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
  }
  button:focus-visible { outline: 2px solid var(--color-secondary-200); outline-offset: 5px; }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: .001s !important;
      transition-duration: .001s !important;
    }
  }
`;
