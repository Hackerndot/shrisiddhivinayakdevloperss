import React from 'react';
import LeadForm from './LeadForm';

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-slate-50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-200/50 skew-x-12 transform origin-top translate-x-32"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    <div>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">
                            Start Your Journey With Us Today
                        </h2>
                        <p className="text-lg text-slate-600 mb-8">
                            Whether you're looking to buy your dream home or invest in prime real estate, our team is here to guide you every step of the way.
                        </p>

                        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 mb-8">
                            <h4 className="text-xl font-bold text-slate-900 mb-4">Why Choose Us?</h4>
                            <ul className="space-y-3">
                                <li className="flex items-center text-slate-600">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                    Transparent Documentation
                                </li>
                                <li className="flex items-center text-slate-600">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                    On-Time Delivery
                                </li>
                                <li className="flex items-center text-slate-600">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                    Post-Sales Support
                                </li>
                                <li className="flex items-center text-slate-600">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                    Prime Locations
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div>
                        <LeadForm />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Icon component
function CheckCircle({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
    );
}
