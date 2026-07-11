import { getAllPosts } from '../utils/blog-db-supabase.ts';
import { getCollection } from 'astro:content';

export async function GET() {
  const blog = await getAllPosts();
  const changelog = await getCollection('changelog');

  const searchIndex = [
    ...blog.filter((post) => !post.draft).map((post) => ({
      title: post.title,
      description: post.description,
      slug: `/blog/${post.id}/`,
      type: 'Blog Post',
    })),
    ...changelog.map((entry) => ({
      title: `${entry.data.version}: ${entry.data.title}`,
      description: 'Product update and changelog entry.',
      slug: '/changelog',
      type: 'Changelog',
    })),
  ];

  return new Response(JSON.stringify(searchIndex), {
    headers: { 'Content-Type': 'application/json' },
  });
}
