import { VenueJson } from "../../interface";
import { fallbackVenueJson } from "./venueData";

const venueEndpoints = [
  "https://a08-venue-explorer-backend.vercel.app/api/v1/venues",
  "https://a08-venue-explorer-backend-2.vercel.app/api/v1/venues",
  "https://a08-venue-explorer-backend-3.vercel.app/api/v1/venues",
];

export default async function getVenues(): Promise<VenueJson> {
  for (const endpoint of venueEndpoints) {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });

      if (!response.ok) {
        continue;
      }

      const venuesJson = (await response.json()) as VenueJson;
      return venuesJson;
    } catch {
      continue;
    }
  }

  return fallbackVenueJson;
}
