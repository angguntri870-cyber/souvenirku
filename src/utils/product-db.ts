import productsJson from '../data/products.json' assert { type: 'json' };
import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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

const productsFile = resolve(dirname(fileURLToPath(import.meta.url)), '../data/products.json');

export async function readProducts(): Promise<Product[]> {
  return productsJson as Product[];
}

export async function writeProducts(products: Product[]): Promise<void> {
  await writeFile(productsFile, JSON.stringify(products, null, 2), 'utf8');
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
