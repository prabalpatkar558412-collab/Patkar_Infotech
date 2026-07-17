import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://patkarinfotech.com"),

  title: {
    default: "Patkar Infotech | Software Development Company",
    template: "%s | Patkar Infotech",
  },

  description:
    "Patkar Infotech provides professional website development, mobile app development, e-commerce solutions and custom software services.",

  keywords: [
    "Patkar Infotech",
    "software development company",
    "website development",
    "mobile app development",
    "e-commerce development",
    "custom software development",
    "IT company in India",
  ],

  authors: [
    {
      name: "Patkar Infotech",
    },
  ],

  creator: "Patkar Infotech",
  publisher: "Patkar Infotech",

  openGraph: {
    title: "Patkar Infotech | Software Development Company",
    description:
      "We build websites, mobile applications, e-commerce platforms and custom software solutions.",
    url: "https://patkarinfotech.com",
    siteName: "Patkar Infotech",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Patkar Infotech Software Development Company",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Patkar Infotech | Software Development Company",
    description:
      "Professional websites, mobile apps, e-commerce and custom software solutions.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}