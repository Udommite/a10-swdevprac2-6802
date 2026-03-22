import { VenueByIdJson } from "../../interface";
import { fallbackVenueByIdJson } from "./venueData";

const venueDetailBaseUrls = [
  "https://a08-venue-explorer-backend.vercel.app/api/v1/venues",
  "https://a08-venue-explorer-backend-2.vercel.app/api/v1/venues",
  "https://a08-venue-explorer-backend-3.vercel.app/api/v1/venues",
];

export default async function getVenue(vid: string): Promise<VenueByIdJson> {
  for (const baseUrl of venueDetailBaseUrls) {
    try {
      const response = await fetch(`${baseUrl}/${vid}`, { cache: "no-store" });

      if (!response.ok) {
        continue;
      }

      const venueJson = (await response.json()) as VenueByIdJson;
      return venueJson;
    } catch {
      continue;
    }
  }

  const fallbackVenue = fallbackVenueByIdJson(vid);

  if (fallbackVenue) {
    return fallbackVenue;
  }

  throw new Error(`Venue ${vid} not found`);
}
