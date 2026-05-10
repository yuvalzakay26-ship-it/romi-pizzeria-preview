export const zones = [
  {
    id: 'maale-adumim',
    name: 'מעלה אדומים',
    feeLabel: 'חינם',
    free: true,
    eta: 'עד 40 דקות',
    note: 'מינימום הזמנה ₪74',
  },
  {
    id: 'kedar',
    name: 'קידר',
    feeLabel: '₪15',
    eta: 'משלוח רגיל',
  },
  {
    id: 'mishor',
    name: 'מישור אדומים',
    feeLabel: '₪15',
    eta: 'אזור התעשייה',
  },
  {
    id: 'nahshon',
    name: 'מחנה נחשון',
    feeLabel: '₪15',
    eta: 'מג״ב — משלוח לבסיס',
    base: true,
  },
  {
    id: 'yishai',
    name: 'מחנה ישי',
    feeLabel: '₪15',
    eta: 'מג״ב — משלוח לבסיס',
    base: true,
  },
  {
    id: 'mahoz-shai',
    name: 'מחוז ש״י',
    feeLabel: '₪15',
    eta: 'מג״ב — משלוח לבסיס',
    base: true,
  },
];

export const orderMinimums = {
  city: 74,
  other: 50,
};
