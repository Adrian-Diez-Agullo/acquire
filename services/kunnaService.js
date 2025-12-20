


const KUNNA_URL = "https://openapi.kunna.es/data/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3NjM2NDEwNjB9.ixb4O5Jgk-e_oPMSsycpD7A_iGVqIl4Ijl2a_kLrT94";
const BUILDING_UID = "MLU00360002"; 


async function getCleanDataFromKunna() {
    console.log("[SERVICE] Calculando fechas y conectando con Kunna...");

    
    const now = new Date();
    const currentHour = now.getHours();
    let targetDate = new Date(now);
    targetDate.setHours(0,0,0,0);

    if (currentHour >= 23) {
        targetDate.setDate(targetDate.getDate() + 1); 
    }
    

    
    const timeEnd = new Date(targetDate);
    const timeStart = new Date(targetDate);
    timeStart.setDate(timeStart.getDate() - 3);

    
    const requestBody = {
        "time_start": timeStart.toISOString(),
        "time_end": timeEnd.toISOString(),
        "filters": [
            { "filter": "name", "values": ["1d"] },
            { "filter": "uid", "values": [BUILDING_UID] }
        ],
        "limit": 100,
        "count": false,
        "order": "DESC" 
    };

    const response = await fetch(KUNNA_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) throw new Error(`Kunna Error: ${response.statusText}`);

    const json = await response.json();
    const rawValues = json.result.values || [];
    
    
    const consumptionValues = rawValues.map(row => row[2]);

    if (consumptionValues.length < 3) {
        throw new Error(`Datos insuficientes de Kunna. Recibidos: ${consumptionValues.length}`);
    }

   
    const last3Days = consumptionValues.slice(0, 3);
    
   
    const feat_hora = 12; 
    const feat_diaSem = targetDate.getDay();
    const feat_mes = targetDate.getMonth() + 1;
    const feat_diaMes = targetDate.getDate();

    const features = [...last3Days, feat_hora, feat_diaSem, feat_mes, feat_diaMes];

    
    return {
        features: features,
        targetDate: targetDate,
        dailyValues: last3Days,
        kunnaMeta: {
            alias: BUILDING_UID,
            name: "1d",
            daysUsed: rawValues.map(r => r[0])
        },
        fetchMeta: {
            timeStart: timeStart,
            timeEnd: timeEnd
        }
    };
}

module.exports = { getCleanDataFromKunna };