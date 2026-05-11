import { useState } from 'react';
import Icon from './Icon';
import { PHONE_DISPLAY } from '../lib/whatsapp';
import './Footer.css';

const LOGO_URL = 'https://files.mishloha.co.il/files/rest_logo/RLL_619731_1748179145213.png?v=2';

export default function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">
            {logoFailed ? (
              <Icon name="romi" size={40} />
            ) : (
              <img src={LOGO_URL} alt="" width="40" height="40" onError={() => setLogoFailed(true)} />
            )}
          </span>
          <div>
            <p className="footer__brand-name">פיצה רומי</p>
            <p className="footer__tagline">אפייה על אבן ו-100% גבינה</p>
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4 className="footer__col-title">פרטים</h4>
            <p className="footer__line">צמח השדה 29, מעלה אדומים</p>
            <p className="footer__line ltr">{PHONE_DISPLAY}</p>
            <p className="footer__line">פתוח א׳-ה׳ 12:00–23:00 · מוצ״ש 20:25–23:59</p>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">תקנים</h4>
            <span className="footer__kosher">
              <Icon name="kosher" size={16} />
              <span>כשר מהדרין</span>
            </span>
            <span className="footer__rating">
              <Icon name="star" size={14} />
              <span className="footer__rating-num ltr">5.0</span>
              <span className="footer__rating-note">דירוג גוגל</span>
            </span>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">ניווט</h4>
            <a href="#menu" className="footer__nav-link">תפריט</a>
            <a href="#zones" className="footer__nav-link">אזורי משלוח</a>
            <a href="#hours" className="footer__nav-link">שעות פתיחה</a>
            <a href="#contact" className="footer__nav-link">צור קשר</a>
          </div>
        </div>
      </div>

      <div className="footer__credit-bar">
        <div className="container footer__credit-inner">
          <p className="footer__copy">© פיצה רומי מעלה אדומים · כל הזכויות שמורות</p>
          <p className="footer__credit">
            אתר נבנה על-ידי{' '}
            <a
              href="https://yuvaldigital.co.il/he"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__credit-link"
            >
              יובל דיגיטל
            </a>
            <span className="footer__credit-sep">·</span>
            <a
              href="https://yuvaldigital.co.il/he"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__credit-link footer__credit-link--soft"
            >
              להזמנת אתר משלכם
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
