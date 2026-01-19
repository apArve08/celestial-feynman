import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const api = {
    getStatus: () => axios.get(`${API_URL}/status`),
    getLogs: () => axios.get(`${API_URL}/logs`),
    getInventory: () => axios.get(`${API_URL}/inventory`),
    getSchedules: () => axios.get(`${API_URL}/schedules`),
    addSchedule: (schedule) => axios.post(`${API_URL}/schedules`, schedule),
    getSettings: () => axios.get(`${API_URL}/settings`),
    updateSetting: (key, value) => axios.post(`${API_URL}/settings`, { key, value }),
    dispense: () => axios.post(`${API_URL}/dispense`),
    callDevice: () => axios.post(`${API_URL}/call`)
};
