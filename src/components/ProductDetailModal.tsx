import { AlertTriangle, Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getProductSpecialtyLocation } from '../data/catalogGroups16';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from '../data/siteConfig';
import { Category, OrderItem, Product } from '../types/pharmacy';
import { getDispensingLabel } from './ProductCard';

interface ProductDetailModalProps {
  product: Product | null;
  category?: Category;
  existingOrderItem?: OrderItem;
  onClose: () => void;
  onAddToOrder: (product: Product, quantity: number) => void;
  onUpdateOrderQuantity: (productId: string, quantity: number) => void;
  onOpenOrderList: () => void;
}

export function ProductDetailModal({
  product,
  category,
  existingOrderItem,
  onClose,
  onAddToOrder,
  onUpdateOrderQuantity,
  onOpenOrderList,
}: ProductDetailModalProps) {
  const [quantityToAdd, setQuantityToAdd] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setQuantityToAdd(1);
    setAddedFeedback(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappMessage = buildProductWhatsAppMessage(product);
  const whatsappUrl =
    buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, whatsappMessage) ?? '#';

  const handleAddClick = () => {
    onAddToOrder(product, quantityToAdd);
    setAddedFeedback(true);
    setQuantityToAdd(1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2620]/60 p-3 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        data-testid="product-detail-modal"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#DCE5E0] bg-white text-[#162C27] shadow-2xl"
      >
        {/* Cabeçalho da ficha */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4EDE8] bg-[#F7FAF8] px-5 py-4 sm:px-6">
          <div>
            <p className="text-[12px] font-semibold text-[#5A6D67]">
              {category?.name ?? 'Catálogo'} <span aria-hidden="true">·</span>{' '}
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
            </p>
            <h2
              id="product-modal-title"
              className="mt-1 font-display text-[20px] font-bold text-[#162C27] sm:text-[22px]"
            >
              {product.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar ficha do produto"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE5E0] bg-white text-[#4C605A] transition-colors hover:border-[#125449] hover:text-[#162C27] cursor-pointer"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        {/* Corpo da ficha */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-[#E4EDE8] bg-white p-1.5">
                <img
                  src={product.imageUrl}
                  alt={`${product.name} — ${product.presentation}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>

              {(product.dispensing === 'rx' || product.dispensing === 'veterinary') && (
                <div className="mt-3 rounded-lg border border-[#E6B8A9] bg-[#FDF5F2] p-3 text-[12px] leading-relaxed text-[#7D321F]">
                  <div className="flex items-start gap-2">
                    <AlertTriangle size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-[#E06C4E]" />
                    <span>
                      {product.dispensing === 'veterinary'
                        ? 'Produto de uso exclusivamente veterinário. Não administrar em humanos.'
                        : 'Medicamento sujeito a receita médica. Envie a sua receita pelo WhatsApp para validação farmacêutica.'}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="md:col-span-7">
              <dl className="divide-y divide-[#E4EDE8] rounded-xl border border-[#DCE5E0] bg-[#F7FAF8] text-sm">
                {(() => {
                  const loc = getProductSpecialtyLocation(product.id);
                  return (
                    <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                      <dt className="text-[12px] font-semibold text-[#5A6D67]">Secção / Categoria</dt>
                      <dd className="col-span-2 text-[12px] font-semibold text-[#162C27]">
                        {loc
                          ? `${loc.group.title} › ${loc.subcategory.title}`
                          : category?.name ?? 'Catálogo Geral'}
                      </dd>
                    </div>
                  );
                })()}

                {product.brand && (
                  <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                    <dt className="text-[12px] font-semibold text-[#5A6D67]">Marca</dt>
                    <dd className="col-span-2 text-[12px] font-semibold text-[#162C27]">
                      {product.brand}
                    </dd>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                  <dt className="text-[12px] font-semibold text-[#5A6D67]">Apresentação</dt>
                  <dd className="col-span-2 text-[12px] font-semibold text-[#162C27]">
                    {product.presentation}
                  </dd>
                </div>

                {product.dosage && (
                  <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                    <dt className="text-[12px] font-semibold text-[#5A6D67]">Dosagem</dt>
                    <dd className="col-span-2 font-mono text-[12px] font-semibold text-[#162C27]">
                      {product.dosage}
                    </dd>
                  </div>
                )}

                {product.activeIngredient && (
                  <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                    <dt className="text-[12px] font-semibold text-[#5A6D67]">Princípio ativo</dt>
                    <dd className="col-span-2 text-[12px] font-semibold text-[#162C27]">
                      {product.activeIngredient}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-4 space-y-3 text-[12.5px] leading-relaxed text-[#4C605A]">
                <div>
                  <h3 className="font-display font-bold text-[#162C27]">Descrição</h3>
                  <p className="mt-1">{product.description}</p>
                </div>

                {product.officialIndication && (
                  <div>
                    <h3 className="font-display font-bold text-[#162C27]">Finalidade</h3>
                    <p className="mt-1">{product.officialIndication}</p>
                  </div>
                )}

                {product.warnings && (
                  <div>
                    <h3 className="font-display font-bold text-[#162C27]">Advertência</h3>
                    <p className="mt-1">{product.warnings}</p>
                  </div>
                )}
              </div>

              {/* Controlo de quantidade */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#DCE5E0] bg-[#F4F8F6] px-3.5 py-2.5">
                {existingOrderItem ? (
                  <>
                    <span className="text-[12.5px] text-[#354943]">
                      Na sua lista de pedido:{' '}
                      <strong className="font-mono tabular-nums text-[#162C27]">
                        {existingOrderItem.quantity} un.
                      </strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateOrderQuantity(product.id, existingOrderItem.quantity - 1)
                        }
                        aria-label={`Diminuir quantidade de ${product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5E0] bg-white text-[#162C27] hover:border-[#125449] cursor-pointer"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="min-w-[24px] text-center font-mono text-[12.5px] font-semibold tabular-nums text-[#162C27]">
                        {existingOrderItem.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateOrderQuantity(product.id, existingOrderItem.quantity + 1)
                        }
                        aria-label={`Aumentar quantidade de ${product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5E0] bg-white text-[#162C27] hover:border-[#125449] cursor-pointer"
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={onOpenOrderList}
                        className="ml-2 font-display text-[12px] font-bold text-[#125449] hover:underline cursor-pointer"
                      >
                        Ver lista
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-[12.5px] font-medium text-[#354943]">
                      Quantidade a adicionar
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuantityToAdd((q) => Math.max(1, q - 1))}
                        aria-label="Diminuir quantidade"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5E0] bg-white text-[#162C27] hover:border-[#125449] cursor-pointer"
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="min-w-[24px] text-center font-mono text-[12.5px] font-semibold tabular-nums text-[#162C27]">
                        {quantityToAdd}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantityToAdd((q) => Math.min(99, q + 1))}
                        aria-label="Aumentar quantidade"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE5E0] bg-white text-[#162C27] hover:border-[#125449] cursor-pointer"
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>

              {addedFeedback && (
                <div
                  role="status"
                  className="mt-3 flex items-center justify-between rounded-lg border border-[#BFE0CE] bg-[#EFF8F3] px-3.5 py-2 text-[12px] text-[#162C27]"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Check size={14} aria-hidden="true" className="text-[#125449]" />
                    Produto adicionado à sua lista de pedido.
                  </span>
                  <button
                    type="button"
                    onClick={onOpenOrderList}
                    className="font-display font-bold text-[#125449] hover:underline cursor-pointer"
                  >
                    Ver lista
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Botões de ação */}
        <div className="grid grid-cols-1 gap-3 border-t border-[#E4EDE8] bg-[#F7FAF8] px-5 py-4 sm:grid-cols-2 sm:px-6">
          <button
            type="button"
            onClick={handleAddClick}
            data-testid="modal-add-to-order"
            className="inline-flex h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CFDCD5] bg-white px-5 font-display text-[12.5px] font-bold tracking-wide text-[#162C27] transition-colors hover:border-[#125449] hover:text-[#125449] whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span>ADICIONAR AO PEDIDO</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="modal-whatsapp-consult"
            className="inline-flex h-[44px] items-center justify-center gap-2 rounded-lg bg-[#125449] px-5 font-display text-[12.5px] font-bold tracking-wide text-white transition-colors hover:bg-[#0D4239] whitespace-nowrap"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.39 5.078 5.203-1.359c1.469.797 3.125 1.219 4.828 1.219 5.516 0 9.969-4.453 9.969-9.969 0-2.656-1.031-5.156-2.906-7.031A9.896 9.896 0 0 0 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.359-5.156-4.563-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
            </svg>
            <span>CONSULTAR NO WHATSAPP</span>
          </a>
        </div>
      </div>
    </div>
  );
}
