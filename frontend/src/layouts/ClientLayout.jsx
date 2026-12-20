import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/client/Navbar';
import Footer from '../components/client/Footer';
import WhatsAppButton from '../components/client/WhatsAppButton';

const ClientLayout = () => {
    return (
        <div className="bg-slate-50 font-sans text-slate-900 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow pt-20">
                <Outlet />
            </main>
            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default ClientLayout;