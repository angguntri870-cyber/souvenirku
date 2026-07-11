import { supabase } from './supabase.ts';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  buttonText: string;
  badge?: string;
  features: string[];
  image: string;
}

export function normalizeProductId(value: string): string {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function parseProductFeatures(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value.split(',').map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

export async function getAllProducts(): Promise<Product[]> {
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  if (error) {
    console.error('[supabase] getAllProducts error:', error);
    return [];
  }
  return (data || []).map(rowToProduct);
}

export async function getProductById(idInput: string): Promise<Product | null> {
  const id = normalizeProductId(idInput);
  const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
  if (error) {
    console.error('[supabase] getProductById error:', error);
    return null;
  }
  return rowToProduct(data);
}

export async function createProduct(data: Partial<Product>): Promise<Product | null> {
  const id = normalizeProductId(data.id || data.title || String(Date.now()));
  const newProduct = {
    id,
    title: String(data.title || ''),
    description: String(data.description || ''),
    price: String(data.price || ''),
    button_text: String(data.buttonText || 'Pesan Sekarang'),
    badge: String(data.badge || ''),
    features_json: JSON.stringify(parseProductFeatures(data.features)),
    image: String(data.image || '/images/paket-welcome2.webp'),
  };

  const { data: inserted, error } = await supabase.from('products').insert([newProduct]).select().single();
  
  if (error) {
    console.error('[supabase] createProduct error:', error);
    throw new Error(error.message);
  }
  
  return rowToProduct(inserted);
}

export async function updateProduct(idInput: string, data: Partial<Product>): Promise<Product | null> {
  const id = normalizeProductId(idInput);
  
  const updates: any = {
    updated_at: new Date().toISOString(),
  };

  if (data.title !== undefined) updates.title = data.title;
  if (data.description !== undefined) updates.description = data.description;
  if (data.price !== undefined) updates.price = data.price;
  if (data.buttonText !== undefined) updates.button_text = data.buttonText;
  if (data.badge !== undefined) updates.badge = data.badge;
  if (data.image !== undefined) updates.image = data.image;
  if (data.features !== undefined) updates.features_json = JSON.stringify(parseProductFeatures(data.features));

  if (data.id && normalizeProductId(data.id) !== id) {
     updates.id = normalizeProductId(data.id);
  }

  const { data: updated, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('[supabase] updateProduct error:', error);
    throw new Error(error.message);
  }

  return rowToProduct(updated);
}

export async function deleteProduct(idInput: string): Promise<boolean> {
  const id = normalizeProductId(idInput);
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) {
    console.error('[supabase] deleteProduct error:', error);
    return false;
  }
  return true;
}

function rowToProduct(row: any): Product {
  let features = [];
  try {
    features = JSON.parse(row.features_json || '[]');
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
    image: row.image,
  };
}
