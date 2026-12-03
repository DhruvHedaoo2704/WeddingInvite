/**
 * CENTRAL FAMILY DATA
 * All family information lives here — components never hardcode names.
 * Any field left as "" is simply hidden on the website (never shown as
 * "Not Provided"), so it can be filled in later without redesigning anything.
 */

export interface Family {
  side: "groom" | "bride";
  heading: string;
  surname: string;
  father: string;
  /** "" = not provided yet (hidden on the website) */
  mother: string;
  /** "" = not provided yet (hidden on the website) */
  residence: string;
}

/* ------------------------------------------------------------------ */
/* Organizers — the families behind the celebration                    */
/* ------------------------------------------------------------------ */

export interface OrganizerMember {
  /** "" = not provided yet (the name is hidden on the website) */
  name: string;
  relation?: string;
  /** Portrait path relative to public/, e.g. "/images/events/organizer-father.webp". */
  photo?: string;
}

export interface OrganizerGroup {
  id: string;
  heading: string;
  subheading?: string;
  members: OrganizerMember[];
  /** Minimum number of portrait slots to render (e.g. 3 brothers) */
  slots?: number;
}

export interface WeddingFamilyData {
  groom: {
    name: string;
    surname: string;
    father: string;
    mother: string;
    residence: string;
  };
  bride: {
    name: string;
    surname: string;
    father: string;
    mother: string;
    residence: string;
  };
  organizers: {
    parents: OrganizerGroup;
    brothers: OrganizerGroup;
    sisters: OrganizerGroup;
  };
}

export const weddingFamily: WeddingFamilyData = {
  groom: {
    name: "Rahul Barapatre",
    surname: "Barapatre",
    father: "Ashok Ji Barapatre",
    mother: "Sangeeta Barapatre",
    residence: "Ward no. 11, near Ganesh Mandir, Lodikheda, Tehsil Sausar, District Pandhurna, Madhya Pradesh",
  },
  bride: {
    name: "Nisha Dhakate",
    surname: "Dhakate",
    father: "Dhanraj Dhakate",
    mother: "Parvati Dhakate, Saraswati Dhakate",
    residence: "Ward no. 10, Tehsil Sausar, District Pandhurna, Madhya Pradesh",
  },
  organizers: {
    parents: {
      id: "parents",
      heading: "Our Parents",
      members: [
        { name: "Ashok Ji Barapatre", relation: "Father", photo: "/images/events/organizer-father.webp" },
        { name: "Sangeeta Barapatre", relation: "Mother", photo: "/images/events/organizer-mother.webp" },
      ],
    },
    brothers: {
      id: "brothers",
      heading: "Brothers",
      slots: 3,
      members: [
        { name: "Rohit Barapatre", photo: "/images/events/organizer-brother-2.webp" },
        { name: "Netin Barapatre", photo: "/images/events/organizer-brother-3.webp" },
        { name: "Dhruv Hedaoo", photo: "/images/events/organizer-brother-1.webp" },
      ],
    },
    sisters: {
      id: "sisters",
      heading: "Sisters",
      slots: 3,
      members: [
        { name: "Prachi Hedau" },
        { name: "Dhara Hedaoo" },
        { name: "Bhumi Hedau" },
      ],
    },
  },
};

/* ------------------------------------------------------------------ */
/* Derived views used by the "Our Families" section                    */
/* ------------------------------------------------------------------ */

export const groomFamily: Family = {
  side: "groom",
  heading: "The Groom's Family",
  surname: weddingFamily.groom.surname,
  father: weddingFamily.groom.father,
  mother: weddingFamily.groom.mother,
  residence: weddingFamily.groom.residence,
};

export const brideFamily: Family = {
  side: "bride",
  heading: "The Bride's Family",
  surname: weddingFamily.bride.surname,
  father: weddingFamily.bride.father,
  mother: weddingFamily.bride.mother,
  residence: weddingFamily.bride.residence,
};

export const familiesCopy = {
  eyebrow: "TWO FAMILIES, ONE BEAUTIFUL JOURNEY",
  blessing: "With the blessings of our beloved parents and family members.",
};
