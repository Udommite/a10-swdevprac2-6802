import BookingList from "@/components/BookingList";

export default function MyBookingPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-4xl font-bold text-slate-900">My Booking</h1>
      <BookingList />
    </section>
  );
}
