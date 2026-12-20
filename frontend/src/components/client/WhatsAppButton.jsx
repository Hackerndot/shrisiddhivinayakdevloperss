import React from 'react';
import { useSettings } from '../../context/SettingsContext';

const WhatsAppButton = () => {
    const { getWhatsAppNumber } = useSettings();
    
    // Get phone number from settings
    const phoneNumber = getWhatsAppNumber() || "919503582424";
    const message = "Hi, I'm interested in your properties.";

    // Official WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 transition-transform transform hover:scale-110 flex items-center justify-center group"
            aria-label="Chat on WhatsApp"
        >
            {/* Official WhatsApp Icon Image */}
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                alt="WhatsApp"
                className="w-14 h-14 md:w-16 md:h-16 drop-shadow-lg"
            />

            <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
                Chat on WhatsApp
                {/* Little triangle pointer for the tooltip */}
                <span className="absolute top-1/2 -right-1 -mt-1 border-4 border-transparent border-l-slate-900"></span>
            </span>
        </a>
    );
};

export default WhatsAppButton;
