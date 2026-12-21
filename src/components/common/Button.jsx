import React, { forwardRef } from "react";
import styled, { css } from "styled-components";
import Icon from "./Icon.jsx";
import { ButtonBase } from "./ButtonBase.styles.js";

const sizes = {
  xsmall: { height: "auto", padding: 8, blockPadding: 8, font: 12, icon: 12 },
  small: { height: "36px", padding: 12, blockPadding: 0, font: 12, icon: 14 },
  medium: { height: "44px", padding: 16, blockPadding: 0, font: 14, icon: 16 },
  large: { height: "52px", padding: 20, blockPadding: 0, font: 16, icon: 18 },
};

const tones = {
  primary: css`
    --button-ink: var(--color-primary, #ff9400);
    --button-fill-hover: var(--color-primary-hover, #ff7a00);
    --button-fill-pressed: var(--color-primary-pressed, #f56b00);
    --button-soft: var(--color-primary-50, #fff3e0);
    --button-soft-hover: var(--color-primary-100, #ffdfb1);
    --button-soft-pressed: var(--color-primary-200);
    --button-outline-hover: var(--button-soft);
    --button-outline-pressed: var(--button-soft-hover);
  `,
  secondary: css`
    --button-ink: var(--color-secondary, #183b56);
    --button-fill-hover: var(--color-secondary-hover);
    --button-fill-pressed: var(--color-secondary-pressed);
    --button-soft: var(--color-secondary-50, #eef2f5);
    --button-soft-hover: var(--color-secondary-100);
    --button-soft-pressed: var(--color-secondary-200);
    --button-outline-hover: var(--button-soft);
    --button-outline-pressed: var(--button-soft-hover);
    --button-text: var(--button-ink);
  `,
  neutral: css`
    --button-ink: var(--color-text-primary, #18171c);
    --button-fill-hover: var(--color-text-secondary, #404040);
    --button-fill-pressed: var(--color-text-tertiary, #666666);
    --button-soft: var(--color-gray-100, #f5f5f5);
    --button-soft-hover: var(--color-gray-200, #ededed);
    --button-soft-pressed: var(--color-gray-300);
    --button-outline-hover: var(--color-gray-50, #fafafa);
    --button-outline-pressed: var(--button-soft);
  `,
  inverse: css`
    --button-ink: var(--color-text-white, #fff);
    --button-on-fill: var(--color-text-primary, #18171c);
    --button-fill-hover: var(--color-gray-50, #fafafa);
    --button-fill-pressed: var(--color-gray-100, #f5f5f5);
    --button-soft: rgb(255 255 255 / 12%);
    --button-soft-hover: rgb(255 255 255 / 20%);
    --button-soft-pressed: rgb(255 255 255 / 28%);
    --button-outline-fg: var(--button-ink);
    --button-outline-bg: transparent;
    --button-outline-hover: transparent;
    --button-outline-pressed: transparent;
    --button-text: var(--button-ink);
    --button-text-hover: var(--color-gray-100, #f5f5f5);
    --button-text-pressed: var(--color-gray-200, #ededed);
    --button-disabled-clear: rgb(255 255 255 / 50%);
  `,
};

const variants = {
  fill: css`
    --button-fg: var(--button-on-fill, var(--color-text-white, #fff));
    --button-bg: var(--button-ink);
    --button-hover: var(--button-fill-hover);
    --button-pressed: var(--button-fill-pressed);
  `,
  tonal: css`
    --button-fg: var(--button-ink);
    --button-bg: var(--button-soft);
    --button-hover: var(--button-soft-hover);
    --button-pressed: var(--button-soft-pressed);
  `,
  outline: css`
    --button-fg: var(--button-outline-fg, var(--button-ink));
    --button-border: var(--button-ink);
    --button-bg: var(--button-outline-bg, var(--color-gray-0, #fff));
    --button-hover: var(--button-outline-hover, var(--button-soft-hover));
    --button-pressed: var(--button-outline-pressed, var(--button-soft-pressed));
  `,
  text: css`
    --button-fg: var(--button-text, var(--color-text-tertiary, #666666));
    --button-hover-fg: var(--button-text-hover, var(--color-text-secondary, #404040));
    --button-pressed-fg: var(--button-text-pressed, var(--color-text-primary, #18171c));
    --button-disabled-bg: transparent;
    --button-disabled-fg: var(--button-disabled-clear, var(--color-text-disabled, #b3b3b3));
  `,
};

const ActionButton = styled(ButtonBase)`
  --button-bg: transparent;
  ${({ $tone }) => tones[$tone] ?? tones.primary}
  ${({ $variant }) => variants[$variant] ?? variants.fill}

  ${({ $tone, $variant }) =>
    $tone === "inverse" &&
    css`
      --button-focus: var(--button-ink);
      ${$variant === "outline" &&
      css`
        --button-disabled-bg: transparent;
        --button-disabled-fg: var(--button-disabled-clear);
        --button-disabled-border: var(--button-disabled-clear);
      `}
    `}

  ${({ $size, $variant }) => {
    const { height, padding, blockPadding, font, icon } = sizes[$size] ?? sizes.medium;
    const isText = $variant === "text";
    return css`
      min-block-size: ${height};
      padding-inline: ${isText ? 0 : padding}px;
      padding-block: ${isText ? 0 : blockPadding}px;
      font-size: ${font}px;
      --button-icon-size: ${icon}px;
    `;
  }}

  inline-size: ${({ $width, $fixedWidth }) => {
    if ($width === "fill") return "100%";
    if ($width === "fixed") {
      return typeof $fixedWidth === "number" ? `${$fixedWidth}px` : $fixedWidth;
    }
    return "fit-content";
  }};

  ${({ $showBackground, $variant }) =>
    !$showBackground &&
    css`
      --button-bg: transparent;
      --button-hover: transparent;
      --button-pressed: transparent;
      --button-disabled-bg: transparent;

      ${$variant !== "text" &&
      css`
        --button-fg: var(--button-ink);
        --button-hover-fg: var(--button-fill-hover);
        --button-pressed-fg: var(--button-fill-pressed);
      `}
    `}
`;

const IconSlot = styled.span`
  display: inline-flex;
  flex: none;
  align-items: center;

  & > svg {
    width: var(--button-icon-size);
    height: var(--button-icon-size);
  }
`;

export const Button = forwardRef(function Button(
  {
    children,
    label,
    variant = "fill",
    tone = "primary",
    size = "medium",
    width = "hug",
    fixedWidth = 160,
    leadingIcon,
    showLeadingIcon = Boolean(leadingIcon),
    trailingIcon,
    showTrailingIcon = Boolean(trailingIcon),
    showBackground = true,
    href,
    disabled = false,
    type = "button",
    ...props
  },
  ref,
) {
  const isLink = Boolean(href) && !disabled;

  return (
    <ActionButton
      {...props}
      ref={ref}
      as={isLink ? "a" : "button"}
      href={isLink ? href : undefined}
      type={isLink ? undefined : type}
      disabled={isLink ? undefined : disabled}
      $variant={variant}
      $tone={tone}
      $size={size}
      $width={width}
      $fixedWidth={fixedWidth}
      $showBackground={showBackground}
    >
      {showLeadingIcon && leadingIcon && (
        <IconSlot aria-hidden="true">{leadingIcon}</IconSlot>
      )}
      {children ?? label}
      {showTrailingIcon && (
        <IconSlot aria-hidden="true">{trailingIcon ?? <Icon name="button-arrow" size={16} />}</IconSlot>
      )}
    </ActionButton>
  );
});
