import Image from "next/image";
import type { Category } from "@/lib/types";
import { formatPrice, priceLabel, leadImage } from "@/lib/data";
import { categoryIcon } from "@/lib/icons";

type Props = {
  cat: Category;
  index: number;
};

const ASSET_VERSION = "4"; // cache-busting: меняй число при замене фото

export default function CategorySection({ cat, index }: Props) {
  const Icon = categoryIcon(cat.id);
  const base = leadImage(cat);
  const img = base ? `${base}?v=${ASSET_VERSION}` : undefined;
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  return (
    <section id={cat.id} className="reveal scroll-mt-28 py-14 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        {/* фото */}
        <div className={flip ? "md:order-2" : ""}>
          <div className="group relative w-full">
            <div className="r-media relative aspect-[4/3] w-full overflow-hidden rounded-[1.7rem] bg-cream-deep shadow-[0_28px_60px_-22px_rgba(47,61,43,0.5)]">
              {img ? (
                <Image
                  src={img}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center text-olive/40">
                  <Icon className="h-20 w-20" />
                </span>
              )}
              {/* мягкое затемнение снизу под бейдж */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/30 to-transparent" />
              <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-olive shadow-sm backdrop-blur">
                <Icon className="h-3.5 w-3.5" /> {cat.name}
              </span>
            </div>
          </div>
        </div>

        {/* список позиций */}
        <div className={`relative ${flip ? "md:order-1" : ""}`}>
          <span
            aria-hidden
            className="r-fade pointer-events-none absolute -top-14 select-none font-serif text-[8rem] font-black leading-none text-gold/10 sm:-top-20 sm:text-[11rem]"
          >
            {num}
          </span>

          <div className="relative">
            <h2 className="r-fade flex items-center gap-3 font-serif text-3xl font-bold uppercase tracking-wide text-ink sm:text-4xl">
              <Icon className="h-7 w-7 text-gold" />
              {cat.name}
            </h2>
            <span className="r-fade mt-3 block h-px w-24 bg-linear-to-r from-gold to-transparent" />

            <ul className="mt-7 flex flex-col gap-1.5">
              {cat.items.map((item, i) => (
                <li
                  key={i}
                  className="r-item menu-row"
                  style={{ transitionDelay: `${Math.min(i, 12) * 55}ms` }}
                >
                  <div className="flex items-baseline">
                    <span
                      className={`menu-name font-serif text-lg ${
                        item.featured ? "text-gold" : "text-ink"
                      }`}
                    >
                      {item.featured && (
                        <span aria-hidden className="mr-1 text-gold">
                          ✦
                        </span>
                      )}
                      {item.name}
                    </span>
                    <span className="leader" aria-hidden />
                    <span className="shrink-0 font-sans text-base font-semibold text-olive">
                      {priceLabel(item)}
                    </span>
                  </div>

                  {item.desc && (
                    <p className="mt-0.5 max-w-prose font-sans text-sm italic leading-snug text-muted">
                      {item.desc}
                    </p>
                  )}

                  {item.variants && item.variants.length > 1 && (
                    <p className="mt-1 font-sans text-xs tracking-wide text-muted">
                      {item.variants
                        .map((v) => `${v.label} — ${formatPrice(v.price)}`)
                        .join("   ·   ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
