import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import productsSource from '../data/products.json' assert { type: 'json' };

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

const sourceProductsFile = resolve(dirname(fileURLToPath(import.meta.url)), '../data/products.json');
const productsFile = process.env.NODE_ENV === 'production' ? '/tmp/products.json' : sourceProductsFile;

async function ensureProductsFile(): Promise<void> {
  if (productsFile === sourceProductsFile) return;
  try {
    await readFile(productsFile, 'utf8');
  } catch {
    await writeFile(productsFile, JSON.stringify(productsSource, null, 2), 'utf8');
  }
}

export async function readProducts(): Promise<Product[]> {
  try {
    await ensureProductsFile();
    const contents = await readFile(productsFile, 'utf8');
    return JSON.parse(contents) as Product[];
  } catch (err) {
    return [];
  }
}

export async function writeProducts(products: Product[]): Promise<void> {
  await writeFile(productsFile, JSON.stringify(products, null, 2), 'utf8');
}

export async function getAllProducts(): Promise<Product[]> {
  return await readProducts();
}

export async function getProductById(idInput: string): Promise<Product | null> {
  const products = await readProducts();
  const id = normalizeProductId(idInput);
  return products.find((product) => product.id === id) || null;
}

export async function createProduct(data: any): Promise<Product | null> {
  const products = await readProducts();
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  const existing = products.some((product) => product.id === id);
  if (existing) return null;

  const newProduct: Product = {
    id,
    title: String(data.title),
    description: String(data.description),
    price: String(data.price),
    buttonText: String(data.buttonText || 'Pesan Sekarang'),
    badge: String(data.badge || ''),
    features: parseProductFeatures(data.features),
    image: String(data.image || '/images/paket-welcome2.webp'),
  };

  products.push(newProduct);
  await writeProducts(products);
  return newProduct;
}

export async function updateProduct(idInput: string, data: any): Promise<Product | null> {
  const products = await readProducts();
  const id = normalizeProductId(idInput);
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return null;

  const existing = products[index];
  const updated: Product = {
    ...existing,
    title: typeof data.title === 'string' ? data.title : existing.title,
    description: typeof data.description === 'string' ? data.description : existing.description,
    price: typeof data.price === 'string' ? data.price : existing.price,
    buttonText: typeof data.buttonText === 'string' ? data.buttonText : existing.buttonText,
    badge: typeof data.badge === 'string' ? data.badge : existing.badge,
    features: data.features ? parseProductFeatures(data.features) : existing.features,
    image: typeof data.image === 'string' ? data.image : existing.image,
  };

  products[index] = updated;
  await writeProducts(products);
  return updated;
}

export async function deleteProduct(idInput: string): Promise<boolean> {
  const products = await readProducts();
  const id = normalizeProductId(idInput);
  const filtered = products.filter((product) => product.id !== id);
  if (filtered.length === products.length) return false;
  await writeProducts(filtered);
  return true;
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
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export function validateProductData(data: any): data is Product {
  return (
    data &&
    typeof data.id === 'string' &&
    data.id.length > 0 &&
    typeof data.title === 'string' &&
    data.title.length > 0 &&
    typeof data.description === 'string' &&
    data.description.length > 0 &&
    typeof data.price === 'string' &&
    data.price.length > 0 &&
    typeof data.buttonText === 'string' &&
    data.buttonText.length > 0 &&
    Array.isArray(data.features) &&
    data.features.every((feature) => typeof feature === 'string') &&
    typeof data.image === 'string' &&
    data.image.length > 0
  );
}
