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
function normalizeProductId(value) {
  return value.toString().trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export { normalizeProductId as n, readProducts as r };
