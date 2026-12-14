import type { Metadata } from "next";
import { ClientLayout } from "@/app/client-layout";
import { Lora, Inter } from "next/font/google";
import "@/styles/globals.scss";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "Ayaka Kojima | Front-End Developer & UI Designer";
const description =
  "This is the portfolio website of Ayaka Kojima, a front-end developer and UI designer with 4+ years of experience. Showcasing selected works that blend clean code with thoughtful design.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: "Ayaka Kojima",
    locale: "en_US",
    alternateLocale: ["ja_JP"],
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={lora.variable} lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
