export default function Hero() {
  return (
    <section className="bg-gray-100 dark:bg-gray-900 text-center py-16">
      <h1 className="text-4xl font-bold mb-4">Welcome to Product App</h1>
      <p className="text-lg mb-6">Discover our amazing products and manage your own!</p>
      <a href="/products" className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600">
        View Products
      </a>
    </section>
  );
}