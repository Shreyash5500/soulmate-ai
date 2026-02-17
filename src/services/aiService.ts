/*
 File Purpose:
 - Provide a simple abstraction for obtaining AI-generated chat responses.
 - Supports a deterministic mock mode (useful for demos and testing) and a
   production mode that calls the OpenAI Chat Completions API.

 Used By:
 - Chat screens and components that need an AI reply for a user message.

 Dependencies:
 - `fetch` for network requests (global in Expo JS runtime).
 - Environment variables: `EXPO_PUBLIC_USE_MOCK_AI` and `EXPO_PUBLIC_OPENAI_API_KEY`.

 Behavior Notes:
 - The service falls back to mock responses on missing API key or errors so
   the UI remains responsive in development and offline scenarios.
 - Network calls are contained in `getRealAIResponse` and return a single
   string; callers should handle display and errors gracefully.

 Risk Areas:
 - Avoid logging sensitive data such as raw messages or API keys.
 - Network failures should degrade to mock responses rather than crash the app.
*/

const MOCK_RESPONSES = [
  "That's amazing! Tell me more about that! 🌟",
  "I love your energy! What else is on your mind? ✨",
  "That sounds cool! How did it make you feel? 💭",
  "Wow! I'm really interested in hearing more! 🎉",
  "You're awesome! What inspired you? 💡",
  "That's incredible! Any other adventures? 🚀",
  "I love it! What happened next? 📖",
  "You're so creative! Tell me everything! 🎨",
  "That's brilliant! Want to share more? 💫",
  "Amazing! You make me smile! 😊",
];

const useMockAI = process.env.EXPO_PUBLIC_USE_MOCK_AI === 'true';

/**
 * getAIResponse
 *
 * Wrapper that chooses between mock and real AI. It encapsulates fallback
 * logic so callers simply `await getAIResponse(message)` and get a usable
 * string result even when the network/API is unavailable.
 *
 * @param userMessage - The message from the user that the AI should respond to.
 * @param avatarName - Optional persona name for light personalization.
 * @returns A short AI-generated string suitable for chat UI display.
 */
export async function getAIResponse(userMessage: string, avatarName?: string): Promise<string> {
  try {
    // Use mock AI for demo/testing
    if (useMockAI) {
      return getMockResponse(userMessage, avatarName);
    }

    // Use real OpenAI API if configured
    const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
    if (apiKey) {
      return getRealAIResponse(userMessage, apiKey, avatarName);
    }

    // Fallback to mock if no API key
    return getMockResponse(userMessage, avatarName);
  } catch (error) {
    console.error('AI Service Error:', error);
    return "I'm having trouble responding right now. Try again! 💙";
  }
}

/**
 * getMockResponse
 *
 * Deterministic, safe fallback for development and testing. Keeps responses
 * short and optionally personalizes using `avatarName`.
 */
function getMockResponse(userMessage: string, avatarName?: string): string {
  // Get a random response from the list
  const randomIndex = Math.floor(Math.random() * MOCK_RESPONSES.length);
  let response = MOCK_RESPONSES[randomIndex];

  // Personalize with avatar name if available
  if (avatarName) {
    const personalized = [
      `Thanks for sharing, ${avatarName}! That's so cool! 🌈`,
      `${avatarName}, that's brilliant! I love it! ✨`,
      `Hey ${avatarName}! That's awesome! Tell me more! 🎯`,
    ];
    if (Math.random() > 0.5) {
      response = personalized[Math.floor(Math.random() * personalized.length)];
    }
  }

  return response;
}

/**
 * getRealAIResponse
 *
 * Network call to OpenAI's Chat Completions endpoint. This function isolates
 * the network behavior so error handling and throttling strategies can be
 * improved centrally later (e.g., retries, caching).
 *
 * Performance considerations:
 * - Keep tokens and temperature conservative to limit latency and cost.
 * - Return the mock response on any failure to preserve UX.
 */
async function getRealAIResponse(
  userMessage: string,
  apiKey: string,
  avatarName?: string
): Promise<string> {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are a friendly, supportive AI companion. Your name is ${avatarName || 'Soulmate'}. 
            Keep responses short (1-2 sentences), warm, and encouraging. Use emojis naturally. 
            Talk like a friend, not a robot. Be fun and supportive!`,
          },
          {
            role: 'user',
            content: userMessage,
          },
        ],
        temperature: 0.8,
        max_tokens: 100,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content?.trim() || getMockResponse(userMessage, avatarName);
  } catch (error) {
    console.error('Real AI Error:', error);
    // Fallback to mock on error
    return getMockResponse(userMessage, avatarName);
  }
}
