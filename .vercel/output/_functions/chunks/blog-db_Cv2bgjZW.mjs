import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { n as normalizeProductId } from './product-db-json_CI4cBPOc.mjs';

const blogPostsSource = [
	{
		id: "introducing-zenix",
		title: "Introducing Zenix",
		description: "A closer look at the structure, content system, and design choices behind the Zenix Astro theme.",
		content: "Building a SaaS product is hard enough. A good starter should give you a useful structure, sensible defaults, and room to adapt the details to your product.",
		pubDate: "2026-05-18T00:00:00.000Z",
		updatedDate: null,
		author: "farros",
		image: "/images/paket-welcome2.webp",
		tags: [
			"release",
			"astro",
			"architecture"
		],
		draft: false
	},
	{
		id: "ide-corporate-gifts",
		title: "Ide Corporate Gifts untuk Karyawan: Manfaat dan Rekomendasi",
		description: "Pilihan souvenir kantor yang bermakna dan meningkatkan loyalitas karyawan serta brand perusahaan.",
		content: "Corporate gifts atau hadiah korporat bukan sekadar acara formal, tetapi juga alat untuk membangun hubungan dan rasa dihargai.",
		pubDate: "2026-07-10T00:00:00.000Z",
		updatedDate: null,
		author: "anggun-tri",
		image: "/images/paket-welcome2.webp",
		tags: [
			"marketing",
			"souvenir kantor",
			"employee"
		],
		draft: false
	}
];

const sourceBlogPostsFile = resolve(dirname(fileURLToPath(import.meta.url)), "../data/blog-posts.json");
const blogPostsFile = process.env.NODE_ENV === "production" ? "/tmp/blog-posts.json" : sourceBlogPostsFile;
async function ensureBlogPostsFile() {
  if (blogPostsFile === sourceBlogPostsFile) return;
  try {
    await readFile(blogPostsFile, "utf8");
  } catch {
    await writeFile(blogPostsFile, JSON.stringify(blogPostsSource, null, 2), "utf8");
  }
}
function parseTags(value) {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}
function normalizeBlogPost(raw) {
  return {
    id: String(raw.id),
    title: String(raw.title || ""),
    description: String(raw.description || ""),
    content: String(raw.content || ""),
    pubDate: new Date(raw.pubDate),
    updatedDate: raw.updatedDate ? new Date(raw.updatedDate) : null,
    author: String(raw.author || "Admin"),
    image: String(raw.image || "/images/blog-default.png"),
    tags: parseTags(raw.tags),
    draft: Boolean(raw.draft)
  };
}
function serializeBlogPost(post) {
  return {
    ...post,
    pubDate: post.pubDate.toISOString(),
    updatedDate: post.updatedDate ? post.updatedDate.toISOString() : null
  };
}
async function readBlogPosts() {
  try {
    await ensureBlogPostsFile();
    const contents = await readFile(blogPostsFile, "utf8");
    const raw = JSON.parse(contents);
    return raw.map(normalizeBlogPost);
  } catch {
    return [];
  }
}
async function writeBlogPosts(posts) {
  await writeFile(blogPostsFile, JSON.stringify(posts.map(serializeBlogPost), null, 2), "utf8");
}
async function getAllPosts() {
  const posts = await readBlogPosts();
  return posts.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}
async function getPostById(idInput) {
  const posts = await readBlogPosts();
  const id = normalizeProductId(idInput);
  return posts.find((post) => post.id === id) || null;
}
async function createPost(data) {
  const posts = await readBlogPosts();
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  if (posts.some((post) => post.id === id)) return null;
  const newPost = {
    id,
    title: String(data.title || ""),
    description: String(data.description || ""),
    content: String(data.content || ""),
    pubDate: data.pubDate ? new Date(data.pubDate) : /* @__PURE__ */ new Date(),
    updatedDate: data.updatedDate ? new Date(data.updatedDate) : null,
    author: String(data.author || "Admin"),
    image: String(data.image || "/images/blog-default.png"),
    tags: parseTags(data.tags),
    draft: Boolean(data.draft)
  };
  posts.push(newPost);
  await writeBlogPosts(posts);
  return newPost;
}
async function updatePost(idInput, data) {
  const posts = await readBlogPosts();
  const currentId = normalizeProductId(idInput);
  const index = posts.findIndex((post) => post.id === currentId);
  if (index === -1) return null;
  const existing = posts[index];
  const newId = normalizeProductId(data.id || currentId);
  if (newId !== currentId && posts.some((post) => post.id === newId)) {
    return null;
  }
  const updated = {
    ...existing,
    id: newId,
    title: typeof data.title === "string" ? data.title : existing.title,
    description: typeof data.description === "string" ? data.description : existing.description,
    content: typeof data.content === "string" ? data.content : existing.content,
    pubDate: data.pubDate ? new Date(data.pubDate) : existing.pubDate,
    updatedDate: /* @__PURE__ */ new Date(),
    author: typeof data.author === "string" ? data.author : existing.author,
    image: typeof data.image === "string" ? data.image : existing.image,
    tags: data.tags ? parseTags(data.tags) : existing.tags,
    draft: data.draft !== void 0 ? Boolean(data.draft) : existing.draft
  };
  posts[index] = updated;
  await writeBlogPosts(posts);
  return updated;
}
async function deletePost(idInput) {
  const posts = await readBlogPosts();
  const id = normalizeProductId(idInput);
  const filtered = posts.filter((post) => post.id !== id);
  if (filtered.length === posts.length) return false;
  await writeBlogPosts(filtered);
  return true;
}

export { getPostById as a, createPost as c, deletePost as d, getAllPosts as g, updatePost as u };
