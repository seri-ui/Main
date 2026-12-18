import React, { forwardRef } from "react";
import styled, { css } from "styled-components";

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

const ButtonBase = styled.button`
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

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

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

const Icon = styled.span`
  display: inline-flex;
  flex: none;
  align-items: center;

  & > svg {
    width: var(--button-icon-size);
    height: var(--button-icon-size);
  }
`;

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 12L10 8L6 4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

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
        <Icon aria-hidden="true">{leadingIcon}</Icon>
      )}
      {children ?? label}
      {showTrailingIcon && (
        <Icon aria-hidden="true">{trailingIcon ?? <ArrowRightIcon />}</Icon>
      )}
    </ActionButton>
  );
});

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
