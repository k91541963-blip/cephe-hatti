import type { Era, FactionId, UnitType } from '../types';

export interface FactionDef {
  id: FactionId;
  galleryName: string;
  shortName: string;
  names: Record<Era, string>;
  heroNames: Record<Era, string>;
  nicknames: Record<Era, string>;
  trait: { name: string; desc: string };
  colors: { primary: string; deep: string; accent: string; bright: string };
  galleryOrder: number;
}

export const FACTIONS: Record<FactionId, FactionDef> = {
  britain: {
    id: 'britain',
    galleryName: 'İngiltere',
    shortName: 'İngiliz',
    names: {
      ww1: 'Birleşik Krallık',
      ww2: 'Birleşik Krallık',
      modern: 'Birleşik Krallık',
    },
    heroNames: { ww1: 'İngiliz', ww2: 'İngiliz', modern: 'İngiliz' },
    nicknames: { ww1: 'Tommy', ww2: 'Tommy', modern: 'Kraliyet Piyadesi' },
    trait: { name: 'Ada Talimi', desc: 'Piyadelerin menzili %10 daha uzun.' },
    colors: { primary: '#3f5b4b', deep: '#1f342d', accent: '#b9483c', bright: '#e4c979' },
    galleryOrder: 1,
  },
  france: {
    id: 'france',
    galleryName: 'Fransa',
    shortName: 'Fransız',
    names: { ww1: 'Fransa', ww2: 'Fransa', modern: 'Fransa' },
    heroNames: { ww1: 'Fransız', ww2: 'Fransız', modern: 'Fransız' },
    nicknames: { ww1: 'Poilu', ww2: 'Poilu', modern: 'Fransız Askeri' },
    trait: { name: 'Millet Ordusu', desc: 'Tüm birliklerin canı %10 daha yüksek.' },
    colors: { primary: '#315b8c', deep: '#162d4a', accent: '#c9463e', bright: '#e9d6a8' },
    galleryOrder: 2,
  },
  ottoman: {
    id: 'ottoman',
    galleryName: 'Osmanlı → Türkiye',
    shortName: 'Osmanlı',
    names: {
      ww1: 'Osmanlı İmparatorluğu',
      ww2: 'Türkiye',
      modern: 'Türkiye',
    },
    heroNames: { ww1: 'Osmanlı', ww2: 'Türk', modern: 'Türk' },
    nicknames: { ww1: 'Mehmetçik', ww2: 'Mehmetçik', modern: 'Mehmetçik' },
    trait: { name: 'Cephe Tecrübesi', desc: 'Hasar %8, ele geçirme hızı %10 daha yüksek.' },
    colors: { primary: '#7a2f2f', deep: '#3a1414', accent: '#d6a84a', bright: '#f1e2bd' },
    galleryOrder: 3,
  },
  russia: {
    id: 'russia',
    galleryName: 'Rusya',
    shortName: 'Rus',
    names: {
      ww1: 'Rus İmparatorluğu',
      ww2: 'Sovyetler Birliği',
      modern: 'Rusya',
    },
    heroNames: { ww1: 'Rus', ww2: 'Sovyet', modern: 'Rus' },
    nicknames: { ww1: 'Asker', ww2: 'Kızıl Ordu Eri', modern: 'Ratnik' },
    trait: { name: 'Derin Cephe', desc: 'Birlik eğitimi %15 daha hızlı tamamlanır.' },
    colors: { primary: '#3e6247', deep: '#182c22', accent: '#d2a33c', bright: '#efe6cf' },
    galleryOrder: 4,
  },
  persia: {
    id: 'persia',
    galleryName: 'Pers → İran',
    shortName: 'Pers',
    names: {
      ww1: 'Pers (Kaçar)',
      ww2: 'İran',
      modern: 'İran',
    },
    heroNames: { ww1: 'Pers', ww2: 'İran', modern: 'İran' },
    nicknames: { ww1: 'Sarbaz', ww2: 'Sarbaz', modern: 'Sarbaz' },
    trait: { name: 'Kadim Tıp', desc: 'Şifacılar %25 daha güçlü şifa verir, gelir %10 daha yüksek.' },
    colors: { primary: '#2f6b50', deep: '#153226', accent: '#d4a63f', bright: '#f0e4c2' },
    galleryOrder: 5,
  },
  germany: {
    id: 'germany',
    galleryName: 'Almanya',
    shortName: 'Alman',
    names: {
      ww1: 'Alman İmparatorluğu',
      ww2: 'Almanya',
      modern: 'Almanya',
    },
    heroNames: { ww1: 'Alman', ww2: 'Alman', modern: 'Alman' },
    nicknames: { ww1: 'Landser', ww2: 'Landser', modern: 'Asker' },
    trait: { name: 'Kurmay Aklı', desc: 'Hasar %4, eğitim süresi %6 daha kısa.' },
    colors: { primary: '#4b5560', deep: '#1c232b', accent: '#1f2937', bright: '#d6dbe0' },
    galleryOrder: 6,
  },
  crisis: {
    id: 'crisis',
    galleryName: 'Kriz Güçleri',
    shortName: 'Kriz',
    names: { ww1: 'Kriz Lejyonu', ww2: 'Kriz Lejyonu', modern: 'Kriz Güçleri' },
    heroNames: { ww1: 'Kriz', ww2: 'Kriz', modern: 'Kriz' },
    nicknames: { ww1: 'Kiralık Asker', ww2: 'Kiralık Asker', modern: 'Kiralık Asker' },
    trait: { name: 'Kiralık Hız', desc: 'Süvariler %8 daha hızlı hareket eder.' },
    colors: { primary: '#3a3f4b', deep: '#14161c', accent: '#e8772e', bright: '#f0b35b' },
    galleryOrder: 7,
  },
};

export const GALLERY_FACTIONS: FactionId[] = [
  'britain',
  'france',
  'ottoman',
  'russia',
  'persia',
  'germany',
  'crisis',
];

export const ERAS: Era[] = ['ww1', 'ww2', 'modern'];

export const ERA_META: Record<
  Era,
  { label: string; short: string; years: string; chapter: string; note: string }
> = {
  ww1: {
    label: 'I. Dünya Savaşı',
    short: '1914',
    years: '1914–1918',
    chapter: 'Bölüm I',
    note: 'Siperler, buharlı trenler ve kahraman piyadeler.',
  },
  ww2: {
    label: 'II. Dünya Savaşı',
    short: '1940',
    years: '1939–1945',
    chapter: 'Bölüm II',
    note: 'Panzerler, sahiller ve kar altında direniş.',
  },
  modern: {
    label: 'Modern Dünya',
    short: '2026',
    years: '2026',
    chapter: 'Bölüm III',
    note: 'Kurgusal kriz senaryoları, zırhlı süvariler ve saha hekimleri.',
  },
};

export const UNIT_META: Record<
  UnitType,
  {
    name: string;
    role: string;
    icon: string;
    subtitles: Record<Era, string>;
    baseDesc: Record<Era, string>;
    color: string;
    hotkey: string;
  }
> = {
  infantry: {
    name: 'Piyade',
    role: 'Hat birliği',
    icon: 'infantry',
    subtitles: {
      ww1: 'Siper Piyadesi',
      ww2: 'Tüfekli Piyade',
      modern: 'Komando Piyade',
    },
    baseDesc: {
      ww1: 'Tüfek ve süngüyle savaşır, noktaları hızla ele geçirir. Her cephenin bel kemiği.',
      ww2: 'Hızlı ateş eden tüfeğiyle hattı tutar; ikmal noktalarını ele geçirmede ustadır.',
      modern: 'Dürbünlü taarruz tüfeği ve taktik teçhizatla donatılmış çok amaçlı birlik.',
    },
    color: '#3b82d6',
    hotkey: 'Q',
  },
  cavalry: {
    name: 'Süvari',
    role: 'Hücum birliği',
    icon: 'cavalry',
    subtitles: {
      ww1: 'Hafif Süvari',
      ww2: 'Muharip Süvari',
      modern: 'Mekanize Süvari',
    },
    baseDesc: {
      ww1: 'Atlı hücumuyla düşman hattını yarar; hızlı ama nokta ele geçirmede yavaştır.',
      ww2: 'Gevşek hatlara karşı baskın yapar; kanatları kapatmak ve desteği kesmek için idealdir.',
      modern: 'Zırhlı taktik aracı ve ağır makineliyle hızlı vurur, hızla çekilir. Süvari ruhu zırhta yaşar.',
    },
    color: '#c17a35',
    hotkey: 'W',
  },
  healer: {
    name: 'Şifacı',
    role: 'Destek birliği',
    icon: 'healer',
    subtitles: {
      ww1: 'Sıhhiye Eri',
      ww2: 'Sıhhiye Çavuşu',
      modern: 'Saha Hekimi',
    },
    baseDesc: {
      ww1: 'Yakındaki yaralı askerleri sarar. Çatışmaz ve nokta ele geçirmez; onu koru.',
      ww2: 'Hareketli sıhhiye çantasıyla en zayıf birliği ayağa kaldırır; düşman hattını yavaşlatır.',
      modern: 'Taktik sırt çantası ve mini İHA desteğiyle birlikleri sahada ayakta tutar.',
    },
    color: '#2fa56b',
    hotkey: 'E',
  },
};

export function unitSubtitle(faction: FactionId, era: Era, type: UnitType) {
  return UNIT_META[type].subtitles[era];
}

export function unitDisplayName(faction: FactionId, era: Era, type: UnitType) {
  return `${FACTIONS[faction].nicknames[era]} · ${UNIT_META[type].name}`;
}
