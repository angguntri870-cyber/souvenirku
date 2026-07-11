import type { APIRoute } from 'astro';
import { normalizeProductId } from '../../../utils/product-db.ts';
import { getAllPosts, createPost } from '../../../utils/blog-db.ts';

export const prerender = false;

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
};

function parseTags(value: unknown) {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}

function parseDraft(value: unknown) {
  return value === true || value === 'true' || value === '1';
}

export const GET: APIRoute = async () => {
  const posts = await getAllPosts();
  return new Response(JSON.stringify(posts), { headers });
};

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json();

  if (!body?.title || !body?.description || !body?.content) {
    return new Response(JSON.stringify({ error: 'title, description, and content are required' }), {
      status: 400,
      headers,
    });
  }

  const id = normalizeProductId(body.id || body.title);
  const existingPosts = await getAllPosts();
  const existing = existingPosts.some((post) => post.id === id);
  if (existing) {
    return new Response(JSON.stringify({ error: 'Post with this ID already exists' }), {
      status: 409,
      headers,
    });
  }

  const newPost = await createPost({
    id,
    title: String(body.title),
    description: String(body.description),
    content: String(body.content),
    pubDate: body.pubDate ? new Date(body.pubDate) : new Date(),
    author: String(body.author || 'Admin'),
    image: String(body.image || '/images/blog-default.png'),
    tags: parseTags(body.tags),
    draft: parseDraft(body.draft),
  });

  return new Response(JSON.stringify(newPost), { status: 201, headers });
};
