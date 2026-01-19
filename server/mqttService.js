const db = require('./db');

// Simulation Config
const SIMULATION_INTERVAL = 3000; // 3 seconds tick
let isOnline = true;

function startMqttService() {
    console.log("Starting MQTT Mock Service...");

    // Simulate System Pulse
    setInterval(() => {
        // Occasionally toggle online/offline to show UI handling
        if (Math.random() > 0.95) {
            // isOnline = !isOnline; 
            // Keep it mostly online for demo
        }

        db.updateSystemStatus({
            online: isOnline,
            lastSeen: new Date().toISOString()
        });

        // Log pulse occasionally? No, too noisy.
    }, 2000);

    // Simulate Sensor Events
    setInterval(async () => {
        if (!isOnline) return;

        const rand = Math.random();

        // 10% chance of Face ID
        if (rand < 0.1) {
            console.log("[Mock Device] Face ID Verified");
            await db.addLog({
                event_type: 'face_id',
                status: 'confirmed',
                details: 'User authenticated via Face ID',
                created_at: new Date().toISOString()
            });
        }

        // 5% chance of Pill Drop -> Pickup flow
        else if (rand > 0.1 && rand < 0.15) {
            console.log("[Mock Device] Pill Drop Sequence Initiated");

            await db.addLog({
                event_type: 'pill_drop',
                status: 'detected',
                details: 'IR Sensor detected pill drop',
                created_at: new Date().toISOString()
            });

            // Decrease inventory
            const inv = await db.getInventory();
            if (inv.quantity > 0) {
                await db.updateInventory(inv.quantity - 1);
            }

            // Simulate pickup 5s later
            setTimeout(async () => {
                console.log("[Mock Device] Pill Pickup Verified");
                await db.addLog({
                    event_type: 'pill_pickup',
                    status: 'verified',
                    details: 'Load cell verified removal',
                    created_at: new Date().toISOString()
                });
            }, 5000);
        }

    }, 5000);
}

module.exports = { startMqttService };
