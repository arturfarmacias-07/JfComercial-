export type DispensingType = 'rx' | 'otc' | 'care' | 'veterinary';

export type CategoryId =
  | 'antibioticos'
  | 'antipaludicos'
  | 'dor-febre'
  | 'respiratorio'
  | 'cardiometabolico'
  | 'gastrointestinal'
  | 'dermatologia'
  | 'oftalmologia'
  | 'saude-mental-neurologia'
  | 'vitaminas-suplementos'
  | 'higiene-dispositivos'
  | 'ortopedia-reabilitacao'
  | 'nutricao-infantil'
  | 'maternidade-puericultura'
  | 'especialidades';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  brand: string | null;
  presentation: string;
  dosage: string | null;
  activeIngredient: string | null;
  description: string;
  officialIndication: string | null;
  warnings: string | null;
  dispensing: DispensingType;
  imageUrl: string;
  featured?: boolean;
  published: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  presentation: string;
  categoryName: string;
  imageUrl: string;
  dispensing: DispensingType;
  quantity: number;
}

export type SortOption = 'name-asc' | 'name-desc' | 'category';

export type DispensingFilter = 'all' | 'rx' | 'non-rx';

export interface SiteConfig {
  brandName: string;
  whatsappNumber: string | null;
  phoneNumber: string | null;
  email: string | null;
  address: string | null;
  schedule: string | null;
  legalEntity: string | null;
  taxId: string | null;
  pharmacyLicense: string | null;
  socialChannels: Array<{ label: string; url: string }>;
  commercialRulesConfigured: boolean;
  prescriptionIntakeConfigured: boolean;
}
