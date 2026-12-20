import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "px-4 py-2 rounded-lg font-bold transition-all duration-200 flex items-center justify-center";

    const variants = {
        primary: "bg-yellow-500 text-slate-900 hover:bg-yellow-400 shadow-lg shadow-yellow-500/20",
        secondary: "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20",
        outline: "border border-slate-200 text-slate-700 hover:bg-slate-50",
        ghost: "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;