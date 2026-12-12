import type { Metadata } from "next";
import "@/styles/globals.scss";
import LayoutPage from "./provider";
import { SITE_NAME } from "@/constants/seo/seo.constants";
import Script from "next/script";

const DESCRIPTION =
  "Спринтер такси и грузоперевозки по Бишкеку. Быстро, аккуратно и без выходных.";

export const metadata: Metadata = {
  title: SITE_NAME,
  description: DESCRIPTION,
  themeColor: "#ffffff",
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-FT4V71V5R5"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FT4V71V5R5');
            `,
          }}
        />
      </head>
      <body>
        <LayoutPage>{children}</LayoutPage>
      </body>
    </html>
  );
}
