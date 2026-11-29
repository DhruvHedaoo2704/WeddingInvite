/**
 * CONFIGURABLE VENUES
 * Each ceremony points to a venue by id (see events.ts → venueId), so different
 * functions can happen at different places.  Replace the [PLACEHOLDERS] with
 * real details.  If you have a ready-made Google Maps link, put it in `mapsUrl`.
 * Real addresses are never invented — placeholders stay visible until you edit them.
 */
export interface Venue {
  id: string;
  /** Short tab label */
  label: string;
  name: string;
  address: string;
  city: string;
  state: string;
  /** Optional: a share link copied from Google Maps (takes priority over the address) */
  mapsUrl?: string;
  parking: string;
  accommodation: string;
  /** OPTIONAL venue photograph (e.g. "/images/venue-wedding.webp") — placeholder art is used when empty */
  photo?: string;
}

export const venues: Venue[] = [
  {
    id: "wedding-venue",
    label: "Wedding Venue",
    name: "[WEDDING_VENUE]",
    address: "[WEDDING_VENUE_FULL_ADDRESS]",
    city: "[WEDDING_CITY]",
    state: "[WEDDING_STATE]",
    parking: "[PARKING_INFORMATION] — e.g. complimentary valet and on-site parking.",
    accommodation: "[NEARBY_ACCOMMODATION] — e.g. recommended hotels and guest houses nearby.",
  },
  {
    id: "bride-home",
    label: "Bride's Residence",
    name: "[BRIDE_FAMILY_RESIDENCE_NAME]",
    address: "[BRIDE_FAMILY_RESIDENCE_ADDRESS]",
    city: "[BRIDE_CITY]",
    state: "[BRIDE_STATE]",
    parking: "[PARKING_INFORMATION]",
    accommodation: "[NEARBY_ACCOMMODATION]",
  },
  {
    id: "groom-home",
    label: "Groom's Residence",
    name: "[GROOM_FAMILY_RESIDENCE_NAME]",
    address: "[GROOM_FAMILY_RESIDENCE_ADDRESS]",
    city: "[GROOM_CITY]",
    state: "[GROOM_STATE]",
    parking: "[PARKING_INFORMATION]",
    accommodation: "[NEARBY_ACCOMMODATION]",
  },
  {
    id: "reception-venue",
    label: "Reception Venue",
    name: "[RECEPTION_VENUE]",
    address: "[RECEPTION_VENUE_FULL_ADDRESS]",
    city: "[RECEPTION_CITY]",
    state: "[RECEPTION_STATE]",
    parking: "[PARKING_INFORMATION]",
    accommodation: "[NEARBY_ACCOMMODATION]",
  },
];

export const getVenue = (id: string): Venue => venues.find((v) => v.id === id) ?? venues[0];
