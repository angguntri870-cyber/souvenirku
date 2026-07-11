import { n as normalizeProductId } from './product-db-supabase_BmF4gFHK.mjs';
import { d as deletePost, a as getPostById, u as updatePost, p as parseTags } from './blog-db-supabase_BSeZ3awP.mjs';

const prerender = false;
const headers = {
  "Content-Type": "application/json; charset=utf-8"
};
function parseDraft(value) {
  return value === true || value === "true" || value === "1";
}
const GET = async ({ params }) => {
  const id = normalizeProductId(params.id || "");
  const post = await getPostById(id);
  if (!post) {
    return new Response(JSON.stringify({ error: "Post not found" }), { status: 404, headers });
  }
  return new Response(JSON.stringify(post), { headers });
};
const PUT = async ({ request, params }) => {
  const id = normalizeProductId(params.id || "");
  const body = await request.json();
  const updated = await updatePost(id, {
    id: body.id,
    title: body.title,
    description: body.description,
    content: body.content,
    pubDate: body.pubDate ? new Date(body.pubDate) : void 0,
    author: body.author,
    image: body.image,
    tags: parseTags(body.tags),
    draft: parseDraft(body.draft)
  });
  if (!updated) {
    return new Response(JSON.stringify({ error: "Post not found" }), { status: 404, headers });
  }
  return new Response(JSON.stringify(updated), { headers });
};
const DELETE = async ({ params }) => {
  const id = normalizeProductId(params.id || "");
  const ok = await deletePost(id);
  if (!ok) {
    return new Response(JSON.stringify({ error: "Post not found" }), { status: 404, headers });
  }
  return new Response(JSON.stringify({ success: true }), { headers });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  GET,
  PUT,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
