import React from 'react';
import { Building, Home, ArrowLeft, MapPin } from 'lucide-react';

// Mocking react-router-dom Link for this preview environment.
// In your actual project, use: import { Link } from 'react-router-dom';
const Link = ({ to, children, className }) => (
  <a href={to} className={className}>{children}</a>
);

const NotFound = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative overflow-hidden">
            
            {/* Standard Header Placement */}
            <header className="w-full p-6 absolute top-0 left-0 z-20">
                <Link to="/" className="inline-flex items-center gap-3 group">
                    <img src="/android-chrome-192x192.png" alt="Logo" className="w-10 h-10 rounded-xl shadow-md transition-colors object-cover" />
                    <div>
                        <p className="text-base font-bold text-slate-900 leading-none">Shri Siddhivinayak</p>
                        <p className="text-[10px] text-slate-500 tracking-[0.2em] uppercase mt-1">Developers</p>
                    </div>
                </Link>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow flex items-center justify-center relative z-10 px-6 py-24">
                
                {/* Large Background Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none -z-10">
                    <span className="text-[200px] sm:text-[300px] md:text-[400px] font-black text-slate-200/50 leading-none tracking-tighter">
                        404
                    </span>
                </div>

                {/* Content Container */}
                <div className="max-w-lg w-full text-center flex flex-col items-center mt-12 sm:mt-0">
                    
                    {/* Icon Accent */}
                    <div className="w-16 h-16 bg-white border border-slate-100 shadow-sm text-yellow-500 rounded-2xl flex items-center justify-center mb-6">
                        <MapPin className="w-8 h-8" />
                    </div>

                    {/* Text Content */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        Lost your way?
                    </h1>
                    
                    <p className="text-slate-500 text-base sm:text-lg mb-10 leading-relaxed">
                        We can't seem to find the property or page you're looking for. It might have been moved, sold, or the link is incorrect.
                    </p>

                    {/* Primary Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                        <Link 
                            to="/" 
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-semibold rounded-xl transition-all duration-200 shadow-sm"
                        >
                            <Home className="w-[18px] h-[18px]" />
                            Return Home
                        </Link>
                        
                        <Link 
                            to="/properties" 
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold rounded-xl transition-all duration-200 shadow-sm"
                        >
                            <Building className="w-[18px] h-[18px] text-slate-400" />
                            Browse Properties
                        </Link>
                    </div>

                    {/* Secondary Action (Back) */}
                    <button
                        onClick={() => window.history.back()}
                        className="mt-10 flex items-center gap-2 text-sm text-slate-400 hover:text-slate-900 transition-colors font-medium group cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Go back to previous page
                    </button>
                </div>
            </main>

            {/* Standard Footer Placement */}
            <footer className="absolute bottom-6 left-0 w-full text-center z-20 pb-safe">
                <p className="text-slate-400 text-xs tracking-[0.15em] uppercase font-semibold">
                    Building Trust, Layer by Layer
                </p>
            </footer>
            
        </div>
    );
};

export default NotFound;