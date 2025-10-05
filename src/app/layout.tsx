import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "RahmaFit - Your way to get back fit",
  description: "Premier physiotherapy clinic dedicated to providing comprehensive and personalized care for all our service users. Evidence-based physiotherapy practices and innovative treatment techniques.",
  keywords: "physiotherapy, rehabilitation, physical therapy, sports injuries, orthopedic, manual therapy, Egypt",
  authors: [{ name: "RahmaFit" }],
  openGraph: {
    title: "RahmaFit - Your way to get back fit",
    description: "Premier physiotherapy clinic dedicated to providing comprehensive and personalized care.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
