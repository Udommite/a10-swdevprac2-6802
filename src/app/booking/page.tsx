"use client";

import BookingForm from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-4xl font-bold text-slate-900">Venue Booking</h1>
      <BookingForm />
    </section>
  );
}
