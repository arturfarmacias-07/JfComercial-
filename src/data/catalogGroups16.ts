import { Product } from '../types/pharmacy';

export type SpecialtyGroupId =
  | 'vitaminas'
  | 'oftalmicos'
  | 'anticoncecionais'
  | 'antidiabeticos'
  | 'antitussicos'
  | 'antibioticos'
  | 'saude-sexual'
  | 'brinquedos-acessorios-infantis'
  | 'saude-oral'
  | 'digestivos-gastrite'
  | 'higiene-feminina'
  | 'injetaveis'
  | 'anti-hipertensores'
  | 'leite-infantil'
  | 'suplementos'
  | 'cuidados-pele'
  | 'ortopedia';

export type CatalogRegimeTab =
  | 'all'
  | 'rx'
  | 'otc'
  | 'supplements'
  | 'infantil';

export interface SpecialtySubcategoryDef {
  id: string;
  title: string;
  productIds: string[];
}

export interface SpecialtyGroup17 {
  id: SpecialtyGroupId;
  numberLabel: string;
  title: string;
  description: string;
  subcategories: SpecialtySubcategoryDef[];
}

export interface PharmacyReviewItem {
  productId: string;
  currentCategory: string;
  proposedDisposition: string;
  reason: string;
  validationRequired: string;
}

export const SPECIALTY_GROUPS_17: SpecialtyGroup17[] = [
  {
    id: 'vitaminas',
    numberLabel: '01',
    title: 'Vitaminas',
    description: 'Vitamina C, D3+K2, complexo B e multivitamínicos.',
    subcategories: [
      {
        id: 'vit-especificas',
        title: 'Vitaminas Específicas',
        productIds: [
          'complexo-b-ems-100comp',
          'complexo-b-xarope-ems-120ml',
          'vitamina-b12-acido-folico-ferro',
          'fortymun-c-efervescente',
          'neo-quimica-vitamina-c-1g',
          'micro-ingredients-vitamina-d3-k2-300',
          'dischem-gold-niacin-vitamina-b3',
          'folemia-acido-folico-5mg',
          'acido-folico-generis-5mg',
          'vital-folic-b12-complex',
          'lifestyle-b12-folic-acid',
          'now-vitamin-a-25000-250',
          'megamed-plus-multivitaminas-30cap',
          'acido-folico-5mg-brixmedic',
          'centrum-homem-30comp',
          'sulfzinco-sulfato-zinco-20mg',
        ],
      },
      {
        id: 'vit-multivitaminicos',
        title: 'Multivitamínicos Pediátricos e Adultos',
        productIds: [
          'viterra-junior-laranja',
          'viterra-homem-platinum-55',
          'protovit-plus-gotas-20ml',
          'supradyn-protovit-15ml',
          'vitanium-kids-150ml',
          'vicombil-junior',
          'vicombil-100-solucao',
          'megamed-multivitamina-xarope-100ml',
          'viterra-junior-laranja-30comp',
          'vitanium-kids-xarope-150ml',
          'supradyn-protovit-gotas-15ml',
        ],
      },
    ],
  },
  {
    id: 'oftalmicos',
    numberLabel: '02',
    title: 'Oftálmicos',
    description: 'Colírios estéreis e pomadas oftálmicas de prescrição.',
    subcategories: [
      {
        id: 'oft-colirios',
        title: 'Colírios Estéreis',
        productIds: [
          'timoptol-05-solucao-oftalmica',
          'timoptol-025-solucao-oftalmica',
          'dexaval-o-colirio-5ml',
          'oftacilox-colirio-5ml',
          'diomicete-clotrimazol-10ml',
          'ganfort-colirio-3ml',
          'anestocil-4mg-ml-colirio',
          'alphagan-02-colirio-5ml',
          'allergodil-05mg-colirio-6ml',
          'xalatan-latanoprosta-50mcg',
          'epicrom-4-colirio-10ml',
          'oto-synalar-solucao-10ml',
        ],
      },
      {
        id: 'oft-pomadas',
        title: 'Pomadas Oftálmicas',
        productIds: ['maxitrol-pomada-oftalmica'],
      },
    ],
  },
  {
    id: 'anticoncecionais',
    numberLabel: '03',
    title: 'Anticoncecionais',
    description: 'Contraceção regular e de emergência sob consulta farmacêutica.',
    subcategories: [
      {
        id: 'anti-orais',
        title: 'Contraceção Oral Regular',
        productIds: [
          'microgynon-21comp',
          'yasmin-21comp',
          'cerazette-75mcg',
          'minipop-75mcg-28comp',
          'depo-provera-150mg-ml',
        ],
      },
      {
        id: 'anti-emergencia',
        title: 'Contraceção de Emergência',
        productIds: [
          'norlevo-1-5mg',
          'pilula-72h-1-5mg',
        ],
      },
    ],
  },
  {
    id: 'antidiabeticos',
    numberLabel: '04',
    title: 'Antidiabéticos',
    description: 'Antidiabéticos orais, insulinas e tiras de glicemia.',
    subcategories: [
      {
        id: 'diab-orais',
        title: 'Antidiabéticos Orais',
        productIds: [
          'diamicron-60mg-mr',
          'metformine-sandoz-850mg',
          'bluecose-100mg-acarbose',
          'glucophage-1000mg-30tab',
        ],
      },
      {
        id: 'diab-insulinas',
        title: 'Insulinas',
        productIds: ['novorapid-insulina-100u'],
      },
      {
        id: 'diab-monitorizacao',
        title: 'Monitorização de Glicemia',
        productIds: [
          'element-glucometro-monitor-glicemia',
          'ohcare-lite-50-tiras',
        ],
      },
    ],
  },
  {
    id: 'antitussicos',
    numberLabel: '05',
    title: 'Antitússicos',
    description: 'Xaropes para tosse, soluções nasais e antialérgicos.',
    subcategories: [
      {
        id: 'resp-xaropes',
        title: 'Xaropes para Tosse & Expectorantes',
        productIds: [
          'bisolvon-linctus-crianca',
          'bromexina-bluepharma-xarope',
          'flusidon-15mg-xarope',
          'shaltoux-4-way-relief-100ml',
          'shaltoux-herbal-sirop-100ml',
          'fluimucil-20mg-ml-120ml',
          'sekrol-xarope-30mg-100ml',
          'basiflux-xarope-200ml',
        ],
      },
      {
        id: 'resp-nasais',
        title: 'Inaladores & Soluções Nasais',
        productIds: [
          'ventolin-evohaler-100mcg',
          'otrivine-05mg-10ml',
          'needs-solucao-nasal-cloreto-sodio',
          'velderma-baby-soro-fisiologico',
          'pulmicort-nasal-aqua-32mcg',
        ],
      },
      {
        id: 'resp-antialergicos',
        title: 'Anti-histamínicos & Antigripais',
        productIds: [
          'loratadina-aurovitas-10mg',
          'zyrtec-10mg-cetirizina',
          'desloratadina-sandoz-5mg-100comp',
          'griponal-20comp',
        ],
      },
    ],
  },
  {
    id: 'antibioticos',
    numberLabel: '06',
    title: 'Antibióticos',
    description: 'Antibacterianos orais, antifúngicos, antiparasitários e antipalúdicos.',
    subcategories: [
      {
        id: 'atb-orais',
        title: 'Antibióticos Orais',
        productIds: [
          'ampicilina-500mg',
          'azitromicina-sandoz-500mg',
          'amoxicilina-125mg-5ml-igpharma',
          'ospamox-250mg-5ml',
          'amoxicilina-sandoz-500mg-30cap',
          'amoxicilina-sandoz-500mg-20cap',
          'doxiciclina-100mg-mk',
          'norfloxacina-400mg-mk',
          'nalidixic-500mg',
          'metro-forte-500mg',
          'penicillin-v-potassium-500mg',
          'erythrocare-eritromicina-100ml',
          'flucloxacilina-250mg-5ml-60ml',
          'amoxicilina-mk-250mg-5ml-ninos',
          'sulfametoxazol-trimetoprima-teuto-100ml',
          'augmentin-125mg-100ml',
          'augmentin-suspensao-pediatrica-125',
          'clavamox-250-suspensao',
          'daviclav-312-5-100ml',
          'ciflox-ciprofloxacino-750mg',
          'cefalexina-250mg-5ml-dci',
          'norfloxacina-400mg-tabletas',
          'doxiciclina-100mg-mk-blister',
          'griseofulvina-fs-500mg-30tab',
          'griseofulvina-fs-500mg-box',
          'griseofulvina-farmasite-500mg-40cap',
          'penicillin-v-potassium-100tab',
          'nalidixic-acid-500mg-16blisters',
          'amoxicilina-clavulanico-500-125mg-tablets',
          'amoxicilina-clavulanico-quim-far-875-125mg',
          'amoxicilina-clavulanato-potassio-500-125mg-brasil',
          'ciproflox-500mg-altia',
          'amoxicilina-generis-500mg-16comp',
        ],
      },
      {
        id: 'atb-antifungicos',
        title: 'Antiparasitários & Antifúngicos',
        productIds: [
          'fluconazole-150mg',
          'griseofulvina-fs-500mg',
          'griseofulvina-farmasite-500mg',
          'zentel-400mg-10ml',
          'albenzol-400mg-6tab',
          'mebendazol-100mg-ifa-100comp',
          'mebendazol-100mg-altefar-6comp',
          'pantelmin-20mg-ml-30ml',
          'levasol-150-tablets',
          'albendazole-comfas-400mg',
          'albendazol-welbury-400mg',
          'combarin-125mg-pirantel',
          'combavers-pirantel-125mg',
          'qidazol-400mg',
          'tanzol-400mg-dose-unica',
          'zenteverme-100mg',
          'zentel-20mg-ml-20ml',
          'tanzol-albendazol-suspension',
        ],
      },
      {
        id: 'atb-antipaludicos',
        title: 'Antipalúdicos Orais',
        productIds: [
          'artemeter-lumefantrina-480mg',
          'coartem-20-120mg-18comp',
          'artecare-15mg-suspensao',
          'artecare-180-1080mg',
          'cether-l-pediatrico-60ml',
          'co-artesiane-pediatrico',
          'artemeter-lumefantrina-20-120mg',
          'fluminoc-20-120mg-24comp',
        ],
      },
    ],
  },
  {
    id: 'saude-sexual',
    numberLabel: '07',
    title: 'Saúde Sexual',
    description: 'Preservativos, lubrificantes e bem-estar sexual sob consulta.',
    subcategories: [],
  },
  {
    id: 'brinquedos-acessorios-infantis',
    numberLabel: '08',
    title: 'Brinquedos e Acessórios Infantis',
    description: 'Brinquedos, chupetas, biberões, carrinhos e puericultura.',
    subcategories: [
      {
        id: 'inf-chupetas',
        title: 'Chupetas & Prendedores',
        productIds: [
          'chicco-physioforma-mini-soft-0-2m',
          'chicco-chupeta-soft-6-12m',
          'suavinex-evolution-chupeta-0-6m',
          'suavinex-selection-wonder-butterfly-6-18m',
          'suavinex-wonder-butterfly-caixa-chupeta',
          'suavinex-pack-2-chupetas-18m',
          'philips-avent-chupetas-0-6m',
          'tommee-tippee-closer-to-nature-chupeta',
          'momeasy-silicone-pacifier-pack',
          'momeasy-chupeta-tampa-m-6m',
          'chicco-travel-box-porta-chupeta',
          'chicco-baby-pacifier-clip-chain',
          'dr-gym-prendedor-chupeta-madeira',
          'suavinex-prendedores-madeira-3un',
        ],
      },
      {
        id: 'inf-biberoes',
        title: 'Biberões & Utensílios de Alimentação',
        productIds: [
          'chicco-naturalfeeling-150ml-0m',
          'chicco-benessere-vetro-biberao',
          'chicco-benessere-angolato-biberao',
          'chicco-step-up-family-recipientes',
          'chicco-colheres-silicone-4m',
          'chicco-easy-feeding-plate-6m',
          'conjunto-alimentacao-silicone-bebe',
          'mamaeasy-alimentador-fruta-6m',
          'alimentador-fruta-silicone-azul',
          'conjunto-escovas-limpa-biberoes',
          'chicco-physio-tetina-4m-2un',
        ],
      },
      {
        id: 'inf-passeio',
        title: 'Carrinhos, Cadeiras & Marsúpios',
        productIds: [
          'chicco-soft-dream-marsupio',
          'ometa-baby-carrier-4way',
          'flamingo-baby-carrier',
          'cadeira-refeicao-bege-dobravel',
          'cadeira-refeicao-azul-branca',
          'cadeira-refeicao-azul-marinho',
          'espreguicadeira-elevada-capota',
          'carrinho-passeio-compacto-preto',
          'carrinho-passeio-3rodas-desportivo',
          'carrinho-dobravel-leve-preto',
          'carrinho-triciclo-verde-menta',
          'carrinho-triciclo-creme-dourado',
        ],
      },
      {
        id: 'inf-brinquedos',
        title: 'Brinquedos',
        productIds: ['carro-eletrico-policia-infantil'],
      },
      {
        id: 'inf-puericultura',
        title: 'Acessórios de Puericultura',
        productIds: [
          'baby-care-kit-higiene-bebe',
          'chicco-baby-powder-box',
          'suavinex-aspirador-nasal-anatomico',
          'chicco-natural-baby-care-set',
          'chicco-disinfettante-ampio-spettro',
          'chicco-sensitive-amaciador-azul',
          'chicco-sensitive-amaciador-rosa',
          'chicco-fresh-relax-mordedor-4m',
        ],
      },
    ],
  },
  {
    id: 'saude-oral',
    numberLabel: '09',
    title: 'Saúde Oral',
    description: 'Higiene oral, pastas dentífricas, elixires e controlo de placa.',
    subcategories: [
      {
        id: 'oral-pastas',
        title: 'Pastas Dentífricas & Gel Bucal',
        productIds: [
          'closeup-red-hot-90g',
          'sensodyne-blanqueante-pasta',
          'elgydium-clinic-cicalium-gel',
        ],
      },
      {
        id: 'oral-elixires',
        title: 'Elixires & Colutórios Bucais',
        productIds: [
          'sensodyne-elixir-cool-mint',
          'ia-enjuague-bucal-accion-total',
          'listerine-total-care-95ml',
          'listerine-mentol-suave-500ml',
          'tantum-verde-solucao-bucal-240ml',
          'hextril-solucao-bucal-200ml',
          'betussin-bucal-colutorio-200ml',
          'propoha-solucao-oral',
        ],
      },
      {
        id: 'oral-placa',
        title: 'Controlo de Placa Bacteriana',
        productIds: [
          'miradent-mira-2-ton-pastilhas',
          'miradent-plaque-agent',
        ],
      },
    ],
  },
  {
    id: 'digestivos-gastrite',
    numberLabel: '10',
    title: 'Digestivos e Gastrite',
    description: 'Antiácidos, protetores gástricos, antieméticos e laxantes.',
    subcategories: [
      {
        id: 'dig-antiacidos',
        title: 'Antiácidos & Protetores Gástricos',
        productIds: [
          'omeprazol-40mg-100cap',
          'leite-magnesia-phillips-120ml',
          'magmilk-leite-magnesia-350ml',
          'bicarbonato-sodico-combix-500mg',
        ],
      },
      {
        id: 'dig-antiemeticos',
        title: 'Antieméticos & Suporte Digestivo',
        productIds: [
          'primperan-criancas-60ml',
          'gastromex-suspensao-100ml',
          'biofase-alcachofra-250mg',
          'vomidrine-50mg-direct',
          'domperidona-10mg-eurofarma-60comp',
          'aero-om-100mg-ml-25ml',
        ],
      },
      {
        id: 'dig-reidratacao',
        title: 'Sais de Reidratação Oral',
        productIds: [
          'veedalyte-sro-20pacotes',
          'luarol-sro-10x21g',
        ],
      },
      {
        id: 'dig-laxantes',
        title: 'Laxantes & Trânsito Intestinal',
        productIds: [
          'dulcolax-bisacodyl-30comp',
          'dulcolax-bisacodyl-30cap',
          'dulcolax-bisacodyl-40comp',
          'biolab-lactulose-667mg-120ml',
          'dulcolax-bisacodyl-5mg-30cp',
          'dulcolax-bisacodyl-5mg-50cp',
        ],
      },
    ],
  },
  {
    id: 'higiene-feminina',
    numberLabel: '11',
    title: 'Higiene Feminina',
    description: 'Higiene íntima, ginecologia tópica, maternidade, fertilidade e testes.',
    subcategories: [
      {
        id: 'fem-intima',
        title: 'Higiene Íntima Feminina',
        productIds: [
          'protegin-care-100ml',
          'protegin-extra-care-200ml',
          'vaginext-solucao-vaginal-200ml',
          'betadine-vaginal-100mg-ml',
          'v-firme-natural-gel-50g',
          'gino-canesfresh-calm-200ml',
        ],
      },
      {
        id: 'fem-ginecologica',
        title: 'Terapêutica Ginecológica',
        productIds: [
          'gino-canesten-clotrimazol-500mg',
          'gyno-pevaryl-combipack',
          'clindametfuso-ovulos-7un',
          'clotrimazol-bluepharma-vaginal-50g',
          'dermofix-ovulo-300mg',
          'flas-gyno-gel-vaginal-30g',
          'candimilt-clotrimazol-200mg',
          'candisten-v6-100mg',
          'gino-canesten-6-dias',
          'gogynax-trio-7cap',
          'gogynax-1-dia',
          'gogynax-6-comp',
          'nalbix-creme-30g',
          'nalbix-100mg-6comp',
          'fusonys-nistatina-100000ui',
          'nistatina-vaginais-bp-10comp',
          'polygynax-12cap',
          'monogynax-12cap',
          'vagiklin-capsulas-vaginais',
          'vaginext-forte-capsulas-vaginais',
          'femigeston-200mg',
          'femigeston-300mg',
          'femigeston-400mg',
          'duphaston-10mg',
          'primolut-nor-5mg',
          'lutenyl-5mg-10comp',
          'esmya-5mg-28comp',
          'manocytis-14saq',
          'fluomizin-10mg-vaginal',
          'cyclogest-400mg-ovulos',
        ],
      },
      {
        id: 'fem-maternidade',
        title: 'Maternidade & Amamentação',
        productIds: [
          'chicco-cinta-pos-parto-regulavel',
          'chicco-discos-absorventes-seios',
          'chicco-extractor-leite-eletrico',
          'chicco-bomba-tira-leite-manual-frasco',
          'chicco-tiralatte-manuale',
          'chicco-creme-mamilos-30ml',
          'mustela-maternite-huile-vergetures',
          'gestacare-gestacao-30cap',
          'gestacare-lactacao-60cap',
          'velvet-materna-multivitaminico',
        ],
      },
      {
        id: 'fem-fertilidade',
        title: 'Fertilidade, Ovulação & Menopausa',
        productIds: [
          'ovulider-30cap',
          'ino-care-60cap',
          'dikirogen-d-plus',
          'ovulegen-fertilidade-feminina',
          'biyode-fertility-gummies-60',
          'clomex-clomifeno-50mg',
          'clima-care-menopausa-30cap',
        ],
      },
      {
        id: 'fem-testes',
        title: 'Testes de Gravidez',
        productIds: [
          'gravinext-teste-gravidez',
          'mamaway-teste-gravidez',
          'mamae-perfeita-teste-gravidez',
        ],
      },
    ],
  },
  {
    id: 'injetaveis',
    numberLabel: '12',
    title: 'Injetáveis',
    description: 'Antibióticos, antipalúdicos, hormonas e injetáveis hospitalares.',
    subcategories: [
      {
        id: 'inj-anti-infecciosos',
        title: 'Antibióticos & Antipalúdicos Injetáveis',
        productIds: [
          'metro-iv-5mg-100ml',
          'ciprofloxacin-injection-100ml',
          'cifin-ciprofloxacin-100ml',
          'procaine-penicillin-injection',
          'medaxone-ceftriaxone-1g-2g',
          'especin-espectinomicina-2g',
          'artemeter-80mg-ml-ampolas',
          'ciprofloxacina-hahnemann-200mg-100ml',
          'arther-alfa-beta-arteether-3x2ml',
          'cifinin-ciprofloxacin-iv-100ml',
          'procaine-penicillin-g-sodium-inj',
          'pricef-ceftriaxona-1g-inj',
          'ordix-diclofenaco-sodio-75mg-ampolas',
        ],
      },
      {
        id: 'inj-hormonas',
        title: 'Terapêutica Hormonal Injetável',
        productIds: [
          'prognat-progesterona-50mg',
          'testosterone-enanthate-250mg-10ml',
          'testosterone-enanthate-2500mg-10ml',
        ],
      },
      {
        id: 'inj-hospitalar',
        title: 'SNC & Uso Hospitalar Injetável',
        productIds: [
          'kepilev-100-levetiracetam',
          'haldol-5mg-ml-ampolas',
          'ultravist-300',
        ],
      },
    ],
  },
  {
    id: 'anti-hipertensores',
    numberLabel: '13',
    title: 'Anti-hipertensores',
    description: 'Controlo da tensão arterial e tensiómetros clínicos.',
    subcategories: [
      {
        id: 'hip-ieca-ara2',
        title: 'IECA & Antagonistas ARA-II',
        productIds: [
          'enalapril-20mg',
          'captopril-25mg-accord-56tab',
          'captopril-50mg-blister',
          'captopril-mcc-25mg-30comp',
          'candesartan-basics-8mg-28comp',
          'candesartan-16mg-if',
          'canditen-16-candesartan-16mg',
          'coaprovel-300-12-5mg',
          'cozaar-plus-50-12-5mg',
          'amlodipina-vitoria-10mg',
          'amlodipina-olmesartan-5-20mg-vitoria',
          'papaverine-hydrochloride-40mg-rekah',
          'irbesartan-hidroclorotiazida-pensa',
          'indapamida-slavia-1-5mg',
          'enalapril-20mg-ms-dura',
          'amlodipina-valsartan-5-160mg-vincenti',
          'pritor-plus-40-12-5mg',
          'pritor-plus-80-25mg',
          'cordarone-200mg-sanofi',
          'travex-one-200mg-sanofi',
          'travex-one-200mg-retard-100tab',
        ],
      },
      {
        id: 'hip-bloqueadores-diureticos',
        title: 'Bloqueadores de Cálcio, Beta-bloqueadores & Diuréticos',
        productIds: [
          'adalat-la-30mg',
          'nifedipina-intralab-60mg-100tab',
          'inderal-40-propranolol',
          'moduretic-50mg-5mg',
        ],
      },
      {
        id: 'hip-equipamento',
        title: 'Equipamento de Medição Arterial',
        productIds: ['kit-tensao-estetoscopio-termometro'],
      },
    ],
  },
  {
    id: 'leite-infantil',
    numberLabel: '14',
    title: 'Leite Infantil',
    description: 'Fórmulas lácteas infantis e papas de cereais.',
    subcategories: [
      {
        id: 'leite-formulas',
        title: 'Fórmulas Lácteas Infantis',
        productIds: [
          'nutriben-aoc-1',
          'nutriben-ar-1',
          'lactogen-1-formula-infantil',
        ],
      },
      {
        id: 'leite-papas',
        title: 'Papas e Cereais Infantis',
        productIds: [
          'nutriben-biberon-sem-gluten',
          'nutriben-8-cereais-mel-lactea',
          'nutriben-cacao-galletas-maria',
        ],
      },
    ],
  },
  {
    id: 'suplementos',
    numberLabel: '15',
    title: 'Suplementos',
    description: 'Tónicos, minerais, proteínas, creatina e antioxidantes.',
    subcategories: [
      {
        id: 'sup-tonicos',
        title: 'Tónicos, Ferro & Minerais',
        productIds: [
          'hemoforce-forte-500ml',
          'hemoforce-200ml',
          'hemoforce-family-200ml',
          'vicombil-ferrum-300ml',
          'sulfzinco-20mg',
          'ferro-gradumet-60comp',
          'cartilagem-tubarao-calccio-ostra',
        ],
      },
      {
        id: 'sup-proteinas',
        title: 'Proteínas, Aminoácidos & Gainers',
        productIds: [
          'on-amino-energy-blue-raspberry',
          'on-amino-energy-grape-30',
          'self-whey-protein-shake',
          'usn-super-grow-beast-mass-gainer',
          'usn-spike-energy-original',
          'npl-hyper-gain-mass',
          'usn-fast-grow-anabol-pouch',
          'usn-fast-grow-anabol-tub',
          'nutri-plus-vegan-3k-protein-500g',
          'npl-anabolic-whey-1800g',
          'biyode-whey-protein-powder',
          'usn-isopro-whey-isolate',
          'clicks-pro-mass-gainer-5in1',
          'usn-bluelab-100-whey',
          'usn-hyperbolic-mass-ph',
          'lifeworth-super-standard-whey',
          'nutritech-hulk-gainer',
          'usn-isopro-beef',
        ],
      },
      {
        id: 'sup-creatina',
        title: 'Creatina & Performance Desportiva',
        productIds: [
          'haliborange-creatine-gummies-60',
          'on-micronised-creatine-317g',
          'pure-creatine-gummies-blueberry-60',
          'usn-creatine-hydrator-orange',
          'usn-creatine-hydrator-lime',
          'body-builder-creatine-5000mg',
          'npl-anabolic-creatine-675g',
          'biotechusa-100-creatine',
          'usn-3-in-1-creatine-whey',
          'usn-3-in-1-creatine-uva',
        ],
      },
      {
        id: 'sup-colagenio',
        title: 'Colagénio, Antioxidantes & Vitalidade',
        productIds: [
          'skin-whitening-gummies-rosas',
          'balincer-skin-whitening-gummies-60',
          'collagen-peptides-gummies-3000mg',
          'caenche-testosterona-booster',
          'multi-collagen-peptides-454g',
          'reavita-tribulus-terrestris-60',
          'rna-provita-esteroides-power',
          'vitauthority-multi-collagen-burn',
        ],
      },
    ],
  },
  {
    id: 'cuidados-pele',
    numberLabel: '16',
    title: 'Cuidados da Pele',
    description: 'Pomadas dermatológicas, dermocosmética, hidratação e pele infantil.',
    subcategories: [
      {
        id: 'pele-pomadas',
        title: 'Pomadas & Medicamentos Dermatológicos',
        productIds: [
          'rodermil-10mg-30g',
          'nizoral-creme-30g',
          'travogen-1-creme-20g',
          'diprosone-05mg-30g',
          'hidrocortisona-10mg-20g',
          'neomicina-bacitracina-15g',
          'benaderma-creme',
          'halibut-original-pomada',
          'vaselina-basi-20g',
          'proctosan-pomada',
          'calicida-indiano-pomada',
          'beamyderm-creme-selante',
          'dexaval-a-creme-30g',
          'nistatina-oxido-zinco-neo-quimica',
          'vasemax-vaselina-solida-100g',
          'enxofre-puro-po-1kg',
          'quadriderm-creme',
          'hidrocortisona-bluepharma-30g',
          'lauroderme-po-cutaneo-100g',
          'thrombocid-12mg-100g',
          'lomexin-20mg-creme',
          'nalbix-creme-20g-azevedos',
          'lassadermil-250mg-25g',
          'lidonostrum-gel-2-30g',
          'basiderma-pasta-cutanea-basi',
          'betnovate-1mg-pomada-30g',
          'dexametasona-1mg-teuto-10g',
          'aciclovir-50mg-creme-10g',
          'advantan-1mg-emulsao-cutanea',
          'bacitracina-zimaia-pomada-10g',
          'calicida-indiano-solucao-cutanea',
          'cetoconazol-20mg-teuto-30g',
          'clotrimazole-bluepharma-20g',
          'dermovate-05mg-30g',
          'decloban-500mcg-pomada-15g',
          'desdek-1mg-pomada-30g',
          'soframycin-framicetina-30g',
          'forsol-cream-30g',
          'genclobet-30g-cream',
          'hemofissural-pasta-20g',
          'hidrocortisona-comfas-30g',
          'hirudoid-d-creme-100g',
          'impetine-mupirocina-gel',
          'lamisil-10mg-creme-15g',
          'procto-glyvenol-creme',
          'sperti-preparacao-h-pomada',
          'neomicina-bacitracina-teuto-15g',
          'tedol-creme-30g',
          'proctolog-pomada-retal',
          'thrombocid-15mg-100g',
          'travocort-creme-30g',
          'tricomfas-creme-15g',
          'triplexil-creme-30g',
          'trok-n-creme-eurofarma',
          'ultraproct-creme-retal-30g',
          'vaselina-pura-bisnaga',
          'potassio-permanganato-100g',
          'hidrocortisona-10mg-teuto-20g',
          'bepanthene-pomada-100g',
          'bepanthene-baby-pomada-100g',
          'advantan-01-creme-15g',
        ],
      },
      {
        id: 'pele-dermocosmetica',
        title: 'Dermocosmética & Cuidado Facial',
        productIds: [
          'uriage-bariederm-cica-creme',
          'uriage-cica-daily-serum',
          'uriage-bariederm-cica-oleo',
          'uriage-bariederm-cica-spf50',
          'avene-cleanance-comedomed',
          'avene-cleanance-gel-nettoyant',
          'avene-cleanance-women-jour',
          'avene-xeracalm-ad-gel',
          'avene-xeracalm-ad-oleo',
          'avene-cleanance-mat-perfect-fps50',
          'bio-oil-60ml',
          'granado-sabonete-enxofre-90g',
          'uriage-bariederm-cica-creme-tubo',
          'uriage-cica-daily-serum-blue',
          'uriage-bariederm-cica-oleo-gold',
          'uriage-bariederm-cica-spf50-creme',
          'avene-cleanance-comedomed-tubo',
          'avene-cleanance-gel-nettoyant-pump',
          'avene-cleanance-women-jour-box',
          'avene-xeracalm-ad-gel-lavante',
          'avene-xeracalm-ad-oleo-lavante',
        ],
      },
      {
        id: 'pele-corporal',
        title: 'Hidratação & Higiene Corporal',
        productIds: [
          'velderma-creme-hidratante',
          'ia-leite-hidratante-corporal-750ml',
          'oleoban-composto-derma',
          'oleoban-creme-diario-doseador',
          'oleoban-creme-diario-bisnaga',
          'oleoban-creme-diario-frasco-azul',
          'oleoban-sabonete-diario',
          'instituto-espanol-avena-150ml',
          'instituto-espanol-avena-creme-400ml',
          'instituto-espanol-avena-locao-hidratante',
          'instituto-espanol-aloe-vera-locao-500ml',
          'nivea-body-milk-nutritivo-400ml',
          'instituto-espanol-aloe-vera-oleo-400ml',
          'instituto-espanol-rosa-mosqueta-oleo-400ml',
          'instituto-espanol-rosa-mosqueta-creme-400ml',
          'nivea-locao-milk-200ml',
          'agua-floral-lavanda-200ml',
          'oleo-de-coco-elegante',
          'germol-sabonete-liquido-400ml',
          'brexelent-natural-creme-100g',
          'truvcare-pele-calamina-locao-60ml',
        ],
      },
      {
        id: 'pele-capilar',
        title: 'Cuidados Capilares & Couro Cabeludo',
        productIds: [
          'kormesic-minoxidil-5-biotin-60ml',
          'hairlox-capixyl-champo-200ml',
        ],
      },
      {
        id: 'pele-antisseticos',
        title: 'Antisséticos & Primeiros Socorros',
        productIds: [
          'alcool-etilico-96-400ml',
          'bentol-gel-desinfectante-100ml',
          'truvcare-iodopovidona-10-200ml',
          'aga-clorobexidina-4-500ml',
          'drez-solucao-100ml',
          'velvet-eosina-30ml',
          'velvet-violeta-genciana-20ml',
          'unipore-adesivo-microporoso',
          'relief-spray-antitick-beego',
          'pic-delicate-plasters-20un',
        ],
      },
      {
        id: 'pele-infantil',
        title: 'Pele do Bebé, Banho & Solares Infantis',
        productIds: [
          'chicco-baby-moments-oleo-banho',
          'mustela-huile-lavante-500ml',
          'dodot-toalhitas-bebe',
          'muriel-baby-lavanda-100ml',
          'green-kids-agua-colonia',
          'mustela-leite-solar-spf50-100ml',
          'mustela-sabonete-cold-cream-100g',
          'mustela-leite-nutritivo-cold-cream-200ml',
          'mustela-gel-lavante-suave-500ml',
          'mustela-hydra-bebe-300ml',
          'mustela-gel-arnica-calendula-100ml',
          'mustela-linimento-400ml',
          'mustela-huile-massage-100ml',
          'mustela-bain-mousse-eveil-750ml',
          'chicco-pop-bubbly-body-wash',
          'chicco-pop-dreamy-mist',
          'chicco-pop-comby-shampoo',
          'chicco-baby-moments-crema-fluida',
          'chicco-naturalz-gel-protetor',
          'chicco-dermo-talco',
          'chicco-baby-moments-saponetta',
          'lauroderme-champoo',
          'oleoban-banho-bebe-frasco',
          'oleoban-banho-bebe-doseador',
          'oleoban-creme-bebe-bisnaga',
          'oleoban-creme-bebe-promocional',
          'oleoban-sabonete-bebe',
          'epimax-baby-junior-body-wash-450ml',
        ],
      },
    ],
  },
  {
    id: 'ortopedia',
    numberLabel: '17',
    title: 'Ortopedia',
    description: 'Colares cervicais, talas, joelheiras e géis musculares.',
    subcategories: [
      {
        id: 'ort-coluna',
        title: 'Colares Cervicais & Coluna',
        productIds: [
          'flamingo-clavicle-brace',
          'flamingo-cervical-collar',
          'flamingo-dorsolumbar-spinal-brace',
        ],
      },
      {
        id: 'ort-membro-superior',
        title: 'Imobilizadores de Membro Superior & Reabilitação',
        productIds: [
          'flamingo-wrist-brace',
          'flamingo-elastic-wrist-splint',
          'sport-support-wrist-support',
          'flamingo-cuff-collar-sling',
          'imobilizador-braco-ombro-cotovelo',
          'flamingo-gel-exercise-ball',
        ],
      },
      {
        id: 'ort-joelho',
        title: 'Joelheiras & Estabilizadores',
        productIds: [
          'flamingo-gel-hinged-knee-brace',
          'flamingo-knee-stabilizer',
        ],
      },
      {
        id: 'ort-geis',
        title: 'Géis & Sprays Tópicos Musculares & Articulares',
        productIds: [
          'diclofenac-gel-ip',
          'feldene-gel-05-30g',
          'moviplus-gel',
          'inalgex-gel-100g',
          'flexar-5mg-gel',
          'cloredex-cloreto-etilo-100ml',
          'moviplus-gel-150g',
          'dagesil-10-gel-100g',
          'diclodor-100g-gel',
          'reumon-creme-100mg',
          'reumon-gel-50mg',
          'reumon-locao-200ml',
          'voltaren-emulgel-100g',
          'balaamo-analgesico-basi',
          'dolaren-50-200mg-carnot',
          'dipirona-500mg-gerimed',
          'feldene-gel-05-piroxicam',
          'moviplus-gel-topico-100g',
          'nurofen-musc-400mg-24comp',
          'diclamol-diclofenac-paracetamol-tablets',
        ],
      },
    ],
  },
];

// Produtos sinalizados para Revisão Farmacêutica Humana (fora das 17 prateleiras ou ambíguos):
// Permanecem acessíveis na pesquisa, nas abas de regime (Receita / Venda Livre / Infantis) e em "Ver todos".
export const PHARMACY_REVIEW_QUEUE: PharmacyReviewItem[] = [
  // Dor, febre e corticoides orais (16)
  ...[
    'brufen-400mg',
    'nurofen-morango-200ml',
    'dipirona-500mg-germed',
    'clonix-300mg',
    'diclopara-100tab',
    'voltaren-25-20cap',
    'dexacort-20comp',
    'dexacort-30comp',
    'dexason-4mg-10comp',
    'ben-u-ron-125mg-supositorios',
    'paradol-paracetamol-suspensao',
    'indocid-25mg-60cap',
    'paracetamol-generis-40mg-ml-xarope',
    'zibu-plus-250comp',
    'diclofenac-paracetamol-50-325mg',
    'dimidon-20mg-ml-200ml',
    'ib-u-ron-600mg-30comp',
  ].map((productId) => ({
    productId,
    currentCategory: 'dor-febre (anteriormente misturado em 15 · Suplementos)',
    proposedDisposition: 'Criar prateleira dedicada Analgésicos & Antipiréticos ou validar enquadramento fora das 17 categorias',
    reason: 'Analgésico/AINE ou corticoide sistémico não é suplemento nutricional.',
    validationRequired: 'Confirmar se pretende secção própria fora das 17 principais ou dispensa sob consulta.',
  })),
  // Neurologia / Psiquiatria Oral (8)
  ...[
    'xanax-alprazolam-025mg-50tab',
    'xanax-alprazolam-025mg-30tab',
    'stugeron-forte-cinnarizine',
    'artane-2mg-50comp',
    'anafranil-75mg-clomipramina',
    'haldol-5mg-25comp',
    'risperdal-1mg-ml-30ml',
    'largactil-100mg-20comp',
  ].map((productId) => ({
    productId,
    currentCategory: 'saude-mental-neurologia (anteriormente misturado em 13 · Anti-hipertensores)',
    proposedDisposition: 'Secção própria de Neurologia / Controlo Especial (fora das 17)',
    reason: 'Psicofármacos/neurologia de controlo especial não pertencem a Anti-hipertensores.',
    validationRequired: 'Validação legal de exibição e dispensa exclusiva mediante receita médica retida em Angola.',
  })),
  // Casos individuais ambíguos / hospitalares / fora de âmbito (11 + 2 vet)
  {
    productId: 'clomifeno-25-50mg-invictus',
    currentCategory: 'cardiometabolico (anteriormente em 03 · Anticoncecionais e 07 · Saúde Sexual)',
    proposedDisposition: 'Endocrinologia / Ginecologia (Fora de Anticoncecionais)',
    reason: 'Citrato de clomifeno é indutor da ovulação/fertilidade — efeito clínico oposto ao de um anticoncecional.',
    validationRequired: 'Confirmar com farmacêutico responsável área terapêutica e restrição de receita.',
  },
  {
    productId: 'saude-da-mulher-150ml',
    currentCategory: 'cardiometabolico (anteriormente em 03 · Anticoncecionais)',
    proposedDisposition: '11 · Higiene Feminina > Terapêutica Ginecológica (se aprovado)',
    reason: 'Solução oral tradicional ginecológica sem composição ativa detalhada no registo local.',
    validationRequired: 'Confirmar composição no rótulo e enquadramento entre ginecologia ou suplementação.',
  },
  {
    productId: 'xatral-od-10mg-30comp',
    currentCategory: 'cardiometabolico (anteriormente em 07 · Saúde Sexual)',
    proposedDisposition: 'Urologia / Próstata (Rx)',
    reason: 'Cloridrato de alfuzosina destina-se à hiperplasia benigna da próstata, não ao bem-estar sexual.',
    validationRequired: 'Confirmar se deve ficar fora das 17 ou numa secção de Urologia.',
  },
  {
    productId: 'papaverine-40mg-rekah',
    currentCategory: 'cardiometabolico (anteriormente em 07 · Saúde Sexual)',
    proposedDisposition: 'Cardiovascular / Antiespasmódico (Rx)',
    reason: 'Papaverina oral atua como vasodilatador/antiespasmódico liso, sem indicação sexual confirmada nesta apresentação.',
    validationRequired: 'Confirmar indicação terapêutica aprovada na embalagem.',
  },
  {
    productId: 'atorvastatina-10mg-portugal',
    currentCategory: 'cardiometabolico (anteriormente em 13 · Anti-hipertensores)',
    proposedDisposition: 'Cardiometabólico / Hipolipemiantes (ou manter em Cardiometabólico)',
    reason: 'Estatina indicada para dislipidemia/colesterol, não é um fármaco anti-hipertensor direto.',
    validationRequired: 'Confirmar se a farmácia agrupa hipolipemiantes com Anti-hipertensores na mesma secção.',
  },
  {
    productId: 'binaxnow-malaria-abbott',
    currentCategory: 'antipaludicos (anteriormente em 15 · Suplementos)',
    proposedDisposition: 'Diagnóstico / Testes Rápidos',
    reason: 'Kit de diagnóstico rápido in vitro; não é suplemento nem medicamento antipalúdico.',
    validationRequired: 'Confirmar enquadramento regulamentar para venda ao público ou uso clínico.',
  },
  {
    productId: 'frasco-colector-esteril-70ml',
    currentCategory: 'higiene-dispositivos (anteriormente em 12 · Injetáveis)',
    proposedDisposition: 'Material Clínico & Colheita de Análises',
    reason: 'Recipiente estéril para colheita de amostras; não é medicamento nem material injetável.',
    validationRequired: 'Confirmar prateleira de material clínico descartável.',
  },
  {
    productId: 'sonda-vesical-foley-2vias',
    currentCategory: 'higiene-dispositivos (anteriormente em 07 · Saúde Sexual e 12 · Injetáveis)',
    proposedDisposition: 'Dispositivos Médicos Hospitalares / Urologia',
    reason: 'Cateter vesical estéril de uso médico/hospitalar; classificação anterior era clinicamente incorreta.',
    validationRequired: 'Confirmar dispensa clínica de dispositivos médico-hospitalares.',
  },
  {
    productId: 'aspirador-manual',
    currentCategory: 'higiene-dispositivos (anteriormente em 12 · Injetáveis)',
    proposedDisposition: 'Dispositivos Médicos / Pequena Cirurgia',
    reason: 'Bomba manual portátil de sucção — requer identificação do modelo/finalidade exata pelo fabricante.',
    validationRequired: 'Validar embalagem para confirmar finalidade (respiratória, obstétrica ou laboratorial).',
  },
  {
    productId: 'oxido-de-zinco-50g-biodinamico',
    currentCategory: 'higiene-dispositivos (anteriormente em 09 · Saúde Oral)',
    proposedDisposition: 'Material Odontológico / Manipulação ou 09 · Saúde Oral',
    reason: 'Pó técnico de uso profissional odontológico/manipulador, não produto de higiene oral doméstica.',
    validationRequired: 'Confirmar se a farmácia dispensa ao público geral ou apenas a clínicas dentárias.',
  },
  {
    productId: 'condor-sacos-15l-60un',
    currentCategory: 'higiene-dispositivos (anteriormente em 16 · Cuidados da Pele)',
    proposedDisposition: 'Consumíveis Sanitários / Limpeza (Fora de Cuidados da Pele)',
    reason: 'Sacos sanitários plásticos de 15 L não são dermocosméticos.',
    validationRequired: 'Confirmar se permanece fora do catálogo farmacêutico ou em consumíveis gerais.',
  },
  {
    productId: 'prednisolona-provets-5mg',
    currentCategory: 'especialidades (anteriormente em 15 · Suplementos)',
    proposedDisposition: 'Uso Veterinário Exclusivo (Separado)',
    reason: 'Corticoide veterinário nunca deve ser misturado com suplementos humanos.',
    validationRequired: 'Manter estritamente segregado de prateleiras para uso humano.',
  },
  {
    productId: 'ampicilina-veterinaria-vetnil-50g',
    currentCategory: 'especialidades (anteriormente em 15 · Suplementos)',
    proposedDisposition: 'Uso Veterinário Exclusivo (Separado)',
    reason: 'Antibiótico veterinário nunca deve ser exibido em suplementos humanos.',
    validationRequired: 'Manter estritamente segregado de prateleiras para uso humano.',
  },
  {
    productId: 'truvcare-termometro-digital',
    currentCategory: 'higiene-dispositivos',
    proposedDisposition: 'Dispositivos Médicos / Medição Clínica',
    reason: 'Termómetro digital clínico autónomo fora das 17 especialidades atuais.',
    validationRequired: 'Confirmar prateleira de dispositivos de medição domiciliária.',
  },
  {
    productId: 'therax-termometro-clinico',
    currentCategory: 'higiene-dispositivos',
    proposedDisposition: 'Dispositivos Médicos / Medição Clínica',
    reason: 'Termómetro clínico de vidro fora das 17 especialidades atuais.',
    validationRequired: 'Confirmar prateleira de dispositivos de medição domiciliária.',
  },
  {
    productId: 'androcur-100mg',
    currentCategory: 'cardiometabolico',
    proposedDisposition: 'Endocrinologia / Oncologia (Rx)',
    reason: 'Antiandrogénico de controlo médico especializado (ciproterona 100 mg) fora de Anticoncecionais/Saúde Sexual.',
    validationRequired: 'Validar exposição pública e dispensa exclusiva mediante receita médica.',
  },
  {
    productId: 'proviron-25mg-20comp',
    currentCategory: 'cardiometabolico',
    proposedDisposition: 'Endocrinologia / Andrologia (Rx)',
    reason: 'Androgénio oral sujeito a receita médica (mesterolona 25 mg) — não deve figurar em Suplementos nem Saúde Sexual.',
    validationRequired: 'Validar exposição pública e dispensa exclusiva mediante receita médica.',
  },
  {
    productId: 'anafranil-25mg-novartis',
    currentCategory: 'dor-febre / psiquiatria',
    proposedDisposition: 'Neurologia / Psiquiatria (Rx Especial)',
    reason: 'Antidepressivo tricíclico (clomipramina 25 mg) sujeito a receita médica estrita.',
    validationRequired: 'Validar dispensa exclusiva sob prescrição médica especializada.',
  },
  {
    productId: 'quincare-quinine-sulfate-300mg',
    currentCategory: 'antipaludicos',
    proposedDisposition: 'Antipalúdicos de Prescrição Hospitalar',
    reason: 'Sulfato de quinina 300 mg para tratamento antipalúdico restrito.',
    validationRequired: 'Confirmar protocolo clínico e prescrição médica.',
  },
  {
    productId: 'cytotec-02mg-macprosol-pfizer',
    currentCategory: 'higiene-feminina',
    proposedDisposition: 'Uso Hospitalar Exclusivo (Misoprostol)',
    reason: 'Prostaglandina de uso estritamente hospitalar/obstétrico restrito.',
    validationRequired: 'Exclusivo para meio hospitalar sob rigoroso controlo médico.',
  },
];

export interface PopularHomeCategory {
  id: string;
  label: string;
  thumbnailUrl: string;
  targetGroupId?: SpecialtyGroupId;
  targetTab?: CatalogRegimeTab;
}

export const POPULAR_HOME_CATEGORIES: PopularHomeCategory[] = [
  {
    id: 'pop-vitaminas',
    label: 'Vitaminas & Suplementos',
    thumbnailUrl: '/products/vitamina-b12-acido-folico-ferro.webp',
    targetGroupId: 'vitaminas',
  },
  {
    id: 'pop-infantis',
    label: 'Cuidados Infantis',
    thumbnailUrl: '/products/nutriben-ar-1.webp',
    targetTab: 'infantil',
  },
  {
    id: 'pop-gerais',
    label: 'Medicamentos Gerais',
    thumbnailUrl: '/products/brufen-400mg.webp',
    targetTab: 'otc',
  },
  {
    id: 'pop-higiene',
    label: 'Cuidados da Pele & Higiene',
    thumbnailUrl: '/products/avene-cleanance-gel-nettoyant.webp',
    targetGroupId: 'cuidados-pele',
  },
];

interface ProductClassificationEntry {
  group: SpecialtyGroup17;
  subcategory: SpecialtySubcategoryDef;
}

const PRODUCT_CLASSIFICATION_MAP: Record<string, ProductClassificationEntry> = {};

for (const group of SPECIALTY_GROUPS_17) {
  for (const subcategory of group.subcategories) {
    for (const productId of subcategory.productIds) {
      PRODUCT_CLASSIFICATION_MAP[productId] = { group, subcategory };
    }
  }
}

export function getProductSpecialtyLocation(productId: string): {
  group: SpecialtyGroup17;
  subcategory: SpecialtySubcategoryDef;
} | null {
  return PRODUCT_CLASSIFICATION_MAP[productId] ?? null;
}

export function productMatchesSpecialtyGroup(
  product: Product,
  groupId: SpecialtyGroupId
): boolean {
  return PRODUCT_CLASSIFICATION_MAP[product.id]?.group.id === groupId;
}

export function productMatchesSubcategory(
  product: Product,
  groupId: SpecialtyGroupId,
  subcategoryId: string
): boolean {
  const entry = PRODUCT_CLASSIFICATION_MAP[product.id];
  return entry?.group.id === groupId && entry.subcategory.id === subcategoryId;
}

export function getGroupSubcategoryStats(
  products: Product[],
  groupId: SpecialtyGroupId
): Array<{ id: string; title: string; count: number }> {
  const group = SPECIALTY_GROUPS_17.find((g) => g.id === groupId);
  if (!group) return [];

  const publishedSet = new Set(
    products.filter((p) => p.published).map((p) => p.id)
  );

  return group.subcategories
    .map((sub) => ({
      id: sub.id,
      title: sub.title,
      count: sub.productIds.filter((id) => publishedSet.has(id)).length,
    }))
    .filter((sub) => sub.count > 0);
}

export function productMatchesRegimeTab(
  product: Product,
  tab: CatalogRegimeTab
): boolean {
  switch (tab) {
    case 'all':
      return true;
    case 'rx':
      return product.dispensing === 'rx';
    case 'otc':
      return product.dispensing === 'otc' || product.dispensing === 'care';
    case 'supplements': {
      const entry = PRODUCT_CLASSIFICATION_MAP[product.id];
      return entry?.group.id === 'vitaminas' || entry?.group.id === 'suplementos';
    }
    case 'infantil': {
      const entry = PRODUCT_CLASSIFICATION_MAP[product.id];
      return (
        entry?.group.id === 'leite-infantil' ||
        entry?.group.id === 'brinquedos-acessorios-infantis' ||
        entry?.subcategory.id === 'pele-infantil' ||
        product.id === 'nurofen-morango-200ml' ||
        product.id === 'otrivine-05mg-10ml' ||
        product.id === 'ben-u-ron-125mg-supositorios' ||
        product.id === 'paracetamol-generis-40mg-ml-xarope' ||
        product.id === 'bisolvon-linctus-crianca' ||
        product.id === 'primperan-criancas-60ml' ||
        product.id === 'vitanium-kids-150ml' ||
        product.id === 'viterra-junior-laranja' ||
        product.id === 'protovit-plus-gotas-20ml' ||
        product.id === 'vicombil-junior' ||
        product.id === 'aero-om-100mg-ml-25ml'
      );
    }
  }
}

export function computeSpecialtyGroupCounts(
  products: Product[]
): Record<SpecialtyGroupId, number> {
  const counts = {} as Record<SpecialtyGroupId, number>;
  for (const group of SPECIALTY_GROUPS_17) {
    counts[group.id] = products.filter(
      (p) => p.published && productMatchesSpecialtyGroup(p, group.id)
    ).length;
  }
  return counts;
}
