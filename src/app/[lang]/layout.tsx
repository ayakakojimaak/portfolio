import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lora, Inter } from "next/font/google";
import Script from "next/script";
import { themeInitScript } from "@/lib/theme-script";
import { locales, isLocale, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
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

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { title, description } = getDictionary(lang).meta;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: "/apple-icon.png",
    },
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", ja: "/ja", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      url: `/${lang}`,
      title,
      description,
      siteName: "Ayaka Kojima",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html className={lora.variable} lang={lang} suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
        {children}
      </body>
    </html>
  );
}
