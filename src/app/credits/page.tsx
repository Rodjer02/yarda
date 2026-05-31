import Link from "next/link";
import type { Metadata } from "next";
import credits from "@/data/credits.json";

export const metadata: Metadata = {
  title: "YARD'A — источники фото",
  description: "Авторы и лицензии фотографий блюд.",
};

type Credit = {
  dish: string;
  title: string | null;
  creator: string | null;
  license: string | null;
  license_url: string | null;
  source: string | null;
};

export default function CreditsPage() {
  const entries = Object.values(credits as Record<string, Credit>);

  return (
    <main className="mx-auto max-w-3xl flex-1 px-6 py-12">
      <Link
        href="/"
        className="text-sm text-olive-soft hover:text-gold"
      >
        ← В меню
      </Link>

      <h1 className="mt-6 font-serif text-3xl text-ink">Источники фото</h1>
      <p className="mt-2 text-sm text-muted">
        Фотографии блюд подобраны через Openverse с лицензиями, допускающими
        коммерческое использование и изменение. Ниже — авторы и лицензии.
      </p>

      <ul className="mt-8 flex flex-col divide-y divide-line">
        {entries.map((c, i) => (
          <li key={i} className="flex flex-wrap items-baseline gap-x-2 py-2 text-sm">
            <span className="font-medium text-ink">{c.dish}</span>
            <span className="text-muted">— {c.creator || "неизвестный автор"}</span>
            {c.license && (
              <a
                href={c.license_url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase text-gold hover:underline"
              >
                CC {c.license}
              </a>
            )}
            {c.source && (
              <a
                href={c.source}
                target="_blank"
                rel="noopener noreferrer"
                className="text-olive-soft hover:underline"
              >
                источник
              </a>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
