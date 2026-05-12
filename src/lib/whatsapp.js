export const WHATSAPP_NUMBER = '972539372318';
export const PHONE_DIAL = '+972539372318';
export const PHONE_DISPLAY = '053-9372318';

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  navbar: 'היי, אשמח להזמין משהו.',
  hero: 'היי פיצה רומי! ראיתי את האתר ואשמח להזמין.',
  contact: 'שלום, ראיתי את האתר שלכם ורציתי להזמין',
  zone: (zoneName) => `היי, רציתי לוודא משלוח ל${zoneName}.`,
  item: (name, price) => `היי, אשמח להזמין ${name} — ₪${price}`,
};

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('פיצה רומי צמח השדה 29 מעלה אדומים');
