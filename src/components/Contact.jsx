import Icon from './Icon';
import { waLink, waMessages, PHONE_DIAL, PHONE_DISPLAY } from '../lib/whatsapp';
import './Contact.css';

export default function Contact() {
  return (
    <section className="contact section section--cream" id="contact">
      <div className="container">
        <div className="contact__head">
          <span className="eyebrow">בואו להזמין</span>
          <h2 className="section-title">פיצה רומי, צמח השדה 29, מעלה אדומים</h2>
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

          <a href={`tel:${PHONE_DIAL}`} className="contact__card">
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

          <a href="#menu" className="contact__card">
            <span className="contact__icon">
              <Icon name="pin" size={22} />
            </span>
            <div className="contact__body">
              <span className="contact__label">לתפריט</span>
              <span className="contact__value">37 פריטים, מחירים מעודכנים</span>
              <span className="contact__hint">קפיצה לסעיף ההזמנה</span>
            </div>
            <Icon name="arrowDown" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
