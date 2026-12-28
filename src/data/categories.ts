import { Category } from '../types/pharmacy';

export const CATEGORIES: Category[] = [
  {
    id: 'antibioticos',
    name: 'Antibióticos & Anti-infecciosos',
    shortName: 'Antibióticos',
    description: 'Antibacterianos, antifúngicos e antiparasitários de uso oral, vaginal, injectável ou sistémico.',
  },
  {
    id: 'antipaludicos',
    name: 'Antipalúdicos / Antimaláricos',
    shortName: 'Antipalúdicos',
    description: 'Formulações em comprimidos e suspensões pediátricas à base de associações antipalúdicas.',
  },
  {
    id: 'dor-febre',
    name: 'Dor, Febre & Anti-inflamatórios',
    shortName: 'Dor & Inflamação',
    description: 'Analgésicos, antipiréticos e anti-inflamatórios em apresentações orais e géis tópicos.',
  },
  {
    id: 'respiratorio',
    name: 'Respiratório, Tosse & Alergias',
    shortName: 'Respiratório',
    description: 'Inaladores, xaropes mucolíticos, soluções nasais descongestionantes e anti-histamínicos.',
  },
  {
    id: 'cardiometabolico',
    name: 'Cardiometabólico & Crónicos',
    shortName: 'Cardiometabólico',
    description: 'Terapêutica para tensão arterial, diabetes, seguimento hormonal/urológico e doenças crónicas.',
  },
  {
    id: 'gastrointestinal',
    name: 'Gastrointestinal & Digestivo',
    shortName: 'Gastrointestinal',
    description: 'Soluções para trânsito intestinal, acidez gástrica, náuseas e suporte digestivo.',
  },
  {
    id: 'dermatologia',
    name: 'Dermatologia & Cuidados Tópicos',
    shortName: 'Dermatologia',
    description: 'Cremes, pomadas, séruns e cuidados dermocosméticos reparadores, purificantes e relipidantes.',
  },
  {
    id: 'oftalmologia',
    name: 'Oftalmologia',
    shortName: 'Oftalmologia',
    description: 'Soluções oftálmicas estéreis de prescrição médica para uso ocular.',
  },
  {
    id: 'saude-mental-neurologia',
    name: 'Sistema Nervoso & Neurologia',
    shortName: 'Neurologia',
    description: 'Medicamentos sujeitos a receita médica e controlo especial para equilíbrio vestibular e sistema nervoso.',
  },
  {
    id: 'vitaminas-suplementos',
    name: 'Vitaminas, Minerais & Suplementos',
    shortName: 'Suplementos',
    description: 'Polivitamínicos pediátricos e adultos, ferro, zinco e fórmulas de suporte nutricional.',
  },
  {
    id: 'higiene-dispositivos',
    name: 'Higiene, Cuidados Pessoais & Dispositivos',
    shortName: 'Higiene & Dispositivos',
    description: 'Higiene íntima, oral, medição clínica domiciliária, material de colheita e cuidados corporais.',
  },
  {
    id: 'ortopedia-reabilitacao',
    name: 'Ortopedia & Reabilitação',
    shortName: 'Ortopedia',
    description: 'Talas, colares cervicais, estabilizadores articulares, suportes dorso-lombares e acessórios de fisioterapia.',
  },
  {
    id: 'nutricao-infantil',
    name: 'Nutrição Infantil & Alimentação',
    shortName: 'Nutrição Infantil',
    description: 'Fórmulas lácteas, papas infantis, biberões, recipientes de conservação e utensílios de refeição.',
  },
  {
    id: 'maternidade-puericultura',
    name: 'Maternidade, Chupetas & Puericultura',
    shortName: 'Maternidade & Bebé',
    description: 'Extratores de leite, cintas pós-parto, chupetas, marsúpios, cadeiras de refeição e carrinhos de passeio.',
  },
  {
    id: 'especialidades',
    name: 'Diagnóstico Hospitalar & Uso Veterinário',
    shortName: 'Especialidades',
    description: 'Meios de contraste radiológico hospitalar e produtos exclusivos para uso veterinário.',
  },
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.id, cat])
);
