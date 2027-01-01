import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Viewport } from "next";
import { isValidLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getBrandAssets } from "@/lib/brand-assets";
import { SITE_URL } from "@/lib/site-url";
import { SITE_NAME, defaultOpenGraph, defaultTwitter } from "@/lib/seo";
import { Analytics } from "@/components/Analytics";
import { AppFooter } from "@/components/AppFooter";
import { AppVersionSync } from "@/components/AppVersionSync";
import { BodyScrollGuard } from "@/components/BodyScrollGuard";
import { DocumentLang } from "@/components/DocumentLang";
import { NavigationLoading } from "@/components/NavigationLoading";
import { PwaRegister } from "@/components/PwaRegister";
import { PullToReload } from "@/components/PullToReload";
import { SkipToContent } from "@/components/SkipToContent";
import { HolidayHoursNotice } from "@/components/HolidayHoursNotice";
import { SupportNudge } from "@/components/SupportNudge";
import { GlobalSoundCloudProvider } from "@/components/GlobalSoundCloudPlayer";
import { CruiseSlateProvider } from "@/components/CruiseSlateProvider";
import { ensureCruiseSlate } from "@/lib/cruise-slate";

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(validLocale);
  const brand = getBrandAssets();

  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

  return {
    metadataBase: new URL(SITE_URL),
    ...(googleVerification
      ? { verification: { google: googleVerification } }
      : {}),
    title: {
      default: SITE_NAME,
    },
    description: dict.meta.description,
    openGraph: defaultOpenGraph(validLocale),
    twitter: defaultTwitter(),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    manifest: "/manifest.webmanifest",
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: "POP Events",
    },
    icons: {
      icon: [
        { url: brand.faviconPng, sizes: "192x192", type: "image/png" },
        { url: brand.icon48, sizes: "48x48", type: "image/png" },
        { url: brand.icon192, sizes: "192x192", type: "image/png" },
      ],
      shortcut: brand.faviconPng,
      apple: brand.icon192,
    },
    other: {
      "mobile-web-app-capable": "yes",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const cruiseSlate = await ensureCruiseSlate();

  return (
    <GlobalSoundCloudProvider>
      <DocumentLang locale={locale} />
      <BodyScrollGuard />
      <SkipToContent dict={dict} />
      <PullToReload dict={dict} />
      <Suspense fallback={null}>
        <Analytics />
      </Suspense>
      <Suspense fallback={null}>
        <NavigationLoading />
      </Suspense>
      <AppVersionSync />
      <PwaRegister />
      <CruiseSlateProvider
        slate={{ months: cruiseSlate.months, calls: cruiseSlate.calls }}
      >
        {children}
      </CruiseSlateProvider>
      <HolidayHoursNotice locale={locale} dict={dict} />
      <SupportNudge locale={locale} dict={dict} />
      <AppFooter locale={locale} dict={dict} />
    </GlobalSoundCloudProvider>
  );
}
