import { s as supabase } from './supabase_Bu5FGOIu.mjs';
import { n as normalizeProductId } from './product-db-supabase_BmF4gFHK.mjs';

function parseTags(value) {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}
async function getAllPosts() {
  const { data, error } = await supabase.from("blog_posts").select("*").order("pub_date", { ascending: false });
  if (error) {
    console.error("[supabase] getAllPosts error:", error);
    return [];
  }
  return (data || []).map(rowToBlogPost);
}
async function getPostById(idInput) {
  const id = normalizeProductId(idInput);
  const { data, error } = await supabase.from("blog_posts").select("*").eq("id", id).single();
  if (error) {
    console.error("[supabase] getPostById error:", error);
    return null;
  }
  return rowToBlogPost(data);
}
async function createPost(data) {
  const id = normalizeProductId(data.id || data.title || String(Date.now()));
  const newPost = {
    id,
    title: String(data.title || ""),
    description: String(data.description || ""),
    content: String(data.content || ""),
    pub_date: data.pubDate ? new Date(data.pubDate).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
    author: String(data.author || "Admin"),
    image: String(data.image || "/images/blog-default.png"),
    tags_json: JSON.stringify(parseTags(data.tags)),
    draft: Boolean(data.draft)
  };
  const { data: inserted, error } = await supabase.from("blog_posts").insert([newPost]).select().single();
  if (error) {
    console.error("[supabase] createPost error:", error);
    throw new Error(error.message);
  }
  return rowToBlogPost(inserted);
}
async function updatePost(idInput, data) {
  const id = normalizeProductId(idInput);
  const updates = {
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (data.title !== void 0) updates.title = data.title;
  if (data.description !== void 0) updates.description = data.description;
  if (data.content !== void 0) updates.content = data.content;
  if (data.pubDate !== void 0) updates.pub_date = new Date(data.pubDate).toISOString();
  if (data.author !== void 0) updates.author = data.author;
  if (data.image !== void 0) updates.image = data.image;
  if (data.tags !== void 0) updates.tags_json = JSON.stringify(parseTags(data.tags));
  if (data.draft !== void 0) updates.draft = Boolean(data.draft);
  if (data.id && normalizeProductId(data.id) !== id) {
    updates.id = normalizeProductId(data.id);
  }
  const { data: updated, error } = await supabase.from("blog_posts").update(updates).eq("id", id).select().single();
  if (error) {
    console.error("[supabase] updatePost error:", error);
    throw new Error(error.message);
  }
  return rowToBlogPost(updated);
}
async function deletePost(idInput) {
  const id = normalizeProductId(idInput);
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) {
    console.error("[supabase] deletePost error:", error);
    return false;
  }
  return true;
}
function rowToBlogPost(row) {
  let tags = [];
  try {
    tags = JSON.parse(row.tags_json || "[]");
  } catch (e) {
    tags = [];
  }
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    content: row.content,
    pubDate: new Date(row.pub_date),
    updatedDate: row.updated_at ? new Date(row.updated_at) : null,
    author: row.author,
    image: row.image,
    tags,
    draft: row.draft
  };
}

export { getPostById as a, createPost as c, deletePost as d, getAllPosts as g, parseTags as p, updatePost as u };
