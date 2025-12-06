// controllers/acquireController.js
const kunnaService = require('../services/kunnaService');
const PreparedData = require('../models/preparedData'); // <--- Importamos el Modelo

async function acquireData(req, res) {
    try {
        // 1. Llamamos al servicio para que haga el trabajo sucio
        const data = await kunnaService.getCleanDataFromKunna();

        // 2. Creamos la instancia de Mongoose (Aquí "rellenamos el molde")
        const newData = new PreparedData({
            features: data.features,
            featureCount: 7,
            targetDate: data.targetDate,
            dailyValues: data.dailyValues,
            kunnaMeta: data.kunnaMeta,
            fetchMeta: data.fetchMeta
        });

        // 3. GUARDAMOS EN MONGODB
        const savedData = await newData.save();
        console.log(`[ACQUIRE] Dato guardado con ID: ${savedData._id}`);

        // 4. Respondemos al cliente (Orquestador/Postman)
        res.status(201).json({
            dataId: savedData._id,
            features: savedData.features,
            featureCount: 7,
            scalerVersion: savedData.scalerVersion,
            createdAt: savedData.createdAt
        });

    } catch (error) {
        console.error("Error en acquireData:", error);
        res.status(500).json({ error: error.message });
    }
}

// Endpoint de salud
function health(req, res) {
    res.json({ status: 'ok', service: 'acquire' });
}

module.exports = { acquireData, health };
