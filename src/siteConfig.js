// Shared site details. Change contact info or links here and every page picks it up.

export const ORG_NAME = 'Samfely Afterschool Program';
export const PUBLIC_EMAIL = 'info@samfely.org';
export const PUBLIC_PHONE = '(718) 708-1990';
export const PUBLIC_PHONE_TEL = 'tel:+17187081990';
export const ADDRESS_LINES = ['110 Lenox Road', 'Brooklyn, NY 11226'];

export const ENROLL_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfqaDDM6_VE82kpKdMeB6MzzeosbjTRSxlKp6bc7NaPeMVHNg/viewform';
export const VOLUNTEER_URL = 'https://forms.gle/WQihAnkFv8xNRhEb7';

// TODO(donate): set this to Samfely's donation page URL.
// Until it is set, every Donate button opens an email to info@samfely.org instead.
export const DONATE_URL = '';

export const DONATE_HREF = DONATE_URL || `mailto:${PUBLIC_EMAIL}?subject=${encodeURIComponent('I would like to donate to Samfely')}`;
export const DONATE_IS_EXTERNAL = Boolean(DONATE_URL);

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];
