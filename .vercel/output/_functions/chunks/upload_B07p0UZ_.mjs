import fs from 'fs';
import path from 'path';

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
    if (!file) {
      console.error("[upload] No file in formData");
      return new Response(JSON.stringify({ error: "No file uploaded" }), { status: 400, headers });
    }
    const maxSize = 5 * 1024 * 1024;
    const fileSize = file.size !== void 0 ? file.size : null;
    if (fileSize && fileSize > maxSize) {
      console.error("[upload] File too large:", fileSize);
      return new Response(JSON.stringify({ error: "File too large (max 5MB)" }), { status: 400, headers });
    }
    const filename = file.name || `upload-${Date.now()}`;
    const safeName = filename.replace(/[^a-zA-Z0-9.\-_]/g, "_");
    const outDir = path.join(process.cwd(), "public", "images");
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
    const outPath = path.join(outDir, `${Date.now()}-${safeName}`);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      await fs.promises.writeFile(outPath, buffer);
    } catch (err) {
      console.error("[upload] Failed to write file:", err);
      return new Response(JSON.stringify({ error: "Failed to save uploaded file" }), { status: 500, headers });
    }
    const publicPath = `/images/${path.basename(outPath)}`;
    console.log("[upload] Saved", publicPath);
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
