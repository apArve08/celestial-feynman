import React from 'react';
import { Activity, Wifi, WifiOff } from 'lucide-react';

export default function Header({ status }) {
    const isOnline = status?.online;

    return (
        <header className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400"
                    style={{ background: 'linear-gradient(to right, #818cf8, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Caregiver Command Center
                </h1>
                <p className="text-muted text-sm mt-1">Operational Dashboard</p>
            </div>

            <div className={`glass-card flex items-center gap-3 px-4 py-2 ${isOnline ? 'border-green-500' : 'border-gray-500'}`}
                style={{ borderColor: isOnline ? 'rgba(16, 185, 129, 0.3)' : 'rgba(148, 163, 184, 0.3)' }}>
                <div className="flex flex-col items-end">
                    <span className="text-xs text-muted uppercase tracking-wider font-bold">System Pulse</span>
                    <span className={`text-sm font-bold ${isOnline ? 'text-[var(--success)]' : 'text-muted'}`}>
                        {isOnline ? 'ONLINE via MQTT' : 'OFFLINE'}
                    </span>
                </div>
                <div className={`p-2 rounded-full ${isOnline ? 'bg-[rgba(16,185,129,0.1)]' : 'bg-gray-800'}`}>
                    {isOnline ?
                        <Wifi className="w-6 h-6 text-[var(--success)] animate-pulse-glow" /> :
                        <WifiOff className="w-6 h-6 text-muted" />
                    }
                </div>
            </div>
        </header>
    );
}
