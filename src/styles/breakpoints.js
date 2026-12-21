export const breakpoints = Object.freeze({
  smallMobile: 400,
  mobile: 700,
  compactMedia: 850,
  compactHeader: 860,
});

const headerTop = 64;
const wideNavigation = 80;
const compactNavigation = 58;

export const headerHeights = Object.freeze({
  top: headerTop,
  wideNavigation,
  compactNavigation,
  wide: headerTop + wideNavigation,
  compact: headerTop + compactNavigation,
});

export const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export const media = Object.freeze({
  smallMobile: `@media (max-width: ${breakpoints.smallMobile}px)`,
  mobile: `@media (max-width: ${breakpoints.mobile}px)`,
  compactHeader: `@media (max-width: ${breakpoints.compactHeader}px)`,
  wideHeader: `@media (min-width: ${breakpoints.compactHeader + 1}px)`,
  reducedMotion: `@media ${reducedMotionQuery}`,
});
