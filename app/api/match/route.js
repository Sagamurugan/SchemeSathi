import { matchSchemes } from '@/lib/matchEngine';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { age, gender, state, occupation, income, category, disability } = body;

        if (!age || !gender || !state || !occupation || income === undefined || !category) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const results = matchSchemes({
            age: parseInt(age),
            gender,
            state,
            occupation,
            income: parseInt(income),
            category,
            disability: !!disability
        });

        return NextResponse.json({ schemes: results, total: results.length });
    } catch (error) {
        console.error('Match API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
