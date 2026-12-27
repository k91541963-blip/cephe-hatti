import type { MapSpec } from '../types';
import { THEMES } from './themes';

const FULL_LAND = ['M0,0 H1200 V720 H0 Z'];

export const MAPS_A: Record<string, MapSpec> = {
  'ww1-marne': {
    theme: THEMES.marne,
    landPaths: FULL_LAND,
    rivers: [
      'M0,330 C140,300 220,430 360,430 C480,430 520,360 650,370 C800,380 900,470 1040,450 C1120,440 1170,410 1200,400',
    ],
    bridges: [
      { x: 525, y: 396, rot: -35 },
      { x: 855, y: 434, rot: -35 },
    ],
    fields: [
      { x: 45, y: 65, w: 180, h: 70, rot: -6, tone: 0 },
      { x: 330, y: 600, w: 190, h: 58, rot: 5, tone: 1 },
      { x: 830, y: 70, w: 170, h: 64, rot: 4, tone: 0 },
      { x: 1050, y: 560, w: 130, h: 80, rot: -8, tone: 1 },
      { x: 560, y: 555, w: 150, h: 52, rot: -3, tone: 0 },
    ],
    forests: [
      { x: 430, y: 135, r: 86, n: 8, seed: 101 },
      { x: 760, y: 130, r: 105, n: 10, seed: 102 },
      { x: 990, y: 640, r: 100, n: 9, seed: 103 },
      { x: 130, y: 160, r: 72, n: 6, seed: 104 },
      { x: 1130, y: 330, r: 55, n: 5, seed: 105 },
      { x: 600, y: 690, r: 76, n: 6, seed: 106 },
    ],
    urban: [
      { x: 80, y: 470, s: 42, n: 6, seed: 111 },
      { x: 1080, y: 640, s: 45, n: 6, seed: 112 },
      { x: 455, y: 438, s: 34, n: 4, seed: 113 },
    ],
    landmarks: [
      { type: 'church', x: 540, y: 150, s: 1 },
      { type: 'windmill', x: 815, y: 625, s: 0.95 },
      { type: 'fort', x: 1095, y: 85, s: 0.7 },
    ],
    labels: [
      { text: 'FRANSA', x: 245, y: 195, size: 42 },
      { text: 'MARNE NEHRİ', x: 855, y: 395, size: 15, rot: 7, tone: 'water', italic: true },
      { text: 'ALMAN HATLARI', x: 1010, y: 110, size: 14, rot: -2 },
    ],
    frontline: 'M700,0 C670,90 640,160 630,250 C620,340 655,410 635,500 C615,590 645,650 700,720',
    linkStyle: 'rail',
    seaBg: false,
    showWaves: false,
  },

  'ww1-gallipoli': {
    theme: THEMES.gallipoli,
    landPaths: [
      'M560,0 H1200 V70 C1080,130 960,190 860,260 C760,330 660,430 560,510 C460,590 360,650 240,690 L0,715 V640 C150,600 280,540 370,450 C440,380 470,300 455,220 C440,150 480,80 560,0 Z',
      'M880,720 C910,660 980,620 1060,592 C1110,578 1155,570 1200,560 V720 Z',
    ],
    forests: [
      { x: 800, y: 110, r: 58, n: 5, seed: 201 },
      { x: 560, y: 260, r: 40, n: 4, seed: 202 },
      { x: 425, y: 470, r: 42, n: 4, seed: 203 },
      { x: 1140, y: 690, r: 34, n: 3, seed: 204 },
    ],
    rocks: [
      { x: 655, y: 215, s: 0.7 },
      { x: 490, y: 375, s: 0.55 },
      { x: 290, y: 575, s: 0.6 },
    ],
    urban: [{ x: 1100, y: 612, s: 30, n: 4, seed: 211 }],
    landmarks: [
      { type: 'ship', x: 765, y: 610, s: 1.2 },
      { type: 'ship', x: 60, y: 485, s: 0.85 },
      { type: 'mosque', x: 1140, y: 655, s: 0.75 },
      { type: 'fort', x: 705, y: 225, s: 0.65 },
    ],
    labels: [
      { text: 'GELİBOLU', x: 640, y: 130, size: 40 },
      { text: 'Çanakkale Boğazı', x: 790, y: 520, size: 15, rot: 55, tone: 'water', italic: true },
      { text: 'ANADOLU', x: 1120, y: 400, size: 17, rot: 90 },
    ],
    frontline:
      'M735,20 C715,100 665,190 625,265 C585,340 515,400 480,470 C445,540 360,610 270,675',
    blueSide: 'right',
    linkStyle: 'rail',
    seaBg: true,
    showWaves: true,
  },

  'ww1-caucasus': {
    theme: THEMES.caucasus,
    landPaths: FULL_LAND,
    lakes: [{ x: 1015, y: 635, rx: 86, ry: 38, rot: -10 }],
    rivers: ['M0,610 C120,580 200,520 310,565 C390,600 430,650 540,665 C600,672 640,700 680,720'],
    mountains: [
      { x: 140, y: 115, s: 1.0, n: 3, seed: 301 },
      { x: 380, y: 95, s: 1.05, n: 4, seed: 302 },
      { x: 640, y: 105, s: 1.0, n: 4, seed: 303, snow: true },
      { x: 900, y: 90, s: 1.0, n: 4, seed: 304, snow: true },
      { x: 1120, y: 125, s: 0.85, n: 3, seed: 305 },
      { x: 760, y: 680, s: 0.7, n: 2, seed: 306 },
    ],
    forests: [
      { x: 190, y: 275, r: 64, n: 6, seed: 311 },
      { x: 700, y: 595, r: 82, n: 7, seed: 312 },
      { x: 420, y: 610, r: 64, n: 5, seed: 313 },
      { x: 1110, y: 420, r: 48, n: 4, seed: 314 },
      { x: 840, y: 190, r: 46, n: 4, seed: 315 },
    ],
    urban: [
      { x: 85, y: 480, s: 36, n: 5, seed: 321 },
      { x: 1090, y: 665, s: 36, n: 5, seed: 322 },
      { x: 150, y: 650, s: 30, n: 4, seed: 323 },
    ],
    landmarks: [
      { type: 'church', x: 535, y: 190, s: 0.95 },
      { type: 'fort', x: 815, y: 640, s: 0.65 },
    ],
    labels: [
      { text: 'KAFKASYA', x: 560, y: 42, size: 38 },
      { text: 'Sevan Gölü', x: 1015, y: 640, size: 13, tone: 'water', italic: true },
      { text: 'KARS', x: 235, y: 435, size: 14, rot: -15 },
    ],
    frontline: 'M690,0 C650,90 630,160 620,250 C610,340 640,410 620,500 C600,590 630,650 690,720',
    linkStyle: 'rail',
    seaBg: false,
    showWaves: false,
  },

  'ww1-persia': {
    theme: THEMES.persia,
    landPaths: FULL_LAND,
    lakes: [{ x: 170, y: 610, rx: 125, ry: 58, rot: -6 }],
    mountains: [
      { x: 130, y: 95, s: 0.85, n: 2, seed: 401 },
      { x: 390, y: 100, s: 0.95, n: 3, seed: 402 },
      { x: 650, y: 110, s: 1.0, n: 4, seed: 403 },
      { x: 900, y: 105, s: 1.05, n: 4, seed: 404 },
      { x: 1130, y: 200, s: 0.8, n: 3, seed: 405 },
    ],
    dunes: [
      { x: 470, y: 605, s: 0.95 },
      { x: 690, y: 585, s: 1.0 },
      { x: 880, y: 655, s: 0.9 },
      { x: 1130, y: 420, s: 0.8 },
    ],
    rocks: [
      { x: 350, y: 580, s: 0.65 },
      { x: 1090, y: 680, s: 0.6 },
    ],
    forests: [
      { x: 420, y: 170, r: 52, n: 4, seed: 411 },
      { x: 1090, y: 70, r: 42, n: 4, seed: 412 },
    ],
    urban: [
      { x: 320, y: 270, s: 42, n: 6, seed: 421 },
      { x: 1065, y: 655, s: 40, n: 6, seed: 422 },
      { x: 895, y: 420, s: 30, n: 4, seed: 423 },
      { x: 95, y: 250, s: 34, n: 4, seed: 424 },
    ],
    landmarks: [
      { type: 'mosque', x: 540, y: 200, s: 1.0 },
      { type: 'ruin', x: 355, y: 585, s: 0.75 },
      { type: 'palm', x: 745, y: 645, s: 0.85 },
      { type: 'palm', x: 1125, y: 505, s: 0.8 },
      { type: 'palm', x: 905, y: 600, s: 0.75 },
    ],
    labels: [
      { text: 'AZERBAYCAN', x: 610, y: 55, size: 36 },
      { text: 'Urmiye Gölü', x: 170, y: 614, size: 15, tone: 'water', italic: true },
      { text: 'TEBRİZ', x: 300, y: 300, size: 13 },
    ],
    frontline: 'M690,0 C655,90 640,160 650,250 C660,340 620,420 630,510 C640,600 660,660 700,720',
    linkStyle: 'rail',
    seaBg: false,
    showWaves: false,
  },

  'ww2-france': {
    theme: THEMES.france40,
    landPaths: FULL_LAND,
    rivers: [
      'M980,0 C950,90 930,170 950,260 C970,350 1060,420 1050,520 C1040,610 1110,680 1170,720',
    ],
    mountains: [
      { x: 580, y: 75, s: 0.68, n: 3, seed: 501 },
      { x: 260, y: 105, s: 0.6, n: 2, seed: 502 },
    ],
    fields: [
      { x: 35, y: 65, w: 170, h: 62, rot: -4, tone: 0 },
      { x: 305, y: 80, w: 140, h: 52, rot: 5, tone: 1 },
      { x: 900, y: 610, w: 165, h: 55, rot: -7, tone: 0 },
      { x: 380, y: 620, w: 150, h: 50, rot: 4, tone: 1 },
      { x: 915, y: 90, w: 125, h: 64, rot: 3, tone: 1 },
    ],
    forests: [
      { x: 470, y: 145, r: 105, n: 11, seed: 511 },
      { x: 770, y: 120, r: 82, n: 8, seed: 512 },
      { x: 1080, y: 615, r: 82, n: 8, seed: 513 },
      { x: 620, y: 650, r: 68, n: 6, seed: 514 },
      { x: 110, y: 205, r: 56, n: 5, seed: 515 },
    ],
    urban: [
      { x: 90, y: 505, s: 42, n: 6, seed: 521 },
      { x: 1085, y: 660, s: 40, n: 5, seed: 522 },
      { x: 870, y: 215, s: 32, n: 4, seed: 523 },
      { x: 330, y: 380, s: 28, n: 4, seed: 524 },
    ],
    landmarks: [
      { type: 'church', x: 535, y: 255, s: 0.95 },
      { type: 'fort', x: 690, y: 620, s: 0.75 },
      { type: 'windmill', x: 150, y: 675, s: 0.8 },
    ],
    labels: [
      { text: 'ARDENNES', x: 520, y: 50, size: 36 },
      { text: 'Meuse', x: 1045, y: 445, size: 15, rot: 70, tone: 'water', italic: true },
      { text: 'FRANSA', x: 115, y: 655, size: 15 },
    ],
    frontline: 'M690,0 C665,90 645,170 650,260 C655,350 625,420 640,510 C655,600 670,660 710,720',
    linkStyle: 'rail',
    seaBg: false,
    showWaves: false,
  },

  'ww2-africa': {
    theme: THEMES.africa,
    landPaths: [
      'M0,300 C130,310 250,260 390,278 C540,298 630,358 790,350 C960,342 1080,270 1200,286 V720 H0 Z',
    ],
    islands: [
      { x: 230, y: 140, rx: 70, ry: 26, rot: -6 },
      { x: 1030, y: 130, rx: 85, ry: 22, rot: 4 },
    ],
    dunes: [
      { x: 380, y: 425, s: 0.95 },
      { x: 520, y: 570, s: 1.05 },
      { x: 690, y: 600, s: 0.95 },
      { x: 865, y: 370, s: 0.8 },
      { x: 1085, y: 420, s: 0.85 },
      { x: 250, y: 650, s: 0.95 },
      { x: 1045, y: 675, s: 0.8 },
    ],
    rocks: [
      { x: 365, y: 600, s: 0.8 },
      { x: 840, y: 640, s: 0.85 },
      { x: 1125, y: 320, s: 0.6 },
      { x: 80, y: 390, s: 0.65 },
    ],
    landmarks: [
      { type: 'palm', x: 250, y: 440, s: 0.75 },
      { type: 'palm', x: 430, y: 555, s: 0.8 },
      { type: 'palm', x: 705, y: 620, s: 0.75 },
      { type: 'palm', x: 1015, y: 660, s: 0.85 },
      { type: 'palm', x: 1130, y: 420, s: 0.78 },
      { type: 'fort', x: 550, y: 575, s: 0.7 },
    ],
    urban: [
      { x: 95, y: 520, s: 38, n: 5, seed: 621 },
      { x: 990, y: 555, s: 30, n: 4, seed: 622 },
      { x: 565, y: 440, s: 28, n: 4, seed: 623 },
    ],
    labels: [
      { text: 'AKDENİZ', x: 600, y: 150, size: 34, tone: 'water', italic: true },
      { text: 'Kuzey Afrika', x: 560, y: 688, size: 36 },
      { text: 'LİBYA', x: 250, y: 330, size: 14 },
      { text: 'MISIR', x: 1010, y: 330, size: 14 },
    ],
    frontline: 'M705,330 C670,400 640,450 645,510 C650,580 665,660 705,720',
    blueSide: 'right',
    linkStyle: 'road',
    seaBg: true,
    showWaves: true,
  },
};
