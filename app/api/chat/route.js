import { chatWithAI } from '@/lib/gemini';
import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { messages, userProfile, matchedSchemes } = await request.json();

        if (!messages || !messages.length) {
            return NextResponse.json({ error: 'No messages provided' }, { status: 400 });
        }

        const result = await chatWithAI(messages, userProfile, matchedSchemes);
        return NextResponse.json(result);
    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json({
            reply: 'Sorry, something went wrong. Please try again.',
            error: true
        }, { status: 500 });
    }
}
