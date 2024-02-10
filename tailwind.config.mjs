/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,md,mdx,ts,tsx}"],
  theme: {
    screens: {
      xsm: "400px",
      sm: "560px",
      md: "640px",
      lg: "880px",
      xl: "1200px",
      xxl: "1320px",
      ultra: "1500px",
    },
    fontFamily: {
      sans: ["DM Sans", "sans-serif"],
    },
    extend: {
      borderWidth: {
        1: "1px" /** 1px */,
      },
      colors: {
        /** Navigation, Hex: #000000 */
        black: "rgb(0, 0, 0, <alpha-value>)",
        /** Text, background. Hex: #FFFFFF */
        white: "rgb(255, 255, 255, <alpha-value>)",
        gray: {
          /** Input background. Hex: #F2F2F2 */
          50: "rgb(242, 242, 242, <alpha-value>)",
          /** Border. Hex: #F0F0F0 */
          100: "rgb(240, 240, 240, <alpha-value>)",
          /** Date on posts. Hex: #B3B4BD */
          200: "rgb(179, 180, 189, <alpha-value>)",
          /** Text light. Hex: #878892 */
          300: "rgb(135, 136, 146, <alpha-value>)",
          /** Selection color, tag background. Hex: #5c5c5c */
          400: "rgb(92, 92, 92, <alpha-value>)",
          /** Text dark. Hex: #343434 */
          500: "rgb(52, 52, 52, <alpha-value>)",
        },
        green: {
          /** Background light. Hex: #EBF5F3 */
          100: "rgb(235, 245, 243, <alpha-value>)",
          /** Gradient background ligth. Hex: #56DC8C */
          200: "rgb(86, 220, 140, <alpha-value>)",
          300: "rgb(86, 210, 164, <alpha-value>)" /** #52D2A4 */,
          /** Main (titles, accent). Hex: #2BB49B */
          400: "rgb(44, 181, 156, <alpha-value>)",
          /** Gradient background dark. Hex: #17BB8E */
          500: "rgb(23, 187, 142, <alpha-value>)",
          /** Icon (eg. envelop fron email input). Hex: #1A6E5E */
          600: "rgb(26, 110, 94, <alpha-value>)",
        },
        orange: {
          /** Background. Hex: #FFEEE1 */
          100: "rgb(255, 238, 225, <alpha-value>)",
          /** Text, button. Hex: #FF9A18 */
          200: "rgb(255, 154, 24, <alpha-value>)",
          /** Email signup btn. Hex: #F09A28 */
          300: "rgb(240, 154, 40, <alpha-value>)",
        },
        pink: {
          /** Mareque background. Hex: #FFC2B5 */
          100: "rgb(255, 194, 181, <alpha-value>)",
        },
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            picture: {
              marginTop: "0 !important",
            },
            ".accent": {
              color: "#2BB49B",
            },
          },
        },
      }),
    },
    fontSize: {
      // 1rem = 16px
      /** 40px - 64px / 77px high / bold */
      mega: [
        "clamp(2.5rem, 1rem + 4vw, 4rem)",
        { lineHeight: "4.8rem", fontWeight: "700" },
      ],
      /** 56px size / 62px high / bold */
      h1: ["3.5rem", { lineHeight: "3.875rem", fontWeight: "700" }],
      /** 40px size / 48px high / bold */
      h2: ["2.5rem", { lineHeight: "3rem", fontWeight: "700" }],
      /** 32px size / 36px high / bold */
      h3: ["2rem", { lineHeight: "2.25rem", fontWeight: "700" }],
      /** 28px size / 36px high / bold */
      h4: ["1.75rem", { lineHeight: "2.25rem", fontWeight: "700" }],
      /** 24px size / 32px high / bold */
      h5: ["1.5rem", { lineHeight: "2rem", fontWeight: "700" }],
      /** 16px size / 20px high / bold */
      h6: ["1rem", { lineHeight: "1.25rem", fontWeight: "700" }],

      /** 30px size / 34px high / normal */
      "body-2xl": ["1.875rem", { lineHeight: "2.125rem" }],
      /** 28px size / 36px high / normal */
      "body-xl": ["1.75rem", { lineHeight: "2.25rem" }],
      /** 24px size / 32px high / normal */
      "body-lg": ["1.5rem", { lineHeight: "2rem" }],
      /** 20px size / 28px high / normal */
      "body-md": ["1.25rem", { lineHeight: "1.75rem" }],
      /** 16px size / 20px high / normal */
      "body-sm": ["1rem", { lineHeight: "1.25rem" }],
      /** 14px size / 18px high / normal */
      "body-xs": ["0.875rem", { lineHeight: "1.125rem" }],
      /** 12px size / 16px high / normal */
      "body-2xs": ["0.75rem", { lineHeight: "1rem" }],

      /** 18px size / 24px high / bold */
      caption: ["1.125rem", { lineHeight: "1.5rem", fontWeight: "500" }],
      /** 12px size / 16px high / bold */
      button: ["0.75rem", { lineHeight: "1rem", fontWeight: "700" }],
    },
  },
  plugins: [require("@tailwindcss/typography")],
  safelist: ["mb-3"],
};
