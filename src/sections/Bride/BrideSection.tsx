import { bride } from "@/data/couple";
import { ProfileSection, type ProfileTheme } from "@/sections/Profile/ProfileSection";

const theme: ProfileTheme = {
  id: "bride",
  eyebrow: "MEET THE BRIDE",
  bg: "linear-gradient(180deg, #FBEFE8 0%, #F2D6CC 100%)",
  ink: "#6B2E3A",
  muted: "#93606A",
  accent: "#B76E79",
  chip: "rgba(183,110,121,0.09)",
  leaf: "#8FA97B",
  leaf2: "#B5C79F",
  dividerColor: "#B76E79",
};

/** SECTION 05 — Meet the bride (blush pink, ivory & rose-gold). */
export function BrideSection() {
  return <ProfileSection person={bride} theme={theme} />;
}
