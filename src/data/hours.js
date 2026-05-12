export const weekHours = [
  { day: 'ראשון',  hours: '12:00 – 23:00', dayIndex: 0 },
  { day: 'שני',    hours: '12:00 – 23:00', dayIndex: 1 },
  { day: 'שלישי',  hours: '12:00 – 23:00', dayIndex: 2 },
  { day: 'רביעי',  hours: '12:00 – 23:00', dayIndex: 3 },
  { day: 'חמישי',  hours: '12:00 – 23:00', dayIndex: 4 },
  { day: 'שישי',   hours: 'סגור למשלוחים',  dayIndex: 5, closed: true },
  { day: 'שבת',    hours: '20:25 – 23:59',  dayIndex: 6, motzashOpen: true, sub: 'פתוח מיד עם צאת השבת' },
];

// Reasonable approximation — does not account for the Hebrew calendar / zmanim.
// The paid build wires real zmanim logic per project deliverables doc.
export function getOpenStatus(date = new Date()) {
  const israelNow = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Jerusalem' }));
  const day = israelNow.getDay();
  const minutes = israelNow.getHours() * 60 + israelNow.getMinutes();

  if (day >= 0 && day <= 4) {
    if (minutes >= 12 * 60 && minutes < 23 * 60) {
      return { open: true, label: 'פתוח עכשיו', detail: 'סגירה ב-23:00', heroLabel: 'פתוח עכשיו · משלוח 40 דקות' };
    }
    if (minutes < 12 * 60) {
      return { open: false, label: 'סגור', detail: 'פותחים ב-12:00', heroLabel: 'פותח היום ב-12:00' };
    }
    return { open: false, label: 'סגור', detail: 'פותחים מחר ב-12:00', heroLabel: 'פותח מחר ב-12:00' };
  }
  if (day === 5) {
    return { open: false, label: 'סגור — פתיחה במוצ״ש', detail: 'מ-20:25 בערב', heroLabel: 'פותח במוצ״ש ב-20:25' };
  }
  if (day === 6) {
    if (minutes >= 20 * 60 + 25) {
      return { open: true, label: 'פתוח עכשיו', detail: 'סגירה ב-23:59', heroLabel: 'פתוח עכשיו · משלוח 40 דקות' };
    }
    return { open: false, label: 'סגור — פתיחה במוצ״ש', detail: 'מ-20:25 בערב', heroLabel: 'פותח במוצ״ש ב-20:25' };
  }
  return { open: false, label: 'סגור', detail: 'שעות הפעילות 12:00–23:00', heroLabel: 'פותח ב-12:00' };
}
