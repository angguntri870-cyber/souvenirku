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

let blogTableInitialized = false;

async function ensureBlogPostsTable() {
  if (blogTableInitialized) {
    return;
  }

  await pool.execute(
    `CREATE TABLE IF NOT EXISTS blog_posts (
       id VARCHAR(255) PRIMARY KEY,
       title TEXT NOT NULL,
       description TEXT NOT NULL,
       content TEXT NOT NULL,
       pub_date DATETIME NOT NULL,
       updated_at DATETIME,
       author VARCHAR(255),
       image TEXT,
       tags_json TEXT NOT NULL,
       draft TINYINT(1) NOT NULL DEFAULT 0
     )`
  );

  blogTableInitialized = true;
}

function rowToPost(row: any) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    content: row.content,
    pubDate: new Date(row.pub_date),
    updatedDate: row.updated_at ? new Date(row.updated_at) : null,
    author: row.author,
    image: row.image,
    tags: JSON.parse(row.tags_json || '[]'),
    draft: Boolean(row.draft),
  };
}

export async function getAllPosts() {
  await ensureBlogPostsTable();
  const [rows] = await pool.query('SELECT * FROM blog_posts ORDER BY pub_date DESC');
  return (rows as any[]).map(rowToPost);
}

export async function getPostById(idInput: string) {
  await ensureBlogPostsTable();
  const id = normalizeProductId(idInput);
  const [rows] = await pool.query('SELECT * FROM blog_posts WHERE id = ?', [id]);
  const row = (rows as any[])[0];
  return row ? rowToPost(row) : null;
}

export async function createPost(data: any) {
  await ensureBlogPostsTable();
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  await pool.execute(
    `INSERT INTO blog_posts (id, title, description, content, pub_date, updated_at, author, image, tags_json, draft)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      data.title,
      data.description,
      data.content,
      data.pubDate ? new Date(data.pubDate) : new Date(),
      data.updatedDate ? new Date(data.updatedDate) : new Date(),
      data.author || 'Admin',
      data.image || '/images/blog-default.png',
      JSON.stringify(data.tags || []),
      data.draft ? 1 : 0,
    ]
  );
  return getPostById(id);
}

export async function updatePost(idInput: string, data: any) {
  await ensureBlogPostsTable();
  const currentId = normalizeProductId(idInput);
  const existing = await getPostById(currentId);
  if (!existing) return null;
  const newId = normalizeProductId(data.id || currentId);

  if (newId !== currentId) {
    const [conflictRows] = await pool.query('SELECT id FROM blog_posts WHERE id = ?', [newId]);
    if ((conflictRows as any[]).length > 0) {
      return null;
    }
  }

  const updated = {
    ...existing,
    ...data,
    id: newId,
    tags: data.tags ?? existing.tags,
    author: data.author ?? existing.author,
    updatedDate: data.updatedDate ? new Date(data.updatedDate) : new Date(),
  };

  await pool.execute(
    `UPDATE blog_posts SET id=?, title=?, description=?, content=?, pub_date=?, updated_at=?, author=?, image=?, tags_json=?, draft=? WHERE id=?`,
    [
      updated.id,
      updated.title,
      updated.description,
      updated.content,
      updated.pubDate,
      updated.updatedDate,
      updated.author,
      updated.image,
      JSON.stringify(updated.tags),
      updated.draft ? 1 : 0,
      currentId,
    ]
  );

  return getPostById(updated.id);
}

export async function deletePost(idInput: string) {
  await ensureBlogPostsTable();
  const id = normalizeProductId(idInput);
  const [result] = await pool.execute('DELETE FROM blog_posts WHERE id = ?', [id]);
  return (result as any).affectedRows > 0;
}
