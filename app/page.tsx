import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/hostel/booking-form";

const gallery = [
  { id: "hostel-a", width: 800, height: 1000, alt: "Shared lounge with warm lighting" },
  { id: "hostel-b", width: 800, height: 600, alt: "Dormitory beds with crisp linens" },
  { id: "hostel-c", width: 800, height: 800, alt: "Courtyard seating at dusk" },
  { id: "hostel-d", width: 800, height: 650, alt: "Reception and local maps" },
  { id: "hostel-e", width: 800, height: 900, alt: "Breakfast bar" },
  { id: "hostel-f", width: 800, height: 700, alt: "Reading nook" },
] as const;

const nav = [
  { href: "#rooms", label: "Rooms" },
  { href: "#gallery", label: "Gallery" },
  { href: "#ceo", label: "Leadership" },
  { href: "#book", label: "Book" },
] as const;

export default function Home() {
  return (
    <div className="bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-stone-50/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-semibold tracking-tight text-emerald-950">
              Northline
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500">
              Hostel
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-emerald-950"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#book"
            className="rounded-full bg-emerald-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900"
          >
            Reserve
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://picsum.photos/seed/hostelhero/1920/1080"
              alt="Warm hostel interior at golden hour"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/55 to-stone-900/20" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-400/10 via-transparent to-transparent" />
          </div>
          <div className="relative mx-auto flex min-h-[min(88vh,880px)] max-w-6xl flex-col justify-end gap-8 px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/90">
              City center · Curated stays
            </p>
            <div className="max-w-2xl space-y-6">
              <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                A calm hostel for travelers who still love a well-made bed.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-stone-200/95">
                Private rooms, thoughtful shared spaces, and a team that treats hospitality
                like craft—not a checklist.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-950 shadow-lg transition hover:bg-stone-100"
              >
                Check dates
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                View spaces
              </a>
            </div>
            <dl className="grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8 text-white/90">
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/55">Guest score</dt>
                <dd className="mt-1 font-serif text-2xl text-white">4.9</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/55">Walk to transit</dt>
                <dd className="mt-1 font-serif text-2xl text-white">3 min</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-white/55">Always staffed</dt>
                <dd className="mt-1 font-serif text-2xl text-white">24/7</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="rooms"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl shadow-stone-900/10 ring-1 ring-black/5">
              <Image
                src="https://picsum.photos/seed/hostelroom/1200/900"
                alt="Private double room with natural light"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800">
                Rooms & flow
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-stone-900 sm:text-4xl">
                Designed for rest, built for connection.
              </h2>
              <p className="text-lg leading-relaxed text-stone-600">
                Sound-reducing partitions, hotel-grade mattresses, and lighting you can
                actually dim. Common areas are arranged in quiet zones and social zones so
                everyone gets the stay they need.
              </p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {[
                  "En-suite and shared bath options",
                  "Lockers with power inside",
                  "Filtered water on every floor",
                  "Laundry with same-day service",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm font-medium text-stone-700"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="gallery" className="border-y border-stone-200 bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800">
                  Gallery
                </p>
                <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                  Spaces that feel considered, not crowded.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-stone-600">
                Placeholder photography for layout testing—swap in your property shots when
                ready.
              </p>
            </div>
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {gallery.map((img) => (
                <figure
                  key={img.id}
                  className="mb-4 break-inside-avoid overflow-hidden rounded-xl bg-stone-100 shadow-md ring-1 ring-black/5"
                >
                  <div
                    className="relative w-full"
                    style={{ aspectRatio: `${img.width} / ${img.height}` }}
                  >
                    <Image
                      src={`https://picsum.photos/seed/${img.id}/${img.width}/${img.height}`}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <figcaption className="px-3 py-2 text-xs text-stone-500">{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section
          id="ceo"
          className="relative overflow-hidden bg-emerald-950 py-20 text-white lg:py-28"
        >
          <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/90">
              From our CEO
            </p>
            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
              <div className="relative lg:col-span-5">
                <div className="relative mx-auto aspect-[3/4] max-w-sm overflow-hidden rounded-2xl shadow-2xl shadow-black/40 ring-1 ring-white/10 lg:mx-0">
                  <Image
                    src="https://picsum.photos/seed/ceo-portrait-hostel/900/1200"
                    alt="Jordan Mercer, Chief Executive Officer"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    priority
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 hidden rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-medium uppercase tracking-wider text-white/90 backdrop-blur-md lg:block">
                  Accessibility &amp; duty of care lead our operating model.
                </div>
              </div>
              <div className="space-y-8 lg:col-span-7">
                <blockquote className="font-serif text-2xl font-normal leading-snug tracking-tight text-white sm:text-3xl lg:text-[2.1rem] lg:leading-tight">
                  “I opened Northline because budget travel should never mean careless
                  comfort. Every decision we make—staffing ratios, linen partners, quiet
                  hours—runs through one question: would I put my own family here?”
                </blockquote>
                <div className="flex flex-col gap-1 border-l-2 border-amber-400/80 pl-6">
                  <p className="text-lg font-semibold text-white">Jordan Mercer</p>
                  <p className="text-sm text-emerald-100/90">
                    Founder &amp; Chief Executive Officer, Northline Hostel
                  </p>
                  <p className="mt-4 max-w-prose text-sm leading-relaxed text-emerald-100/80">
                    Jordan spent fifteen years scaling boutique hotel groups before launching
                    Northline. You will find their direct line at reception—seriously. Guest
                    safety, staff training, and transparent pricing sit at the top of our
                    leadership agenda, not slide decks.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/85">
                    On-site executive office
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white/85">
                    Quarterly town halls with guests
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="book"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="grid gap-12 overflow-hidden rounded-3xl bg-white shadow-xl shadow-stone-900/10 ring-1 ring-stone-200/80 lg:grid-cols-2">
            <div className="relative min-h-[320px] lg:min-h-full">
              <Image
                src="https://picsum.photos/seed/hosteldesk/1000/1200"
                alt="Concierge desk"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-900/20 to-transparent lg:bg-gradient-to-r" />
              <div className="absolute bottom-0 left-0 p-8 text-white lg:max-w-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200/90">
                  Reservations
                </p>
                <p className="mt-3 font-serif text-2xl leading-snug">
                  Tell us your dates and party size—we will hold the best-fit rooms.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl">
                Request a stay
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Complete the form and our team will confirm availability, total rate, and
                check-in details.
              </p>
              <div className="mt-8">
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-stone-100/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <p className="font-serif text-lg font-semibold text-emerald-950">Northline Hostel</p>
            <p className="mt-1 text-sm text-stone-600">42 Merchant Lane · City Center</p>
          </div>
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Northline Hostel. Demo landing—replace copy and
            imagery for production.
          </p>
        </div>
      </footer>
    </div>
  );
}
