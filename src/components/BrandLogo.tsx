interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className={`brand-logo-plate ${compact ? 'brand-logo-plate-compact' : ''}`}>
      <img
        src="/Basoan---Basoan1/basoan-brand.png"
        alt="Basoan — Caprichos del bosque"
        draggable={false}
        className="brand-logo-art"
      />
    </span>
  );
}
