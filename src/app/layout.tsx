import type { Metadata } from 'next';
import './globals.css';
import brother1816 from '../config/Fonts';
import SideBar from '@/components/layout/SideBar';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'CORE',
  description: 'Core Landing Page',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${brother1816.variable} font-brother1816 bg-[#F7F7F7] antialiased h-dvh max-w-screen`}
      >
        <div className="flex justify-center items-start p-1 md:p-4 gap-2 md:gap-4 w-full h-full">
          <SideBar />

          <div className="flex flex-col gap-4 transition-all duration-400 ease-in-out w-full max-w-[85%] md:max-w-full h-full">
            <Header />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
