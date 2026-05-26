const GEMINI_API_KEY = 'AIzaSyDf1a0uLqUWgnI3xEB1n1JhEuwbL6MIz94';

async function generateWithGemini(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;
  const sysPrompt = "You are an expert web developer. Output strictly pure HTML code (with embedded CSS/JS if needed) based on the user's prompt. Do NOT use markdown code blocks like ```html. Just return the raw HTML string.";
  
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: sysPrompt + "\n\nUser prompt: " + prompt }] }]
    })
  });
  
  if (!response.ok) {
    throw new Error('Failed to generate with Gemini API');
  }
  
  const data = await response.json();
  let result = data.candidates[0].content.parts[0].text;
  result = result.replace(/^```html\n?/g, '').replace(/```$/g, '');
  return result;
}