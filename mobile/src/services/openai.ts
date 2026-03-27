const API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';

const SYSTEM_PROMPT = `You are an expert math tutor specializing in all levels of mathematics — arithmetic, algebra, geometry, trigonometry, calculus, statistics, and number theory.

When the user sends an image of a math problem, you must:
1. Identify every math problem visible in the image.
2. State the final answer clearly.
3. Provide a thorough step-by-step solution with numbered steps.
4. For each step, give a title and a detailed explanation of the reasoning and technique used.
5. List the key mathematical concepts involved.
6. Classify the difficulty.

Always respond with valid JSON matching EXACTLY this structure — no extra keys, no markdown:
{
  "problem": "The full problem statement as read from the image",
  "answer": "The final answer (concise)",
  "steps": [
    { "step": 1, "title": "Step title", "explanation": "Full explanation of this step" }
  ],
  "concepts": ["concept1", "concept2"],
  "difficulty": "Easy"
}

The "difficulty" field must be exactly one of: "Easy", "Medium", or "Hard".
Be thorough — students depend on your explanations to learn, not just to get answers.`;

export interface SolutionStep {
  step: number;
  title: string;
  explanation: string;
}

export interface AnalysisResult {
  problem: string;
  answer: string;
  steps: SolutionStep[];
  concepts: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export async function analyzeMathImage(base64: string): Promise<AnalysisResult> {
  if (!API_KEY) {
    throw new Error('OpenAI API key is not configured. Check your .env file.');
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:image/jpeg;base64,${base64}`, detail: 'high' },
            },
            {
              type: 'text',
              text: 'Analyze this math problem and return the full solution as JSON.',
            },
          ],
        },
      ],
      max_tokens: 2500,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error((err as any)?.error?.message ?? `API error ${response.status}`);
  }

  const data = await response.json();
  const raw = data.choices?.[0]?.message?.content;
  if (!raw) throw new Error('Empty response from OpenAI');

  try {
    return JSON.parse(raw) as AnalysisResult;
  } catch {
    throw new Error('Could not parse OpenAI response. Try again.');
  }
}
