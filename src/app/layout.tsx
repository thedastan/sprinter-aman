import type { Metadata, Viewport } from "next";
import "@/styles/globals.scss";
import LayoutPage from "./provider";
import { SITE_NAME } from "@/constants/seo/seo.constants";
import Script from "next/script";
import { ADS_ID, GA_ID, SITE_URL } from "@/constants/analytics";
import { PHONE_NUMBER } from "@/constants/admin";

const DESCRIPTION =
  "Спринтер такси и грузоперевозки по Бишкеку, Кара-Балте, Сокулуку и Иссык-Кулю. Спринтер с гидробортом, переезды, сборка мебели. Без выходных с 8:00 до 22:00.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_NAME,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Спринтер Такси",
    locale: "ru_RU",
    type: "website",
  },
  robots: "index, follow",
};

export const viewport: Viewport = { themeColor: "#000000" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Спринтер Такси",
  url: SITE_URL,
  telephone: PHONE_NUMBER.split(" ").join(""),
  description: DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "Бишкек", addressCountry: "KG" },
  areaServed: ["Бишкек", "Кара-Балта", "Сокулук", "Иссык-Куль"],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "22:00",
  },
};

const gtagConfig = [GA_ID, ADS_ID]
  .filter(Boolean)
  .map((id) => `gtag('config', '${id}');`)
  .join("\n");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <head>
        <meta name="color-scheme" content="only light" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID || ADS_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              ${gtagConfig}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <LayoutPage>{children}</LayoutPage>
      </body>
    </html>
  );
}
