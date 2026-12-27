import type { FactionId, Mission, MissionNodeDef, NodeOwner, NodeType, Era } from '../types';
import { MAPS_A } from './mapsA';
import { MAPS_B } from './mapsB';

const MAPS = { ...MAPS_A, ...MAPS_B };

const n = (
  id: string,
  type: NodeType,
  x: number,
  y: number,
  owner: NodeOwner,
  name: string,
): MissionNodeDef => ({ id, type, x, y, owner, name });

function mission(
  data: Omit<Mission, 'map'> & { id: string },
): Mission {
  return { ...data, map: MAPS[data.id] };
}

export const MISSIONS: Mission[] = [
  mission({
    id: 'ww1-marne',
    order: 1,
    era: 'ww1',
    year: 1914,
    dateLabel: 'Eylül 1914',
    title: 'Marne’ın Kıyısında',
    region: 'Marne, Fransa',
    blurb:
      'Paris’in kapısındaki taarruzu durdur. Schlieffen Planı’nı Marne kıyısında kır.',
    playerFaction: 'france',
    enemyFaction: 'germany',
    difficulty: 1,
    parTime: 250,
    nodes: [
      n('fr-hq', 'hq', 150, 545, 'player', 'Fransız Karargâhı'),
      n('fr-depot', 'depot', 285, 365, 'player', 'Reims İkmal Deposu'),
      n('n-supply', 'supply', 450, 465, 'neutral', 'Château-Thierry'),
      n('n-hospital', 'hospital', 615, 305, 'neutral', 'Marne Saha Hastanesi'),
      n('n-barracks', 'barracks', 770, 520, 'neutral', 'Montmirail Kışlası'),
      n('de-depot', 'depot', 930, 350, 'enemy', 'Alman İkmal Hattı'),
      n('de-hq', 'hq', 1065, 190, 'enemy', 'Alman Karargâhı'),
    ],
    links: [
      ['fr-hq', 'fr-depot'],
      ['fr-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-supply', 'n-barracks'],
      ['n-barracks', 'de-depot'],
      ['de-depot', 'de-hq'],
    ],
    playerSpawn: { x: 300, y: 520 },
    enemySpawn: { x: 890, y: 260 },
  }),

  mission({
    id: 'ww1-gallipoli',
    order: 2,
    era: 'ww1',
    year: 1915,
    dateLabel: 'Nisan 1915',
    title: 'Boğazın Kilidi',
    region: 'Gelibolu, Çanakkale',
    blurb:
      'İngiliz çıkarmasını sahilde karşıla. Conkbayırı’nı ve Kilitbahir’i elde tut.',
    playerFaction: 'ottoman',
    enemyFaction: 'britain',
    difficulty: 2,
    parTime: 280,
    nodes: [
      n('tr-hq', 'hq', 1000, 100, 'player', 'Osmanlı Karargâhı'),
      n('tr-depot', 'depot', 800, 255, 'player', 'Bolayır Deposu'),
      n('n-supply', 'supply', 605, 315, 'neutral', 'Conkbayırı'),
      n('n-hospital', 'hospital', 500, 415, 'neutral', 'Arıburnu Sargı Yeri'),
      n('n-barracks', 'barracks', 365, 525, 'neutral', 'Kilitbahir Kışlası'),
      n('uk-depot', 'depot', 215, 635, 'enemy', 'Seddülbahir Köprübaşı'),
      n('uk-hq', 'hq', 80, 675, 'enemy', 'İngiliz Çıkarma Karargâhı'),
    ],
    links: [
      ['tr-hq', 'tr-depot'],
      ['tr-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-hospital', 'n-barracks'],
      ['n-barracks', 'uk-depot'],
      ['uk-depot', 'uk-hq'],
    ],
    playerSpawn: { x: 925, y: 180 },
    enemySpawn: { x: 218, y: 618 },
  }),

  mission({
    id: 'ww1-caucasus',
    order: 3,
    era: 'ww1',
    year: 1916,
    dateLabel: 'Şubat 1916',
    title: 'Kar Altında Kafkasya',
    region: 'Erzurum, Kafkas Cephesi',
    blurb:
      'Kışın ortasında Erzurum’a ilerle. Osmanlı savunmasını kır ve Kafkas hattını aç.',
    playerFaction: 'russia',
    enemyFaction: 'ottoman',
    difficulty: 2,
    parTime: 280,
    nodes: [
      n('ru-hq', 'hq', 140, 530, 'player', 'Rus Karargâhı'),
      n('ru-depot', 'depot', 300, 370, 'player', 'Kars İkmal Üssü'),
      n('n-supply', 'supply', 450, 460, 'neutral', 'Köprüköy'),
      n('n-hospital', 'hospital', 610, 315, 'neutral', 'Erzurum Saha Hastanesi'),
      n('n-barracks', 'barracks', 770, 480, 'neutral', 'Palandöken Kışlası'),
      n('tr-depot', 'depot', 915, 340, 'enemy', 'Osmanlı İkmal Hattı'),
      n('tr-hq', 'hq', 1065, 175, 'enemy', 'Osmanlı Karargâhı'),
    ],
    links: [
      ['ru-hq', 'ru-depot'],
      ['ru-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-supply', 'n-barracks'],
      ['n-barracks', 'tr-depot'],
      ['tr-depot', 'tr-hq'],
    ],
    playerSpawn: { x: 285, y: 465 },
    enemySpawn: { x: 900, y: 245 },
  }),

  mission({
    id: 'ww1-persia',
    order: 4,
    era: 'ww1',
    year: 1918,
    dateLabel: 'Haziran 1918',
    title: 'Tebriz’e Doğru',
    region: 'Tebriz, İran',
    blurb:
      'Rus kuvvetleri güneye iniyor. Tebriz’i ve İran platosunu savun.',
    playerFaction: 'persia',
    enemyFaction: 'russia',
    difficulty: 3,
    parTime: 290,
    nodes: [
      n('pe-hq', 'hq', 140, 190, 'player', 'Pers Karargâhı'),
      n('pe-depot', 'depot', 305, 340, 'player', 'Tebriz İkmal Deposu'),
      n('n-depot', 'depot', 470, 320, 'neutral', 'Marağa Üssü'),
      n('n-supply', 'supply', 595, 470, 'neutral', 'Miyane İkmal Noktası'),
      n('n-hospital', 'hospital', 760, 365, 'neutral', 'Tebriz Saha Çadırı'),
      n('ru-depot', 'depot', 920, 465, 'enemy', 'Rus İkmal Hattı'),
      n('ru-hq', 'hq', 1060, 570, 'enemy', 'Rus Karargâhı'),
    ],
    links: [
      ['pe-hq', 'pe-depot'],
      ['pe-depot', 'n-depot'],
      ['n-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-hospital', 'ru-depot'],
      ['ru-depot', 'ru-hq'],
    ],
    playerSpawn: { x: 255, y: 265 },
    enemySpawn: { x: 960, y: 520 },
  }),

  mission({
    id: 'ww2-france',
    order: 5,
    era: 'ww2',
    year: 1940,
    dateLabel: 'Mayıs 1940',
    title: 'Ardennes’te Çelik Fırtına',
    region: 'Sedan, Fransa',
    blurb:
      'Panzer tümenleri ormandan çıkıyor. Meuse hattını tut ve Sedan’ı savun.',
    playerFaction: 'france',
    enemyFaction: 'germany',
    difficulty: 3,
    parTime: 300,
    nodes: [
      n('fr-hq', 'hq', 165, 575, 'player', 'Fransız Karargâhı'),
      n('fr-depot', 'depot', 300, 430, 'player', 'Sedan İkmal Deposu'),
      n('n-supply', 'supply', 450, 495, 'neutral', 'Stonne Köyü'),
      n('n-hospital', 'hospital', 605, 380, 'neutral', 'Ardennes Saha Hastanesi'),
      n('n-depot', 'depot', 765, 485, 'neutral', 'Bastogne Kavşağı'),
      n('de-depot', 'depot', 920, 350, 'enemy', 'Panzer İkmal Hattı'),
      n('de-hq', 'hq', 1070, 185, 'enemy', 'Alman Komuta Çadırı'),
    ],
    links: [
      ['fr-hq', 'fr-depot'],
      ['fr-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-hospital', 'n-depot'],
      ['n-depot', 'de-depot'],
      ['de-depot', 'de-hq'],
    ],
    playerSpawn: { x: 300, y: 530 },
    enemySpawn: { x: 915, y: 270 },
  }),

  mission({
    id: 'ww2-africa',
    order: 6,
    era: 'ww2',
    year: 1941,
    dateLabel: 'Nisan 1941',
    title: 'Çöl Tilkisi’ne Karşı',
    region: 'Tobruk, Kuzey Afrika',
    blurb:
      'Kıyı yolunu kullanarak batıya ilerle. Tobruk’un ikmal hatlarını kes.',
    playerFaction: 'britain',
    enemyFaction: 'germany',
    difficulty: 2,
    parTime: 300,
    nodes: [
      n('de-hq', 'hq', 140, 600, 'enemy', 'Alman Çöl Karargâhı'),
      n('de-depot', 'depot', 300, 480, 'enemy', 'Tobruk İkmal Hattı'),
      n('n-supply', 'supply', 455, 390, 'neutral', 'Sidi Barrani Kuyusu'),
      n('n-hospital', 'hospital', 600, 500, 'neutral', 'Çöl Saha Hastanesi'),
      n('n-barracks', 'barracks', 760, 405, 'neutral', 'Mersa Matruh Kışlası'),
      n('uk-depot', 'depot', 925, 480, 'player', 'İskenderiye Deposu'),
      n('uk-hq', 'hq', 1065, 600, 'player', 'İngiliz Karargâhı'),
    ],
    links: [
      ['uk-hq', 'uk-depot'],
      ['uk-depot', 'n-barracks'],
      ['n-barracks', 'n-hospital'],
      ['n-hospital', 'n-supply'],
      ['n-supply', 'de-depot'],
      ['de-depot', 'de-hq'],
    ],
    playerSpawn: { x: 960, y: 545 },
    enemySpawn: { x: 190, y: 545 },
  }),

  mission({
    id: 'ww2-east',
    order: 7,
    era: 'ww2',
    year: 1942,
    dateLabel: 'Kasım 1942',
    title: 'Volga’da Kış',
    region: 'Stalingrad, Doğu Cephesi',
    blurb:
      'Şehir yanıyor, nehir donuyor. Her fabrika için bir savunma hattı kur.',
    playerFaction: 'russia',
    enemyFaction: 'germany',
    difficulty: 3,
    parTime: 330,
    nodes: [
      n('de-hq', 'hq', 130, 170, 'enemy', 'Alman Karargâhı'),
      n('de-depot', 'depot', 290, 340, 'enemy', 'Alman İkmal Hattı'),
      n('n-depot', 'depot', 445, 455, 'neutral', 'Traktör Fabrikası'),
      n('n-supply', 'supply', 590, 335, 'neutral', 'Merkez İkmal Deposu'),
      n('n-hospital', 'hospital', 745, 470, 'neutral', 'Volga Saha Hastanesi'),
      n('ru-depot', 'depot', 910, 370, 'player', 'Kızıl Ordu İkmali'),
      n('ru-hq', 'hq', 1070, 550, 'player', 'Sovyet Karargâhı'),
    ],
    links: [
      ['ru-hq', 'ru-depot'],
      ['ru-depot', 'n-hospital'],
      ['n-hospital', 'n-supply'],
      ['n-supply', 'n-depot'],
      ['n-depot', 'de-depot'],
      ['de-depot', 'de-hq'],
    ],
    playerSpawn: { x: 935, y: 455 },
    enemySpawn: { x: 260, y: 260 },
  }),

  mission({
    id: 'ww2-normandy',
    order: 8,
    era: 'ww2',
    year: 1944,
    dateLabel: 'Haziran 1944',
    title: 'Normandiya Kıyıları',
    region: 'Caen, Normandiya',
    blurb:
      'Sahilden içeri gir. Caen kavşağını al ve Alman hattını yar.',
    playerFaction: 'britain',
    enemyFaction: 'germany',
    difficulty: 3,
    parTime: 320,
    nodes: [
      n('uk-hq', 'hq', 145, 570, 'player', 'İngiliz Karargâhı'),
      n('uk-depot', 'depot', 305, 400, 'player', 'Gold Sahili İkmal Üssü'),
      n('n-supply', 'supply', 455, 480, 'neutral', 'Bayeux İkmal Noktası'),
      n('n-hospital', 'hospital', 559, 404, 'neutral', 'Normandiya Saha Hastanesi'),
      n('n-depot', 'depot', 765, 475, 'neutral', 'Caen Kavşağı'),
      n('de-depot', 'depot', 925, 390, 'enemy', 'Panzer İkmal Hattı'),
      n('de-hq', 'hq', 1070, 560, 'enemy', 'Alman Savunma Karargâhı'),
    ],
    links: [
      ['uk-hq', 'uk-depot'],
      ['uk-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-hospital', 'n-depot'],
      ['n-depot', 'de-depot'],
      ['de-depot', 'de-hq'],
    ],
    playerSpawn: { x: 300, y: 500 },
    enemySpawn: { x: 955, y: 480 },
  }),

  mission({
    id: 'modern-med',
    order: 9,
    era: 'modern',
    year: 2026,
    dateLabel: 'Mart 2026',
    title: 'Ege’de Kriz',
    region: 'Doğu Akdeniz',
    blurb:
      'Kriz Güçleri kıyıya çıktı. Limanları ve kışlayı geri al, köprübaşını sil.',
    playerFaction: 'ottoman',
    enemyFaction: 'crisis',
    difficulty: 2,
    parTime: 290,
    nodes: [
      n('kz-hq', 'hq', 470, 600, 'enemy', 'Kriz İleri Üssü'),
      n('kz-depot', 'depot', 505, 360, 'enemy', 'Kriz İkmal Noktası'),
      n('n-supply', 'supply', 709, 262, 'neutral', 'Ege Limanı'),
      n('n-barracks', 'barracks', 815, 414, 'neutral', 'Akdeniz Kışlası'),
      n('n-depot', 'depot', 877, 558, 'neutral', 'Liman Deposu'),
      n('tr-depot', 'depot', 935, 390, 'player', 'Görev Gücü İkmali'),
      n('tr-hq', 'hq', 1085, 210, 'player', 'Türk Karargâhı'),
    ],
    links: [
      ['kz-hq', 'kz-depot'],
      ['kz-depot', 'n-supply'],
      ['n-supply', 'n-barracks'],
      ['n-barracks', 'n-depot'],
      ['n-depot', 'tr-depot'],
      ['tr-depot', 'tr-hq'],
    ],
    playerSpawn: { x: 995, y: 315 },
    enemySpawn: { x: 500, y: 520 },
  }),

  mission({
    id: 'modern-gulf',
    order: 10,
    era: 'modern',
    year: 2026,
    dateLabel: 'Temmuz 2026',
    title: 'Körfez’de Petrol Hattı',
    region: 'Basra Körfezi',
    blurb:
      'Kriz kuvvetleri petrol terminaline dayandı. Kanalı ve terminali koru.',
    playerFaction: 'persia',
    enemyFaction: 'crisis',
    difficulty: 2,
    parTime: 290,
    nodes: [
      n('ir-hq', 'hq', 150, 190, 'player', 'İran Karargâhı'),
      n('ir-depot', 'depot', 320, 290, 'player', 'Basra İkmal Üssü'),
      n('n-supply', 'supply', 475, 315, 'neutral', 'Kanal İkmal Noktası'),
      n('n-hospital', 'hospital', 600, 430, 'neutral', 'Körfez Saha Hastanesi'),
      n('n-depot', 'depot', 755, 465, 'neutral', 'Petrol Terminali Deposu'),
      n('kz-depot', 'depot', 920, 515, 'enemy', 'Kriz İkmal Üssü'),
      n('kz-hq', 'hq', 1065, 615, 'enemy', 'Kriz Kıyı Karargâhı'),
    ],
    links: [
      ['ir-hq', 'ir-depot'],
      ['ir-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-hospital', 'n-depot'],
      ['n-depot', 'kz-depot'],
      ['kz-depot', 'kz-hq'],
    ],
    playerSpawn: { x: 270, y: 240 },
    enemySpawn: { x: 985, y: 560 },
  }),

  mission({
    id: 'modern-thames',
    order: 11,
    era: 'modern',
    year: 2026,
    dateLabel: 'Ekim 2026',
    title: 'Thames’te Alarm',
    region: 'Londra, Birleşik Krallık',
    blurb:
      'Düşman Thames’i geçti. Başkentin doğusundaki ikmal hattını kes.',
    playerFaction: 'britain',
    enemyFaction: 'crisis',
    difficulty: 3,
    parTime: 300,
    nodes: [
      n('uk-hq', 'hq', 150, 550, 'player', 'İngiliz Karargâhı'),
      n('uk-depot', 'depot', 305, 390, 'player', 'Thames İkmal Deposu'),
      n('n-supply', 'supply', 460, 465, 'neutral', 'Greenwich Deposu'),
      n('n-hospital', 'hospital', 515, 340, 'neutral', 'Londra Saha Hastanesi'),
      n('n-depot', 'depot', 620, 530, 'neutral', 'Dartford Kavşağı'),
      n('kz-depot', 'depot', 905, 405, 'enemy', 'Kriz İkmal Noktası'),
      n('kz-hq', 'hq', 880, 235, 'enemy', 'Kriz İleri Karargâhı'),
    ],
    links: [
      ['uk-hq', 'uk-depot'],
      ['uk-depot', 'n-supply'],
      ['n-supply', 'n-hospital'],
      ['n-hospital', 'n-depot'],
      ['n-depot', 'kz-depot'],
      ['kz-depot', 'kz-hq'],
    ],
    playerSpawn: { x: 300, y: 500 },
    enemySpawn: { x: 885, y: 310 },
  }),

  mission({
    id: 'modern-baltic',
    order: 12,
    era: 'modern',
    year: 2026,
    dateLabel: 'Aralık 2026',
    title: 'Baltık’ta Son Hat',
    region: 'Baltık Kıyısı',
    blurb:
      'Kriz Güçleri limanı tutmuş durumda. Kıyıyı temizle ve son üssü ele geçir.',
    playerFaction: 'russia',
    enemyFaction: 'crisis',
    difficulty: 3,
    parTime: 320,
    nodes: [
      n('kz-hq', 'hq', 520, 220, 'enemy', 'Kriz İleri Karargâhı'),
      n('kz-depot', 'depot', 585, 480, 'enemy', 'Kriz İkmal Hattı'),
      n('n-depot', 'depot', 690, 305, 'neutral', 'Liman Deposu'),
      n('n-hospital', 'hospital', 804, 505, 'neutral', 'Baltık Saha Hastanesi'),
      n('n-supply', 'supply', 865, 320, 'neutral', 'Enerji Terminali'),
      n('ru-depot', 'depot', 960, 465, 'player', 'Rus İkmal Üssü'),
      n('ru-hq', 'hq', 1075, 600, 'player', 'Rus Karargâhı'),
    ],
    links: [
      ['kz-hq', 'kz-depot'],
      ['kz-depot', 'n-depot'],
      ['n-depot', 'n-hospital'],
      ['n-hospital', 'n-supply'],
      ['n-supply', 'ru-depot'],
      ['ru-depot', 'ru-hq'],
    ],
    playerSpawn: { x: 1000, y: 535 },
    enemySpawn: { x: 560, y: 400 },
  }),
];

export const MISSIONS_BY_ID: Record<string, Mission> = Object.fromEntries(
  MISSIONS.map((m) => [m.id, m]),
);

export function missionById(id: string): Mission | undefined {
  return MISSIONS_BY_ID[id];
}

export const MISSION_COUNT = MISSIONS.length;

export function eraForMission(mission: Mission): Era {
  return mission.era;
}

export function opponentLabel(mission: Mission): string {
  return mission.enemyFaction;
}

export type { FactionId };
