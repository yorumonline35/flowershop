import React, { useEffect, useState } from 'react';

import Layout from '../components/Layout/Layout';

import * as styles from './directory.module.css';

const floristDirectory = [
  {
    id: 'istanbul-bosphorus-blooms',
    name: 'Bosphorus Blooms',
    city: 'İstanbul, Beşiktaş',
    phone: '+90 212 555 0101',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bosphorus%20Blooms%20Istanbul',
    position: { top: '38%', left: '57%' },
  },
  {
    id: 'ankara-ankara-flowers',
    name: 'Atakule Çiçek',
    city: 'Ankara, Çankaya',
    phone: '+90 312 555 0202',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Atakule%20%C3%87i%C3%A7ek%20Ankara',
    position: { top: '42%', left: '45%' },
  },
  {
    id: 'izmir-ege-flowers',
    name: 'Ege Florist',
    city: 'İzmir, Konak',
    phone: '+90 232 555 0303',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ege%20Florist%20Izmir',
    position: { top: '55%', left: '28%' },
  },
  {
    id: 'antalya-mediterranean-flowers',
    name: 'Akdeniz Buket',
    city: 'Antalya, Muratpaşa',
    phone: '+90 242 555 0404',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Akdeniz%20Buket%20Antalya',
    position: { top: '65%', left: '40%' },
  },
  {
    id: 'trabzon-karadeniz-flowers',
    name: 'Karadeniz Çiçek',
    city: 'Trabzon, Ortahisar',
    phone: '+90 462 555 0505',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Karadeniz%20%C3%87i%C3%A7ek%20Trabzon',
    position: { top: '32%', left: '70%' },
  },
  {
    id: 'gaziantep-anadolu-flowers',
    name: 'Fıstık Şehir Çiçekçilik',
    city: 'Gaziantep, Şahinbey',
    phone: '+90 342 555 0606',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=F%C4%B1st%C4%B1k%20%C5%9Eehir%20%C3%87i%C3%A7ek%C3%A7ilik%20Gaziantep',
    position: { top: '58%', left: '60%' },
  },
];

const DirectoryPage = () => {
  const [selectedFlorist, setSelectedFlorist] = useState(null);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedFlorist(null);
      }
    };

    if (selectedFlorist) {
      window.addEventListener('keydown', handleEscape);
    }

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [selectedFlorist]);

  return (
    <Layout disablePaddingBottom>
      <section className={styles.mapPage}>
        <div className={styles.mapIntro}>
          <h1>Türkiye Çiçekçi Haritası</h1>
          <p>
            Türkiye&apos;nin dört bir yanındaki çiçekçilerimizi keşfedin. Harita
            üzerindeki pinlere tıkladığınızda işletmenin telefon numarasını
            görüp, Google Maps üzerinden konumuna ulaşabilirsiniz.
          </p>
        </div>

        <div className={styles.mapWrapper}>
          <svg viewBox="0 0 900 450" role="img" aria-labelledby="turkey-map">
            <title id="turkey-map">Türkiye çiçekçi haritası</title>
            <defs>
              <linearGradient id="turkeyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#cfe9ff" />
                <stop offset="45%" stopColor="#a5c7ff" />
                <stop offset="100%" stopColor="#f6d4ff" />
              </linearGradient>
            </defs>
            <path
              d="M30 250 L90 210 L150 225 L190 195 L240 205 L300 175 L360 185 L420 150 L470 165 L520 155 L580 175 L640 165 L700 185 L760 170 L820 200 L860 240 L845 270 L800 285 L740 300 L680 285 L640 300 L580 295 L530 315 L470 305 L420 325 L360 320 L300 335 L240 325 L190 315 L130 295 L70 275 Z"
              fill="url(#turkeyGradient)"
              stroke="#1e2a4a"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          {floristDirectory.map((florist) => (
            <button
              key={florist.id}
              className={styles.pinButton}
              style={{ top: florist.position.top, left: florist.position.left }}
              onClick={() => setSelectedFlorist(florist)}
              type="button"
            >
              <span className={styles.pinIcon}>
                <span>✿</span>
              </span>
              <span className={styles.pinLabel}>{florist.name}</span>
            </button>
          ))}
        </div>

        {selectedFlorist ? (
          <div className={styles.lightboxOverlay} role="presentation">
            <div
              className={styles.lightbox}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
            >
              <button
                className={styles.closeButton}
                onClick={() => setSelectedFlorist(null)}
                type="button"
                aria-label="Kapat"
              >
                ×
              </button>
              <h3>Çiçekçi Bilgisi</h3>
              <h2 id="lightbox-title">{selectedFlorist.name}</h2>
              <p>{selectedFlorist.city}</p>
              <div className={styles.phoneNumber}>
                <span role="img" aria-hidden="true">
                  📞
                </span>
                <a href={`tel:${selectedFlorist.phone.replace(/\s+/g, '')}`}>
                  {selectedFlorist.phone}
                </a>
              </div>
              <a
                className={styles.mapsLink}
                href={selectedFlorist.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps&apos;te Görüntüle
              </a>
            </div>
          </div>
        ) : null}
      </section>
    </Layout>
  );
};

export default DirectoryPage;
