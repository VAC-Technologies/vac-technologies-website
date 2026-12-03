import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata: Metadata = {
  title: "VAC Technologies — Software Development & Product Innovation",
  description:
    "Software development and product innovation company based in Karnataka, India. Cross-platform Flutter mobile apps, Python & AI engineering, and zero-to-one product architecture.",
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
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0F172A] selection:bg-[#26E6D9]/25 selection:text-[#051428]">
        {children}
      </body>
    </html>
  );
}
