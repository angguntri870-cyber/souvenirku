// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Souvenir Kantor';
export const SITE_DESCRIPTION = 'Temukan souvenir kantor premium untuk branding perusahaan, hadiah karyawan, dan acara bisnis.';
export const SITE_URL = 'https://zenix.farrosfr.com';
export const REPOSITORY_URL = 'https://github.com/farrosfr/zenix';

// Brand Settings
export const BRAND_NAME = 'Souvenir Kantor';
export const BRAND_LOGO_TEXT = 'SK';

// Social Links
export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/farrosfr_',
  github: 'https://github.com/farrosfr',
  linkedin: 'https://linkedin.com/in/yourhandle',
};

// Footer Branding
export const FOOTER_COPYRIGHT = `© ${new Date().getFullYear()} ${BRAND_NAME}. All rights reserved.`;

// Navigation Links
export const NAV_LINKS = [
  { href: '/home/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/product/', label: 'Product' },
  { href: '/blog/', label: 'Blog' },
];

// Footer Links
export const FOOTER_LINKS = [
  {
    title: 'Product',
    links: [
      { label: 'Home', href: '/home/' },
      { label: 'Product', href: '/product/' },
      { label: 'Changelog', href: '/changelog/' },
      { label: 'Blog', href: '/blog/' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'About Us', href: '/about/' },
      { label: 'Privacy Policy', href: '/privacy/' },
      { label: 'Terms of Service', href: '/terms/' },
      { label: 'Contact', href: 'https://whatsapp.com' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Blog', href: '/blog/' },
      { label: 'Privacy Policy', href: '/privacy/' },
      { label: 'Terms of Service', href: '/terms/' },
      { label: 'Contact', href: 'https://whatsapp.com' },
    ],
  },
];
