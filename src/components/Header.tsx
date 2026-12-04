import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';

const NAV_LINKS = [
  { href: '#apresentacao', label: 'Consultório' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#galeria', label: 'O Espaço' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [isSolid, setIsSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero-sentinel-end');
    if (!heroEl) {
      const onScroll = () => setIsSolid(window.scrollY > window.innerHeight * 0.85);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const onScroll = () => {
      const rect = heroEl.getBoundingClientRect();
      // Torna o header sólido assim que a seção abaixo do hero começa a entrar na viewport
      setIsSolid(rect.top <= window.innerHeight * 0.85);
    };

    const observer = new IntersectionObserver(onScroll, {
      threshold: 0,
      rootMargin: '0px 0px -15% 0px',
    });

    observer.observe(heroEl);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isSolid
            ? 'bg-[#F7F3EC]/95 text-[#1E2B26] border-b border-[#E8DDD0] backdrop-blur-md shadow-[0_1px_16px_rgba(30,43,38,0.06)]'
            : 'bg-gradient-to-b from-[#15201C]/50 via-[#15201C]/18 to-transparent text-[#F7F3EC]'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8 md:h-20">
          {/* Marca: somente o monograma JP recortado sem fundo + texto editorial */}
          <a
            href="#inicio"
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A96A]"
            aria-label="Início — Dra. Jaqueline Pedroso Odontologia Estética"
          >
            <img
              src="/media/monograma-jp.png"
              alt="Monograma JP"
              width={44}
              height={36}
              className="h-8 w-auto object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-9"
            />
            <div className="flex flex-col leading-none">
              <span
                className={`font-editorial text-[1.15rem] font-medium tracking-[0.02em] transition-colors sm:text-[1.28rem] ${
                  isSolid ? 'text-[#1E2B26]' : 'text-[#F7F3EC] hero-text-shadow'
                }`}
              >
                {CLINIC_INFO.name}
              </span>
              <span
                className={`mt-1 text-[0.6rem] font-medium uppercase tracking-[0.24em] transition-colors ${
                  isSolid ? 'text-[#5C5852]' : 'text-[#E8DDD0]/90 hero-text-shadow'
                }`}
              >
                {CLINIC_INFO.subtitle}
              </span>
            </div>
          </a>

          {/* Navegação Desktop */}
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[0.8rem] font-medium tracking-[0.09em] uppercase transition-colors duration-200 ${
                  isSolid
                    ? 'text-[#2B2B2B]/80 hover:text-[#1E2B26]'
                    : 'text-[#F7F3EC]/90 hover:text-[#C9A96A] hero-text-shadow'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center rounded-sm px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-all duration-300 ${
                isSolid
                  ? 'bg-[#1E2B26] text-[#F7F3EC] hover:bg-[#283932]'
                  : 'border border-[#C9A96A]/75 bg-[#1E2B26]/55 text-[#F7F3EC] backdrop-blur-xs hover:bg-[#1E2B26]/85 hover:border-[#C9A96A]'
              }`}
            >
              Agendar avaliação
            </a>
          </nav>

          {/* Botão Menu Mobile (área de toque mínima 44x44) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={`flex h-11 w-11 items-center justify-center rounded-sm transition-colors md:hidden ${
              isSolid
                ? 'text-[#1E2B26] hover:bg-[#E8DDD0]/60'
                : 'text-[#F7F3EC] hover:bg-white/10'
            }`}
          >
            <Menu className="h-6 w-6" strokeWidth={1.6} />
          </button>
        </div>
      </header>

      {/* Menu Mobile Compacto */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        className={`fixed inset-0 z-[60] transition-opacity duration-300 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#15201C]/70 backdrop-blur-xs"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`absolute right-0 top-0 flex h-full w-[82%] max-w-[320px] flex-col justify-between bg-[#1E2B26] px-7 py-6 text-[#F7F3EC] shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#C9A96A]/20 pb-5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/media/monograma-jp.png"
                  alt="Monograma JP"
                  width={36}
                  height={29}
                  className="h-7 w-auto object-contain"
                />
                <span className="font-editorial text-lg tracking-wide text-[#F7F3EC]">
                  {CLINIC_INFO.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fechar menu"
                className="flex h-11 w-11 items-center justify-center rounded-sm text-[#E8DDD0] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1" aria-label="Links mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center border-b border-white/8 font-editorial text-2xl font-normal tracking-wide text-[#F7F3EC]/95 transition-colors hover:text-[#C9A96A]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-[#C9A96A]/20 pt-6">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center rounded-sm bg-[#C9A96A] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1E2B26] transition-colors hover:bg-[#d5b97f]"
            >
              Agende sua avaliação
            </a>
            <p className="text-xs leading-relaxed text-[#E8DDD0]/75">
              {CLINIC_INFO.address}
              <br />
              {CLINIC_INFO.hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
