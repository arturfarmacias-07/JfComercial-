import { ChevronRight, ClipboardList } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INITIAL_CONTACT_MESSAGE,
  SITE_CONFIG,
} from '../data/siteConfig';
import { PageId } from './Header';
import {
  CertifiedStockIcon,
  Clock24Icon,
  DeliveryScooterIcon,
  MissionHeartHandIcon,
  PharmacistIcon,
  QualityStampIcon,
} from './SpecialtyIcons';

interface AboutPageProps {
  onNavigatePage: (page: PageId) => void;
}

export function AboutPage({ onNavigatePage }: AboutPageProps) {
  const whatsappUrl =
    buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, INITIAL_CONTACT_MESSAGE) ?? '#';

  return (
    <div data-testid="page-sobre">
      <div className="mx-auto max-w-[1180px] px-4 pt-8 pb-14 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12.5px] text-[#5A6D67]">
          <button
            type="button"
            onClick={() => onNavigatePage('inicio')}
            className="transition-colors hover:text-[#125449] cursor-pointer"
          >
            Início
          </button>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="font-medium text-[#162C27]">Sobre Nós</span>
        </nav>

        {/* Título */}
        <div className="mt-4">
          <h1 className="font-display text-[30px] font-extrabold tracking-[-0.02em] text-[#104B42] sm:text-[36px]">
            Sobre a JfComercial
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#4C605A]">
            Compromisso diário com a saúde, confiança e bem-estar das famílias em
            Luanda.
          </p>
        </div>

        {/* Cartão Quem Somos com foto à esquerda */}
        <section className="mt-7 grid grid-cols-1 items-center gap-6 rounded-xl border border-[#E3EBE6] bg-white p-4 shadow-[0_2px_10px_rgba(18,84,73,0.04)] sm:p-5 lg:grid-cols-12">
          <div className="lg:col-span-6 overflow-hidden rounded-lg">
            <img
              src="/images/pharmacy-interior.webp"
              alt="Espaço interior da JfComercial em Luanda"
              className="h-[240px] w-full rounded-lg object-cover sm:h-[290px]"
            />
          </div>

          <div className="lg:col-span-6 sm:px-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE5E0] bg-[#F3F8F5] text-[#125449]">
                <ClipboardList size={17} aria-hidden="true" />
              </span>
              <h2 className="font-display text-[21px] font-bold text-[#162C27]">
                Quem Somos
              </h2>
            </div>

            <p className="mt-4 text-[14px] leading-relaxed text-[#354943]">
              Somos uma farmácia angolana de referência em Luanda, dedicada à
              comercialização de medicamentos certificados, suplementos, produtos
              de dermocosmética e artigos médicos, com foco na segurança e
              proximidade ao utente.
            </p>

            <p className="mt-4 text-[14px] leading-relaxed text-[#354943]">
              Nascemos com a vocação de apoiar a comunidade, oferecendo um serviço
              ético, rigoroso e sempre acessível.
            </p>
          </div>
        </section>

        {/* Missão & Compromisso com a Qualidade */}
        <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E3EBE6] bg-white p-7 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
            <MissionHeartHandIcon />
            <h2 className="mt-4 font-display text-[17px] font-bold text-[#162C27]">
              A Nossa Missão
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4C605A]">
              Garantir acesso rápido, seguro e contínuo a soluções farmacêuticas
              originais, com aconselhamento técnico rigoroso 24 horas por dia,
              contribuindo para uma comunidade mais saudável e informada.
            </p>
          </div>

          <div className="rounded-xl border border-[#E3EBE6] bg-white p-7 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
            <QualityStampIcon />
            <h2 className="mt-4 font-display text-[17px] font-bold text-[#162C27]">
              Compromisso com a Qualidade
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4C605A]">
              Trabalhamos exclusivamente com fornecedores autorizados e mantemos
              um rigoroso controlo de conservação e armazenamento para proteger a
              sua saúde e assegurar a máxima eficácia de cada produto.
            </p>
          </div>
        </section>

        {/* Porquê Escolher a JfComercial */}
        <section className="mt-12">
          <div className="text-center">
            <h2 className="font-display text-[22px] font-bold text-[#162C27]">
              Porquê Escolher a JfComercial
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto mt-2.5 h-[2px] w-14 rounded-full bg-[#9BB6AE]"
            />
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#E3EBE6] bg-white p-6 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
              <Clock24Icon />
              <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#162C27]">
                Atendimento 24 Horas
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5A6D67]">
                Equipa disponível todos os dias, incluindo fins de semana e
                feriados, para o servir quando mais precisa.
              </p>
            </div>

            <div className="rounded-xl border border-[#E3EBE6] bg-white p-6 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
              <DeliveryScooterIcon />
              <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#162C27]">
                Entregas em Luanda
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5A6D67]">
                Serviço de entrega ao domicílio ágil e seguro, cobrindo Luanda
                com total cuidado e rapidez.
              </p>
            </div>

            <div className="rounded-xl border border-[#E3EBE6] bg-white p-6 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
              <PharmacistIcon />
              <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#162C27]">
                Aconselhamento Técnico
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5A6D67]">
                Profissionais credenciados e experientes prontos para esclarecer
                as suas dúvidas com rigor.
              </p>
            </div>

            <div className="rounded-xl border border-[#E3EBE6] bg-white p-6 shadow-[0_2px_10px_rgba(18,84,73,0.04)]">
              <CertifiedStockIcon />
              <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#162C27]">
                Amplo Stock Certificado
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[#5A6D67]">
                Ampla variedade de medicamentos essenciais, genéricos, vitaminas
                e cuidados de saúde.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Barra WhatsApp inferior */}
      <div className="border-t border-[#E4EDE8] bg-white px-4 py-3.5">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-4 text-[13px] text-[#354943]">
          <div className="flex items-center gap-2 text-center">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="#25D366"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.39 5.078 5.203-1.359c1.469.797 3.125 1.219 4.828 1.219 5.516 0 9.969-4.453 9.969-9.969 0-2.656-1.031-5.156-2.906-7.031A9.896 9.896 0 0 0 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.359-5.156-4.563-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
            </svg>
            <span>
              Tem dúvidas sobre a sua receita ou procura um medicamento específico?
              Fale connosco pelo WhatsApp{' '}
              <a
                href={`tel:${(SITE_CONFIG.phoneNumber ?? '').replace(/\s+/g, '')}`}
                className="font-bold text-[#162C27] hover:text-[#125449] hover:underline"
              >
                +244 934 423 145
              </a>
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[34px] items-center justify-center rounded-lg border border-[#CFDCD5] bg-white px-4 text-[12.5px] font-semibold text-[#162C27] transition-colors hover:border-[#125449] hover:text-[#125449] whitespace-nowrap"
          >
            Falar com Farmacêutico
          </a>
        </div>
      </div>
    </div>
  );
}
