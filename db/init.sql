BEGIN TRANSACTION;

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

CREATE INDEX IF NOT EXISTS idx_products_title ON products(title);

INSERT OR REPLACE INTO products (id, title, description, price, button_text, badge, features_json, image)
VALUES
('starter-pack', 'Starter Pack', 'Cocok untuk hadiah sederhana dan kebutuhan rutin tim.', '25000', 'Pesan Sekarang', '', '["Notebook custom","Tumbler branded","Paket kemasan sederhana"]', '/images/paket-welcome2.webp'),
('premium-pack', 'Premium Pack', 'Untuk acara resmi, client gift, dan presentasi perusahaan.', '75000', 'Pesan Premium', 'Paling Laris', '["Tas kantor premium","Box eksklusif","Logo custom penuh","Pengiriman cepat"]', '/images/paket-welcome2.webp'),
('corporate-pack', 'Corporate Pack', 'Solusi khusus untuk kebutuhan pesanan besar dan acara skala perusahaan.', 'Custom', 'Hubungi Kami', '', '["Pesanan bulk","Rekomendasi desain khusus","Konsultasi kebutuhan acara"]', '/images/paket-welcome2.webp');

CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  content TEXT NOT NULL,
  pub_date TEXT NOT NULL,
  updated_at TEXT,
  author TEXT,
  image TEXT,
  tags_json TEXT NOT NULL DEFAULT '[]',
  draft INTEGER NOT NULL DEFAULT 0
);

COMMIT;