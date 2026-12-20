import React from 'react';
import { Building, Award, Users, CheckCircle, Target, Heart, Shield } from 'lucide-react';
import officeImage from '../../assets/pexels-pixabay-260689.jpg';

const About = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
                        className="w-full h-full object-cover opacity-20" 
                        alt="About Us" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 to-slate-900"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        About <span className="text-yellow-400">Shri Siddhivinayak Developers</span>
                    </h1>
                    <p className="text-xl text-slate-300 max-w-3xl mx-auto">
                        Building trust, creating dreams, and delivering excellence in real estate since 2005
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <div className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 font-semibold rounded-full text-sm mb-4">
                                OUR STORY
                            </div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-6">
                                Two Decades of <span className="text-yellow-500">Excellence</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                Since 2005, Shri Siddhivinayak Developers has been at the forefront of creating exceptional living spaces across Maharashtra. What started as a vision to provide quality housing has evolved into a legacy of trust, innovation, and customer satisfaction.
                            </p>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                We believe in more than just constructing buildings – we create communities where families thrive, dreams come true, and memories are made. Our commitment to quality, transparency, and timely delivery has made us a preferred choice for thousands of families.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                With over 200 successful projects and counting, we continue to set new benchmarks in the real estate industry, always putting our customers first.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="absolute -top-4 -right-4 w-72 h-72 bg-yellow-500/20 rounded-3xl"></div>
                            <img
                                src={officeImage}
                                alt="Our Office"
                                className="relative rounded-3xl shadow-2xl w-full object-cover h-[500px]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            The principles that guide us in everything we do
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6">
                                <Shield className="w-8 h-8 text-yellow-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Trust & Transparency</h3>
                            <p className="text-slate-600 leading-relaxed">
                                We believe in complete transparency in all our dealings. Clear documentation, honest communication, and ethical practices are our foundation.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6">
                                <Award className="w-8 h-8 text-yellow-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Quality Excellence</h3>
                            <p className="text-slate-600 leading-relaxed">
                                We never compromise on quality. From materials to construction, every aspect meets the highest standards of excellence.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow">
                            <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6">
                                <Heart className="w-8 h-8 text-yellow-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Customer First</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Your satisfaction is our success. We're committed to understanding your needs and exceeding your expectations at every step.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <img
                                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1000"
                                alt="Construction Site"
                                className="rounded-3xl shadow-2xl w-full object-cover h-[500px]"
                            />
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 font-semibold rounded-full text-sm mb-4">
                                WHY CHOOSE US
                            </div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-6">
                                What Makes Us <span className="text-yellow-500">Different</span>
                            </h2>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <Building className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Premium Construction</h4>
                                        <p className="text-slate-600">
                                            We use only the highest quality materials and modern construction techniques to ensure durability and aesthetic appeal.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <Target className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Strategic Locations</h4>
                                        <p className="text-slate-600">
                                            All our projects are strategically located with excellent connectivity to schools, hospitals, and commercial areas.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Dedicated Support</h4>
                                        <p className="text-slate-600">
                                            Our relationship doesn't end with possession. We provide comprehensive post-sales support to all our customers.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <CheckCircle className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">On-Time Delivery</h4>
                                        <p className="text-slate-600">
                                            We respect your time and investment. Our track record speaks for itself with consistent on-time project deliveries.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold text-yellow-400 mb-2">200+</div>
                            <div className="text-slate-300 text-lg">Projects Completed</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-yellow-400 mb-2">20+</div>
                            <div className="text-slate-300 text-lg">Years of Experience</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-yellow-400 mb-2">5000+</div>
                            <div className="text-slate-300 text-lg">Happy Families</div>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-yellow-400 mb-2">100%</div>
                            <div className="text-slate-300 text-lg">Customer Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-500">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">
                        Ready to Start Your Journey With Us?
                    </h2>
                    <p className="text-xl text-slate-800 mb-8">
                        Let's turn your dreams into reality. Contact us today to explore our latest projects.
                    </p>
                    <a 
                        href="/#contact"
                        className="inline-block px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-xl"
                    >
                        Get in Touch
                    </a>
                </div>
            </section>
        </div>
    );
};

export default About;
