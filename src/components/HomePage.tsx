import { MessageSquare } from 'lucide-react';
import {
  CatalogRegimeTab,
  POPULAR_HOME_CATEGORIES,
  SpecialtyGroupId,
} from '../data/catalogGroups16';
import { PageId } from './Header';
import {
  Clock24Icon,
  DeliveryScooterIcon,
  PharmacistIcon,
} from './SpecialtyIcons';

interface HomePageProps {
  onNavigatePage: (page: PageId) => void;
  onOpenProductsTarget: (
    groupId: SpecialtyGroupId | null,
    tab: CatalogRegimeTab
  ) => void;
}

export function HomePage({
  onNavigatePage,
  onOpenProductsTarget,
}: HomePageProps) {
  return (
    <div data-testid="page-inicio">
      {/* Hero Full-Width Banner */}
      <section className="relative overflow-hidden bg-[#115247]">
        {/* Imagem de interior da farmácia alinhada à direita */}
        <div className="absolute inset-0">
          <img
            src="/images/pharmacy-interior.webp"
            alt="Interior e prateleiras da JfComercial em Luanda"
            className="h-full w-full object-cover object-right lg:w-[76%] lg:ml-auto"
          />
          {/* Gradiente suave idêntico à referência visual */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#115247] via-[#115247]/92 to-[#115247]/45 lg:hidden"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #115247 0%, #115247 29%, rgba(17,82,71,0.92) 41%, rgba(17,82,71,0.42) 58%, rgba(17,82,71,0.04) 78%)',
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-[540px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0C3E35]/80 px-3.5 py-1 text-[12px] font-medium text-white/95 backdrop-blur-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#E89B7C]"
              />
              Aberto 24 Horas · Luanda
            </span>

            <h1 className="mt-5 max-w-[500px] font-display text-[32px] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-white sm:text-[42px] lg:text-[44px]">
              CUIDAMOS DA SUA SAÚDE A QUALQUER HORA
            </h1>

            <p className="mt-4 max-w-[460px] text-[15px] leading-relaxed text-[#E3EFEA] sm:text-[16px]">
              Farmácia 24 Horas em Luanda. Medicamentos, saúde e bem-estar
              sempre ao seu alcance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenProductsTarget(null, 'all')}
                data-testid="hero-explore-products"
                className="inline-flex h-[46px] items-center justify-center rounded-lg bg-[#E06C4E] px-6 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#CF5B3D] cursor-pointer"
              >
                Explorar Produtos
              </button>

              <button
                type="button"
                onClick={() => onNavigatePage('contactos')}
                data-testid="hero-contact-now"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-lg border border-white/55 bg-white/10 px-5 text-[14px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20 cursor-pointer"
              >
                <MessageSquare size={16} aria-hidden="true" />
                <span>Contactar Agora</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Colunas de Proposta de Valor */}
      <section className="mx-auto max-w-[1180px] px-4 pt-10 pb-8 sm:px-6 sm:pt-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-[#E3EBE6] bg-white p-7 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
            <Clock24Icon />
            <h2 className="mt-4 font-display text-[16px] font-bold text-[#162C27]">
              Atendimento Contínuo 24/7
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6D67]">
              Sempre disponíveis com atendimento ininterrupto para a sua
              tranquilidade.
            </p>
          </div>

          <div className="rounded-xl border border-[#E3EBE6] bg-white p-7 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
            <DeliveryScooterIcon />
            <h2 className="mt-4 font-display text-[16px] font-bold text-[#162C27]">
              Entregas ao Domicílio em Luanda
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6D67]">
              Entrega rápida e segura em Luanda e arredores, diretamente à sua
              porta.
            </p>
          </div>

          <div className="rounded-xl border border-[#E3EBE6] bg-white p-7 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
            <PharmacistIcon />
            <h2 className="mt-4 font-display text-[16px] font-bold text-[#162C27]">
              Equipa Farmacêutica Especializada
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6D67]">
              Profissionais qualificados prontos a aconselhar e cuidar da sua
              família.
            </p>
          </div>
        </div>
      </section>

      {/* Categorias Populares */}
      <section className="mx-auto max-w-[1180px] px-4 pt-3 pb-14 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-[20px] font-bold text-[#162C27]">
            Categorias Populares
          </h2>
          <button
            type="button"
            onClick={() => onOpenProductsTarget(null, 'all')}
            data-testid="home-view-all-categories"
            className="text-[13px] font-semibold text-[#125449] transition-colors hover:text-[#E06C4E] cursor-pointer"
          >
            Ver Todos
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_HOME_CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onOpenProductsTarget(
                  item.targetGroupId ?? null,
                  item.targetTab ?? 'all'
                )
              }
              data-testid={`popular-cat-${item.id}`}
              className="group flex items-center gap-4 rounded-xl border border-[#E3EBE6] bg-white p-4 text-left shadow-[0_2px_10px_rgba(18,84,73,0.04)] transition-all hover:border-[#125449]/40 hover:shadow-md cursor-pointer"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#EBF2EE] bg-white p-1">
                <img
                  src={item.thumbnailUrl}
                  alt={item.label}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <span className="font-display text-[14.5px] font-bold leading-snug text-[#162C27] group-hover:text-[#125449]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
