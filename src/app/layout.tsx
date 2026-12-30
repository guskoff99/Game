import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/rubik/index.css";
import "@fontsource/rubik-wet-paint/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Мёртвая тропа — оборона от зомби",
  description:
    "Башенная оборона для ВКонтакте: зомби бегут по извилистой тропе, а вы ставите стрелы, пушки, метель, пулемёты и лазер. 36 уровней, монеты за каждого убитого зомби, прокачка оружия.",
  // Параметры запуска ВКонтакте лежат в адресе страницы — не отдаём его сторонним сайтам.
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#15101f",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
