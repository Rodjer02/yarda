import { FaLocationDot } from "react-icons/fa6";
import { config } from "@/lib/data";
import Logo from "./Logo";

export default function ContactFooter() {
  const c = config.contacts;

  return (
    <footer id="contacts" className="mt-8 bg-olive text-cream">
      <div className="mx-auto max-w-3xl px-6 py-12 text-center">
        <div className="**:text-cream!">
          <Logo size="sm" />
        </div>

        <p className="mt-2 text-sm tracking-[0.2em] text-gold-soft uppercase">
          {config.slogan}
        </p>

        <div className="divider-leaf my-7 text-sm text-gold-soft!">✦</div>

        <dl className="flex flex-col gap-4 text-sm">
          <div>
            <dt className="text-gold-soft">Телефон</dt>
            <dd className="mt-0.5">
              <a href={`tel:${c.phoneRaw}`} className="hover:underline">
                {c.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-gold-soft">Адрес</dt>
            <dd className="mt-0.5">
              <a
                href={c.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {c.address}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-gold-soft">Часы работы</dt>
            <dd className="mt-0.5">{c.hours}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={c.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-olive shadow-sm transition-transform hover:scale-105"
          >
            <FaLocationDot className="h-4 w-4" /> Открыть в 2ГИС
          </a>
          <a
            href={c.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-cream/10 px-5 py-2.5 text-sm ring-1 ring-cream/20 transition-colors hover:bg-cream/20"
          >
            Instagram @{c.instagram}
          </a>
        </div>

        <p className="mt-10 text-xs text-cream/50">
          © {config.established}–2026 {config.name}. Все права защищены.
        </p>
        <a
          href="/credits"
          className="mt-2 inline-block text-xs text-cream/40 underline hover:text-cream/70"
        >
          Источники фото
        </a>
      </div>
    </footer>
  );
}
