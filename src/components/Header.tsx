import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

export type PageId = 'inicio' | 'produtos' | 'sobre' | 'contactos';

interface HeaderProps {
  activePage: PageId;
  onNavigatePage: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'inicio', label: 'Início' },
  { id: 'produtos', label: 'Produtos' },
  { id: 'sobre', label: 'Sobre Nós' },
  { id: 'contactos', label: 'Contactos' },
];

export function Header({
  activePage,
  onNavigatePage,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phoneHref = SITE_CONFIG.phoneNumber
    ? `tel:${SITE_CONFIG.phoneNumber.replace(/\s+/g, '')}`
    : '#contactos';

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4EDE8] bg-white">
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleNavClick('inicio')}
          aria-label="JfComercial — Ir para Início"
          className="shrink-0 text-left cursor-pointer focus-visible:rounded-lg"
        >
          <BrandLogo variant="light" />
        </button>

        {/* Navegação principal desktop — exactamente os 4 itens das imagens */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                data-testid={`nav-${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[14px] transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'font-bold text-[#162C27]'
                    : 'font-medium text-[#4A5E58] hover:text-[#125449]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#E06C4E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Acções direitas: Ligar */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={phoneHref}
            onClick={(e) => {
              if (!SITE_CONFIG.phoneNumber) {
                e.preventDefault();
                handleNavClick('contactos');
              }
            }}
            data-testid="header-call-btn"
            className="hidden sm:inline-flex h-[40px] items-center justify-center gap-2 rounded-lg border border-[#D4E0DA] bg-white px-4 text-[13px] font-semibold text-[#162C27] transition-colors hover:border-[#125449] hover:text-[#125449] whitespace-nowrap"
          >
            <Phone size={15} aria-hidden="true" className="text-[#125449]" />
            <span>Ligar</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-lg border border-[#D4E0DA] bg-white text-[#162C27] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E4EDE8] bg-white px-4 py-3 md:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-[14px] cursor-pointer ${
                    isActive
                      ? 'bg-[#EEF5F1] font-bold text-[#125449]'
                      : 'font-medium text-[#354943] hover:bg-[#F5F9F7]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E06C4E]" />
                  )}
                </button>
              );
            })}
            <a
              href={phoneHref}
              className="mt-2 inline-flex h-[40px] items-center justify-center gap-2 rounded-lg border border-[#D4E0DA] bg-white px-4 text-[13px] font-semibold text-[#162C27]"
            >
              <Phone size={15} aria-hidden="true" className="text-[#125449]" />
              <span>Ligar (+244 934 423 145)</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
