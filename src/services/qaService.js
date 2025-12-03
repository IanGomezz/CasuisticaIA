const model = require('../config/gemini');

exports.generateTestCases = async (data) => {
    const { ticketContext, requestedTestCases } = data;

    // Construimos un Prompt mucho más rico
    const userPrompt = `
    CONTEXTO DE LA TARJETA (USER STORY):
    - Título: ${ticketContext.title}
    - Descripción: ${ticketContext.description}
    - Criterios de Aceptación: ${ticketContext.acceptanceCriteria.join('; ')}
    - Notas Técnicas: ${ticketContext.technicalNotes || "N/A"}

    TAREA:
    Necesito que redacutes los pasos detallados y el resultado esperado SOLO para la siguiente lista de títulos de casos de prueba que ya he definido. Podes inventar nuevos casos pero aclaralo en el titulo.

    LISTA DE CASOS A REDACTAR:
    ${requestedTestCases.map(t => `- ${t}`).join('\n')}

    FORMATO DE SALIDA (JSON):
    Devuelve un objeto con un array "detailedCases".
    Cada objeto debe tener: "title" (el que yo te di), "preconditions", "steps" (array de strings), "expectedResult".
    `;

    try {
        const result = await model.generateContent(userPrompt);
        const response = await result.response;
        return JSON.parse(response.text());
    } catch (error) {
        // Manejo de error mejorado para ver qué pasó
        console.error("Error en Gemini:", error);
        throw new Error(`Fallo en la generación de IA: ${error.message}`);
    }
};