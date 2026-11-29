import {
  Bike,
  BookOpen,
  Camera,
  Coffee,
  Dumbbell,
  Film,
  Gamepad2,
  Music,
  Palette,
  Plane,
  Trees,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export type IconKey =
  | "music"
  | "camera"
  | "plane"
  | "book"
  | "palette"
  | "utensils"
  | "dumbbell"
  | "gamepad"
  | "film"
  | "bike"
  | "nature"
  | "coffee";

export const iconMap: Record<IconKey, LucideIcon> = {
  music: Music,
  camera: Camera,
  plane: Plane,
  book: BookOpen,
  palette: Palette,
  utensils: Utensils,
  dumbbell: Dumbbell,
  gamepad: Gamepad2,
  film: Film,
  bike: Bike,
  nature: Trees,
  coffee: Coffee,
};
