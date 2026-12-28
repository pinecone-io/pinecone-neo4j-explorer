import { NextRequest, NextResponse } from 'next/server';
import { Pinecone } from '@pinecone-database/pinecone';

let pc: Pinecone | undefined;

function getPinecone() {
  if (!pc) {
    pc = new Pinecone();
  }
  return pc;
}

export async function POST(req: NextRequest) {
  const { ids } = await req.json();

  const index = getPinecone().index('scotus');
  const results = await index.fetch(ids);

  return NextResponse.json({ results });
}