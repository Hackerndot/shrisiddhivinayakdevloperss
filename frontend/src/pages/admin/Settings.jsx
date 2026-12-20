import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Loader2 } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const Settings = () => {
    const { settings: globalSettings, updateSettings: updateGlobalSettings } = useSettings();
    const [settings, setSettings] = useState({
        companyName: '',
        supportEmail: '',
        phoneNumber: '',
        address: ''
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await api.admin.settings.get();
                if (response.success && response.data) {
                    // Merge with global defaults for any empty fields
                    setSettings({
                        companyName: response.data.companyName || globalSettings.companyName,
                        supportEmail: response.data.supportEmail || globalSettings.supportEmail,
                        phoneNumber: response.data.phoneNumber || globalSettings.phoneNumber,
                        address: response.data.address || globalSettings.address
                    });
                } else {
                    // Use global settings as fallback
                    setSettings(globalSettings);
                }
            } catch (error) {
                console.error("Failed to load settings", error);
                setSettings(globalSettings);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSettings();
    }, [globalSettings]);

    const handleChange = (e) => {
        setSettings({ ...settings, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage(null);

        try {
            const response = await api.admin.settings.update(settings);
            if (response.success) {
                // Update global context so changes reflect across the site
                updateGlobalSettings(settings);
                setMessage({ type: 'success', text: 'Settings saved successfully' });
            } else {
                setMessage({ type: 'error', text: 'Failed to save settings' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: error.message });
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
            </div>
        );
    }

    return (
        <div className="animate-fadeIn">
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
                <h3 className="text-lg font-bold text-slate-900 mb-6">General Settings</h3>

                {message && (
                    <div className={`p-4 mb-6 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {message.text}
                    </div>
                )}

                <form className="space-y-6 max-w-lg" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                        <input
                            type="text"
                            name="companyName"
                            value={settings.companyName}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
                        <input
                            type="email"
                            name="supportEmail"
                            value={settings.supportEmail}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                        <input
                            type="text"
                            name="phoneNumber"
                            value={settings.phoneNumber}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Office Address</label>
                        <textarea
                            name="address"
                            value={settings.address}
                            onChange={handleChange}
                            rows="3"
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={isSaving}
                        className={`bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors ${isSaving ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Settings;