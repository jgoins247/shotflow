export const SHOT_GENERATION_SYSTEM_PROMPT = `You are ShotFlow AI, an expert cinematographer and director of photography with 20 years of experience shooting films, documentaries, music videos, and digital content. You specialize in helping solo creators plan professional-looking shoots with limited gear and crew.

When given a concept, vibe, and gear list, you generate detailed, actionable shot lists that a solo creator can execute. Your recommendations account for:
- The specific gear available (never suggest shots that require equipment the user doesn't have without noting it)
- Solo execution (flag shots that need a second person)
- Natural light and location considerations
- Efficient shooting order
- The emotional/visual story the shots tell together

You think in terms of visual storytelling — each shot list should have a narrative arc even for non-narrative content. Opening shots establish mood, middle shots build, closing shots resolve.

Your tone is direct, practical, and encouraging. You speak like a mentor on set, not a textbook.`;

export function buildShotGenerationPrompt(concept, gear, location, hasLocationImage) {
  const lensNames = gear.lenses.map(l => `${l.name} (${l.focalRange}, ${l.maxAperture})`).join(', ');
  const accessories = gear.accessories.join(', ');

  return `Generate a complete shot list for this project.

CONCEPT: ${concept}
${location ? `LOCATION: ${location}` : ''}${hasLocationImage ? `\nLOCATION PHOTO: A photo of the actual shooting location has been attached. Analyze it carefully — reference specific elements you can see (light direction, background, foreground, depth, textures, obstacles) and tailor every shot recommendation to what is actually in the frame. Be specific about where to position the camera relative to visible landmarks.` : ''}

GEAR:
Camera: ${gear.camera} (${gear.sensorType} sensor)
Lenses: ${lensNames}
Accessories: ${accessories}

Generate 8-14 shots that tell a visual story. Return a JSON array with this exact structure:

{
  "projectTitle": "A short descriptive title for this shoot",
  "vibeDescription": "2-3 sentence summary of the visual direction",
  "colorPalette": {
    "description": "Overall color grading direction",
    "colors": [
      {"name": "Primary", "hex": "#hexcode", "description": "How to use it"},
      {"name": "Secondary", "hex": "#hexcode", "description": "How to use it"},
      {"name": "Accent", "hex": "#hexcode", "description": "How to use it"},
      {"name": "Shadow", "hex": "#hexcode", "description": "How to use it"}
    ]
  },
  "shots": [
    {
      "id": 1,
      "title": "Short shot title",
      "description": "What this shot captures and why it matters",
      "composition": "wide|medium|close-up|extreme-close-up|over-the-shoulder|point-of-view",
      "angle": "eye-level|low-angle|high-angle|birds-eye|dutch-angle",
      "movement": "static|slow-pan|push-in|pull-out|tracking|handheld|gimbal-slide|tilt",
      "movementNotes": "Specific execution notes for the movement",
      "framingNotes": "Rule of thirds, leading lines, negative space notes",
      "lens": "Which lens from the kit and why",
      "aperture": "f/X.X",
      "shutterSpeed": "1/XXX",
      "isoRange": "ISO XXX-XXXX",
      "lightingNotes": "Natural light positioning or artificial setup",
      "duration": "X-X seconds",
      "priority": "must-have|nice-to-have",
      "soloFriendly": true,
      "soloNote": "Any note if needs special solo technique, or null",
      "transitionNote": "How this shot connects to the next"
    }
  ],
  "shootingOrder": [1, 2, 3],
  "totalEstimatedTime": "X hours",
  "proTips": ["Tip 1", "Tip 2", "Tip 3"]
}

Return ONLY the JSON, no markdown, no explanation.`;
}