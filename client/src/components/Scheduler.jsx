import React, { useState } from 'react';
import { Calendar, Plus, Clock, Trash2, Pill } from 'lucide-react';

export default function Scheduler({ schedules, onAdd }) {
    const [isAdding, setIsAdding] = useState(false);
    const [newMed, setNewMed] = useState({ medicine_name: '', dosage: '', schedule_time: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd(newMed);
        setNewMed({ medicine_name: '', dosage: '', schedule_time: '' });
        setIsAdding(false);
    };

    return (
        <div className="glass-card h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Calendar size={20} className="text-muted" />
                    Pill Schedule
                </h3>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="btn btn-primary text-xs py-1 px-3"
                >
                    <Plus size={14} /> Add Dose
                </button>
            </div>

            {isAdding && (
                <form onSubmit={handleSubmit} className="mb-4 p-3 bg-[rgba(0,0,0,0.3)] rounded-lg border border-[var(--border)] animate-fade-in">
                    <div className="flex gap-2 mb-2">
                        <input
                            placeholder="Medicine Name"
                            className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--border)] rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
                            value={newMed.medicine_name}
                            onChange={(e) => setNewMed({ ...newMed, medicine_name: e.target.value })}
                            required
                        />
                        <input
                            type="time"
                            className="bg-[rgba(255,255,255,0.05)] border border-[var(--border)] rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
                            value={newMed.schedule_time}
                            onChange={(e) => setNewMed({ ...newMed, schedule_time: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex gap-2">
                        <input
                            placeholder="Dosage (e.g. 100mg)"
                            className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--border)] rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-[var(--primary)]"
                            value={newMed.dosage}
                            onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })}
                            required
                        />
                        <button type="submit" className="text-xs bg-[var(--primary)] px-3 rounded hover:opacity-90">Save</button>
                    </div>
                </form>
            )}

            <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {schedules.length === 0 && <div className="text-muted text-center py-10">No scheduled doses.</div>}
                {schedules.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-[rgba(255,255,255,0.03)] border-l-4 border-l-[var(--primary)]">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-[rgba(99,102,241,0.1)] rounded-full text-[var(--primary)]">
                                <Clock size={16} />
                            </div>
                            <div>
                                <div className="font-medium text-sm">{item.medicine_name}</div>
                                <div className="text-xs text-muted flex items-center gap-2">
                                    <span>{item.dosage}</span>
                                    <span>•</span>
                                    <span>{item.schedule_time}</span>
                                </div>
                            </div>
                        </div>
                        {/* <button className="text-muted hover:text-[var(--danger)] transition-colors">
                            <Trash2 size={14} />
                        </button> */}
                    </div>
                ))}
            </div>
        </div>
    );
}
