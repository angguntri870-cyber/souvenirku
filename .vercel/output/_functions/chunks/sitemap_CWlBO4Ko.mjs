import './runtime_Drz0l8oJ.mjs';
import { g as getAllPosts } from './blog-db-supabase_BSeZ3awP.mjs';
import { d as SITE_URL } from './config_TXl45A0Z.mjs';

const staticEntries = [
  { path: "/" },
  { path: "/login/" },
  { path: "/signup/" },
  { path: "/pricing/" },
  { path: "/blog/" },
  { path: "/changelog/" },
  { path: "/privacy/" },
  { path: "/terms/" }
];
const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const formatDate = (date) => date.toISOString().split("T")[0];
const GET = async () => {
  const posts = await getAllPosts();
  const entries = [
    ...staticEntries,
    ...posts.filter((post) => !post.draft).map((post) => ({
      path: `/blog/${post.id}/`,
      lastmod: post.updatedDate ?? post.pubDate
    }))
  ];
  const urls = entries.map((entry) => {
    const loc = new URL(entry.path, SITE_URL).href;
    const lastmod = entry.lastmod ? `
    <lastmod>${formatDate(entry.lastmod)}</lastmod>` : "";
    return `  <url>
    <loc>${escapeXml(loc)}</loc>${lastmod}
  </url>`;
  }).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
