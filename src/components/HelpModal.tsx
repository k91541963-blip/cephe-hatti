import {
  X,
  MousePointer2,
  Move,
  Swords,
  HeartPulse,
  Flag,
  Coins,
} from 'lucide-react';

export function HelpModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="modal-backdrop help-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="modal help-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
          <X size={20} />
        </button>
        <span className="eyebrow">SAHA EL KİTABI</span>
        <h2 id="help-title">Cepheye nasıl komuta edilir?</h2>
        <p className="help-lead">
          Cephe Hattı hızlı bir hat savaşı oyunudur. Birliklerini seç, hedefe tıkla;
          savaşmayı ve ele geçirmeyi onlar halleder.
        </p>

        <div className="help-grid">
          <section>
            <div className="help-icon"><MousePointer2 size={19} /></div>
            <h3>1 · Birliğini seç</h3>
            <p>
              Kendi birliğine tıkla. <strong>Shift + tık</strong> ile birkaçını seç.
              <kbd>Boşluk</kbd> tüm orduyu seçer; birliğe çift tıklamak aynı türden
              hepsini seçer.
            </p>
          </section>
          <section>
            <div className="help-icon"><Move size={19} /></div>
            <h3>2 · Yürü ya da saldır</h3>
            <p>
              Boş bir alana tıkla: seçili birlikler oraya yürür. Düşman birliğine tıkla:
              hedefe saldırırlar. Sağ tık da aynı işi yapar.
            </p>
          </section>
          <section>
            <div className="help-icon"><Flag size={19} /></div>
            <h3>3 · Noktaları ele geçir</h3>
            <p>
              Piyade ve süvari, çevresinde durduğu noktayı ele geçirir. Noktada iki taraf
              da varsa ilerleme durur. Düşman karargâhını ele geçiren cepheyi kazanır.
            </p>
          </section>
          <section>
            <div className="help-icon"><Coins size={19} /></div>
            <h3>4 · Altınla takviye al</h3>
            <p>
              Noktalar her saniye altın üretir. Altınla Piyade, Süvari veya Şifacı eğit.
              Üç türün eğitimi aynı anda sürebilir; ordun en fazla 12 birlik olur.
            </p>
          </section>
          <section>
            <div className="help-icon"><HeartPulse size={19} /></div>
            <h3>5 · Şifacıyı koru</h3>
            <p>
              Şifacılar en zayıf dost birliği iyileştirir; savaşmaz ve nokta ele geçirmez.
              Saha hastanesi de yakındaki birlikleri yavaşça iyileştirir.
            </p>
          </section>
          <section>
            <div className="help-icon"><Swords size={19} /></div>
            <h3>6 · Birlik türleri</h3>
            <p>
              <strong>Piyade:</strong> dengeli, hızlı ele geçirir. <strong>Süvari:</strong>{' '}
              hızlı vurur, kanatları zorlar. <strong>Şifacı:</strong> ordunu ayakta tutar.
              Her ulusun ayrı bir cephe özelliği vardır.
            </p>
          </section>
        </div>

        <div className="help-keys">
          <span><kbd>Q</kbd> / <kbd>1</kbd> Piyade eğit</span>
          <span><kbd>W</kbd> / <kbd>2</kbd> Süvari eğit</span>
          <span><kbd>E</kbd> / <kbd>3</kbd> Şifacı eğit</span>
          <span><kbd>F</kbd> Hız: 1x → 2x → 4x</span>
          <span><kbd>Esc</kbd> Duraklat</span>
        </div>

        <p className="help-foot">
          Modern Dünya görevleri (2026) kurgusal kriz senaryolarıdır. Haritalar ve birlik
          görselleri oyun için stilize edilmiştir.
        </p>
      </div>
    </div>
  );
}
