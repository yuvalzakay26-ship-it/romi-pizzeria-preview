import { useEffect, useState } from 'react';
import Icon from './Icon';
import { weekHours, getOpenStatus } from '../data/hours';
import './Hours.css';

export default function Hours() {
  const [status, setStatus] = useState(() => getOpenStatus());
  const [todayIdx, setTodayIdx] = useState(() =>
    new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })).getDay()
  );

  useEffect(() => {
    const refresh = () => {
      setStatus(getOpenStatus());
      setTodayIdx(
        new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' })).getDay()
      );
    };
    refresh();
    const id = setInterval(refresh, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hours section" id="hours">
      <div className="container">
        <div className="hours__head">
          <span className="eyebrow">שעות פתיחה</span>
          <h2 className="section-title">מתי אנחנו עובדים בשבילכם</h2>
        </div>

        <div className="hours__card">
          <div className="hours__status">
            <span className={`hours__pulse hours__pulse--${status.open ? 'open' : 'closed'}`} aria-hidden="true" />
            <div className="hours__status-text">
              <span className="hours__status-label">{status.label}</span>
              <span className="hours__status-detail">{status.detail}</span>
            </div>
          </div>

          <ul className="hours__list">
            {weekHours.map((row) => {
              const isToday = row.dayIndex === todayIdx;
              const isMotzash = !!row.motzashOpen;
              return (
                <li
                  key={row.day}
                  className={
                    `hours__row ${isToday ? 'hours__row--today' : ''} ${isMotzash ? 'hours__row--motzash' : ''} ${row.closed ? 'hours__row--closed' : ''}`
                  }
                >
                  <span className="hours__row-day">
                    {row.day}
                    {isToday && <span className="hours__today-flag">היום</span>}
                  </span>
                  <span className="hours__row-hours ltr">{row.hours}</span>
                  {row.sub && <span className="hours__row-sub">{row.sub}</span>}
                </li>
              );
            })}
          </ul>

          <div className="hours__motzash">
            <span className="hours__motzash-icon">
              <Icon name="moon" size={18} />
            </span>
            <p className="hours__motzash-text">
              <strong>מוצ״ש 20:25</strong> — פותחים מיד עם צאת השבת, בדיוק כשמעלה אדומים רעבה
              לפיצה. ההזמנות מתקבלות ראשון-ראשון.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
