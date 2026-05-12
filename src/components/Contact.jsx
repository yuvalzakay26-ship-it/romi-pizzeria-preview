import Icon from './Icon';
import { waLink, waMessages, MAPS_URL, PHONE_DIAL, PHONE_DISPLAY } from '../lib/whatsapp';
import './Contact.css';

export default function Contact() {
  return (
    <section className="contact section section--cream" id="contact">
      <div className="container">
        <div className="contact__head" data-reveal>
          <span className="eyebrow">בואו להזמין</span>
          <h2 className="section-title">ההזמנה במרחק שיחה</h2>
          <p className="contact__address ltr">
            <span className="contact__address-pin" aria-hidden="true">
              <Icon name="pin" size={16} />
            </span>
            <span>צמח השדה 29, מעלה אדומים</span>
          </p>
          <p className="section-sub">
            ההזמנה הקלה והמהירה ביותר — שיחה ישירה, בלי אפליקציה, בלי עמלות, בלי המתנה למשלוח שמעדיף הזמנה אחרת.
          </p>
        </div>

        <div className="contact__grid">
          <a
            href={waLink(waMessages.contact)}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card contact__card--primary"
            data-reveal
          >
            <span className="contact__icon">
              <Icon name="whatsapp" size={24} />
            </span>
            <div className="contact__body">
              <span className="contact__label">וואטסאפ</span>
              <span className="contact__value ltr">{PHONE_DISPLAY}</span>
              <span className="contact__hint">תגובה תוך דקות</span>
            </div>
            <Icon name="arrowLeft" size={18} />
          </a>

          <a href={`tel:${PHONE_DIAL}`} className="contact__card" data-reveal data-reveal-delay="1">
            <span className="contact__icon">
              <Icon name="phone" size={22} />
            </span>
            <div className="contact__body">
              <span className="contact__label">חיוג ישיר</span>
              <span className="contact__value ltr">{PHONE_DISPLAY}</span>
              <span className="contact__hint">שעות פעילות בלבד</span>
            </div>
            <Icon name="arrowLeft" size={18} />
          </a>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card"
            aria-label="פתח את כתובת פיצה רומי בגוגל מפות"
            data-reveal
            data-reveal-delay="2"
          >
            <span className="contact__icon">
              <Icon name="pin" size={22} />
            </span>
            <div className="contact__body">
              <span className="contact__label">כתובת</span>
              <span className="contact__value">צמח השדה 29</span>
              <span className="contact__hint">פתח במפות</span>
            </div>
            <Icon name="arrowLeft" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
