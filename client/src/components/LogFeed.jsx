import React, { useEffect, useState } from 'react';
import { ShieldCheck, ArrowDownCircle, CheckCircle, AlertTriangle, Cpu } from 'lucide-react';

const getIcon = (type) => {
    switch (type) {
        case 'face_id': return <ShieldCheck className="text-blue-400" size={18} />;
        case 'pill_drop': return <ArrowDownCircle className="text-yellow-400" size={18} />;
        case 'pill_pickup': return <CheckCircle className="text-green-400" size={18} />;
        case 'system': return <Cpu className="text-gray-400" size={18} />;
        default: return <AlertTriangle className="text-red-400" size={18} />;
    }
};

export default function LogFeed({ logs }) {
    return (
        <div className="glass-card h-[400px] flex flex-col">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[var(--danger)] animate-pulse"></div>
                Live Sensor Feed
            </h3>

            <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {logs.length === 0 && <div className="text-muted text-center py-10">No activity detected yet.</div>}
                {logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-4 p-3 rounded-lg bg-[rgba(0,0,0,0.2)] hover:bg-[rgba(255,255,255,0.05)] transition-colors border border-transparent hover:border-[rgba(255,255,255,0.05)]">
                        <div className="mt-1">
                            {getIcon(log.event_type)}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <span className="font-medium text-sm capitalize">{log.event_type.replace('_', ' ')}</span>
                                <time className="text-xs text-muted">{new Date(log.created_at).toLocaleTimeString()}</time>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">{log.details}</p>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full mt-2 inline-block uppercase tracking-wide border 
                                ${log.status === 'confirmed' || log.status === 'verified' ? 'border-green-800 text-green-400 bg-green-900/20' :
                                    log.status === 'detected' ? 'border-yellow-800 text-yellow-400 bg-yellow-900/20' :
                                        'border-gray-700 text-gray-400 bg-gray-800/20'}`}>
                                {log.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
