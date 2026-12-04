import { Instagram, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';

export function Footer() {
  return (
    <footer className="border-t border-[#C9A96A]/18 bg-[#15201C] text-[#E8DDD0]">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16">
        <div className="grid items-center gap-10 md:grid-cols-12">
          {/* Logo completa versão verde harmonizada com fundo verde profundo */}
          <div className="flex justify-center md:col-span-4 md:justify-start">
            <img
              src="/media/logo-verde.png"
              alt="Dra. Jaqueline Pedroso — Odontologia Estética"
              width={210}
              height={210}
              loading="lazy"
              className="h-auto w-44 rounded-xs object-contain sm:w-48"
            />
          </div>

          {/* Informações reais do consultório */}
          <div className="space-y-2 text-center text-sm leading-relaxed text-[#E8DDD0]/85 md:col-span-5 md:text-left">
            <p className="font-editorial text-2xl font-normal text-[#F7F3EC]">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs uppercase tracking-[0.22em] text-[#C9A96A]">
              {CLINIC_INFO.subtitle}
            </p>
            <p className="pt-2 text-xs text-[#E8DDD0]/80 sm:text-sm">{CLINIC_INFO.address}</p>
            <p className="text-xs text-[#E8DDD0]/70">{CLINIC_INFO.cep}</p>
            <p className="pt-1 text-xs text-[#E8DDD0]/80">Horário: {CLINIC_INFO.hours}</p>
          </div>

          {/* Canais diretos */}
          <div className="flex flex-col items-center gap-3 md:col-span-3 md:items-end">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 border border-[#C9A96A]/45 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F7F3EC] transition-colors hover:border-[#C9A96A] hover:bg-[#C9A96A]/10"
            >
              <MessageCircle className="h-4 w-4 text-[#C9A96A]" strokeWidth={1.6} />
              <span>WhatsApp</span>
            </a>

            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-xs tracking-wide text-[#E8DDD0]/85 transition-colors hover:text-[#C9A96A]"
            >
              <Instagram className="h-4 w-4 text-[#C9A96A]" strokeWidth={1.6} />
              <span>{CLINIC_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-[0.72rem] text-[#E8DDD0]/55 md:flex md:items-center md:justify-between md:text-left">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name} — {CLINIC_INFO.subtitle}.</p>
          <p className="mt-1 md:mt-0">Limeira/SP</p>
        </div>
      </div>
    </footer>
  );
}
