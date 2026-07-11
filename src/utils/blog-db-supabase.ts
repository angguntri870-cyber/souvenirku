import { supabase } from './supabase.ts';
import { normalizeProductId as normalizeId } from './product-db-supabase.ts';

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

export function parseTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((tag) => String(tag).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value.split(',').map((tag) => tag.trim()).filter(Boolean);
  }
  return [];
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase.from('blog_posts').select('*').order('pub_date', { ascending: false });
  if (error) {
    console.error('[supabase] getAllPosts error:', error);
    return [];
  }
  return (data || []).map(rowToBlogPost);
}

export async function getPostById(idInput: string): Promise<BlogPost | null> {
  const id = normalizeId(idInput);
  const { data, error } = await supabase.from('blog_posts').select('*').eq('id', id).single();
  if (error) {
    console.error('[supabase] getPostById error:', error);
    return null;
  }
  return rowToBlogPost(data);
}

export async function createPost(data: Partial<BlogPost>): Promise<BlogPost | null> {
  const id = normalizeId(data.id || data.title || String(Date.now()));
  const newPost = {
    id,
    title: String(data.title || ''),
    description: String(data.description || ''),
    content: String(data.content || ''),
    pub_date: data.pubDate ? new Date(data.pubDate).toISOString() : new Date().toISOString(),
    author: String(data.author || 'Admin'),
    image: String(data.image || '/images/blog-default.png'),
    tags_json: JSON.stringify(parseTags(data.tags)),
    draft: Boolean(data.draft),
  };

  const { data: inserted, error } = await supabase.from('blog_posts').insert([newPost]).select().single();
  
  if (error) {
    console.error('[supabase] createPost error:', error);
    throw new Error(error.message);
  }
  
  return rowToBlogPost(inserted);
}

export async function updatePost(idInput: string, data: Partial<BlogPost>): Promise<BlogPost | null> {
  const id = normalizeId(idInput);
  
  const updates: any = {
    updated_at: new Date().toISOString(),
  };

  if (data.title !== undefined) updates.title = data.title;
  if (data.description !== undefined) updates.description = data.description;
  if (data.content !== undefined) updates.content = data.content;
  if (data.pubDate !== undefined) updates.pub_date = new Date(data.pubDate).toISOString();
  if (data.author !== undefined) updates.author = data.author;
  if (data.image !== undefined) updates.image = data.image;
  if (data.tags !== undefined) updates.tags_json = JSON.stringify(parseTags(data.tags));
  if (data.draft !== undefined) updates.draft = Boolean(data.draft);

  if (data.id && normalizeId(data.id) !== id) {
     updates.id = normalizeId(data.id);
  }

  const { data: updated, error } = await supabase
    .from('blog_posts')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('[supabase] updatePost error:', error);
    throw new Error(error.message);
  }

  return rowToBlogPost(updated);
}

export async function deletePost(idInput: string): Promise<boolean> {
  const id = normalizeId(idInput);
  const { error } = await supabase.from('blog_posts').delete().eq('id', id);
  if (error) {
    console.error('[supabase] deletePost error:', error);
    return false;
  }
  return true;
}

function rowToBlogPost(row: any): BlogPost {
  let tags = [];
  try {
    tags = JSON.parse(row.tags_json || '[]');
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
    draft: row.draft,
  };
}
