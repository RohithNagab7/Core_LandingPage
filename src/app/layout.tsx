import type { Metadata } from "next";
import "./globals.css";
import brother1816 from "../config/Fonts"

export const metadata: Metadata = {
  title: "CORE",
  description: "Core Landing Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
     <body className={`${brother1816.variable} font-brother1816 bg-[#F7F7F7] antialiased`}>

        {children}
      </body>
    </html>
  );
}
