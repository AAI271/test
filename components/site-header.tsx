"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV: { id: "rooms" | "gallery" | "leadership" | "book"; hash: string }[] = [
  { id: "rooms", hash: "rooms" },
  { id: "gallery", hash: "gallery" },
  { id: "leadership", hash: "ceo" },
  { id: "book", hash: "book" },
];

export function SiteHeader() {
  const t = useTranslations("Nav");
  const tBrand = useTranslations("Brand");
  const pathname = usePathname();
  const router = useRouter();
  const locales = routing.locales;
  const localeLabel: Record<(typeof routing.locales)[number], string> = {
    en: t("langEn"),
    de: t("langDe"),
    es: t("langEs"),
  };

  return (
    <header className="bg-background/85 supports-[backdrop-filter]:bg-background/70 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-baseline gap-2">
          <span className="text-primary font-serif text-xl font-semibold tracking-tight">
            {tBrand("name")}
          </span>
          <span className="text-muted-foreground text-xs font-medium tracking-[0.2em] uppercase">
            {tBrand("suffix")}
          </span>
        </Link>

        <NavigationMenu viewport={false} className="hidden max-w-none md:flex">
          <NavigationMenuList className="flex flex-wrap gap-1">
            {NAV.map(({ id, hash }) => (
              <NavigationMenuItem key={hash}>
                <NavigationMenuLink
                  href={`#${hash}`}
                  className={cn(navigationMenuTriggerStyle(), "cursor-pointer")}
                >
                  {t(id)}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-w-24 gap-1"
                aria-label={t("language")}
              >
                {t("language")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-36">
              {locales.map((loc) => (
                <DropdownMenuItem
                  key={loc}
                  onSelect={() => {
                    router.replace(pathname, { locale: loc });
                  }}
                >
                  {localeLabel[loc]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a href="#book">{t("reserve")}</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="md:hidden"
                aria-label={t("menu")}
              >
                <MenuIcon className="size-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle className="text-left">{t("menu")}</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label={t("menu")}>
                {NAV.map(({ id, hash }) => (
                  <Button key={hash} variant="ghost" className="justify-start" asChild>
                    <a href={`#${hash}`}>{t(id)}</a>
                  </Button>
                ))}
                <Button variant="default" className="mt-4" asChild>
                  <a href="#book">{t("reserve")}</a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
