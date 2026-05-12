import { useEffect, useState } from 'react';
import Icon from './Icon';
import { pizzas, pastries, drinks } from '../data/menu';
import { waLink, waMessages, PHONE_DIAL, PHONE_DISPLAY } from '../lib/whatsapp';
import './Menu.css';

const navChips = [
  { href: '#pizzas',   label: 'פיצות',           count: pizzas.length },
  { href: '#pastries', label: 'מאפים תימניים',   count: pastries.length, accent: true },
  { href: '#drinks',   label: 'שתייה',           count: 21 },
];

const flagshipPizzas = pizzas.filter((p) => p.section === 'flagship');
const classicPizzas = pizzas.filter((p) => p.section === 'classic');

const drinkGroups = [
  {
    key: 'large',
    label: drinks.large.label,
    priceLabel: drinks.large.priceLabel,
    price: drinks.large.price,
    items: drinks.large.items,
    gridClass: 'menu__drinks-list--cols-3',
  },
  {
    key: 'small-cans',
    label: 'קטנים ופחיות',
    priceLabel: drinks.small.priceLabel,
    price: drinks.small.price,
    items: [
      ...drinks.small.items.map((it) => ({ ...it, subtype: 'בקבוק' })),
      ...drinks.cans.items.map((it) => ({ ...it, subtype: 'פחית' })),
    ],
    gridClass: 'menu__drinks-list--cols-2',
  },
];

export default function Menu() {
  const [activeId, setActiveId] = useState('pizzas');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const ids = ['pizzas', 'pastries', 'drinks'];
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (targets.length === 0) return;

    const visibility = new Map(ids.map((id) => [id, 0]));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          visibility.set(e.target.id, e.intersectionRatio);
        });
        let bestId = null;
        let bestRatio = 0;
        visibility.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId && bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <section className="menu section" id="menu">
      <div className="container">
        <div className="menu__head" data-reveal>
          <span className="eyebrow">התפריט</span>
          <h2 className="section-title">מה אוכלים היום?</h2>
          <p className="section-sub">
            כל המחירים מעודכנים. אפשר להזמין כל פריט ישירות בוואטסאפ.
          </p>
        </div>

        <nav className="menu__nav" aria-label="מעבר בין קטגוריות">
          {navChips.map((c) => {
            const targetId = c.href.replace('#', '');
            const isActive = targetId === activeId;
            return (
              <a
                key={c.href}
                href={c.href}
                className={`menu__chip ${c.accent ? 'menu__chip--accent' : ''} ${isActive ? 'menu__chip--active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <span>{c.label}</span>
                <span className="menu__chip-count">{c.count}</span>
              </a>
            );
          })}
        </nav>

        {/* === Pizzas === */}
        <div className="menu__group" id="pizzas">
          <div className="menu__drinks-inner">
            <header className="menu__group-head">
              <h3 className="menu__group-title">פיצות</h3>
              <span className="menu__group-sub">11 פריטים · ממשולש ועד מגש משפחתי</span>
            </header>

            <div className="menu__drinks-block">
              <div className="menu__drinks-block-head">
                <span className="menu__drinks-block-name">הדגלים שלנו</span>
                <span className="menu__drinks-block-price">המוצרים המצולמים בתפריט</span>
              </div>
              <ul className="menu__pizza-grid">
                {flagshipPizzas.map((item, idx) => (
                  <PizzaCard key={item.id} item={item} eager={idx === 0} />
                ))}
              </ul>
            </div>

            <div className="menu__drinks-block">
              <div className="menu__drinks-block-head">
                <span className="menu__drinks-block-name">משולש לכל ארוחה</span>
                <span className="menu__drinks-block-price">הקלאסיקות לארוחה מהירה</span>
              </div>
              <ul className="menu__drinks-list menu__drinks-list--cols-2">
                {classicPizzas.map((item) => (
                  <MenuRow key={item.id} item={item} price={item.price} />
                ))}
              </ul>
            </div>
          </div>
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
          <div className="menu__drinks-inner">
            <header className="menu__group-head">
              <h3 className="menu__group-title">שתייה</h3>
              <span className="menu__group-sub">21 מבחר · בקבוקים גדולים, קטנים ופחיות</span>
            </header>

            {drinkGroups.map((group) => (
              <div key={group.key} className="menu__drinks-block">
                <div className="menu__drinks-block-head">
                  <span className="menu__drinks-block-name">{group.label}</span>
                  <span className="menu__drinks-block-price">{group.priceLabel} לפריט</span>
                </div>
                <ul className={`menu__drinks-list ${group.gridClass}`}>
                  {group.items.map((it) => (
                    <MenuRow key={it.id} item={it} price={group.price} />
                  ))}
                  {group.key === 'large' && (
                    <li className="menu__drink menu__drink--filler" role="presentation">
                      <span className="menu__drink-filler-text">
                        משלוח חינם מעל ₪74 ·{' '}
                        <a
                          href={`tel:${PHONE_DIAL}`}
                          className="menu__drink-filler-phone ltr"
                          aria-label={`התקשרו לפיצה רומי — ${PHONE_DISPLAY}`}
                        >
                          {PHONE_DISPLAY}
                        </a>
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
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

function MenuRow({ item, price }) {
  return (
    <li className="menu__drink">
      <span className="menu__drink-name">
        {item.name}
        {item.subtype && <span className="menu__drink-tag"> · {item.subtype}</span>}
      </span>
      <span className="menu__drink-price ltr">₪{price}</span>
      <a
        href={waLink(waMessages.item(item.name, price))}
        target="_blank"
        rel="noopener noreferrer"
        className="menu__drink-order"
        aria-label={`הזמן ${item.name} בוואטסאפ`}
      >
        <Icon name="whatsapp" size={14} />
        <span>הזמן</span>
      </a>
    </li>
  );
}

function PizzaCard({ item, eager = false }) {
  const oos = item.outOfStock;
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <li className={`menu__pizza-card${oos ? ' menu__pizza-card--oos' : ''}`}>
      <div className="menu__pizza-card-media">
        {imgFailed ? (
          <div className="menu__pizza-card-fallback" aria-hidden="true">
            <Icon name="romi" size={44} />
          </div>
        ) : (
          <picture>
            {item.imageWebp && <source type="image/webp" srcSet={item.imageWebp} />}
            <img
              src={item.image}
              alt={item.imageAlt || item.name}
              width="600"
              height="450"
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setImgFailed(true)}
            />
          </picture>
        )}
      </div>
      <div className="menu__pizza-card-body">
        <div className="menu__pizza-card-head">
          <h4 className="menu__pizza-card-name">{item.name}</h4>
          {item.popular && <span className="chip chip--popular">פופולרי</span>}
        </div>
        {item.desc && <p className="menu__pizza-card-desc">{item.desc}</p>}
        <div className="menu__pizza-card-foot">
          <span className="menu__pizza-card-price ltr">₪{item.price}</span>
          {oos ? (
            <span className="menu__item-oos">אזל מהמלאי</span>
          ) : (
            <a
              href={waLink(waMessages.item(item.name, item.price))}
              target="_blank"
              rel="noopener noreferrer"
              className="menu__item-order"
              aria-label={`הזמן ${item.name} בוואטסאפ`}
            >
              <Icon name="whatsapp" size={16} />
              <span>הזמן</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
