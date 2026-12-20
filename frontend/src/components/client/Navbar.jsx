import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building, Menu, X, ChevronDown } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isServiceOpen, setIsServiceOpen] = useState(false);
    const navigate = useNavigate();
    const { settings } = useSettings();
    
    // Split company name for display
    const companyName = settings.companyName || 'Shri Siddhivinayak Developers';
    const nameParts = companyName.split(' ');
    const mainName = nameParts.slice(0, -1).join(' ') || 'Shri Siddhivinayak';
    const subName = nameParts[nameParts.length - 1] || 'Developers';

    const scrollToSection = (id) => {
        if (window.location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(id);
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsMenuOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <Link
                        to="/"
                        className="flex items-center cursor-pointer"
                        onClick={() => window.scrollTo(0, 0)}
                    >
                        <img src="/android-chrome-192x192.png" alt="Logo" className="w-10 h-10 rounded-lg mr-2 object-cover" />
                        <div>
                            <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">
                                {mainName}
                            </h1>
                            <span className="text-xs text-slate-500 font-medium tracking-widest uppercase">
                                {subName}
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="text-slate-600 hover:text-slate-900 font-medium transition-colors text-sm uppercase tracking-wide cursor-pointer"
                        >
                            Home
                        </button>
                        <Link
                            to="/properties"
                            className="text-slate-600 hover:text-slate-900 font-medium transition-colors text-sm uppercase tracking-wide cursor-pointer"
                        >
                            Properties
                        </Link>

                        {/* Services Dropdown */}
                        <div className="relative group cursor-pointer">
                            <div className="flex items-center text-slate-600 hover:text-slate-900 font-medium text-sm uppercase tracking-wide">
                                Services
                                <ChevronDown className="ml-1 w-4 h-4" />
                            </div>

                            <div className="absolute left-0 mt-3 w-56 bg-white shadow-lg rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <Link
                                    to="/list-property"
                                    onClick={() => window.scrollTo(0, 0)}
                                    className="block w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer border-b border-slate-100"
                                >
                                    List Your Property
                                </Link>
                                <Link
                                    to="/spotlight-property"
                                    onClick={() => window.scrollTo(0, 0)}
                                    className="block w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 cursor-pointer"
                                >
                                    Spotlight Your Property
                                </Link>
                            </div>
                        </div>
                        <Link
                            to="/about"
                            className="text-slate-600 hover:text-slate-900 font-medium transition-colors text-sm uppercase tracking-wide cursor-pointer"
                        >
                            About
                        </Link>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="text-slate-600 hover:text-slate-900 font-medium transition-colors text-sm uppercase tracking-wide cursor-pointer"
                        >
                            Contact
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-slate-600 focus:outline-none cursor-pointer"
                        >
                            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer"
                        >
                            Home
                        </button>
                        <Link
                            to="/properties"
                            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Properties
                        </Link>

                        {/* Mobile Services Dropdown */}
                        <div>
                            <button
                                onClick={() => setIsServiceOpen(!isServiceOpen)}
                                className="flex justify-between items-center w-full px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer"
                            >
                                Services
                                <ChevronDown className={`w-4 h-4 transition-transform ${isServiceOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isServiceOpen && (
                                <div className="pl-4 space-y-1">
                                    <Link
                                        to="/list-property"
                                        className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-md cursor-pointer"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        List Your Property
                                    </Link>
                                    <Link
                                        to="/spotlight-property"
                                        className="block w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-md cursor-pointer"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Spotlight Your Property
                                    </Link>
                                </div>
                            )}
                        </div>
                        <Link
                            to="/about"
                            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            About
                        </Link>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md cursor-pointer"
                        >
                            Contact
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
