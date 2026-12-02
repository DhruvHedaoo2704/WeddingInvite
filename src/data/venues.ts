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
    name: "Krishna Manglam Marriage Hall",
    address: "JQXW+335, Mohgaon Road, Gawande Colony",
    city: "Sausar",
    state: "Madhya Pradesh 480106",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=JQXW%2B335%2C%20Mohgaon%20Road%2C%20Gawande%20Colony%2C%20Sausar%2C%20Madhya%20Pradesh%20480106",
    parking: "Complimentary on-site parking is available.",
    accommodation: "Guest houses and hotels are available nearby in Sausar.",
  },
  {
    id: "bride-home",
    label: "Bride's Residence",
    name: "Bride's Residence",
    address: "Ward no. 10",
    city: "Sausar, District Pandhurna",
    state: "Madhya Pradesh",
    parking: "Local street parking is available.",
    accommodation: "Guest accommodation may be arranged nearby.",
  },
  {
    id: "groom-home",
    label: "Groom's Residence",
    name: "Groom's Residence",
    address: "Ward no. 11, near Ganesh Mandir, Lodhikheda",
    city: "Sausar, District Pandhurna",
    state: "Madhya Pradesh",
    parking: "Local street parking is available.",
    accommodation: "Guest accommodation may be arranged nearby.",
  },
  {
    id: "reception-venue",
    label: "Reception Venue",
    name: "Matoshri Mangal Karyalaya",
    address: "Lodhikheda",
    city: "Sausar, District Pandhurna",
    state: "Madhya Pradesh",
    mapsUrl: "https://maps.app.goo.gl/zaBjxCPgSyTisQ8h8?g_st=aw",
    parking: "Parking is available at the venue.",
    accommodation: "Guest accommodation may be arranged nearby.",
  },
];

export const getVenue = (id: string): Venue => venues.find((v) => v.id === id) ?? venues[0];
