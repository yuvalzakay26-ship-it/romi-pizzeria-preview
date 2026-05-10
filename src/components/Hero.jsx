import { useState } from 'react';
import Icon from './Icon';
import { waLink, waMessages } from '../lib/whatsapp';
import './Hero.css';

const HERO_PHOTO = 'https://img.mishlohim.co.il/menus/7835824/73a8ce8eee654bb5a702f7b9b1fb6f15_3.JPG';

const trustItems = [
  { icon: 'kosher', label: 'כשר מהדרין' },
  { icon: 'stone', label: 'אפייה על אבן' },
  { icon: 'truck', label: 'משלוח חינם בעיר' },
  { icon: 'moon', label: 'פתוח במוצ״ש מ-20:25' },
];

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);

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
            {trustItems.map((t) => (
              <li key={t.label} className="hero__trust-item">
                <span className="hero__trust-icon">
                  <Icon name={t.icon} size={18} />
                </span>
                <span className="hero__trust-label">{t.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__photo-wrap">
            {photoFailed ? (
              <HeroPhotoFallback />
            ) : (
              <img
                src={HERO_PHOTO}
                alt="מאפה ביתי של פיצה רומי על אבן"
                className="hero__photo"
                loading="eager"
                onError={() => setPhotoFailed(true)}
              />
            )}
            <div className="hero__badge">
              <span className="hero__badge-row">
                <Icon name="star" size={14} />
                <span>5.0 / 5</span>
              </span>
              <span className="hero__badge-sub">דירוג לקוחות</span>
            </div>
            <div className="hero__price-tag">
              <span className="hero__price-tag-label">משפחתית מ-</span>
              <span className="hero__price-tag-num ltr">₪74</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroPhotoFallback() {
  // a calm, on-brand illustrated placeholder — not a generic stock photo
  return (
    <div className="hero__photo-fallback" role="img" aria-label="מקום שמור לתמונה של המאפה">
      <svg viewBox="0 0 400 400" className="hero__photo-fallback-svg">
        <defs>
          <radialGradient id="g1" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#fdf3df" />
            <stop offset="100%" stopColor="#f1d9a8" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="170" fill="url(#g1)" />
        <circle cx="200" cy="200" r="170" fill="none" stroke="#c72d27" strokeOpacity="0.18" strokeWidth="2" />
        <circle cx="135" cy="160" r="14" fill="#c72d27" opacity="0.85" />
        <circle cx="245" cy="145" r="11" fill="#c72d27" opacity="0.85" />
        <circle cx="225" cy="245" r="13" fill="#c72d27" opacity="0.85" />
        <circle cx="155" cy="240" r="10" fill="#c72d27" opacity="0.85" />
        <circle cx="200" cy="190" r="8" fill="#c72d27" opacity="0.85" />
        <circle cx="170" cy="195" r="5" fill="#86a35a" opacity="0.9" />
        <circle cx="230" cy="200" r="5" fill="#86a35a" opacity="0.9" />
        <circle cx="200" cy="225" r="5" fill="#86a35a" opacity="0.9" />
      </svg>
      <span className="hero__photo-fallback-note">תמונת הפיצה תועלה ע״י העסק</span>
    </div>
  );
}
