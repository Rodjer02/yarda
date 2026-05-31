import { FaWhatsapp, FaPhone } from "react-icons/fa6";
import { config } from "@/lib/data";

export default function FloatingActions() {
  const c = config.contacts;

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3">
      <a
        href={`https://wa.me/${c.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-cream/70 transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
      >
        <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
      <a
        href={`tel:${c.phoneRaw}`}
        aria-label="Позвонить"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-cream shadow-lg ring-4 ring-cream/70 transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
      >
        <FaPhone className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
    </div>
  );
}
