// Shared helpers and contact details.

/** Path to a file in public/img, relative to the deployed base. */
export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`;

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const CONTACT = {
  phone: '+91 86104 51720',
  tel: 'tel:+918610451720',
  whatsapp: 'https://wa.me/918610451720',
  email: 'info@novassea.com',
};

export const NAV = [
  ['subperiosteal', 'Subperiosteal'],
  ['implants', 'Implants'],
  ['process', 'Process'],
  ['materials', 'Materials'],
  ['quality', 'Quality'],
  ['contact', 'Contact'],
];
