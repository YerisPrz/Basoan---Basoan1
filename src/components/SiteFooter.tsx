import { motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

/** Pie de página con los datos legales y de origen de la empresa. */
export function SiteFooter() {
  return (
    <>
      <footer className="flex flex-col items-center justify-between gap-5 border-t border-ink-900/20 pt-6 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <BrandLogo compact />
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.2em]">Respeto forestal · 2026</p>
            <p className="mt-1 font-mono text-[9px] text-ink-700">RGSEAA: 21.26146/VI</p>
          </div>
        </div>
        <p className="max-w-sm text-[9px] uppercase leading-relaxed text-ink-700">
          Basoan Micológica S.L.U. · NIF B01507284 · Vitoria-Gasteiz, Araba
        </p>
        <p className="text-[9px] font-bold uppercase text-ink-700">UE NextGeneration</p>
      </footer>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        className="text-center text-[8px] font-black uppercase tracking-[0.35em] text-ink-900"
      >
        Basoan · Basque Country · 1998
      </motion.p>
    </>
  );
}
