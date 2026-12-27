export type Era = 'ww1' | 'ww2' | 'modern';
export type FactionId = 'britain' | 'france' | 'ottoman' | 'russia' | 'persia' | 'germany' | 'crisis';
export type UnitType = 'infantry' | 'cavalry' | 'healer';
export type Side = 'player' | 'enemy';
export type NodeType = 'hq' | 'barracks' | 'supply' | 'depot' | 'hospital';
export type NodeOwner = Side | 'neutral';

export type LandmarkType =
  | 'church'
  | 'fort'
  | 'mosque'
  | 'factory'
  | 'oil'
  | 'palm'
  | 'tower'
  | 'radar'
  | 'ship'
  | 'windmill'
  | 'ruin';

export type PatternKind = 'speckle' | 'snow' | 'sand' | 'grass';
export type ParticleKind = 'snow' | 'dust' | 'leaves' | 'embers' | null;

export interface TerrainTheme {
  key: string;
  seaTop: string;
  seaBottom: string;
  land: string;
  landDeep: string;
  landLine: string;
  forest: string;
  forestDark: string;
  river: string;
  riverLight: string;
  road: string;
  roadEdge: string;
  mountain: string;
  mountainShadow: string;
  snowCap: string;
  fieldA: string;
  fieldB: string;
  pattern: PatternKind;
  particles: ParticleKind;
  ink: string;
  water: string;
}

export interface MapSpec {
  theme: TerrainTheme;
  landPaths: string[];
  islands?: { x: number; y: number; rx: number; ry: number; rot?: number }[];
  lakes?: { x: number; y: number; rx: number; ry: number; rot?: number; name?: string }[];
  rivers?: string[];
  bridges?: { x: number; y: number; rot: number }[];
  fields?: { x: number; y: number; w: number; h: number; rot: number; tone?: 0 | 1 }[];
  forests?: { x: number; y: number; r: number; n: number; seed: number }[];
  mountains?: { x: number; y: number; s: number; n?: number; seed?: number; snow?: boolean }[];
  dunes?: { x: number; y: number; s: number }[];
  rocks?: { x: number; y: number; s: number }[];
  urban?: { x: number; y: number; s: number; n: number; seed: number }[];
  landmarks?: { type: LandmarkType; x: number; y: number; s: number }[];
  labels?: {
    text: string;
    x: number;
    y: number;
    size?: number;
    rot?: number;
    tone?: 'ink' | 'water' | 'light';
    italic?: boolean;
    spacing?: number;
  }[];
  frontline: string;
  blueSide?: 'left' | 'right';
  linkStyle?: 'rail' | 'road';
  seaBg?: boolean;
  showWaves?: boolean;
}

export interface MissionNodeDef {
  id: string;
  type: NodeType;
  x: number;
  y: number;
  owner: NodeOwner;
  name: string;
}

export interface Mission {
  id: string;
  order: number;
  era: Era;
  year: number;
  dateLabel: string;
  title: string;
  region: string;
  blurb: string;
  playerFaction: FactionId;
  enemyFaction: FactionId;
  difficulty: 1 | 2 | 3;
  parTime: number;
  nodes: MissionNodeDef[];
  links: [string, string][];
  playerSpawn: { x: number; y: number };
  enemySpawn: { x: number; y: number };
  map: MapSpec;
}

export interface Order {
  kind: 'idle' | 'move' | 'attack';
  x?: number;
  y?: number;
  targetId?: string;
}

export interface Unit {
  id: string;
  side: Side;
  faction: FactionId;
  type: UnitType;
  era: Era;
  x: number;
  y: number;
  anchorX: number;
  anchorY: number;
  hp: number;
  maxHp: number;
  order: Order;
  focusId: string | null;
  goalNodeId: string | null;
  attackCd: number;
  healCd: number;
  facing: 1 | -1;
  state: 'idle' | 'moving' | 'fighting' | 'healing' | 'capturing';
  hitFlash: number;
  lastHitBy: Side | null;
}

export interface GameNode {
  id: string;
  type: NodeType;
  x: number;
  y: number;
  name: string;
  owner: NodeOwner;
  income: number;
  radius: number;
  progress: number;
  progressSide: Side | null;
  contested: boolean;
  pulse: number;
}

export type EffectKind = 'tracer' | 'heal' | 'hit' | 'ping' | 'spawn' | 'capture' | 'death' | 'attackPing';

export interface Effect {
  id: number;
  kind: EffectKind;
  x: number;
  y: number;
  x2?: number;
  y2?: number;
  side?: Side | 'neutral' | 'heal';
  born: number;
  life: number;
}

export interface FeedItem {
  id: number;
  text: string;
  tone: 'info' | 'good' | 'bad' | 'warn';
  time: number;
}

export interface GameStats {
  kills: number;
  losses: number;
  captured: number;
  healed: number;
  trained: number;
}

export interface GameState {
  missionId: string;
  status: 'playing' | 'won' | 'lost';
  elapsed: number;
  time: number;
  speed: 1 | 2 | 4;
  paused: boolean;
  gold: number;
  enemyGold: number;
  income: number;
  enemyIncome: number;
  units: Unit[];
  nodes: GameNode[];
  effects: Effect[];
  feed: FeedItem[];
  selection: string[];
  production: Record<Side, Record<UnitType, number>>;
  stats: GameStats;
  enemyStats: GameStats;
  nextId: number;
  nextEffectId: number;
  nextFeedId: number;
  aiThinkTimer: number;
}

export interface ProgressEntry {
  stars: number;
  bestTime: number;
}

export type Progress = Record<string, ProgressEntry>;
