import {
  Leaf,
  Lock,
  Shirt,
  ShowerHead,
  Snowflake,
  Wifi,
  Wind,
  Wine,
  type LucideIcon,
} from "lucide-react";

import type { AmenityKey } from "@/data/rooms";

export const amenityIcons: Record<AmenityKey, LucideIcon> = {
  ac: Snowflake,
  wifi: Wifi,
  safe: Lock,
  shower: ShowerHead,
  toiletries: Leaf,
  minibar: Wine,
  hairdryer: Wind,
  bathrobes: Shirt,
};
