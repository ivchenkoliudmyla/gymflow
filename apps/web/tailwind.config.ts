import type { Config } from 'tailwindcss';
import {
  COLOR_SKY_500,
  COLOR_SKY_600,
  COLOR_SKY_700,
  COLOR_SKY_100,
  COLOR_SLATE_50,
  COLOR_SLATE_100,
  COLOR_SLATE_200,
  COLOR_SLATE_400,
  COLOR_SLATE_500,
  COLOR_SLATE_800,
  COLOR_WHITE,
  COLOR_RED_50,
  COLOR_RED_300,
  COLOR_RED_400,
  COLOR_RED_500,
  COLOR_PURPLE_100,
  COLOR_PURPLE_700,
} from './src/Resources/colors';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: COLOR_SKY_500,
          dark:    COLOR_SKY_600,
          darker:  COLOR_SKY_700,
          light:   COLOR_SKY_100,
        },
        surface:    COLOR_WHITE,
        background: COLOR_SLATE_50,
        muted:      COLOR_SLATE_100,
        border:     COLOR_SLATE_200,
        'text-primary':   COLOR_SLATE_800,
        'text-secondary': COLOR_SLATE_500,
        'text-muted':     COLOR_SLATE_400,
        role: {
          staff:  { bg: COLOR_PURPLE_100, text: COLOR_PURPLE_700 },
          member: { bg: COLOR_SKY_100,    text: COLOR_SKY_700    },
        },
        error: {
          DEFAULT: COLOR_RED_500,
          bg:      COLOR_RED_50,
          border:  COLOR_RED_300,
          light:   COLOR_RED_400,
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
