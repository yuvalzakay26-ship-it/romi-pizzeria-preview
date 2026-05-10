export const WHATSAPP_NUMBER = '972539372318';
export const PHONE_DIAL = '+972539372318';
export const PHONE_DISPLAY = '053-9372318';

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  navbar: 'היי, אשמח להזמין משהו.',
  hero: 'היי פיצה רומי! ראיתי את האתר ואשמח להזמין.',
  contact: 'היי, רוצה לדבר על הזמנה.',
  zone: (zoneName) => `היי, רציתי לוודא משלוח ל${zoneName}.`,
  item: (name, price) => `היי, אשמח להזמין ${name} — ₪${price}`,
};
