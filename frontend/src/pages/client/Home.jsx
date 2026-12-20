import React, { useState, useEffect } from 'react';
import Hero from '../../components/client/Hero';
import Stats from '../../components/client/Stats';
import PropertyCard from '../../components/client/PropertyCard';
import Contact from '../../components/client/Contact';
import Testimonials from '../../components/client/Testimonials';
import FAQ from '../../components/client/FAQ';
import { api } from '../../services/api';
import { Building, Award, Users, ArrowRight, MessageSquare } from 'lucide-react';
import useSEO from '../../hooks/useSeo';


export default function Home() {
    const [featuredProperties, setFeaturedProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const handleQuickEnquiry = () => {
        const message = "I am interested in buying property";
        const phoneNumber = "1234567890"; // Replace with actual business phone number
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await api.client.properties.getAll({ featured: true, limit: 3 });
                if (response.success) {
                    setFeaturedProperties(response.data.slice(0, 3));
                }
            } catch (error) {
                console.error("Failed to fetch properties:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProperties();
    }, []);
  

const baseUrl = window.location.origin;

// Advanced Structured Data
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Shri Siddhivinayak Developers",
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
      description:
        "Trusted real estate developer offering premium residential and commercial properties across Maharashtra.",
    },
    {
      "@type": "RealEstateAgent",
      name: "Shri Siddhivinayak Developers",
      url: baseUrl,
      areaServed: {
        "@type": "Place",
        name: "Maharashtra, India",
      },
    },
    {
      "@type": "ItemList",
      name: "Featured Properties",
      itemListElement: featuredProperties.map((property, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: property.title,
        url: `${baseUrl}/properties/${property._id}`,
      })),
    },
  ],
};

useSEO({
  title:
    "Premium Properties in Maharashtra | Shri Siddhivinayak Developers",
  description:
    "Buy flats, villas and commercial properties in Maharashtra with Shri Siddhivinayak Developers. Trusted real estate builder since 2005.",
  keywords:
    "real estate Maharashtra, buy flat Maharashtra, luxury apartments Maharashtra, property developers Maharashtra",
  image: `${baseUrl}/default-og.jpg`,
  url: baseUrl,
  type: "website",
  structuredData,
});


    return (
        <div>
            <Hero />

            {/* Stats Section with Counting Animation */}
            <Stats />
            {/* About Us Section */}
            <section id="about" className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block px-4 py-1.5 bg-yellow-100 text-yellow-800 font-semibold rounded-full text-sm mb-4">
                                WHO WE ARE
                            </div>
                            <h2 className="text-4xl font-bold text-slate-900 mb-6">
                                Building Dreams with <span className="text-yellow-500">Excellence</span> since 2005
                            </h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                At Shri Siddhivinayak Developers, we don't just build structures; we create homes where memories are made. With over two decades of experience in the real estate industry, we have established ourselves as a symbol of trust and quality in Maharashtra.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start">
                                    <div className="shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <Building className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Premium Construction</h4>
                                        <p className="text-slate-600">We use only the highest quality materials and modern construction techniques.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <Award className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Award Winning Designs</h4>
                                        <p className="text-slate-600">Our architectural designs blend aesthetics with functionality for modern living.</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="shrink-0 w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center text-yellow-500 mr-4">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">Customer Centric Approach</h4>
                                        <p className="text-slate-600">Your satisfaction is our priority. We are with you at every step of the journey.</p>
                                    </div>
                                </div>
                            </div>

                            <a href="/about" className="inline-flex items-center text-slate-900 font-bold hover:text-yellow-600 transition-colors">
                                Learn More About Us <ArrowRight className="ml-2 w-5 h-5" />
                            </a>
                        </div>
                        <div className="relative">
                            <div className="absolute -top-4 -left-4 w-72 h-72 bg-yellow-500/20 rounded-3xl -z-10"></div>
                            <img
                                src={"https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80"}
                                alt="Modern Office Building"
                                className="rounded-3xl shadow-2xl w-full object-cover h-[600px]"
                            />
                            <div className="absolute -bottom-6 -right-6 w-48 bg-white p-6 rounded-xl shadow-xl">
                                <p className="text-4xl font-bold text-slate-900 mb-1">200+</p>
                                <p className="text-sm text-slate-600 font-medium uppercase tracking-wider">Projects Completed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Properties Section */}
            <section id="properties" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                            Featured Properties
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Discover our handpicked selection of premium properties across Maharashtra
                        </p>
                        <div className="w-24 h-1 bg-yellow-500 mx-auto mt-6 rounded-full"></div>
                    </div>

                    {isLoading ? (
                        <div className="text-center py-12">
                            <p className="text-slate-500">Loading properties...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredProperties.length > 0 ? (
                                featuredProperties.map((property) => (
                                    <PropertyCard key={property._id} property={property} />
                                ))
                            ) : (
                                <div className="col-span-3 text-center py-12 text-slate-500">
                                    <p>No featured properties available at the moment.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* View All Button */}
                    <div className="text-center mt-12">
                        <a
                            href="/properties"
                            className="inline-block px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
                        >
                            View All Properties
                        </a>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <Testimonials />

            <FAQ />

            {/* Contact Section */}
            <Contact />
        </div>
    );
}


