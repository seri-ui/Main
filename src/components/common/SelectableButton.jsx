import React, { forwardRef } from "react";
import styled, { css } from "styled-components";
import { ButtonBase } from "./ButtonBase.styles.js";

const selectableSizes = {
  small: { height: 28, padding: 8, font: 12 },
  medium: { height: 36, padding: 12, font: 14 },
  large: { height: 40, padding: 16, font: 16 },
};

const ToggleButton = styled(ButtonBase)`
  ${({ $size }) => {
    const { height, padding, font } =
      selectableSizes[$size] ?? selectableSizes.medium;
    return css`
      min-block-size: ${height}px;
      padding-inline: ${padding}px;
      font-size: ${font}px;
    `;
  }}

  border-radius: ${({ $shape }) => ($shape === "pill" ? "999px" : "4px")};
  --button-fg: var(--color-text-primary, #18171c);
  --button-bg: var(--color-gray-100, #f5f5f5);
  --button-hover: var(--color-gray-200, #ededed);
  --button-disabled-border: var(--color-gray-200, #ededed);

  ${({ $variant }) =>
    $variant === "outline" &&
    css`
      --button-bg: var(--color-gray-0, #fff);
      --button-border: var(--color-text-disabled, #b3b3b3);
      --button-hover: var(--color-primary-50, #fff3e0);
      --button-disabled-border: var(--color-gray-300);
    `}

  &[aria-pressed="true"]:enabled {
    ${({ $variant }) =>
      $variant === "outline"
        ? css`
            --button-fg: var(--color-primary, #ff9400);
            --button-border: var(--color-primary, #ff9400);
          `
        : css`
            --button-fg: var(--color-text-white, #fff);
            --button-bg: var(--color-text-secondary, #404040);
            --button-hover: var(--color-text-tertiary, #666666);
          `}
  }
`;

export const SelectableButton = forwardRef(function SelectableButton(
  {
    children,
    label,
    checked = false,
    disabled = false,
    onCheckedChange,
    onClick,
    variant = "outline",
    size = "medium",
    shape = "round",
    ...props
  },
  ref,
) {
  return (
    <ToggleButton
      {...props}
      ref={ref}
      type="button"
      aria-pressed={checked}
      disabled={disabled}
      $variant={variant}
      $size={size}
      $shape={shape}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onCheckedChange?.(!checked);
      }}
    >
      {children ?? label}
    </ToggleButton>
  );
});
