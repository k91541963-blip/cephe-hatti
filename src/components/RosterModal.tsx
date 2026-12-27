import { useState } from 'react';
import {
  X,
  Zap,
  HeartPulse,
  Shield,
  Swords,
  Move,
  Crosshair,
} from 'lucide-react';
import type { Era, FactionId, UnitType } from '../types';
import {
  ERAS,
  ERA_META,
  FACTIONS,
  GALLERY_FACTIONS,
  UNIT_META,
} from '../data/factions';
import {
  UNIT_DEFS,
  UNIT_TYPES,
  attackFor,
  healFor,
  maxHpFor,
  rangeFor,
  speedFor,
} from '../game/engine';
import { FactionEmblem } from './FactionEmblem';
import { UnitArt } from './UnitArt';

function noteFor(faction: FactionId, type: UnitType): string {
  switch (faction) {
    case 'britain':
      return type === 'infantry'
        ? 'Ada Talimi: Bu piyadenin menzili %10 daha uzun.'
        : 'Ada Talimi yalnızca piyadeleri etkiler; bu birlik standart değerlerdedir.';
    case 'france':
      return 'Millet Ordusu: Bu birliğin canı %10 daha yüksektir.';
    case 'ottoman':
      return type === 'healer'
        ? 'Cephe Tecrübesi: Şifacı hasar ve ele geçirmeden etkilenmez.'
        : 'Cephe Tecrübesi: Hasar %8, ele geçirme hızı %10 daha yüksektir.';
    case 'russia':
      return 'Derin Cephe: Bu birliğin eğitim süresi %15 daha kısadır.';
    case 'persia':
      return type === 'healer'
        ? 'Kadim Tıp: Bu şifacı %25 daha fazla can yeniler.'
        : 'Kadim Tıp: Cephe geliri %10 daha yüksektir.';
    case 'germany':
      return type === 'healer'
        ? 'Kurmay Aklı: Bu şifacının eğitimi %6 daha hızlıdır.'
        : 'Kurmay Aklı: Hasar %4, eğitim süresi %6 daha kısadır.';
    case 'crisis':
    default:
      return type === 'cavalry'
        ? 'Kiralık Hız: Bu süvarinin hızı %8 daha yüksektir.'
        : 'Kiralık Hız yalnızca süvarileri etkiler; bu birlik standart değerlerdedir.';
  }
}

function unitStats(faction: FactionId, type: UnitType) {
  const maxHp = maxHpFor(faction, type);
  const speed = speedFor(faction, type);
  if (type === 'healer') {
    const heal = healFor(faction);
    return [
      { label: 'Can', value: maxHp, max: 230, display: String(maxHp), icon: <Shield size={13} /> },
      { label: 'Şifa', value: heal, max: 34, display: String(Math.round(heal)), icon: <HeartPulse size={13} /> },
      { label: 'Hız', value: speed, max: 104, display: String(Math.round(speed)), icon: <Move size={13} /> },
      { label: 'Menzil', value: UNIT_DEFS.healer.healRange, max: 132, display: String(UNIT_DEFS.healer.healRange), icon: <Crosshair size={13} /> },
    ];
  }
  const dmg = attackFor(faction, type);
  const range = rangeFor(faction, type);
  return [
    { label: 'Can', value: maxHp, max: 230, display: String(maxHp), icon: <Shield size={13} /> },
    { label: 'Hasar', value: dmg, max: 31, display: dmg.toFixed(0), icon: <Swords size={13} /> },
    { label: 'Hız', value: speed, max: 104, display: String(Math.round(speed)), icon: <Move size={13} /> },
    { label: 'Menzil', value: range, max: 62, display: String(Math.round(range)), icon: <Crosshair size={13} /> },
  ];
}

export function RosterModal({
  onClose,
  initialFaction = 'ottoman',
}: {
  onClose: () => void;
  initialFaction?: FactionId;
}) {
  const [era, setEra] = useState<Era>('ww1');
  const [faction, setFaction] = useState<FactionId>(initialFaction);
  const f = FACTIONS[faction];
  const eraMeta = ERA_META[era];

  return (
    <div className="modal-backdrop roster-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal roster-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="roster-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Galeriyi kapat">
          <X size={21} />
        </button>

        <div className="roster-head">
          <span className="eyebrow">BİRLİK GALERİSİ</span>
          <h2 id="roster-title">Her ulusun kendi askeri</h2>
          <p>
            7 ulus, 3 çağ, 3 birlik türü. Her üniforma, başlık, silah ve araç bu oyun için
            ayrı ayrı çizildi. Çağı ve ulusu seç, askerlerini yakından tanı.
          </p>
        </div>

        <div className="roster-tabs" role="tablist" aria-label="Çağ seç">
          {ERAS.map((e) => (
            <button
              key={e}
              type="button"
              role="tab"
              aria-selected={era === e}
              className={`roster-tab${era === e ? ' is-active' : ''}`}
              onClick={() => setEra(e)}
            >
              <span>{ERA_META[e].short}</span>
              <div>
                <strong>{ERA_META[e].label}</strong>
                <small>{ERA_META[e].years}</small>
              </div>
            </button>
          ))}
        </div>

        <div className="roster-nations" role="group" aria-label="Ulus seç">
          {GALLERY_FACTIONS.map((id) => {
            const def = FACTIONS[id];
            return (
              <button
                key={id}
                type="button"
                className={`nation-pill${faction === id ? ' is-active' : ''} faction-${id}`}
                aria-pressed={faction === id}
                onClick={() => setFaction(id)}
              >
                <FactionEmblem faction={id} era={era} size={24} />
                <span>{def.galleryName}</span>
              </button>
            );
          })}
        </div>

        <div className={`faction-banner faction-${faction}`}>
          <div className="faction-title">
            <FactionEmblem faction={faction} era={era} size={52} />
            <div>
              <span className="faction-era">{eraMeta.label} · {eraMeta.years}</span>
              <h3>{f.names[era]}</h3>
              <small>
                {f.nicknames[era]} · {era === 'modern' && faction === 'ottoman'
                  ? 'Osmanlı mirasının modern yüzü'
                  : era === 'modern' && faction === 'persia'
                    ? 'Pers geleneğinin modern yüzü'
                    : `${f.heroNames[era]} askerî geleneği`}
              </small>
            </div>
          </div>
          <div className="faction-trait">
            <span className="trait-icon"><Zap size={17} /></span>
            <div>
              <span className="trait-label">CEPHE ÖZELLİĞİ</span>
              <strong>{f.trait.name}</strong>
              <p>{f.trait.desc}</p>
            </div>
          </div>
        </div>

        <div className="roster-units">
          {UNIT_TYPES.map((type) => {
            const meta = UNIT_META[type];
            const stats = unitStats(faction, type);
            return (
              <article key={type} className={`roster-card roster-card-${type}`}>
                <div className="roster-art">
                  <span className="roster-art-glow" />
                  <UnitArt faction={faction} era={era} type={type} size={172} />
                </div>
                <div className="roster-card-body">
                  <div className="roster-card-head">
                    <div>
                      <h4>{meta.name}</h4>
                      <span>{meta.subtitles[era]}</span>
                    </div>
                    <span className="roster-role">{meta.role}</span>
                  </div>
                  <p className="roster-desc">{meta.baseDesc[era]}</p>
                  <div className="roster-stats">
                    {stats.map((s) => (
                      <div key={s.label} className="stat-row">
                        <span className="stat-label">{s.icon}{s.label}</span>
                        <span className="stat-bar"><i style={{ width: `${Math.min(100, (s.value / s.max) * 100)}%` }} /></span>
                        <strong>{s.display}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="roster-note">{noteFor(faction, type)}</div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="roster-foot">
          Piyade ve süvari nokta ele geçirir; şifacı yalnızca iyileştirir. 2026 çağındaki
          süvariler at yerine zırhlı taktik aracı kullanır. Modern Dünya görevleri kurgusal
          kriz senaryolarıdır.
        </p>
      </div>
    </div>
  );
}
