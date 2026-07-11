import { s as supabase } from './supabase_BRvD22DI.mjs';

function normalizeProductId(value) {
  return value.toString().trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function parseProductFeatures(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}
async function getAllProducts() {
  const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  if (error) {
    console.error("[supabase] getAllProducts error:", error);
    return [];
  }
  return (data || []).map(rowToProduct);
}
async function getProductById(idInput) {
  const id = normalizeProductId(idInput);
  const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
  if (error) {
    console.error("[supabase] getProductById error:", error);
    return null;
  }
  return rowToProduct(data);
}
async function createProduct(data) {
  const id = normalizeProductId(data.id || data.title || String(Date.now()));
  const newProduct = {
    id,
    title: String(data.title || ""),
    description: String(data.description || ""),
    price: String(data.price || ""),
    button_text: String(data.buttonText || "Pesan Sekarang"),
    badge: String(data.badge || ""),
    features_json: JSON.stringify(parseProductFeatures(data.features)),
    image: String(data.image || "/images/paket-welcome2.webp")
  };
  const { data: inserted, error } = await supabase.from("products").insert([newProduct]).select().single();
  if (error) {
    console.error("[supabase] createProduct error:", error);
    throw new Error(error.message);
  }
  return rowToProduct(inserted);
}
async function updateProduct(idInput, data) {
  const id = normalizeProductId(idInput);
  const updates = {
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (data.title !== void 0) updates.title = data.title;
  if (data.description !== void 0) updates.description = data.description;
  if (data.price !== void 0) updates.price = data.price;
  if (data.buttonText !== void 0) updates.button_text = data.buttonText;
  if (data.badge !== void 0) updates.badge = data.badge;
  if (data.image !== void 0) updates.image = data.image;
  if (data.features !== void 0) updates.features_json = JSON.stringify(parseProductFeatures(data.features));
  if (data.id && normalizeProductId(data.id) !== id) {
    updates.id = normalizeProductId(data.id);
  }
  const { data: updated, error } = await supabase.from("products").update(updates).eq("id", id).select().single();
  if (error) {
    console.error("[supabase] updateProduct error:", error);
    throw new Error(error.message);
  }
  return rowToProduct(updated);
}
async function deleteProduct(idInput) {
  const id = normalizeProductId(idInput);
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    console.error("[supabase] deleteProduct error:", error);
    return false;
  }
  return true;
}
function rowToProduct(row) {
  let features = [];
  try {
    features = JSON.parse(row.features_json || "[]");
  } catch (e) {
    features = [];
  }
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    buttonText: row.button_text,
    badge: row.badge,
    features,
    image: row.image
  };
}

export { getProductById as a, createProduct as c, deleteProduct as d, getAllProducts as g, normalizeProductId as n, parseProductFeatures as p, updateProduct as u };
