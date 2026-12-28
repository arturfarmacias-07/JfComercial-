import {
  Check,
  ChevronRight,
  Clock,
  Info,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import {
  buildWhatsAppUrl,
  INITIAL_CONTACT_MESSAGE,
  SITE_CONFIG,
} from '../data/siteConfig';
import { PageId } from './Header';

interface ContactPageProps {
  onNavigatePage: (page: PageId) => void;
}

export function ContactPage({ onNavigatePage }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Disponibilidade de medicamento / Entrega');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    phone: string;
    subject: string;
    message: string;
  } | null>(null);
  const [mapZoom, setMapZoom] = useState(1);

  const directWhatsAppUrl =
    buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, INITIAL_CONTACT_MESSAGE) ?? '#';

  const handleDirectionsClick = () => {
    const mapEl = document.getElementById('mapa-luanda');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setMapZoom(1.25);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setFormError(
        'Por favor preencha o nome, telefone/WhatsApp e a sua mensagem antes de enviar.'
      );
      return;
    }

    setFormError(null);
    setSubmittedPayload({
      name: trimmedName,
      phone: trimmedPhone,
      subject,
      message: trimmedMessage,
    });
  };

  const submittedWhatsAppUrl = submittedPayload
    ? buildWhatsAppUrl(
        SITE_CONFIG.whatsappNumber,
        `Olá JfComercial! O meu nome é ${submittedPayload.name} (${submittedPayload.phone}).\nAssunto: ${submittedPayload.subject}\nMensagem: ${submittedPayload.message}`
      )
    : null;

  return (
    <div data-testid="page-contactos">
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
          <span className="font-medium text-[#162C27]">Contactos</span>
        </nav>

        {/* Título */}
        <div className="mt-4">
          <h1 className="font-display text-[30px] font-extrabold tracking-[-0.02em] text-[#104B42] sm:text-[36px]">
            Localização & Contactos
          </h1>
          <p className="mt-1.5 text-[14.5px] text-[#4C605A]">
            Estamos disponíveis 24 horas por dia em Luanda para esclarecer as
            suas dúvidas e atender os seus pedidos.
          </p>
        </div>

        {/* Cartões de Informações + Formulário */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Esquerda: Informações de Atendimento */}
          <section className="flex flex-col justify-between rounded-xl border border-[#E3EBE6] bg-white p-6 shadow-[0_2px_10px_rgba(18,84,73,0.04)] sm:p-7">
            <div>
              <h2 className="font-display text-[17.5px] font-bold text-[#162C27]">
                Informações de Atendimento
              </h2>

              <h3 className="mt-5 font-display text-[20px] font-bold text-[#162C27]">
                JfComercial — Luanda
              </h3>

              <div className="mt-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E1F4EA] px-3 py-1 text-[12px] font-semibold text-[#1A7D4D]">
                  <Check size={13} aria-hidden="true" />
                  <span>Aberto 24 horas, todos os dias</span>
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleDirectionsClick}
                  data-testid="contact-directions-btn"
                  className="inline-flex h-[42px] items-center justify-center gap-2 rounded-lg bg-[#125449] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#0D4239] cursor-pointer"
                >
                  <Send size={14} aria-hidden="true" />
                  <span>Como chegar</span>
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-btn"
                  className="inline-flex h-[42px] items-center justify-center gap-2 rounded-lg border border-[#CFDCD5] bg-white px-4 text-[13px] font-semibold text-[#162C27] transition-colors hover:border-[#25D366] hover:text-[#125449]"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#25D366"
                    aria-hidden="true"
                  >
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.39 5.078 5.203-1.359c1.469.797 3.125 1.219 4.828 1.219 5.516 0 9.969-4.453 9.969-9.969 0-2.656-1.031-5.156-2.906-7.031A9.896 9.896 0 0 0 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.359-5.156-4.563-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.719-.172 1.422z" />
                  </svg>
                  <span>Falar no WhatsApp</span>
                </a>
              </div>

              <ul className="mt-6 space-y-3.5 border-t border-[#E8EFEA] pt-5 text-[13.5px] text-[#2C403A]">
                <li className="flex items-center gap-3">
                  <Phone size={16} aria-hidden="true" className="shrink-0 text-[#5A6D67]" />
                  <a
                    href={`tel:${(SITE_CONFIG.phoneNumber ?? '').replace(/\s+/g, '')}`}
                    data-testid="contact-phone-link"
                    className="font-medium text-[#125449] hover:underline"
                  >
                    {SITE_CONFIG.phoneNumber}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} aria-hidden="true" className="shrink-0 text-[#5A6D67]" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    data-testid="contact-email-link"
                    className="font-medium text-[#125449] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={16} aria-hidden="true" className="shrink-0 text-[#5A6D67]" />
                  <span>{SITE_CONFIG.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={16} aria-hidden="true" className="shrink-0 text-[#5A6D67]" />
                  <span>Atendimento contínuo 24h · Segunda a Domingo</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-[#E8EFEA] pt-4 text-[12.5px] text-[#5A6D67]">
              <Info size={15} aria-hidden="true" className="shrink-0 text-[#6F827B]" />
              <span>Serviço de entregas ao domicílio em Luanda e arredores.</span>
            </div>
          </section>

          {/* Direita: Formulário de Mensagem */}
          <section className="rounded-xl border border-[#E3EBE6] bg-white p-6 shadow-[0_2px_10px_rgba(18,84,73,0.04)] sm:p-7">
            <h2 className="font-display text-[17.5px] font-bold text-[#162C27]">
              Envie-nos uma Mensagem
            </h2>

            {submittedPayload ? (
              <div
                role="status"
                data-testid="contact-form-success"
                className="mt-5 rounded-xl border border-[#BFE0CE] bg-[#EFF8F3] p-5 text-[13.5px] text-[#162C27]"
              >
                <p className="font-display font-bold text-[#125449]">
                  Mensagem preparada para atendimento
                </p>
                <p className="mt-1.5 leading-relaxed text-[#354943]">
                  Obrigado, <strong>{submittedPayload.name}</strong>. Conclua o
                  envio direto para a nossa equipa de atendimento 24h pelo
                  WhatsApp para resposta imediata.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {submittedWhatsAppUrl && (
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-[40px] items-center justify-center rounded-lg bg-[#125449] px-5 text-[13px] font-semibold text-white hover:bg-[#0D4239]"
                    >
                      Enviar agora no WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedPayload(null);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="inline-flex h-[40px] items-center justify-center rounded-lg border border-[#CFDCD5] bg-white px-4 text-[13px] font-semibold text-[#162C27] hover:border-[#125449] cursor-pointer"
                  >
                    Nova mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12.5px] font-semibold text-[#162C27]"
                  >
                    Nome completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Digite o seu nome completo"
                    className="mt-1.5 h-[42px] w-full rounded-lg border border-[#DCE5E0] bg-white px-3.5 text-[13.5px] text-[#162C27] placeholder:text-[#869791] focus:border-[#125449] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[12.5px] font-semibold text-[#162C27]"
                  >
                    Telefone ou WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+244 9XX XXX XXX"
                    className="mt-1.5 h-[42px] w-full rounded-lg border border-[#DCE5E0] bg-white px-3.5 text-[13.5px] text-[#162C27] placeholder:text-[#869791] focus:border-[#125449] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[12.5px] font-semibold text-[#162C27]"
                  >
                    Assunto
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 h-[42px] w-full rounded-lg border border-[#DCE5E0] bg-white px-3 text-[13.5px] text-[#162C27] focus:border-[#125449] focus:outline-none"
                  >
                    <option value="Disponibilidade de medicamento / Entrega">
                      Disponibilidade de medicamento / Entrega
                    </option>
                    <option value="Envio de receita médica">
                      Envio de receita médica
                    </option>
                    <option value="Aconselhamento farmacêutico">
                      Aconselhamento farmacêutico
                    </option>
                    <option value="Outro assunto">Outro assunto</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-semibold text-[#162C27]"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escreva aqui a sua mensagem ou pedido..."
                    className="mt-1.5 w-full rounded-lg border border-[#DCE5E0] bg-white p-3 text-[13.5px] text-[#162C27] placeholder:text-[#869791] focus:border-[#125449] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-[12.5px] font-medium text-red-600">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  data-testid="contact-submit-btn"
                  className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#125449] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0D4239] cursor-pointer"
                >
                  <Send size={15} aria-hidden="true" />
                  <span>Enviar Mensagem</span>
                </button>
              </form>
            )}
          </section>
        </div>

        {/* Mapa Interactivo de Luanda idêntico à referência visual */}
        <section
          id="mapa-luanda"
          className="relative mt-6 overflow-hidden rounded-xl border border-[#E3EBE6] bg-white shadow-[0_2px_10px_rgba(18,84,73,0.04)]"
        >
          <div className="relative h-[300px] w-full overflow-hidden bg-[#92C5E2] sm:h-[340px]">
            {/* Controlos de Zoom +/- */}
            <div className="absolute top-3.5 left-3.5 z-20 flex flex-col overflow-hidden rounded-lg border border-[#D4E0DA] bg-white shadow-sm">
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.min(1.8, Number((z + 0.2).toFixed(2))))}
                disabled={mapZoom >= 1.8}
                aria-label="Aumentar zoom do mapa"
                data-testid="map-zoom-in"
                className="flex h-8 w-8 items-center justify-center border-b border-[#E4EDE8] text-[#162C27] hover:bg-[#F3F8F5] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Plus size={15} />
              </button>
              <button
                type="button"
                onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.2).toFixed(2))))}
                disabled={mapZoom <= 1}
                aria-label="Diminuir zoom do mapa"
                data-testid="map-zoom-out"
                className="flex h-8 w-8 items-center justify-center text-[#162C27] hover:bg-[#F3F8F5] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Minus size={15} />
              </button>
            </div>

            {/* Canvas SVG Luanda Baía & Malha Urbana */}
            <div
              className="h-full w-full transition-transform duration-300 ease-out"
              style={{ transform: `scale(${mapZoom})`, transformOrigin: '50% 45%' }}
            >
              <svg
                viewBox="0 0 1100 340"
                className="h-full w-full"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                aria-label="Mapa de localização da JfComercial em Luanda"
              >
                {/* Oceano Atlântico */}
                <rect width="1100" height="340" fill="#92C5E2" />

                {/* Ilha do Cabo / Restinga + Baía de Luanda */}
                <path
                  d="M520 55 C570 30, 660 22, 740 16 L765 24 C690 38, 600 50, 535 72 Z"
                  fill="#EBF3F0"
                />

                {/* Massa Terrestre Luanda */}
                <path
                  d="M270 340 L295 270 C330 220, 385 165, 440 140 C485 120, 510 100, 530 115 C555 135, 595 125, 650 85 C700 45, 760 22, 830 0 L1100 0 L1100 340 Z"
                  fill="#EEF5F2"
                />

                {/* Parques / Áreas Verdes */}
                <path
                  d="M420 210 L465 185 L495 215 L450 245 Z"
                  fill="#D6EAE0"
                />
                <path
                  d="M740 90 L795 70 L820 115 L765 135 Z"
                  fill="#D6EAE0"
                />

                {/* Malha de Quarteirões */}
                <g fill="#E1EAE6">
                  <rect x="470" y="160" width="38" height="24" rx="2" transform="rotate(-22 470 160)" />
                  <rect x="520" y="145" width="42" height="26" rx="2" transform="rotate(-22 520 145)" />
                  <rect x="575" y="128" width="45" height="28" rx="2" transform="rotate(-22 575 128)" />
                  <rect x="495" y="205" width="44" height="28" rx="2" transform="rotate(-22 495 205)" />
                  <rect x="550" y="190" width="46" height="28" rx="2" transform="rotate(-22 550 190)" />
                  <rect x="610" y="170" width="48" height="30" rx="2" transform="rotate(-22 610 170)" />
                  <rect x="665" y="140" width="54" height="34" rx="2" transform="rotate(-15 665 140)" />
                  <rect x="540" y="245" width="52" height="30" rx="2" transform="rotate(-22 540 245)" />
                  <rect x="605" y="225" width="55" height="32" rx="2" transform="rotate(-18 605 225)" />
                  <rect x="675" y="200" width="60" height="34" rx="2" transform="rotate(-15 675 200)" />
                  <rect x="755" y="165" width="75" height="45" rx="3" transform="rotate(-10 755 165)" />
                  <rect x="855" y="130" width="85" height="55" rx="3" transform="rotate(-12 855 130)" />
                </g>

                {/* Vias Secundárias */}
                <g stroke="#CFDAD6" strokeWidth="2.5" fill="none">
                  <path d="M410 270 L680 120" />
                  <path d="M445 305 L730 145" />
                  <path d="M510 330 L795 170" />
                  <path d="M460 145 L620 295" />
                  <path d="M525 125 L685 280" />
                  <path d="M590 105 L750 265" />
                  <path d="M675 75 L825 255" />
                  <path d="M770 40 L920 240" />
                </g>

                {/* Avenidas Principais */}
                <g stroke="#B7C8CE" strokeWidth="5.5" fill="none" strokeLinecap="round">
                  <path d="M295 340 C370 250, 440 165, 535 125 C630 85, 730 45, 840 15" />
                  <path d="M475 155 L745 330" />
                  <path d="M650 65 L1080 100" />
                  <path d="M380 330 L680 265 L980 285" />
                </g>

                {/* Textos Geográficos */}
                <text
                  x="195"
                  y="148"
                  fill="#18455C"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  textAnchor="middle"
                >
                  Oceano
                </text>
                <text
                  x="195"
                  y="168"
                  fill="#18455C"
                  fontSize="16"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  textAnchor="middle"
                >
                  Atlântico
                </text>

                <text
                  x="570"
                  y="72"
                  fill="#3B697D"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Baía de Luanda
                </text>

                <text
                  x="412"
                  y="142"
                  fill="#162C27"
                  fontSize="24"
                  fontWeight="800"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Luanda
                </text>

                <text
                  x="815"
                  y="83"
                  fill="#5A6D67"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Av. Deolinda Rodrigues
                </text>
              </svg>

              {/* Marcador JfComercial — Luanda */}
              <div
                className="pointer-events-none absolute top-[53%] left-[53%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5"
              >
                <div className="relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute h-10 w-10 rounded-full bg-[#E06C4E]/35"
                  />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#125449] shadow-md">
                    <span className="text-[14px] font-extrabold text-white leading-none">
                      +
                    </span>
                  </span>
                </div>

                <div className="rounded-lg border border-[#DCE5E0] bg-white px-3.5 py-1.5 shadow-md">
                  <span className="whitespace-nowrap font-display text-[13px] font-bold text-[#162C27]">
                    JfComercial — Luanda
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
