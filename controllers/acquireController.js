
const kunnaService = require('../services/kunnaService');
const PreparedData = require('../models/preparedData'); 

async function acquireData(req, res) {
    try {
        
        const data = await kunnaService.getCleanDataFromKunna();

        
        const newData = new PreparedData({
            features: data.features,
            featureCount: 7,
            targetDate: data.targetDate,
            dailyValues: data.dailyValues,
            kunnaMeta: data.kunnaMeta,
            fetchMeta: data.fetchMeta
        });

        
        const savedData = await newData.save();
        console.log(`[ACQUIRE] Dato guardado con ID: ${savedData._id}`);

        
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


function health(req, res) {
    res.json({ status: 'ok', service: 'acquire' });
}

module.exports = { acquireData, health };
