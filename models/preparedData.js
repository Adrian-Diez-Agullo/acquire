// models/preparedData.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PreparedDataSchema = new Schema({
    // 1. Datos procesados (Clean Data) para la IA
    features: { 
        type: [Number], 
        required: true,
        // Validación: asegurar que sean 7 números exactos
        validate: [val => val.length === 7, '{PATH} debe tener exactamente 7 elementos']
    },
    featureCount: { type: Number, default: 7 },
    
    // 2. Control de la predicción
    scalerVersion: { type: String, default: "v1" },
    createdAt: { type: Date, default: Date.now },
    targetDate: { type: Date, required: true },   // El día objetivo (Hoy o Mañana)
    
    // 3. Trazabilidad del dato bruto (Raw Data)
    dailyValues: [Number], // Los 3 valores de consumo que bajamos de Kunna
    
    // 4. Metadatos de Kunna (Origen)
    kunnaMeta: {
        alias: String,      // Ej: "6339651"
        name: String,       // Ej: "1d"
        daysUsed: [String]  // Ej: ["2025-11-25", "2025-11-24", ...]
    },
    
    // 5. Metadatos de la petición (Auditoría)
    fetchMeta: {
        timeStart: Date,
        timeEnd: Date
    },
    
    source: { type: String, default: "acquire" }
});

module.exports = mongoose.model('PreparedData', PreparedDataSchema);