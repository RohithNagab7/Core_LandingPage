import localFont from "next/font/local"

const brother1816 = localFont({
    src: [
    {
      path: "../../public/fonts/Brother-1816-Light.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Brother-1816-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Brother-1816-Medium.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-brother",
  display: "swap",
});

export default brother1816;