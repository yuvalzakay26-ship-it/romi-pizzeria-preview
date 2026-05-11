import { useState, useEffect } from 'react';
import Icon from './Icon';
import { pizzas, pastries, drinks } from '../data/menu';
import { waLink, waMessages } from '../lib/whatsapp';
import './Menu.css';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

const navChips = [
  { href: '#pizzas',   label: 'פיצות',           count: pizzas.length },
  { href: '#pastries', label: 'מאפים תימניים',   count: pastries.length, accent: true },
  { href: '#drinks',   label: 'שתייה',           count: 21 },
];

export default function Menu() {
  return (
    <section className="menu section" id="menu">
      <div className="container">
        <div className="menu__head">
          <span className="eyebrow">התפריט</span>
          <h2 className="section-title">מה אוכלים היום?</h2>
          <p className="section-sub">
            כל המחירים מעודכנים. אפשר להזמין כל פריט ישירות בוואטסאפ.
          </p>
        </div>

        <nav className="menu__nav" aria-label="מעבר בין קטגוריות">
          {navChips.map((c) => (
            <a key={c.href} href={c.href} className={`menu__chip ${c.accent ? 'menu__chip--accent' : ''}`}>
              <span>{c.label}</span>
              <span className="menu__chip-count">{c.count}</span>
            </a>
          ))}
        </nav>

        {/* === Pizzas === */}
        <div className="menu__group" id="pizzas">
          <header className="menu__group-head">
            <h3 className="menu__group-title">פיצות</h3>
            <span className="menu__group-sub">11 פריטים · ממשולש ועד מגש משפחתי</span>
          </header>
          <div className="menu__banner" aria-hidden="true">
            <picture>
              <source srcSet="/images/personal-pizza.webp" type="image/webp" />
              <img
                src="/images/personal-pizza.jpg"
                alt=""
                className="menu__banner-img"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <ul className="menu__items">
            {pizzas.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </ul>
        </div>

        {/* === Yemenite pastries (visually distinct) === */}
        <div className="menu__group menu__group--feature" id="pastries">
          <header className="menu__group-head menu__group-head--feature">
            <div>
              <span className="menu__group-flag">המיוחדים שלנו</span>
              <h3 className="menu__group-title">מאפים תימניים</h3>
              <p className="menu__group-tagline">
                קאדה ומלאווח מהאבן — מסורת תימנית אמיתית, לצד פיצה איטלקית. הפריטים
                שאי אפשר למצוא באף פיצרייה אחרת במעלה אדומים.
              </p>
            </div>
            <span className="menu__group-mark" aria-hidden="true">
              <Icon name="spark" size={28} />
            </span>
          </header>
          <ul className="menu__items menu__items--feature">
            {pastries.map((item) => (
              <MenuItem key={item.id} item={item} feature />
            ))}
          </ul>
        </div>

        {/* === Drinks === */}
        <div className="menu__group" id="drinks">
          <header className="menu__group-head">
            <h3 className="menu__group-title">שתייה</h3>
            <span className="menu__group-sub">21 מבחר · בקבוקים גדולים, קטנים ופחיות</span>
          </header>
          <div className="menu__banner" aria-hidden="true">
            <picture>
              <source srcSet="/images/drinks.webp" type="image/webp" />
              <img
                src="/images/drinks.jpg"
                alt=""
                className="menu__banner-img"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          {Object.values(drinks).map((cat) => (
            <div key={cat.label} className="menu__drinks-block">
              <div className="menu__drinks-block-head">
                <span className="menu__drinks-block-name">{cat.label}</span>
                <span className="menu__drinks-block-price">{cat.priceLabel} לפריט</span>
              </div>
              <ul className="menu__drinks-grid">
                {cat.items.map((it) => (
                  <DrinkCard key={it.id} item={it} price={cat.price} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="menu__footnote">
          התפריט מבוסס על המידע המעודכן באתר ההזמנות של פיצה רומי. תיאורים והרכבי תוספות
          יותאמו לפי בחירת בעל העסק לפני העלאה לאוויר.
        </p>
      </div>
    </section>
  );
}

function MenuItem({ item, feature = false }) {
  const oos = item.outOfStock;
  const label = oos ? 'אזל מהמלאי' : 'הזמן';
  const hasImage = Boolean(item.image);

  return (
    <li className={`menu__item ${feature ? 'menu__item--feature' : ''} ${oos ? 'menu__item--oos' : ''} ${hasImage ? 'menu__item--with-image' : ''}`}>
      {hasImage && (
        <div className="menu__item-media">
          <picture>
            {item.imageWebp && <source srcSet={item.imageWebp} type="image/webp" />}
            <img
              src={item.image}
              alt={item.imageAlt || item.name}
              className="menu__item-img"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      )}
      <div className="menu__item-body">
        <div className="menu__item-head">
          <div className="menu__item-title-row">
            <h4 className="menu__item-name">{item.name}</h4>
            <div className="menu__item-tags">
              {item.popular && <span className="chip chip--popular">פופולרי</span>}
              {item.signature && <span className="chip chip--gold">חתימת הבית</span>}
            </div>
          </div>
          {item.desc && <p className="menu__item-desc">{item.desc}</p>}
        </div>
        <div className="menu__item-foot">
          <span className="menu__item-price ltr">₪{item.price}</span>
          {oos ? (
            <span className="menu__item-oos">{label}</span>
          ) : (
            <a
              href={waLink(waMessages.item(item.name, item.price))}
              target="_blank"
              rel="noopener noreferrer"
              className="menu__item-order"
              aria-label={`הזמן ${item.name} בוואטסאפ`}
            >
              <Icon name="whatsapp" size={16} />
              <span>{label}</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function DrinkCard({ item, price }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const hasHover = useMediaQuery('(hover: hover)');

  const toggle = () => setIsFlipped((v) => !v);

  const handleClick = () => {
    if (!hasHover) toggle();
  };

  const handleKeyDown = (e) => {
    if (!hasHover && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <li
      className={`menu__drink-flip${isFlipped ? ' is-flipped' : ''}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={!hasHover ? 'button' : undefined}
      tabIndex={!hasHover ? 0 : undefined}
      aria-pressed={!hasHover ? isFlipped : undefined}
    >
      <div className="menu__drink-flip-inner">
        <div className="menu__drink-face menu__drink-face--front" aria-hidden={isFlipped}>
          {item.image && (
            <div className="menu__drink-image">
              <picture>
                {item.imageWebp && <source srcSet={item.imageWebp} type="image/webp" />}
                <img
                  src={item.image}
                  alt={item.imageAlt || item.name}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          )}
        </div>
        <div
          className="menu__drink-face menu__drink-face--back"
          aria-hidden={!hasHover && !isFlipped}
        >
          <h4 className="menu__drink-name">{item.name}</h4>
          <p className="menu__drink-price ltr">₪{price}</p>
          <a
            className="menu__drink-cta"
            href={waLink(waMessages.item(item.name, price))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`הזמן ${item.name} בוואטסאפ`}
            onClick={(e) => e.stopPropagation()}
          >
            <Icon name="whatsapp" size={14} />
            <span>הזמן</span>
          </a>
        </div>
      </div>
    </li>
  );
}
