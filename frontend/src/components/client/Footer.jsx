import React from 'react';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import mapImage from '../../assets/WhatsApp Image 2026-02-14 at 2.35.29 PM.jpeg';
import { useSettings } from '../../context/SettingsContext';

const Footer = () => {
    const { settings } = useSettings();
    
    // Kolhapur, Maharashtra coordinates
    const mapLatitude = 16.7050;
    const mapLongitude = 74.2433;
    const googleMapsUrl = `https://www.google.com/maps?q=${mapLatitude},${mapLongitude}`;

    return (
        <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <span className="text-2xl font-bold text-white mb-3 flex items-center gap-3">
                            <img src="/android-chrome-192x192.png" alt="Logo" className="w-8 h-8 rounded-md" />
                            {settings.companyName || 'Shri Siddhivinayak Developers'}
                        </span>
                        <span className="text-sm block mb-4">Building trust since 2005</span>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Your trusted partner in finding the perfect property. We specialize in residential and commercial real estate across Maharashtra.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" onClick={() => window.scrollTo(0, 0)} className="hover:text-yellow-500 transition-colors">Home</Link></li>
                            <li><Link to="/properties" onClick={() => window.scrollTo(0, 0)} className="hover:text-yellow-500 transition-colors">Properties</Link></li>
                            <li><Link to="/about" onClick={() => window.scrollTo(0, 0)} className="hover:text-yellow-500 transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-yellow-500 transition-colors" onClick={(e) => {
                                e.preventDefault();
                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                            }}>Contact</Link></li>
                        </ul>
                    </div>
                    {/*Services*/}
                    <div>
                        <h4 className="text-white font-bold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/list-property" onClick={() => window.scrollTo(0, 0)} className="hover:text-yellow-500 transition-colors">List your property</Link></li>
                            <li><Link to="/spotlight-property" onClick={() => window.scrollTo(0, 0)} className="hover:text-yellow-500 transition-colors">Spotlight your property</Link></li>
                        </ul>
                    </div>
                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start">
                                <Phone className="w-4 h-4 mr-2 mt-0.5 text-yellow-500 shrink-0" />
                                <span>{settings.phoneNumber || '+91 95035 82424'}</span>
                            </li>
                            <li className="flex items-start">
                                <Mail className="w-4 h-4 mr-2 mt-0.5 text-yellow-500 shrink-0" />
                                <span>{settings.supportEmail || 'info@siddhivinayak.com'}</span>
                            </li>
                            <li className="flex items-start">
                                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-yellow-500 shrink-0" />
                                <span>{settings.address || 'Kolhapur, Maharashtra, India'}</span>
                            </li>
                        </ul>
                    </div>

                    {/* Map Section */}
                    <div>
                        <h4 className="text-white font-bold mb-4">Find Us</h4>
                        <a
                            href={googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block rounded-lg overflow-hidden border-2 border-slate-800 hover:border-yellow-500 transition-colors group"
                        >
                            <img
                                src={mapImage}
                                alt="Kolhapur Location Map"
                                className="w-full h-48 object-cover select-none pointer-events-none group-hover:opacity-90 transition-opacity"
                                draggable="false"
                                style={{ userSelect: 'none' }}
                            />
                            <div className="bg-slate-900 px-3 py-2 text-center">
                                <span className="text-xs text-yellow-500 font-medium"></span>
                            </div>
                        </a>
                    </div>
                </div>

                {/* Social Media */}
                <div className="flex justify-center space-x-6 mb-8 pb-8 border-b border-slate-900">
                    <a href="#" className="hover:text-yellow-500 transition-colors" aria-label="Facebook">
                        <Facebook className="w-6 h-6" />
                    </a>
                    <a href="https://www.instagram.com/exploring_properties/" className="hover:text-yellow-500 transition-colors" aria-label="Instagram">
                        <Instagram className="w-6 h-6" />
                    </a>
                </div>

                {/* Copyright */}
                <div className="text-xs text-center text-slate-600">
                    &copy; {new Date().getFullYear()} {settings.companyName || 'Shri Siddhivinayak Developers'}. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;