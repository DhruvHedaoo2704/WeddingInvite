import type { Venue } from "@/data/venues";
import { isPlaceholder } from "./utils";

/** Search text built only from real (non-placeholder) venue fields */
export function venueQuery(venue: Venue): string {
  return [venue.name, venue.address, venue.city, venue.state]
    .filter((part) => part && !isPlaceholder(part))
    .join(", ");
}

export const hasRealLocation = (venue: Venue) => Boolean(venue.mapsUrl) || venueQuery(venue).length > 0;

/** Google Maps directions link — falls back to plain Google Maps while the venue is still a placeholder */
export function directionsUrl(venue: Venue): string {
  if (venue.mapsUrl) return venue.mapsUrl;
  const q = venueQuery(venue);
  if (!q) return "https://www.google.com/maps";
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}

/** Keyless embeddable Google Map — only returned for venues with real details */
export function embedUrl(venue: Venue): string | null {
  const q = venueQuery(venue);
  if (!q) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
}

export const venueLine = (venue: Venue) =>
  [venue.address, venue.city, venue.state].filter(Boolean).join(", ");
