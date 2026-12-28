import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ProductOption {
  number: string;
  title: string;
  description: string;
  details: string[];
}

interface ProductCategory {
  id: string;
  label: string;
  description: string;
  products: ProductOption[];
}

const categories: ProductCategory[] = [
  {
    id: 'fresco',
    label: 'Fresco',
    description: 'Presentaciones para trabajar el producto fresco en cocina profesional.',
    products: [
      {
        number: '01',
        title: 'Entero',
        description: 'Setas frescas presentadas enteras, para elaboraciones donde su forma y textura son protagonistas.',
        details: ['Selección según campaña', 'Para restauración y distribución']
      },
      {
        number: '02',
        title: 'Laminado',
        description: 'Una presentación práctica para preparar salteados, guarniciones y otras recetas.',
        details: ['Corte laminado', 'Consulta las especies disponibles']
      },
      {
        number: '03',
        title: 'Troceado',
        description: 'Setas frescas troceadas para incorporar directamente a distintas elaboraciones.',
        details: ['Corte troceado', 'Consulta las especies disponibles']
      }
    ]
  },
  {
    id: 'deshidratado',
    label: 'Deshidratado',
    description: 'Aromas concentrados que dan profundidad a fondos, salsas y guisos.',
    products: [
      {
        number: '01',
        title: 'Boletus deshidratado',
        description: 'Una referencia versátil para enriquecer arroces, fondos, salsas y guisos.',
        details: ['Aroma concentrado', 'Rehidratar antes de utilizar']
      }
    ]
  },
  {
    id: 'conservas',
    label: 'Conservas',
    description: 'Elaboraciones micológicas listas para sumar a tu cocina.',
    products: [
      {
        number: '01',
        title: 'Hongos en aceite',
        description: 'Una opción práctica para tapas, guarniciones y otras elaboraciones.',
        details: ['Para tapas y guarniciones', 'Consulta presentación y ficha técnica']
      }
    ]
  },
  {
    id: 'gourmet',
    label: 'Gourmet',
    description: 'Especialidades para aportar un toque micológico a tu carta.',
    products: [
      {
        number: '01',
        title: 'Aceite de trufa',
        description: 'Un toque aromático para terminar platos de pasta, arroces, huevos y cremas.',
        details: ['Para acabados y salsas', 'Consulta presentación y ficha técnica']
      },
      {
        number: '02',
        title: 'Mousse de boletus',
        description: 'Una propuesta para presentar sobre tostas, canapés y aperitivos.',
        details: ['Para aperitivos', 'Consulta presentación y ficha técnica']
      }
    ]
  }
];

interface ProductsViewProps {
  onContact: (productName?: string) => void;
}

/** Presenta las opciones de producto agrupadas por categoría. */
export function ProductsView({ onContact }: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="min-w-0 space-y-5 sm:space-y-7"
    >
      <header className="product-masthead border-y-4 border-double border-ink-900 py-5 text-center sm:py-7">
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gold-700">Selección Basoan</p>
        <h2 className="mt-1 font-display text-[clamp(2rem,9vw,3rem)] uppercase leading-tight sm:text-5xl">Nuestros productos</h2>
        <p className="mx-auto mt-2 max-w-2xl px-3 text-sm text-ink-700">
          Explora las categorías y consulta las opciones para tu cocina.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Categorías de producto"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {categories.map((category) => (
          <button
            key={category.id}
            id={`tab-${category.id}`}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category.id}
            aria-controls={`panel-${category.id}`}
            onClick={() => setSelectedCategory(category.id)}
            className={`min-h-12 rounded-lg border px-2 py-2 text-[10px] font-black uppercase tracking-wide transition-colors sm:px-3 sm:text-sm sm:tracking-wider ${
              selectedCategory === category.id
                ? 'border-ink-900 bg-ink-900 text-paper-50 shadow-[3px_3px_0px_rgba(164,132,61,0.65)]'
                : 'border-ink-900/15 bg-white text-ink-800 hover:border-gold-600 hover:text-gold-700'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {categories.map((category) => (
        <section
          key={category.id}
          id={`panel-${category.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          hidden={selectedCategory !== category.id}
          className="space-y-4"
        >
          <header className="flex flex-col gap-1 border-b border-ink-900/20 pb-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gold-700">Categoría seleccionada</p>
              <h3 className="mt-1 font-display text-3xl uppercase">{category.label}</h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-ink-700">{category.description}</p>
          </header>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((product) => (
              <motion.article
                key={`${category.id}-${product.number}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full flex-col rounded-xl border border-ink-900/15 bg-white p-4 shadow-[0_8px_24px_rgba(26,26,26,0.05)] sm:p-5"
              >
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gold-700">
                  {category.label} · {product.number}
                </p>
                <h4 className="mt-2 font-outfit text-2xl font-black leading-tight text-ink-900">{product.title}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{product.description}</p>
                <ul className="mt-4 space-y-2 border-t border-ink-900/10 pt-3">
                  {product.details.map((detail) => (
                    <li key={detail} className="text-[10px] font-bold uppercase tracking-wide text-ink-700">
                      <span className="mr-2 text-gold-700">•</span>{detail}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onContact(product.title)}
                  className="mt-5 inline-flex min-h-11 items-center justify-between gap-3 rounded-lg border border-ink-900/15 px-3 text-[10px] font-black uppercase tracking-wider text-ink-900 transition-colors hover:border-ink-900 hover:bg-ink-900 hover:text-white"
                >
                  Consultar producto <ArrowRight size={15} />
                </button>
              </motion.article>
            ))}
          </div>
        </section>
      ))}
    </motion.section>
  );
}
