/**
 * CHARACTER SYSTEM
 * The groom and bride are parametric SVG characters: identical face, hair, build and
 * art style everywhere.  Only the outfit palette, pose and props change per ceremony.
 *
 * SCALE: 7 SVG units = 1 inch.
 *   Groom 5′7″ (67 in) → 469 units tall      Bride 5′2″ (62 in) → 434 units tall
 *   Difference: 5 in → 35 units (also true when both are seated).
 */

export const UNITS_PER_INCH = 7;
export const GROOM_HEIGHT = 67 * UNITS_PER_INCH; // 469
export const BRIDE_HEIGHT = 62 * UNITS_PER_INCH; // 434

export const GROOM_SKIN = { base: "#C98F66", shade: "#B27650", blush: "#D8745F" };
export const BRIDE_SKIN = { base: "#D9A57C", shade: "#C28A62", blush: "#E3737C" };
export const HAIR = "#1F1713";
export const LINE = "#5A3A2A";

export type OutfitKey =
  | "signature"
  | "mehandi"
  | "chandan"
  | "shagun"
  | "haldi"
  | "wedding"
  | "katha"
  | "muhdikhai"
  | "reception";

export interface GroomOutfit {
  coat: string;
  coatShade: string;
  trim: string;
  pants: string;
  shoes: string;
  stole?: string;
  pocket?: string;
  turban?: string;
  garland?: [string, string];
  haldi?: boolean;
}

export interface BrideOutfit {
  skirt: string;
  skirtShade: string;
  blouse: string;
  trim: string;
  dupatta: string;
  bangles: string;
  flowers: [string, string];
  veil?: string;
  garland?: [string, string];
  haldi?: boolean;
  henna?: boolean;
}

export const groomOutfits: Record<OutfitKey, GroomOutfit> = {
  // Ivory sherwani + blush pocket square (matches the reference portrait)
  signature: {
    coat: "#F3E6C8",
    coatShade: "#E0CEA2",
    trim: "#C9A862",
    pants: "#F1E4C4",
    shoes: "#EAD9AE",
    stole: "#F6ECD4",
    pocket: "#E58F9A",
  },
  mehandi: {
    coat: "#D8E6A2",
    coatShade: "#B9CF7C",
    trim: "#6E9440",
    pants: "#F7F1DA",
    shoes: "#E9D9A1",
    stole: "#F3E07E",
    pocket: "#F3E07E",
  },
  chandan: {
    coat: "#E9D5AE",
    coatShade: "#D2B785",
    trim: "#B8893F",
    pants: "#F7EEDA",
    shoes: "#DDC28E",
    stole: "#FAF1DE",
    pocket: "#C9A862",
  },
  shagun: {
    coat: "#A02038",
    coatShade: "#7C1527",
    trim: "#E6C77E",
    pants: "#F5EAD6",
    shoes: "#E6C77E",
    stole: "#F8F0E4",
    pocket: "#E6C77E",
  },
  haldi: {
    coat: "#F7D54D",
    coatShade: "#E8B726",
    trim: "#E69A1C",
    pants: "#FCF4D8",
    shoes: "#EBCB75",
    pocket: "#F59A1C",
    garland: ["#F59A1C", "#FFC24A"],
    haldi: true,
  },
  wedding: {
    coat: "#F2E0B8",
    coatShade: "#DCC48D",
    trim: "#C6A15B",
    pants: "#F2E0B8",
    shoes: "#E6C77E",
    stole: "#8B2A3A",
    turban: "#8E2438",
    pocket: "#8E2438",
    garland: ["#D8344F", "#F6D6DC"],
  },
  katha: {
    coat: "#F8EBC9",
    coatShade: "#E7D2A0",
    trim: "#D9822B",
    pants: "#FBF3E0",
    shoes: "#E6CD94",
    stole: "#F0A64A",
    pocket: "#F0A64A",
  },
  muhdikhai: {
    coat: "#F1CBC8",
    coatShade: "#DDA9A8",
    trim: "#B76E79",
    pants: "#FAF0E8",
    shoes: "#E8CFC0",
    stole: "#F9E5E1",
    pocket: "#B76E79",
  },
  reception: {
    coat: "#E8D3A0",
    coatShade: "#D2B777",
    trim: "#B8963E",
    pants: "#E8D3A0",
    shoes: "#6B4A32",
    pocket: "#E3B9AC",
  },
};

export const brideOutfits: Record<OutfitKey, BrideOutfit> = {
  // Dusty-rose embroidered lehenga with sheer dupatta (matches the reference portrait)
  signature: {
    skirt: "#DA9A93",
    skirtShade: "#C57F7B",
    blouse: "#D78F8C",
    trim: "#E6C77E",
    dupatta: "#F4CBC6",
    bangles: "#E27C86",
    flowers: ["#FFFFFF", "#F4A3B3"],
    henna: true,
  },
  mehandi: {
    skirt: "#EAD97C",
    skirtShade: "#D2BE55",
    blouse: "#7FA84F",
    trim: "#FFFFFF",
    dupatta: "#BCD68E",
    bangles: "#7FA84F",
    flowers: ["#FFFFFF", "#F7E27A"],
    henna: true,
  },
  chandan: {
    skirt: "#F2E5CC",
    skirtShade: "#DCC9A2",
    blouse: "#E3C98F",
    trim: "#B8893F",
    dupatta: "#FAEFDB",
    bangles: "#C6A15B",
    flowers: ["#FFFFFF", "#F2E0AE"],
    henna: true,
  },
  shagun: {
    skirt: "#B3243D",
    skirtShade: "#8D1A2F",
    blouse: "#8A1C30",
    trim: "#E6C77E",
    dupatta: "#F6DDC4",
    bangles: "#C52B45",
    flowers: ["#FFFFFF", "#E86A73"],
    henna: true,
  },
  haldi: {
    skirt: "#F5D04D",
    skirtShade: "#E2B52A",
    blouse: "#FAE58A",
    trim: "#E69A1C",
    dupatta: "#FFF2B8",
    bangles: "#F59A1C",
    flowers: ["#F59A1C", "#FFC24A"],
    haldi: true,
  },
  wedding: {
    skirt: "#B3182F",
    skirtShade: "#8A1224",
    blouse: "#8E1426",
    trim: "#E6C77E",
    dupatta: "#C4213B",
    bangles: "#D8344F",
    flowers: ["#FFFFFF", "#F6D6DC"],
    veil: "#C4213B",
    garland: ["#D8344F", "#F6D6DC"],
    henna: true,
  },
  katha: {
    skirt: "#F1A94F",
    skirtShade: "#D98C32",
    blouse: "#F8DDA6",
    trim: "#C6A15B",
    dupatta: "#FFF3DA",
    bangles: "#D9822B",
    flowers: ["#FFFFFF", "#F6C46C"],
    henna: true,
  },
  muhdikhai: {
    skirt: "#E8A9B2",
    skirtShade: "#D08A96",
    blouse: "#F4D0D0",
    trim: "#C9987F",
    dupatta: "#FBE6E2",
    bangles: "#C9987F",
    flowers: ["#FFFFFF", "#F2B8C2"],
    veil: "#F3C3C8",
    henna: true,
  },
  reception: {
    skirt: "#E6D2A4",
    skirtShade: "#CDB57D",
    blouse: "#D9B8A8",
    trim: "#B8963E",
    dupatta: "#F6E9D0",
    bangles: "#C6A15B",
    flowers: ["#FFFFFF", "#F2C9C0"],
  },
};
