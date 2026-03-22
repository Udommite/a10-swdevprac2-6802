import { VenueJson } from "../../interface";
import VenueCatalogClient from "@/components/VenueCatalogClient";

type VenueCatalogProps = {
  venuesJson: Promise<VenueJson> | VenueJson;
};

export default async function VenueCatalog({
  venuesJson,
}: VenueCatalogProps) {
  const venueData = await Promise.resolve(venuesJson);

  return <VenueCatalogClient venues={venueData.data} />;
}
