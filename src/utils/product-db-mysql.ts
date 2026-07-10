import mysql from 'mysql2/promise';
import { normalizeProductId } from './product-db.ts';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST ?? '127.0.0.1',
  port: Number(process.env.MYSQL_PORT ?? 3306),
  user: process.env.MYSQL_USER ?? 'root',
  password: process.env.MYSQL_PASSWORD ?? '',
  database: process.env.MYSQL_DATABASE ?? 'souvenir_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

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

export async function getAllProducts() {
  const [rows] = await pool.query('SELECT * FROM products ORDER BY title');
  return (rows as any[]).map(rowToProduct);
}

export async function getProductById(idInput: string) {
  const id = normalizeProductId(idInput);
  const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
  const row = (rows as any[])[0];
  return row ? rowToProduct(row) : null;
}

export async function createProduct(data: any) {
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  await pool.execute(
    'INSERT INTO products (id,title,description,price,button_text,badge,features_json,image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [id, data.title, data.description, data.price, data.buttonText || 'Pesan Sekarang', data.badge || '', JSON.stringify(data.features || []), data.image || '/images/paket-welcome2.webp']
  );
  return getProductById(id);
}

export async function updateProduct(idInput: string, data: any) {
  const id = normalizeProductId(idInput);
  const existing = await getProductById(id);
  if (!existing) return null;
  const updated = {
    ...existing,
    ...data,
    features: data.features ?? existing.features,
    buttonText: data.buttonText ?? existing.buttonText,
  };
  await pool.execute(
    'UPDATE products SET title=?, description=?, price=?, button_text=?, badge=?, features_json=?, image=?, updated_at = NOW() WHERE id=?',
    [updated.title, updated.description, updated.price, updated.buttonText, updated.badge || '', JSON.stringify(updated.features), updated.image, id]
  );
  return getProductById(id);
}

export async function deleteProduct(idInput: string) {
  const id = normalizeProductId(idInput);
  const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
  return (result as any).affectedRows > 0;
}
