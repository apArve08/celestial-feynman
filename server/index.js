const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');
const { startMqttService } = require('./mqttService');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Start Mock Device Integration
startMqttService();

// Routes

// 1. Status
app.get('/api/status', (req, res) => {
    const status = db.getSystemStatus();
    res.json(status);
});

// 2. Logs
app.get('/api/logs', async (req, res) => {
    try {
        const logs = await db.getLogs();
        res.json(logs);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 3. Inventory
app.get('/api/inventory', async (req, res) => {
    try {
        const inv = await db.getInventory();
        res.json(inv);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 4. Schedules
app.get('/api/schedules', async (req, res) => {
    try {
        const sched = await db.getSchedules();
        res.json(sched);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/schedules', async (req, res) => {
    try {
        const newSched = await db.addSchedule(req.body);
        res.json(newSched);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 5. Settings
app.get('/api/settings', async (req, res) => {
    try {
        const settings = await db.getSettings();
        res.json(settings);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/settings', async (req, res) => {
    const { key, value } = req.body;
    try {
        await db.updateSetting(key, value);
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// 6. Controls
app.post('/api/dispense', async (req, res) => {
    // Manually trigger dispense logic
    console.log("Remote Dispense Triggered");

    // Add log
    await db.addLog({
        event_type: 'pill_drop',
        status: 'manual_override',
        details: 'Remote dispense requested by admin',
        created_at: new Date().toISOString()
    });

    // Update inventory
    const inv = await db.getInventory();
    if (inv.quantity > 0) {
        await db.updateInventory(inv.quantity - 1);
    }

    res.json({ success: true, message: "Dispense command sent" });
});

app.post('/api/call', (req, res) => {
    // Mock Twilio Call
    console.log("Twilio Call Triggered");
    res.json({ success: true, message: "Calling device..." });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
