// Per-page <title> and description. Used at build time (prerender) and in the browser.
const SITE = 'Samfely Afterschool Program';

export const ROUTE_META = {
  '/': {
    title: `${SITE} | Free K–8 afterschool in Brooklyn`,
    description: 'Samfely is a free, nonprofit afterschool program in Brooklyn for K–8 scholars: homework help, robotics and STEAM, creative arts and social-emotional learning.',
  },
  '/about': {
    title: `About Samfely | ${SITE}`,
    description: 'Our story, mission, programs, team, partners and the Brooklyn schools Samfely serves.',
  },
  '/contact': {
    title: `Contact and enroll | ${SITE}`,
    description: 'Enroll your child, volunteer, or get in touch with Samfely at info@samfely.org. 110 Lenox Road, Brooklyn, NY 11226.',
  },
};

export const PRERENDER_ROUTES = Object.keys(ROUTE_META);
