import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu, LogOut } from 'lucide-react';
import Sidebar from '../components/admin/Sidebar';
import { api } from '../services/api';

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.admin.logout();
        } catch (error) {
            console.error("Logout failed", error);
        }
        navigate('/secure-panel/login');
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden relative font-sans text-slate-900">

            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-slate-900/50 z-40 md:hidden" onClick={() => setSidebarOpen(false)}></div>
            )}

            {/* Modular Sidebar */}
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden w-full">
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 shrink-0">
                    <div className="flex items-center">
                        <button onClick={() => setSidebarOpen(true)} className="mr-3 md:hidden p-2 text-slate-600 bg-slate-50 rounded-lg border border-slate-200"><Menu className="w-6 h-6" /></button>
                        <h2 className="text-xl font-bold text-slate-800">Admin Panel</h2>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button onClick={handleLogout} className="flex items-center px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors">
                            <LogOut className="w-4 h-4 mr-2" /> <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;