import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0e1113",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Rahul Sheelam — Data Analyst Portfolio",
  description:
    "Entry-level Data Analyst and Computer Science Engineering graduate (2026). Skilled in Power BI, Microsoft Excel, MySQL, Python, and Computer Vision (YOLOv10, OpenCV).",
  keywords: [
    "Rahul Sheelam",
    "Data Analyst",
    "Power BI Portfolio",
    "SQL MySQL",
    "Python",
    "Microsoft Excel",
    "YOLOv10",
    "OpenCV",
    "Entry-Level Data Analyst",
    "Telangana",
  ],
  authors: [{ name: "Rahul Sheelam" }],
  openGraph: {
    title: "Rahul Sheelam — Data Analyst Portfolio",
    description:
      "Interactive portfolio featuring a two-page Power BI sales & customer analytics showcase, YOLOv10 drone object detection, and data validation work.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Sheelam — Data Analyst Portfolio",
    description:
      "Power BI, Excel, MySQL, Python & Computer Vision portfolio for Rahul Sheelam (B.Tech CSE 2026).",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
