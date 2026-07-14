/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  brand: "#F97316",

  light: {
    text: "#111827",
    textSecondary: "#6B7280",

    background: "#FAFAFA",
    backgroundElement: "#F3F4F6",
    backgroundSelected: "#FFE7D6",

    primary: "#F97316",
    primaryPressed: "#EA580C",
    primaryContainer: "#FFF1E8",
    onPrimary: "#FFFFFF",
  },

  dark: {
    text: "#F9FAFB",
    textSecondary: "#9CA3AF",

    background: "#0F1115",
    backgroundElement: "#1A1D21",
    backgroundSelected: "#3A2413",

    primary: "#F97316",
    primaryPressed: "#FB923C",
    primaryContainer: "#4A2B15",
    onPrimary: "#FFFFFF",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
