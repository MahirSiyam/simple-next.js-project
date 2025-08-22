import { NextResponse } from 'next/server';
import { addProduct } from '../../../lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { name, description, price } = await request.json();
  if (!name || !description || !price) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  const newProduct = await addProduct({ name, description, price });
  return NextResponse.json(newProduct, { status: 201 });
}