import { g as getAllPosts } from './blog-db-supabase_BSeZ3awP.mjs';
import { g as getCollection } from './_astro_content_5QOgCl0R.mjs';

async function GET() {
  const blog = await getAllPosts();
  const changelog = await getCollection("changelog");
  const searchIndex = [
    ...blog.filter((post) => !post.draft).map((post) => ({
      title: post.title,
      description: post.description,
      slug: `/blog/${post.id}/`,
      type: "Blog Post"
    })),
    ...changelog.map((entry) => ({
      title: `${entry.data.version}: ${entry.data.title}`,
      description: "Product update and changelog entry.",
      slug: "/changelog",
      type: "Changelog"
    }))
  ];
  return new Response(JSON.stringify(searchIndex), {
    headers: { "Content-Type": "application/json" }
  });
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
