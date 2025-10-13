// server.js (Node.js with Express)
const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.json());

let heatmapData = []; // In a real app, this would be a database

app.post('/track-interaction', (req, res) => {
    const { x, y, type } = req.body;
    heatmapData.push({ x, y, type, timestamp: new Date() });
    res.status(200).send('Interaction tracked');
});

app.get('/heatmap-data', (req, res) => {
    // Process raw data into a format suitable for heatmap.js
    const aggregatedData = {};
    heatmapData.forEach(item => {
        const key = `${item.x},${item.y}`;
        if (!aggregatedData[key]) {
            aggregatedData[key] = { x: item.x, y: item.y, value: 0 };
        }
        aggregatedData[key].value += 1; // Increment value for each interaction
    });
    const formattedData = Object.values(aggregatedData);
    res.json({ max: calculateMax(formattedData), data: formattedData });
});

function calculateMax(data) {
    let max = 0;
    data.forEach(item => {
        if (item.value > max) {
            max = item.value;
        }
    });
    return max;
}

app.listen(3000, () => {
    console.log('Server listening on port 3000');
});