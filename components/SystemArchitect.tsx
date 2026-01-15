import React from 'react';
import { Cpu, Database } from 'lucide-react';

export default function SystemArchitect() {
    return (
        <div className="card-elevated p-6 rounded-2xl flex items-start gap-5">
            <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                <Cpu className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
                <h4 className="font-bold text-slate-900 text-sm">Computational Integrity Unit</h4>
                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mb-2">Systems Architecture</p>
                <p className="text-xs text-slate-500 leading-relaxed">
                    Data integrity maintained by automated validation protocols and
                    real-time synchronization with primary federal datasets.
                </p>
            </div>
        </div>
    );
}