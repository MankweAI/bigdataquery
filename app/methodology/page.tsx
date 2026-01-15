import React from 'react';
import { Database, Cpu, Layout, ArrowDown } from 'lucide-react';

export default function MethodologyPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <header className="mb-16">
                    <h1 className="text-4xl font-black text-slate-900 mb-4">Our Methodology</h1>
                    <p className="text-xl text-slate-600">
                        How we turn raw, messy government data into <span className="text-gradient font-bold">clean, actionable insights</span> at scale.
                    </p>
                </header>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 hidden md:block" />

                    <div className="space-y-12">
                        {/* Step 1 */}
                        <div className="relative flex flex-col md:flex-row gap-8 items-start">
                            <div className="hidden md:flex w-16 h-16 bg-white border border-emerald-100 rounded-full items-center justify-center shrink-0 z-10 shadow-sm">
                                <Database className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div className="card-elevated p-8 rounded-2xl flex-1">
                                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">Phase 1</span>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Ingestion & Discovery</h3>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    We identify high-value, "hard-to-parse" datasets. These are often PDF dumps, legacy CSVs, or public APIs buried in government websites.
                                    We write custom scrapers and parsers to ingest this data into our centralized warehouses.
                                </p>
                                <div className="flex gap-2 text-xs font-mono text-slate-400">
                                    <span className="bg-slate-100 px-2 py-1 rounded">.csv</span>
                                    <span className="bg-slate-100 px-2 py-1 rounded">.pdf</span>
                                    <span className="bg-slate-100 px-2 py-1 rounded">.json</span>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="relative flex flex-col md:flex-row gap-8 items-start">
                            <div className="hidden md:flex w-16 h-16 bg-white border border-emerald-100 rounded-full items-center justify-center shrink-0 z-10 shadow-sm">
                                <Cpu className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div className="card-elevated p-8 rounded-2xl flex-1">
                                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">Phase 2</span>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Normalization & Logic</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    This is where the "Science" happens. We normalize mismatched entities, resolve duplicates, and apply business logic to calculate
                                    secondary metrics (e.g., Risk Scores, ROI, Price-per-unit). Our <strong>RiskResolver</strong> engines ensure mathematical consistency.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="relative flex flex-col md:flex-row gap-8 items-start">
                            <div className="hidden md:flex w-16 h-16 bg-white border border-emerald-100 rounded-full items-center justify-center shrink-0 z-10 shadow-sm">
                                <Layout className="w-6 h-6 text-emerald-600" />
                            </div>
                            <div className="card-elevated p-8 rounded-2xl flex-1">
                                <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 block">Phase 3</span>
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">Programmatic Deployment</h3>
                                <p className="text-slate-600 leading-relaxed mb-4">
                                    We deploy thousands of unique, SEO-optimized landing pages for every data permutation.
                                    Users find exactly what they are looking for (e.g., "Gastroscopy Cost 2026") without navigating complex menus.
                                </p>
                                <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 underline">View Live Examples</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
