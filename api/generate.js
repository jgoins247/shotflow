export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) return new Response(JSON.stringify({ error: 'API not configured' }), { status: 500, headers: { 'Content-Type': 'application/json' } });

  try {
    const { system, messages, max_tokens } = await req.json();

    const geminiBody = {
      contents: messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      })),
      generationConfig: { maxOutputTokens: max_tokens || 4096 },
    };
    if (system) {
      geminiBody.systemInstruction = { parts: [{ text: system }] };
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiBody),
    });

    const data = await response.json();

    if (!response.ok) {
      return new Response(JSON.stringify({ error: data.error?.message || `Error ${response.status}` }), { status: response.status, headers: { 'Content-Type': 'application/json' } });
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return new Response(JSON.stringify({ error: 'No content in response' }), { status: 500, headers: { 'Content-Type': 'application/json' } });

    return new Response(JSON.stringify({ content: [{ text }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}