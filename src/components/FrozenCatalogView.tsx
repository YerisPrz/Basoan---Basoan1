import { useCallback, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, LogOut, MessageSquare, Pencil, Plus } from 'lucide-react';
import { frozenMushrooms as initialMushrooms, type FrozenMushroom } from '../data/frozenMushrooms';
import { EditorialImage } from './EditorialImage';
import { MushroomEditor } from './MushroomEditor';

interface FrozenCatalogViewProps {
  isAdmin: boolean;
  onAdminLogout: () => void;
  onContact: (productName?: string) => void;
}

/** Carga el inventario público desde el servidor y no muestra especies descontinuadas. */
export function FrozenCatalogView({ isAdmin, onAdminLogout, onContact }: FrozenCatalogViewProps) {
  const [mushrooms, setMushrooms] = useState<FrozenMushroom[]>(initialMushrooms.filter((mushroom) => mushroom.status !== 'discontinued'));
  const [loadError, setLoadError] = useState('');
  const [editorMushroom, setEditorMushroom] = useState<FrozenMushroom | null>();

  const refreshCatalog = useCallback(async () => {
    const endpoint = isAdmin ? '/api/admin/mushrooms' : '/api/mushrooms';
    const response = await fetch(endpoint);
    if (!response.ok) {
      if (response.status === 401) throw new Error('La sesión admin venció. Vuelve a ingresar desde #admin.');
      throw new Error('No se pudo consultar el catálogo.');
    }
    setMushrooms(await response.json() as FrozenMushroom[]);
    setLoadError('');
  }, [isAdmin]);

  useEffect(() => {
    if (import.meta.env.VITE_STATIC_SITE === 'true') return;

    let active = true;

    refreshCatalog().catch((cause: unknown) => {
      if (active) {
        setLoadError(cause instanceof Error
          ? cause.message
          : 'No se pudo actualizar el inventario. Contacta con Basoan.');
      }
    });

    return () => { active = false; };
  }, [refreshCatalog]);

  async function handleAdminLogout() {
    try {
      const response = await fetch('/api/admin/logout', { method: 'POST' });
      if (!response.ok) throw new Error('No se pudo cerrar la sesión.');
      onAdminLogout();
    } catch (cause) {
      setLoadError(cause instanceof Error ? cause.message : 'No se pudo cerrar la sesión.');
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-w-0 space-y-5 sm:space-y-7"
    >
      <header className="relative isolate overflow-hidden rounded-xl border border-ink-900/20 bg-ink-900 px-4 py-8 text-center text-white shadow-[0_14px_36px_rgba(26,26,26,0.18)] sm:px-8 sm:py-12">
        <div className="absolute inset-0 -z-10">
          <EditorialImage
            src={mushrooms.find((mushroom) => mushroom.id === 'mezcla-setas-boletus')?.image ?? ''}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <p className="text-[9px] font-black uppercase tracking-[0.16em] text-amber-200 sm:text-[10px] sm:tracking-[0.25em]">Selección especial · Edición Basoan</p>
        <h2 className="mt-2 font-display text-[clamp(2.5rem,12vw,3.75rem)] uppercase leading-none sm:text-5xl md:text-6xl">Congelados</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
          Setas seleccionadas y presentaciones profesionales para tu cocina durante todo el año.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-900/20 pb-2 text-[9px] font-black uppercase tracking-wider text-ink-700 sm:text-[10px] sm:tracking-[0.18em]">
        <span>Selección de productos</span>
        <span>{mushrooms.length} referencias</span>
      </div>

      {isAdmin && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold-600/30 bg-gold-600/10 p-3 sm:p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-800">Modo administrador · edita el catálogo aquí</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setEditorMushroom(null)} className="btn-primary">
              <Plus size={15} /> Agregar producto
            </button>
            <button type="button" onClick={handleAdminLogout} className="min-h-11 rounded-full border border-ink-900/20 px-4 text-[10px] font-bold uppercase tracking-wider">
              <LogOut size={14} className="mr-1 inline" /> Salir
            </button>
          </div>
        </div>
      )}

      {isAdmin && editorMushroom !== undefined && (
        <MushroomEditor
          key={editorMushroom?.id ?? 'new'}
          mushroom={editorMushroom ?? undefined}
          onCancel={() => setEditorMushroom(undefined)}
          onSaved={async () => {
            await refreshCatalog();
            setEditorMushroom(undefined);
          }}
        />
      )}

      {loadError && <p role="status" className="border-l-2 border-gold-600 bg-gold-600/10 p-3 text-sm text-ink-800">{loadError}</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
        {mushrooms.map((mushroom, index) => (
          <article key={mushroom.id} className={`catalog-entry group min-w-0 ${mushroom.status === 'discontinued' ? 'opacity-60' : ''}`}>
            <div className="catalog-entry-image relative aspect-[16/10] overflow-hidden bg-paper-200">
              <EditorialImage
                src={mushroom.image}
                alt={`${mushroom.commonName} — ${mushroom.name}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-paper-50/95 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-ink-800">
                {mushroom.commonName}
              </span>
              <span className="absolute bottom-3 right-3 bg-ink-900/85 px-2 py-1 font-mono text-[8px] uppercase tracking-widest text-white">
                Ref. {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="break-words font-outfit text-xl font-bold leading-tight text-ink-900 sm:text-2xl">{mushroom.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">{mushroom.description}</p>
              <div className="mt-4 border-t border-ink-900/10 pt-3">
                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-gold-700">Ideas para tu carta</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-700">{mushroom.use}</p>
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                {isAdmin && (
                  <span className="text-[9px] font-black uppercase tracking-wider text-gold-700">
                    Estado interno: {mushroom.status === 'available'
                      ? 'Disponible'
                      : mushroom.status === 'unavailable'
                        ? 'Agotado / consultar'
                        : mushroom.status === 'pending'
                          ? 'Por confirmar'
                          : 'Descontinuado'}
                  </span>
                )}
                {isAdmin ? (
                  <button
                    type="button"
                    onClick={() => setEditorMushroom(mushroom)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ink-900/20 px-3 py-2 text-[10px] font-bold uppercase tracking-wider hover:bg-ink-900/5"
                  >
                    <Pencil size={13} /> Editar
                  </button>
                ) : mushroom.status !== 'discontinued' && (
                  <button
                    type="button"
                    onClick={() => onContact(mushroom.name)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-paper-50 transition-colors hover:bg-gold-700"
                  >
                    Contacto <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="catalog-contact flex flex-col items-center gap-3 rounded-2xl px-4 py-7 text-center sm:py-9">
        <p className="text-[9px] font-black uppercase tracking-[0.22em] text-gold-700">Atención profesional</p>
        <p className="font-display text-2xl italic text-ink-900 sm:text-3xl">Hablemos de tu próxima carta.</p>
        <p className="max-w-xl text-sm leading-relaxed text-ink-700">
          Para solicitar información sobre productos, formatos y fichas técnicas, nuestro equipo está a tu disposición.
        </p>
        <button type="button" onClick={() => onContact()} className="btn-primary mt-1">
          Ir a contacto <MessageSquare size={16} />
        </button>
      </div>
    </motion.section>
  );
}
