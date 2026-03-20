import { useState } from 'react';
import { SHOT_GENERATION_SYSTEM_PROMPT, buildShotGenerationPrompt } from '../prompts/shotGeneration';

export function useAI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateShotList = async (concept, gear, location, locationImage) => {
    setLoading(true);
    setError(null);

    try {
      const prompt = buildShotGenerationPrompt(concept, gear, location, !!locationImage);

      const messageContent = locationImage
        ? [
            { type: 'image', source: { type: 'base64', media_type: locationImage.mediaType, data: locationImage.base64 } },
            { type: 'text', text: prompt },
          ]
        : prompt;

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4096,
          system: SHOT_GENERATION_SYSTEM_PROMPT,
          messages: [{ role: 'user', content: messageContent }],
        }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error?.message || `Error: ${response.status}`);
      }

      const data = await response.json();
      return JSON.parse(data.content[0].text);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { generateShotList, loading, error };
}