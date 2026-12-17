import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import JSZip from 'jszip';

const ROOT = process.cwd();
const COVERS_DIR = path.join(ROOT, 'public', 'covers');
const AUTHORS_DIR = path.join(ROOT, 'public', 'authors');
const BOOKS_DIR = path.join(ROOT, 'public', 'books');
const TMP_HTML_DIR = path.join(ROOT, '.data', 'tmp-html');

for (const dir of [COVERS_DIR, AUTHORS_DIR, BOOKS_DIR, TMP_HTML_DIR]) {
  fs.mkdirSync(dir, { recursive: true });
}

const CHROME_PATH = fs.existsSync('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  : 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const PALETTES = [
  { bg: '#1B4332', accent: '#D4AF37', ink: '#FAF6EE', border: '#2D6A4F' },
  { bg: '#7C1D26', accent: '#F3E5AB', ink: '#FAF6EE', border: '#A42E39' },
  { bg: '#FAF6EE', accent: '#7C1D26', ink: '#1B4332', border: '#C59B43' },
  { bg: '#1F3A3D', accent: '#E0B973', ink: '#F7F3E9', border: '#325B60' },
  { bg: '#5C2018', accent: '#F0D7A7', ink: '#FAF6EE', border: '#8A3B2E' },
  { bg: '#264027', accent: '#E5C687', ink: '#F9F5EB', border: '#416B43' },
];

const COVERS = [
  { file: 'gitanjali.svg', titleBn: 'গীতাঞ্জলি', titleEn: 'Gitanjali', authorBn: 'রবীন্দ্রনাথ ঠাকুর', tag: 'কাব্যগ্রন্থ • ১৯১০', p: 0 },
  { file: 'pather-panchali.svg', titleBn: 'পথের পাঁচালী', titleEn: 'Pather Panchali', authorBn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়', tag: 'উপন্যাস • ১৯২৯', p: 2 },
  { file: 'agnibeena.svg', titleBn: 'অগ্নিবীণা', titleEn: 'Agnibeena', authorBn: 'কাজী নজরুল ইসলাম', tag: 'কাব্যগ্রন্থ • ১৯২২', p: 1 },
  { file: 'kapalkundala.svg', titleBn: 'কপালকুণ্ডলা', titleEn: 'Kapalkundala', authorBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', tag: 'রোমান্টিক উপন্যাস • ১৮৬৬', p: 3 },
  { file: 'bishad-sindhu.svg', titleBn: 'বিষাদ-সিন্ধু', titleEn: 'Bishad Sindhu', authorBn: 'মীর মশাররফ হোসেন', tag: 'ইসলামী ধ্রুপদী • ১৮৮৫', p: 4 },
  { file: 'devdas.svg', titleBn: 'দেবদাস', titleEn: 'Devdas', authorBn: 'শরৎচন্দ্র চট্টোপাধ্যায়', tag: 'উপন্যাস • ১৯১৭', p: 1 },
  { file: 'abol-tabol.svg', titleBn: 'আবোল তাবোল', titleEn: 'Abol Tabol', authorBn: 'সুকুমার রায়', tag: 'শিশু সাহিত্য • ১৯২৩', p: 2 },
  { file: 'galpaguchha.svg', titleBn: 'গল্পগুচ্ছ', titleEn: 'Galpaguchha', authorBn: 'রবীন্দ্রনাথ ঠাকুর', tag: 'ছোটগল্প • ১৯০০', p: 5 },
  { file: 'sultanas-dream.svg', titleBn: 'সুলতানার স্বপ্ন', titleEn: "Sultana's Dream", authorBn: 'বেগম রোকেয়া', tag: 'কল্পকাহিনী • ১৯০৫', p: 0 },
  { file: 'anandamath.svg', titleBn: 'আনন্দমঠ', titleEn: 'Anandamath', authorBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', tag: 'ঐতিহাসিক • ১৮৮২', p: 4 },
  { file: 'banalata-sen.svg', titleBn: 'বনলতা সেন', titleEn: 'Banalata Sen', authorBn: 'জীবনানন্দ দাশ', tag: 'কবিতা • ১৯৪২', p: 3 },
  { file: 'nil-darpan.svg', titleBn: 'নীলদর্পণ', titleEn: 'Nil Darpan', authorBn: 'দীনবন্ধু মিত্র', tag: 'মঞ্চনাট্য • ১৮৬০', p: 1 },
  { file: 'meghnad-badh.svg', titleBn: 'মেঘনাদবধ কাব্য', titleEn: 'Meghnad Badh Kavya', authorBn: 'মাইকেল মধুসূদন দত্ত', tag: 'মহাকাব্য • ১৮৬১', p: 0 },
  { file: 'abarodh-basini.svg', titleBn: 'অবরোধ-বাসিনী', titleEn: 'Abarodh Basini', authorBn: 'বেগম রোকেয়া', tag: 'নন-ফিকশন • ১৯৩১', p: 2 },
  { file: 'kamalakanter-daptar.svg', titleBn: 'কমলাকান্তের দপ্তর', titleEn: 'Kamalakanter Daptar', authorBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', tag: 'প্রবন্ধ • ১৮৭৫', p: 5 },
  { file: 'bangla-sahityer-path.svg', titleBn: 'বাংলা সাহিত্যের ইতিহাস', titleEn: 'History of Bengali Lit.', authorBn: 'অক্ষরায়ন পর্ষদ', tag: 'শিক্ষামূলক • ২০২৬', p: 0 },
  { file: 'shesher-kobita.svg', titleBn: 'শেষের কবিতা', titleEn: 'Shesher Kobita', authorBn: 'রবীন্দ্রনাথ ঠাকুর', tag: 'রোমান্টিক উপন্যাস • ১৯২৯', p: 1 },
  { file: 'srikanta.svg', titleBn: 'শ্রীকান্ত', titleEn: 'Srikanta', authorBn: 'শরৎচন্দ্র চট্টোপাধ্যায়', tag: 'উপন্যাস • ১৯১৭', p: 3 },
  { file: 'padma-nadir-majhi.svg', titleBn: 'পদ্মা নদীর মাঝি', titleEn: 'Padma Nadir Majhi', authorBn: 'মানিক বন্দ্যোপাধ্যায়', tag: 'উপন্যাস • ১৯৩৬', p: 0 },
  { file: 'nakshi-kanthar-math.svg', titleBn: 'নকশী কাঁথার মাঠ', titleEn: 'Nakshi Kanthar Math', authorBn: 'জসীমউদ্দীন', tag: 'কাহিনীকাব্য • ১৯২৯', p: 4 },
  { file: 'chander-pahar.svg', titleBn: 'চাঁদের পাহাড়', titleEn: 'Chander Pahar', authorBn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়', tag: 'কল্পকাহিনী • ১৯৩৭', p: 5 },
  { file: 'hajabarala.svg', titleBn: 'হযবরল', titleEn: 'HaJaBaRaLa', authorBn: 'সুকুমার রায়', tag: 'শিশু সাহিত্য • ১৯২১', p: 2 },
  { file: 'barnaparichay.svg', titleBn: 'বর্ণপরিচয়', titleEn: 'Barnaparichay', authorBn: 'ঈশ্বরচন্দ্র বিদ্যাসাগর', tag: 'শিক্ষামূলক • ১৮৫৫', p: 0 },
  { file: 'raktakarabi.svg', titleBn: 'রক্তকরবী', titleEn: 'Raktakarabi', authorBn: 'রবীন্দ্রনাথ ঠাকুর', tag: 'মঞ্চনাট্য • ১৯২৬', p: 1 },
];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

for (const c of COVERS) {
  const pal = PALETTES[c.p];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" width="400" height="560">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal.bg}"/>
      <stop offset="100%" stop-color="${pal.border}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="560" fill="url(#g)" rx="12"/>
  <rect x="18" y="18" width="364" height="524" fill="none" stroke="${pal.accent}" stroke-width="2" rx="8" opacity="0.85"/>
  <rect x="26" y="26" width="348" height="508" fill="none" stroke="${pal.accent}" stroke-width="0.75" rx="6" opacity="0.5"/>
  <!-- Alpona corner motifs -->
  <circle cx="200" cy="118" r="46" fill="none" stroke="${pal.accent}" stroke-width="1.5" opacity="0.65"/>
  <circle cx="200" cy="118" r="34" fill="none" stroke="${pal.accent}" stroke-width="1" stroke-dasharray="4 4" opacity="0.75"/>
  <path d="M200 84 L212 118 L200 152 L188 118 Z" fill="${pal.accent}" opacity="0.35"/>
  <path d="M166 118 L200 106 L234 118 L200 130 Z" fill="${pal.accent}" opacity="0.35"/>
  <circle cx="200" cy="118" r="7" fill="${pal.accent}"/>
  <text x="200" y="210" text-anchor="middle" fill="${pal.accent}" font-family="'Noto Sans Bengali', sans-serif" font-size="14" letter-spacing="1.5">${esc(c.tag)}</text>
  <text x="200" y="275" text-anchor="middle" fill="${pal.ink}" font-family="'Noto Serif Bengali', Georgia, serif" font-size="34" font-weight="700">${esc(c.titleBn)}</text>
  <text x="200" y="314" text-anchor="middle" fill="${pal.accent}" font-family="Georgia, serif" font-size="18" font-style="italic">${esc(c.titleEn)}</text>
  <line x1="110" y1="352" x2="290" y2="352" stroke="${pal.accent}" stroke-width="1.2" opacity="0.7"/>
  <text x="200" y="405" text-anchor="middle" fill="${pal.ink}" font-family="'Noto Sans Bengali', sans-serif" font-size="18" opacity="0.95">${esc(c.authorBn)}</text>
  <text x="200" y="492" text-anchor="middle" fill="${pal.accent}" font-family="'Noto Serif Bengali', serif" font-size="13" opacity="0.85">অক্ষরায়ন • Okkhorayon</text>
</svg>`;
  fs.writeFileSync(path.join(COVERS_DIR, c.file), svg, 'utf8');
}

const AUTHORS = [
  { file: 'rabindranath-tagore.svg', nameBn: 'রবীন্দ্রনাথ ঠাকুর', initials: 'RT', years: '1861–1941', bg: '#1B4332' },
  { file: 'kazi-nazrul-islam.svg', nameBn: 'কাজী নজরুল ইসলাম', initials: 'KN', years: '1899–1976', bg: '#7C1D26' },
  { file: 'bankim-chandra.svg', nameBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়', initials: 'BC', years: '1838–1894', bg: '#264027' },
  { file: 'sarat-chandra.svg', nameBn: 'শরৎচন্দ্র চট্টোপাধ্যায়', initials: 'SC', years: '1876–1938', bg: '#1F3A3D' },
  { file: 'bibhutibhushan.svg', nameBn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়', initials: 'BB', years: '1894–1950', bg: '#3B4D2B' },
  { file: 'jibanananda-das.svg', nameBn: 'জীবনানন্দ দাশ', initials: 'JD', years: '1899–1954', bg: '#2F3E46' },
  { file: 'begum-rokeya.svg', nameBn: 'বেগম রোকেয়া', initials: 'BR', years: '1880–1932', bg: '#6B2737' },
  { file: 'sukumar-ray.svg', nameBn: 'সুকুমার রায়', initials: 'SR', years: '1887–1923', bg: '#5C3A21' },
  { file: 'madhusudan-dutt.svg', nameBn: 'মাইকেল মধুসূদন দত্ত', initials: 'MD', years: '1824–1873', bg: '#2B3A67' },
  { file: 'mir-mosharraf.svg', nameBn: 'মীর মশাররফ হোসেন', initials: 'MM', years: '1847–1912', bg: '#4A2C2A' },
  { file: 'dinabandhu-mitra.svg', nameBn: 'দীনবন্ধু মিত্র', initials: 'DM', years: '1830–1873', bg: '#384B42' },
  { file: 'okkhorayon-board.svg', nameBn: 'অক্ষরায়ন পর্ষদ', initials: 'অ', years: '2024–', bg: '#1B4332' },
  { file: 'manik-bandyopadhyay.svg', nameBn: 'মানিক বন্দ্যোপাধ্যায়', initials: 'MB', years: '1908–1956', bg: '#1F3A3D' },
  { file: 'jasimuddin.svg', nameBn: 'জসীমউদ্দীন', initials: 'JM', years: '1903–1976', bg: '#264027' },
  { file: 'vidyasagar.svg', nameBn: 'ঈশ্বরচন্দ্র বিদ্যাসাগর', initials: 'IV', years: '1820–1891', bg: '#5C2018' },
  { file: 'tarasankar.svg', nameBn: 'তারাশঙ্কর বন্দ্যোপাধ্যায়', initials: 'TB', years: '1898–1971', bg: '#4A2C2A' },
];

for (const a of AUTHORS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320">
  <rect width="320" height="320" rx="24" fill="#FAF6EE"/>
  <rect x="12" y="12" width="296" height="296" rx="18" fill="${a.bg}" stroke="#C59B43" stroke-width="2"/>
  <circle cx="160" cy="128" r="64" fill="#FAF6EE" fill-opacity="0.12" stroke="#E5C687" stroke-width="2"/>
  <!-- Stylized bust silhouette -->
  <circle cx="160" cy="112" r="24" fill="#E5C687" opacity="0.9"/>
  <path d="M114 176 C118 148, 202 148, 206 176" fill="#E5C687" opacity="0.85"/>
  <text x="160" y="226" text-anchor="middle" fill="#FAF6EE" font-family="'Noto Serif Bengali', serif" font-size="20" font-weight="700">${esc(a.nameBn)}</text>
  <text x="160" y="256" text-anchor="middle" fill="#E5C687" font-family="Georgia, serif" font-size="14">${esc(a.years)} • ${esc(a.initials)}</text>
</svg>`;
  fs.writeFileSync(path.join(AUTHORS_DIR, a.file), svg, 'utf8');
}

const BOOK_CONTENT = {
  gitanjali: {
    titleBn: 'গীতাঞ্জলি',
    titleEn: 'Gitanjali — Song Offerings',
    authorBn: 'রবীন্দ্রনাথ ঠাকুর',
    pages: [
      {
        heading: 'প্রথম পাঠ — নিবেদন',
        bn: 'আমার মাথা নত করে দাও হে তোমার চরণধুলার তলে। সকল অহংকার হে আমার ডুবাও চোখের জলে। নিজেরে করিতে গৌরব দান নিজেরে কেবলই করি অপমান, আপনারে শুধু ঘেরিয়া ঘেরিয়া ঘুরে মরি পলে পলে।',
        en: 'Thou hast made me endless, such is thy pleasure. This frail vessel thou emptiest again and again, and fillest it ever with fresh life.',
      },
      {
        heading: 'চিত্ত যেথা ভয়শূন্য',
        bn: 'চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির, জ্ঞান যেথা মুক্ত, যেথা গৃহের প্রাচীর আপন প্রাঙ্গণতলে দিবসশর্বরী বসুধারে রাখে নাই খণ্ড ক্ষুদ্র করি।',
        en: 'Where the mind is without fear and the head is held high; where knowledge is free; where the world has not been broken up into fragments by narrow domestic walls.',
      },
      {
        heading: 'আজি ঝড়ের রাতে',
        bn: 'আজি ঝড়ের রাতে তোমার অভিসার পরানসখা বন্ধু হে আমার। আকাশ কাঁদে হতাশ-সম, নাই যে ঘুম নয়নে মম— দুয়ার খুলি হে প্রিয়তম চাই যে বারে বার।',
        en: 'Art thou abroad on this stormy night on thy journey of love, my friend? The sky groans like one in despair. I have no sleep tonight.',
      },
      {
        heading: 'জীবন-দেবতা',
        bn: 'জীবনে যত পূজা হল না সারা জানি হে জানি তাও হয়নি হারা। যে ফুল না ফুটিতে ঝরেছে ধরণীতে, যে নদী মরুপথে হারাল ধারা— জানি হে জানি তাও হয়নি হারা।',
        en: 'All that has remained unfinished in life, I know, has not been lost; every unspoken song waits quietly in thy hands.',
      },
      {
        heading: 'শান্তি ও সমর্পণ',
        bn: 'যে গান আজও গাইনি আমি সেই গানেরই তরে, বীণা আমার বাঁধা আছে তোমারই অন্তরে।',
        en: 'The song that I came to sing remains unsung to this day. I have spent my days in stringing and in unstringing my instrument.',
      },
    ],
  },
  'pather-panchali': {
    titleBn: 'পথের পাঁচালী',
    titleEn: 'Pather Panchali',
    authorBn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়',
    pages: [
      {
        heading: 'প্রথম অধ্যায় — নিশ্চিন্দিপুর',
        bn: 'নিশ্চিন্দিপুর গ্রামের একেবারে উত্তর প্রান্তে হরিহর রায়ের পৈতৃক ভিটা। চারিদিকে বাঁশবাগান, আম-কাঁঠালের ছায়া আর প্রাচীন ইছামতীর মৃদু হাওয়া। এই নিরিবিলি পরিবেশে ছোট্ট দুর্গা আর অপুর শৈশব কাটতে থাকে।',
        en: 'At the northern edge of Nishchindipur stood Harihar Ray’s ancestral cottage, shaded by bamboo groves and mango trees where Durga and young Apu grew up.',
      },
      {
        heading: 'অপুর বিস্ময়',
        bn: 'অপু জানালার ফাঁক দিয়ে দূর আকাশের মেঘের দিকে তাকিয়ে থাকে। দিদি দুর্গা মাঝে মাঝেই কুড়িয়ে আনা বুনো ফল আর রঙিন কাচের টুকরো অপুর হাতে তুলে দেয়।',
        en: 'Apu gazed at drifting clouds beyond the courtyard, while his elder sister Durga treasured wild berries and bits of colored glass like royal jewels.',
      },
      {
        heading: 'রেলগাড়ির দেখা',
        bn: 'কাশবনের ভেতর দিয়ে প্রথমবার যখন তারা দুজনে দূরের কালো ধোঁয়া আর সাদা ধবধবে কাশফুলের মাঝখান দিয়ে ছুটে চলা রেলগাড়ি দেখল, অপুর চোখে এক নতুন পৃথিবীর দরজা খুলে গেল।',
        en: 'Running through tall white kash grass, brother and sister caught their first glimpse of a distant steam train—opening a horizon beyond the village.',
      },
      {
        heading: 'বর্ষার দিন ও পথের ডাক',
        bn: 'শ্রাবণের অঝোর ধারায় টিনের চালে বৃষ্টির শব্দ ওঠে। পথের দেবতা যেন নীরবে ডেকে বলেন—তোমার যাত্রা এখনো শুরুই হয়নি, সামনে পড়ে আছে অসীম পৃথিবী।',
        en: 'Rain drummed gently on the tin roof, and the quiet spirit of the open road whispered of journeys yet to begin.',
      },
    ],
  },
  agnibeena: {
    titleBn: 'অগ্নিবীণা',
    titleEn: 'Agnibeena',
    authorBn: 'কাজী নজরুল ইসলাম',
    pages: [
      {
        heading: 'প্রলয়োল্লাস',
        bn: 'তোরা সব জয়ধ্বনি কর! তোরা সব জয়ধ্বনি কর! ঐ নূতনের কেতন ওড়ে কালবোশেখীর ঝড়। তোরা সব জয়ধ্বনি কর!',
        en: 'Sound the chorus of victory! Behold, the banner of the new age rises upon the Nor’wester storm!',
      },
      {
        heading: 'বিদ্রোহী',
        bn: 'বল বীর— বল উন্নত মম শির! শির নেহারি আমারি নত-শির ওই শিখর হিমাদ্রির! আমি চিরদুর্দম, দুর্বিনীত, নৃশংস, মহাপ্রলয়ের আমি নটরাজ, আমি সাইক্লোন, আমি ধ্বংস!',
        en: 'Proclaim, O hero—proclaim: Ever high is my head! Looking at my unbowed brow, even the Himalayan peaks bow down.',
      },
      {
        heading: 'মানুষ ও সাম্য',
        bn: 'আমি সেই দিন হব শান্ত, যবে উৎপীড়িতের ক্রন্দন-রোল আকাশে বাতাসে ধ্বনিবে না, অত্যাচারীর খড়্গ কৃপাণ ভীম রণভূমে রণিবে না।',
        en: 'I shall rest only on the day when the cries of the oppressed no longer echo through sky and wind.',
      },
      {
        heading: 'আগমনী',
        bn: 'অন্ধকারের বুক চিরে জাগে আলোর নিশান—নবযুগের সৃজনী সুরে বাজে অগ্নিবীণার গান।',
        en: 'Through the heart of night rises the dawn’s standard, echoing the fiery lute of renewal.',
      },
    ],
  },
  kapalkundala: {
    titleBn: 'কপালকুণ্ডলা',
    titleEn: 'Kapalkundala',
    authorBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
    pages: [
      {
        heading: 'প্রথম খণ্ড — সাগরসঙ্গম',
        bn: 'নবকুমার গঙ্গাসাগর হইতে প্রত্যাবর্তনকালে পথ হারাইয়া ফেলিলেন। অরণ্য ও সমুদ্রগর্জনের মাঝে এক রহস্যময় সন্ধ্যায় তাঁহার সম্মুখে এক অদ্ভুত নারীমূর্তি আবির্ভূত হইল।',
        en: 'Returning from Gangasagar, Nabakumar lost his way amidst coastal forests and roaring waves, encountering a mysterious figure at dusk.',
      },
      {
        heading: 'অমর সংলাপ',
        bn: 'কপালকুণ্ডলা নীরবে তাঁহার মুখপানে চাহিয়া কহিলেন— "পথিক, তুমি কি পথ হারাইয়াছ?" এই একটি বাক্যে বাংলা রোমান্টিক সাহিত্যে চিরন্তন সুর ধ্বনিত হইল।',
        en: 'Gazing calmly at the stranger, Kapalkundala spoke the immortal words: "Traveler, have you lost your way?"',
      },
      {
        heading: 'প্রকৃতি ও সংসার',
        bn: 'সমুদ্রতীরের মুক্ত বাতাসে বড় হওয়া কপালকুণ্ডলা সংসারের বাঁধনে বাঁধা পড়িয়াও বারবার খুঁজিয়া বেড়ান অসীম প্রকৃতির মুক্তি।',
        en: 'Raised by the untamed sea, Kapalkundala yearned forever for the boundless freedom of nature.',
      },
      {
        heading: 'উপসংহারের প্রতিধ্বনি',
        bn: 'বঙ্কিমচন্দ্রের অপূর্ব গদ্যে প্রকৃতি, নিয়তি ও মানবমনের দ্বন্দ্ব পাঠককে গভীর ভাবনায় ডুবাইয়া দেয়।',
        en: 'Bankim Chandra’s luminous prose weaves nature, destiny, and human longing into an enduring classic.',
      },
    ],
  },
  'bishad-sindhu': {
    titleBn: 'বিষাদ-সিন্ধু',
    titleEn: 'Bishad Sindhu',
    authorBn: 'মীর মশাররফ হোসেন',
    pages: [
      {
        heading: 'মহররম পর্ব — সূচনা',
        bn: 'মদিনার পবিত্র প্রান্তরে শান্তির বাতাস প্রবাহিত হইতেছে। কিন্তু দূর দিগন্তে ঘনাইয়া আসিতেছে ইতিহাসের এক মহাশোকের অধ্যায়।',
        en: 'A serene breeze blew across Medina, even as the distant horizon gathered the shadow of history’s deepest tragedy.',
      },
      {
        heading: 'ন্যায় ও সত্যের অটলতা',
        bn: 'ইমাম হোসাইন (রা.) সত্য ও ন্যায়ের পথ হইতে এক চুলও বিচ্যুত হইতে চাহেন নাই। ফোরাত নদীর তীরে ত্যাগের মহিমা চিরভাস্বর হইয়া রহিল।',
        en: 'Imam Husayn stood steadfast on the path of truth and conscience beside the Euphrates.',
      },
      {
        heading: 'উদ্ধার ও কারবালার শোক',
        bn: 'মীর মশাররফ হোসেনের গদ্যে কারবালার করুণ আখ্যান বাংলা সাহিত্যে এক অনন্য মহাকাব্যিক রূপ লাভ করিয়াছে।',
        en: 'Through Mir Mosharraf Hossain’s dramatic prose, the chronicle of Karbala attained epic stature in Bengali letters.',
      },
      {
        heading: 'পাঠ-সমাপ্তি',
        bn: 'ধৈর্য, সত্যনিষ্ঠা ও মানবিক বেদনার এই আখ্যান যুগে যুগে পাঠকের অন্তর স্পর্শ করিয়া চলিয়াছে।',
        en: 'A timeless testament to patience, moral courage, and human grief.',
      },
    ],
  },
  devdas: {
    titleBn: 'দেবদাস',
    titleEn: 'Devdas',
    authorBn: 'শরৎচন্দ্র চট্টোপাধ্যায়',
    pages: [
      {
        heading: 'তালসোনাপুর গ্রাম',
        bn: 'গ্রীষ্মের দুপুরবেলা তালসোনাপুর গ্রামের জমিদারবাড়ির পাশে ছোট্ট দেবদাস আর পার্বতীর শৈশব কাটে খুনসুটি আর মায়ায়।',
        en: 'In the sunlit afternoons of Talsonapur village, young Devdas and Parvati shared an inseparable childhood bond.',
      },
      {
        heading: 'অভিমান ও বিচ্ছেদ',
        bn: 'কৈশোর পেরিয়ে যৌবনে পা রাখতেই সমাজ, অহংকার আর অব্যক্ত অভিমান দুজনের মাঝে অদৃশ্য প্রাচীর তুলে দেয়।',
        en: 'As youth arrived, pride, hesitation, and social distance built a quiet wall between two devoted hearts.',
      },
      {
        heading: 'কলকাতা ও চন্দ্রমুখী',
        bn: 'কলকাতার নিঃসঙ্গ রাতে চন্দ্রমুখীর নিঃস্বার্থ সেবা ও সহানুভূতি দেবদাসের ক্লান্ত মনে এক ক্ষণিক আশ্রয় দেয়।',
        en: 'In lonely Kolkata nights, Chandramukhi’s quiet compassion offered solace to Devdas’s restless spirit.',
      },
      {
        heading: 'শেষ যাত্রা',
        bn: 'হাতিপোতা গ্রামের পথে পার্বতীর বাড়ির দুয়ারে এসে থামে এক ক্লান্ত পথিকের দীর্ঘ যাত্রা—শরৎচন্দ্রের কলমে অমর হয়ে থাকে মানবিক করুণা।',
        en: 'At the gates of Parvati’s village, a weary journey ends—leaving behind Sarat Chandra’s enduring portrait of empathy.',
      },
    ],
  },
  'abol-tabol': {
    titleBn: 'আবোল তাবোল',
    titleEn: 'Abol Tabol',
    authorBn: 'সুকুমার রায়',
    pages: [
      {
        heading: 'আবোল তাবোল — ভূমিকা',
        bn: 'আয় রে ভোলা খেয়াল-খোলা স্বপনদোলা নাচিয়ে আয়, আয় রে পাগল আবোল তাবোল মত্ত মাদল বাজিয়ে আয়।',
        en: 'Come, carefree dreamer, swinging on the cradle of fancy; come play the joyful drum of whimsical rhyme!',
      },
      {
        heading: 'সৎপাত্র',
        bn: 'শুনতে পেলুম পোস্তা গিয়ে—তোমার নাকি মেয়ের বিয়ে? গঙ্গারামকে পাত্র পেলে? জানতে চাও সে কেমন ছেলে?',
        en: 'I heard down at Posta that your daughter’s wedding is set—and you’ve picked Gangaram as the groom!',
      },
      {
        heading: 'গোঁফ চুরি',
        bn: 'হেড অফিসের বড়বাবু লোকটি বড় শান্ত, তার যে এমন মাথার ব্যামো কেউ কখনো জানত?',
        en: 'The head clerk at the main office was always mild and calm—who knew he’d declare his mustache stolen!',
      },
      {
        heading: 'খিচুড়ি',
        bn: 'হাঁস ছিল, সজারু, (ব্যাকরণ মানি না), হয়ে গেল "হাঁসজারু" কেমনে তা জানি না!',
        en: 'There was a duck and a porcupine—defying all grammar, they fused into a Duckupine!',
      },
    ],
  },
  galpaguchha: {
    titleBn: 'গল্পগুচ্ছ (নির্বাচিত)',
    titleEn: 'Galpaguchha — Selected Stories',
    authorBn: 'রবীন্দ্রনাথ ঠাকুর',
    pages: [
      {
        heading: 'পোস্টমাস্টার',
        bn: 'কলকাতার ছেলে উলাপুর গ্রামে আসিয়া বড়ই একাকী বোধ করিত। অনাথ বালিকা রতন সন্ধ্যার প্রদীপ জ্বালিয়া তাহার জন্য অপেক্ষা করিত।',
        en: 'A young postmaster from Kolkata felt lonely in remote Ulapur, where little orphan Ratan became his gentle companion.',
      },
      {
        heading: 'কাবুলিওয়ালা',
        bn: 'আমার পাঁচ বছর বয়সের ছোট মেয়ে মিনি একদণ্ড কথা না কহিয়া থাকিতে পারে না। সকালে জানালায় দাঁড়াইয়া সে ডাক দিল— "কাবুলিওয়ালা, ও কাবুলিওয়ালা!"',
        en: 'My five-year-old daughter Mini could not keep quiet for a moment, calling out from the window: "Kabuliwala, O Kabuliwala!"',
      },
      {
        heading: 'ছুটি',
        bn: 'বালক ফটিক চক্রবর্তী গ্রামের নদী, ঘুড়ি ও খোলা আকাশ ছাড়িয়া শহরের বদ্ধ ঘরে আসিয়া হাঁপাইয়া উঠিল—তাহার মন কেবলই মায়ের কাছে ফিরিতে চাহিত।',
        en: 'Young Phatik missed the open rivers and fields of his village, yearning endlessly for home.',
      },
      {
        heading: 'মানবিক মর্মকথা',
        bn: 'গল্পগুচ্ছের প্রতিটি গল্পে গ্রাম ও শহরের সাধারণ মানুষের আনন্দ-বেদনা চিরন্তন শিল্পরূপ পাইয়াছে।',
        en: 'Across Galpaguchha, ordinary lives glow with timeless compassion and poetic truth.',
      },
    ],
  },
  'sultanas-dream': {
    titleBn: 'সুলতানার স্বপ্ন',
    titleEn: "Sultana's Dream",
    authorBn: 'বেগম রোকেয়া সাখাওয়াত হোসেন',
    pages: [
      {
        heading: 'স্বপ্নরাজ্যে প্রবেশ',
        bn: 'এক সন্ধ্যায় আরামকেদারায় বসিয়া ভাবিতে ভাবিতে সুলতানা এক আলোকিত নগরে প্রবেশ করিলেন—যেখানে রাস্তাঘাট বাগানের মতো পরিচ্ছন্ন ও শান্তিময়।',
        en: 'One evening while resting in her armchair, Sultana found herself walking through a luminous city resembling a tranquil garden.',
      },
      {
        heading: 'নারীস্থানের বিজ্ঞান',
        bn: 'সিস্টার সারা জানাইলেন, এখানকার বিশ্ববিদ্যালয়গুলোতে নারীরা সৌরশক্তি, বৃষ্টিসংগ্রহ ও শান্তিপূর্ণ প্রযুক্তির গবেষণা করিয়া সমাজকে স্বনির্ভর করিয়াছেন।',
        en: 'Sister Sara explained how women scientists harnessed solar energy and clean rainwater to sustain a peaceful society.',
      },
      {
        heading: 'শিক্ষা ও আলোর জয়',
        bn: 'অস্ত্র বা যুদ্ধের বদলে জ্ঞান, প্রজ্ঞা ও সহযোগিতাই ছিল সেই কল্পনগরীর প্রকৃত শক্তি।',
        en: 'Not weapons or war, but education, wisdom, and cooperation formed the foundation of Ladyland.',
      },
      {
        heading: 'জাগরণের বার্তা',
        bn: '১৯০৫ সালে রচিত এই আখ্যান আজও সমতা, বিজ্ঞানমনস্কতা ও নারীশিক্ষার এক উজ্জ্বল আলোকবর্তিকা।',
        en: 'Written in 1905, Begum Rokeya’s visionary story remains a beacon of equality and scientific imagination.',
      },
    ],
  },
  anandamath: {
    titleBn: 'আনন্দমঠ',
    titleEn: 'Anandamath',
    authorBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
    pages: [
      {
        heading: 'পদচিহ্ন গ্রাম ও মন্বন্তর',
        bn: '১১৭৬ বঙ্গাব্দে বাংলায় ভয়াবহ দুর্ভিক্ষ দেখা দিল। পদচিহ্ন গ্রামের মহেন্দ্র ও কল্যাণী অন্নের সন্ধানে গৃহ ত্যাগ করিতে বাধ্য হইলেন।',
        en: 'During the devastating Bengal famine of 1770, Mahendra and Kalyani left their village in search of survival.',
      },
      {
        heading: 'অরণ্যের আনন্দমঠ',
        bn: 'গভীর অরণ্যের মাঝে অবস্থিত আনন্দমঠে সন্তানেরা দেশের ও দুর্গত মানুষের সেবায় নিজেদের জীবন উৎসর্গ করিয়াছেন।',
        en: 'Deep within the forest stood Anandamath, where devoted volunteers pledged themselves to serving the suffering land.',
      },
      {
        heading: 'সাহিত্য ও ইতিহাস',
        bn: 'ইতিহাসের বেদনা, দেশপ্রেম ও আত্মত্যাগের এক আবেগময় উপাখ্যান হিসেবে আনন্দমঠ বাংলা সাহিত্যে বিশেষ স্থান অধিকার করিয়া আছে।',
        en: 'Blending history with idealism, Anandamath remains a milestone of 19th-century Bengali fiction.',
      },
      {
        heading: 'পরিশিষ্ট',
        bn: 'পাবলিক ডোমেইন আর্কাইভাল পাঠ হিসেবে সংরক্ষিত।',
        en: 'Preserved as a verified public domain archival text.',
      },
    ],
  },
  'banalata-sen': {
    titleBn: 'বনলতা সেন',
    titleEn: 'Banalata Sen (Archival Read-Only)',
    authorBn: 'জীবনানন্দ দাশ',
    pages: [
      {
        heading: 'বনলতা সেন',
        bn: 'হাজার বছর ধরে আমি পথ হাঁটিতেছি পৃথিবীর পথে, সিংহল সমুদ্র থেকে নিশীথের অন্ধকারে মালয় সাগরে অনেক ঘুরেছি আমি; বিম্বিসার অশোকের ধূসর জগতে সেখানে ছিলাম আমি...',
        en: 'For a thousand years I have walked the paths of the earth, wandering from the sea of Ceylon to the Malayan waters in the dark of night...',
      },
      {
        heading: 'সব পাখি ঘরে আসে',
        bn: 'সব পাখি ঘরে আসে—সব নদী—ফুরায় এ-জীবনের সব লেনদেন; থাকে শুধু অন্ধকার, মুখোমুখি বসিবার বনলতা সেন।',
        en: 'All birds come home, all rivers—all transactions of this life come to an end; there remains only stillness, and sitting face to face with Banalata Sen.',
      },
      {
        heading: 'আট বছর আগের একদিন',
        bn: 'বাংলার হেমন্ত, শিশিরের শব্দ, ধানসিঁড়ি নদী ও শালিকের ডাকে জীবনানন্দের কবিতায় ফুটে উঠেছে এক অনন্য বিষণ্ণ সৌন্দর্য।',
        en: 'Through Bengal’s autumn mist, dewfall, and the Dhanshiri river, Jibanananda captured an unforgettable quiet beauty.',
      },
      {
        heading: 'অনুমোদিত পাঠ নোট',
        bn: 'এই সংস্করণটি লাইসেন্সের শর্তানুযায়ী শুধুমাত্র অক্ষরায়ন ওয়েব পাঠকে অনলাইনে পাঠের জন্য সংরক্ষিত; ডাউনলোড সংরক্ষিত নয়।',
        en: 'This edition is permitted for in-browser reading only on Okkhorayon; file downloading is disabled.',
      },
    ],
  },
  'nil-darpan': {
    titleBn: 'নীলদর্পণ',
    titleEn: 'Nil Darpan',
    authorBn: 'দীনবন্ধু মিত্র',
    pages: [
      {
        heading: 'প্রথম অঙ্ক — স্বরপুর গ্রাম',
        bn: 'গোলকচন্দ্র বসু ও তাঁহার পরিবার নীলকর সাহেবদের জোরজবরদস্তির কারণে চরম সংকটে পড়িয়াছেন। ধানের জমিতে জোর করিয়া নীল চাষ করানো হইতেছে।',
        en: 'Golokchandra Basu and his family face ruin as colonial indigo planters force villagers to sow indigo over rice fields.',
      },
      {
        heading: 'তোরাপ ও কৃষকদের প্রতিবাদ',
        bn: 'সাহসী তোরাপ অন্যায়ের বিরুদ্ধে রুখে দাঁড়ায়। মঞ্চনাটকের সংলাপে গ্রামবাংলার মানুষের আর্তনাদ ও আত্মমর্যাদা স্পষ্ট হইয়া ওঠে।',
        en: 'Torap stands up boldly against injustice, giving voice to the dignity and anguish of Bengal’s peasants.',
      },
      {
        heading: 'মঞ্চনাট্যের ইতিহাস',
        bn: '১৮৬০ সালে ঢাকা থেকে প্রকাশিত এই নাটক বাংলা থিয়েটার ও সামাজিক চেতনার ইতিহাসে এক যুগান্তকারী অধ্যায় সূচনা করে।',
        en: 'First published in Dhaka in 1860, Nil Darpan transformed Bengali theater into a voice of social conscience.',
      },
      {
        heading: 'সমাপ্তি',
        bn: 'উনিশ শতকের বাংলা নাট্যসাহিত্যের অমূল্য সম্পদ হিসেবে সংরক্ষিত।',
        en: 'Preserved as a landmark of 19th-century Bengali drama.',
      },
    ],
  },
  'meghnad-badh': {
    titleBn: 'মেঘনাদবধ কাব্য',
    titleEn: 'Meghnad Badh Kavya',
    authorBn: 'মাইকেল মধুসূদন দত্ত',
    pages: [
      {
        heading: 'প্রথম সর্গ — অভিষেক',
        bn: 'সম্মুখ সমরে পড়ি, বীর-চূড়ামণি বীরবাহু, চলি যবে গেলা যমপুরে অকালে, কহ, হে দেবি অমৃতভাষিণি, কোন বীরবরে বরি সেনাপতি-পদে পাঠাইলা রণে পুনঃ রক্ষঃকুলনিধি রাঘবারি?',
        en: 'Sing, O Muse of sweet speech, whom the Lord of Lanka chose as commander when heroic Birbahu fell untimely in battle.',
      },
      {
        heading: 'অমিত্রাক্ষর ছন্দের বিস্ময়',
        bn: 'মাইকেল মধুসূদন দত্ত প্রথাগত পয়ারের শৃঙ্খল ভাঙিয়া বাংলা কবিতায় নিয়ে আসিলেন গম্ভীর ও প্রবহমান অমিত্রাক্ষর ছন্দ।',
        en: 'Breaking traditional rhymed couplets, Madhusudan Dutt ushered in sweeping enjambment and blank verse in Bengali poetry.',
      },
      {
        heading: 'ষষ্ঠ সর্গ — বধ',
        bn: 'যজ্ঞাগারে নিরস্ত্র মেঘনাদের বীরত্ব ও মাতৃভূমির প্রতি ভালোবাসা বাংলা মহাকাব্যের এক অবিস্মরণীয় মুহূর্ত।',
        en: 'Meghnad’s courage and devotion to his homeland stand as one of Bengali epic poetry’s most moving episodes.',
      },
      {
        heading: 'উপসংহার',
        bn: 'বাংলা নবজাগরণের মহাকাব্যিক কীর্তি।',
        en: 'An enduring epic monument of the Bengali Renaissance.',
      },
    ],
  },
  'abarodh-basini': {
    titleBn: 'অবরোধ-বাসিনী',
    titleEn: 'Abarodh Basini',
    authorBn: 'বেগম রোকেয়া সাখাওয়াত হোসেন',
    pages: [
      {
        heading: 'ভূমিকা — সামাজিক বাস্তবতা',
        bn: 'অবরোধ-বাসিনী গ্রন্থে বেগম রোকেয়া তৎকালীন সমাজে নারীদের ওপর চাপিয়ে দেওয়া অতিরিক্ত পর্দা ও অবরোধ প্রথার ৪৭টি বাস্তব ঘটনা লিপিবদ্ধ করেছেন।',
        en: 'In Abarodh Basini, Begum Rokeya recorded 47 factual accounts illustrating the hardships of rigid seclusion.',
      },
      {
        heading: 'সচেতনতা ও শিক্ষার আহ্বান',
        bn: 'তিনি ব্যঙ্গ ও মমতার মিশেলে দেখিয়েছেন কীভাবে শিক্ষার অভাবে ও কুসংস্কারে সমাজের অর্ধেক শক্তি অবরুদ্ধ ছিল।',
        en: 'With sharp wit and empathy, she showed how lack of education confined half of society.',
      },
      {
        heading: 'মুক্তির আলোকরেখা',
        bn: 'নারীশিক্ষার প্রসারের মধ্য দিয়েই একটি সুস্থ, প্রগতিশীল সমাজ গড়ে উঠতে পারে—এই ছিল তাঁর আজীবনের সাধনা।',
        en: 'Her lifelong conviction held that women’s education is the true cornerstone of a thriving society.',
      },
      {
        heading: 'আর্কাইভ নোট',
        bn: 'পাবলিক ডোমেইন নন-ফিকশন সংস্করণ।',
        en: 'Public domain non-fiction archival edition.',
      },
    ],
  },
  'kamalakanter-daptar': {
    titleBn: 'কমলাকান্তের দপ্তর',
    titleEn: 'Kamalakanter Daptar',
    authorBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়',
    pages: [
      {
        heading: 'একা — কে গায় ওই?',
        bn: 'কমলাকান্ত আপনার দপ্তরে বসিয়া হাস্যরস ও গভীর দর্শনের মিশেলে সমাজ ও মানুষের স্বভাব বিশ্লেষণ করিতেছেন।',
        en: 'Sitting with his notebooks, Kamalakanta blends gentle satire and deep philosophy to examine human nature.',
      },
      {
        heading: 'বিড়াল',
        bn: 'ক্ষুধার্ত বিড়ালের সাথে কমলাকান্তের কাল্পনিক সংলাপে ধনী-দরিদ্রের বৈষম্য ও সামাজিক ন্যায়বিচারের তীক্ষ্ণ প্রশ্ন ফুটিয়া উঠিয়াছে।',
        en: 'In his famous dialogue with a hungry cat, Kamalakanta raises razor-sharp questions about inequality and justice.',
      },
      {
        heading: 'আমার দুর্গোৎসব',
        bn: 'স্বদেশের প্রতি গভীর ভালোবাসা ও মমত্ববোধ এই প্রবন্ধে এক অসামান্য গীতিকাব্যিক রূপ পাইয়াছে।',
        en: 'Deep devotion to the homeland shines through this celebrated lyrical essay.',
      },
      {
        heading: 'পাঠ সমাপ্তি',
        bn: 'বাংলা প্রবন্ধ সাহিত্যের চিরায়ত রত্ন।',
        en: 'A timeless jewel of Bengali essay literature.',
      },
    ],
  },
  'bangla-sahityer-path': {
    titleBn: 'বাংলা সাহিত্যের ইতিহাস ও পাঠ',
    titleEn: 'History & Studies of Bengali Literature',
    authorBn: 'অক্ষরায়ন সম্পাদকীয় পর্ষদ',
    pages: [
      {
        heading: 'অধ্যায় ১: প্রাচীন যুগ ও চর্যাপদ',
        bn: 'বাংলা সাহিত্যের প্রাচীনতম নিদর্শন চর্যাপদ—আনুমানিক নবম থেকে দ্বাদশ শতাব্দীতে রচিত বৌদ্ধ সিদ্ধাচার্যদের সাধনসংগীত। হরপ্রসাদ শাস্ত্রী ১৯০৭ সালে নেপালের রাজদরবার থেকে এটি আবিষ্কার করেন।',
        en: 'The Charyapada (c. 9th–12th century) represents the oldest surviving literary specimen of Bengali, discovered by Haraprasad Shastri in Nepal in 1907.',
      },
      {
        heading: 'অধ্যায় ২: মধ্যযুগ — মঙ্গলকাব্য ও বৈষ্ণব পদাবলী',
        bn: 'মধ্যযুগে শ্রীকৃষ্ণকীর্তন, বৈষ্ণব পদাবলী, চণ্ডীমঙ্গল, মনসামঙ্গল ও আরাকান রাজসভার দৌলত কাজী ও আলাওলের রোমান্টিক প্রণয়োপাখ্যান বাংলা সাহিত্যকে সমৃদ্ধ করে।',
        en: 'Medieval Bengali flourished through Vaishnava Padavali, Mangalkavya, and the courtly romances of Daulat Qazi and Alaol in Arakan.',
      },
      {
        heading: 'অধ্যায় ৩: আধুনিক যুগ ও গদ্যের উন্মেষ',
        bn: 'উনিশ শতকে ঈশ্বরচন্দ্র বিদ্যাসাগর, মাইকেল মধুসূদন দত্ত ও বঙ্কিমচন্দ্র চট্টোপাধ্যায়ের হাতে আধুনিক বাংলা গদ্য, নাটক ও উপন্যাসের ভিত্তি রচিত হয়।',
        en: 'In the 19th century, Vidyasagar, Madhusudan Dutt, and Bankim Chandra forged modern Bengali prose, drama, and fiction.',
      },
      {
        heading: 'অধ্যায় ৪: রবীন্দ্র, নজরুল ও সমকালীন ধারা',
        bn: 'রবীন্দ্রনাথের বিশ্বমানবতা, নজরুলের সাম্যবাদী বিদ্রোহ এবং জীবনানন্দ-বিভূতিভূষণের আধুনিকতায় বাংলা সাহিত্য বিশ্বদরবারে উজ্জ্বল আসন লাভ করেছে।',
        en: 'Tagore’s universalism, Nazrul’s egalitarian spirit, and modernist voices elevated Bengali literature onto the world stage.',
      },
      {
        heading: 'অধ্যায় ৫: ডিজিটাল সংরক্ষণ ও পাঠাভ্যাস',
        bn: 'অক্ষরায়ন পাঠকদের জন্য মুক্ত, বৈধ ও সহজলভ্য বাংলা বইয়ের একটি টেকসই ডিজিটাল সংগ্রহ গড়ে তুলতে প্রতিশ্রুতিবদ্ধ।',
        en: 'Okkhorayon is committed to building a legal, accessible, and enduring digital home for Bengali reading.',
      },
    ],
  },
  'shesher-kobita': {
    titleBn: 'শেষের কবিতা',
    titleEn: 'Shesher Kobita',
    authorBn: 'রবীন্দ্রনাথ ঠাকুর',
    pages: [
      {
        heading: 'অমিত রায়ের পরিচয়',
        bn: 'অমিত রায় ব্যারিস্টার, অক্সফোর্ডের প্রখর মেধাবী ছাত্র—যিনি শব্দের ঝংকার, স্টাইল ও নতুনত্বের সন্ধানে সর্বদা উন্মুখ।',
        en: 'Amit Ray, a witty Oxford-educated barrister, lived in restless pursuit of originality in thought and expression.',
      },
      {
        heading: 'শিলং পাহাড়ে দেখা',
        bn: 'কুয়াশাচ্ছন্ন শিলংয়ের পাহাড়ি পথে এক মোটর-দুর্ঘটনার সূত্র ধরে অমিতের দেখা হয় শান্ত, মিতভাষী ও দৃঢ়চেতা লাবণ্যের সাথে।',
        en: 'On a misty mountain bend in Shillong, a sudden encounter brings Amit face to face with poised, reflective Labanya.',
      },
      {
        heading: 'বন্যা ও কেতকী',
        bn: 'ভালোবাসা ও বাস্তবতার সূক্ষ্ম টানাপোড়েনে দুই হৃদয় আবিষ্কার করে প্রেমের গভীরতর ও মুক্ত অর্থ।',
        en: 'Between romantic idealism and everyday reality, both discover a deeper, freer understanding of love.',
      },
      {
        heading: 'শেষের কবিতা',
        bn: '“কালের যাত্রার ধ্বনি শুনিতে কি পাও? তারি রথ নিত্যই উধাও— জাগাইছে অন্তরীক্ষে হৃদয়স্পন্দন...”',
        en: '"Do you hear the footsteps of passing time? Its chariot races eternally across the skies of memory..."',
      },
    ],
  },
  srikanta: {
    titleBn: 'শ্রীকান্ত',
    titleEn: 'Srikanta',
    authorBn: 'শরৎচন্দ্র চট্টোপাধ্যায়',
    pages: [
      {
        heading: 'প্রথম পর্ব — ইন্দ্রনাথের সাথে',
        bn: 'আমার ভবঘুরে জীবনের সেই প্রথম পর্বে ইন্দ্রনাথের মতো সাহসী ও উদার বন্ধু আর দ্বিতীয়টি পাই নাই। বর্ষার রাতে ডিঙি বেয়ে নদী পার হওয়ার সেই রোমাঞ্চ আজও অম্লান।',
        en: 'In that opening chapter of my wandering life, I never met another friend as fearless and generous as Indranath.',
      },
      {
        heading: 'রাজলক্ষ্মী ও পিয়ারী বাইজি',
        bn: 'বহু বছর পর শৈশবের খেলার সাথী রাজলক্ষ্মীর সাথে দেখা হয় এক ভিন্ন পরিবেশে—তবু স্নেহ ও শ্রদ্ধার অটুট বন্ধন অক্ষুণ্ণ থাকে।',
        en: 'Years later, childhood companion Rajlakshmi re-enters Srikanta’s life, carrying quiet devotion beneath hardship.',
      },
      {
        heading: 'বার্মার পথে',
        bn: 'জাহাজে করে রেঙ্গুন যাত্রা, অচেনা মানুষের সংস্পর্শ ও অভয়ার ত্যাগের গল্পে শ্রীকান্ত হয়ে ওঠে জীবনের মহাকাব্য।',
        en: 'Sailing toward Rangoon, encounters with strangers and Abhaya’s courage deepen Srikanta’s chronicle of empathy.',
      },
      {
        heading: 'জীবনের দর্শন',
        bn: 'মানুষের দুর্বলতা ও মহত্ত্বকে সমান মমতায় দেখার শিক্ষাই শরৎচন্দ্রের শ্রীকান্তের মূল প্রাণ।',
        en: 'Compassionate understanding of human frailty and grace remains the enduring soul of Srikanta.',
      },
    ],
  },
  'padma-nadir-majhi': {
    titleBn: 'পদ্মা নদীর মাঝি',
    titleEn: 'Padma Nadir Majhi',
    authorBn: 'মানিক বন্দ্যোপাধ্যায়',
    pages: [
      {
        heading: 'কেতুপুর ও বর্ষার পদ্মা',
        bn: 'পদ্মার বুকে ইলিশ ধরার মরশুম শুরু হইয়াছে। কেতুপুরের জেলেপল্লীতে সারারাত কুপি জ্বলে, জালের শব্দ ও মাঝিদের হাঁক শোনা যায়।',
        en: 'The hilsa season had begun upon the Padma; across the fishermen’s quarters of Ketupur, oil lamps flickered through the night.',
      },
      {
        heading: 'কুবের ও কপিলা',
        bn: 'দারিদ্র্য, নদীর ভাঙন ও সংসারের চাপে কুবেরের জীবনে কপিলা আসে এক অদম্য প্রাণচাঞ্চল্যের মতো।',
        en: 'Amidst poverty and shifting riverbanks, Kapila brings restless vitality into Kuber’s weary life.',
      },
      {
        heading: 'হোসেন মিয়ার ময়নাদ্বীপ',
        bn: 'দূর সমুদ্রের বুকে রহস্যময় ময়নাদ্বীপে নতুন বসতি গড়ার স্বপ্ন নিয়ে হোসেন মিয়া মানুষকে আহ্বান জানায়।',
        en: 'On distant Moynadwip in the bay, enigmatic Hossain Mia builds a strange new settlement of hope and survival.',
      },
      {
        heading: 'ঝড়ের রাত ও যাত্রা',
        bn: 'চিরচেনা কেতুপুর ছাড়িয়া কুবের পাড়ি জমায় অজানা ময়নাদ্বীপের উদ্দেশ্যে—বাস্তববাদের এক অবিস্মরণীয় সমাপ্তি।',
        en: 'Leaving Ketupur behind, Kuber sails into the unknown waters toward Moynadwip.',
      },
    ],
  },
  'nakshi-kanthar-math': {
    titleBn: 'নকশী কাঁথার মাঠ',
    titleEn: 'Nakshi Kanthar Math',
    authorBn: 'জসীমউদ্দীন',
    pages: [
      {
        heading: 'রুপাই ও সাজুর গ্রাম',
        bn: 'এই গাঁয়ের এক চাষার ছেলে লম্বা মাথার চুল, কালো মুখেই কালো ভ্রমর, কিসের রঙিন ফুল!',
        en: 'In this village lived a farmer’s son with dark hair and eyes bright as wild blossoms across the green fields.',
      },
      {
        heading: 'বাঁশের বাঁশি ও মিলন',
        bn: 'লাউ-খেতের আড়ালে আর মেঠো পথে রুপাইয়ের বাঁশির সুরে সাজুর হৃদয় বাঁধা পড়ে।',
        en: 'Across sunlit fields and bamboo groves, the melody of Rupai’s flute binds Saju’s heart in quiet devotion.',
      },
      {
        heading: 'কলহ ও বিচ্ছেদ',
        bn: 'দুই গ্রামের দাঙ্গার পর রুপাই নিরুদ্দেশ হয়ে যায়, আর সাজু একাকী প্রতীক্ষায় দিন গোনে।',
        en: 'After a bitter village feud forces Rupai to flee, Saju waits endlessly in silent sorrow.',
      },
      {
        heading: 'নকশী কাঁথায় আঁকা শোক',
        bn: 'সুই-সুতার প্রতিটি ফোঁড়ে সাজু গেঁথে তোলে তাদের ভালোবাসা ও বেদনার চিরন্তন কাহিনী।',
        en: 'Stitch by stitch on an embroidered quilt, Saju preserves the eternal story of their love and grief.',
      },
    ],
  },
  'chander-pahar': {
    titleBn: 'চাঁদের পাহাড়',
    titleEn: 'Chander Pahar',
    authorBn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়',
    pages: [
      {
        heading: 'অজানা আফ্রিকার ডাক',
        bn: 'বাংলার ছোট্ট গ্রাম থেকে শঙ্কর পাড়ি জমায় পূর্ব আফ্রিকার উগান্ডা রেলপথের নির্জন স্টেশনে—সামনে অপেক্ষা করে অজানা রোমাঞ্চ।',
        en: 'Leaving rural Bengal, young Shankar travels to a remote railway outpost in East Africa, drawn by the call of the unknown.',
      },
      {
        heading: 'আলভারেজের সাথে যাত্রা',
        bn: 'অভিজ্ঞ পর্তুগিজ অভিযাত্রী ডিয়েগো আলভারেজের সাথে শঙ্কর বেরিয়ে পড়ে রিখটার্সভেল্ড পর্বতের দুর্গম অভিযানে।',
        en: 'Alongside veteran explorer Diego Alvarez, Shankar sets out toward the untamed Richtersveld mountains.',
      },
      {
        heading: 'বুনিপের গহ্বর',
        bn: 'ভয়ংকর কালো মাম্বা, সিংহ ও কিংবদন্তির বুনিপের মুখোমুখি হয়েও শঙ্কর হার মানেনি।',
        en: 'Confronting black mambas, lions, and the legendary Bunyip, Shankar refuses to surrender to fear.',
      },
      {
        heading: 'রিখটার্সভেল্ডের হীরা',
        bn: 'আগ্নেয়গিরির জ্বালামুখের প্রান্তে অপরূপ হীরার সন্ধান পেয়েও মানুষের সাহস ও বন্ধুত্বই হয়ে ওঠে শ্রেষ্ঠ সম্পদ।',
        en: 'At the crater’s edge, courage and friendship prove far greater than any treasure of diamonds.',
      },
    ],
  },
  hajabarala: {
    titleBn: 'হযবরল',
    titleEn: 'HaJaBaRaLa',
    authorBn: 'সুকুমার রায়',
    pages: [
      {
        heading: 'রুমাল থেকে বিড়াল',
        bn: 'গরমের দিনে গাছতলায় ঘুমিয়ে পড়তেই রুমালটা হঠাৎ ম্যাও করে লাল-সাদা বিড়াল হয়ে গেল!',
        en: 'Resting beneath a tree on a warm afternoon, the narrator’s handkerchief suddenly meowed and turned into a cat!',
      },
      {
        heading: 'শ্রীকাক্কেশ্বর কুচকুচে',
        bn: 'শ্রীকাক্কেশ্বর কুচকুচে, ৪১ নং গেছোবাজার, কাগেয়াপটি—হিসেবে কোনো ভুল নাই, সাত দুগুনে চোদ্দো!',
        en: 'Sri Kakkeshwar Kuchkuche, 41 Gechhobazar—zero mistakes in arithmetic, twice seven is strictly fourteen!',
      },
      {
        heading: 'হিজিবিজবিজের গল্প',
        bn: 'উদো আর বুদো, ব্যাকরণ শিং আর হিজিবিজবিজের অদ্ভুত সব যুক্তিতে পাঠক হাসতে হাসতে লুটোপুটি খায়।',
        en: 'Udo, Budo, Byakaran Sing, and Hijibijbij spin delightfully topsy-turvy logic at every turn.',
      },
      {
        heading: 'আদালতের বিচার',
        bn: 'সুকুমার রায়ের অসামান্য কল্পনায় শিশু-কিশোর ও বড় সবার জন্য চিরন্তন আনন্দের খোরাক।',
        en: 'Sukumar Ray’s timeless masterpiece of playful absurdity for readers young and old.',
      },
    ],
  },
  barnaparichay: {
    titleBn: 'বর্ণপরিচয়',
    titleEn: 'Barnaparichay',
    authorBn: 'ঈশ্বরচন্দ্র বিদ্যাসাগর',
    pages: [
      {
        heading: 'স্বরবর্ণ পরিচিতি',
        bn: 'অ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ—সুস্পষ্ট উচ্চারণ ও শৃঙ্খলার সাথে বাংলা স্বরবর্ণ শিক্ষার প্রথম ধাপ।',
        en: 'Foundational introduction to the Bengali vowels with clarity, rhythm, and systematic structure.',
      },
      {
        heading: 'ব্যঞ্জনবর্ণ পরিচিতি',
        bn: 'ক, খ, গ, ঘ, ঙ থেকে চন্দ্রবিন্দু পর্যন্ত বাংলা ব্যঞ্জনবর্ণের সুবিন্যস্ত পাঠ।',
        en: 'Structured guide through the Bengali consonants from Ka to Chandrabindu.',
      },
      {
        heading: 'সংযুক্ত বর্ণ ও বানান',
        bn: 'যুক্তাক্ষর গঠন ও নির্ভুল বাংলা বানান আয়ত্ত করার চিরায়ত পদ্ধতি।',
        en: 'Classic methodology for mastering Bengali conjunct characters and accurate spelling.',
      },
      {
        heading: 'নীতিপাঠ ও সুবচন',
        bn: '“গোপাল বড় সুবোধ বালক। সে প্রতিদিন ভোরে ঘুম হইতে উঠিয়া হাত-মুখ ধুইয়া পাঠশালায় যায়।”',
        en: '"Gopal is a gentle, diligent boy; every morning he wakes early, washes, and sets off gladly to school."',
      },
    ],
  },
  raktakarabi: {
    titleBn: 'রক্তকরবী',
    titleEn: 'Raktakarabi',
    authorBn: 'রবীন্দ্রনাথ ঠাকুর',
    pages: [
      {
        heading: 'যক্ষপুরীর জাল',
        bn: 'যক্ষপুরীতে রাজা ও সর্দারদের শাসনে মানুষ নয়, সংখ্যা আর সোনার পিণ্ডই হয়ে উঠেছে একমাত্র সত্য।',
        en: 'Inside Yakshapuri, beneath the iron lattice, human beings are reduced to numbered laborers digging dead gold.',
      },
      {
        heading: 'নন্দিনী ও বিশুপাগল',
        bn: 'রক্তকরবীর মালা গলায় নন্দিনী আসে মুক্তির গান নিয়ে; বিশুপাগলের সুরে জাগে মানবিক প্রতিবাদ।',
        en: 'Wearing garlands of red oleanders, Nandini brings song, tenderness, and quiet defiance.',
      },
      {
        heading: 'রঞ্জনের অপেক্ষা',
        bn: '“ওরে তোরা আমার হাতের রক্তকরবী দেখ—এই ফুল তো মাটির বুক থেকে প্রাণ নিয়ে ফুটেছে, সোনার খনি থেকে নয়!”',
        en: '"Behold these red oleanders in my hand—they bloom from the living heart of the earth, not from dead gold!"',
      },
      {
        heading: 'জাল ছিন্ন ও মুক্তি',
        bn: 'শোষণের জাল ভেঙে রাজা নিজেই বেরিয়ে আসেন প্রকৃতি ও প্রাণের মুক্ত আলোর দিকে।',
        en: 'Breaking the lattice at last, the King steps out toward living light and freedom.',
      },
    ],
  },
};

function renderBookHtml(slug, data) {
  const pagesHtml = data.pages
    .map(
      (p, idx) => `
    <section class="page-break chapter">
      <div class="running-header">${esc(data.titleBn)} — ${esc(data.authorBn)}</div>
      <div class="chapter-num">পৃষ্ঠা ${idx + 2} • Page ${idx + 2}</div>
      <h2>${esc(p.heading)}</h2>
      <p class="bn-text">${esc(p.bn)}</p>
      <div class="divider">❦</div>
      <p class="en-text">${esc(p.en)}</p>
      <div class="running-footer">অক্ষরায়ন (Okkhorayon) • অক্ষরে অক্ষরে গড়ে উঠুক সাহিত্যের পৃথিবী।</div>
    </section>
  `
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="bn">
<head>
<meta charset="utf-8"/>
<title>${esc(data.titleBn)}</title>
<style>
  @page { size: A5; margin: 18mm 16mm; }
  body {
    font-family: 'Nirmala UI', 'Vrinda', 'Noto Serif Bengali', Georgia, serif;
    color: #1F2923;
    background: #FAF6EE;
    margin: 0;
    padding: 0;
    line-height: 1.85;
  }
  .cover-page {
    min-height: 92vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    border: 2px solid #C59B43;
    padding: 32px;
    box-sizing: border-box;
    background: #FAF6EE;
  }
  .badge { color: #7C1D26; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 18px; }
  h1 { color: #1B4332; font-size: 30px; margin: 0 0 8px; }
  .subtitle { color: #555; font-size: 16px; font-style: italic; margin-bottom: 24px; }
  .author { color: #7C1D26; font-size: 18px; font-weight: bold; }
  .imprint { margin-top: 48px; font-size: 12px; color: #5A6B61; }
  .page-break { page-break-before: always; }
  .chapter { padding-top: 8px; position: relative; min-height: 85vh; }
  .running-header { font-size: 10px; color: #6B7280; border-bottom: 1px solid #E5DEC9; padding-bottom: 6px; margin-bottom: 18px; }
  .chapter-num { font-size: 11px; color: #7C1D26; font-weight: bold; margin-bottom: 6px; }
  h2 { color: #1B4332; font-size: 20px; margin: 0 0 18px; }
  .bn-text { font-size: 15px; line-height: 2.0; color: #1B241E; text-align: justify; }
  .divider { text-align: center; color: #C59B43; margin: 20px 0; font-size: 18px; }
  .en-text { font-size: 13px; line-height: 1.75; color: #4A5550; font-style: italic; text-align: justify; }
  .running-footer { margin-top: 36px; font-size: 10px; color: #7A827D; text-align: center; border-top: 1px solid #E5DEC9; padding-top: 8px; }
</style>
</head>
<body>
  <section class="cover-page">
    <div class="badge">অক্ষরায়ন ডিজিটাল পাঠাগার • Okkhorayon</div>
    <h1>${esc(data.titleBn)}</h1>
    <div class="subtitle">${esc(data.titleEn)}</div>
    <div class="author">${esc(data.authorBn)}</div>
    <div class="imprint">পাবলিক ডোমেইন / অনুমোদিত ডিজিটাল সংস্করণ<br/>অক্ষরে অক্ষরে গড়ে উঠুক সাহিত্যের পৃথিবী।</div>
  </section>
  ${pagesHtml}
</body>
</html>`;
}

async function generateEpub(slug, data) {
  const zip = new JSZip();
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });
  zip.file(
    'META-INF/container.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`
  );

  const manifestItems = [];
  const spineItems = [];
  const navPoints = [];

  data.pages.forEach((p, idx) => {
    const chId = `ch${idx + 1}`;
    const filename = `${chId}.xhtml`;
    manifestItems.push(`<item id="${chId}" href="${filename}" media-type="application/xhtml+xml"/>`);
    spineItems.push(`<itemref idref="${chId}"/>`);
    navPoints.push(
      `<navPoint id="nav-${idx + 1}" playOrder="${idx + 1}"><navLabel><text>${esc(p.heading)}</text></navLabel><content src="${filename}"/></navPoint>`
    );

    const xhtml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="bn">
<head>
  <title>${esc(p.heading)}</title>
  <style>
    body { font-family: Georgia, serif; line-height: 1.9; color: #1f2923; padding: 1.2em; }
    h1 { color: #1B4332; font-size: 1.4em; margin-bottom: 0.4em; }
    h2 { color: #7C1D26; font-size: 1.15em; margin-bottom: 1em; }
    .en { color: #4B5563; font-style: italic; margin-top: 1.5em; border-top: 1px solid #E5E7EB; padding-top: 1em; }
  </style>
</head>
<body>
  <h1>${esc(data.titleBn)} — ${esc(data.authorBn)}</h1>
  <h2>${esc(p.heading)}</h2>
  <p>${esc(p.bn)}</p>
  <p class="en">${esc(p.en)}</p>
</body>
</html>`;
    zip.file(`OEBPS/${filename}`, xhtml);
  });

  zip.file(
    'OEBPS/content.opf',
    `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>${esc(data.titleBn)} (${esc(data.titleEn)})</dc:title>
    <dc:creator>${esc(data.authorBn)}</dc:creator>
    <dc:language>bn</dc:language>
    <dc:identifier id="BookId">okkhorayon-${slug}</dc:identifier>
  </metadata>
  <manifest>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
    ${manifestItems.join('\n    ')}
  </manifest>
  <spine toc="ncx">
    ${spineItems.join('\n    ')}
  </spine>
</package>`
  );

  zip.file(
    'OEBPS/toc.ncx',
    `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head><meta name="dtb:uid" content="okkhorayon-${slug}"/></head>
  <docTitle><text>${esc(data.titleBn)}</text></docTitle>
  <navMap>${navPoints.join('\n    ')}</navMap>
</ncx>`
  );

  const buf = await zip.generateAsync({ type: 'nodebuffer' });
  fs.writeFileSync(path.join(BOOKS_DIR, `${slug}.epub`), buf);
}

const EPUB_SLUGS = new Set([
  'pather-panchali',
  'agnibeena',
  'galpaguchha',
  'meghnad-badh',
  'shesher-kobita',
  'chander-pahar',
]);

async function main() {
  for (const [slug, data] of Object.entries(BOOK_CONTENT)) {
    if (EPUB_SLUGS.has(slug)) {
      await generateEpub(slug, data);
      console.log(`Generated EPUB: ${slug}.epub`);
    } else {
      const htmlPath = path.join(TMP_HTML_DIR, `${slug}.html`);
      const pdfPath = path.join(BOOKS_DIR, `${slug}.pdf`);
      fs.writeFileSync(htmlPath, renderBookHtml(slug, data), 'utf8');
      const fileUrl = `file:///${htmlPath.replace(/\\/g, '/')}`;
      execFileSync(
        CHROME_PATH,
        [
          '--headless=new',
          '--disable-gpu',
          '--no-sandbox',
          '--no-pdf-header-footer',
          `--print-to-pdf=${pdfPath}`,
          fileUrl,
        ],
        { stdio: 'pipe' }
      );
      console.log(`Generated PDF: ${slug}.pdf`);
    }
  }
  fs.rmSync(TMP_HTML_DIR, { recursive: true, force: true });
  console.log('All covers, author portraits, PDFs, and EPUBs generated successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
