import Icon from './Icon';
import { waLink, waMessages } from '../lib/whatsapp';
import './Hero.css';

const trustItems = [
  { icon: 'kosher', label: 'כשר מהדרין' },
  { icon: 'stone', label: 'אפייה על אבן' },
  { icon: 'truck', label: 'משלוח חינם בעיר' },
  { icon: 'moon', label: 'פתוח במוצ״ש מ-20:25' },
];

export default function Hero() {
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
          <div className="hero__media-frame">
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
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
