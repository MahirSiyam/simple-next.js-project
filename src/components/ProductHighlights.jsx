import ProductCard from './ProductCard';
import { fetchProducts } from '../lib/db';

export default async function ProductHighlights() {
  const products = await fetchProducts();
  const highlights = products.slice(0, 3);

  return (
    <section className="container mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {highlights.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}