import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Noto_Sans_Kannada,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { I18nProvider } from "@/components/I18nProvider";
import { COMPANY_INFO } from "@/data/site-content";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kannada",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.websiteUrl),
  title: "VAC Technologies — Software Development & Product Innovation",
  description:
    "Software development and product innovation company based in Karnataka, India. Cross-platform Flutter mobile apps, Python & AI engineering, and zero-to-one product architecture.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "VAC Technologies",
    "Software Development Karnataka India",
    "Flutter Mobile Development",
    "Python AI Engineering",
    "MVP Product Innovation",
  ],
  openGraph: {
    title: "VAC Technologies — Engineering Scalable Software & Intelligent Digital Products",
    description:
      "Agile Indian software engineering studio building cross-platform mobile apps, Python/AI systems, and original digital products.",
    url: COMPANY_INFO.websiteUrl,
    siteName: COMPANY_INFO.name,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} ${notoKannada.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){document.querySelector(\'meta[name="color-scheme"]\').content=s;}}catch(e){}',
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)] selection:bg-[#26E6D9]/25 selection:text-[var(--ink-primary)]">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
