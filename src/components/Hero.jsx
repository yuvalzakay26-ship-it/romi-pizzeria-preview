import { useEffect, useState } from 'react';
import Icon from './Icon';
import { waLink, waMessages } from '../lib/whatsapp';
import { getOpenStatus } from '../data/hours';
import './Hero.css';

const staticTrustItems = [
  { icon: 'kosher', label: 'כשר מהדרין' },
  { icon: 'stone', label: 'אפייה על אבן' },
  { icon: 'truck', label: 'משלוח חינם בעיר' },
];

export default function Hero() {
  const [status, setStatus] = useState(() => getOpenStatus());
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const refresh = () => setStatus(getOpenStatus());
    refresh();
    const id = setInterval(refresh, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow">
            <Icon name="kosher" size={16} />
            <span>כשר מהדרין</span>
            <span className="hero__eyebrow-dot" aria-hidden="true">·</span>
            <span>מעלה אדומים</span>
          </span>

          <h1 className="hero__title">
            אפייה על אבן
            <br />
            ו-<span className="hero__title-accent">100% גבינה</span>
          </h1>

          <p className="hero__sub">
            פיצה רומי במעלה אדומים — מאפה ביתי על אבן, מלאווח וקאדה תימניים אמיתיים,
            ומשלוח חינם בכל העיר.
          </p>

          <div className="hero__ctas">
            <a
              href={waLink(waMessages.hero)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary hero__cta-primary"
            >
              <Icon name="whatsapp" size={20} />
              <span>הזמנה בוואטסאפ</span>
            </a>
            <a href="#menu" className="btn btn--ghost">
              <span>ראה תפריט</span>
              <Icon name="arrowDown" size={18} />
            </a>
          </div>

          <ul className="hero__trust">
            {staticTrustItems.map((t) => (
              <li key={t.label} className="hero__trust-item">
                <span className="hero__trust-icon">
                  <Icon name={t.icon} size={18} />
                </span>
                <span className="hero__trust-label">{t.label}</span>
              </li>
            ))}
            <li
              className={`hero__trust-item hero__trust-item--live hero__trust-item--${status.open ? 'open' : 'closed'}`}
              aria-live="polite"
            >
              <span className="hero__trust-icon hero__trust-icon--live" aria-hidden="true">
                <span className={`hero__pulse hero__pulse--${status.open ? 'open' : 'closed'}`} />
              </span>
              <span className="hero__trust-label">{status.heroLabel}</span>
            </li>
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__media-frame">
            {photoFailed ? (
              <div className="hero__photo-fallback" role="img" aria-label="פיצה רומי">
                <Icon name="romi" size={80} />
                <span className="hero__photo-fallback-text">פיצה רומי</span>
              </div>
            ) : (
              <picture>
                <source srcSet="/images/pizza/hero-pizza.webp" type="image/webp" />
                <img
                  src="/images/pizza/hero-pizza.jpg"
                  alt="פיצה משפחתית טרייה מהתנור של פיצה רומי"
                  className="hero__photo"
                  width="1280"
                  height="960"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  onError={() => setPhotoFailed(true)}
                />
              </picture>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
