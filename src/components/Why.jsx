import Icon from './Icon';
import './Why.css';

const reasons = [
  {
    icon: 'stone',
    title: 'אפייה על אבן',
    body: 'אבן חמה, בצק שעוטף את הגבינה — הטעם של פיצה אמיתית, לא תעשייתית.',
  },
  {
    icon: 'cheese',
    title: '100% גבינה',
    body: 'בלי קיצורי דרך, בלי תחליפים. הגבינה שאתם מרגישים היא בדיוק הגבינה ששמנו.',
  },
  {
    icon: 'kosher',
    title: 'כשר מהדרין',
    body: 'תעודת הכשרות גלויה תמיד. אנחנו מבשלים בשביל כל מעלה אדומים — בלי פשרות.',
  },
  {
    icon: 'truck',
    title: 'משלוח חינם בעיר',
    body: 'חינם בכל מעלה אדומים, ₪15 לקידר ולמחנות הסמוכים. בלי הפתעות בקופה.',
  },
];

export default function Why() {
  return (
    <section className="why section section--soft">
      <div className="container">
        <div className="why__head" data-reveal>
          <span className="eyebrow">למה פיצה רומי</span>
          <h2 className="section-title">
            פיצה אמיתית. אנשים אמיתיים.
            <br />
            שירות שמרגישים.
          </h2>
        </div>

        <ul className="why__grid">
          {reasons.map((r, idx) => (
            <li
              key={r.title}
              className="why__card"
              data-reveal
              data-reveal-delay={Math.min(idx, 4)}
            >
              <span className="why__icon">
                <Icon name={r.icon} size={24} />
              </span>
              <h3 className="why__card-title">{r.title}</h3>
              <p className="why__card-body">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
