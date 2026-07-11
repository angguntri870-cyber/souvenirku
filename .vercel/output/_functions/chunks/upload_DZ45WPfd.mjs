import { s as supabase } from './supabase_Bu5FGOIu.mjs';

const headers = {
  "Content-Type": "application/json; charset=utf-8"
};
const prerender = false;
const GET = () => {
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
};
const POST = async ({ request }) => {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || !(file instanceof File)) {
      console.error("[upload] No file in formData");
      return new Response(JSON.stringify({ error: "No file uploaded" }), { status: 400, headers });
    }
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      console.error("[upload] File too large:", file.size);
      return new Response(JSON.stringify({ error: "File too large (max 5MB)" }), { status: 400, headers });
    }
    const filename = file.name || `upload-${Date.now()}`;
    const safeName = filename.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const storagePath = `${Date.now()}-${safeName}`;
    const { data, error } = await supabase.storage.from("uploads").upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false
    });
    if (error) {
      console.error("[upload] Failed to upload file to Supabase:", error);
      return new Response(JSON.stringify({ error: `Upload failed: ${error.message}` }), { status: 500, headers });
    }
    const { data: publicUrlData } = supabase.storage.from("uploads").getPublicUrl(storagePath);
    const publicPath = publicUrlData.publicUrl;
    console.log("[upload] Saved to Supabase:", publicPath);
    return new Response(JSON.stringify({ path: publicPath }), { status: 200, headers });
  } catch (err) {
    console.error("[upload] Unexpected error:", err);
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
