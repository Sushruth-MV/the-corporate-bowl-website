import {
  MdOutlineRestaurant,
  MdOutlineBusinessCenter,
  MdOutlineGppGood,
  MdOutlineAutoAwesome,
  MdOutlineSoupKitchen,
  MdOutlineCelebration,
  MdOutlineEco,
  MdOutlineCardGiftcard,
  MdOutlineLocalShipping,
  MdOutlineVerified,
  MdOutlineDeviceThermostat,
  MdOutlineRestaurantMenu,
  MdOutlineYard,
} from "react-icons/md";
import type { IconType } from "react-icons";

/**
 * Icon
 * -----
 * content.ts stores icon choices as plain strings (so non-developers
 * editing content don't need to import React components). This map
 * resolves that string to the actual Material Symbols icon at render
 * time — Material icons were chosen sitewide for a consistent, polished
 * icon language instead of mixing sets.
 */

const registry = {
  UtensilsCrossed: MdOutlineRestaurant,
  Building2: MdOutlineBusinessCenter,
  ShieldCheck: MdOutlineGppGood,
  Sparkles: MdOutlineAutoAwesome,
  CookingPot: MdOutlineSoupKitchen,
  PartyPopper: MdOutlineCelebration,
  Leaf: MdOutlineEco,
  Gift: MdOutlineCardGiftcard,
  Truck: MdOutlineLocalShipping,
  BadgeCheck: MdOutlineVerified,
  Thermometer: MdOutlineDeviceThermostat,
  ChefHat: MdOutlineRestaurantMenu,
  Sprout: MdOutlineYard,
} satisfies Record<string, IconType>;

export type IconName = keyof typeof registry;

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 20, className }: IconProps) {
  const Component = registry[name as IconName] ?? MdOutlineAutoAwesome;
  return <Component size={size} className={className} />;
}
