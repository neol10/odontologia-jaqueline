import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOBILE_QUERY = '(max-width: 767px)';

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const beat1Ref = useRef<HTMLDivElement>(null);
  const beat2Ref = useRef<HTMLDivElement>(null);
  const beat3Ref = useRef<HTMLDivElement>(null);
  const beat4Ref = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_QUERY).matches;
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Detecta mudança de breakpoint (desktop vs mobile) para carregar somente 1 vídeo por vez
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Respeita prefers-reduced-motion dinamicamente
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const videoSrc = isMobile ? '/media/hero-mobile.mp4' : '/media/hero-web.mp4';
  const posterSrc = isMobile ? '/media/hero-mobile-poster.jpg' : '/media/hero-web-poster.jpg';

  // Master timeline única GSAP controlando vídeo + frases + overlays + CTA
  useGSAP(
    () => {
      if (reducedMotion) return;

      const section = sectionRef.current;
      const video = videoRef.current;
      const beat1 = beat1Ref.current;
      const beat2 = beat2Ref.current;
      const beat3 = beat3Ref.current;
      const beat4 = beat4Ref.current;
      const scrim = scrimRef.current;
      const scrollCue = scrollCueRef.current;
      const progressBar = progressBarRef.current;

      if (!section || !video || !beat1 || !beat2 || !beat3 || !beat4) return;

      let videoDuration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      let desiredTime = 0;
      let isSeeking = false;

      const applyVideoTime = (target: number) => {
        if (!video || videoDuration <= 0 || video.readyState < 1) return;
        const clamped = Math.max(0, Math.min(videoDuration - 0.04, target));
        desiredTime = clamped;

        if (isSeeking) return;
        if (Math.abs(video.currentTime - clamped) > 0.016) {
          isSeeking = true;
          try {
            video.currentTime = clamped;
          } catch {
            isSeeking = false;
          }
        }
      };

      const onSeeked = () => {
        isSeeking = false;
        if (videoDuration > 0 && Math.abs(video.currentTime - desiredTime) > 0.02) {
          applyVideoTime(desiredTime);
        }
      };

      const onLoadedMetadata = () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          videoDuration = video.duration;
          // Sincroniza imediatamente com o progresso atual da master timeline
          applyVideoTime(masterTl.progress() * videoDuration);
        }
      };

      video.addEventListener('seeked', onSeeked);
      video.addEventListener('loadedmetadata', onLoadedMetadata);
      video.addEventListener('loadeddata', onLoadedMetadata);

      // Garante vídeo pausado (sem autoplay convencional)
      video.pause();

      // Estados iniciais determinísticos dos beats
      gsap.set(beat1, { opacity: 1, y: 0, filter: 'blur(0px)' });
      gsap.set([beat2, beat3], { opacity: 0, y: 22, filter: 'blur(4px)' });
      gsap.set(beat4, { opacity: 0, y: 20, filter: 'blur(4px)', pointerEvents: 'none' });

      // UMA ÚNICA MASTER TIMELINE GSAP (duração normalizada 0 -> 10)
      const masterTl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: isMobile ? '+=260%' : '+=320%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate() {
          // REGRA OBRIGATÓRIA: videoTime = progresso normalizado da timeline × duração do vídeo
          const normalizedProgress = masterTl.progress();
          if (videoDuration > 0) {
            applyVideoTime(normalizedProgress * videoDuration);
          } else if (Number.isFinite(video.duration) && video.duration > 0) {
            videoDuration = video.duration;
            applyVideoTime(normalizedProgress * videoDuration);
          }

          if (progressBar) {
            progressBar.style.transform = `scaleX(${normalizedProgress})`;
          }
        },
      });

      // Indicador discreto de scroll desaparece no início da rolagem
      if (scrollCue) {
        masterTl.to(scrollCue, { opacity: 0, y: 8, duration: 0.7, ease: 'power1.out' }, 0);
      }

      // BEAT 1 (0.0 -> 2.4): "Sorrisos transformam vidas."
      // Visível no início (perfil 3/4, fundo verde escuro à esquerda) e sai suavemente
      masterTl.to(
        beat1,
        { opacity: 0, y: -18, filter: 'blur(4px)', duration: 0.85 },
        1.65
      );

      // BEAT 2 (2.4 -> 5.0): "Naturalidade em cada detalhe."
      // Sincronizado com o momento em que ela se vira para a câmera e inicia o sorriso
      masterTl
        .to(beat2, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85 }, 2.45)
        .to(beat2, { opacity: 0, y: -18, filter: 'blur(4px)', duration: 0.8 }, 4.35);

      // BEAT 3 (5.0 -> 7.4): "Harmonia, sem exagero."
      // Sincronizado com o sorriso pleno e abertura de luz
      masterTl
        .to(beat3, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85 }, 5.1)
        .to(beat3, { opacity: 0, y: -18, filter: 'blur(4px)', duration: 0.75 }, 6.85);

      // No desktop, suaviza o gradiente localizado quando o painel marfim claro surge à direita
      if (scrim && !isMobile) {
        masterTl.to(scrim, { opacity: 0.25, duration: 1.0 }, 7.0);
      }

      // BEAT 4 (7.4 -> 10.0): "Agende sua avaliação." + CTA final
      // No desktop, enquadrado sobre a área marfim revelada à direita; no mobile, na base
      masterTl
        .set(beat4, { pointerEvents: 'auto' }, 7.55)
        .to(beat4, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.0 }, 7.55)
        // Segura o quadro final estável até o fim do pin (10.0)
        .to({}, { duration: 1.45 }, 8.55);

      return () => {
        video.removeEventListener('seeked', onSeeked);
        video.removeEventListener('loadedmetadata', onLoadedMetadata);
        video.removeEventListener('loadeddata', onLoadedMetadata);
      };
    },
    {
      scope: sectionRef,
      dependencies: [isMobile, reducedMotion],
      revertOnUpdate: true,
    }
  );

  // Fallback estático para prefers-reduced-motion
  if (reducedMotion) {
    return (
      <section
        id="inicio"
        className="relative flex min-h-svh w-full items-end overflow-hidden bg-[#1E2B26] pt-24 pb-16 sm:items-center sm:py-28"
      >
        <img
          src={posterSrc}
          alt="Sorriso natural — Odontologia Estética Dra. Jaqueline Pedroso"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#15201C]/80 via-[#15201C]/35 to-[#15201C]/20 sm:bg-gradient-to-r sm:from-[#15201C]/80 sm:via-[#15201C]/40 sm:to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8">
          <div className="max-w-xl space-y-5 text-[#F7F3EC]">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#C9A96A]">
              {CLINIC_INFO.subtitle} · Limeira/SP
            </p>
            <h1 className="font-editorial text-4xl font-normal leading-[1.08] tracking-[-0.01em] hero-text-shadow sm:text-6xl">
              Sorrisos transformam vidas.
            </h1>
            <p className="font-editorial text-2xl italic text-[#E8DDD0] hero-text-shadow sm:text-3xl">
              Naturalidade em cada detalhe. Harmonia, sem exagero.
            </p>
            <div className="pt-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#F7F3EC] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E2B26] transition-colors hover:bg-[#E8DDD0]"
              >
                Agende sua avaliação
                <ArrowRight className="h-4 w-4 text-[#C9A96A]" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Apresentação cinematográfica — Dra. Jaqueline Pedroso"
      className="relative h-svh w-full overflow-hidden bg-[#1E2B26]"
    >
      {/* Vídeo fullscreen controlado exclusivamente pela master timeline GSAP */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />

      {/* Gradiente localizado discreto para legibilidade sem escurecer o vídeo inteiro */}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(21,32,28,0.68)_0%,rgba(21,32,28,0.22)_34%,rgba(21,32,28,0)_62%)] md:bg-[linear-gradient(100deg,rgba(21,32,28,0.58)_0%,rgba(21,32,28,0.18)_38%,rgba(21,32,28,0)_62%)]"
      />

      {/* Camada de Frases Sincronizadas */}
      <div className="relative z-10 mx-auto h-full w-full max-w-6xl px-6 sm:px-10">
        {/* BEAT 1 — H1 principal */}
        <div
          ref={beat1Ref}
          className="pointer-events-none absolute inset-x-6 bottom-16 max-w-lg will-change-[transform,opacity] md:inset-x-auto md:bottom-auto md:left-10 md:top-1/2 md:-translate-y-1/2"
        >
          <span className="mb-3 block text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[#C9A96A] hero-text-shadow">
            Odontologia Estética · Limeira/SP
          </span>
          <h1 className="font-editorial text-[2.65rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#F7F3EC] hero-text-shadow sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Sorrisos transformam vidas.
          </h1>
        </div>

        {/* BEAT 2 */}
        <div
          ref={beat2Ref}
          className="pointer-events-none absolute inset-x-6 bottom-16 max-w-md will-change-[transform,opacity] md:inset-x-auto md:bottom-16 md:left-10"
        >
          <div className="mb-3 h-px w-10 bg-[#C9A96A]/85" aria-hidden="true" />
          <p className="font-editorial text-[2.35rem] font-normal leading-[1.08] tracking-[-0.01em] text-[#F7F3EC] hero-text-shadow sm:text-5xl md:text-[3.4rem]">
            Naturalidade em cada detalhe.
          </p>
        </div>

        {/* BEAT 3 */}
        <div
          ref={beat3Ref}
          className="pointer-events-none absolute inset-x-6 bottom-16 max-w-md will-change-[transform,opacity] md:inset-x-auto md:bottom-16 md:left-10"
        >
          <div className="mb-3 h-px w-10 bg-[#C9A96A]/85" aria-hidden="true" />
          <p className="font-editorial text-[2.35rem] font-normal leading-[1.08] tracking-[-0.01em] text-[#F7F3EC] hero-text-shadow sm:text-5xl md:text-[3.4rem]">
            Harmonia, sem exagero.
          </p>
        </div>

        {/* BEAT 4 + CTA Final — Desktop enquadrado no painel marfim à direita; Mobile na base */}
        <div
          ref={beat4Ref}
          className="absolute inset-x-6 bottom-14 max-w-sm will-change-[transform,opacity] md:inset-x-auto md:bottom-auto md:right-8 md:top-1/2 md:w-[36%] md:max-w-[380px] md:-translate-y-1/2 lg:right-12"
        >
          <div className="mb-4 h-px w-12 bg-[#C9A96A]" aria-hidden="true" />
          <p className="font-editorial text-[2.5rem] font-normal leading-[1.06] tracking-[-0.01em] text-[#F7F3EC] hero-text-shadow md:text-[#1E2B26] md:hero-text-shadow-light sm:text-5xl lg:text-[3.5rem]">
            Agende sua avaliação.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#E8DDD0] hero-text-shadow md:text-[#2B2B2B]/80 md:[text-shadow:none]">
            Planejamento estético individualizado em Limeira/SP.
          </p>
          <div className="mt-7">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#F7F3EC] px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#1E2B26] shadow-lg transition-all duration-300 hover:bg-[#E8DDD0] md:bg-[#1E2B26] md:text-[#F7F3EC] md:hover:bg-[#2A3B34]"
            >
              <span>Agende sua avaliação</span>
              <ArrowRight
                className="h-4 w-4 text-[#C9A96A] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>
      </div>

      {/* Indicador discreto de rolagem (visível apenas no início) */}
      <div
        ref={scrollCueRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#F7F3EC]/85"
      >
        <span className="text-[0.62rem] font-medium uppercase tracking-[0.26em] hero-text-shadow">
          Role para continuar
        </span>
        <span className="h-6 w-px bg-gradient-to-b from-[#C9A96A] to-transparent" />
      </div>

      {/* Linha mínima de progresso na base do viewport */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/10"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#C9A96A]/85"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </section>
  );
}
