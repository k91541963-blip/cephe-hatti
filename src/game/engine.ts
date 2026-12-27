import type {
  Effect,
  EffectKind,
  Era,
  FactionId,
  FeedItem,
  GameNode,
  GameState,
  GameStats,
  Mission,
  NodeType,
  Order,
  Side,
  Unit,
  UnitType,
} from '../types';
import { UNIT_META } from '../data/factions';

export const UNIT_CAP = 12;
export const START_GOLD = 130;
export const ENEMY_START_GOLD = 95;
export const UNIT_TYPES: UnitType[] = ['infantry', 'cavalry', 'healer'];
export const START_COMP: UnitType[] = ['infantry', 'infantry', 'cavalry', 'healer'];

const NODE_INCOME: Record<NodeType, number> = {
  hq: 4,
  supply: 3,
  barracks: 2,
  depot: 2,
  hospital: 1,
};

const CAPTURE_DECAY = 22;
const CAPTURE_HQ_MULT = 0.42;
const HOSPITAL_RADIUS = 138;
const HOSPITAL_HEAL = 5.5;
const BASE_INCOME = 5;

export interface UnitDef {
  cost: number;
  trainTime: number;
  hp: number;
  damage: number;
  range: number;
  aggro: number;
  speed: number;
  interval: number;
  radius: number;
  capture: number;
  heal: number;
  healRange: number;
}

export const UNIT_DEFS: Record<UnitType, UnitDef> = {
  infantry: {
    cost: 40,
    trainTime: 3.1,
    hp: 150,
    damage: 15,
    range: 54,
    aggro: 130,
    speed: 50,
    interval: 0.95,
    radius: 22,
    capture: 16,
    heal: 0,
    healRange: 0,
  },
  cavalry: {
    cost: 65,
    trainTime: 4.7,
    hp: 190,
    damage: 26,
    range: 46,
    aggro: 122,
    speed: 96,
    interval: 1.05,
    radius: 23,
    capture: 11,
    heal: 0,
    healRange: 0,
  },
  healer: {
    cost: 55,
    trainTime: 3.9,
    hp: 112,
    damage: 0,
    range: 0,
    aggro: 0,
    speed: 58,
    interval: 1.2,
    radius: 21,
    capture: 0,
    heal: 24,
    healRange: 122,
  },
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const dist = (ax: number, ay: number, bx: number, by: number) => Math.hypot(ax - bx, ay - by);
const rand = (min: number, max: number) => min + Math.random() * (max - min);

function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function maxHpFor(faction: FactionId, type: UnitType): number {
  const base = UNIT_DEFS[type].hp;
  return Math.round(base * (faction === 'france' ? 1.1 : 1));
}

export function attackFor(faction: FactionId, type: UnitType): number {
  const base = UNIT_DEFS[type].damage;
  return base * (faction === 'ottoman' ? 1.08 : faction === 'germany' ? 1.04 : 1);
}

export function rangeFor(faction: FactionId, type: UnitType): number {
  const base = UNIT_DEFS[type].range;
  return type === 'infantry' && faction === 'britain' ? base * 1.1 : base;
}

export function speedFor(faction: FactionId, type: UnitType): number {
  const base = UNIT_DEFS[type].speed;
  return type === 'cavalry' && faction === 'crisis' ? base * 1.08 : base;
}

export function healFor(faction: FactionId): number {
  return UNIT_DEFS.healer.heal * (faction === 'persia' ? 1.25 : 1);
}

export function trainTimeFor(faction: FactionId, type: UnitType): number {
  let t = UNIT_DEFS[type].trainTime;
  if (faction === 'russia') t *= 0.85;
  if (faction === 'germany') t *= 0.94;
  return t;
}

export function captureRateFor(faction: FactionId, type: UnitType): number {
  return UNIT_DEFS[type].capture * (faction === 'ottoman' ? 1.1 : 1);
}

export function starsFor(state: GameState, mission: Mission): number {
  if (state.status !== 'won') return 0;
  if (state.elapsed <= mission.parTime) return 3;
  if (state.elapsed <= mission.parTime * 1.55) return 2;
  return 1;
}

export function formatTime(total: number): string {
  const sec = Math.max(0, Math.floor(total));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function emptyStats(): GameStats {
  return { kills: 0, losses: 0, captured: 0, healed: 0, trained: 0 };
}

function emptyProduction(): Record<Side, Record<UnitType, number>> {
  return {
    player: { infantry: 0, cavalry: 0, healer: 0 },
    enemy: { infantry: 0, cavalry: 0, healer: 0 },
  };
}

export interface TrainCheck {
  ok: boolean;
  reason?: string;
}

export class GameEngine {
  readonly mission: Mission;
  state: GameState;

  constructor(mission: Mission) {
    this.mission = mission;
    this.state = this.build();
    this.addFeed('Cephe emrinde! Birliklerini seç, düşman karargâhını ele geçir.', 'info');
  }

  private build(): GameState {
    const mission = this.mission;
    const nodes: GameNode[] = mission.nodes.map((n) => ({
      id: n.id,
      type: n.type,
      x: n.x,
      y: n.y,
      name: n.name,
      owner: n.owner,
      income: NODE_INCOME[n.type],
      radius: n.type === 'hq' ? 92 : 84,
      progress: 0,
      progressSide: null,
      contested: false,
      pulse: 0,
    }));

    const state: GameState = {
      missionId: mission.id,
      status: 'playing',
      elapsed: 0,
      time: 0,
      speed: 1,
      paused: false,
      gold: START_GOLD,
      enemyGold:
        ENEMY_START_GOLD + (mission.enemyFaction === 'crisis' ? 12 : 0),
      income: 0,
      enemyIncome: 0,
      units: [],
      nodes,
      effects: [],
      feed: [],
      selection: [],
      production: emptyProduction(),
      stats: emptyStats(),
      enemyStats: emptyStats(),
      nextId: 1,
      nextEffectId: 1,
      nextFeedId: 1,
      aiThinkTimer: 0.2,
    };
    this.state = state;

    const offsets = [
      [-24, -22],
      [24, -22],
      [-24, 22],
      [24, 22],
    ];
    START_COMP.forEach((type, i) => {
      const [ox, oy] = offsets[i % offsets.length];
      this.createUnit('player', type, clamp(mission.playerSpawn.x + ox, 26, 1174), clamp(mission.playerSpawn.y + oy, 26, 694));
      const [ex, ey] = offsets[i % offsets.length];
      this.createUnit('enemy', type, clamp(mission.enemySpawn.x + ex, 26, 1174), clamp(mission.enemySpawn.y + ey, 26, 694));
    });

    state.income = this.incomeFor('player');
    state.enemyIncome = this.incomeFor('enemy');
    return state;
  }

  restart(): void {
    this.state = this.build();
    this.addFeed('Yeni harekât başladı. Hazırsan cepheye çık.', 'info');
  }

  // ---------- Helpers ----------

  private factionFor(side: Side): FactionId {
    return side === 'player' ? this.mission.playerFaction : this.mission.enemyFaction;
  }

  private era(): Era {
    return this.mission.era;
  }

  private getUnit(id: string | undefined | null): Unit | undefined {
    if (!id) return undefined;
    return this.state.units.find((u) => u.id === id);
  }

  private nodeById(id: string | null | undefined): GameNode | undefined {
    if (!id) return undefined;
    return this.state.nodes.find((n) => n.id === id);
  }

  private createUnit(side: Side, type: UnitType, x: number, y: number): Unit {
    const faction = this.factionFor(side);
    const maxHp = maxHpFor(faction, type);
    const unit: Unit = {
      id: `u${this.state.nextId++}`,
      side,
      faction,
      type,
      era: this.era(),
      x: clamp(x, 24, 1176),
      y: clamp(y, 24, 696),
      anchorX: clamp(x, 24, 1176),
      anchorY: clamp(y, 24, 696),
      hp: maxHp,
      maxHp,
      order: { kind: 'idle' },
      focusId: null,
      goalNodeId: null,
      attackCd: type === 'healer' ? rand(0, 0.4) : rand(0, 0.3),
      healCd: rand(0.1, 0.5),
      facing: side === 'player' ? 1 : -1,
      state: 'idle',
      hitFlash: 0,
      lastHitBy: null,
    };
    this.state.units.push(unit);
    return unit;
  }

  private addFeed(text: string, tone: FeedItem['tone']): void {
    const s = this.state;
    s.feed.unshift({ id: s.nextFeedId++, text, tone, time: s.time });
    if (s.feed.length > 16) s.feed.length = 16;
  }

  private addEffect(
    kind: EffectKind,
    x: number,
    y: number,
    opts: Partial<Pick<Effect, 'x2' | 'y2' | 'side' | 'life'>> = {},
  ): void {
    const s = this.state;
    s.effects.push({
      id: s.nextEffectId++,
      kind,
      x,
      y,
      x2: opts.x2,
      y2: opts.y2,
      side: opts.side,
      born: s.time,
      life: opts.life ?? 0.35,
    });
    if (s.effects.length > 140) s.effects.splice(0, s.effects.length - 140);
  }

  private incomeFor(side: Side): number {
    let total = BASE_INCOME;
    for (const n of this.state.nodes) {
      if (n.owner === side) total += n.income;
    }
    if (this.factionFor(side) === 'persia') total *= 1.1;
    return total;
  }

  private selectedAlive(): Unit[] {
    const s = this.state;
    return s.selection
      .map((id) => this.getUnit(id))
      .filter((u): u is Unit => !!u && u.side === 'player' && u.hp > 0);
  }

  // ---------- Player commands ----------

  setSelection(ids: string[]): void {
    this.state.selection = ids.filter((id) => {
      const u = this.getUnit(id);
      return !!u && u.side === 'player' && u.hp > 0;
    });
  }

  toggleSelection(id: string, additive: boolean): void {
    const u = this.getUnit(id);
    if (!u || u.side !== 'player' || u.hp <= 0) return;
    if (!additive) {
      this.state.selection = [id];
      return;
    }
    if (this.state.selection.includes(id)) {
      this.state.selection = this.state.selection.filter((x) => x !== id);
    } else {
      this.state.selection = [...this.state.selection, id];
    }
  }

  selectAll(): void {
    this.state.selection = this.state.units
      .filter((u) => u.side === 'player' && u.hp > 0)
      .map((u) => u.id);
  }

  clearSelection(): void {
    this.state.selection = [];
  }

  train(type: UnitType): boolean {
    const check = this.canTrain(type);
    if (!check.ok) return false;
    const s = this.state;
    s.gold -= UNIT_DEFS[type].cost;
    s.production.player[type] = trainTimeFor(this.factionFor('player'), type);
    return true;
  }

  canTrain(type: UnitType): TrainCheck {
    const s = this.state;
    if (s.status !== 'playing') return { ok: false, reason: 'Harekât bitti' };
    if (s.paused) return { ok: false, reason: 'Cephe duraklatıldı' };
    if (s.production.player[type] > 0) return { ok: false, reason: 'Eğitim sürüyor' };
    const alive = s.units.filter((u) => u.side === 'player' && u.hp > 0).length;
    const queued = UNIT_TYPES.filter((t) => s.production.player[t] > 0).length;
    if (alive + queued >= UNIT_CAP) return { ok: false, reason: 'Birlik sınırı dolu' };
    if (s.gold < UNIT_DEFS[type].cost) return { ok: false, reason: 'Altın yetersiz' };
    return { ok: true };
  }

  issueMove(x: number, y: number): boolean {
    const selected = this.selectedAlive();
    if (!selected.length) return false;
    const n = selected.length;
    const radius = n === 1 ? 0 : 20 * Math.sqrt(n);
    selected.forEach((u, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
      const tx = clamp(x + Math.cos(a) * radius, 26, 1174);
      const ty = clamp(y + Math.sin(a) * radius, 28, 692);
      u.order = { kind: 'move', x: tx, y: ty };
      u.focusId = null;
      u.goalNodeId = null;
    });
    this.addEffect('ping', x, y, { side: 'player', life: 0.7 });
    return true;
  }

  issueMoveToNode(nodeId: string): boolean {
    const node = this.nodeById(nodeId);
    const selected = this.selectedAlive();
    if (!node || !selected.length) return false;
    const n = selected.length;
    const baseR = node.type === 'hq' ? 44 : 36;
    const radius = n <= 1 ? baseR : Math.min(node.type === 'hq' ? 72 : 64, 18 * Math.sqrt(n) + 16);
    selected.forEach((u, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / n;
      const tx = clamp(node.x + Math.cos(a) * radius, 26, 1174);
      const ty = clamp(node.y + Math.sin(a) * radius, 28, 692);
      u.order = { kind: 'move', x: tx, y: ty };
      u.focusId = null;
      u.goalNodeId = null;
    });
    this.addEffect('ping', node.x, node.y, { side: 'player', life: 0.7 });
    return true;
  }

  issueAttack(targetId: string): boolean {
    const target = this.getUnit(targetId);
    const selected = this.selectedAlive();
    if (!target || target.side !== 'enemy' || target.hp <= 0 || !selected.length) return false;
    for (const u of selected) {
      u.goalNodeId = null;
      if (u.type === 'healer') {
        const dx = u.x - target.x;
        const dy = u.y - target.y;
        const d = Math.hypot(dx, dy) || 1;
        const tx = clamp(target.x + (dx / d) * 86, 26, 1174);
        const ty = clamp(target.y + (dy / d) * 86, 28, 692);
        u.order = { kind: 'move', x: tx, y: ty };
        u.focusId = null;
      } else {
        u.order = { kind: 'attack', targetId: target.id };
        u.focusId = target.id;
      }
    }
    this.addEffect('attackPing', target.x, target.y, { side: 'player', life: 0.65 });
    return true;
  }

  setSpeed(speed: 1 | 2 | 4): void {
    this.state.speed = speed;
  }

  cycleSpeed(): void {
    const cur = this.state.speed;
    this.state.speed = cur === 1 ? 2 : cur === 2 ? 4 : 1;
  }

  setPaused(paused: boolean): void {
    if (this.state.status !== 'playing') return;
    this.state.paused = paused;
  }

  // ---------- Simulation ----------

  step(realDt: number): void {
    const s = this.state;
    if (s.status !== 'playing' || s.paused) return;
    const dt = Math.min(Math.max(realDt, 0.001), 0.05);
    for (let i = 0; i < s.speed; i++) {
      if (s.status !== 'playing') break;
      this.substep(dt);
    }
  }

  private substep(dt: number): void {
    const s = this.state;
    s.time += dt;
    s.elapsed += dt;

    s.income = this.incomeFor('player');
    s.enemyIncome = this.incomeFor('enemy');
    s.gold += s.income * dt;
    s.enemyGold += s.enemyIncome * dt;

    this.updateProduction(dt);
    this.aiThink(dt);

    const snapshot = [...s.units];
    for (const u of snapshot) {
      if (u.hp > 0) this.stepUnit(u, dt);
    }
    this.separate(dt);
    this.cleanupDead();
    this.updateNodes(dt);
    this.pruneEffects();

    s.income = this.incomeFor('player');
    s.enemyIncome = this.incomeFor('enemy');
  }

  private updateProduction(dt: number): void {
    const s = this.state;
    for (const side of ['player', 'enemy'] as Side[]) {
      const prod = s.production[side];
      for (const type of UNIT_TYPES) {
        if (prod[type] <= 0) continue;
        prod[type] = Math.max(0, prod[type] - dt);
        if (prod[type] > 0) continue;
        const count = s.units.filter((u) => u.side === side && u.hp > 0).length;
        if (count >= UNIT_CAP) {
          prod[type] = 0.2;
          continue;
        }
        const unit = this.spawnFromHq(side, type);
        if (unit) {
          this.addEffect('spawn', unit.x, unit.y, { side, life: 0.55 });
          if (side === 'player') {
            s.stats.trained++;
            this.addFeed(`Takviye cepheye ulaştı: ${UNIT_META[type].name}.`, 'info');
          }
        } else {
          prod[type] = 0.3;
        }
      }
    }
  }

  private spawnFromHq(side: Side, type: UnitType): Unit | null {
    const s = this.state;
    const hq = s.nodes.find((n) => n.type === 'hq' && n.owner === side);
    if (!hq) return null;
    const foeHq = s.nodes.find((n) => n.type === 'hq' && n.owner !== side);
    const angleBase = foeHq ? Math.atan2(foeHq.y - hq.y, foeHq.x - hq.x) : -Math.PI / 2;
    const turns = [0, 0.6, -0.6, 1.15, -1.15, 1.75, -1.75];
    for (const r of [104, 122, 140]) {
      for (const a of turns) {
        const x = clamp(hq.x + Math.cos(angleBase + a) * r, 28, 1172);
        const y = clamp(hq.y + Math.sin(angleBase + a) * r, 28, 692);
        if (x < 20 || x > 1180 || y < 20 || y > 700) continue;
        const crowded = s.units.some(
          (u) => u.hp > 0 && u.side === side && dist(u.x, u.y, x, y) < 27,
        );
        if (!crowded) return this.createUnit(side, type, x, y);
      }
    }
    const x = clamp(hq.x + rand(-70, 70), 28, 1172);
    const y = clamp(hq.y + 90, 28, 692);
    return this.createUnit(side, type, x, y);
  }

  // ---------- AI ----------

  private aiThink(dt: number): void {
    const s = this.state;
    s.aiThinkTimer -= dt;
    if (s.aiThinkTimer > 0) return;
    s.aiThinkTimer = 0.4;

    this.aiProduce();

    const enemyUnits = s.units.filter((u) => u.side === 'enemy' && u.hp > 0);
    const hq = s.nodes.find((n) => n.type === 'hq' && n.owner === 'enemy');
    const threat = !!hq && hq.progressSide === 'player' && hq.progress > 0;
    const ownedNonHq = s.nodes.filter((n) => n.owner === 'enemy' && n.type !== 'hq').length;

    for (const u of enemyUnits) {
      if (u.type === 'healer') continue;

      // Enemy HQ is being captured: nearby units and a few reserves rush back.
      if (threat && hq) {
        const dHq = dist(u.x, u.y, hq.x, hq.y);
        const defenders = enemyUnits.filter((e) => e.goalNodeId === hq.id).length;
        const alreadyDefending = u.goalNodeId === hq.id;
        const shouldDefend = alreadyDefending || dHq < 370 || defenders < 3;
        if (shouldDefend) {
          const p = this.goalPoint(hq, u);
          if (!alreadyDefending || (u.order.kind === 'idle' && dist(u.x, u.y, p.x, p.y) > 34)) {
            u.goalNodeId = hq.id;
            u.order = { kind: 'move', x: p.x, y: p.y };
            u.focusId = null;
          }
          continue;
        }
      }

      // Continue a live attack order.
      if (u.order.kind === 'attack') {
        const t = this.getUnit(u.order.targetId);
        if (t && t.hp > 0 && dist(u.x, u.y, t.x, t.y) <= 340) continue;
        u.order = { kind: 'idle' };
        u.goalNodeId = null;
      }

      // Already fighting due to auto-focus: do not disturb.
      if (u.focusId) {
        const f = this.getUnit(u.focusId);
        if (f && f.hp > 0 && dist(u.x, u.y, f.x, f.y) <= 165) continue;
        u.focusId = null;
      }

      // Pressure nearby player units.
      const near = this.nearestUnit(u, 'player', 138);
      if (near) {
        const goal = this.nodeById(u.goalNodeId);
        u.order = { kind: 'attack', targetId: near.id };
        u.focusId = near.id;
        if (!goal || goal.owner === 'enemy') u.goalNodeId = null;
        continue;
      }

      const currentNode = this.nodeById(u.goalNodeId);
      const nodeValid = !!currentNode && currentNode.owner !== 'enemy';
      const p = nodeValid && currentNode ? this.goalPoint(currentNode, u) : null;
      if (nodeValid && p) {
        const atGoal = dist(u.x, u.y, p.x, p.y) < 62;
        if (u.order.kind === 'move') continue;
        if (u.order.kind === 'idle' && atGoal) continue;
      }

      const next = this.chooseEnemyGoal(u, enemyUnits, ownedNonHq);
      if (next) {
        const target = this.goalPoint(next, u);
        u.goalNodeId = next.id;
        u.order = { kind: 'move', x: target.x, y: target.y };
        u.focusId = null;
      }
    }
  }

  private aiProduce(): void {
    const s = this.state;
    if (s.units.filter((u) => u.side === 'enemy' && u.hp > 0).length >= UNIT_CAP) return;
    const faction = this.factionFor('enemy');
    const counts: Record<UnitType, number> = {
      infantry: 0,
      cavalry: 0,
      healer: 0,
    };
    for (const type of UNIT_TYPES) {
      counts[type] = s.units.filter((u) => u.side === 'enemy' && u.type === type && u.hp > 0).length;
      if (s.production.enemy[type] > 0) counts[type]++;
    }
    const total = counts.infantry + counts.cavalry + counts.healer;
    if (total >= UNIT_CAP) return;
    if (s.units.filter((u) => u.side === 'enemy' && u.hp > 0).length >= UNIT_CAP) return;

    const combat = counts.infantry + counts.cavalry;
    const options: UnitType[] = [];
    if (counts.healer < 2 && combat >= 3) options.push('healer');
    if (counts.cavalry < 2) options.push('cavalry');
    if (counts.infantry < 6) options.push('infantry');
    options.push('infantry');

    const queuedAny = UNIT_TYPES.some((t) => s.production.enemy[t] > 0);
    for (const type of options) {
      const cost = UNIT_DEFS[type].cost;
      if (s.production.enemy[type] > 0) continue;
      if (s.enemyGold < cost) continue;
      // Keep a small reserve early so the AI does not go totally broke.
      if (!queuedAny && s.enemyGold - cost < 18 && combat < 3) continue;
      s.enemyGold -= cost;
      s.production.enemy[type] = trainTimeFor(faction, type) * 1.08;
      return;
    }
  }

  private goalPoint(node: GameNode, u: Unit): { x: number; y: number } {
    const h = hashStr(`${u.id}:${node.id}`);
    const angle = ((h % 360) * Math.PI) / 180;
    const radius = node.type === 'hq' ? 64 : 50;
    return {
      x: clamp(node.x + Math.cos(angle) * radius, 28, 1172),
      y: clamp(node.y + Math.sin(angle) * radius, 28, 692),
    };
  }

  private chooseEnemyGoal(u: Unit, enemyUnits: Unit[], ownedNonHq: number): GameNode | null {
    const s = this.state;
    const assignments = new Map<string, number>();
    for (const e of enemyUnits) {
      if (e.id === u.id || !e.goalNodeId) continue;
      assignments.set(e.goalNodeId, (assignments.get(e.goalNodeId) ?? 0) + 1);
    }
    let best: GameNode | null = null;
    let bestScore = Infinity;
    for (const node of s.nodes) {
      if (node.owner === 'enemy') continue;
      let score = Math.hypot(node.x - u.x, node.y - u.y);
      if (node.owner === 'neutral') score -= 115;
      if (node.type !== 'hq') score -= 38;
      if (node.type === 'hospital' || node.type === 'supply') score -= 12;
      if (node.type === 'hq') {
        if (ownedNonHq < 4) score += 720;
        else score -= 10;
      }
      score += (assignments.get(node.id) ?? 0) * 72;
      if (score < bestScore) {
        bestScore = score;
        best = node;
      }
    }
    return best;
  }

  private nearestUnit(from: Unit, side: Side, maxDist: number): Unit | null {
    let best: Unit | null = null;
    let bd = maxDist;
    for (const u of this.state.units) {
      if (u.side !== side || u.hp <= 0) continue;
      const d = dist(from.x, from.y, u.x, u.y);
      if (d < bd) {
        bd = d;
        best = u;
      }
    }
    return best;
  }

  // ---------- Unit behaviour ----------

  private stepUnit(u: Unit, dt: number): void {
    u.attackCd = Math.max(0, u.attackCd - dt);
    u.healCd = Math.max(0, u.healCd - dt);
    u.hitFlash = Math.max(0, u.hitFlash - dt);

    if (u.type === 'healer') {
      this.stepHealer(u, dt);
      return;
    }

    const faction = u.faction;
    const speed = speedFor(faction, u.type);
    const range = rangeFor(faction, u.type);
    let target: Unit | null = null;

    if (u.order.kind === 'attack') {
      const t = this.getUnit(u.order.targetId);
      if (!t || t.hp <= 0) {
        u.anchorX = u.x;
        u.anchorY = u.y;
        u.order = { kind: 'idle' };
        u.goalNodeId = null;
        u.focusId = null;
      } else {
        target = t;
        u.focusId = t.id;
      }
    } else {
      let focus = u.focusId ? this.getUnit(u.focusId) ?? null : null;
      const leash = u.order.kind === 'move' ? 88 : 136;
      if (focus && (focus.hp <= 0 || dist(u.x, u.y, focus.x, focus.y) > leash + 26)) {
        focus = null;
        u.focusId = null;
      }
      if (!focus) {
        let best: Unit | null = null;
        let bd = leash;
        for (const e of this.state.units) {
          if (e.side === u.side || e.hp <= 0) continue;
          const d = dist(u.x, u.y, e.x, e.y);
          if (d < bd) {
            bd = d;
            best = e;
          }
        }
        if (best) {
          focus = best;
          u.focusId = best.id;
        }
      }
      target = focus;
    }

    if (target) {
      const dx = target.x - u.x;
      const dy = target.y - u.y;
      const d = Math.hypot(dx, dy) || 1;
      u.facing = dx >= 0 ? 1 : -1;
      if (d > range * 0.82) {
        const step = Math.min(speed * dt, Math.max(0, d - range * 0.72));
        u.x += (dx / d) * step;
        u.y += (dy / d) * step;
        u.state = 'moving';
      } else {
        u.state = 'fighting';
        if (u.attackCd <= 0) {
          u.attackCd = UNIT_DEFS[u.type].interval;
          const dmg = attackFor(faction, u.type) * rand(0.9, 1.1);
          target.hp -= dmg;
          target.hitFlash = 0.18;
          target.lastHitBy = u.side;
          this.addEffect('tracer', u.x, u.y, {
            x2: target.x,
            y2: target.y,
            side: u.side,
            life: 0.2,
          });
          this.addEffect('hit', target.x, target.y, { side: u.side, life: 0.22 });
        }
      }
      return;
    }

    u.focusId = null;

    if (u.order.kind === 'move') {
      const tx = u.order.x ?? u.x;
      const ty = u.order.y ?? u.y;
      const dx = tx - u.x;
      const dy = ty - u.y;
      const d = Math.hypot(dx, dy);
      if (d < 2.5) {
        u.x = tx;
        u.y = ty;
        u.anchorX = tx;
        u.anchorY = ty;
        u.order = { kind: 'idle' };
        u.state = 'idle';
      } else {
        const step = Math.min(speed * dt, d);
        u.x += (dx / d) * step;
        u.y += (dy / d) * step;
        u.facing = dx >= 0 ? 1 : -1;
        u.state = 'moving';
      }
      return;
    }

    // Idle: return to anchor if a short fight pulled the unit away.
    const adx = u.anchorX - u.x;
    const ady = u.anchorY - u.y;
    const ad = Math.hypot(adx, ady);
    if (ad > 46) {
      const step = Math.min(speed * dt, ad);
      u.x += (adx / ad) * step;
      u.y += (ady / ad) * step;
      u.facing = adx >= 0 ? 1 : -1;
      u.state = 'moving';
      return;
    }

    const capturing = this.state.nodes.some(
      (node) =>
        node.owner !== u.side && dist(u.x, u.y, node.x, node.y) <= node.radius && !this.enemyNear(u, 70),
    );
    u.state = capturing ? 'capturing' : 'idle';
  }

  private enemyNear(u: Unit, range: number): boolean {
    for (const e of this.state.units) {
      if (e.side !== u.side && e.hp > 0 && dist(u.x, u.y, e.x, e.y) <= range) return true;
    }
    return false;
  }

  private stepHealer(u: Unit, dt: number): void {
    const s = this.state;
    const speed = speedFor(u.faction, u.type);
    let moving = false;

    if (u.order.kind === 'move') {
      const tx = u.order.x ?? u.x;
      const ty = u.order.y ?? u.y;
      const dx = tx - u.x;
      const dy = ty - u.y;
      const d = Math.hypot(dx, dy);
      if (d < 2.5) {
        u.x = tx;
        u.y = ty;
        u.anchorX = tx;
        u.anchorY = ty;
        u.order = { kind: 'idle' };
        u.focusId = null;
        u.attackCd = 5; // respect the manual reposition for a few seconds
        u.state = 'idle';
      } else {
        const step = Math.min(speed * dt, d);
        u.x += (dx / d) * step;
        u.y += (dy / d) * step;
        u.facing = dx >= 0 ? 1 : -1;
        u.state = 'moving';
        moving = true;
      }
    } else {
      // Manual attack orders are converted to moves by issueAttack; clear stragglers.
      if (u.order.kind === 'attack') u.order = { kind: 'idle' };

      if (u.attackCd > 0) {
        // Holding a manual position: do not drift toward allies yet.
      } else {
        const ally = this.pickHealerAlly(u);
        if (ally) {
          const dx = ally.x - u.x;
          const dy = ally.y - u.y;
          const d = Math.hypot(dx, dy) || 1;
          const desired = u.type === 'healer' && ally.type === 'healer' ? 52 : 66;
          if (d > desired + 18) {
            const step = Math.min(speed * dt, d - desired);
            u.x += (dx / d) * step;
            u.y += (dy / d) * step;
            u.facing = dx >= 0 ? 1 : -1;
            u.state = 'moving';
            moving = true;
          } else if (d < 30) {
            const step = Math.min(speed * dt * 0.6, 30 - d);
            u.x -= (dx / d) * step;
            u.y -= (dy / d) * step;
            u.state = 'moving';
            moving = true;
          } else {
            u.state = 'idle';
          }
          u.anchorX = u.x;
          u.anchorY = u.y;
        } else {
          const ad = dist(u.x, u.y, u.anchorX, u.anchorY);
          if (ad > 30) {
            const step = Math.min(speed * dt, ad);
            u.x += ((u.anchorX - u.x) / ad) * step;
            u.y += ((u.anchorY - u.y) / ad) * step;
            u.state = 'moving';
            moving = true;
          } else {
            u.state = 'idle';
          }
        }
      }
    }

    // Healing pulse can happen even while moving.
    if (u.healCd <= 0) {
      let best: Unit | null = null;
      let bestRatio = 0.985;
      for (const a of s.units) {
        if (a.side !== u.side || a.hp <= 0 || a.hp >= a.maxHp) continue;
        const d = dist(u.x, u.y, a.x, a.y);
        if (d > UNIT_DEFS.healer.healRange) continue;
        const ratio = a.hp / a.maxHp;
        if (ratio < bestRatio) {
          bestRatio = ratio;
          best = a;
        }
      }
      if (best) {
        const before = best.hp;
        const amount = healFor(u.faction) * rand(0.95, 1.05);
        best.hp = Math.min(best.maxHp, best.hp + amount);
        const healed = best.hp - before;
        if (u.side === 'player') s.stats.healed += healed;
        else s.enemyStats.healed += healed;
        u.healCd = UNIT_DEFS.healer.interval;
        u.facing = best.x >= u.x ? 1 : -1;
        if (!moving) u.state = 'healing';
        this.addEffect('heal', best.x, best.y, { side: 'heal', life: 0.5 });
        this.addEffect('tracer', u.x, u.y, {
          x2: best.x,
          y2: best.y,
          side: 'heal',
          life: 0.28,
        });
      }
    }
  }

  private pickHealerAlly(u: Unit): Unit | null {
    const s = this.state;
    const allies = s.units.filter((a) => a.side === u.side && a.hp > 0 && a.id !== u.id);
    if (!allies.length) return null;

    if (u.focusId) {
      const held = allies.find((a) => a.id === u.focusId);
      if (held && dist(u.x, u.y, held.x, held.y) < 420) return held;
      u.focusId = null;
    }

    const inReach = allies.filter((a) => dist(u.x, u.y, a.x, a.y) < 420);
    const pool = inReach.length ? inReach : allies;

    const hurt = pool
      .filter((a) => a.hp / a.maxHp < 0.93)
      .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);
    if (hurt.length) {
      u.focusId = hurt[0].id;
      return hurt[0];
    }

    const fighters = pool
      .filter((a) => a.type !== 'healer')
      .sort((a, b) => dist(u.x, u.y, a.x, a.y) - dist(u.x, u.y, b.x, b.y));
    if (fighters.length) {
      u.focusId = fighters[0].id;
      return fighters[0];
    }

    const nearest = [...pool].sort(
      (a, b) => dist(u.x, u.y, a.x, a.y) - dist(u.x, u.y, b.x, b.y),
    )[0];
    u.focusId = nearest.id;
    return nearest;
  }

  private separate(dt: number): void {
    const units = this.state.units;
    const factor = Math.min(1, dt * 10);
    for (let i = 0; i < units.length; i++) {
      const a = units[i];
      if (a.hp <= 0) continue;
      for (let j = i + 1; j < units.length; j++) {
        const b = units[j];
        if (b.hp <= 0 || b.side !== a.side) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        const minDist = 44;
        if (d >= minDist) continue;
        if (d < 0.01) {
          d = 0.01;
        }
        const push = ((minDist - d) / 2) * factor;
        const nx = dx / d || (Math.random() - 0.5);
        const ny = dy / d || (Math.random() - 0.5);
        a.x -= nx * push;
        a.y -= ny * push;
        b.x += nx * push;
        b.y += ny * push;
      }
    }
    for (const u of units) {
      u.x = clamp(u.x, 24, 1176);
      u.y = clamp(u.y, 24, 696);
    }
  }

  private cleanupDead(): void {
    const s = this.state;
    const dead = s.units.filter((u) => u.hp <= 0);
    if (!dead.length) return;
    for (const d of dead) {
      const killer: Side = d.lastHitBy ?? (d.side === 'player' ? 'enemy' : 'player');
      if (killer === 'player') {
        s.stats.kills++;
        s.enemyStats.losses++;
      } else {
        s.enemyStats.kills++;
        s.stats.losses++;
      }
      this.addEffect('death', d.x, d.y, { side: d.side, life: 0.55 });
    }
    s.units = s.units.filter((u) => u.hp > 0);
    if (s.selection.length) {
      const alive = new Set(s.units.map((u) => u.id));
      s.selection = s.selection.filter((id) => alive.has(id));
    }
  }

  // ---------- Capture points ----------

  private updateNodes(dt: number): void {
    const s = this.state;
    for (const node of s.nodes) {
      let pRate = 0;
      let eRate = 0;
      let pCount = 0;
      let eCount = 0;
      for (const u of s.units) {
        if (u.hp <= 0 || u.type === 'healer') continue;
        if (dist(u.x, u.y, node.x, node.y) > node.radius) continue;
        if (u.side === 'player') {
          pRate += captureRateFor(u.faction, u.type);
          pCount++;
        } else {
          eRate += captureRateFor(u.faction, u.type);
          eCount++;
        }
      }
      node.contested = pCount > 0 && eCount > 0;

      if (pRate > 0 && eRate === 0) {
        this.applyCapturePressure(node, 'player', pRate, dt);
      } else if (eRate > 0 && pRate === 0) {
        this.applyCapturePressure(node, 'enemy', eRate, dt);
      } else if (!node.contested) {
        if (node.progress > 0) {
          node.progress = Math.max(0, node.progress - CAPTURE_DECAY * dt);
          if (node.progress === 0) node.progressSide = null;
        }
      }

      if (node.pulse > 0) node.pulse = Math.max(0, node.pulse - dt);
      if (s.status !== 'playing') break;
    }

    if (s.status !== 'playing') return;

    // Field hospitals heal nearby friendly units.
    for (const node of s.nodes) {
      if (node.type !== 'hospital' || node.owner === 'neutral') continue;
      const owner = node.owner;
      for (const u of s.units) {
        if (u.side !== owner || u.hp <= 0 || u.hp >= u.maxHp) continue;
        if (dist(u.x, u.y, node.x, node.y) <= HOSPITAL_RADIUS) {
          u.hp = Math.min(u.maxHp, u.hp + HOSPITAL_HEAL * dt);
        }
      }
    }
  }

  private applyCapturePressure(node: GameNode, side: Side, rate: number, dt: number): void {
    if (node.owner === side) {
      if (node.progress > 0) {
        node.progress = Math.max(0, node.progress - CAPTURE_DECAY * dt);
        if (node.progress === 0) node.progressSide = null;
      }
      return;
    }
    if (node.progressSide !== side) {
      node.progress = 0;
      node.progressSide = side;
    }
    const mult = node.type === 'hq' ? CAPTURE_HQ_MULT : 1;
    node.progress += rate * mult * dt;
    if (node.progress >= 100) {
      node.progress = 100;
      this.captureNode(node, side);
    }
  }

  private captureNode(node: GameNode, side: Side): void {
    const s = this.state;
    const wasType = node.type;
    node.owner = side;
    node.progress = 0;
    node.progressSide = null;
    node.contested = false;
    node.pulse = 1;

    const stats = side === 'player' ? s.stats : s.enemyStats;
    stats.captured++;
    if (side === 'player') s.gold += 20;
    else s.enemyGold += 20;
    this.addEffect('capture', node.x, node.y, { side, life: 0.95 });

    if (wasType === 'hq') {
      this.endGame(side);
      return;
    }
    if (side === 'player') {
      this.addFeed(`${node.name} ele geçirildi. +20 altın`, 'good');
    } else {
      this.addFeed(`${node.name} düşmanın eline geçti!`, 'bad');
    }
  }

  private endGame(winner: Side): void {
    const s = this.state;
    s.status = winner === 'player' ? 'won' : 'lost';
    s.paused = false;
    s.selection = [];
    if (winner === 'player') {
      this.addFeed('Düşman karargâhı düştü. Cephe senin!', 'good');
    } else {
      this.addFeed('Karargâhın düştü. Cephe kaybedildi.', 'bad');
    }
  }

  private pruneEffects(): void {
    const s = this.state;
    s.effects = s.effects.filter((e) => e.born + e.life >= s.time);
  }
}
