import { useState } from 'react';
import { SHOT_GENERATION_SYSTEM_PROMPT, buildShotGenerationPrompt } from '../prompts/shotGeneration';

export function useAI(apiKey) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateShotList = async (concept, gear, location) => {
    if (!apiKey) throw new Error('API key required. Please add your Anthropic API key in Settings.');
    setLoading(true); setError(null);
    try {
      const prompt = buildShotGenerationPrompt(concept, gear, location);
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 4096, system: SHOT_GENERATION_SYSTEM_PROMPT, messages: [{ role: 'user', content: prompt }] })
      });
      if (!response.ok) { const e = await response.json().catch(() => ({})); throw new Error(e.error?.message || `API error: ${response.status}`); }
      const data = await response.json();
      return JSON.parse(data.content[0].text);
    } catch (err) { setError(err.message); throw err; }
    finally { setLoading(false); }
  };

  return { generateShotList, loading, error };
}
