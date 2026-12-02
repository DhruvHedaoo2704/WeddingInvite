import { weddingImages } from "./weddingImages";

/**
 * The couple's public profiles — intentionally minimal:
 * a photograph, a name, and two warm lines. No career, education,
 * hobbies or personal statistics are displayed.
 */
export interface PersonProfile {
  role: "groom" | "bride";
  fullName: string;
  nickname: string;
  /** Two short, warm lines shown under the name */
  introLines: [string, string];
  /** Optional override; defaults to the central weddingImages entry */
  portrait?: string;
}

export const groom: PersonProfile = {
  role: "groom",
  fullName: "Rahul Barapatre",
  nickname: "Chetan",
  portrait: weddingImages.groom.main.src,
  introLines: [
    "With a heart full of kindness and a spirit full of dreams, Rahul brings warmth and happiness to everyone around him.",
    "Calm by nature, strong in values, and always ready to create beautiful memories with the people he loves.",
  ],
};

export const bride: PersonProfile = {
  role: "bride",
  fullName: "Nisha Dhakate",
  nickname: "Ranu",
  portrait: weddingImages.bride.main.src,
  introLines: [
    "With grace in her heart and a smile that brightens every moment, Nisha brings beauty and happiness to the lives around her.",
    "Kind, graceful and full of warmth, she believes in making every little moment special.",
  ],
};
