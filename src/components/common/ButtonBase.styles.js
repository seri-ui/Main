import styled from "styled-components";
import { media } from "../../styles/breakpoints.js";

export const ButtonBase = styled.button`
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-inline-size: 100%;
  margin: 0;
  padding-block: 0;
  border: 1px solid var(--button-border, transparent);
  border-radius: 4px;
  background-color: var(--button-bg, transparent);
  color: var(--button-fg);
  font: inherit;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 150ms ease-out,
    color 150ms ease-out,
    border-color 150ms ease-out;

  @media (hover: hover) {
    &:is(:enabled, a[href]):hover {
      background-color: var(--button-hover, var(--button-bg, transparent));
      color: var(--button-hover-fg, var(--button-fg));
    }
  }

  &:is(:enabled, a[href]):active {
    background-color: var(--button-pressed, var(--button-bg, transparent));
    color: var(--button-pressed-fg, var(--button-fg));
  }

  &:focus-visible {
    outline: 2px solid var(--button-focus, var(--color-secondary, #183b56));
    outline-offset: 3px;
  }

  &:disabled {
    color: var(--button-disabled-fg, var(--color-text-disabled, #b3b3b3));
    background-color: var(--button-disabled-bg, var(--color-gray-200, #ededed));
    border-color: var(--button-disabled-border, transparent);
    cursor: not-allowed;
  }

  ${media.reducedMotion} {
    transition: none;
  }
`;
