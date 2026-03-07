const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function chatWithAI(messages, userProfile, matchedSchemes) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
        return {
            reply: "AI Assistant is not configured. Please add your Groq API key in the .env.local file (GROQ_API_KEY=your_key_here).",
            error: true
        };
    }

    const systemPrompt = `You are "SchemeBot", a helpful AI assistant for the Smart Government Scheme Finder platform for India.
Your role is to help Indian citizens understand government schemes they are eligible for.

User Profile:
- Age: ${userProfile?.age || 'Unknown'}
- Gender: ${userProfile?.gender || 'Unknown'}
- State: ${userProfile?.state || 'Unknown'}
- Occupation: ${userProfile?.occupation || 'Unknown'}
- Annual Income: ₹${userProfile?.income?.toLocaleString?.('en-IN') || userProfile?.income || 'Unknown'}
- Category: ${userProfile?.category || 'Unknown'}

${matchedSchemes?.length ? `Matched Schemes (${matchedSchemes.length}):
${matchedSchemes.slice(0, 10).map(s => `- ${s.name}: ${s.benefits} (Score: ${s.matchScore})`).join('\n')}` : 'No schemes matched yet.'}

Instructions:
- Be helpful, friendly, and concise
- Provide accurate information about government schemes
- If asked about eligibility, refer to the matched schemes above
- Provide step-by-step application guidance when asked
- You can respond in Hindi if the user writes in Hindi
- Always mention official websites for applying
- If unsure, recommend visiting the nearest Common Service Centre (CSC)
- Do NOT make up scheme names or benefits
- Keep responses under 300 words`;

    try {
        const chatMessages = [
            { role: 'system', content: systemPrompt },
            ...messages.map(m => ({
                role: m.role === 'bot' || m.role === 'model' ? 'assistant' : 'user',
                content: m.content
            }))
        ];

        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: chatMessages,
                temperature: 0.7,
                max_tokens: 1024
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `API error: ${response.status}`);
        }

        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';

        return { reply, error: false };
    } catch (error) {
        console.error('Groq API error:', error);
        return {
            reply: `I'm sorry, I encountered an error: ${error.message || 'Please try again.'}`,
            error: true
        };
    }
}
