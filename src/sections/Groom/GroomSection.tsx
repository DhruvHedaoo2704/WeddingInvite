import { groom } from "@/data/couple";
import { ProfileSection, type ProfileTheme } from "@/sections/Profile/ProfileSection";

const theme: ProfileTheme = {
  id: "groom",
  eyebrow: "MEET THE GROOM",
  bg: "linear-gradient(180deg, #F8F0E4 0%, #E8EDD9 100%)",
  ink: "#26402F",
  muted: "#5A7662",
  accent: "#B8934A",
  chip: "rgba(49,77,61,0.07)",
  leaf: "#4F7A52",
  leaf2: "#7FA073",
  dividerColor: "#B8893F",
};

/** SECTION 04 — Meet the groom. */
export function GroomSection() {
  return <ProfileSection person={groom} theme={theme} />;
}
