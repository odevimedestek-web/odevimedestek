import Image from "next/image";
import { INSTAGRAM_AD, INSTAGRAM_URL } from "@/lib/sosyal";

export default function InstagramSection() {
  return (
    <section id="instagram" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-12 items-center rounded-2xl bg-navy-900 p-6 sm:p-10">
          <Image
            src="/adim-adim-instagram.png"
            alt={`${INSTAGRAM_AD} logosu`}
            width={640}
            height={640}
            sizes="280px"
            className="w-full max-w-[280px] mx-auto rounded-2xl"
          />
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">Instagram</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">{INSTAGRAM_AD}</h2>
            <p className="text-slate-300 mt-5 leading-relaxed max-w-2xl">
              Tez yazımı, literatür taraması, SPSS ve savunma hazırlığı üzerine kısa anlatım videoları. Her cuma yeni bir SPSS bölümü yayınlanır.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-7 bg-white text-navy-900 px-6 py-4 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
            >
              Instagram&apos;da takip et
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
