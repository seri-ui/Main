import styled from "styled-components";
import { media, headerHeights } from "../styles/breakpoints.js";
import { scrollbarStyles } from "../styles/scrollbar.js";

export const StyledHeader = styled.header`
  &,
  .site-header__navigation {
    --header-border-color: var(--color-gray-200);

    box-sizing: border-box;
    width: 100%;
    background: var(--color-gray-0);
    color: var(--color-text-tertiary);
  }

  & {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 20;
  }

  .site-header__navigation {
    --header-nav-height: ${headerHeights.wideNavigation}px;

    position: relative;
    z-index: 19;
    box-shadow: 0 4px 15px -5px
      color-mix(in srgb, var(--color-text-disabled) 25%, transparent);
  }

  .site-header__inner {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    max-width: 1488px;
    margin-inline: auto;
    padding-inline: 24px;
  }

  .site-header__top {
    height: ${headerHeights.top}px;
  }

  .site-header__nav-row {
    height: var(--header-nav-height);
  }

  .site-header__logo img {
    display: block;
    width: 145px;
    height: 28px;
    object-fit: contain;
  }

  & a,
  .site-header__navigation a {
    color: inherit;
    text-decoration: none;
  }

  & button,
  .site-header__navigation button,
  & summary,
  .site-header__navigation summary {
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  & summary,
  .site-header__navigation summary {
    display: flex;
    align-items: center;
    gap: 4px;
    list-style: none;
  }

  & summary::-webkit-details-marker,
  .site-header__navigation summary::-webkit-details-marker {
    display: none;
  }

  .site-header__utilities {
    display: flex;
    align-items: center;
    font-size: 14px;
    white-space: nowrap;
  }

  .site-header__utilities > * + * {
    margin-inline-start: 20px;
    padding-inline-start: 20px;
    border-inline-start: 1px solid var(--header-border-color);
  }

  .site-header__utilities > button,
  .site-header__utilities > a {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .site-header__menu > .site-header__menu-toggle {
    display: none;
  }

  .site-header__menu::details-content {
    content-visibility: visible;
  }

  .site-header__links,
  .site-header__dropdown,
  .site-header__sub-links {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .site-header__links {
    display: flex;
    align-items: center;
    gap: clamp(16px, 2.3vw, 32px);
    font-size: 16px;
    font-weight: 500;
    white-space: nowrap;
  }

  .site-header__links > li,
  .site-header__language {
    position: relative;
  }

  .site-header__links > li > a,
  .site-header__dropdown a {
    display: flex;
    align-items: center;
  }

  .site-header__links > li > a,
  .site-header__links > li > details > summary {
    min-height: var(--header-nav-height);
  }

  .site-header__links > li > details > summary > svg {
    display: none;
  }

  .site-header__links a:hover,
  .site-header__links summary:hover,
  .site-header__utilities a:hover {
    color: var(--color-text-primary);
  }

  .site-header__dropdown {
    position: absolute;
    inset-block-start: 100%;
    inset-inline-start: 0;
    min-width: 160px;
    padding: 8px;
    border: 1px solid var(--header-border-color);
    border-radius: 6px;
    background: var(--color-gray-0);
    box-shadow: 0 8px 24px
      color-mix(in srgb, var(--color-text-primary) 8%, transparent);
    color: var(--color-text-primary);
    font-size: 14px;
    font-weight: 400;
  }

  .site-header__language .site-header__dropdown {
    inset-inline-start: auto;
    inset-inline-end: 0;
  }

  .site-header__dropdown a,
  .site-header__dropdown summary {
    padding: 8px;
    border-radius: 4px;
  }

  .site-header__dropdown a:hover,
  .site-header__dropdown summary:hover {
    background: var(--color-gray-50);
  }

  .site-header__sub-links {
    padding-inline-start: 12px;
  }

  .site-header__navigation .site-header__shipment {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 6px;
    min-height: 44px;
    padding-inline: 20px;
    border-radius: 28px;
    background: var(--color-text-primary);
    color: var(--color-text-white);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
  }

  .site-header__shipment:disabled {
    cursor: default;
  }

  ${media.wideHeader} {
    .site-header__menu > .site-header__links {
      display: flex;
    }
  }

  ${media.compactHeader} {
    .site-header__navigation {
      --header-nav-height: ${headerHeights.compactNavigation}px;
    }

    .site-header__inner {
      padding-inline: 16px;
    }

    .site-header__utilities > * + * {
      margin-inline-start: 12px;
      padding-inline-start: 12px;
    }

    .site-header__utilities > button {
      display: none;
    }

    .site-header__utilities > :nth-child(3) {
      margin-inline-start: 0;
      padding-inline-start: 0;
      border: 0;
    }

    .site-header__menu > .site-header__menu-toggle {
      display: flex;
      min-height: 44px;
    }

    .site-header__menu:not([open]) > .site-header__links {
      display: none;
    }

    .site-header__links {
      position: absolute;
      inset: 100% 0 auto;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      max-height: 65dvh;
      overflow: auto;
      ${scrollbarStyles("small")}
      padding: 8px 16px;
      background: var(--color-gray-0);
      box-shadow: 0 8px 24px
        color-mix(in srgb, var(--color-text-primary) 8%, transparent);
    }

    .site-header__links > li > a,
    .site-header__links > li > details > summary {
      min-height: 44px;
    }

    .site-header__links > li > details > summary > svg {
      display: block;
    }

    .site-header__links .site-header__dropdown {
      position: static;
      margin-block-end: 8px;
      box-shadow: none;
    }
  }

  ${media.smallMobile} {
    .site-header__logo img {
      width: 112px;
      height: auto;
    }

    .site-header__utilities {
      font-size: 12px;
    }
  }
`;
