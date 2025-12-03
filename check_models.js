require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  
  try {
    // Esto obtiene la lista cruda de modelos disponibles para TU cuenta
    // Nota: No todos los modelos sirven para generar texto (algunos son para vectores/embeddings)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); 
    // Truco: No necesitamos instanciar un modelo para listar, 
    // pero usaremos el cliente genérico si el SDK lo permite, 
    // si no, haremos un fetch directo que es infalible.
    
    console.log("--- Conectando con Google API ---");
    console.log("API Key usada:", process.env.GEMINI_API_KEY ? "Cargada (OK)" : "Faltante (ERROR)");

    // Hacemos una petición directa para listar modelos (bypass del SDK para ver la verdad cruda)
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();

    if (data.error) {
        console.error("Error de la API:", data.error.message);
        return;
    }

    console.log("\nModelos Disponibles para 'generateContent':");
    const contentModels = data.models.filter(m => m.supportedGenerationMethods.includes("generateContent"));
    
    contentModels.forEach(m => {
        console.log(`\x1b[32m${m.name.replace('models/', '')}\x1b[0m`); // Muestra en verde
    });

  } catch (error) {
    console.error("Error ejecutando el script:", error);
  }
}

listModels();