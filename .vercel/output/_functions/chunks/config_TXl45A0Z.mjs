const SITE_TITLE = "Souvenir Kantor";
const SITE_DESCRIPTION = "Temukan souvenir kantor premium untuk branding perusahaan, hadiah karyawan, dan acara bisnis.";
const SITE_URL = "https://zenix.farrosfr.com";
const REPOSITORY_URL = "https://github.com/farrosfr/zenix";
const BRAND_NAME = "Souvenir Kantor";
const BRAND_LOGO_TEXT = "SK";
const SOCIAL_LINKS = {
  twitter: "https://twitter.com/farrosfr_",
  github: "https://github.com/farrosfr",
  linkedin: "https://linkedin.com/in/yourhandle"
};
const FOOTER_COPYRIGHT = `© ${(/* @__PURE__ */ new Date()).getFullYear()} ${BRAND_NAME}. All rights reserved.`;
const NAV_LINKS = [
  { href: "/home/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/product/", label: "Product" },
  { href: "/blog/", label: "Blog" }
];
const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Home", href: "/home/" },
      { label: "Product", href: "/product/" },
      { label: "Changelog", href: "/changelog/" },
      { label: "Blog", href: "/blog/" }
    ]
  },
  {
    title: "About",
    links: [
      { label: "About Us", href: "/about/" },
      { label: "Privacy Policy", href: "/privacy/" },
      { label: "Terms of Service", href: "/terms/" },
      { label: "Contact", href: "https://whatsapp.com" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog/" },
      { label: "Privacy Policy", href: "/privacy/" },
      { label: "Terms of Service", href: "/terms/" },
      { label: "Contact", href: "https://whatsapp.com" }
    ]
  }
];

export { BRAND_LOGO_TEXT as B, FOOTER_COPYRIGHT as F, NAV_LINKS as N, REPOSITORY_URL as R, SITE_DESCRIPTION as S, BRAND_NAME as a, FOOTER_LINKS as b, SITE_TITLE as c, SITE_URL as d, SOCIAL_LINKS as e };
