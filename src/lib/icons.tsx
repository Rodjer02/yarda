import type { IconType } from "react-icons";
import {
  FaBowlFood,
  FaDrumstickBite,
  FaBowlRice,
  FaPizzaSlice,
  FaBurger,
  FaLeaf,
  FaBeerMugEmpty,
  FaCakeCandles,
  FaUtensils,
  FaGlassWater,
  FaMugHot,
  FaMugSaucer,
  FaMartiniGlassCitrus,
  FaBottleWater,
} from "react-icons/fa6";
import { GiKebabSpit } from "react-icons/gi";

const MAP: Record<string, IconType> = {
  pervye: FaBowlFood,
  natsionalnye: FaDrumstickBite,
  goryachie: FaBowlRice,
  pizza: FaPizzaSlice,
  fastfood: FaBurger,
  salaty: FaLeaf,
  shashlyki: GiKebabSpit,
  "k-pivu": FaBeerMugEmpty,
  deserty: FaCakeCandles,
  combo: FaUtensils,
  napitki: FaGlassWater,
  chay: FaMugHot,
  kofe: FaMugSaucer,
  kokteyli: FaMartiniGlassCitrus,
  bezalk: FaBottleWater,
};

export function categoryIcon(id: string): IconType {
  return MAP[id] ?? FaUtensils;
}
