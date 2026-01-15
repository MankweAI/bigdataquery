import React from 'react';
import { Mail, MessageSquare } from 'lucide-react';

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
            <div className="max-w-2xl mx-auto text-center">
                <h1 className="text-4xl font-black text-slate-900 mb-6">Partner With Us</h1>
                <p className="text-lg text-slate-600 mb-12">
                    Interested in licensing our data or partnering on a specific vertical?
                    We operate as a Venture Studio and are open to strategic discussions.
                </p>

                <div className="card-elevated p-10 rounded-2xl shadow-none mb-12">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">General Inquiries</h3>
                    <p className="text-slate-500 mb-6">For partnerships, press, and general questions.</p>
                    <a href="mailto:hello@bigdataquery.com" className="inline-block px-8 py-4 btn-primary font-bold rounded-xl transition-transform">
                        hello@bigdataquery.com
                    </a>
                </div>

                <div className="text-left bg-white p-6 rounded-xl border border-slate-100">
                    <div className="flex gap-4 items-start">
                        <MessageSquare className="w-5 h-5 text-emerald-500 mt-1" />
                        <div>
                            <h4 className="font-bold text-slate-900">A Note on Support</h4>
                            <p className="text-sm text-slate-500 leading-relaxed">
                                Since we operate a portfolio of independent applications, please direct consumer support queries
                                to the specific application's support channel (e.g., via the "Help" link in the footer of that specific site).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
