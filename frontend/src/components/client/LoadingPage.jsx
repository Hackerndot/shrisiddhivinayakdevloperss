import React from 'react';
import { Building } from 'lucide-react';

const LoadingPage = ({ message = 'Loading...' }) => {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden">

            {/* Animated background blobs */}
            <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl animate-[blob_7s_infinite]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-200/60 rounded-full blur-3xl animate-[blob_7s_infinite_2s]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-yellow-300/8 rounded-full blur-3xl animate-[blob_7s_infinite_4s]" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-8">

                {/* Logo Mark */}
                <div className="relative">
                    {/* Outer spinning ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-yellow-500 border-r-yellow-400/40 animate-spin" style={{ width: '88px', height: '88px', top: '-12px', left: '-12px' }} />
                    {/* Inner icon container */}
                    <img src="/android-chrome-192x192.png" alt="Logo" className="w-16 h-16 rounded-2xl shadow-xl shadow-slate-200 object-cover" />
                </div>

                {/* Company name */}
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-none">
                        Shri Siddhivinayak
                    </h1>
                    <span className="text-xs text-slate-400 font-medium tracking-widest uppercase mt-1 block">
                        Developers
                    </span>
                </div>

                {/* Loading bar */}
                <div className="w-48 h-0.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-full animate-[loadingBar_1.8s_ease-in-out_infinite]" />
                </div>

                {/* Message */}
                <p className="text-slate-400 text-sm tracking-wide animate-[fadeIn_0.5s_ease-in-out]">
                    {message}
                </p>
            </div>

            {/* Bottom tagline */}
            <p className="absolute bottom-8 text-slate-300 text-xs tracking-widest uppercase">
                Building Trust, Layer by Layer
            </p>

            <style>{`
                @keyframes loadingBar {
                    0%   { transform: translateX(-100%); }
                    50%  { transform: translateX(0%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

export default LoadingPage;
