import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  ChevronRight,
  Users,
  MapPin,
  Star,
  HelpCircle,
  Github,
  Trophy,
  Flag,
  HeartPulse,
  Swords,
} from 'lucide-react';
import type { Era, FactionId, Mission, Progress, UnitType } from '../types';
import { MISSIONS } from '../data/missions';
import { ERAS, ERA_META, FACTIONS } from '../data/factions';
import { GameEngine, formatTime } from '../game/engine';
import { BattleMap } from './BattleMap';
import { FactionEmblem } from './FactionEmblem';
import { UnitArt } from './UnitArt';
import { RosterModal } from './RosterModal';

interface MainMenuProps {
  progress: Progress;
  onStartMission: (missionId: string) => void;
  onOpenHelp: () => void;
}

const PREVIEW_MISSION = MISSIONS[7];

const SAMPLES: { faction: FactionId; era: Era; type: UnitType; label: string; sub: string }[] = [
  { faction: 'britain', era: 'ww2', type: 'healer', label: 'İngiliz', sub: '1940 · Sıhhiye' },
  { faction: 'france', era: 'ww1', type: 'infantry', label: 'Fransız', sub: '1914 · Piyade' },
  { faction: 'ottoman', era: 'ww1', type: 'cavalry', label: 'Osmanlı', sub: '1915 · Süvari' },
  { faction: 'russia', era: 'ww2', type: 'infantry', label: 'Rus', sub: '1942 · Piyade' },
  { faction: 'persia', era: 'ww1', type: 'infantry', label: 'Pers', sub: '1918 · Piyade' },
];

export function MainMenu({ progress, onStartMission, onOpenHelp }: MainMenuProps) {
  const [filter, setFilter] = useState<'all' | Era>('all');
  const [showRoster, setShowRoster] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const previewEngine = useMemo(() => {
    const e = new GameEngine(PREVIEW_MISSION);
    e.setPaused(true);
    return e;
  }, []);

  useEffect(() => {
    const el = previewRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (el) el.inert = true;
  }, []);

  const completedCount = MISSIONS.filter((m) => progress[m.id]).length;
  const totalStars = MISSIONS.reduce((sum, m) => sum + (progress[m.id]?.stars ?? 0), 0);
  const nextMission = MISSIONS.find((m) => !progress[m.id]) ?? MISSIONS[0];
  const allDone = completedCount === MISSIONS.length;
  const ctaLabel =
    completedCount === 0
      ? 'Seferberliğe Başla'
      : allDone
        ? 'Yeniden Sefere Çık'
        : 'Kaldığın Yerden Devam Et';

  const visibleMissions = MISSIONS.filter((m) => filter === 'all' || m.era === filter);

  const openRoster = () => setShowRoster(true);

  const missionCard = (m: Mission) => {
    const eraMeta = ERA_META[m.era];
    const entry = progress[m.id];
    const done = !!entry;
    const playerDef = FACTIONS[m.playerFaction];
    const enemyDef = FACTIONS[m.enemyFaction];
    return (
      <button
        key={m.id}
        type="button"
        className={`mission-card era-${m.era}${done ? ' is-done' : ''}`}
        onClick={() => onStartMission(m.id)}
        aria-label={`${m.title} cephesini başlat. ${m.region}, ${m.dateLabel}.`}
      >
        <span className="mission-card-stripe" aria-hidden="true" />
        <span className="mission-card-top">
          <span className="era-pill">{eraMeta.chapter} · {m.dateLabel}</span>
          {done ? (
            <span className="mission-stars" aria-label={`${entry.stars} yıldız`}>
              {[1, 2, 3].map((i) => (
                <Star key={i} size={15} className={i <= entry.stars ? 'star-filled' : 'star-empty'} />
              ))}
            </span>
          ) : (
            <span className="difficulty" title={`Zorluk: ${m.difficulty}/3`}>
              <span className="difficulty-label">Zorluk</span>
              {[1, 2, 3].map((i) => (
                <i key={i} className={i <= m.difficulty ? 'is-on' : ''} />
              ))}
            </span>
          )}
        </span>

        <span className="mission-title">{m.title}</span>
        <span className="mission-region">
          <MapPin size={13} /> {m.region}
        </span>
        <span className="mission-blurb">{m.blurb}</span>

        <span className="mission-match">
          <span className="match-side">
            <FactionEmblem faction={m.playerFaction} era={m.era} size={24} />
            {m.era === 'modern' && m.playerFaction === 'ottoman'
              ? 'Türkiye'
              : m.era === 'modern' && m.playerFaction === 'persia'
                ? 'İran'
                : playerDef.heroNames[m.era]}
          </span>
          <em>vs</em>
          <span className="match-side">
            <FactionEmblem faction={m.enemyFaction} era={m.era} size={24} />
            {m.era === 'modern' ? enemyDef.heroNames[m.era] : enemyDef.heroNames[m.era]}
          </span>
        </span>

        <span className="mission-card-foot">
          <span className="mission-best">
            {done
              ? `En iyi ${formatTime(entry.bestTime)}`
              : `3 yıldız hedefi ${formatTime(m.parTime)}`}
          </span>
          <span className="mission-go">
            {done ? 'Tekrar Oyna' : 'Cepheye Git'} <ChevronRight size={16} />
          </span>
        </span>
      </button>
    );
  };

  return (
    <div className="menu-screen" id="top">
      <header className="menu-header">
        <a className="brand" href="#top" aria-label="Cephe Hattı ana sayfa">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="34" height="34">
              <rect width="40" height="40" rx="10" fill="#1a2822" />
              <path d="M5 26 14 15l8 7L32 8v12L23 32l-8-7-10 9Z" fill="#e8c46a" />
              <circle cx="28" cy="11" r="6.5" fill="#2f74d0" stroke="#f5e8c3" strokeWidth="2" />
              <path d="M28 6.5v9M23.5 11h9" stroke="#f5e8c3" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>Cephe Hattı</strong>
            <small>1914 — 2026</small>
          </span>
        </a>
        <nav className="menu-nav" aria-label="Ana menü">
          <a className="nav-link" href="#cepheler">
            <Flag size={15} />
            <span>Cepheler</span>
          </a>
          <button type="button" className="nav-link" onClick={openRoster}>
            <Users size={15} />
            <span>Birlik Galerisi</span>
          </button>
          <button type="button" className="nav-link" onClick={onOpenHelp}>
            <HelpCircle size={15} />
            <span>Nasıl Oynanır?</span>
          </button>
          <a
            className="nav-link nav-github"
            href="https://github.com/k91541963-blip/cephe-hatti"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub deposu"
            title="GitHub deposu"
          >
            <Github size={17} />
            <span>GitHub</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <i className="pulse-dot" /> 1914’TEN 2026’YA · ÇAĞLARARASI STRATEJİ
            </span>
            <h1 id="hero-title">
              Cephe <span>Hattı</span>
            </h1>
            <p className="hero-lead">
              Marne’ın siperlerinden Basra Körfezi’nin petrol terminallerine...
              12 farklı cephe, 12 farklı savaş. Piyadelerini, süvarilerini ve
              şifacılarını yönet; düşman karargâhını düşür.
            </p>
            <div className="hero-cta">
              <button
                type="button"
                className="btn btn-primary btn-hero"
                onClick={() => onStartMission(nextMission.id)}
              >
                <Play size={18} />
                {ctaLabel}
                <ChevronRight size={18} />
              </button>
              <button type="button" className="btn btn-ghost btn-hero-ghost" onClick={openRoster}>
                <Users size={18} />
                Birlik Galerisi
              </button>
            </div>
            <div className="hero-next">
              <span>Cephe {nextMission.order}/12</span>
              <strong>{nextMission.title}</strong>
              <span>· {nextMission.region}</span>
            </div>
            <div className="hero-stats">
              <div><strong>12</strong><span>Cephe</span></div>
              <div><strong>3</strong><span>Çağ</span></div>
              <div><strong>7</strong><span>Ulus</span></div>
              <div><strong>3</strong><span>Birlik türü</span></div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="preview-frame">
              <div className="preview-bar">
                <span className="preview-team">
                  <FactionEmblem faction={PREVIEW_MISSION.playerFaction} era={PREVIEW_MISSION.era} size={25} />
                  <strong>{PREVIEW_MISSION.playerFaction === 'britain' ? 'İngilizler' : 'Fransızlar'}</strong>
                </span>
                <span className="preview-live"><i /> CANLI CEPHE</span>
                <span className="preview-team">
                  <strong>Almanlar</strong>
                  <FactionEmblem faction={PREVIEW_MISSION.enemyFaction} era={PREVIEW_MISSION.era} size={25} />
                </span>
              </div>
              <div className="preview-map" ref={previewRef} aria-hidden="true">
                <BattleMap engine={previewEngine} state={previewEngine.state} />
              </div>
              <div className="preview-caption">
                <div>
                  <span>{ERA_META[PREVIEW_MISSION.era].label} · {PREVIEW_MISSION.dateLabel}</span>
                  <strong>{PREVIEW_MISSION.title}</strong>
                </div>
                <span className="preview-region"><MapPin size={12} /> {PREVIEW_MISSION.region}</span>
              </div>
            </div>

            <div className="hero-float hero-float-a">
              <HeartPulse size={15} />
              <span>Şifacı yaralıları sarıyor</span>
            </div>
            <div className="hero-float hero-float-b">
              <Swords size={15} />
              <span>Karargâhı ele geçir</span>
            </div>
          </div>
        </section>

        <section className="campaign" id="cepheler" aria-labelledby="campaign-title">
          <div className="section-head">
            <div>
              <span className="eyebrow">SEFERBERLİK MASASI</span>
              <h2 id="campaign-title">Cepheni seç</h2>
              <p>
                Her cephe farklı bir yıl, farklı bir harita ve farklı bir düşman demek.
                Bütün cepheler açık; tek tıkla savaşa gir.
              </p>
            </div>
            <div className="campaign-progress">
              <span className="campaign-progress-line">
                <Trophy size={16} /> <strong>{completedCount}</strong> / {MISSIONS.length} cephe kazanıldı
              </span>
              <div className="progress-bar" aria-hidden="true">
                <i style={{ width: `${(completedCount / MISSIONS.length) * 100}%` }} />
              </div>
              <small>{totalStars} / {MISSIONS.length * 3} yıldız toplandı</small>
            </div>
          </div>

          <div className="era-tabs" role="tablist" aria-label="Çağa göre filtrele">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`era-tab${filter === 'all' ? ' is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              <span className="era-tab-year">TÜMÜ</span>
              <span className="era-tab-text"><strong>Bütün Cepheler</strong><small>{MISSIONS.length} görev</small></span>
            </button>
            {ERAS.map((e) => {
              const meta = ERA_META[e];
              const count = MISSIONS.filter((m) => m.era === e).length;
              return (
                <button
                  key={e}
                  type="button"
                  role="tab"
                  aria-selected={filter === e}
                  className={`era-tab era-tab-${e}${filter === e ? ' is-active' : ''}`}
                  onClick={() => setFilter(e)}
                >
                  <span className="era-tab-year">{meta.short}</span>
                  <span className="era-tab-text"><strong>{meta.label}</strong><small>{meta.years} · {count} cephe</small></span>
                </button>
              );
            })}
          </div>

          <div className="mission-grid">
            {visibleMissions.map(missionCard)}
          </div>
        </section>

        <section className="units-band" aria-labelledby="units-band-title">
          <div className="units-band-copy">
            <span className="eyebrow">BİRLİK GALERİSİ</span>
            <h2 id="units-band-title">Her üniforma, her çağ ayrı çizildi.</h2>
            <p>
              İngiliz, Fransız, Osmanlı, Rus, Pers, Alman ve Kriz Güçleri... Piyade, süvari ve
              şifacıların 1914, 1940 ve 2026 görünümlerini yakından incele. Osmanlı mirası
              modern Türk askerine, Pers geleneği İran askerine dönüşür.
            </p>
            <button type="button" className="btn btn-gold" onClick={openRoster}>
              <Users size={16} /> Galeriyi Aç
            </button>
            <span className="units-band-note">7 ulus · 3 çağ · 3 birlik türü · 63 özgün tasarım</span>
          </div>
          <div className="units-band-art">
            {SAMPLES.map((s) => (
              <figure key={`${s.faction}-${s.type}`} className="sample">
                <div className="sample-art">
                  <UnitArt faction={s.faction} era={s.era} type={s.type} size={96} />
                </div>
                <figcaption>
                  <strong>{s.label}</strong>
                  <span>{s.sub}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer className="menu-footer">
        <div>
          <strong>Cephe Hattı</strong>
          <span>Tarihsel esintili kurgu · Modern Dünya görevleri hayalî kriz senaryolarıdır.</span>
        </div>
        <div className="footer-links">
          <a href="https://github.com/k91541963-blip/cephe-hatti" target="_blank" rel="noreferrer">
            <Github size={15} /> GitHub’da açık kaynak
          </a>
          <span>Tarayıcıda ücretsiz oynanır · Kayıtlar cihazında tutulur</span>
        </div>
      </footer>

      {showRoster && <RosterModal onClose={() => setShowRoster(false)} />}
    </div>
  );
}
