import { execSync } from 'node:child_process';
import fs from 'node:fs';

const S = (name) => `public/assets/aistudio/${name}`;

// [id, file, x, y, w, h]
const ITEMS = [
  // Sheet 136 (1024x1024) - 9 items
  ['balaamo-analgesico-basi', S('136.jfif_1b84a6dc.jpg'), 10, 110, 280, 140],
  ['cytotec-02mg-macprosol-pfizer', S('136.jfif_1b84a6dc.jpg'), 300, 45, 115, 260],
  ['dolaren-50-200mg-carnot', S('136.jfif_1b84a6dc.jpg'), 510, 60, 235, 235],
  ['cartilagem-tubarao-calccio-ostra', S('136.jfif_1b84a6dc.jpg'), 755, 60, 260, 235],
  ['cyclogest-400mg-ovulos', S('136.jfif_1b84a6dc.jpg'), 15, 385, 295, 225],
  ['ciflox-ciprofloxacino-750mg', S('136.jfif_1b84a6dc.jpg'), 675, 400, 310, 195],
  ['amlodipina-vitoria-10mg', S('136.jfif_1b84a6dc.jpg'), 10, 725, 305, 215],
  ['amlodipina-olmesartan-5-20mg-vitoria', S('136.jfif_1b84a6dc.jpg'), 330, 715, 325, 235],
  ['anafranil-25mg-novartis', S('136.jfif_1b84a6dc.jpg'), 675, 735, 305, 185],

  // Sheet 133 (1024x1024) - 10 items
  ['quincare-quinine-sulfate-300mg', S('133.jfif_5cca8a4b.jpg'), 20, 50, 185, 400],
  ['potassio-permanganato-100g', S('133.jfif_5cca8a4b.jpg'), 225, 45, 175, 400],
  ['depo-provera-150mg-ml', S('133.jfif_5cca8a4b.jpg'), 435, 55, 135, 390],
  ['megamed-plus-multivitaminas-30cap', S('133.jfif_5cca8a4b.jpg'), 600, 60, 190, 385],
  ['megamed-multivitamina-xarope-100ml', S('133.jfif_5cca8a4b.jpg'), 800, 55, 185, 390],
  ['cefalexina-250mg-5ml-dci', S('133.jfif_5cca8a4b.jpg'), 10, 575, 205, 375],
  ['acido-folico-5mg-brixmedic', S('133.jfif_5cca8a4b.jpg'), 220, 570, 165, 385],
  ['centrum-homem-30comp', S('133.jfif_5cca8a4b.jpg'), 390, 600, 235, 340],
  ['viterra-junior-laranja-30comp', S('133.jfif_5cca8a4b.jpg'), 570, 560, 215, 380],
  ['cefalexina-250mg-5ml-dci-alt', S('133.jfif_5cca8a4b.jpg'), 785, 575, 205, 375],

  // Sheet 132 (1024x1024) - 10 items
  ['norfloxacina-400mg-tabletas', S('132.jfif_5490a67e.jpg'), 15, 75, 340, 205],
  ['doxiciclina-100mg-mk-blister', S('132.jfif_5490a67e.jpg'), 385, 50, 220, 230],
  ['griseofulvina-fs-500mg-30tab', S('132.jfif_5490a67e.jpg'), 665, 100, 305, 155],
  ['griseofulvina-fs-500mg-box', S('132.jfif_5490a67e.jpg'), 20, 405, 330, 195],
  ['griseofulvina-farmasite-500mg-40cap', S('132.jfif_5490a67e.jpg'), 415, 380, 160, 225],
  ['penicillin-v-potassium-100tab', S('132.jfif_5490a67e.jpg'), 655, 400, 320, 195],
  ['dulcolax-bisacodyl-5mg-30cp', S('132.jfif_5490a67e.jpg'), 20, 675, 180, 300],
  ['dulcolax-bisacodyl-5mg-50cp', S('132.jfif_5490a67e.jpg'), 220, 675, 175, 300],
  ['sulfzinco-sulfato-zinco-20mg', S('132.jfif_5490a67e.jpg'), 425, 705, 150, 260],
  ['cifinin-ciprofloxacin-iv-100ml', S('132.jfif_5490a67e.jpg'), 810, 680, 175, 290],

  // Sheet 131 (1024x1024) - 10 items
  ['nalidixic-acid-500mg-16blisters', S('131.jfif_8ed9828f.jpg'), 30, 80, 250, 235],
  ['dipirona-500mg-gerimed', S('131.jfif_8ed9828f.jpg'), 320, 45, 140, 295],
  ['procaine-penicillin-g-sodium-inj', S('131.jfif_8ed9828f.jpg'), 510, 160, 80, 140],
  ['vitanium-kids-xarope-150ml', S('131.jfif_8ed9828f.jpg'), 740, 55, 125, 280],
  ['hemoforce-forte-500ml', S('131.jfif_8ed9828f.jpg'), 50, 380, 125, 275],
  ['hemoforce-family-200ml', S('131.jfif_8ed9828f.jpg'), 345, 380, 130, 275],
  ['supradyn-protovit-gotas-15ml', S('131.jfif_8ed9828f.jpg'), 570, 405, 125, 255],
  ['vicombil-ferrum-300ml', S('131.jfif_8ed9828f.jpg'), 790, 385, 150, 275],
  ['papaverine-hydrochloride-40mg-rekah', S('131.jfif_8ed9828f.jpg'), 35, 770, 270, 110],
  ['hidrocortisona-10mg-teuto-20g', S('131.jfif_8ed9828f.jpg'), 665, 795, 305, 95],

  // Sheet 57 (1344x756) - 10 items
  ['uriage-bariederm-cica-creme-tubo', S('57.jfif_f8426a8a.jpg'), 305, 45, 75, 435],
  ['uriage-cica-daily-serum-blue', S('57.jfif_f8426a8a.jpg'), 455, 55, 90, 420],
  ['uriage-bariederm-cica-oleo-gold', S('57.jfif_f8426a8a.jpg'), 625, 50, 75, 425],
  ['uriage-bariederm-cica-spf50-creme', S('57.jfif_f8426a8a.jpg'), 780, 45, 90, 435],
  ['avene-cleanance-comedomed-tubo', S('57.jfif_f8426a8a.jpg'), 115, 535, 105, 415],
  ['avene-cleanance-gel-nettoyant-pump', S('57.jfif_f8426a8a.jpg'), 300, 520, 75, 430],
  ['avene-cleanance-women-jour-box', S('57.jfif_f8426a8a.jpg'), 465, 530, 70, 415],
  ['avene-xeracalm-ad-gel-lavante', S('57.jfif_f8426a8a.jpg'), 610, 535, 110, 415],
  ['avene-xeracalm-ad-oleo-lavante', S('57.jfif_f8426a8a.jpg'), 790, 520, 75, 430],

  // Sheet 127 (1024x572) - 10 items
  ['feldene-gel-05-piroxicam', S('127_145b7b5c.webp'), 25, 215, 185, 205],
  ['moviplus-gel-topico-100g', S('127_145b7b5c.webp'), 225, 270, 190, 150],
  ['amoxicilina-125mg-5ml-igpharma-box', S('127_145b7b5c.webp'), 440, 115, 90, 315],
  ['co-artesiane-pediatrico-box', S('127_145b7b5c.webp'), 635, 110, 85, 325],
  ['ospamox-250mg-5ml-box', S('127_145b7b5c.webp'), 835, 95, 120, 350],
  ['novorapid-insulina-100u-box', S('127_145b7b5c.webp'), 45, 535, 145, 310],
  ['primperan-criancas-60ml-syrup', S('127_145b7b5c.webp'), 220, 535, 180, 310],
  ['amoxicilina-sandoz-500mg-30c-box', S('127_145b7b5c.webp'), 420, 620, 165, 225],
  ['amoxicilina-sandoz-500mg-20c-box', S('127_145b7b5c.webp'), 605, 620, 165, 225],
  ['thrombocid-12mg-100g-box', S('127_145b7b5c.webp'), 790, 665, 180, 160],

  // Sheet p31 (1024x1024) - 10 items
  ['bepanthene-pomada-100g', S('p31__1__e3e42d10.jpeg'), 280, 130, 385, 145],
  ['amoxicilina-clavulanico-500-125mg-tablets', S('p31__1__e3e42d10.jpeg'), 700, 115, 270, 175],
  ['bepanthene-baby-pomada-100g', S('p31__1__e3e42d10.jpeg'), 35, 375, 400, 135],
  ['relief-spray-antitick-beego', S('p31__1__e3e42d10.jpeg'), 475, 350, 205, 200],
  ['pricef-ceftriaxona-1g-inj', S('p31__1__e3e42d10.jpeg'), 720, 360, 250, 195],
  ['nurofen-musc-400mg-24comp', S('p31__1__e3e42d10.jpeg'), 35, 525, 280, 175],
  ['ordix-diclofenaco-sodio-75mg-ampolas', S('p31__1__e3e42d10.jpeg'), 40, 730, 290, 240],
  ['amoxicilina-clavulanico-quim-far-875-125mg', S('p31__1__e3e42d10.jpeg'), 350, 710, 280, 255],
  ['relief-spray-bottled-dropper', S('p31__1__e3e42d10.jpeg'), 650, 590, 90, 370],
  ['amoxicilina-clavulanato-potassio-500-125mg-brasil', S('p31__1__e3e42d10.jpeg'), 755, 675, 225, 285],

  // Sheet p32 (896x1185) - 12 items
  ['ciproflox-500mg-altia', S('p_32_3a947940.jpeg'), 45, 60, 235, 175],
  ['irbesartan-hidroclorotiazida-pensa', S('p_32_3a947940.jpeg'), 355, 60, 285, 160],
  ['amoxicilina-generis-500mg-16comp', S('p_32_3a947940.jpeg'), 680, 55, 210, 155],
  ['indapamida-slavia-1-5mg', S('p_32_3a947940.jpeg'), 30, 310, 270, 150],
  ['amoxicilina-generis-500mg-alt', S('p_32_3a947940.jpeg'), 345, 305, 295, 145],
  ['amoxicilina-sandoz-500mg-30c-alt', S('p_32_3a947940.jpeg'), 685, 295, 275, 160],
  ['enalapril-20mg-ms-dura', S('p_32_3a947940.jpeg'), 35, 560, 280, 130],
  ['diclamol-diclofenac-paracetamol-tablets', S('p_32_3a947940.jpeg'), 370, 520, 260, 135],
  ['amlodipina-valsartan-5-160mg-vincenti', S('p_32_3a947940.jpeg'), 680, 555, 210, 130],
  ['amoxicilina-sandoz-500mg-box-alt', S('p_32_3a947940.jpeg'), 55, 825, 240, 140],
  ['bepanthene-pomada-creme-bayer', S('p_32_3a947940.jpeg'), 450, 755, 95, 185],
  ['tanzol-albendazol-suspension', S('p_32_3a947940.jpeg'), 755, 750, 135, 195],

  // Sheet P41 (896x1200) - 12 items
  ['oto-synalar-solucao-10ml', S('P41.jfif_066bad7e.jpg'), 35, 55, 240, 240],
  ['pritor-plus-40-12-5mg', S('P41.jfif_066bad7e.jpg'), 340, 70, 295, 210],
  ['gino-canesfresh-calm-200ml', S('P41.jfif_066bad7e.jpg'), 695, 65, 160, 225],
  ['gino-canesfresh-calm-box', S('P41.jfif_066bad7e.jpg'), 875, 35, 85, 260],
  ['pritor-plus-80-25mg', S('P41.jfif_066bad7e.jpg'), 35, 335, 325, 205],
  ['gino-canesfresh-bottle-alt', S('P41.jfif_066bad7e.jpg'), 395, 350, 110, 190],
  ['gino-canesfresh-box-alt', S('P41.jfif_066bad7e.jpg'), 500, 325, 130, 215],
  ['cordarone-200mg-sanofi', S('P41.jfif_066bad7e.jpg'), 675, 355, 290, 145],
  ['advantan-01-creme-15g', S('P41.jfif_066bad7e.jpg'), 30, 560, 325, 120],
  ['travex-one-200mg-sanofi', S('P41.jfif_066bad7e.jpg'), 625, 530, 310, 145],
  ['travex-one-200mg-retard-100tab', S('P41.jfif_066bad7e.jpg'), 20, 730, 335, 210],
  ['sulfato-neomicina-bacitracina-generico', S('P41.jfif_066bad7e.jpg'), 375, 790, 345, 85],
  ['pic-delicate-plasters-20un', S('P41.jfif_066bad7e.jpg'), 775, 700, 200, 270],
];

console.log(`Processing ${ITEMS.length} items for Batch 6...`);
for (const [id, file, x, y, w, h] of ITEMS) {
  const out = `public/products/${id}.webp`;
  execSync(
    `convert "${file}" -crop ${w}x${h}+${x}+${y} +repage -fuzz 4% -trim +repage -background "#ffffff" -gravity center -resize 428x312 -extent 480x360 -quality 90 "${out}"`
  );
}
console.log('Batch 6 crops complete!');
