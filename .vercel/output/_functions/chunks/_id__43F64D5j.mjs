import { n as normalizeProductId, d as deleteProduct, a as getProductById, u as updateProduct, p as parseProductFeatures } from './product-db-supabase_W2tcxdxI.mjs';

const headers = { "Content-Type": "application/json; charset=utf-8" };
const prerender = false;
const GET = async ({ params }) => {
  try {
    const id = normalizeProductId(params.id || "");
    const product = await getProductById(id);
    if (!product) return new Response(JSON.stringify({ error: "Product not found" }), { status: 404, headers });
    return new Response(JSON.stringify(product), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};
const PUT = async ({ request, params }) => {
  try {
    const id = normalizeProductId(params.id || "");
    const body = await request.json();
    const updated = await updateProduct(id, {
      title: body.title,
      description: body.description,
      price: body.price,
      buttonText: body.buttonText,
      badge: body.badge,
      features: parseProductFeatures(body.features),
      image: body.image
    });
    if (!updated) return new Response(JSON.stringify({ error: "Product not found" }), { status: 404, headers });
    return new Response(JSON.stringify(updated), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};
const DELETE = async ({ params }) => {
  try {
    const id = normalizeProductId(params.id || "");
    const ok = await deleteProduct(id);
    if (!ok) return new Response(JSON.stringify({ error: "Product not found" }), { status: 404, headers });
    return new Response(JSON.stringify({ success: true }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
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
