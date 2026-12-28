import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import {
  computeSpecialtyGroupCounts,
  getGroupSubcategoryStats,
  getProductSpecialtyLocation,
  PHARMACY_REVIEW_QUEUE,
  productMatchesSpecialtyGroup,
  SPECIALTY_GROUPS_17,
} from '../data/catalogGroups16';
import { PRODUCTS } from '../data/products';
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  INITIAL_CONTACT_MESSAGE,
  SITE_CONFIG,
} from '../data/siteConfig';
import {
  computeCategoryCounts,
  filterAndSortProducts,
  normalizeSearchText,
} from './catalog';
import {
  addOrUpdateOrderItem,
  formatOrderSummaryText,
  getOrderSummaryStats,
  MAX_PRESCRIPTION_SIZE_BYTES,
  removeOrderItem,
  setOrderItemQuantity,
  validatePrescriptionFile,
} from './orderList';

test('catalog integrity: every product has valid category, unique id, real image file, and zero external brand leaks', () => {
  const seenIds = new Set<string>();
  const categoryIds = new Set(CATEGORIES.map((c) => c.id));

  for (const product of PRODUCTS) {
    assert.ok(!seenIds.has(product.id), `Duplicate product id: ${product.id}`);
    seenIds.add(product.id);
    assert.ok(categoryIds.has(product.categoryId), `Unknown categoryId on ${product.id}`);

    const imageDiskPath = path.resolve(process.cwd(), 'public', product.imageUrl.replace(/^\//, ''));
    assert.ok(fs.existsSync(imageDiskPath), `Missing product image on disk: ${imageDiskPath}`);

    const serialized = JSON.stringify(product).toLowerCase();
    assert.ok(!serialized.includes('joyfarma'), `Forbidden brand reference in ${product.id}`);
  }

  const counts = computeCategoryCounts(PRODUCTS, CATEGORIES);
  const sum = Object.values(counts).reduce((a, b) => a + b, 0);
  assert.equal(sum, PRODUCTS.length);

  const productsDir = path.resolve(process.cwd(), 'public', 'products');
  const diskImages = fs.readdirSync(productsDir).filter((f) => f.endsWith('.webp'));
  const referencedImages = new Set(PRODUCTS.map((p) => path.basename(p.imageUrl)));
  for (const diskFile of diskImages) {
    assert.ok(referencedImages.has(diskFile), `Orphan product image not in catalog: ${diskFile}`);
  }
  assert.equal(PRODUCTS.length, 576);
});

test('17-category architecture preserves exact order, Saúde Oral, Ortopedia, zero empty subcategories, and strict pharmaceutical precision', () => {
  assert.equal(SPECIALTY_GROUPS_17.length, 17);
  assert.deepEqual(
    SPECIALTY_GROUPS_17.map((g) => g.title),
    [
      'Vitaminas',
      'Oftálmicos',
      'Anticoncecionais',
      'Antidiabéticos',
      'Antitússicos',
      'Antibióticos',
      'Saúde Sexual',
      'Brinquedos e Acessórios Infantis',
      'Saúde Oral',
      'Digestivos e Gastrite',
      'Higiene Feminina',
      'Injetáveis',
      'Anti-hipertensores',
      'Leite Infantil',
      'Suplementos',
      'Cuidados da Pele',
      'Ortopedia',
    ]
  );

  // Zero references to "Unisexo" or stale "Dentário" / "Joyfarma"
  const serializedGroups = JSON.stringify(SPECIALTY_GROUPS_17).toLowerCase();
  assert.ok(!serializedGroups.includes('unisexo'));
  assert.ok(!serializedGroups.includes('dentário') && !serializedGroups.includes('dentario'));
  assert.ok(!serializedGroups.includes('joyfarma'));

  // Zero empty subcategories and no generic "Outros"
  for (const group of SPECIALTY_GROUPS_17) {
    const stats = getGroupSubcategoryStats(PRODUCTS, group.id);
    assert.equal(stats.length, group.subcategories.length);
    for (const sub of stats) {
      assert.ok(sub.count >= 1, `Empty subcategory ${sub.title} inside ${group.title}`);
      assert.ok(!sub.title.toLowerCase().includes('outros'), `Generic subcategory "Outros" forbidden`);
    }
  }

  // Exact single-primary classification across all 17 categories + audit review queue = 416
  const classifiedIds = new Set<string>();
  for (const group of SPECIALTY_GROUPS_17) {
    for (const sub of group.subcategories) {
      for (const id of sub.productIds) {
        assert.ok(!classifiedIds.has(id), `Duplicate classification across 17 groups: ${id}`);
        classifiedIds.add(id);
      }
    }
  }
  for (const rev of PHARMACY_REVIEW_QUEUE) {
    assert.ok(!classifiedIds.has(rev.productId), `Overlap between 17 shelves and review queue: ${rev.productId}`);
    classifiedIds.add(rev.productId);
  }
  assert.equal(classifiedIds.size, PRODUCTS.length);

  // Critical clinical safety assertions against previous misclassifications & new additions
  assert.equal(getProductSpecialtyLocation('clomifeno-25-50mg-invictus'), null); // Removed from Anticoncecionais
  assert.equal(getProductSpecialtyLocation('clomex-clomifeno-50mg')?.group.id, 'higiene-feminina'); // Ovulation/fertility, never anticoncecional
  assert.equal(getProductSpecialtyLocation('microgynon-21comp')?.group.id, 'anticoncecionais');
  assert.equal(getProductSpecialtyLocation('norlevo-1-5mg')?.group.id, 'anticoncecionais');
  assert.equal(getProductSpecialtyLocation('anestocil-4mg-ml-colirio')?.group.id, 'oftalmicos');
  assert.equal(getProductSpecialtyLocation('ohcare-lite-50-tiras')?.group.id, 'antidiabeticos');
  assert.equal(getProductSpecialtyLocation('vomidrine-50mg-direct')?.group.id, 'digestivos-gastrite');
  assert.equal(getProductSpecialtyLocation('veedalyte-sro-20pacotes')?.group.id, 'digestivos-gastrite');
  assert.equal(getProductSpecialtyLocation('ferro-gradumet-60comp')?.group.id, 'suplementos');
  assert.equal(getProductSpecialtyLocation('alcool-etilico-96-400ml')?.group.id, 'cuidados-pele');
  assert.equal(getProductSpecialtyLocation('cloredex-cloreto-etilo-100ml')?.group.id, 'ortopedia');
  assert.equal(getProductSpecialtyLocation('protegin-care-100ml')?.group.id, 'higiene-feminina');
  assert.equal(getProductSpecialtyLocation('fluconazole-150mg')?.group.id, 'antibioticos');
  assert.equal(getProductSpecialtyLocation('needs-solucao-nasal-cloreto-sodio')?.group.id, 'antitussicos');
  assert.equal(getProductSpecialtyLocation('velderma-baby-soro-fisiologico')?.group.id, 'antitussicos');
  assert.equal(getProductSpecialtyLocation('xanax-alprazolam-025mg-50tab'), null); // Removed from Anti-hipertensores
  assert.equal(getProductSpecialtyLocation('brufen-400mg'), null); // Removed from Suplementos
  assert.equal(getProductSpecialtyLocation('flamingo-cervical-collar')?.group.id, 'ortopedia');
  assert.equal(getProductSpecialtyLocation('diclofenac-gel-ip')?.group.id, 'ortopedia');
  assert.equal(getProductSpecialtyLocation('listerine-mentol-suave-500ml')?.group.id, 'saude-oral');
  assert.equal(getProductSpecialtyLocation('nutriben-ar-1')?.group.id, 'leite-infantil');
  assert.equal(getProductSpecialtyLocation('flamingo-baby-carrier')?.group.id, 'brinquedos-acessorios-infantis');
  assert.equal(getProductSpecialtyLocation('alphagan-02-colirio-5ml')?.group.id, 'oftalmicos');
  assert.equal(getProductSpecialtyLocation('xalatan-latanoprosta-50mcg')?.group.id, 'oftalmicos');
  assert.equal(getProductSpecialtyLocation('pulmicort-nasal-aqua-32mcg')?.group.id, 'antitussicos');
  assert.equal(getProductSpecialtyLocation('domperidona-10mg-eurofarma-60comp')?.group.id, 'digestivos-gastrite');
  assert.equal(getProductSpecialtyLocation('fluomizin-10mg-vaginal')?.group.id, 'higiene-feminina');
  assert.equal(getProductSpecialtyLocation('arther-alfa-beta-arteether-3x2ml')?.group.id, 'injetaveis');
  assert.equal(getProductSpecialtyLocation('voltaren-emulgel-100g')?.group.id, 'ortopedia');
  assert.equal(getProductSpecialtyLocation('reumon-gel-50mg')?.group.id, 'ortopedia');
  assert.equal(getProductSpecialtyLocation('ib-u-ron-600mg-30comp'), null); // Oral NSAID in Pharmacy Review Queue

  const counts = computeSpecialtyGroupCounts(PRODUCTS);
  assert.equal(counts['saude-oral'], 13);
  assert.equal(counts['ortopedia'], 31);
  assert.equal(counts['anticoncecionais'], 7);
  assert.equal(counts['saude-sexual'], 0);
  assert.equal(counts['leite-infantil'], 6);
  assert.equal(counts['oftalmicos'], 13);
});

test('catalog search and filtering matches name and active ingredient without diacritic sensitivity', () => {
  const ibuResult = filterAndSortProducts(
    PRODUCTS,
    { query: 'ibuprofeno', categoryId: 'all', dispensingFilter: 'all', sortBy: 'name-asc' },
    CATEGORY_MAP
  );
  assert.ok(ibuResult.some((p) => p.id === 'brufen-400mg'));
  assert.ok(ibuResult.some((p) => p.id === 'nurofen-morango-200ml'));
  assert.ok(ibuResult.some((p) => p.id === 'dimidon-20mg-ml-200ml'));
  assert.ok(ibuResult.some((p) => p.id === 'ib-u-ron-600mg-30comp'));

  const noAccentResult = filterAndSortProducts(
    PRODUCTS,
    { query: 'acido nalidixico', categoryId: 'antibioticos', dispensingFilter: 'rx', sortBy: 'name-asc' },
    CATEGORY_MAP
  );
  assert.equal(noAccentResult.length, 2);
  assert.ok(noAccentResult.some((p) => p.id === 'nalidixic-500mg'));
  assert.equal(normalizeSearchText('Solução Oftálmica'), 'solucao oftalmica');

  assert.ok(productMatchesSpecialtyGroup(PRODUCTS.find((p) => p.id === 'tantum-verde-solucao-bucal-240ml')!, 'saude-oral'));
  assert.ok(productMatchesSpecialtyGroup(PRODUCTS.find((p) => p.id === 'prednisolona-provets-5mg')!, 'suplementos') === false);
});

test('order list formats WhatsApp consultation summary without prices and includes saved client profile', () => {
  const brufen = PRODUCTS.find((p) => p.id === 'brufen-400mg')!;
  const amox = PRODUCTS.find((p) => p.id === 'amoxicilina-sandoz-500mg-30cap')!;

  let list = addOrUpdateOrderItem([], brufen, CATEGORY_MAP, 1);
  list = addOrUpdateOrderItem(list, brufen, CATEGORY_MAP, 2);
  list = addOrUpdateOrderItem(list, amox, CATEGORY_MAP, 1);

  assert.equal(list.length, 2);
  assert.equal(list[0].quantity, 3);

  const stats = getOrderSummaryStats(list);
  assert.equal(stats.referencesCount, 2);
  assert.equal(stats.totalUnits, 4);
  assert.equal(stats.hasRxItems, true);

  list = setOrderItemQuantity(list, brufen.id, 0);
  assert.equal(list.length, 1);

  const summary = formatOrderSummaryText(list, { name: 'Maria Antónia', phone: '+244 923 000 000' });
  assert.ok(summary.includes('Utente: Maria Antónia'));
  assert.ok(summary.includes('Contacto: +244 923 000 000'));
  assert.ok(summary.includes('Amoxicilina Sandoz 500 mg'));
  assert.ok(summary.includes('disponibilidade'));
  assert.ok(!summary.includes('€') && !summary.includes('$') && !summary.includes('Kz'));

  list = removeOrderItem(list, amox.id);
  assert.equal(list.length, 0);
});

test('prescription file validation enforces type and size rules', () => {
  assert.equal(
    validatePrescriptionFile({ name: 'receita.jpg', type: 'image/jpeg', size: 120_000 }).valid,
    true
  );
  assert.equal(
    validatePrescriptionFile({ name: 'receita.pdf', type: 'application/pdf', size: 500_000 }).valid,
    true
  );
  assert.equal(
    validatePrescriptionFile({ name: 'script.exe', type: 'application/x-msdownload', size: 1024 }).valid,
    false
  );
  assert.equal(
    validatePrescriptionFile({
      name: 'huge.png',
      type: 'image/png',
      size: MAX_PRESCRIPTION_SIZE_BYTES + 1,
    }).valid,
    false
  );
});

test('WhatsApp builder formats confirmed Luanda number and product queries cleanly', () => {
  const directUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, INITIAL_CONTACT_MESSAGE);
  assert.ok(directUrl?.startsWith('https://wa.me/244939220382?text='));

  const sampleUrl = buildWhatsAppUrl(
    '+244 934 423 145',
    buildProductWhatsAppMessage({
      name: 'Brufen 400 mg',
      presentation: '20 comprimidos',
      dosage: '400 mg',
    })
  );
  assert.ok(sampleUrl?.startsWith('https://wa.me/244934423145?text='));
});
