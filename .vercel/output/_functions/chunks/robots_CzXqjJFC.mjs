import { d as SITE_URL } from './config_TXl45A0Z.mjs';

const GET = () => {
  const sitemapURL = new URL("/sitemap.xml", SITE_URL);
  return new Response(`User-agent: *
Allow: /
Sitemap: ${sitemapURL.href}
`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
