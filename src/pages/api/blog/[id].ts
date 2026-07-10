import type { APIRoute } from 'astro';
import { normalizeProductId } from '../../../utils/product-db.ts';
import { getPostById, updatePost, deletePost } from '../../../utils/blog-db-mysql.ts';

export const prerender = false;

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
};

export const GET: APIRoute = async ({ params }) => {
  const id = normalizeProductId(params.id || '');
  const post = await getPostById(id);

  if (!post) {
    return new Response(JSON.stringify({ error: 'Post not found' }), { status: 404, headers });
  }

  return new Response(JSON.stringify(post), { headers });
};

export const PUT: APIRoute = async ({ request, params }) => {
  const id = normalizeProductId(params.id || '');
  const body = await request.json();

  const updated = await updatePost(id, {
    title: body.title,
    description: body.description,
    content: body.content,
    pubDate: body.pubDate ? new Date(body.pubDate) : undefined,
    author: body.author,
    image: body.image,
    tags: Array.isArray(body.tags) ? body.tags : String(body.tags || '').split(',').map((item: string) => item.trim()).filter(Boolean),
    draft: Boolean(body.draft),
  });

  if (!updated) {
    return new Response(JSON.stringify({ error: 'Post not found' }), { status: 404, headers });
  }

  return new Response(JSON.stringify(updated), { headers });
};

export const DELETE: APIRoute = async ({ params }) => {
  const id = normalizeProductId(params.id || '');
  const ok = await deletePost(id);

  if (!ok) {
    return new Response(JSON.stringify({ error: 'Post not found' }), { status: 404, headers });
  }

  return new Response(JSON.stringify({ success: true }), { headers });
};
