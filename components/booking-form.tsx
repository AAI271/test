"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, startOfDay } from "date-fns";
import { de, enUS, es } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type BookingFormValues = {
  checkIn?: Date;
  checkOut?: Date;
  rooms: string;
  guests: string;
  email: string;
  phone: string;
};

export function BookingForm() {
  const t = useTranslations("Booking");
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [checkOutOpen, setCheckOutOpen] = useState(false);

  const dateLocale = locale === "de" ? de : locale === "es" ? es : enUS;

  const schema = useMemo(
    () =>
      z
        .object({
          checkIn: z.date(t("validation.date")),
          checkOut: z.date(t("validation.date")),
          rooms: z.string().min(1, t("validation.select")),
          guests: z.string().min(1, t("validation.select")),
          email: z.email(t("validation.email")),
          phone: z
            .string()
            .min(8, t("validation.phone"))
            .max(40, t("validation.phone")),
        })
        .superRefine((data, ctx) => {
          if (data.checkOut <= data.checkIn) {
            ctx.addIssue({
              code: "custom",
              message: t("validation.range"),
              path: ["checkOut"],
            });
          }
        }),
    [t],
  );

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(schema) as Resolver<BookingFormValues>,
    defaultValues: {
      rooms: "",
      guests: "",
      email: "",
      phone: "",
    },
    mode: "onSubmit",
  });

  const checkIn = useWatch({ control: form.control, name: "checkIn" });

  return (
    <div className="space-y-6">
      {submitted ? (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="pt-6">
            <p className="text-base font-medium">{t("successTitle")}</p>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {t("successBody")}
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSubmitted(false);
                form.reset({
                  rooms: "",
                  guests: "",
                  email: "",
                  phone: "",
                });
              }}
            >
              {t("anotherRequest")}
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {!submitted ? (
        <Form {...form}>
        <form
          className="grid gap-5 sm:grid-cols-2"
          onSubmit={form.handleSubmit(() => {
            setSubmitted(true);
            form.reset({
              checkIn: undefined,
              checkOut: undefined,
              rooms: "",
              guests: "",
              email: "",
              phone: "",
            });
          })}
        >
          <FormField
            control={form.control}
            name="checkIn"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("checkIn")}</FormLabel>
                <Popover open={checkInOpen} onOpenChange={setCheckInOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "h-10 w-full justify-start px-3 text-left font-normal",
                        !field.value && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 size-4 shrink-0 opacity-70" />
                      {field.value
                        ? format(field.value, "PPP", { locale: dateLocale })
                        : t("pickDate")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(d) => {
                        field.onChange(d);
                        setCheckInOpen(false);
                        const out = form.getValues("checkOut");
                        if (d && out && out <= d) {
                          form.setValue("checkOut", undefined);
                        }
                      }}
                      disabled={{ before: startOfDay(new Date()) }}
                      locale={dateLocale}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="checkOut"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("checkOut")}</FormLabel>
                <Popover open={checkOutOpen} onOpenChange={setCheckOutOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        "h-10 w-full justify-start px-3 text-left font-normal",
                        !field.value && "text-muted-foreground",
                      )}
                      disabled={!checkIn}
                    >
                      <CalendarIcon className="mr-2 size-4 shrink-0 opacity-70" />
                      {field.value
                        ? format(field.value, "PPP", { locale: dateLocale })
                        : t("pickDate")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(d) => {
                        field.onChange(d);
                        setCheckOutOpen(false);
                      }}
                      disabled={{
                        before: checkIn
                          ? addDays(startOfDay(checkIn), 1)
                          : addDays(startOfDay(new Date()), 1),
                      }}
                      locale={dateLocale}
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="rooms"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("rooms")}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value || undefined}
                >
                  <FormControl>
                    <SelectTrigger className="h-10 w-full">
                      <SelectValue placeholder={t("roomsPlaceholder")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {t("roomOption", { count: n })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="guests"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("guests")}</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value || undefined}
                >
                  <FormControl>
                    <SelectTrigger className="h-10 w-full">
                      <SelectValue placeholder={t("guestsPlaceholder")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {t("guestOption", { count: n })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("email")}</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="email"
                    placeholder={t("emailPlaceholder")}
                    className="h-10"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("phone")}</FormLabel>
                <FormControl>
                  <Input
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder={t("phonePlaceholder")}
                    className="h-10"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="sm:col-span-2">
            <Separator className="mb-5 sm:hidden" />
            <Button type="submit" size="lg" className="w-full">
              {t("submit")}
            </Button>
            <p className="text-muted-foreground mt-3 text-center text-xs">
              {t("footnote")}
            </p>
          </div>
        </form>
        </Form>
      ) : null}
    </div>
  );
}
