# Cephe Hattı · 1914–2026

Marne'ın siperlerinden Basra Körfezi'nin petrol terminallerine uzanan, tarayıcıda oynanan Türkçe bir hat savaşı strateji oyunu. 12 farklı cephe, 3 çağ, 7 ulus ve 3 birlik türü; tüm haritalar ve asker çizimleri bu oyun için özgün SVG olarak hazırlandı.

**GitHub:** https://github.com/k91541963-blip/cephe-hatti

## Oyunun özellikleri

- **I. Dünya Savaşı, II. Dünya Savaşı ve Modern Dünya (2026)** olmak üzere üç çağ ve 12 cephe.
- Cepheler farklı yıllarda ve farklı bölgelerde geçer: Marne, Gelibolu, Kafkasya, Tebriz, Ardennes, Tobruk, Stalingrad, Normandiya, Doğu Akdeniz, Basra Körfezi, Londra ve Baltık.
- **Şifacı, Süvari ve Piyade** birlik türleri. Şifacı yaralı dostları iyileştirir, savaşmaz ve nokta ele geçirmez.
- **İngiliz, Fransız, Osmanlı, Rus, Pers, Alman ve Kriz Güçleri** için ayrı üniforma, başlık ve birlik çizimleri. Osmanlı mirası modern görevlerde **Türkiye**, Pers geleneği **İran** olarak devam eder.
- Modern çağda süvari at yerine zırhlı taktik aracı, şifacı ise mini İHA kullanır.
- **Diski doldurma mekaniği yoktur.** Oyun; birlik seçme, yürütme, saldırma, nokta ele geçirme ve karargâh düşürme üzerine kuruludur.
- Bütün cepheler baştan açıktır. Yıldızlar ve en iyi süreler yalnızca cihazda (`localStorage`) saklanır; hesap veya sunucu gerekmez.

## Cepheler

| # | Cephe | Çağ | Tarih | Bölge | Karşılaşma | Zorluk |
|---|-------|-----|-------|-------|-------------|--------|
| 1 | Marne'ın Kıyısında | I. Dünya Savaşı | Eylül 1914 | Marne, Fransa | Fransa – Almanya | 1 |
| 2 | Boğazın Kilidi | I. Dünya Savaşı | Nisan 1915 | Gelibolu, Çanakkale | Osmanlı – İngiltere | 2 |
| 3 | Kar Altında Kafkasya | I. Dünya Savaşı | Şubat 1916 | Erzurum, Kafkas Cephesi | Rusya – Osmanlı | 2 |
| 4 | Tebriz'e Doğru | I. Dünya Savaşı | Haziran 1918 | Tebriz, İran | Pers – Rusya | 3 |
| 5 | Ardennes'te Çelik Fırtına | II. Dünya Savaşı | Mayıs 1940 | Sedan, Fransa | Fransa – Almanya | 3 |
| 6 | Çöl Tilkisi'ne Karşı | II. Dünya Savaşı | Nisan 1941 | Tobruk, Kuzey Afrika | İngiltere – Almanya | 2 |
| 7 | Volga'da Kış | II. Dünya Savaşı | Kasım 1942 | Stalingrad, Doğu Cephesi | Rusya – Almanya | 3 |
| 8 | Normandiya Kıyıları | II. Dünya Savaşı | Haziran 1944 | Caen, Normandiya | İngiltere – Almanya | 3 |
| 9 | Ege'de Kriz | Modern Dünya | Mart 2026 | Doğu Akdeniz | Türkiye – Kriz Güçleri | 2 |
| 10 | Körfez'de Petrol Hattı | Modern Dünya | Temmuz 2026 | Basra Körfezi | İran – Kriz Güçleri | 2 |
| 11 | Thames'te Alarm | Modern Dünya | Ekim 2026 | Londra, Birleşik Krallık | İngiltere – Kriz Güçleri | 3 |
| 12 | Baltık'ta Son Hat | Modern Dünya | Aralık 2026 | Baltık Kıyısı | Rusya – Kriz Güçleri | 3 |

Modern Dünya görevleri hayalî kriz senaryolarıdır. Haritalar, sınırlar ve birlik görselleri oyun için stilize edilmiştir.

## Nasıl oynanır?

- **Kazanma koşulu:** Düşman karargâhını ele geçir. Kendi karargâhın düşerse cepheyi kaybedersin.
- **Noktalar:** Piyade ve süvari, çevresinde durduğu noktayı ele geçirir. Noktalar her saniye altın üretir; ele geçirilen nokta +20 altın verir. İki taraf da noktadaysa ilerleme durur.
- **Saha hastanesi:** Sahibi olan tarafın yakınındaki birliklerini yavaşça iyileştirir.
- **Şifacı:** En zayıf dost birliği iyileştirir; hasar vermez ve nokta ele geçirmez.
- **Altın:** Piyade 40, Süvari 65, Şifacı 55 altın. Üç türün eğitimi aynı anda sürebilir; ordun en fazla 12 birlik olur. Takviyeler karargâhından çıkar.
- **Ulus özellikleri:** İngiltere (piyade menzili), Fransa (birlik canı), Osmanlı (hasar ve ele geçirme), Rusya (hızlı eğitim), Pers (şifa ve gelir), Almanya (hasar ve eğitim), Kriz Güçleri (süvari hızı).

## Kontroller

| Eylem | Kontrol |
|-------|---------|
| Birlik seç | Birliğe tıkla |
| Çoklu seçim | Shift + tık |
| Aynı türden tümünü seç | Birliğe çift tıkla |
| Tüm orduyu seç | Boşluk veya **Tümünü Seç** |
| Seçimi bırak | C veya **Seçimi Bırak** |
| Yürü / saldır | Boş alana tıkla / düşmana tıkla; sağ tık da aynı işi yapar |
| Noktaya gönder | Noktaya tıkla veya sağ üstteki **Cephe** panelinden nokta satırına tıkla |
| Piyade eğit | Q veya 1 veya alt çubuktaki Piyade kartı |
| Süvari eğit | W veya 2 veya alt çubuktaki Süvari kartı |
| Şifacı eğit | E veya 3 veya alt çubuktaki Şifacı kartı |
| Oyun hızı (1x → 2x → 4x) | F veya sağ üstteki hız düğmesi |
| Duraklat / devam et | Esc veya sol üstteki duraklat düğmesi |
| Görev ve cephe panelleri | Sağ üstteki hedef ve bayrak düğmeleri; Esc açık paneli kapatır |

## Yerel çalıştırma

Gereken: Node.js 18 veya üzeri.

```bash
npm install
npm run dev        # http://localhost:3001
```

Üretim derlemesi:

```bash
npm run build      # tsc --noEmit && vite build
npm run preview    # http://localhost:4173
```

## Teknolojiler

- Vite 5, React 18, TypeScript
- lucide-react ikonları
- Harita, birlik, ulus amblemi ve efektler: tamamı kodla çizilen özgün SVG (harici görsel dosyası yok)
- Stil: saf CSS (`src/styles.css`, `src/game.css`)
- Oyun motoru: `src/game/engine.ts` (saf TypeScript, DOM'a bağımsız ve test edilebilir)

## Proje yapısı

```
src/
  data/          Uluslar, çağlar, 12 görev ve harita verileri
  game/engine.ts Oyun motoru: üretim, savaş, şifacı, ele geçirme, düşman yapay zekâsı
  components/    Harita, birlik çizimleri, menü, oyun ekranı, galeri, yardım
  styles.css     Genel, menü ve modal stilleri
  game.css       Oyun ekranı, HUD, harita ve mobil stiller
docs/screenshots/ Ekran görüntüleri
```

## Mobil

Oyun telefon ve tabletlerde de oynanabilir: 900 pikselden dar ekranlarda paneller çekmece olur, alt komut çubuğu iki satıra ayrılır ve harita üst ve alt HUD'un arasına yerleşir.

