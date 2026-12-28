import { Eye, Package } from 'lucide-react';
import { useState } from 'react';
import { Category, DispensingType, Product } from '../types/pharmacy';

interface ProductCardProps {
  product: Product;
  category?: Category;
  onViewSheet: (product: Product) => void;
}

export function getDispensingLabel(dispensing: DispensingType): string {
  switch (dispensing) {
    case 'rx':
      return 'Sujeito a receita médica';
    case 'veterinary':
      return 'Uso veterinário';
    case 'otc':
      return 'Venda livre';
    case 'care':
      return 'Dermocosmética & Cuidados';
  }
}

export function ProductCard({ product, category, onViewSheet }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group flex flex-col justify-between rounded-xl border border-[#E3EBE6] bg-white p-4 shadow-[0_2px_10px_rgba(18,84,73,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#125449]/45 hover:shadow-md"
    >
      <div>
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg border border-[#EEF3F0] bg-white p-1">
          {!imgError ? (
            <img
              src={product.imageUrl}
              alt={`${product.name} — ${product.presentation}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F4F8F6] text-[#5A6D67]">
              <Package size={28} aria-hidden="true" />
              <span className="px-3 text-center text-xs">{product.name}</span>
            </div>
          )}
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#5A6D67]">
          <span className="max-w-[140px] truncate">
            {category?.shortName ?? 'Catálogo'}
          </span>
          <span aria-hidden="true">·</span>
          <span
            className={
              product.dispensing === 'rx'
                ? 'text-[#C2573A]'
                : product.dispensing === 'veterinary'
                  ? 'text-sky-700'
                  : 'text-[#125449]'
            }
          >
            {getDispensingLabel(product.dispensing)}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-[14.5px] font-bold leading-snug text-[#162C27]">
          {product.name}
        </h3>

        <p className="mt-1 text-[12px] font-medium text-[#4C605A]">
          {product.presentation}
        </p>

        <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-[#5A6D67]">
          {product.description}
        </p>
      </div>

      <div className="mt-4 border-t border-[#EDF3F0] pt-3">
        <button
          type="button"
          onClick={() => onViewSheet(product)}
          aria-label={`Ver ficha de ${product.name}`}
          className="inline-flex h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-[#CFE0D8] bg-[#F5FAF7] px-4 font-display text-[12px] font-bold tracking-wide text-[#125449] transition-colors hover:border-[#125449] hover:bg-[#125449] hover:text-white whitespace-nowrap cursor-pointer"
        >
          <Eye size={14} aria-hidden="true" />
          <span>VER FICHA</span>
        </button>
      </div>
    </article>
  );
}
