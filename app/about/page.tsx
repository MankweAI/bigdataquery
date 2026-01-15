import React from 'react';
import { ShieldCheck, Target, Users } from 'lucide-react';

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl font-black text-slate-900 mb-4">About Big Data Query</h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        We are a data science venture studio dedicated to <span className="font-bold text-gradient">Algorithmic Transparency</span>.
                        We build tools that make complex, high-value regulatory datasets accessible and understandable.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="card-elevated p-8 rounded-2xl">
                        <Target className="w-8 h-8 text-emerald-600 mb-4" />
                        <h3 className="text-xl font-bold text-slate-900 mb-3">The Mission</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            To build a portfolio of 100+ utility-first applications that serve as the "source of truth" for specific vertical markets.
                            We believe that data integrity is the ultimate currency in an AI-driven world.
                        </p>
                    </div>
                    <div className="card-elevated p-8 rounded-2xl">
                        <Users className="w-8 h-8 text-emerald-600 mb-4" />
                        <h3 className="text-xl font-bold text-slate-900 mb-3">The Team</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Based in Midrand, South Africa, our team consists of data engineers, full-stack developers, and regulatory analysts
                            working together to parse, clean, and visualize government data from across the globe.
                        </p>
                    </div>
                </div>

                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900">Our Core Values</h2>
                    <div className="space-y-4">
                        {[
                            { title: "Transparency First", desc: "We show our work. Every calculation and data source is cited and explainable." },
                            { title: "Utility Over Hype", desc: "We build tools that solve specific, boring problems for real people. No vaporware." },
                            { title: "Global Perspective", desc: "Regulatory opacity is a global problem. Our solutions cross borders." }
                        ].map((v, i) => (
                            <div key={i} className="flex gap-4 items-start p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold text-slate-900">{v.title}</h4>
                                    <p className="text-sm text-slate-500">{v.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
