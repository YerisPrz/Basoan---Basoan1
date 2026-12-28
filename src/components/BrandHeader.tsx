import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Menu, Snowflake, X } from 'lucide-react';
import type { ActiveView } from '../types';
import { BrandLogo } from './BrandLogo';

interface BrandHeaderProps {
  view: ActiveView;
  onChangeView: (view: ActiveView) => void;
}

/** Identidad, titular editorial y navegación principal. */
export function BrandHeader({ view, onChangeView }: BrandHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems: { label: string; view: ActiveView }[] = [
    { label: 'Inicio', view: 'home' },
    { label: 'Producto', view: 'producto' },
    { label: 'Congelados', view: 'congelados' },
    { label: 'Contacto', view: 'contacto' }
  ];

  return (
    <>
      <header className="brand-header flex flex-col items-center justify-between gap-4 border-b border-ink-900/15 pb-4 sm:flex-row">
        <button
          type="button"
          onClick={() => onChangeView('home')}
          aria-label="Volver al inicio de Basoan"
          className="rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
        >
          <BrandLogo />
        </button>
        <div className="brand-header-meta flex flex-wrap items-center justify-center gap-3 text-[9px] font-black uppercase tracking-[0.16em] opacity-50 sm:gap-5">
          <span className="flex items-center gap-1.5"><MapPin size={12} /> Araba / Euskadi</span>
          <span>Est. 1998</span>
          <span className="bg-ink-900 px-2 py-1 text-[8px] text-white">Live Archive</span>
        </div>
      </header>

      <section className={`newspaper-masthead py-4 text-center sm:py-7 ${view === 'home' ? '' : 'newspaper-masthead-compact'}`}>
        <p className="brand-kicker mb-3 border-y border-ink-900/20 py-2 text-[8px] font-black uppercase tracking-[0.1em] text-ink-800 sm:text-[10px] sm:tracking-[0.25em]">
          Basoan Micológica <span className="px-1 text-gold-600">•</span>
          Especial de temporada <span className="px-1 text-gold-600">•</span>
          Araba, Euskadi
        </p>
        <motion.h1
          key={view}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => onChangeView('home')}
          className="hero-title cursor-pointer px-2 text-[clamp(1.75rem,8vw,2.5rem)] font-display font-medium uppercase leading-tight text-ink-900 sm:text-5xl md:text-6xl"
        >
          Solo hongos silvestres
        </motion.h1>
        <p className="brand-tagline mx-auto mt-2 max-w-xl px-2 font-display text-sm italic leading-relaxed text-gold-600 sm:mt-3 sm:text-xl">
          El sabor del bosque, seleccionado en origen.
        </p>
      </section>

      <nav
        aria-label="Navegación principal"
        className="primary-navigation sticky top-2 z-50 mx-auto w-full max-w-[22rem] rounded-2xl border border-ink-900/10 bg-paper-50/95 p-1.5 shadow-[0_8px_24px_rgba(26,26,26,0.10)] backdrop-blur-xl sm:w-fit sm:max-w-full sm:rounded-full sm:px-4 sm:py-2"
      >
        <button
          type="button"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-ink-900 sm:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-nav-links"
          aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        >
          {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          {mobileMenuOpen ? 'Cerrar menú' : 'Menú'}
        </button>
        <div
          id="primary-nav-links"
          className={`${mobileMenuOpen ? 'flex' : 'hidden'} flex-col items-stretch gap-1 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-x-5`}
        >
          {navItems.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => {
                onChangeView(item.view);
                setMobileMenuOpen(false);
              }}
              aria-current={view === item.view ? 'page' : undefined}
              className={`nav-link nav-link-mobile px-2 py-1 text-[9px] sm:text-xs ${item.view === 'congelados' ? 'nav-link-featured' : ''} ${view === item.view ? 'text-gold-600' : ''}`}
            >
              {item.view === 'congelados' && <Snowflake size={13} aria-hidden="true" />}
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
