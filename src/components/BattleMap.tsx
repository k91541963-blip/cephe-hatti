import { memo, useRef } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react';
import { GameEngine } from '../game/engine';
import type { Effect, GameNode, GameState, NodeType, ParticleKind, Unit } from '../types';
import { UNIT_META } from '../data/factions';
import { TerrainLayer } from './TerrainLayer';
import { NodeIcon } from './NodeIcon';
import { UnitArt } from './UnitArt';

const NODE_TYPE_LABEL: Record<NodeType, string> = {
  hq: 'Karargâh',
  barracks: 'Kışla',
  supply: 'İkmal',
  depot: 'Depo',
  hospital: 'Saha Hastanesi',
};

const px = (x: number) => `${(x / 1200) * 100}%`;
const py = (y: number) => `${(y / 720) * 100}%`;

function ownerKey(state: GameState): string {
  return state.nodes
    .map((n) => (n.owner === 'player' ? 'p' : n.owner === 'enemy' ? 'e' : 'n'))
    .join('');
}

function WeatherLayer({ kind }: { kind: ParticleKind }) {
  if (!kind) return null;
  const count = kind === 'snow' ? 28 : kind === 'dust' ? 16 : 14;
  const flakes = Array.from({ length: count }, (_, i) => {
    const left = (i * 37 + 11) % 100;
    const top = (i * 53 + 7) % 100;
    const dur = (kind === 'snow' ? 9 : kind === 'dust' ? 11 : 8) + (i % 5) * 2;
    const delay = -((i * 1.37) % dur);
    const size = kind === 'snow' ? 2 + (i % 4) : kind === 'dust' ? 1.5 + (i % 3) * 0.6 : 4 + (i % 3) * 1.5;
    const drift = ((i % 7) - 3) * 14;
    const style = {
      left: `${left}%`,
      top: `${top}%`,
      animationDelay: `${delay}s`,
      animationDuration: `${dur}s`,
      '--flake': `${size}px`,
      '--drift': `${drift}px`,
    } as CSSProperties;
    return <i key={i} style={style} />;
  });
  return <div className={`weather weather-${kind}`} aria-hidden="true">{flakes}</div>;
}

interface FxProps {
  e: Effect;
  time: number;
}

function FxMarker({ e, time }: FxProps) {
  const p = Math.max(0, Math.min(1, (time - e.born) / e.life));
  const style: CSSProperties = { left: px(e.x), top: py(e.y) };
  const sideClass = `side-${e.side ?? 'player'}`;
  switch (e.kind) {
    case 'heal':
      return (
        <div
          className="fx fx-heal"
          style={{ ...style, opacity: 1 - p, transform: `translate(-50%, -50%) scale(${0.7 + p * 0.65})` }}
        >
          <span>+</span>
        </div>
      );
    case 'hit':
      return (
        <div
          className={`fx fx-hit ${sideClass}`}
          style={{ ...style, opacity: Math.min(1, (1 - p) * 1.5), transform: `translate(-50%, -50%) scale(${0.65 + p * 0.8})` }}
        />
      );
    case 'ping':
      return (
        <div
          className={`fx fx-ping ${sideClass}`}
          style={{ ...style, opacity: 1 - p, transform: `translate(-50%, -50%) scale(${0.65 + p * 1.05})` }}
        />
      );
    case 'attackPing':
      return (
        <div
          className={`fx fx-attack ${sideClass}`}
          style={{ ...style, opacity: 1 - p * 0.7, transform: `translate(-50%, -50%) scale(${0.8 + p * 0.55})` }}
        />
      );
    case 'spawn':
      return (
        <div
          className={`fx fx-spawn ${sideClass}`}
          style={{ ...style, opacity: 1 - p, transform: `translate(-50%, -50%) scale(${0.35 + p * 1.45})` }}
        />
      );
    case 'capture':
      return (
        <div
          className={`fx fx-capture ${sideClass}`}
          style={{ ...style, opacity: 1 - p * 0.85, transform: `translate(-50%, -50%) scale(${0.45 + p * 1.05})` }}
        />
      );
    case 'death':
      return (
        <div
          className={`fx fx-death ${sideClass}`}
          style={{ ...style, opacity: 1 - p * 0.8, transform: `translate(-50%, -50%) scale(${0.8 + p * 0.55})` }}
        />
      );
    default:
      return null;
  }
}

function NodeView({
  node,
  engine,
}: {
  node: GameNode;
  engine: GameEngine;
}) {
  const C = 2 * Math.PI * 35;
  const label = NODE_TYPE_LABEL[node.type];
  const active = node.progress > 0;
  return (
    <div className="node" style={{ left: px(node.x), top: py(node.y) }}>
      <button
        type="button"
        className={[
          'node-button',
          `node-${node.owner}`,
          `node-type-${node.type}`,
          node.contested ? 'is-contested' : '',
          node.pulse > 0 ? 'is-pulsing' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label={`${node.name}, ${label}, ${node.owner === 'player' ? 'senin' : node.owner === 'enemy' ? 'düşmanın' : 'tarafsız'}`}
        title={`${node.name} · ${label} · +${node.income} altın/sn`}
        onClick={(e) => {
          e.stopPropagation();
          if (engine.state.status !== 'playing') return;
          if (engine.state.selection.length) engine.issueMoveToNode(node.id);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (engine.state.status === 'playing' && engine.state.selection.length) {
            engine.issueMoveToNode(node.id);
          }
        }}
      >
        {active && (
          <svg className="node-progress" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="35" className="node-progress-track" />
            <circle
              cx="40"
              cy="40"
              r="35"
              className={`node-progress-value side-${node.progressSide ?? 'player'}`}
              strokeDasharray={C}
              strokeDashoffset={C * (1 - node.progress / 100)}
            />
          </svg>
        )}
        <span className="node-disc">
          <NodeIcon type={node.type} size={node.type === 'hq' ? 31 : 27} />
        </span>
        {node.contested && <span className="node-contested">ÇATIŞMA</span>}
      </button>
      <div className="node-label" aria-hidden="true">
        <span className="node-name">{node.name}</span>
        <span className="node-meta">
          {label} · +{node.income}/sn
        </span>
      </div>
    </div>
  );
}

function HpBar({ unit }: { unit: Unit }) {
  const p = Math.max(0, Math.min(1, unit.hp / unit.maxHp));
  const color = p > 0.55 ? '#5bd47a' : p > 0.28 ? '#efbd4c' : '#f06455';
  return (
    <span className="unit-hp" aria-hidden="true">
      <i style={{ width: `${Math.max(3, p * 100)}%`, background: color }} />
    </span>
  );
}

interface BattleMapProps {
  engine: GameEngine;
  state: GameState;
}

export function BattleMap({ engine, state }: BattleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mission = engine.mission;

  const toWorld = (clientX: number, clientY: number) => {
    const el = mapRef.current;
    if (!el) return { x: 600, y: 360 };
    const r = el.getBoundingClientRect();
    return {
      x: ((clientX - r.left) / r.width) * 1200,
      y: ((clientY - r.top) / r.height) * 720,
    };
  };

  const handleBackdropClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (state.status !== 'playing') return;
    if (!state.selection.length) return;
    const p = toWorld(e.clientX, e.clientY);
    engine.issueMove(p.x, p.y);
  };

  const handleBackdropContext = (e: ReactMouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (state.status !== 'playing') return;
    if (!state.selection.length) return;
    const p = toWorld(e.clientX, e.clientY);
    engine.issueMove(p.x, p.y);
  };

  const selection = new Set(state.selection);
  const playerUnits = state.units.filter((u) => u.side === 'player');
  const enemyUnits = state.units.filter((u) => u.side === 'enemy');
  const selectedUnits = state.units.filter((u) => selection.has(u.id));
  const tracers = state.effects.filter((e) => e.kind === 'tracer');
  const markers = state.effects.filter((e) => e.kind !== 'tracer');
  const targetOf = (id?: string | null) => state.units.find((u) => u.id === id);

  const renderToken = (u: Unit) => {
    const selected = selection.has(u.id);
    const hpPct = Math.round((u.hp / u.maxHp) * 100);
    return (
      <button
        key={u.id}
        type="button"
        className={[
          'unit-token',
          `side-${u.side}`,
          `type-${u.type}`,
          `state-${u.state}`,
          selected ? 'is-selected' : '',
          u.hitFlash > 0 ? 'is-hit' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          left: px(u.x),
          top: py(u.y),
          zIndex: selected ? 32 : u.side === 'enemy' ? 22 : 20,
        }}
        aria-label={
          u.side === 'player'
            ? `Senin ${UNIT_META[u.type].name} birliğin, can ${Math.ceil(u.hp)} / ${u.maxHp}`
            : `Düşman ${UNIT_META[u.type].name} birliği, can ${Math.ceil(u.hp)} / ${u.maxHp}`
        }
        aria-pressed={u.side === 'player' ? selected : undefined}
        title={`${UNIT_META[u.type].name} · ${Math.ceil(u.hp)}/${u.maxHp}`}
        onClick={(e) => {
          e.stopPropagation();
          if (state.status !== 'playing') return;
          if (u.side === 'player') {
            if (e.shiftKey || e.ctrlKey || e.metaKey) {
              engine.toggleSelection(u.id, true);
            } else if (!(state.selection.length === 1 && state.selection[0] === u.id)) {
              engine.toggleSelection(u.id, false);
            }
          } else if (state.selection.length) {
            engine.issueAttack(u.id);
          }
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          if (u.side !== 'player' || state.status !== 'playing') return;
          const ids = state.units
            .filter((x) => x.side === 'player' && x.type === u.type && x.hp > 0)
            .map((x) => x.id);
          engine.setSelection(ids);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (state.status !== 'playing' || !state.selection.length) return;
          if (u.side === 'enemy') engine.issueAttack(u.id);
        }}
      >
        <UnitArt faction={u.faction} era={u.era} type={u.type} size={64} className="token-art" />
        <HpBar unit={u} />
        {selected && <span className="token-order" aria-hidden="true" />}
      </button>
    );
  };

  return (
    <div
      ref={mapRef}
      className={`battle-map${state.selection.length ? ' has-selection' : ''}`}
      data-theme={mission.map.theme.key}
      onClick={handleBackdropClick}
      onContextMenu={handleBackdropContext}
    >
      <TerrainLayer mission={mission} ownersKey={ownerKey(state)} />

      {/* order + tracer lines */}
      <svg
        className="tracer-svg"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {selectedUnits.map((u) => {
          let tx: number | undefined;
          let ty: number | undefined;
          if (u.order.kind === 'move') {
            tx = u.order.x;
            ty = u.order.y;
          } else if (u.order.kind === 'attack') {
            const target = targetOf(u.order.targetId);
            tx = target?.x;
            ty = target?.y;
          }
          if (tx === undefined || ty === undefined) return null;
          return (
            <line
              key={`ord-${u.id}`}
              x1={u.x}
              y1={u.y}
              x2={tx}
              y2={ty}
              className="order-line"
            />
          );
        })}
        {tracers.map((e) => {
          const p = Math.max(0, Math.min(1, (state.time - e.born) / e.life));
          const color = e.side === 'heal' ? '#8bf3bd' : e.side === 'player' ? '#a6d5ff' : '#ffad9b';
          return (
            <line
              key={`tr-${e.id}`}
              x1={e.x}
              y1={e.y}
              x2={e.x2 ?? e.x}
              y2={e.y2 ?? e.y}
              stroke={color}
              strokeWidth={e.side === 'heal' ? 2.6 : 2}
              strokeLinecap="round"
              opacity={Math.max(0, 1 - p)}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      {/* capture points */}
      {state.nodes.map((node) => (
        <NodeView key={node.id} node={node} engine={engine} />
      ))}

      {/* units */}
      {[...enemyUnits, ...playerUnits].map(renderToken)}

      {/* impact markers and rings */}
      <div className="fx-layer" aria-hidden="true">
        {markers.map((e) => (
          <FxMarker key={e.id} e={e} time={state.time} />
        ))}
      </div>

      <WeatherLayer kind={mission.map.theme.particles} />
      <div className="map-vignette" aria-hidden="true" />
    </div>
  );
}

export const BattleMapMemo = memo(BattleMap);
