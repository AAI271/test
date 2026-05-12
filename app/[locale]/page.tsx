import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BookingForm } from "@/components/booking-form";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const GALLERY = [
  { key: "i1", seed: "nl-g01", w: 800, h: 1000 },
  { key: "i2", seed: "nl-g02", w: 800, h: 600 },
  { key: "i3", seed: "nl-g03", w: 800, h: 800 },
  { key: "i4", seed: "nl-g04", w: 800, h: 650 },
  { key: "i5", seed: "nl-g05", w: 800, h: 900 },
  { key: "i6", seed: "nl-g06", w: 800, h: 700 },
  { key: "i7", seed: "nl-g07", w: 800, h: 720 },
  { key: "i8", seed: "nl-g08", w: 800, h: 880 },
  { key: "i9", seed: "nl-g09", w: 800, h: 640 },
  { key: "i10", seed: "nl-g10", w: 800, h: 760 },
  { key: "i11", seed: "nl-g11", w: 800, h: 920 },
  { key: "i12", seed: "nl-g12", w: 800, h: 680 },
  { key: "i13", seed: "nl-g13", w: 800, h: 740 },
  { key: "i14", seed: "nl-g14", w: 800, h: 860 },
  { key: "i15", seed: "nl-g15", w: 800, h: 620 },
] as const;

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  const site =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `/${l}`]),
      ),
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : locale === "de" ? "de_DE" : "es_ES",
      alternateLocale: routing.locales.filter((l) => l !== locale),
      url: `${site}/${locale}`,
      title: t("title"),
      description: t("description"),
      images: [
        {
          url: "https://picsum.photos/seed/hostelhero/1200/630",
          width: 1200,
          height: 630,
          alt: t("ogImageAlt"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
    robots: { index: true, follow: true },
  };
}

export default async function HostelPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const tGallery = await getTranslations({ locale, namespace: "Gallery" });
  const tJson = await getTranslations({ locale, namespace: "JsonLd" });
  const site =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: tJson("hotelName"),
    description: tJson("hotelDesc"),
    url: `${site}/${locale}`,
    image: "https://picsum.photos/seed/hostelhero/1200/630",
    address: {
      "@type": "PostalAddress",
      streetAddress: "42 Merchant Lane",
      addressLocality: "City center",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-muted/30 text-foreground">
        <a
          href="#main"
          className="bg-background focus:ring-ring sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:px-3 focus:py-2 focus:ring-2"
        >
          {t("Skip.toContent")}
        </a>
        <SiteHeader />
        <main id="main">
          <section className="relative overflow-hidden" aria-labelledby="hero-heading">
            <div className="absolute inset-0">
              <Image
                src="https://picsum.photos/seed/hostelhero/1920/1080"
                alt=""
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-950/88 via-stone-900/60 to-stone-900/25" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/12 via-transparent to-transparent" />
            </div>
            <div className="relative mx-auto flex min-h-[min(88vh,880px)] max-w-6xl flex-col justify-end gap-8 px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
              <p className="text-xs font-semibold tracking-[0.28em] text-amber-200/90 uppercase">
                {t("Hero.eyebrow")}
              </p>
              <div className="max-w-2xl space-y-6">
                <h1
                  id="hero-heading"
                  className="font-serif text-4xl leading-[1.08] font-medium tracking-tight text-white sm:text-5xl lg:text-6xl"
                >
                  {t("Hero.title")}
                </h1>
                <p className="max-w-xl text-lg leading-relaxed text-stone-200/95">
                  {t("Hero.subtitle")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="rounded-full px-6">
                  <a href="#book">{t("Hero.ctaPrimary")}</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-white/35 bg-white/10 px-6 text-white backdrop-blur-sm hover:bg-white/15"
                >
                  <a href="#gallery">{t("Hero.ctaSecondary")}</a>
                </Button>
              </div>
              <dl className="grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8 text-white/90">
                <div>
                  <dt className="text-xs tracking-wider text-white/55 uppercase">
                    {t("Hero.stats.scoreLabel")}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-white">
                    {t("Hero.stats.scoreValue")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wider text-white/55 uppercase">
                    {t("Hero.stats.transitLabel")}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-white">
                    {t("Hero.stats.transitValue")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wider text-white/55 uppercase">
                    {t("Hero.stats.staffLabel")}
                  </dt>
                  <dd className="mt-1 font-serif text-2xl text-white">
                    {t("Hero.stats.staffValue")}
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <section
            id="rooms"
            className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
            aria-labelledby="rooms-heading"
          >
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg ring-1 ring-foreground/10">
                <Image
                  src="https://picsum.photos/seed/hostelroom/1200/900"
                  alt={t("Rooms.imageAlt")}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="space-y-6">
                <p className="text-primary text-xs font-semibold tracking-[0.22em] uppercase">
                  {t("Rooms.eyebrow")}
                </p>
                <h2
                  id="rooms-heading"
                  className="font-serif text-3xl font-medium tracking-tight sm:text-4xl"
                >
                  {t("Rooms.title")}
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {t("Rooms.body")}
                </p>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {(["b1", "b2", "b3", "b4"] as const).map((k) => (
                    <li
                      key={k}
                      className="flex gap-3 text-sm font-medium text-foreground/90"
                    >
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-amber-500"
                        aria-hidden
                      />
                      {t(`Rooms.bullets.${k}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section
            id="gallery"
            className="border-y bg-card py-20 lg:py-28"
            aria-labelledby="gallery-heading"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div className="max-w-xl space-y-3">
                  <p className="text-primary text-xs font-semibold tracking-[0.22em] uppercase">
                    {tGallery("eyebrow")}
                  </p>
                  <h2
                    id="gallery-heading"
                    className="font-serif text-3xl font-medium tracking-tight sm:text-4xl"
                  >
                    {tGallery("title")}
                  </h2>
                </div>
                <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
                  {tGallery("caption")}
                </p>
              </div>
              <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {GALLERY.map((img) => (
                  <figure
                    key={img.key}
                    className="mb-4 break-inside-avoid overflow-hidden rounded-xl bg-muted shadow-md ring-1 ring-foreground/10"
                  >
                    <div
                      className="relative w-full"
                      style={{ aspectRatio: `${img.w} / ${img.h}` }}
                    >
                      <Image
                        src={`https://picsum.photos/seed/${img.seed}/${img.w}/${img.h}`}
                        alt={tGallery(`items.${img.key}.alt`)}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <figcaption className="text-muted-foreground px-3 py-2 text-xs">
                      {tGallery(`items.${img.key}.alt`)}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section
            id="ceo"
            className="bg-primary text-primary-foreground relative overflow-hidden py-20 lg:py-28"
            aria-labelledby="ceo-heading"
          >
            <div className="pointer-events-none absolute -right-24 top-0 size-96 rounded-full bg-amber-400/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold tracking-[0.28em] text-amber-200/90 uppercase">
                {t("Ceo.eyebrow")}
              </p>
              <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div className="relative lg:col-span-5">
                  <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-xl shadow-2xl ring-1 ring-white/15 lg:mx-0">
                    <Image
                      src="https://picsum.photos/seed/ceo-portrait-hostel/900/1200"
                      alt={t("Ceo.imageAlt")}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority
                    />
                  </div>
                  <div className="border-primary-foreground/20 bg-primary-foreground/10 absolute -bottom-4 -right-4 hidden max-w-[14rem] rounded-lg border px-4 py-3 text-xs font-medium tracking-wider text-primary-foreground/95 uppercase backdrop-blur-md lg:block">
                    {t("Ceo.ribbon")}
                  </div>
                </div>
                <article className="space-y-8 lg:col-span-7">
                  <blockquote className="font-serif text-2xl leading-snug font-normal tracking-tight sm:text-3xl lg:text-[2.05rem] lg:leading-tight">
                    {t("Ceo.quote")}
                  </blockquote>
                  <div className="border-amber-400/80 space-y-1 border-l-2 pl-6">
                    <h2 id="ceo-heading" className="text-lg font-semibold">
                      {t("Ceo.name")}
                    </h2>
                    <p className="text-primary-foreground/85 text-sm">
                      {t("Ceo.role")}
                    </p>
                    <p className="text-primary-foreground/75 mt-4 max-w-prose text-sm leading-relaxed">
                      {t("Ceo.bio")}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className="border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground/90"
                    >
                      {t("Ceo.badge1")}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground/90"
                    >
                      {t("Ceo.badge2")}
                    </Badge>
                  </div>
                </article>
              </div>
            </div>
          </section>

          <section
            id="book"
            className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
            aria-labelledby="book-heading"
          >
            <Card className="overflow-hidden p-0 shadow-xl ring-1 ring-foreground/10 lg:grid lg:grid-cols-2">
              <div className="relative min-h-[280px] lg:min-h-full">
                <Image
                  src="https://picsum.photos/seed/hosteldesk/1000/1200"
                  alt={t("Booking.panelImageAlt")}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-900/25 to-transparent lg:bg-gradient-to-r" />
                <div className="absolute bottom-0 left-0 max-w-sm p-8 text-white">
                  <p className="text-xs font-semibold tracking-[0.22em] text-amber-200/90 uppercase">
                    {t("Booking.eyebrow")}
                  </p>
                  <p className="mt-3 font-serif text-2xl leading-snug">
                    {t("Booking.panelTitle")}
                  </p>
                </div>
              </div>
              <CardHeader className="gap-2 px-8 pt-10 pb-0 sm:px-10 lg:px-12">
                <h2
                  id="book-heading"
                  className="font-serif text-2xl leading-snug font-medium sm:text-3xl"
                >
                  {t("Booking.title")}
                </h2>
                <CardDescription className="text-base">
                  {t("Booking.subtitle")}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pt-4 pb-10 sm:px-10 lg:px-12">
                <BookingForm />
              </CardContent>
            </Card>
          </section>
        </main>

        <footer className="border-t bg-muted/50">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div>
              <Link href="/" className="text-primary font-serif text-lg font-semibold">
                {t("Brand.name")} {t("Brand.suffix")}
              </Link>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("Footer.line1")}
              </p>
            </div>
            <p className="text-muted-foreground text-xs">
              {t("Footer.legal", { year: new Date().getFullYear() })}
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
