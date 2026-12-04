import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { CLINIC_INFO, CLINIC_PHOTOS, SERVICES } from '../data/clinic';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ClinicSections() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) return;

      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      items.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    },
    { scope: wrapperRef }
  );

  const featuredService = SERVICES.find((s) => s.featured);
  const otherServices = SERVICES.filter((s) => !s.featured);

  return (
    <div ref={wrapperRef}>
      {/* Marcador de transição para o Header ficar sólido após o hero */}
      <div id="hero-sentinel-end" className="h-px w-full" aria-hidden="true" />

      {/* 1. APRESENTAÇÃO DO CONSULTÓRIO + DIFERENCIAL REAL (GOOGLE 5,0) */}
      <section
        id="apresentacao"
        aria-labelledby="apresentacao-titulo"
        className="bg-[#F7F3EC] py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Coluna Editorial */}
            <div data-reveal className="lg:col-span-7">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em] text-[#C9A96A]">
                O Consultório
              </p>
              <h2
                id="apresentacao-titulo"
                className="mt-4 font-editorial text-4xl font-normal leading-[1.12] tracking-[-0.01em] text-[#1E2B26] sm:text-5xl"
              >
                Odontologia estética guiada pela naturalidade e pela harmonia.
              </h2>
              <p className="mt-6 max-w-xl text-[0.98rem] leading-[1.8] text-[#2B2B2B]/85">
                No consultório da Dra. Jaqueline Pedroso, cada sorriso é planejado com atenção aos
                detalhes, respeito à anatomia facial e cuidado exclusivo em todas as etapas do
                atendimento.
              </p>

              {/* Diferencial real: Google 5,0 (43 avaliações) */}
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-y border-[#E8DDD0] py-6">
                <div>
                  <div className="flex items-center gap-1.5" aria-label="Avaliação 5,0 de 5 estrelas no Google">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C9A96A] text-[#C9A96A]"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ml-1.5 font-editorial text-2xl font-medium text-[#1E2B26]">
                      {CLINIC_INFO.googleRating}
                    </span>
                  </div>
                  <p className="mt-1 text-xs tracking-wide text-[#5C5852]">
                    Avaliação Google ({CLINIC_INFO.googleReviewCount} avaliações)
                  </p>
                </div>

                <div className="hidden h-9 w-px bg-[#E8DDD0] sm:block" aria-hidden="true" />

                <div className="space-y-1.5 text-xs text-[#2B2B2B]/85 sm:text-[0.82rem]">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A96A]" strokeWidth={1.75} />
                    <span>{CLINIC_INFO.fullAddress}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#C9A96A]" strokeWidth={1.75} />
                    <span>Atendimento: {CLINIC_INFO.hours}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Coluna Marca — Logo 3D completa versão marfim harmonizada com o fundo */}
            <div data-reveal className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="w-full max-w-[380px] overflow-hidden border border-[#E8DDD0]/80 bg-[#F7F3EC] p-3">
                <img
                  src="/media/logo-marfim.png"
                  alt="Logo oficial Dra. Jaqueline Pedroso — Odontologia Estética"
                  width={380}
                  height={253}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVIÇOS EM DESTAQUE */}
      <section
        id="servicos"
        aria-labelledby="servicos-titulo"
        className="border-y border-[#E8DDD0] bg-[#E8DDD0]/35 py-20 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em] text-[#C9A96A]">
                Especialidades &amp; Cuidados
              </p>
              <h2
                id="servicos-titulo"
                className="mt-4 font-editorial text-4xl font-normal leading-[1.12] text-[#1E2B26] sm:text-5xl"
              >
                Tratamentos pensados para cada necessidade.
              </h2>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1E2B26]/80">
              Atendimento a convênios
            </p>
          </div>

          {/* Carro-chefe em destaque editorial */}
          {featuredService && (
            <div
              data-reveal
              className="mt-12 grid items-center gap-8 border border-[#1E2B26]/12 bg-[#1E2B26] p-8 text-[#F7F3EC] sm:p-11 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-[#C9A96A]">
                  Destaque do Consultório
                </span>
                <h3 className="mt-3 font-editorial text-3xl font-normal tracking-tight text-[#F7F3EC] sm:text-4xl">
                  {featuredService.name}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-[1.8] text-[#E8DDD0]/90 sm:text-[0.95rem]">
                  {featuredService.description}
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center gap-2.5 border border-[#C9A96A]/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F7F3EC] transition-colors duration-300 hover:bg-[#C9A96A] hover:text-[#1E2B26]"
                >
                  <span>Agendar avaliação</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          )}

          {/* Demais serviços em grade editorial limpa com divisórias sutis */}
          <div
            data-reveal
            className="mt-10 grid gap-x-10 gap-y-0 border-t border-[#1E2B26]/15 sm:grid-cols-2 lg:grid-cols-4"
          >
            {otherServices.map((service, index) => (
              <article
                key={service.name}
                className="flex flex-col justify-between border-b border-[#1E2B26]/12 py-7"
              >
                <div>
                  <span className="font-editorial text-sm tracking-widest text-[#C9A96A]">
                    {String(index + 2).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-normal leading-snug text-[#1E2B26]">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-[0.86rem] leading-[1.7] text-[#2B2B2B]/80">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GALERIA PEQUENA "O CONSULTÓRIO" (FOTOS REAIS EM FORMATO PEQUENO, SEM UPSCALE) */}
      <section
        id="galeria"
        aria-labelledby="galeria-titulo"
        className="bg-[#F7F3EC] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div data-reveal className="max-w-xl">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.26em] text-[#C9A96A]">
              Ambiente Real
            </p>
            <h2
              id="galeria-titulo"
              className="mt-3 font-editorial text-4xl font-normal leading-[1.12] text-[#1E2B26] sm:text-5xl"
            >
              O consultório
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
              Um espaço acolhedor na Vila Cristovam, em Limeira/SP, preparado para receber você com
              tranquilidade.
            </p>
          </div>

          {/* Grid compacto respeitando a resolução nativa (294x220) — máximo 260px por foto */}
          <div
            data-reveal
            className="mt-12 grid grid-cols-2 justify-items-center gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:justify-items-start"
          >
            {CLINIC_PHOTOS.map((photo) => (
              <figure key={photo.src} className="w-full max-w-[220px]">
                <div className="overflow-hidden border border-[#E8DDD0] bg-[#E8DDD0]/40">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={294}
                    height={220}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs tracking-wide text-[#5C5852]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA COMERCIAL */}
      <section
        id="contato"
        aria-labelledby="cta-titulo"
        className="bg-[#1E2B26] py-20 text-[#F7F3EC] sm:py-28"
      >
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <div data-reveal>
            <div className="mx-auto mb-6 h-px w-14 bg-[#C9A96A]" aria-hidden="true" />
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-[#C9A96A]">
              Atendimento Personalizado · Limeira/SP
            </p>
            <h2
              id="cta-titulo"
              className="mt-4 font-editorial text-4xl font-normal leading-[1.12] text-[#F7F3EC] sm:text-5xl lg:text-6xl"
            >
              Agende sua avaliação.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-[1.8] text-[#E8DDD0]/85 sm:text-base">
              Converse diretamente pelo WhatsApp para tirar dúvidas sobre horários, convênios e
              agendar sua consulta.
            </p>

            <div className="mt-9 flex justify-center">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-13 items-center gap-3 rounded-sm bg-[#F7F3EC] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1E2B26] transition-all duration-300 hover:bg-[#E8DDD0]"
              >
                <span>Agende sua avaliação</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9A96A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <p className="mt-8 text-xs tracking-wide text-[#E8DDD0]/65">
              {CLINIC_INFO.fullAddress} · {CLINIC_INFO.hours}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
