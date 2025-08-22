import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-md">
      <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-2">{product.description}</p>
      <p className="text-lg font-bold mb-4">${product.price}</p>
      <Link href={`/products/${product.id}`} className="text-blue-500 hover:underline">
        View Details
      </Link>
    </div>
  );
}