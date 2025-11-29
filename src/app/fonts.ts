import localFont from "next/font/local";

export const objectivity = localFont({
  src: [
    {
      path: "../../public/fonts/objectivity/Objectivity-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/objectivity/Objectivity-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/objectivity/Objectivity-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-objectivity",
  display: "swap",
});

export const gothic = localFont({
  src: [
    {
      path: "../../public/fonts/gothic/YDGothic-140-Pro.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-gothic",
  display: "swap",
});

export const times = localFont({
  src: [
    {
        path: "../../public/fonts/times/times.ttf",
        weight: "400",
        style: "normal",
    },
  ],
  variable: "--font-times",
  display: "swap",
});