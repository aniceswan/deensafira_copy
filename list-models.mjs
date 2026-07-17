import 'dotenv/config';

async function listModels() {
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (!apiKey) {
    console.error("API Key not found in .env.local");
    return;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.models) {
      console.log("=== DAFTAR MODEL YANG TERSEDIA ===");
      data.models.forEach(m => {
        if (m.supportedGenerationMethods.includes("generateContent")) {
          console.log(`- ${m.name.replace('models/', '')} (Limit: ${m.inputTokenLimit} tokens)`);
        }
      });
    } else {
      console.error("No models found or error:", data);
    }
  } catch (err) {
    console.error("Error fetching models:", err);
  }
}

listModels();
