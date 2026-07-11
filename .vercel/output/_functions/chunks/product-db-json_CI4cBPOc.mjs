import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const productsSource = [
	{
		id: "starter-pack",
		title: "Starter Pack",
		description: "Cocok untuk hadiah sederhana dan kebutuhan rutin tim.",
		price: "25000",
		buttonText: "Pesan Sekarang",
		badge: "",
		features: [
			"Notebook custom",
			"Tumbler branded",
			"Paket kemasan sederhana"
		],
		image: "/images/paket-welcome2.webp"
	},
	{
		id: "premium-pack",
		title: "Premium Pack",
		description: "Untuk acara resmi, client gift, dan presentasi perusahaan.",
		price: "75000",
		buttonText: "Pesan Premium",
		badge: "Paling Laris",
		features: [
			"Tas kantor premium",
			"Box eksklusif",
			"Logo custom penuh",
			"Pengiriman cepat"
		],
		image: "/images/paket-welcome2.webp"
	},
	{
		id: "corporate-pack",
		title: "Corporate Pack",
		description: "Solusi khusus untuk kebutuhan pesanan besar dan acara skala perusahaan.",
		price: "Custom",
		buttonText: "Hubungi Kami",
		badge: "",
		features: [
			"Pesanan bulk",
			"Rekomendasi desain khusus",
			"Konsultasi kebutuhan acara"
		],
		image: "/images/paket-welcome2.webp"
	}
];

const sourceProductsFile = resolve(dirname(fileURLToPath(import.meta.url)), "../data/products.json");
const productsFile = process.env.NODE_ENV === "production" ? "/tmp/products.json" : sourceProductsFile;
async function ensureProductsFile() {
  if (productsFile === sourceProductsFile) return;
  try {
    await readFile(productsFile, "utf8");
  } catch {
    await writeFile(productsFile, JSON.stringify(productsSource, null, 2), "utf8");
  }
}
async function readProducts() {
  try {
    await ensureProductsFile();
    const contents = await readFile(productsFile, "utf8");
    return JSON.parse(contents);
  } catch (err) {
    return [];
  }
}
async function writeProducts(products) {
  await writeFile(productsFile, JSON.stringify(products, null, 2), "utf8");
}
async function getAllProducts() {
  return await readProducts();
}
async function getProductById(idInput) {
  const products = await readProducts();
  const id = normalizeProductId(idInput);
  return products.find((product) => product.id === id) || null;
}
async function createProduct(data) {
  const products = await readProducts();
  const id = normalizeProductId(data.id || data.title || Date.now().toString());
  const existing = products.some((product) => product.id === id);
  if (existing) return null;
  const newProduct = {
    id,
    title: String(data.title),
    description: String(data.description),
    price: String(data.price),
    buttonText: String(data.buttonText || "Pesan Sekarang"),
    badge: String(data.badge || ""),
    features: parseProductFeatures(data.features),
    image: String(data.image || "/images/paket-welcome2.webp")
  };
  products.push(newProduct);
  await writeProducts(products);
  return newProduct;
}
async function updateProduct(idInput, data) {
  const products = await readProducts();
  const id = normalizeProductId(idInput);
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) return null;
  const existing = products[index];
  const updated = {
    ...existing,
    title: typeof data.title === "string" ? data.title : existing.title,
    description: typeof data.description === "string" ? data.description : existing.description,
    price: typeof data.price === "string" ? data.price : existing.price,
    buttonText: typeof data.buttonText === "string" ? data.buttonText : existing.buttonText,
    badge: typeof data.badge === "string" ? data.badge : existing.badge,
    features: data.features ? parseProductFeatures(data.features) : existing.features,
    image: typeof data.image === "string" ? data.image : existing.image
  };
  products[index] = updated;
  await writeProducts(products);
  return updated;
}
async function deleteProduct(idInput) {
  const products = await readProducts();
  const id = normalizeProductId(idInput);
  const filtered = products.filter((product) => product.id !== id);
  if (filtered.length === products.length) return false;
  await writeProducts(filtered);
  return true;
}
function normalizeProductId(value) {
  return value.toString().trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function parseProductFeatures(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string") {
    return value.split(",").map((item) => item.trim()).filter(Boolean);
  }
  return [];
}

export { getProductById as a, createProduct as c, deleteProduct as d, getAllProducts as g, normalizeProductId as n, parseProductFeatures as p, readProducts as r, updateProduct as u };
