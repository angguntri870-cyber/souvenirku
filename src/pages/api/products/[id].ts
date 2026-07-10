import type { APIRoute } from 'astro';
import { normalizeProductId, parseProductFeatures } from '../../../utils/product-db.ts';
import { getProductById, updateProduct, deleteProduct } from '../../../utils/product-db-mysql.ts';

const headers = { 'Content-Type': 'application/json; charset=utf-8' };

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  try {
    const id = normalizeProductId(params.id || '');
    const product = await getProductById(id);
    if (!product) return new Response(JSON.stringify({ error: 'Product not found' }), { status: 404, headers });
    return new Response(JSON.stringify(product), { headers });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};

export const PUT: APIRoute = async ({ request, params }) => {
  try {
    const id = normalizeProductId(params.id || '');
    const body = await request.json();
    const updated = await updateProduct(id, {
      title: body.title,
      description: body.description,
      price: body.price,
      buttonText: body.buttonText,
      badge: body.badge,
      features: parseProductFeatures(body.features),
      image: body.image,
    });
    if (!updated) return new Response(JSON.stringify({ error: 'Product not found' }), { status: 404, headers });
    return new Response(JSON.stringify(updated), { headers });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const id = normalizeProductId(params.id || '');
    const ok = await deleteProduct(id);
    if (!ok) return new Response(JSON.stringify({ error: 'Product not found' }), { status: 404, headers });
    return new Response(JSON.stringify({ success: true }), { headers });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};
