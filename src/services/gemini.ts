const API_ENDPOINT = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/assistant';

export async function askAssistant(prompt: string): Promise<string> {
  try {
    // Validate input on client side
    if (!prompt || typeof prompt !== 'string') {
      throw new Error('Invalid prompt');
    }

    // Limit input length
    const truncatedPrompt = prompt.trim().slice(0, 1000);
    
    if (!truncatedPrompt) {
      throw new Error('Prompt cannot be empty');
    }

    // Call backend API instead of direct AI access
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt: truncatedPrompt }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      // Don't expose internal error details
      if (response.status === 400) {
        throw new Error('Invalid request');
      } else if (response.status === 429) {
        throw new Error('Too many requests. Please try again later.');
      } else if (response.status >= 500) {
        throw new Error('Service temporarily unavailable');
      }
      
      throw new Error(errorData.message || 'Failed to get response');
    }

    const data = await response.json();
    return data.response || "I'm sorry, I couldn't process that request.";
    
  } catch (error) {
    // Log error internally but don't expose details
    console.error('Assistant Error:', error instanceof Error ? error.message : 'Unknown error');
    return "I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
}
