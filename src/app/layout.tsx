import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'Стоматология Атырау | Лучшие Клиники и Цены',
  description: 'Найдите лучшие стоматологические клиники в Атырау. Профессиональные услуги, доступные цены и отзывы довольных пациентов на 103.kz.',
  openGraph: {
    "title": "Стоматология Атырау | Лучшие Клиники и Цены",
    "description": "Найдите лучшие стоматологические клиники в Атырау. Профессиональные услуги, доступные цены и отзывы довольных пациентов на 103.kz.",
    "url": "https://www.103.kz/list/stomatologii/atyrau/",
    "siteName": "Стоматология Атырау",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/cute-smiling-european-redhead-girl-touching-cheeks-grinning-laughing-having-fun_176420-44164.jpg",
        "alt": "Современная стоматологическая клиника в Атырау"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Стоматология Атырау | Лучшие Клиники и Цены",
    "description": "Найдите лучшие стоматологические клиники в Атырау. Профессиональные услуги, доступные цены и отзывы довольных пациентов на 103.kz.",
    "images": [
      "http://img.b2bpic.net/free-photo/cute-smiling-european-redhead-girl-touching-cheeks-grinning-laughing-having-fun_176420-44164.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
