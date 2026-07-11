import { n as normalizeProductId } from './product-db-json_CI4cBPOc.mjs';
import { g as getAllPosts, c as createPost } from './blog-db_Cv2bgjZW.mjs';

const prerender = false;
const headers = {
  "Content-Type": "application/json; charset=utf-8"
};
function parseTags(value) {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}
function parseDraft(value) {
  return value === true || value === "true" || value === "1";
}
const GET = async () => {
  const posts = await getAllPosts();
  return new Response(JSON.stringify(posts), { headers });
};
const POST = async ({ request }) => {
  const body = await request.json();
  if (!body?.title || !body?.description || !body?.content) {
    return new Response(JSON.stringify({ error: "title, description, and content are required" }), {
      status: 400,
      headers
    });
  }
  const id = normalizeProductId(body.id || body.title);
  const existingPosts = await getAllPosts();
  const existing = existingPosts.some((post) => post.id === id);
  if (existing) {
    return new Response(JSON.stringify({ error: "Post with this ID already exists" }), {
      status: 409,
      headers
    });
  }
  const newPost = await createPost({
    id,
    title: String(body.title),
    description: String(body.description),
    content: String(body.content),
    pubDate: body.pubDate ? new Date(body.pubDate) : /* @__PURE__ */ new Date(),
    author: String(body.author || "Admin"),
    image: String(body.image || "/images/blog-default.png"),
    tags: parseTags(body.tags),
    draft: parseDraft(body.draft)
  });
  return new Response(JSON.stringify(newPost), { status: 201, headers });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
