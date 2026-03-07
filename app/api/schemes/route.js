import schemes from '@/data/schemes.json';
import { NextResponse } from 'next/server';

export async function GET() {
    return NextResponse.json({ schemes, total: schemes.length });
}
