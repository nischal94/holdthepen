import localFont from "next/font/local";

// The font files are in the repo, so a build never downloads them. Sources and
// licences are in README.md. next/font needs literal options, so the character
// range is repeated instead of shared: it keeps characters outside the Latin
// file, such as arrows, on the fallback font.

export const sans = localFont({
  src: [
    { path: "./ibm-plex-sans-latin.woff2", weight: "400", style: "normal" },
    { path: "./ibm-plex-sans-latin.woff2", weight: "500", style: "normal" },
    { path: "./ibm-plex-sans-latin.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans-face",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const serif = localFont({
  src: [
    { path: "./source-serif-4-latin.woff2", weight: "500", style: "normal" },
    { path: "./source-serif-4-latin.woff2", weight: "600", style: "normal" },
    { path: "./source-serif-4-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-serif-face",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});
