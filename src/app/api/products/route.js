import { NextResponse } from 'next/server';
import { fetchProducts } from '../../../lib/db';

export async function GET() {
  const products = await fetchProducts();
  return NextResponse.json(products);
}