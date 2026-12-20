import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState({
        companyName: 'Shri Siddhivinayak Developers',
        supportEmail: 'info@siddhivinayak.com',
        phoneNumber: '+91 95035 82424',
        address: 'Kolhapur, Maharashtra, India'
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.client.settings.get();
                if (response.success && response.data) {
                    setSettings(prev => ({ ...prev, ...response.data }));
                }
            } catch (error) {
                console.error("Failed to load settings:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSettings();
    }, []);

    // Format phone for WhatsApp (remove spaces and special chars, keep only digits)
    const getWhatsAppNumber = () => {
        const phone = settings.phoneNumber || '';
        return phone.replace(/[^0-9]/g, '');
    };

    // Update settings (called from admin panel after save)
    const updateSettings = (newSettings) => {
        setSettings(prev => ({ ...prev, ...newSettings }));
    };

    // Refresh settings from API
    const refreshSettings = async () => {
        try {
            const response = await api.client.settings.get();
            if (response.success && response.data) {
                setSettings(prev => ({ ...prev, ...response.data }));
            }
        } catch (error) {
            console.error("Failed to refresh settings:", error);
        }
    };

    return (
        <SettingsContext.Provider value={{ settings, isLoading, getWhatsAppNumber, updateSettings, refreshSettings }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
