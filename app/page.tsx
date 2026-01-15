import React from 'react';
import SystemArchitect from '@/components/SystemArchitect';
import {
    Scale,
    GraduationCap,
    Building2,
    FileText,
    HardHat,
    Home as HomeIcon,
    Pill,
    Baby,
    Zap,
    Truck,
    ArrowRight,
    Database,
    Lock,
    Globe2
} from 'lucide-react';

const niches = [
    { icon: Scale, nichename: "Legal", topic: "Lawyer Performance Data", region: "USA" },
    { icon: GraduationCap, nichename: "Education", topic: "University ROI & Tuition", region: "USA" },
    { icon: Building2, nichename: "Real Estate", topic: "Commercial Historical Pricing", region: "UK" },
    { icon: FileText, nichename: "SaaS", topic: "Contract & Pricing Transparency", region: "USA" },
    { icon: HardHat, nichename: "Insurance", topic: "Workers' Comp Rates", region: "Australia" },
    { icon: HomeIcon, nichename: "Finance", topic: "Mortgage & Refinancing Data", region: "Canada" },
    { icon: Pill, nichename: "Healthcare", topic: "Pharmaceutical Drug Costs", region: "USA" },
    { icon: Baby, nichename: "Family", topic: "Childcare & Preschool Pricing", region: "Australia" },
    { icon: Zap, nichename: "Utilities", topic: "Energy Tariff Comparison", region: "UK" },
    { icon: Truck, nichename: "Logistics", topic: "Corporate Freight Rates", region: "Germany" },
];

export default function StudioHome() {
    return (
        <main className="min-h-screen relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none hero-gradient" />

            {/* HERO SECTION */}
            <section className="relative z-10 pt-24 pb-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Venture Studio Active
                        </div>

                        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
                            Algorithmic <br />
                            <span className="text-gradient">Transparency</span> <br />
                            for Global Markets
                        </h1>

                        <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                            Big Data Query is building a portfolio of <span className="font-bold text-slate-900">100+ Utility-First pSEO Applications</span>.
                            We leverage data integrity and high-scale computation to illuminate complex regulatory landscapes.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <button className="px-6 py-3 btn-primary font-bold rounded-lg flex items-center gap-2">
                                Explore The Portfolio <ArrowRight className="w-4 h-4" />
                            </button>
                            <button className="px-6 py-3 bg-white text-slate-700 font-bold rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
                                Our Methodology
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        {/* Visual Abstract of the "System" */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-3xl transform rotate-3 scale-95 blur-xl -z-10" />
                        <SystemArchitect />

                        {/* Floating stats card */}
                        <div className="absolute -bottom-6 -right-6 card-elevated p-4 rounded-xl max-w-[200px] hidden md:block animate-bounce-slow">
                            <div className="flex items-center gap-3 mb-2">
                                <Database className="w-5 h-5 text-emerald-600" />
                                <span className="text-xs font-bold text-slate-500 uppercase">Data Points</span>
                            </div>
                            <p className="text-2xl font-black text-slate-900">850M+</p>
                            <p className="text-[10px] text-slate-400">Indexed across 10 verticals</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* PORTFOLIO / STRATEGY SECTION */}
            <section className="py-24 bg-white/30 border-t border-slate-100 relative z-10 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-3">The 100+ App Strategy</h2>
                        <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">Utility-First Programmatic SEO</h3>
                        <p className="text-slate-600">
                            We are not subject matter experts in every niche. We are experts in
                            <span className="font-semibold text-slate-900 italic"> "Data Transparency Technology"</span>.
                            This meta-expertise allows us to deploy authoritative tools across diverse sectors.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                        {niches.map((niche, idx) => (
                            <div key={idx} className="card-elevated p-5 rounded-xl hover:border-emerald-300 transition-colors group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-emerald-50 transition-colors">
                                        <niche.icon className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                                    </div>
                                    <span className="text-[10px] font-bold px-2 py-1 bg-slate-100 text-slate-500 rounded full uppercase tracking-wider">
                                        {niche.region}
                                    </span>
                                </div>
                                <h4 className="font-bold text-slate-900 text-sm mb-1">{niche.nichename}</h4>
                                <p className="text-xs text-slate-500 leading-snug">{niche.topic}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* THE MOAT / EXPERTISE */}
            <section className="py-24 px-6 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-1">
                            <h2 className="text-3xl font-black text-slate-900 mb-4">Our Moat is<br />Integrity.</h2>
                            <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                In an era of AI-generated noise, Big Data Query focuses on verifiable, hard-data.
                                Our computation engines ingest, clean, and visualize complex datasets that others find too difficult to parse.
                            </p>
                            <div className="h-1 w-20 bg-emerald-500 rounded-full" />
                        </div>

                        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="card-elevated p-6 rounded-2xl">
                                <Lock className="w-8 h-8 text-emerald-600 mb-4" />
                                <h4 className="font-bold text-slate-900 mb-2">Algorithmic Audits</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Every data point is subject to multiple validation passes. We don't just display data; we prove its accuracy through transparent calculation chains.
                                </p>
                            </div>
                            <div className="card-elevated p-6 rounded-2xl">
                                <Globe2 className="w-8 h-8 text-emerald-600 mb-4" />
                                <h4 className="font-bold text-slate-900 mb-2">Cross-Border Scale</h4>
                                <p className="text-xs text-slate-500 leading-relaxed">
                                    Our architecture is agnostic to region. We deploy similar transparency engines to similar problems in different jurisdictions (USA, UK, EU, AU).
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
