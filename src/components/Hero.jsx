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

        <div className="hero__media" aria-hidden="true">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 480"
      className="hero__art"
      role="img"
      aria-label="איור של פיצה על קרש עץ"
    >
      <defs>
        <radialGradient id="hero-board" cx="38%" cy="32%" r="78%">
          <stop offset="0%" stopColor="#d9a878" />
          <stop offset="55%" stopColor="#b07f4c" />
          <stop offset="100%" stopColor="#7e552e" />
        </radialGradient>
        <radialGradient id="hero-crust" cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#fce5b1" />
          <stop offset="78%" stopColor="#e7bf7a" />
          <stop offset="100%" stopColor="#b88242" />
        </radialGradient>
        <radialGradient id="hero-sauce" cx="50%" cy="48%" r="56%">
          <stop offset="0%" stopColor="#d7372f" />
          <stop offset="100%" stopColor="#9b2019" />
        </radialGradient>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fdf3df" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fdf3df" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* warm glow halo */}
      <circle cx="240" cy="240" r="230" fill="url(#hero-glow)" />

      {/* soft shadow beneath the board */}
      <ellipse cx="240" cy="438" rx="186" ry="12" fill="#3b2412" opacity="0.16" />

      {/* wooden board */}
      <circle cx="240" cy="240" r="198" fill="url(#hero-board)" />
      <circle
        cx="240"
        cy="240"
        r="198"
        fill="none"
        stroke="#5a3a1c"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />

      {/* wood grain */}
      <g stroke="#5a3a1c" strokeOpacity="0.16" strokeWidth="1.1" fill="none" strokeLinecap="round">
        <path d="M 70 180 Q 240 158 410 196" />
        <path d="M 58 240 Q 240 220 422 256" />
        <path d="M 70 300 Q 240 322 410 290" />
        <path d="M 100 360 Q 240 380 380 350" />
      </g>

      {/* board highlight */}
      <ellipse cx="170" cy="158" rx="98" ry="40" fill="#fff" opacity="0.10" />

      {/* pizza crust */}
      <circle cx="240" cy="232" r="158" fill="url(#hero-crust)" />
      <circle
        cx="240"
        cy="232"
        r="158"
        fill="none"
        stroke="#a06b32"
        strokeOpacity="0.35"
        strokeWidth="1.3"
      />

      {/* sauce */}
      <circle cx="240" cy="232" r="134" fill="url(#hero-sauce)" />

      {/* cheese blobs (cream) */}
      <g fill="#fde29c" opacity="0.92">
        <ellipse cx="192" cy="196" rx="26" ry="16" />
        <ellipse cx="274" cy="186" rx="22" ry="14" transform="rotate(-12 274 186)" />
        <ellipse cx="225" cy="240" rx="24" ry="14" transform="rotate(8 225 240)" />
        <ellipse cx="290" cy="258" rx="22" ry="15" transform="rotate(-6 290 258)" />
        <ellipse cx="186" cy="278" rx="24" ry="16" transform="rotate(14 186 278)" />
        <ellipse cx="252" cy="304" rx="20" ry="13" transform="rotate(-10 252 304)" />
      </g>

      {/* cheese melt highlights */}
      <g fill="#fff5d0" opacity="0.55">
        <ellipse cx="186" cy="190" rx="10" ry="5" />
        <ellipse cx="222" cy="234" rx="9" ry="4" />
        <ellipse cx="182" cy="272" rx="9" ry="4" />
      </g>

      {/* tomato / pepperoni rounds */}
      <g>
        <circle cx="166" cy="222" r="13" fill="#a3251d" />
        <circle cx="166" cy="222" r="13" fill="#c8362c" opacity="0.5" />
        <circle cx="298" cy="218" r="11.5" fill="#a3251d" />
        <circle cx="298" cy="218" r="11.5" fill="#c8362c" opacity="0.5" />
        <circle cx="218" cy="294" r="12.5" fill="#a3251d" />
        <circle cx="218" cy="294" r="12.5" fill="#c8362c" opacity="0.5" />
        <circle cx="282" cy="296" r="10.5" fill="#a3251d" />
        <circle cx="282" cy="296" r="10.5" fill="#c8362c" opacity="0.5" />
      </g>

      {/* basil leaves */}
      <g fill="#56823a">
        <ellipse cx="240" cy="174" rx="6" ry="11" transform="rotate(18 240 174)" />
        <ellipse cx="202" cy="252" rx="5.5" ry="10" transform="rotate(-32 202 252)" />
        <ellipse cx="268" cy="238" rx="5.5" ry="10" transform="rotate(46 268 238)" />
        <ellipse cx="246" cy="328" rx="5.5" ry="10" transform="rotate(8 246 328)" />
      </g>
      <g fill="#3f6128" opacity="0.6">
        <path d="M 240 174 L 240 184" stroke="#3f6128" strokeWidth="0.8" />
      </g>

      {/* tiny char specks on crust ring */}
      <g fill="#7a4c1f" opacity="0.6">
        <circle cx="120" cy="200" r="1.5" />
        <circle cx="350" cy="186" r="1.4" />
        <circle cx="364" cy="280" r="1.5" />
        <circle cx="138" cy="316" r="1.4" />
        <circle cx="252" cy="98" r="1.3" />
      </g>
    </svg>
  );
}
