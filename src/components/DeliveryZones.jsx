import Icon from './Icon';
import { zones, orderMinimums } from '../data/zones';
import './DeliveryZones.css';

export default function DeliveryZones() {
  const city = zones.find((z) => z.free);
  const others = zones.filter((z) => !z.free);
  const bases = zones.filter((z) => z.base);

  return (
    <section className="zones section section--soft" id="zones">
      <div className="container">
        <div className="zones__head" data-reveal>
          <span className="eyebrow">אזורי משלוח</span>
          <h2 className="section-title">אנחנו מגיעים אליך</h2>
          <p className="section-sub">
            משלוח חינם בכל מעלה אדומים ועד 40 דקות. תוספת קבועה של ₪15 לקידר ולמחנות הסמוכים —
            כולל משלוח לבסיסי מג״ב שלא כולם מסכימים לעשות.
          </p>
        </div>

        <div className="zones__layout">
          {/* Free city zone — featured card */}
          <article className="zones__hero" data-reveal>
            <header className="zones__hero-head">
              <span className="chip chip--success">משלוח חינם</span>
              <h3 className="zones__hero-title">{city.name}</h3>
            </header>
            <p className="zones__hero-sub">
              עד 40 דקות מהזמן ההזמנה. בלי דמי משלוח, בלי הפתעות בקופה.
            </p>
            <ul className="zones__hero-stats">
              <li>
                <span className="zones__stat-num ltr">₪0</span>
                <span className="zones__stat-label">דמי משלוח</span>
              </li>
              <li>
                <span className="zones__stat-num">~40</span>
                <span className="zones__stat-label">דקות בממוצע</span>
              </li>
              <li>
                <span className="zones__stat-num ltr">₪{orderMinimums.city}</span>
                <span className="zones__stat-label">מינימום הזמנה</span>
              </li>
            </ul>
          </article>

          {/* Other zones list */}
          <article className="zones__list" data-reveal data-reveal-delay="1">
            <header className="zones__list-head">
              <h3 className="zones__list-title">אזורים נוספים</h3>
              <span className="zones__list-sub">משלוח קבוע ₪15</span>
            </header>
            <ul className="zones__list-items">
              {others.map((z) => (
                <li key={z.id} className="zones__row">
                  <span className="zones__row-pin">
                    <Icon name={z.base ? 'shield' : 'pin'} size={16} />
                  </span>
                  <div className="zones__row-text">
                    <span className="zones__row-name">{z.name}</span>
                    <span className="zones__row-meta">{z.eta}</span>
                  </div>
                  <span className="zones__row-fee ltr">{z.feeLabel}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className="zones__note" data-reveal>
          <span className="zones__note-icon">
            <Icon name="shield" size={20} />
          </span>
          <div>
            <h4 className="zones__note-title">משלוח לבסיסי מג״ב — מומחיות הבית</h4>
            <p className="zones__note-body">
              נחשון, ישי ומחוז ש״י — מקומות שרוב הפיצריות בעיר לא מתחייבות עליהם.
              אצלנו ברור: גם בערב לבסיס, גם בארגז משותף, גם תוך ההגעה לזמן.
              מינימום הזמנה לאזורים אלו: ₪{orderMinimums.other}.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
