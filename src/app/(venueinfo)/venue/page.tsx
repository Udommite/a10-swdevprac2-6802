import VenueCatalog from "@/components/VenueCatalog";
import getVenues from "@/libs/getVenues";

export default async function VenuePage() {
  const venuesJson = getVenues();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <h1 className="text-4xl font-bold text-slate-900">Select Your Venue</h1>
      <VenueCatalog venuesJson={venuesJson} />
    </div>
  );
}
