import { X } from 'lucide-react';
import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2620]/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#DCE5E0] bg-white p-6 text-[#162C27] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E4EDE8] pb-4">
          <h2 id="legal-modal-title" className="font-display text-[19px] font-bold text-[#162C27]">
            {isPrivacy
              ? 'Termos de Privacidade — JfComercial'
              : 'Política de Cookies & Utilização — JfComercial'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar documento legal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E0] bg-[#F7FAF8] text-[#4C605A] hover:border-[#125449] hover:text-[#162C27] cursor-pointer"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-[13px] leading-relaxed text-[#4C605A]">
          {isPrivacy ? (
            <>
              <p>
                A <strong className="text-[#162C27]">JfComercial</strong> (Luanda,
                Angola) trata os dados partilhados pelos utentes com estrita
                confidencialidade farmacêutica e segurança.
              </p>
              <p>
                <strong className="text-[#162C27]">1. Lista de pedido e preferências:</strong>{' '}
                Os itens adicionados à lista de pedido permanecem guardados no
                armazenamento local do navegador até ao envio voluntário pelo
                utente para o nosso canal oficial de atendimento.
              </p>
              <p>
                <strong className="text-[#162C27]">2. Atendimento e receitas médicas:</strong>{' '}
                Todas as solicitações enviadas via WhatsApp ({SITE_CONFIG.phoneNumber}) são analisadas exclusivamente por
                profissionais credenciados da JfComercial.
              </p>
            </>
          ) : (
            <>
              <p>
                Este website utiliza apenas armazenamento técnico local essencial
                para manter a sua lista de pedido e facilitar a navegação nas
                áreas da <strong className="text-[#162C27]">JfComercial</strong>.
              </p>
              <p>
                <strong className="text-[#162C27]">1. Medicamentos sujeitos a receita:</strong>{' '}
                A dispensa de medicamentos sujeitos a prescrição médica requer
                apresentação ou validação de receita médica válida junto da nossa
                equipa farmacêutica.
              </p>
              <p>
                <strong className="text-[#162C27]">2. Informação de saúde:</strong>{' '}
                As descrições apresentadas têm finalidade informativa e não
                substituem o aconselhamento clínico presencial ou farmacêutico.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
