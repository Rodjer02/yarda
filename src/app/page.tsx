import Link from "next/link";
import {
  FaUtensils,
  FaPizzaSlice,
  FaMartiniGlassCitrus,
  FaLocationDot,
  FaRegClock,
  FaPhone,
  FaInstagram,
  FaWhatsapp,
  FaChevronRight,
} from "react-icons/fa6";
import { GiKnifeFork } from "react-icons/gi";
import type { IconType } from "react-icons";
import { config } from "@/lib/data";

const TAGS: { icon: IconType; text: string }[] = [
  { icon: GiKnifeFork, text: "Шашлык и мангал" },
  { icon: FaPizzaSlice, text: "Пицца и фастфуд" },
  { icon: FaMartiniGlassCitrus, text: "Бар и коктейли" },
];

function Row({
  icon: Icon,
  title,
  children,
}: {
  icon: IconType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 px-5 py-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive text-cream">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="font-serif text-base text-ink">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{children}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const c = config.contacts;

  return (
    <main className="mx-auto flex w-full max-w-[1000px] flex-1 flex-col">
      {/* hero-баннер на всю ширину */}
      <div
        className="relative h-64 w-full sm:h-80 lg:h-[26rem]"
        style={{
          backgroundImage: "url('/hero-banner.jpg?v=1')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream to-transparent" />
      </div>

      {/* колонка контента */}
      <div className="-mt-6 flex w-full flex-col gap-5 pb-8">
        {/* название + теги */}
        <section className="rounded-3xl bg-card px-6 pb-6 pt-6 text-center shadow-sm">
          <p className="font-sans text-[11px] uppercase tracking-[0.35em] text-gold">
            est. {config.established} · {config.tagline}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-wide text-ink">
            {config.name}
          </h1>
          <p className="mt-1 font-serif text-xl italic text-gold">{config.slogan}</p>

          <ul className="mt-4 flex flex-col items-center gap-2 text-sm text-ink">
            {TAGS.map((t) => (
              <li key={t.text} className="flex items-center gap-2.5">
                <t.icon className="h-4 w-4 text-gold" />
                {t.text}
              </li>
            ))}
          </ul>
        </section>

        {/* смотреть меню */}
        <Link
          href="/menu"
          className="flex items-center justify-between rounded-3xl bg-olive px-6 py-5 text-cream shadow-sm transition-transform hover:scale-[1.01] active:scale-[0.99]"
        >
          <span className="flex items-center gap-3">
            <FaUtensils className="h-5 w-5" />
            <span className="font-serif text-xl">Смотреть меню</span>
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream/15">
            <FaChevronRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        {/* как добраться */}
        <a
          href={c.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-3xl bg-card px-6 py-4 shadow-sm transition-shadow hover:shadow-md"
        >
          <span className="flex items-center gap-3 text-ink">
            <FaLocationDot className="h-4 w-4 text-gold" />
            <span className="font-medium">Как добраться · 2ГИС</span>
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-olive text-cream">
            <FaChevronRight className="h-3.5 w-3.5" />
          </span>
        </a>

        {/* контакты */}
        <section className="divide-y divide-line rounded-3xl bg-card shadow-sm">
          <Row icon={FaLocationDot} title="Адрес заведения">
            {c.address}
          </Row>
          <Row icon={FaRegClock} title="Режим работы">
            {c.hours}
          </Row>
          <Row icon={FaPhone} title="Контакты">
            <a href={`tel:${c.phoneRaw}`} className="hover:text-gold">
              {c.phone}
            </a>
          </Row>

          <div className="flex flex-wrap gap-3 px-5 py-5">
            <a
              href={c.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-cream-deep px-4 py-2 text-sm font-medium text-ink transition-transform hover:scale-105"
            >
              <FaInstagram className="h-4 w-4" /> Instagram
            </a>
            <a
              href={`https://wa.me/${c.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
            >
              <FaWhatsapp className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}
