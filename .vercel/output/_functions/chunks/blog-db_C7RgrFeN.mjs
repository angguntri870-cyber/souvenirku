import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import './product-db-json_KefPSsMm.mjs';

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
async function getAllPosts() {
  const posts = await readBlogPosts();
  return posts.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

export { getAllPosts as g };
