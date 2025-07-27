/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        titleGray: "#DBD9D9",
        avenirBige: "#D7BD96",
        presenceGreen: "#71BD78",
        absenceRed: "#CB7A7A",
        mainBlack: "#000000",
        smallTextGray: "#929292",
        eventred: "#5E3C06",
        medieumTextBlack: "#383838",
        bigTitleGray: "#868686",
        mainGolden: "#BA8B00",
        white: "#fff"
      },
      fontFamily: {
        mainFont: ["Jura-Bold"],
        JuraLight: ["Jura-Light"],
        pthin: ["Poppins-Thin", "sans-serif"],
        pextralight: ["Poppins-ExtraLight", "sans-serif"],
        plight: ["Poppins-Light", "sans-serif"],
        pregular: ["Poppins-Regular", "sans-serif"],
        pmedium: ["Poppins-Medium", "sans-serif"],
        psemibold: ["Poppins-SemiBold", "sans-serif"],
        pbold: ["Poppins-Bold", "sans-serif"],
        pextrabold: ["Poppins-ExtraBold", "sans-serif"],
        pblack: ["Poppins-Black", "sans-serif"],
      },
    },
  },
  plugins: [],
};
