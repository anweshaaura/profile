import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Anwesha Ghosh | Student Portfolio",
  description:
    "Premium personal portfolio for Anwesha Ghosh, a student, creative learner, and music enthusiast.",
  keywords: [
    "Anwesha Ghosh",
    "student portfolio",
    "creative learner",
    "music enthusiast",
    "portfolio website"
  ],
  authors: [{ name: "Anwesha Ghosh" }],
  creator: "Anwesha Ghosh",
  openGraph: {
    title: "Anwesha Ghosh | Student Portfolio",
    description:
      "A modern personal portfolio showcasing education, skills, projects, interests, and career goals.",
    type: "website",
    locale: "en_IN"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4FBFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A2540" }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
