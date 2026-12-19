import type { Metadata } from "next";
import type { ReactNode } from "react";
import CustomCursor from "@/components/custom-cursor";
import MotionProvider from "@/components/motion-provider";
import PageTransition from "@/components/page-transition";
import Preloader from "@/components/preloader";
import ScrollProgress from "@/components/scroll-progress";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { CartProvider } from "@/components/cart-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "FetchBox — A little treat, a lot of love.",
  description:
    "Meet Chicken Strips and Chicken Cubes: freshly cooked and dehydrated, with no added preservatives.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Caveat:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <MotionProvider>
            <ScrollProgress />
            <Preloader />
            <CustomCursor />
            <SiteHeader />
            <PageTransition>{children}</PageTransition>
            <SiteFooter />
          </MotionProvider>
        </CartProvider>
      </body>
    </html>
  );
}
