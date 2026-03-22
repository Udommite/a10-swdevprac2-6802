import Link from "next/link";
import { notFound } from "next/navigation";
import getVenue from "@/libs/getVenue";
import { getVenueImage } from "@/libs/venueData";

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>;
}) {
  const { vid } = await params;

  let venueJson;

  try {
    venueJson = await getVenue(vid);
  } catch {
    notFound();
  }

  if (!venueJson?.data) {
    notFound();
  }

  const venue = venueJson.data;

  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <div>
        <Link
          href="/venue"
          className="inline-flex rounded-lg bg-sky-600 px-4 py-2 font-medium text-white transition hover:bg-sky-500"
        >
          Back to Venue List
        </Link>
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">
        Venue Detail
      </p>
      <h1 className="text-4xl font-bold text-slate-900">{venue.name}</h1>
      <img
        src={getVenueImage(venue)}
        alt={venue.name}
        className="w-full rounded-3xl object-cover shadow-lg md:h-[420px]"
      />
      <div className="grid gap-4 rounded-3xl bg-white p-6 shadow-md md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Address
          </h2>
          <p className="mt-2 text-lg text-slate-900">
            {venue.address}, {venue.district}, {venue.province}{" "}
            {venue.postalcode}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Contact
          </h2>
          <p className="mt-2 text-lg text-slate-900">{venue.tel}</p>
          <p className="mt-3 text-lg font-semibold text-sky-700">
            Daily Rate: {venue.dailyrate.toLocaleString()} THB
          </p>
        </div>
      </div>
    </section>
  );
}
