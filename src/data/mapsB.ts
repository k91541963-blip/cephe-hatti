import type { MapSpec } from '../types';
import { THEMES } from './themes';

const FULL_LAND = ['M0,0 H1200 V720 H0 Z'];

export const MAPS_B: Record<string, MapSpec> = {
  'ww2-east': {
    theme: THEMES.stalingrad,
    landPaths: FULL_LAND,
    rivers: [
      'M860,0 C830,100 760,170 780,260 C800,350 720,420 700,500 C680,580 600,610 540,720',
    ],
    bridges: [
      { x: 842, y: 424, rot: -58 },
      { x: 612, y: 574, rot: 32 },
    ],
    forests: [
      { x: 175, y: 600, r: 95, n: 9, seed: 701 },
      { x: 500, y: 90, r: 72, n: 7, seed: 702 },
      { x: 1090, y: 120, r: 66, n: 6, seed: 703 },
      { x: 335, y: 75, r: 62, n: 5, seed: 704 },
      { x: 1050, y: 680, r: 58, n: 5, seed: 705 },
    ],
    fields: [
      { x: 70, y: 280, w: 150, h: 58, rot: -4, tone: 0 },
      { x: 310, y: 595, w: 150, h: 50, rot: 4, tone: 1 },
    ],
    urban: [
      { x: 560, y: 600, s: 48, n: 7, seed: 711 },
      { x: 865, y: 560, s: 40, n: 6, seed: 712 },
      { x: 160, y: 420, s: 36, n: 5, seed: 713 },
      { x: 1160, y: 350, s: 34, n: 4, seed: 714 },
    ],
    landmarks: [
      { type: 'factory', x: 735, y: 630, s: 1.0 },
      { type: 'factory', x: 520, y: 205, s: 0.9 },
      { type: 'tower', x: 870, y: 120, s: 0.7 },
    ],
    labels: [
      { text: 'STALINGRAD', x: 465, y: 245, size: 38 },
      { text: 'VOLGA', x: 730, y: 620, size: 17, rot: 62, tone: 'water', italic: true },
      { text: 'KIŞ CEPHESİ', x: 170, y: 250, size: 13, rot: -8 },
    ],
    frontline: 'M670,0 C640,90 610,160 625,250 C640,340 605,420 620,510 C635,600 660,660 700,720',
    blueSide: 'right',
    linkStyle: 'rail',
    seaBg: false,
    showWaves: false,
  },

  'ww2-normandy': {
    theme: THEMES.normandy,
    landPaths: [
      'M0,268 C140,250 260,300 380,286 C520,270 620,236 780,272 C930,306 1080,270 1200,256 V720 H0 Z',
    ],
    forests: [
      { x: 415, y: 615, r: 88, n: 9, seed: 801 },
      { x: 1040, y: 650, r: 72, n: 7, seed: 802 },
      { x: 175, y: 385, r: 62, n: 6, seed: 803 },
      { x: 360, y: 335, r: 48, n: 4, seed: 804 },
      { x: 820, y: 640, r: 48, n: 4, seed: 805 },
    ],
    fields: [
      { x: 70, y: 520, w: 160, h: 54, rot: -4, tone: 0 },
      { x: 530, y: 570, w: 150, h: 50, rot: 4, tone: 1 },
      { x: 890, y: 600, w: 150, h: 55, rot: -3, tone: 0 },
      { x: 600, y: 100, w: 150, h: 36, rot: 0, tone: 1 },
    ],
    urban: [
      { x: 120, y: 465, s: 38, n: 5, seed: 811 },
      { x: 1060, y: 660, s: 38, n: 5, seed: 812 },
      { x: 890, y: 340, s: 30, n: 4, seed: 813 },
      { x: 555, y: 585, s: 28, n: 4, seed: 814 },
    ],
    landmarks: [
      { type: 'ship', x: 270, y: 160, s: 1.25 },
      { type: 'ship', x: 575, y: 115, s: 1.05 },
      { type: 'ship', x: 930, y: 150, s: 0.95 },
      { type: 'church', x: 525, y: 335, s: 0.95 },
      { type: 'fort', x: 925, y: 650, s: 0.7 },
    ],
    labels: [
      { text: 'MANŞ DENİZİ', x: 470, y: 170, size: 30, tone: 'water', italic: true },
      { text: 'NORMANDİYA', x: 600, y: 535, size: 38 },
      { text: 'UTAH', x: 190, y: 300, size: 12 },
      { text: 'OMAHA', x: 770, y: 312, size: 12 },
    ],
    frontline: 'M690,290 C660,360 640,420 650,495 C660,570 675,650 715,720',
    linkStyle: 'road',
    seaBg: true,
    showWaves: true,
  },

  'modern-med': {
    theme: THEMES.med,
    landPaths: [
      'M380,0 H1200 V720 H300 C320,640 385,560 378,460 C370,360 410,250 382,160 C366,100 366,45 380,0 Z',
    ],
    islands: [
      { x: 170, y: 220, rx: 80, ry: 45, rot: -15 },
      { x: 255, y: 520, rx: 88, ry: 48, rot: 8 },
      { x: 95, y: 620, rx: 50, ry: 28, rot: -8 },
      { x: 130, y: 80, rx: 40, ry: 22, rot: 6 },
    ],
    forests: [
      { x: 820, y: 105, r: 72, n: 6, seed: 901 },
      { x: 600, y: 660, r: 72, n: 6, seed: 902 },
      { x: 1145, y: 665, r: 46, n: 4, seed: 903 },
      { x: 1065, y: 430, r: 48, n: 4, seed: 904 },
    ],
    rocks: [
      { x: 430, y: 180, s: 0.55 },
      { x: 418, y: 610, s: 0.65 },
      { x: 707, y: 165, s: 0.6 },
    ],
    fields: [
      { x: 935, y: 610, w: 130, h: 50, rot: 15, tone: 0 },
      { x: 770, y: 250, w: 120, h: 42, rot: -8, tone: 1 },
    ],
    urban: [
      { x: 500, y: 640, s: 36, n: 5, seed: 911 },
      { x: 1130, y: 310, s: 34, n: 5, seed: 912 },
      { x: 600, y: 360, s: 30, n: 4, seed: 913 },
    ],
    landmarks: [
      { type: 'palm', x: 165, y: 228, s: 0.8 },
      { type: 'palm', x: 252, y: 520, s: 0.85 },
      { type: 'palm', x: 610, y: 620, s: 0.75 },
      { type: 'tower', x: 118, y: 605, s: 0.5 },
      { type: 'ship', x: 298, y: 405, s: 1.1 },
      { type: 'radar', x: 1070, y: 660, s: 0.85 },
      { type: 'palm', x: 920, y: 570, s: 0.75 },
    ],
    labels: [
      { text: 'EGE DENİZİ', x: 165, y: 380, size: 26, tone: 'water', italic: true, rot: -30 },
      { text: 'ANADOLU', x: 865, y: 185, size: 36 },
      { text: 'Akdeniz', x: 150, y: 705, size: 15, tone: 'water', italic: true },
    ],
    frontline: 'M615,0 C590,100 580,200 588,300 C596,400 620,500 660,590 C685,640 700,690 720,720',
    blueSide: 'right',
    linkStyle: 'road',
    seaBg: true,
    showWaves: true,
  },

  'modern-gulf': {
    theme: THEMES.gulf,
    landPaths: [
      'M0,0 H420 C480,80 560,150 640,200 C760,270 900,300 1200,330 V720 H0 Z',
    ],
    islands: [{ x: 960, y: 150, rx: 90, ry: 36, rot: 8 }],
    dunes: [
      { x: 380, y: 465, s: 1.0 },
      { x: 540, y: 575, s: 1.05 },
      { x: 860, y: 370, s: 0.8 },
      { x: 830, y: 670, s: 0.9 },
      { x: 150, y: 440, s: 0.85 },
    ],
    rocks: [
      { x: 150, y: 650, s: 0.75 },
      { x: 400, y: 665, s: 0.6 },
      { x: 590, y: 280, s: 0.5 },
    ],
    fields: [],
    urban: [
      { x: 85, y: 285, s: 38, n: 5, seed: 1011 },
      { x: 1015, y: 675, s: 36, n: 5, seed: 1012 },
      { x: 225, y: 520, s: 32, n: 4, seed: 1013 },
      { x: 350, y: 210, s: 26, n: 4, seed: 1014 },
    ],
    landmarks: [
      { type: 'oil', x: 1055, y: 100, s: 1.0 },
      { type: 'oil', x: 890, y: 640, s: 0.9 },
      { type: 'palm', x: 200, y: 520, s: 0.8 },
      { type: 'palm', x: 445, y: 650, s: 0.8 },
      { type: 'palm', x: 760, y: 610, s: 0.75 },
      { type: 'palm', x: 1140, y: 440, s: 0.8 },
      { type: 'tower', x: 1140, y: 700, s: 0.65 },
    ],
    labels: [
      { text: 'BASRA KÖRFEZİ', x: 600, y: 105, size: 32, tone: 'water', italic: true },
      { text: 'MEZOPOTAMYA', x: 390, y: 640, size: 34 },
      { text: 'İRAN', x: 105, y: 95, size: 16 },
    ],
    frontline: 'M715,240 C680,320 635,390 638,470 C642,550 670,630 725,720',
    linkStyle: 'road',
    seaBg: true,
    showWaves: true,
  },

  'modern-thames': {
    theme: THEMES.thames,
    landPaths: [
      'M0,0 H820 C860,100 900,220 940,330 C980,430 1080,470 1200,490 V560 C1060,560 940,600 820,660 C760,690 700,710 650,720 H0 Z',
    ],
    rivers: [
      'M0,250 C140,240 240,300 380,300 C500,300 590,360 720,390 C840,418 1010,445 1200,490',
    ],
    bridges: [{ x: 690, y: 382, rot: -28 }],
    fields: [
      { x: 40, y: 105, w: 160, h: 58, rot: 4, tone: 0 },
      { x: 415, y: 75, w: 170, h: 56, rot: -5, tone: 1 },
      { x: 705, y: 60, w: 120, h: 48, rot: 3, tone: 0 },
      { x: 330, y: 600, w: 150, h: 50, rot: 5, tone: 1 },
    ],
    forests: [
      { x: 530, y: 105, r: 82, n: 8, seed: 1101 },
      { x: 710, y: 170, r: 54, n: 5, seed: 1102 },
      { x: 270, y: 130, r: 56, n: 5, seed: 1103 },
      { x: 105, y: 690, r: 56, n: 5, seed: 1104 },
      { x: 555, y: 640, r: 64, n: 6, seed: 1105 },
      { x: 770, y: 605, r: 42, n: 4, seed: 1106 },
    ],
    urban: [
      { x: 75, y: 465, s: 48, n: 8, seed: 1111 },
      { x: 250, y: 630, s: 38, n: 6, seed: 1112 },
      { x: 715, y: 555, s: 32, n: 5, seed: 1113 },
      { x: 440, y: 165, s: 28, n: 4, seed: 1114 },
    ],
    landmarks: [
      { type: 'tower', x: 185, y: 300, s: 1.0 },
      { type: 'factory', x: 855, y: 600, s: 0.85 },
      { type: 'ship', x: 1065, y: 615, s: 1.05 },
      { type: 'church', x: 420, y: 560, s: 0.8 },
    ],
    labels: [
      { text: 'LONDRA', x: 280, y: 200, size: 44 },
      { text: 'THAMES NEHRİ', x: 455, y: 342, size: 15, rot: 7, tone: 'water', italic: true },
      { text: 'KENT', x: 870, y: 300, size: 24, rot: 4 },
    ],
    frontline: 'M675,0 C650,90 630,180 640,270 C650,360 625,440 640,510 C655,590 675,660 710,720',
    linkStyle: 'road',
    seaBg: true,
    showWaves: true,
  },

  'modern-baltic': {
    theme: THEMES.baltic,
    landPaths: [
      'M420,0 H1200 V720 H520 C480,620 420,540 440,430 C460,320 400,220 420,120 C430,70 420,30 420,0 Z',
    ],
    islands: [
      { x: 160, y: 210, rx: 78, ry: 44, rot: -10 },
      { x: 260, y: 430, rx: 68, ry: 36, rot: 5 },
      { x: 110, y: 580, rx: 52, ry: 28, rot: -8 },
    ],
    forests: [
      { x: 900, y: 105, r: 72, n: 6, seed: 1201 },
      { x: 1125, y: 320, r: 56, n: 5, seed: 1202 },
      { x: 560, y: 640, r: 72, n: 6, seed: 1203 },
      { x: 625, y: 120, r: 54, n: 5, seed: 1204 },
      { x: 860, y: 655, r: 45, n: 4, seed: 1205 },
    ],
    fields: [
      { x: 920, y: 200, w: 130, h: 48, rot: 4, tone: 0 },
      { x: 610, y: 565, w: 120, h: 42, rot: -5, tone: 1 },
    ],
    rocks: [
      { x: 468, y: 330, s: 0.6 },
      { x: 490, y: 590, s: 0.65 },
      { x: 640, y: 665, s: 0.5 },
    ],
    urban: [
      { x: 1090, y: 555, s: 40, n: 6, seed: 1211 },
      { x: 570, y: 185, s: 32, n: 4, seed: 1212 },
      { x: 885, y: 595, s: 32, n: 4, seed: 1213 },
      { x: 1090, y: 140, s: 32, n: 4, seed: 1214 },
    ],
    landmarks: [
      { type: 'ship', x: 225, y: 320, s: 1.15 },
      { type: 'radar', x: 1055, y: 120, s: 0.8 },
      { type: 'tower', x: 150, y: 200, s: 0.45 },
      { type: 'radar', x: 620, y: 600, s: 0.65 },
      { type: 'palm', x: 1120, y: 450, s: 0.7 },
    ],
    labels: [
      { text: 'BALTIK', x: 215, y: 360, size: 34, tone: 'water', italic: true, rot: -72 },
      { text: 'ESTONYA', x: 680, y: 55, size: 34 },
      { text: 'Körfez', x: 240, y: 545, size: 15, tone: 'water', italic: true },
    ],
    frontline: 'M765,0 C735,90 720,180 725,270 C730,360 700,430 715,510 C730,590 760,660 800,720',
    blueSide: 'right',
    linkStyle: 'road',
    seaBg: true,
    showWaves: true,
  },
};
