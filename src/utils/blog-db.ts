import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeProductId } from './product-db.ts';
import blogPostsSource from '../data/blog-posts.json' assert { type: 'json' };

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string;
  pubDate: Date;
  updatedDate: Date | null;
  author: string;
  image: string;
  tags: string[];
  draft: boolean;
}

const sourceBlogPostsFile = resolve(dirname(fileURLToPath(import.meta.url)), '../data/blog-posts.json');
const blogPostsFile = process.env.NODE_ENV === 'production' ? '/tmp/blog-posts.json' : sourceBlogPostsFile;

async function ensureBlogPostsFile(): Promise<void> {
  if (blogPostsFile === sourceBlogPostsFile) return;

  try {
    await readFile(blogPostsFile, 'utf8');
  } catch {
    await writeFile(blogPostsFile, JSON.stringify(blogPostsSource, null, 2), 'utf8');
  }
}

function parseTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeBlogPost(raw: any): BlogPost {
  return {
    id: String(raw.id),
    title: String(raw.title || ''),
    description: String(raw.description || ''),
    content: String(raw.content || ''),
    pubDate: new Date(raw.pubDate),
    updatedDate: raw.updatedDate ? new Date(raw.updatedDate) : null,
    author: String(raw.author || 'Admin'),
    image: String(raw.image || '/images/blog-default.png'),
    tags: parseTags(raw.tags),
    draft: Boolean(raw.draft),
  };
}

function serializeBlogPost(post: BlogPost) {
  return {
    ...post,
    pubDate: post.pubDate.toISOString(),
    updatedDate: post.updatedDate ? post.updatedDate.toISOString() : null,
  };
}

export async function readBlogPosts(): Promise<BlogPost[]> {
  try {
    await ensureBlogPostsFile();
    const contents = await readFile(blogPostsFile, 'utf8');
    const raw = JSON.parse(contents) as any[];
    return raw.map(normalizeBlogPost);
  } catch {
    return [];
  }
}

export async function writeBlogPosts(posts: BlogPost[]): Promise<void> {
  await writeFile(blogPostsFile, JSON.stringify(posts.map(serializeBlogPost), null, 2), 'utf8');
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const posts = await readBlogPosts();
  return posts.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

export async function getPostById(idInput: string): Promise<BlogPost | null> {
  const posts = await readBlogPosts();
  const id = normalizeProductId(idInput);
  return posts.find((post) => post.id === id) || null;
}

export async function createPost(data: any): Promise<BlogPost | null> {
  const posts = await readBlogPosts();
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  if (posts.some((post) => post.id === id)) return null;

  const newPost: BlogPost = {
    id,
    title: String(data.title || ''),
    description: String(data.description || ''),
    content: String(data.content || ''),
    pubDate: data.pubDate ? new Date(data.pubDate) : new Date(),
    updatedDate: data.updatedDate ? new Date(data.updatedDate) : null,
    author: String(data.author || 'Admin'),
    image: String(data.image || '/images/blog-default.png'),
    tags: parseTags(data.tags),
    draft: Boolean(data.draft),
  };

  posts.push(newPost);
  await writeBlogPosts(posts);
  return newPost;
}

export async function updatePost(idInput: string, data: any): Promise<BlogPost | null> {
  const posts = await readBlogPosts();
  const currentId = normalizeProductId(idInput);
  const index = posts.findIndex((post) => post.id === currentId);
  if (index === -1) return null;

  const existing = posts[index];
  const newId = normalizeProductId(data.id || currentId);
  if (newId !== currentId && posts.some((post) => post.id === newId)) {
    return null;
  }

  const updated: BlogPost = {
    ...existing,
    id: newId,
    title: typeof data.title === 'string' ? data.title : existing.title,
    description: typeof data.description === 'string' ? data.description : existing.description,
    content: typeof data.content === 'string' ? data.content : existing.content,
    pubDate: data.pubDate ? new Date(data.pubDate) : existing.pubDate,
    updatedDate: new Date(),
    author: typeof data.author === 'string' ? data.author : existing.author,
    image: typeof data.image === 'string' ? data.image : existing.image,
    tags: data.tags ? parseTags(data.tags) : existing.tags,
    draft: data.draft !== undefined ? Boolean(data.draft) : existing.draft,
  };

  posts[index] = updated;
  await writeBlogPosts(posts);
  return updated;
}

export async function deletePost(idInput: string): Promise<boolean> {
  const posts = await readBlogPosts();
  const id = normalizeProductId(idInput);
  const filtered = posts.filter((post) => post.id !== id);
  if (filtered.length === posts.length) return false;

  await writeBlogPosts(filtered);
  return true;
}
