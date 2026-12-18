import { createGlobalStyle } from "styled-components";

export const ColorStyles = createGlobalStyle`
  :root {
    --color-gray-0: #FFFFFF;
    --color-gray-50: #FAFAFA;
    --color-gray-100: #F5F5F5;
    --color-gray-200: #EDEDED;
    --color-gray-300: #D9D9D9;
    --color-gray-400: #B3B3B3;
    --color-gray-500: #8C8C8C;
    --color-gray-600: #666666;
    --color-gray-700: #404040;
    --color-gray-800: #2A2A2A;
    --color-gray-900: #18171C;

    --color-primary-50: #FFF3E0;
    --color-primary-100: #FFDFB1;
    --color-primary-200: #FFCA7F;
    --color-primary-300: #FFB54C;
    --color-primary-400: #FFA425;
    --color-primary-500: #FF9400;
    --color-primary-600: #FB8901;
    --color-primary-700: #F57902;
    --color-primary-800: #EF6902;
    --color-primary-900: #E64E03;

    --color-secondary-25: #F9FAFC;
    --color-secondary-50: #EEF2F5;
    --color-secondary-100: #D5DCE1;
    --color-secondary-200: #B5C0C9;
    --color-secondary-300: #7F92A1;
    --color-secondary-400: #4F7592;
    --color-secondary-500: #2E597A;
    --color-secondary-600: #214A69;
    --color-secondary-700: #183B56;
    --color-secondary-800: #122C40;
    --color-secondary-900: #0C1E2B;

    --color-success-100: #EAF6EC;
    --color-success-500: #228738;

    --color-error-100: #FDEFEC;
    --color-error-500: #DE3412;

    --color-warning-100: #FFF3DB;
    --color-warning-500: #9E6A00;

    --color-info-100: #E7F4FE;
    --color-info-500: #0B78CB;

    --color-primary: var(--color-primary-500);
    --color-primary-hover: var(--color-primary-700);
    --color-primary-pressed: var(--color-primary-800);
    --color-secondary: var(--color-secondary-700);
    --color-secondary-hover: var(--color-secondary-800);
    --color-secondary-pressed: var(--color-secondary-900);
    --color-success: var(--color-success-500);
    --color-error: var(--color-error-500);
    --color-warning: var(--color-warning-500);
    --color-info: var(--color-info-500);
    --color-text-primary: var(--color-gray-900);
    --color-text-secondary: var(--color-gray-700);
    --color-text-tertiary: var(--color-gray-600);
    --color-text-disabled: var(--color-gray-400);
    --color-text-white: var(--color-gray-0);
    --color-text-brand: var(--color-primary-500);
    --color-text-brand-secondary: var(--color-secondary-700);

    --color-overlay-dark: #161A20;
    --color-overlay-dark-92: rgba(22, 26, 32, 0.92);
    --color-overlay-dark-90: rgba(22, 26, 32, 0.9);
    --color-overlay-dark-80: rgba(22, 26, 32, 0.8);
    --color-overlay-dark-60: rgba(22, 26, 32, 0.6);
    --color-overlay-dark-40: rgba(22, 26, 32, 0.4);
    --color-overlay-dark-20: rgba(22, 26, 32, 0.2);
    --color-overlay-dark-10: rgba(22, 26, 32, 0.1);

    --color-overlay-white-92: rgba(255, 255, 255, 0.92);
    --color-overlay-white-90: rgba(255, 255, 255, 0.9);
    --color-overlay-white-80: rgba(255, 255, 255, 0.8);
    --color-overlay-white-60: rgba(255, 255, 255, 0.6);
    --color-overlay-white-40: rgba(255, 255, 255, 0.4);
    --color-overlay-white-20: rgba(255, 255, 255, 0.2);
    --color-overlay-white-10: rgba(255, 255, 255, 0.1);
    --color-overlay-white-0: rgba(255, 255, 255, 0);
  }
`;
