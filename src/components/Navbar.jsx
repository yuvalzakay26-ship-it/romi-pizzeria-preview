import { useEffect, useState } from 'react';
import Icon from './Icon';
import { waLink, waMessages } from '../lib/whatsapp';
import './Navbar.css';

const LOGO_URL = 'https://files.mishloha.co.il/files/rest_logo/RLL_619731_1748179145213.png?v=2';

const navLinks = [
  { href: '#menu', label: 'תפריט' },
  { href: '#zones', label: 'אזורי משלוח' },
  { href: '#hours', label: 'שעות פתיחה' },
  { href: '#contact', label: 'צור קשר' },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const close = () => setDrawerOpen(false);

  return (
    <>
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" onClick={close} aria-label="פיצה רומי — לראש העמוד">
          <span className="navbar__logo">
            {logoFailed ? (
              <Icon name="romi" size={36} />
            ) : (
              <img
                src={LOGO_URL}
                alt=""
                width="36"
                height="36"
                onError={() => setLogoFailed(true)}
                loading="eager"
              />
            )}
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">פיצה רומי</span>
            <span className="navbar__brand-sub">מעלה אדומים</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="ראשי">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="navbar__link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href={waLink(waMessages.navbar)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--small navbar__cta"
          >
            <Icon name="whatsapp" size={18} />
            <span>הזמנה בוואטסאפ</span>
          </a>
          <button
            type="button"
            className="navbar__burger"
            aria-label="פתח תפריט"
            aria-expanded={drawerOpen}
            aria-controls="navbar-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" size={24} />
          </button>
        </div>
      </div>
    </header>

      <div
        id="navbar-drawer"
        className={`navbar__drawer ${drawerOpen ? 'navbar__drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="תפריט ניווט"
        aria-hidden={!drawerOpen}
      >
        <div className="navbar__drawer-inner">
          <div className="navbar__drawer-head">
            <span className="navbar__brand-name">פיצה רומי</span>
            <button
              type="button"
              className="navbar__drawer-close"
              aria-label="סגירת תפריט"
              onClick={close}
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          <ul className="navbar__drawer-list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="navbar__drawer-link" onClick={close}>
                  {l.label}
                  <Icon name="arrowLeft" size={18} />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waLink(waMessages.navbar)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--block navbar__drawer-cta"
            onClick={close}
          >
            <Icon name="whatsapp" size={18} />
            <span>הזמנה בוואטסאפ</span>
          </a>
        </div>
        <button
          type="button"
          className="navbar__drawer-backdrop"
          aria-label="סגור תפריט"
          onClick={close}
          tabIndex={drawerOpen ? 0 : -1}
        />
      </div>
    </>
  );
}
