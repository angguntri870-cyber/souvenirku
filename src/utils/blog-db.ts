import { getCollection, getEntry } from 'astro:content';

export async function getAllPosts() {
  const posts = await getCollection('blog');
  return posts.map(post => ({
    id: post.id,
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate,
    updatedDate: post.data.updatedDate || null,
    author: post.data.author.id,
    image: post.data.image,
    tags: post.data.tags || [],
    draft: post.data.draft || false,
    content: post.body,
  }));
}

export async function getPostById(id: string) {
  const post = await getEntry('blog', id);
  if (!post) return null;
  return {
    id: post.id,
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate,
    updatedDate: post.data.updatedDate || null,
    author: post.data.author.id,
    image: post.data.image,
    tags: post.data.tags || [],
    draft: post.data.draft || false,
    content: post.body,
  };
}
