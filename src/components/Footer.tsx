import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';
import { PageId } from './Header';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onNavigatePage: (page: PageId) => void;
  onOpenLegal: (docType: LegalDocType) => void;
}

export function Footer({ onNavigatePage, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#14584C] text-white">
      <div className="mx-auto max-w-[1180px] px-4 pt-12 pb-8 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          {/* Coluna Marca */}
          <div className="md:col-span-4">
            <button
              type="button"
              onClick={() => onNavigatePage('inicio')}
              className="text-left cursor-pointer"
            >
              <BrandLogo variant="dark" compact />
            </button>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-[#D2E3DF]">
              A sua farmácia de confiança em Luanda, cuidando da saúde de todos.
            </p>

            {/* Ícones sociais discretos conforme referência visual */}
            <div className="mt-5 flex items-center gap-4 text-[#CFE0DC]">
              <button
                type="button"
                onClick={() => onNavigatePage('contactos')}
                aria-label="Contactos JfComercial (Facebook)"
                title="Aceder à página de Contactos da JfComercial"
                className="transition-colors hover:text-white cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('contactos')}
                aria-label="Contactos JfComercial (Twitter)"
                title="Aceder à página de Contactos da JfComercial"
                className="transition-colors hover:text-white cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('contactos')}
                aria-label="Contactos JfComercial (Instagram)"
                title="Aceder à página de Contactos da JfComercial"
                className="transition-colors hover:text-white cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </button>
            </div>
          </div>

          {/* Coluna Links rápidos */}
          <div className="md:col-span-4">
            <h3 className="font-display text-[14px] font-bold text-white">
              Links rápidos
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-[13px] text-[#CFE0DC]">
              <button
                type="button"
                onClick={() => onNavigatePage('inicio')}
                className="text-left transition-colors hover:text-white cursor-pointer"
              >
                Início
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('contactos')}
                className="text-left transition-colors hover:text-white cursor-pointer"
              >
                Contactos
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('produtos')}
                className="text-left transition-colors hover:text-white cursor-pointer"
              >
                Produtos
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-left transition-colors hover:text-white cursor-pointer"
              >
                Termos de Privacidade
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('sobre')}
                className="text-left transition-colors hover:text-white cursor-pointer"
              >
                Sobre Nós
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-left transition-colors hover:text-white cursor-pointer"
              >
                Política de Cookies
              </button>
            </div>
          </div>

          {/* Coluna Contactos */}
          <div className="md:col-span-4">
            <h3 className="font-display text-[14px] font-bold text-white">
              Contactos
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#CFE0DC]">
              <li className="flex items-center gap-2.5">
                <Phone size={15} aria-hidden="true" className="shrink-0 text-[#9AD3BE]" />
                <a
                  href={`tel:${(SITE_CONFIG.phoneNumber ?? '').replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-white hover:underline"
                >
                  {SITE_CONFIG.phoneNumber}
                </a>
              </li>
              {SITE_CONFIG.email && (
                <li className="flex items-center gap-2.5">
                  <Mail size={15} aria-hidden="true" className="shrink-0 text-[#9AD3BE]" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              )}
              <li className="flex items-center gap-2.5">
                <MapPin size={15} aria-hidden="true" className="shrink-0 text-[#9AD3BE]" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={15} aria-hidden="true" className="shrink-0 text-[#9AD3BE]" />
                <span>{SITE_CONFIG.schedule}</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center text-[12px] text-[#CFE0DC]">
          © 2026 JfComercial. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
