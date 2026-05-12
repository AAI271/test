"use client";

import { useMemo, useState } from "react";

export function BookingForm() {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
      }}
      noValidate={false}
    >
      <div className="sm:col-span-2">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
          Stay dates
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="check-in" className="sr-only">
              Check-in
            </label>
            <input
              id="check-in"
              name="checkIn"
              type="date"
              required
              min={today}
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-emerald-800/40 focus:ring-2 focus:ring-emerald-900/15"
            />
          </div>
          <div>
            <label htmlFor="check-out" className="sr-only">
              Check-out
            </label>
            <input
              id="check-out"
              name="checkOut"
              type="date"
              required
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-emerald-800/40 focus:ring-2 focus:ring-emerald-900/15"
            />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="rooms"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500"
        >
          Rooms
        </label>
        <select
          id="rooms"
          name="rooms"
          required
          defaultValue=""
          className="w-full appearance-none rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-emerald-800/40 focus:ring-2 focus:ring-emerald-900/15"
        >
          <option value="" disabled>
            Select
          </option>
          {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "room" : "rooms"}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="guests"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500"
        >
          Guests
        </label>
        <select
          id="guests"
          name="guests"
          required
          defaultValue=""
          className="w-full appearance-none rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition focus:border-emerald-800/40 focus:ring-2 focus:ring-emerald-900/15"
        >
          <option value="" disabled>
            Select
          </option>
          {Array.from({ length: 16 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-800/40 focus:ring-2 focus:ring-emerald-900/15"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500"
        >
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="+1 (555) 000-0000"
          className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-800/40 focus:ring-2 focus:ring-emerald-900/15"
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group relative w-full overflow-hidden rounded-xl bg-emerald-950 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
        >
          <span className="relative z-10">Request availability</span>
          <span
            aria-hidden
            className="absolute inset-0 z-0 bg-gradient-to-r from-amber-500/0 via-amber-400/15 to-amber-500/0 opacity-0 transition group-hover:opacity-100"
          />
        </button>
        <p className="mt-3 text-center text-xs text-stone-500">
          We respond within one business day. No charge until your stay is confirmed.
        </p>
      </div>
    </form>
  );
}
