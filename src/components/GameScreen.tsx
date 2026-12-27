import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  Clock,
  Coins,
  FastForward,
  Flag,
  HeartPulse,
  HelpCircle,
  Home,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Skull,
  Star,
  Swords,
  Target,
  Users,
  X,
} from 'lucide-react';
import {
  GameEngine,
  UNIT_CAP,
  UNIT_DEFS,
  UNIT_TYPES,
  formatTime,
  starsFor,
  trainTimeFor,
} from '../game/engine';
import { MISSIONS } from '../data/missions';
import { ERA_META, UNIT_META } from '../data/factions';
import type { Mission, NodeType, UnitType } from '../types';
import { BattleMap } from './BattleMap';
import { FactionEmblem } from './FactionEmblem';
import { NodeIcon } from './NodeIcon';
import { UnitArt } from './UnitArt';
import { HelpModal } from './HelpModal';

const NODE_TYPE_LABEL: Record<NodeType, string> = {
  hq: 'Karargâh',
  barracks: 'Kışla',
  supply: 'İkmal',
  depot: 'Depo',
  hospital: 'Saha Hastanesi',
};

interface GameScreenProps {
  mission: Mission;
  onComplete: (missionId: string, stars: number, time: number) => void;
  onExit: () => void;
  onNextMission: (missionId: string) => void;
}

export function GameScreen({ mission, onComplete, onExit, onNextMission }: GameScreenProps) {
  const engine = useMemo(() => new GameEngine(mission), [mission]);
  const [, forceRender] = useReducer((x: number) => x + 1, 0);
  const [showPause, setShowPause] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showObjectives, setShowObjectives] = useState(false);
  const [showNodes, setShowNodes] = useState(false);
  const [showMobileTip, setShowMobileTip] = useState(true);
  const [hint, setHint] = useState<string | null>(null);
  const hintTimer = useRef<number | undefined>(undefined);
  const recordedRef = useRef(false);

  const state = engine.state;
  const era = mission.era;
  const eraMeta = ERA_META[era];
  const nextMission = MISSIONS.find((m) => m.order === mission.order + 1);

  const showHint = useCallback((text: string) => {
    setHint(text);
    window.clearTimeout(hintTimer.current);
    hintTimer.current = window.setTimeout(() => setHint(null), 1900);
  }, []);

  useEffect(() => {
    return () => window.clearTimeout(hintTimer.current);
  }, []);

  // Main simulation loop. Re-renders at ~30 fps while the battle runs.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let lastStatus = engine.state.status;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const st = engine.state;
      if (st.status === 'playing' && !st.paused) {
        engine.step(dt);
        acc += dt;
        if (acc >= 1 / 30 || st.status !== lastStatus) {
          acc = 0;
          lastStatus = st.status;
          forceRender();
        }
      } else if (st.status !== lastStatus) {
        lastStatus = st.status;
        forceRender();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [engine]);

  // Save a victory once per attempt.
  useEffect(() => {
    if (engine.state.status === 'won' && !recordedRef.current) {
      recordedRef.current = true;
      onComplete(mission.id, starsFor(engine.state, mission), engine.state.elapsed);
    }
  }, [engine.state.status, engine, mission, onComplete]);

  const handleTrain = useCallback(
    (type: UnitType) => {
      const check = engine.canTrain(type);
      if (!check.ok) {
        showHint(check.reason ?? 'Şu an eğitim başlatılamaz.');
        return;
      }
      engine.train(type);
      forceRender();
    },
    [engine, showHint],
  );

  const handleSelectAll = useCallback(() => {
    engine.selectAll();
    forceRender();
  }, [engine]);

  const handleClearSelection = useCallback(() => {
    engine.clearSelection();
    forceRender();
  }, [engine]);

  const openPause = useCallback(() => {
    if (engine.state.status !== 'playing') return;
    engine.setPaused(true);
    setShowPause(true);
    setShowObjectives(false);
    setShowNodes(false);
    forceRender();
  }, [engine]);

  const resume = useCallback(() => {
    setShowPause(false);
    engine.setPaused(false);
    forceRender();
  }, [engine]);

  const openHelp = useCallback(() => {
    if (engine.state.status !== 'playing') return;
    engine.setPaused(true);
    setShowHelp(true);
    forceRender();
  }, [engine]);

  const closeHelp = useCallback(() => {
    setShowHelp(false);
    if (!showPause && engine.state.status === 'playing') {
      engine.setPaused(false);
    }
    forceRender();
  }, [engine, showPause]);

  const handleRestart = useCallback(() => {
    engine.restart();
    recordedRef.current = false;
    setShowPause(false);
    setShowHelp(false);
    setShowObjectives(false);
    setShowNodes(false);
    setHint(null);
    forceRender();
  }, [engine]);

  // Keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (showObjectives || showNodes) {
          setShowObjectives(false);
          setShowNodes(false);
          return;
        }
        if (showHelp) {
          setShowHelp(false);
          if (!showPause && engine.state.status === 'playing') engine.setPaused(false);
          forceRender();
          return;
        }
        if (showPause) {
          setShowPause(false);
          engine.setPaused(false);
          forceRender();
          return;
        }
        if (engine.state.status === 'playing') {
          engine.setPaused(true);
          setShowPause(true);
          setShowObjectives(false);
          setShowNodes(false);
          forceRender();
        }
        return;
      }
      if (showHelp || showPause) return;
      if (engine.state.status !== 'playing') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        engine.selectAll();
        forceRender();
        return;
      }
      const trainWith = (type: UnitType) => {
        const check = engine.canTrain(type);
        if (check.ok) {
          engine.train(type);
          forceRender();
        } else {
          showHint(check.reason ?? 'Şu an eğitim başlatılamaz.');
        }
      };
      if (e.code === 'KeyC') {
        engine.clearSelection();
        forceRender();
        return;
      }
      if (e.code === 'KeyQ' || e.code === 'Digit1') trainWith('infantry');
      else if (e.code === 'KeyW' || e.code === 'Digit2') trainWith('cavalry');
      else if (e.code === 'KeyE' || e.code === 'Digit3') trainWith('healer');
      else if (e.code === 'KeyF') {
        engine.cycleSpeed();
        forceRender();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [engine, showHelp, showPause, showHint, showObjectives, showNodes]);

  const playerCount = state.units.filter((u) => u.side === 'player').length;
  const enemyCount = state.units.filter((u) => u.side === 'enemy').length;
  const playerNodes = state.nodes.filter((n) => n.owner === 'player').length;
  const enemyNodes = state.nodes.filter((n) => n.owner === 'enemy').length;
  const bluePct = playerCount + enemyCount > 0 ? (playerCount / (playerCount + enemyCount)) * 100 : 50;

  const selectionSet = new Set(state.selection);
  const selectedUnits = state.units.filter((u) => selectionSet.has(u.id));
  const selectedCounts: Record<UnitType, number> = { infantry: 0, cavalry: 0, healer: 0 };
  for (const u of selectedUnits) selectedCounts[u.type]++;
  const avgHp = selectedUnits.length
    ? Math.round(
        (selectedUnits.reduce((sum, u) => sum + u.hp / u.maxHp, 0) / selectedUnits.length) * 100,
      )
    : 0;

  const stars = starsFor(state, mission);
  const ended = state.status !== 'playing';

  const handleNodeRow = (nodeId: string) => {
    if (!state.selection.length) {
      showHint('Önce bir birlik seç.');
      return;
    }
    engine.issueMoveToNode(nodeId);
    forceRender();
    if (window.innerWidth < 900) setShowNodes(false);
  };

  const unitCard = (type: UnitType) => {
    const meta = UNIT_META[type];
    const def = UNIT_DEFS[type];
    const rem = state.production.player[type];
    const training = rem > 0;
    const check = engine.canTrain(type);
    const pct = training
      ? Math.min(100, Math.max(0, (1 - rem / trainTimeFor(mission.playerFaction, type)) * 100))
      : 0;
    const unavailable = !check.ok && !training;
    const title = training
      ? `${meta.name} eğitiliyor…`
      : check.ok
        ? `${meta.name} eğit (${def.cost} altın)`
        : check.reason ?? '';
    return (
      <button
        key={type}
        type="button"
        className={[
          'unit-card',
          `unit-card-${type}`,
          training ? 'is-training' : '',
          unavailable ? 'is-unavailable' : '',
          state.gold < def.cost && !training ? 'is-poor' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-disabled={!check.ok}
        aria-label={`${meta.name} eğit, ${def.cost} altın`}
        title={title}
        onClick={() => handleTrain(type)}
      >
        <span className="unit-card-art">
          <UnitArt faction={mission.playerFaction} era={era} type={type} size={64} />
        </span>
        <span className="unit-card-info">
          <span className="unit-card-top">
            <strong>{meta.name}</strong>
            <kbd>{meta.hotkey}</kbd>
          </span>
          <span className="unit-card-sub">{meta.subtitles[era]}</span>
          <span className="unit-card-cost">
            <Coins size={13} />
            {def.cost}
            {training && <em>Eğitiliyor…</em>}
            {!training && unavailable && <em>{check.reason}</em>}
          </span>
        </span>
        {training && (
          <span className="unit-card-progress" aria-hidden="true">
            <i style={{ width: `${pct}%` }} />
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="game-screen">
      <BattleMap engine={engine} state={state} />

      {/* ---------- Top HUD ---------- */}
      <header className="hud-top">
        <div className="hud-left">
          <button type="button" className="icon-btn" onClick={openPause} aria-label="Duraklat" title="Duraklat (Esc)">
            <Pause size={19} />
          </button>
          <div className="mission-chip">
            <span className="mission-chip-era">
              {eraMeta.chapter} · {mission.dateLabel}
            </span>
            <strong>{mission.title}</strong>
            <span className="mission-chip-region">
              <MapPin size={12} /> {mission.region}
            </span>
          </div>
        </div>

        <div className="scoreboard" aria-label="Cephe gücü">
          <div className="score-side score-player" title={mission.playerFaction}>
            <FactionEmblem faction={mission.playerFaction} era={era} size={27} />
            <span className="score-count">
              {playerCount}
              <small>/{UNIT_CAP}</small>
            </span>
          </div>
          <div className="score-center">
            <div className="score-bar" aria-hidden="true">
              <span className="score-bar-blue" style={{ width: `${bluePct}%` }} />
              <span className="score-bar-red" style={{ width: `${100 - bluePct}%` }} />
            </div>
            <div className="score-nodes">
              <span><Flag size={11} /> {playerNodes}</span>
              <em>vs</em>
              <span>{enemyNodes} <Flag size={11} /></span>
            </div>
          </div>
          <div className="score-side score-enemy" title={mission.enemyFaction}>
            <span className="score-count">
              {enemyCount}
              <small>/{UNIT_CAP}</small>
            </span>
            <FactionEmblem faction={mission.enemyFaction} era={era} size={27} />
          </div>
        </div>

        <div className="hud-right">
          <div className="gold-chip" title="Altın: noktalardan kazanılır, birlik eğitmek için kullanılır.">
            <Coins size={15} />
            <strong>{Math.floor(state.gold)}</strong>
            <span>+{state.income.toFixed(1)}/sn</span>
          </div>
          <button
            type="button"
            className="speed-btn"
            onClick={() => {
              engine.cycleSpeed();
              forceRender();
            }}
            title="Oyun hızı (F)"
            aria-label={`Oyun hızı ${state.speed}x, değiştirmek için bas`}
          >
            <FastForward size={15} />
            {state.speed}x
          </button>
          <button
            type="button"
            className={`icon-btn${showObjectives ? ' is-active' : ''}`}
            onClick={() => {
              setShowObjectives((v) => !v);
              setShowNodes(false);
            }}
            aria-label="Görev paneli"
            aria-pressed={showObjectives}
            title="Görev paneli"
          >
            <Target size={18} />
          </button>
          <button
            type="button"
            className={`icon-btn${showNodes ? ' is-active' : ''}`}
            onClick={() => {
              setShowNodes((v) => !v);
              setShowObjectives(false);
            }}
            aria-label="Cephe paneli"
            aria-pressed={showNodes}
            title="Cephe paneli"
          >
            <Flag size={18} />
          </button>
          <button type="button" className="icon-btn" onClick={openHelp} aria-label="Nasıl oynanır?" title="Nasıl oynanır?">
            <HelpCircle size={19} />
          </button>
        </div>
      </header>

      {/* ---------- Feed ---------- */}
      <div className="feed-strip" aria-live="polite">
        {state.feed.slice(0, 2).map((item) => (
          <span key={item.id} className={`feed-item tone-${item.tone}`}>
            {item.text}
          </span>
        ))}
      </div>

      {/* ---------- Mobile coach tip ---------- */}
      {showMobileTip && !ended && (
        <div className="mobile-tip">
          <span>Birliğe dokun, sonra hedefe dokun. Tümünü Seç ile orduyu yönet.</span>
          <button type="button" onClick={() => setShowMobileTip(false)} aria-label="İpucunu kapat">
            <X size={15} />
          </button>
        </div>
      )}

      {/* ---------- Left panel: objectives ---------- */}
      <aside
        className={`hud-panel objectives-panel${showObjectives ? ' is-open' : ''}`}
        aria-hidden={!showObjectives}
      >
        <div className="panel-head">
          <span className="eyebrow">GÖREV</span>
          <button
            type="button"
            className="panel-close"
            onClick={() => setShowObjectives(false)}
            aria-label="Görev panelini kapat"
          >
            <X size={17} />
          </button>
        </div>
        <h2>{mission.title}</h2>
        <p className="panel-blurb">{mission.blurb}</p>

        <div className="objective-list">
          <div className="objective">
            <span className="obj-icon"><Target size={16} /></span>
            <div>
              <strong>Düşman karargâhını ele geçir</strong>
              <small>Birliklerini karargâha götür, savunmasını kır ve noktayı ele geçir.</small>
            </div>
          </div>
          <div className="objective">
            <span className="obj-icon"><Shield size={16} /></span>
            <div>
              <strong>Kendi karargâhını koru</strong>
              <small>Karargâhın düşerse cephe kaybedilir.</small>
            </div>
          </div>
        </div>

        <div className="panel-divider" />
        <div className="panel-section-title">Cephe notu</div>
        <p className="panel-note">
          {eraMeta.note} {mission.playerFaction === 'ottoman' && era === 'modern'
            ? 'Türk birlikleri Osmanlı mirasının modern yüzüdür.'
            : mission.playerFaction === 'persia' && era === 'modern'
              ? 'İran birlikleri Pers askerî geleneğinin modern yüzüdür.'
              : ''}
        </p>

        <div className="panel-divider" />
        <div className="panel-section-title">Hızlı komutlar</div>
        <div className="panel-controls">
          <div><span className="ctrl-dot" /> Birliğe tıkla, sonra hedefe tıkla</div>
          <div><span className="ctrl-dot" /> Boş alan: yürü · Düşman: saldır</div>
          <div><span className="ctrl-dot" /> Shift + tık: çoklu seçim · Çift tık: aynı tür</div>
          <div><span className="ctrl-dot" /> Sağ tık: hızlı yürü / saldır</div>
        </div>
      </aside>

      {/* ---------- Right panel: front status + selection ---------- */}
      <aside
        className={`hud-panel front-panel${showNodes ? ' is-open' : ''}`}
        aria-hidden={!showNodes}
      >
        <div className="panel-head">
          <span className="eyebrow">CEPHE DURUMU</span>
          <button
            type="button"
            className="panel-close"
            onClick={() => setShowNodes(false)}
            aria-label="Cephe panelini kapat"
          >
            <X size={17} />
          </button>
        </div>
        <div className="front-summary">
          <div className="front-sum front-player">
            <span className="front-dot" /> Senin noktaların <strong>{playerNodes}</strong>
          </div>
          <div className="front-sum front-enemy">
            <span className="front-dot" /> Düşman noktaları <strong>{enemyNodes}</strong>
          </div>
        </div>

        <div className="node-list">
          {state.nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              className={`node-row owner-${node.owner}${node.contested ? ' is-contested' : ''}`}
              onClick={() => handleNodeRow(node.id)}
              title={state.selection.length ? 'Seçili birlikleri bu noktaya gönder' : 'Önce bir birlik seç'}
            >
              <span className="node-row-icon"><NodeIcon type={node.type} size={18} /></span>
              <span className="node-row-text">
                <strong>{node.name}</strong>
                <small>
                  {NODE_TYPE_LABEL[node.type]} · +{node.income}/sn
                  {node.progress > 0 ? ` · %${Math.round(node.progress)}` : ''}
                </small>
              </span>
              <span className="node-row-state">
                {node.owner === 'player' ? 'Senin' : node.owner === 'enemy' ? 'Düşman' : 'Tarafsız'}
              </span>
            </button>
          ))}
        </div>

        <div className="panel-divider" />
        <div className="panel-section-title">Seçili birlikler</div>
        {selectedUnits.length ? (
          <div className="selection-summary">
            <div className="selection-big">
              <strong>{selectedUnits.length}</strong>
              <span>birlik seçili</span>
            </div>
            <div className="selection-chips">
              {UNIT_TYPES.filter((t) => selectedCounts[t] > 0).map((t) => (
                <span key={t} className={`sel-chip sel-${t}`}>
                  {UNIT_META[t].name} × {selectedCounts[t]}
                </span>
              ))}
            </div>
            <div className="selection-hp">
              <HeartPulse size={13} /> Ortalama can <strong>%{avgHp}</strong>
            </div>
            <p className="selection-tip">
              Şimdi haritada bir hedefe tıkla. Nokta üzerine tıklarsan birlikler oraya yerleşir.
            </p>
          </div>
        ) : (
          <p className="panel-empty">
            Henüz birlik seçilmedi. Birliğe tıkla veya alttaki <strong>Tümünü Seç</strong> düğmesini kullan.
          </p>
        )}
      </aside>

      {/* ---------- Bottom command bar ---------- */}
      <footer className="hud-bottom">
        <div className="command-bar">
          <div className="command-left">
            <button type="button" className="select-all-btn" onClick={handleSelectAll}>
              <Users size={16} />
              Tümünü Seç
              <kbd>Boşluk</kbd>
            </button>
            {selectedUnits.length > 0 && (
              <button
                type="button"
                className="clear-selection-btn"
                onClick={handleClearSelection}
                title="Seçimi bırak (C) — düşman birliğine saldırmak için önce seçimi bırak"
              >
                <X size={14} />
                Seçimi Bırak
              </button>
            )}
            <div className="selection-readout">
              {selectedUnits.length
                ? `${selectedUnits.length} birlik seçili · hedefe tıkla`
                : 'Komuta için bir birlik seç'}
            </div>
          </div>
          <div className="unit-palette" role="group" aria-label="Birlik eğitimi">
            {UNIT_TYPES.map(unitCard)}
          </div>
        </div>
      </footer>

      {hint && (
        <div className="hint-toast" role="status">
          {hint}
        </div>
      )}

      {/* ---------- Pause modal ---------- */}
      {showPause && !ended && (
        <div className="modal-backdrop pause-backdrop">
          <div className="modal pause-modal" role="dialog" aria-modal="true" aria-labelledby="pause-title">
            <span className="eyebrow">HAREKÂT DURAKLATILDI</span>
            <h2 id="pause-title">{mission.title}</h2>
            <p className="pause-sub">
              {mission.region} · {mission.dateLabel}
            </p>
            <div className="pause-actions">
              <button type="button" className="btn btn-primary" onClick={resume}>
                <Play size={17} /> Devam Et
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setShowHelp(true)}>
                <BookOpen size={17} /> Nasıl Oynanır?
              </button>
              <button type="button" className="btn btn-ghost" onClick={handleRestart}>
                <RotateCcw size={17} /> Yeniden Başlat
              </button>
              <button type="button" className="btn btn-ghost" onClick={onExit}>
                <Home size={17} /> Görevden Çık
              </button>
            </div>
            <div className="pause-tip">
              İpucu: Şifacılar nokta ele geçirmez. Onları piyadelerin hemen arkasında tut,
              süvarilerle düşman şifacılarını avla.
            </div>
          </div>
        </div>
      )}

      {/* ---------- Help modal ---------- */}
      {showHelp && <HelpModal onClose={closeHelp} />}

      {/* ---------- End modal ---------- */}
      {ended && !showHelp && (
        <div className="modal-backdrop end-backdrop">
          <div
            className={`modal end-modal ${state.status === 'won' ? 'is-won' : 'is-lost'}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="end-title"
          >
            <div className="end-emblem">
              <FactionEmblem
                faction={state.status === 'won' ? mission.playerFaction : mission.enemyFaction}
                era={era}
                size={58}
              />
            </div>
            <span className="eyebrow">
              {state.status === 'won' ? 'CEPHE KAZANILDI' : 'CEPHE KAYBEDİLDİ'}
            </span>
            <h2 id="end-title">
              {state.status === 'won' ? 'Karargâh düştü!' : 'Karargâhın düştü'}
            </h2>
            <p className="end-sub">
              {state.status === 'won'
                ? `${mission.title} cephesi artık senin. ${nextMission ? 'Sıradaki cephe seni bekliyor.' : 'Tüm cepheleri tamamladın!'}`
                : `${mission.title} cephesinde hat tutunamadı. Düzenini değiştir ve tekrar dene.`}
            </p>

            {state.status === 'won' && (
              <div className="end-stars" aria-label={`${stars} yıldız`}>
                {[1, 2, 3].map((i) => (
                  <Star key={i} size={30} className={i <= stars ? 'star-filled' : 'star-empty'} />
                ))}
                <span>
                  {stars === 3
                    ? 'Kusursuz harekât'
                    : stars === 2
                      ? 'Sağlam zafer'
                      : 'Cephe kazanıldı'}
                </span>
              </div>
            )}

            <div className="result-grid">
              <div>
                <Clock size={17} />
                <span>Süre</span>
                <strong>{formatTime(state.elapsed)}</strong>
              </div>
              <div>
                <Swords size={17} />
                <span>Düşman kaybı</span>
                <strong>{state.stats.kills}</strong>
              </div>
              <div>
                <Skull size={17} />
                <span>Kaybın</span>
                <strong>{state.stats.losses}</strong>
              </div>
              <div>
                <Flag size={17} />
                <span>Ele geçirilen nokta</span>
                <strong>{state.stats.captured}</strong>
              </div>
              <div>
                <HeartPulse size={17} />
                <span>Şifa</span>
                <strong>{Math.round(state.stats.healed)}</strong>
              </div>
            </div>

            <div className="end-actions">
              {state.status === 'won' && nextMission && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNextMission(nextMission.id)}
                >
                  Sonraki Cephe <ChevronRight size={18} />
                </button>
              )}
              <button
                type="button"
                className={`btn ${state.status === 'lost' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={handleRestart}
              >
                <RotateCcw size={17} /> {state.status === 'won' ? 'Tekrar Oyna' : 'Tekrar Dene'}
              </button>
              <button type="button" className="btn btn-ghost" onClick={onExit}>
                <Home size={17} /> Karargâha Dön
              </button>
            </div>
            {state.status === 'won' && !nextMission && (
              <p className="end-final">12 cephenin tamamı kazanıldı. Tarih seni yazacak.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
