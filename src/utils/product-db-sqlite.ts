import Database from 'better-sqlite3';
import { dirname } from 'node:path';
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

function normalizeProductId(value: string): string {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const dbPath = 'db/products.db';
const db = new Database(dbPath);

// Ensure table exists (simple migration)
db.exec(`
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price TEXT NOT NULL,
  button_text TEXT NOT NULL,
  badge TEXT,
  features_json TEXT NOT NULL,
  image TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);
`);

function rowToProduct(row: any): Product {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    price: row.price,
    buttonText: row.button_text,
    badge: row.badge,
    features: JSON.parse(row.features_json || '[]'),
    image: row.image,
  };
}

export function getAllProducts(): Product[] {
  const stmt = db.prepare('SELECT * FROM products ORDER BY title');
  return stmt.all().map(rowToProduct);
}

export function getProductById(idInput: string): Product | null {
  const id = normalizeProductId(idInput);
  const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
  const row = stmt.get(id);
  return row ? rowToProduct(row) : null;
}

export function createProduct(data: Partial<Product>): Product {
  const id = normalizeProductId(data.id || data.title || String(Date.now()));
  const stmt = db.prepare('INSERT INTO products (id,title,description,price,button_text,badge,features_json,image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  stmt.run(
    id,
    data.title,
    data.description,
    data.price,
    data.buttonText || 'Pesan Sekarang',
    data.badge || '',
    JSON.stringify(data.features || []),
    data.image || '/images/paket-welcome2.webp'
  );
  return getProductById(id)!;
}

export function updateProduct(idInput: string, data: Partial<Product>): Product | null {
  const id = normalizeProductId(idInput);
  const existing = getProductById(id);
  if (!existing) return null;
  const updated = {
    ...existing,
    ...data,
    features: data.features ?? existing.features,
    buttonText: data.buttonText ?? existing.buttonText,
  };
  const stmt = db.prepare('UPDATE products SET title=?, description=?, price=?, button_text=?, badge=?, features_json=?, image=?, updated_at = datetime(\'now\') WHERE id=?');
  stmt.run(updated.title, updated.description, updated.price, updated.buttonText, updated.badge || '', JSON.stringify(updated.features), updated.image, id);
  return getProductById(id);
}

export function deleteProduct(idInput: string): boolean {
  const id = normalizeProductId(idInput);
  const stmt = db.prepare('DELETE FROM products WHERE id = ?');
  const info = stmt.run(id);
  return info.changes > 0;
}
