import { fetchProductById } from '../../../lib/db';
import { notFound } from 'next/navigation';

export default async function ProductDetailsPage({ params }) {
  const product = await fetchProductById(parseInt(params.id));

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-lg mb-4">{product.description}</p>
      <p className="text-xl font-semibold mb-4">${product.price}</p>
      <a href="/products" className="text-blue-500 hover:underline">
        Back to Products
      </a>
    </div>
  );
}