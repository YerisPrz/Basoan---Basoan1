import { motion } from 'motion/react';
import { ArrowRight, Globe, ShieldCheck } from 'lucide-react';
import type { ActiveView } from '../types';
import { EditorialImage } from './EditorialImage';

interface HomeViewProps {
  onChangeView: (view: ActiveView) => void;
}

/** Presentación breve de Basoan y accesos a catálogo y productos. */
export function HomeView({ onChangeView }: HomeViewProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 md:gap-4 lg:grid-cols-12 lg:gap-8"
    >
      <div className="min-w-0 space-y-5 lg:col-span-5">
        <article className="premium-card relative space-y-4 bg-white/80 p-4 sm:p-7">
          <span className="absolute right-3 top-3 text-[9px] font-bold opacity-25">REF:BSN-026</span>
          <div className="flex items-center gap-3 text-ink-900">
            <span className="h-7 w-1.5 bg-gold-600" />
            <h2 className="font-outfit text-lg font-black uppercase tracking-tight">Filosofía Basoan</h2>
          </div>
          <p className="bg-gold-600/10 p-3 text-[10px] font-black uppercase leading-relaxed tracking-wider text-gold-700">
            Estado de temporada: Boletus edulis &amp; Amanita
          </p>
          <p className="text-base leading-relaxed text-ink-800">
            Nuestra labor comienza cuando el sol aún no ha salido. En los bosques de Araba,
            seleccionamos los tesoros que la tierra ofrece y respetamos su ciclo natural.
          </p>
          <p className="text-sm leading-relaxed text-ink-800">
            Exportamos frescura. Cada pedido se gestiona como una pieza de artesanía micológica.
          </p>
          <button
            type="button"
            onClick={() => onChangeView('congelados')}
            className="btn-primary w-full sm:w-auto"
          >
            Ver catálogo congelado <ArrowRight size={16} />
          </button>
        </article>

        <article className="premium-card bg-white/80 p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-3">
            <ShieldCheck size={28} className="text-gold-600" />
            <h3 className="font-outfit text-sm font-black uppercase tracking-wider">Pureza garantizada</h3>
          </div>
          <p className="text-xs leading-relaxed text-ink-700">
            Selección por especie y grado de maduración para ofrecer un producto cuidado desde su origen.
          </p>
        </article>
      </div>

      <div className="min-w-0 space-y-5 lg:col-span-7">
        <button
          type="button"
          onClick={() => onChangeView('producto')}
          className="premium-card group relative block w-full overflow-hidden bg-white p-2 text-left"
          aria-label="Ver formatos de producto"
        >
          <EditorialImage
            src="https://images.unsplash.com/photo-1590487053356-912b7f0de209?q=80&w=1200"
            alt="Setas silvestres"
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute bottom-5 left-5 bg-paper-50 px-4 py-2 text-[10px] font-black uppercase tracking-widest">
            Explorar productos
          </span>
        </button>

        <div className="grid grid-cols-2 border-t-2 border-ink-900/70 pt-4">
          <div className="space-y-2 pr-3">
            <h3 className="text-[9px] font-black uppercase tracking-widest text-ink-700">Selección cuidadosa</h3>
            <p className="font-display text-2xl sm:text-3xl">Desde el origen</p>
          </div>
          <div className="space-y-2 border-l border-ink-900/30 pl-4">
            <h3 className="text-[9px] font-black uppercase tracking-widest text-ink-700">Alcance</h3>
            <Globe size={24} strokeWidth={1.5} className="text-gold-600" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-ink-700">Logística global</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
