const qaService = require('../services/qaService');

exports.createTestCases = async (req, res) => {
    try {
        const { ticketContext, requestedTestCases } = req.body;

       
        if (!ticketContext || !ticketContext.description || !requestedTestCases || !Array.isArray(requestedTestCases)) {
            return res.status(400).json({
                success: false,
                error: "Estructura inválida. Se requiere 'ticketContext' (objeto) y 'requestedTestCases' (array)."
            });
        }

        const result = await qaService.generateTestCases({ ticketContext, requestedTestCases });

        res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};