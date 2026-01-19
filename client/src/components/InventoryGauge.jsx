import React from 'react';
import { Package } from 'lucide-react';

export default function InventoryGauge({ inventory }) {
    const { quantity, max_quantity } = inventory;
    const percentage = Math.min(100, Math.max(0, (quantity / max_quantity) * 100));

    // SVG Circle props
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const getColor = (p) => {
        if (p < 20) return '#ef4444'; // Red
        if (p < 50) return '#f59e0b'; // Amber
        return '#10b981'; // Green
    };

    const color = getColor(percentage);

    return (
        <div className="glass-card flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[rgba(255,255,255,0.03)] to-transparent">
            <div className="w-full flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Package size={20} className="text-muted" />
                    Hopper Status
                </h3>
                <span className="badge badge-success" style={{
                    backgroundColor: `rgba(${color === '#10b981' ? '16,185,129' : color === '#f59e0b' ? '245,158,11' : '239,68,68'}, 0.2)`,
                    color: color,
                    borderColor: color
                }}>
                    {percentage < 20 ? 'Low' : 'Good'}
                </span>
            </div>

            <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="50%" cy="50%" r={radius}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="12"
                        fill="transparent"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="50%" cy="50%" r={radius}
                        stroke={color}
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1s ease-in-out, stroke 0.5s ease' }}
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-bold">{quantity}</span>
                    <span className="text-xs text-muted">/{max_quantity} Pills</span>
                </div>
            </div>

            <div className="mt-4 w-full">
                <div className="flex justify-between text-xs text-muted mb-1">
                    <span>Empty</span>
                    <span>Full</span>
                </div>
            </div>
        </div>
    );
}
