import axios from 'axios';

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'qwen/qwen3.6-plus:free';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function callGPT(systemPrompt, userMessage, apiKey) {
  await sleep(2000); // Delay for 2 seconds

  if (!apiKey) {
    throw new Error('No API key configured. Click the ⚙️ settings icon in the top bar to add your OpenRouter key.');
  }

  let attempts = 0;
  let response;
  let delay = 1000; // Initial delay of 1 second

  while (attempts < 5) {
    try {
      attempts++; // Increment attempts at the start
      response = await axios.post(
        OPENROUTER_BASE,
        {
          model: MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userMessage },
          ],
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://studybuddy.app',
            'X-Title': 'StudyBuddy',
          },
        }
      );
      return response.data.choices[0].message.content;
    } catch (error) {
      if (error.response && error.response.status === 429) {
        // If rate limited, wait and retry
        console.log(`Rate limit hit, retrying in ${delay / 1000} seconds...`);
        await sleep(delay); // Wait for the delay
        delay *= 2; // Exponential backoff
      } else {
        const status = error?.response?.status;
        if (status === 401) {
          throw new Error('Unauthorized (401). Your OpenRouter API key is missing or invalid. Open ⚙️ settings and paste your OpenRouter key (it should start with "sk-or-").');
        }
        const apiMessage =
          error?.response?.data?.error?.message ||
          error?.response?.data?.message ||
          error?.message;
        const details = status ? ` (HTTP ${status})` : '';
        throw new Error(apiMessage ? `${apiMessage}${details}` : `AI request failed${details}.`);
      }
    }
  }
  throw new Error('Maximum retry attempts reached');
}

export const aiService = {
  /** Generate a concise study summary. Uses provided content if available, otherwise uses name. */
  async generateSummary(name, apiKey, content = '') {
    const system = 'You are an expert study tutor. Give clear, well-structured, student-friendly explanations.';
    const user = content?.trim()
      ? `Here is my study material for "${name}":\n\n${content}\n\nPlease write a concise but thorough summary of this material. Use short paragraphs with clear headings. Keep it under 350 words.`
      : `Write a concise but thorough study summary for: "${name}". Use short paragraphs with clear headings where helpful. Keep it under 300 words.`;
    return callGPT(system, user, apiKey);
  },

  /** Generate flashcards (JSON array). Uses provided content if available, otherwise uses name. */
  async generateFlashcards(name, apiKey, content = '') {
    console.log('Generating flashcards for:', { name, content });

    const system = 'You are an expert study tutor. Return ONLY a valid JSON array, no extra text or markdown fences.';
    const user = content?.trim()
      ? `Here is my study material for "${name}":\n\n${content}\n\nCreate 5 flashcards based strictly on this material.\nReturn ONLY a raw JSON array:\n[{"question":"...","answer":"..."}]`
      : `Create 5 flashcards for: "${name}".\nReturn ONLY a raw JSON array:\n[{"question":"...","answer":"..."}]`;
    const raw = await callGPT(system, user, apiKey);
    console.log('Raw response from AI:', raw);

    // Strip any accidental markdown fences the model may add
    const cleaned = raw.replace(/```json|```/g, '').trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      return [{ question: name, answer: cleaned }];
    }
  },
};
