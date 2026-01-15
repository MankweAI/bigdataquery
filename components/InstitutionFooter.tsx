import React from 'react';
import { ShieldCheck, MapPin, Globe } from 'lucide-react';

export default function InstitutionFooter() {
    return (
        <footer className="w-full bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Entity Info */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white font-bold tracking-tight">
                        <ShieldCheck className="w-5 h-5 text-emerald-500" />
                        BIG DATA QUERY (PTY) LTD
                    </div>
                    <p className="text-xs leading-relaxed max-w-xs">
                        A specialized data science laboratory providing algorithmic transparency for
                        global regulatory markets.
                    </p>
                </div>

                {/* Physical Presence */}
                <div className="space-y-2 text-xs">
                    <h5 className="text-white font-bold uppercase tracking-widest text-[10px] mb-3">Headquarters</h5>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-emerald-500" />
                        <span>1st Floor, Gateway West, 22 Magwa Cres, Midrand, 2066</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Globe className="w-3 h-3 text-emerald-500" />
                        <span>Operating in USA, UK, Canada & EU</span>
                    </div>
                </div>

                {/* Compliance Info */}
                <div className="space-y-2 text-[10px] font-medium uppercase tracking-wider">
                    <h5 className="text-white font-bold mb-3">Institutional Trust</h5>
                    <p>Registration: [Your SA Reg Number]</p>
                    <p>Logic Engine: RiskResolver v3</p>
                    <p className="text-slate-600 mt-4 italic">© 2026 Big Data Query. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}