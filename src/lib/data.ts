import menuJson from "@/data/menu.json";
import configJson from "@/data/config.json";
import type { Menu, Config, Category, MenuItem } from "./types";

export const menu = menuJson as Menu;
export const config = configJson as Config;

export function formatPrice(price: number, currency = menu.currency): string {
  return `${price.toLocaleString("ru-RU")} ${currency}`;
}

/** Цена позиции одной строкой: число, диапазон вариантов или «по запросу». */
export function priceLabel(item: MenuItem): string {
  if (item.variants && item.variants.length > 0) {
    const prices = item.variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max ? formatPrice(min) : `${formatPrice(min)} – ${formatPrice(max)}`;
  }
  return typeof item.price === "number" ? formatPrice(item.price) : "по запросу";
}

/** Ведущее фото категории: оригинал с меню, иначе фото «хита» / первое. */
export function leadImage(cat: Category): string | undefined {
  if (cat.photo) return cat.photo;
  const featured = cat.items.find((i) => i.featured && i.image);
  return featured?.image ?? cat.items.find((i) => i.image)?.image;
}
