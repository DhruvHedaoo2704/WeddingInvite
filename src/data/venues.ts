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
    mapsUrl: "https://www.google.com/maps/place/Krishna+manglam+Marriage+Hall/@21.6476433,78.7952447,17z/data=!3m1!4b1!4m6!3m5!1s0x3bd5056afb697859:0x2b9f71fdb4dea81b!8m2!3d21.6476433!4d78.7952447!16s%2Fg%2F11fl9nqz_k?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D",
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
