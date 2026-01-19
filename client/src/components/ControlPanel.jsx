import React, { useState } from 'react';
import { Zap, Phone, Settings, Bell, AlertOctagon } from 'lucide-react';

export default function ControlPanel({ onDispense, onCall, settings, onUpdateSetting }) {
    const [dispensing, setDispensing] = useState(false);

    const handleDispense = async () => {
        if (confirm("Are you sure you want to manually dispense a pill?")) {
            setDispensing(true);
            await onDispense();
            setTimeout(() => setDispensing(false), 2000);
        }
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Emergency Controls */}
            <div className="glass-card">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <AlertOctagon size={20} className="text-red-400" />
                    Emergency Controls
                </h3>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={handleDispense}
                        disabled={dispensing}
                        className="btn flex flex-col items-center justify-center py-6 gap-2 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 hover:border-red-500/50 hover:from-red-500/20 hover:to-orange-500/20 transition-all text-red-200"
                    >
                        <Zap size={24} className={dispensing ? "animate-spin" : ""} />
                        <span className="text-sm font-bold">Remote Dispense</span>
                    </button>

                    <button
                        onClick={onCall}
                        className="btn flex flex-col items-center justify-center py-6 gap-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 hover:border-blue-500/50 hover:from-blue-500/20 hover:to-cyan-500/20 transition-all text-blue-200"
                    >
                        <Phone size={24} />
                        <span className="text-sm font-bold">Call Device</span>
                    </button>
                </div>
            </div>

            {/* Expert System Rules */}
            <div className="glass-card flex-1">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Settings size={20} className="text-muted" />
                    Expert System Rules
                </h3>

                <div className="space-y-4">
                    <p className="text-sm text-muted">Missed Dose Action Protocol</p>

                    <div className="flex flex-col gap-3">
                        <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${settings['missed_dose_action'] === 'notification' ? 'bg-[rgba(99,102,241,0.1)] border-[var(--primary)]' : 'bg-transparent border-[var(--border)]'}`}>
                            <input
                                type="radio"
                                name="missed_dose"
                                className="hidden"
                                checked={settings['missed_dose_action'] === 'notification'}
                                onChange={() => onUpdateSetting('missed_dose_action', 'notification')}
                            />
                            <div className={`p-2 rounded-full ${settings['missed_dose_action'] === 'notification' ? 'bg-[var(--primary)] text-white' : 'bg-gray-800 text-gray-500'}`}>
                                <Bell size={16} />
                            </div>
                            <div className="flex-1">
                                <div className="font-medium text-sm">Silent Notification</div>
                                <div className="text-xs text-muted">Send push notification to app only</div>
                            </div>
                            {settings['missed_dose_action'] === 'notification' && <div className="w-2 h-2 rounded-full bg-[var(--primary)]"></div>}
                        </label>

                        <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${settings['missed_dose_action'] === 'call' ? 'bg-[rgba(239,68,68,0.1)] border-[var(--danger)]' : 'bg-transparent border-[var(--border)]'}`}>
                            <input
                                type="radio"
                                name="missed_dose"
                                className="hidden"
                                checked={settings['missed_dose_action'] === 'call'}
                                onChange={() => onUpdateSetting('missed_dose_action', 'call')}
                            />
                            <div className={`p-2 rounded-full ${settings['missed_dose_action'] === 'call' ? 'bg-[var(--danger)] text-white' : 'bg-gray-800 text-gray-500'}`}>
                                <Phone size={16} />
                            </div>
                            <div className="flex-1">
                                <div className="font-medium text-sm">High-Priority Call</div>
                                <div className="text-xs text-muted">Initiate automated voice call to caregiver</div>
                            </div>
                            {settings['missed_dose_action'] === 'call' && <div className="w-2 h-2 rounded-full bg-[var(--danger)]"></div>}
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
