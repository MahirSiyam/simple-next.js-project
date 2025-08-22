import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'public', 'products.json');

export async function fetchProducts() {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

export async function fetchProductById(id) {
  const products = await fetchProducts();
  return products.find((product) => product.id === id) || null;
}

export async function addProduct(product) {
  const products = await fetchProducts();
  const newProduct = { id: products.length + 1, ...product };
  const updatedProducts = [...products, newProduct];
  await fs.writeFile(DB_PATH, JSON.stringify(updatedProducts, null, 2));
  return newProduct;
}