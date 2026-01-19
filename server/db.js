require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

let supabase = null;
let useMock = true;

if (supabaseUrl && supabaseKey) {
    supabase = createClient(supabaseUrl, supabaseKey);
    useMock = false;
    console.log("Connected to Supabase");
} else {
    console.log("Supabase credentials not found. Using In-Memory Mock Database.");
}

// Mock Data Store
const mockStore = {
    schedules: [
        { id: 1, medicine_name: 'Aspirin', dosage: '100mg', schedule_time: '08:00', created_at: new Date().toISOString() },
        { id: 2, medicine_name: 'Vitamin D', dosage: '1000IU', schedule_time: '12:00', created_at: new Date().toISOString() }
    ],
    logs: [
        { id: '1', event_type: 'system', status: 'online', details: 'System started', created_at: new Date(Date.now() - 1000000).toISOString() },
        { id: '2', event_type: 'face_id', status: 'confirmed', details: 'User identified', created_at: new Date(Date.now() - 500000).toISOString() }
    ],
    inventory: {
        amount: 85,
        max: 100
    },
    settings: {
        missed_dose_action: 'notification'
    },
    systemStatus: {
        online: true,
        lastSeen: new Date().toISOString()
    }
};

const db = {
    async getSchedules() {
        if (!useMock) {
            const { data, error } = await supabase.from('schedules').select('*').order('schedule_time');
            if (error) throw error;
            return data;
        }
        return mockStore.schedules;
    },
    async addSchedule(schedule) {
        if (!useMock) {
            const { data, error } = await supabase.from('schedules').insert([schedule]).select();
            if (error) throw error;
            return data[0];
        }
        const newSchedule = { ...schedule, id: Date.now(), created_at: new Date().toISOString() };
        mockStore.schedules.push(newSchedule);
        return newSchedule;
    },
    async getLogs() {
        if (!useMock) {
            const { data, error } = await supabase.from('logs').select('*').order('created_at', { ascending: false }).limit(50);
            if (error) throw error;
            return data;
        }
        return mockStore.logs.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    },
    async addLog(log) {
        if (!useMock) {
            const { error } = await supabase.from('logs').insert([log]);
            if (error) console.error("Error adding log:", error);
        } else {
            mockStore.logs.unshift({ ...log, id: Date.now().toString(), created_at: new Date().toISOString() });
            if (mockStore.logs.length > 50) mockStore.logs.pop();
        }
    },
    async getInventory() {
        if (!useMock) {
            const { data, error } = await supabase.from('inventory').select('*').eq('item_name', 'pills').single();
            if (error && error.code !== 'PGRST116') throw error; // PGRST116 is no rows found
            if (!data) return { quantity: 0, max_quantity: 100 };
            return { quantity: data.quantity, max_quantity: data.max_quantity };
        }
        return { quantity: mockStore.inventory.amount, max_quantity: mockStore.inventory.max };
    },
    async updateInventory(quantity) {
        if (!useMock) {
            // Upsert
            const { error } = await supabase.from('inventory').upsert({ item_name: 'pills', quantity: quantity }, { onConflict: 'item_name' });
            if (error) throw error;
        } else {
            mockStore.inventory.amount = quantity;
        }
    },
    async getSettings() {
        if (!useMock) {
            const { data, error } = await supabase.from('settings').select('*');
            if (error) throw error;
            // Convert array to object
            const settings = {};
            data.forEach(row => settings[row.key] = row.value);
            return settings;
        }
        return mockStore.settings;
    },
    async updateSetting(key, value) {
        if (!useMock) {
            const { error } = await supabase.from('settings').upsert({ key, value });
            if (error) throw error;
        } else {
            mockStore.settings[key] = value;
        }
    },
    // In-memory only for status as it's typically ephemeral or in specialized DB
    getSystemStatus() {
        return mockStore.systemStatus;
    },
    updateSystemStatus(status) {
        mockStore.systemStatus = { ...mockStore.systemStatus, ...status };
    }
};

module.exports = db;
