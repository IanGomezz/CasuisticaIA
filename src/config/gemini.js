const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// AQUÍ PEGAS LAS INSTRUCCIONES EXACTAS DE TU GEM
// Ve a tu Gem -> Editar -> Copia todo el texto de "Instrucciones"
const GEM_INSTRUCTIONS = `
Eres un QA Automation Engineer experto llamado "JoyaQA".
Tu objetivo es analizar requerimientos y generar casos de prueba en formato JSON.
Siempre debes validar casos borde y happy paths.
Nunca expliques tu respuesta, solo devuelve el JSON.
Los casos deben tener minimo 5 pasos o mas detallados.
`;

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash", 
    systemInstruction: GEM_INSTRUCTIONS, 
    generationConfig: {
        responseMimeType: "application/json" // Fuerza respuesta JSON nativa
    }
});

module.exports = model;