/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "tertiary-fixed-dim": "#bcc2ff",
        "on-tertiary-container": "#94a0ff",
        "on-error-container": "#93000a",
        "outline": "#8e706c",
        "tertiary-container": "#0021b9",
        "on-surface-variant": "#5a413d",
        "on-secondary": "#ffffff",
        "on-background": "#261816",
        "on-secondary-fixed": "#241a00",
        "on-primary-container": "#ff8371",
        "inverse-surface": "#3d2d2a",
        "secondary": "#735c00",
        "surface": "#fff8f6",
        "secondary-container": "#fed65b",
        "on-error": "#ffffff",
        "tertiary": "#00137f",
        "tertiary-fixed": "#dfe0ff",
        "on-tertiary-fixed-variant": "#1830c2",
        "error": "#ba1a1a",
        "secondary-fixed-dim": "#e9c349",
        "on-primary-fixed": "#410000",
        "on-primary-fixed-variant": "#8f0f07",
        "primary-container": "#800000",
        "surface-dim": "#eed4d0",
        "outline-variant": "#e2bfb9",
        "surface-container-lowest": "#ffffff",
        "error-container": "#ffdad6",
        "inverse-on-surface": "#ffedea",
        "on-secondary-fixed-variant": "#574500",
        "on-tertiary": "#ffffff",
        "surface-container-low": "#fff0ee",
        "surface-container-high": "#fde2de",
        "secondary-fixed": "#ffe088",
        "surface-bright": "#fff8f6",
        "primary-fixed-dim": "#ffb4a8",
        "surface-variant": "#f7ddd8",
        "inverse-primary": "#ffb4a8",
        "background": "#fff8f6",
        "surface-container": "#ffe9e6",
        "primary-fixed": "#ffdad4",
        "on-primary": "#ffffff",
        "on-surface": "#261816",
        "on-tertiary-fixed": "#000c61",
        "surface-tint": "#b22b1d",
        "primary": "#570000",
        "on-secondary-container": "#745c00",
        "surface-container-highest": "#f7ddd8"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "stack-md": "32px",
        "gutter": "24px",
        "section-padding": "80px",
        "container-max": "1280px",
        "unit": "8px",
        "stack-sm": "16px"
      },
      fontFamily: {
        "display-lg": ["Noto Serif"],
        "body-md": ["Inter"],
        "body-lg": ["Inter"],
        "label-sm": ["Inter"],
        "label-md": ["Inter"],
        "headline-md": ["Noto Serif"],
        "headline-lg": ["Noto Serif"]
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.08em", fontWeight: "500" }],
        "label-md": ["14px", { lineHeight: "20px", letterSpacing: "0.05em", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "400" }],
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "400" }]
      }
    }
  },
  plugins: [],
}
