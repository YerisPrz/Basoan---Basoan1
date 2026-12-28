import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

export interface ProductDetail {
  number: string;
  title: string;
  headline: string;
  description: string;
  points: string[];
  image: string;
  reverse?: boolean;
}

/** Reutiliza el mismo diseño editorial para cada formato de producto. */
export function ProductDetailSection({
  number,
  title,
  headline,
  description,
  points,
  image,
  reverse = false
}: ProductDetail) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 overflow-hidden border-b border-ink-900/30 lg:grid-cols-2"
    >
      <div className={`flex flex-col justify-center space-y-4 bg-paper-50 p-5 sm:p-8 lg:p-10 ${reverse ? 'lg:order-2' : ''}`}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">{headline}</p>
        <h3 className="break-words font-outfit text-3xl font-black leading-tight text-ink-900 sm:text-5xl">
          <span className="mr-2 font-light opacity-25">{number}.</span>{title}
        </h3>
        <p className="max-w-xl text-base leading-relaxed text-ink-700">{description}</p>
        <ul className="space-y-2 pt-2">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-xs font-bold uppercase leading-relaxed text-ink-800">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-ink-900 text-paper-50">
                <Check size={12} strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={`relative min-h-56 overflow-hidden sm:min-h-72 ${reverse ? 'lg:order-1' : ''}`}>
        <EditorialImage src={image} alt={title} loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute bottom-3 right-3 bg-ink-900/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-white">
          Calidad Basoan · {number}
        </span>
      </div>
    </motion.section>
  );
}
