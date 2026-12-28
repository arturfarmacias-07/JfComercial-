import { Product, SiteConfig } from '../types/pharmacy';

export const SITE_CONFIG: SiteConfig = {
  brandName: 'JfComercial',
  whatsappNumber: '+244 939 220 382',
  phoneNumber: '+244 939 220 382 / +244 923 472 000 / +244 958 149 114',
  email: null,
  address: 'Luanda, Angola',
  schedule: 'Aberto 24h · Todos os dias',
  legalEntity: 'JfComercial — Luanda',
  taxId: null,
  pharmacyLicense: null,
  socialChannels: [
    { label: 'Facebook', url: '#inicio' },
    { label: 'Twitter', url: '#inicio' },
    { label: 'Instagram', url: '#inicio' },
  ],
  commercialRulesConfigured: true,
  prescriptionIntakeConfigured: true,
};

export const INITIAL_CONTACT_MESSAGE =
  'Olá! Gostaria de falar com a equipa da JfComercial.';

export const PRESCRIPTION_WHATSAPP_MESSAGE =
  'Olá! Gostaria de enviar a minha receita médica para atendimento na JfComercial (Luanda).';

export function buildProductWhatsAppMessage(
  product: Pick<Product, 'name' | 'presentation' | 'dosage'>
): string {
  const parts = [product.name];
  if (product.presentation) {
    parts.push(product.presentation);
  }
  return `Olá! Gostaria de consultar disponibilidade sobre ${parts.join(' — ')} na JfComercial.`;
}

export function buildWhatsAppUrl(whatsappNumber: string | null, message: string): string | null {
  if (!whatsappNumber) {
    return null;
  }
  const digitsOnly = whatsappNumber.replace(/\D/g, '');
  if (digitsOnly.length < 8) {
    return null;
  }
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
