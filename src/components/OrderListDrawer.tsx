import { Check, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import { OrderItem } from '../types/pharmacy';
import {
  formatOrderSummaryText,
  getOrderSummaryStats,
} from '../utils/orderList';

interface OrderListDrawerProps {
  isOpen: boolean;
  items: OrderItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, nextQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
  onContinueBrowsing: () => void;
}

export function OrderListDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
  onContinueBrowsing,
}: OrderListDrawerProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedList, setCopiedList] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      setCopiedList(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const stats = getOrderSummaryStats(items);
  const summaryText = formatOrderSummaryText(items);
  const whatsappOrderUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, summaryText);

  const handleCopyList = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedList(true);
      setTimeout(() => setCopiedList(false), 2500);
    } catch {
      setCopiedList(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0C2620]/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
        data-testid="order-list-drawer"
        className="flex h-full w-full max-w-md flex-col border-l border-[#DCE5E0] bg-white text-[#162C27] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E4EDE8] bg-[#F7FAF8] px-5 py-4">
          <div>
            <h2
              id="order-drawer-title"
              className="font-display text-[17px] font-bold text-[#162C27]"
            >
              Lista de Pedido
            </h2>
            <p className="mt-0.5 font-mono text-[12px] tabular-nums text-[#5A6D67]">
              {stats.referencesCount} {stats.referencesCount === 1 ? 'referência' : 'referências'} ·{' '}
              {stats.totalUnits} {stats.totalUnits === 1 ? 'unidade' : 'unidades'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar lista de pedido"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E0] bg-white text-[#4C605A] hover:border-[#125449] hover:text-[#162C27] cursor-pointer"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE5E0] bg-[#F4F8F6] text-[#125449]">
                <ShoppingBag size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-[16px] font-bold text-[#162C27]">
                A sua lista de pedido está vazia
              </h3>
              <p className="mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-[#5A6D67]">
                Explore o catálogo de produtos, abra a ficha do medicamento e
                adicione à sua lista para envio rápido pelo WhatsApp.
              </p>
              <button
                type="button"
                onClick={onContinueBrowsing}
                className="mt-5 inline-flex h-[40px] items-center justify-center rounded-lg bg-[#125449] px-5 font-display text-[12.5px] font-bold text-white hover:bg-[#0D4239] cursor-pointer"
              >
                Explorar Produtos
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.productId}
                  data-testid={`order-item-${item.productId}`}
                  className="flex gap-3 rounded-xl border border-[#DCE5E0] bg-[#F7FAF8] p-3"
                >
                  <div className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4EDE8] bg-white p-1.5">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-display text-[12.5px] font-bold text-[#162C27]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#5A6D67]">
                          {item.presentation}
                        </p>
                        {item.dispensing === 'rx' && (
                          <p className="mt-1 text-[11px] font-semibold text-[#C2573A]">
                            Sujeito a receita médica
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId)}
                        aria-label={`Remover ${item.name}`}
                        className="rounded p-1 text-[#5A6D67] transition-colors hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label={`Diminuir quantidade de ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded text-[#162C27] hover:bg-[#EDF5F1] cursor-pointer"
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center font-mono text-[12px] font-semibold tabular-nums text-[#162C27]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label={`Aumentar quantidade de ${item.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded text-[#162C27] hover:bg-[#EDF5F1] cursor-pointer"
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-[11px] font-medium text-[#5A6D67]">
                        {item.categoryName}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E4EDE8] bg-[#F7FAF8] px-5 py-4">
            <div className="rounded-lg border border-[#DCE5E0] bg-white p-3 text-[12px] leading-relaxed text-[#4C605A]">
              <p className="font-display font-bold text-[#162C27]">
                Atendimento & Entregas 24h em Luanda
              </p>
              <p className="mt-1">
                Envie a sua lista pelo WhatsApp para confirmação imediata de
                disponibilidade e valor total pela nossa equipa.
              </p>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              {whatsappOrderUrl && (
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="order-whatsapp-send"
                  className="inline-flex h-[42px] w-full items-center justify-center rounded-lg bg-[#125449] px-5 font-display text-[12.5px] font-bold text-white hover:bg-[#0D4239]"
                >
                  Enviar Pedido pelo WhatsApp (+244 934 423 145)
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyList}
                data-testid="order-copy-summary"
                className="inline-flex h-[38px] w-full items-center justify-center gap-2 rounded-lg border border-[#CFDCD5] bg-white px-4 font-display text-[12px] font-semibold text-[#162C27] transition-colors hover:border-[#125449] cursor-pointer"
              >
                {copiedList ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedList ? 'Lista copiada' : 'Copiar resumo da lista'}</span>
              </button>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={onContinueBrowsing}
                  className="h-[36px] rounded-lg px-3 font-display text-[12px] font-semibold text-[#125449] hover:underline cursor-pointer"
                >
                  Continuar a consultar
                </button>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="h-[36px] rounded-lg px-3 text-[12px] font-semibold text-[#5A6D67] hover:text-red-600 cursor-pointer"
                  >
                    Limpar lista
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onClearAll();
                        setConfirmClear(false);
                      }}
                      className="h-[34px] rounded-lg bg-red-600 px-3 text-[11.5px] font-semibold text-white hover:bg-red-700 cursor-pointer"
                    >
                      Confirmar
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="h-[34px] rounded-lg border border-[#DCE5E0] bg-white px-3 text-[11.5px] text-[#4C605A] cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
