'use client';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">Product App</Link>
        <div className="space-x-4">
          <Link href="/products" className="hover:underline">Products</Link>
          {session ? (
            <>
              <Link href="/dashboard/add-product" className="hover:underline">Add Product</Link>
              <button onClick={() => signOut()} className="hover:underline">Logout</button>
            </>
          ) : (
            <Link href="/login" className="hover:underline">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}