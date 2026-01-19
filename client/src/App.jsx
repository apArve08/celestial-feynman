import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import InventoryGauge from './components/InventoryGauge';
import LogFeed from './components/LogFeed';
import Scheduler from './components/Scheduler';
import ControlPanel from './components/ControlPanel';
import { api } from './api';

function App() {
  const [data, setData] = useState({
    status: { online: false },
    logs: [],
    inventory: { quantity: 0, max_quantity: 100 },
    schedules: [],
    settings: { missed_dose_action: 'notification' }
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [statusRes, logsRes, invRes, schedRes, setRes] = await Promise.all([
        api.getStatus(),
        api.getLogs(),
        api.getInventory(),
        api.getSchedules(),
        api.getSettings()
      ]);

      setData({
        status: statusRes.data,
        logs: logsRes.data,
        inventory: invRes.data,
        schedules: schedRes.data,
        settings: setRes.data
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000); // Poll every 2 seconds
    return () => clearInterval(interval);
  }, []);

  const handleAddSchedule = async (schedule) => {
    try {
      await api.addSchedule(schedule);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateSetting = async (key, value) => {
    try {
      // Optimistic update
      setData(prev => ({ ...prev, settings: { ...prev.settings, [key]: value } }));
      await api.updateSetting(key, value);
    } catch (e) {
      console.error(e);
      fetchData(); // Revert on error
    }
  };

  const handleDispense = async () => {
    try {
      await api.dispense();
      // Wait a bit for log to appear then fetch
      setTimeout(fetchData, 1000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCall = async () => {
    try {
      await api.callDevice();
      alert("Call initiated!");
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-white">Loading System...</div>;
  }

  return (
    <div className="fade-in">
      <Header status={data.status} />

      <main className="dashboard-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        {/* Left Column: Inventory & Stats (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <InventoryGauge inventory={data.inventory} />
          <div className="glass-card p-6">
            <div className="text-sm text-muted mb-1">Next Scheduled Dose</div>
            {data.schedules.length > 0 ? (
              <div>
                <div className="text-xl font-bold text-white">{data.schedules[0].schedule_time}</div>
                <div className="text-sm text-indigo-400">{data.schedules[0].medicine_name}</div>
              </div>
            ) : (
              <div className="text-sm text-white">None pending</div>
            )}
          </div>
        </div>

        {/* Middle Column: Logs & Schedule (6 cols) */}
        <div className="lg:col-span-6 space-y-6 flex flex-col">
          <div className="flex-1">
            <LogFeed logs={data.logs} />
          </div>
          <div className="flex-1">
            <Scheduler schedules={data.schedules} onAdd={handleAddSchedule} />
          </div>
        </div>

        {/* Right Column: Controls (3 cols) */}
        <div className="lg:col-span-3">
          <ControlPanel
            onDispense={handleDispense}
            onCall={handleCall}
            settings={data.settings}
            onUpdateSetting={handleUpdateSetting}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
