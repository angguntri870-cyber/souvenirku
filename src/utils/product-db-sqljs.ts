import initSqlJs from 'sql.js';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const SQL = await initSqlJs({
  locateFile: (file) => {
    // If running in Node (server), load from node_modules filesystem path
    if (typeof process === 'object' && process.versions && process.versions.node) {
      return resolve(__dirname, '../../node_modules/sql.js/dist', file);
    }
    // If running in browser, serve from public/libs
    return `/libs/${file}`;
  },
});

const DB_PATH = resolve('db', 'products.db');
const INIT_SQL_PATH = resolve('db', 'init.sql');

function openDatabase() {
  if (existsSync(DB_PATH)) {
    const buf = readFileSync(DB_PATH);
    return new SQL.Database(new Uint8Array(buf));
  }

  const db = new SQL.Database();
  if (existsSync(INIT_SQL_PATH)) {
    const initSql = readFileSync(INIT_SQL_PATH, 'utf8');
    db.run(initSql);
  }
  // persist new DB
  const data = db.export();
  writeFileSync(DB_PATH, Buffer.from(data));
  return db;
}

function exportAndSave(db: any) {
  const data = db.export();
  writeFileSync(DB_PATH, Buffer.from(data));
}

function normalizeProductId(value: string): string {
  return value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function rowToProduct(row: any) {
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

export function getAllProducts() {
  const db = openDatabase();
  const stmt = db.prepare('SELECT * FROM products ORDER BY title');
  const products: any[] = [];
  while (stmt.step()) {
    products.push(rowToProduct(stmt.getAsObject()));
  }
  stmt.free();
  db.close();
  return products;
}

export function getProductById(idInput: string) {
  const id = normalizeProductId(idInput);
  const db = openDatabase();
  const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
  stmt.bind([id]);
  const row = stmt.step() ? stmt.getAsObject() : null;
  stmt.free();
  db.close();
  return row ? rowToProduct(row) : null;
}

export function createProduct(data: any) {
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  const db = openDatabase();
  const stmt = db.prepare('INSERT INTO products (id,title,description,price,button_text,badge,features_json,image) VALUES (?,?,?,?,?,?,?,?)');
  stmt.run([id, data.title, data.description, data.price, data.buttonText || 'Pesan Sekarang', data.badge || '', JSON.stringify(data.features || []), data.image || '/images/paket-welcome2.webp']);
  stmt.free();
  exportAndSave(db);
  db.close();
  return getProductById(id);
}

export function updateProduct(idInput: string, data: any) {
  const id = normalizeProductId(idInput);
  const existing = getProductById(id);
  if (!existing) return null;
  const updated = {
    ...existing,
    ...data,
    features: data.features ?? existing.features,
    buttonText: data.buttonText ?? existing.buttonText,
  };
  const db = openDatabase();
  const stmt = db.prepare('UPDATE products SET title=?, description=?, price=?, button_text=?, badge=?, features_json=?, image=?, updated_at = datetime(\'now\') WHERE id=?');
  stmt.run([updated.title, updated.description, updated.price, updated.buttonText, updated.badge || '', JSON.stringify(updated.features), updated.image, id]);
  stmt.free();
  exportAndSave(db);
  db.close();
  return getProductById(id);
}

export function deleteProduct(idInput: string) {
  const id = normalizeProductId(idInput);
  const db = openDatabase();
  const stmt = db.prepare('DELETE FROM products WHERE id = ?');
  stmt.run([id]);
  const changes = db.getRowsModified();
  stmt.free();
  exportAndSave(db);
  db.close();
  return changes > 0;
}
