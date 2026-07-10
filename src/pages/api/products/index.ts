import type { APIRoute } from 'astro';
import { normalizeProductId, parseProductFeatures } from '../../../utils/product-db.ts';
import { getAllProducts, createProduct } from '../../../utils/product-db-mysql.ts';

const headers = { 'Content-Type': 'application/json; charset=utf-8' };

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const products = await getAllProducts();
    return new Response(JSON.stringify(products), { headers });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();

    if (!body?.title || !body?.description || !body?.price) {
      return new Response(JSON.stringify({ error: 'title, description, and price are required' }), {
        status: 400,
        headers,
      });
    }

    const id = normalizeProductId(body.id || body.title);
    const existingProducts = await getAllProducts();
    const existing = existingProducts.some((p) => p.id === id);
    if (existing) {
      return new Response(JSON.stringify({ error: 'Product with this ID already exists' }), {
        status: 409,
        headers,
      });
    }

    const newProduct = await createProduct({
      id,
      title: String(body.title),
      description: String(body.description),
      price: String(body.price),
      buttonText: String(body.buttonText || 'Pesan Sekarang'),
      badge: String(body.badge || ''),
      features: parseProductFeatures(body.features),
      image: String(body.image || '/images/paket-welcome2.webp'),
    });

    return new Response(JSON.stringify(newProduct), { status: 201, headers });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};
