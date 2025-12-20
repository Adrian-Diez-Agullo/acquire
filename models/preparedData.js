
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PreparedDataSchema = new Schema({
    
    features: { 
        type: [Number], 
        required: true,
        
        validate: [val => val.length === 7, '{PATH} debe tener exactamente 7 elementos']
    },
    featureCount: { type: Number, default: 7 },
    

    scalerVersion: { type: String, default: "v1" },
    createdAt: { type: Date, default: Date.now },
    targetDate: { type: Date, required: true },  
    
    
    dailyValues: [Number], 
    
    
    kunnaMeta: {
        alias: String,      
        name: String,       
        daysUsed: [String]  
    },
    
    
    fetchMeta: {
        timeStart: Date,
        timeEnd: Date
    },
    
    source: { type: String, default: "acquire" }
});

module.exports = mongoose.model('PreparedData', PreparedDataSchema);