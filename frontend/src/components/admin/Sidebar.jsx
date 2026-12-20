import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Home, Settings, X, Building } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navItems = [
    { path: '/secure-panel/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/secure-panel/leads', icon: Users, label: 'Leads (CRM)' },
    { path: '/secure-panel/properties', icon: Home, label: 'Properties' },
    { path: '/secure-panel/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} h-full flex flex-col`}>
      <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
        <div className="flex items-center">
          <img src="/android-chrome-192x192.png" alt="Logo" className="w-8 h-8 rounded-lg mr-3" />
          <span className="font-bold text-lg tracking-tight">Admin Panel</span>
        </div>
        <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        {navItems.map((item) => (
          <Link key={item.path} to={item.path}
            onClick={onClose}
            className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive(item.path) ? 'bg-yellow-500 text-slate-900' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
            <item.icon className="w-5 h-5 mr-3" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">AD</div>
          <div className="ml-3">
            <p className="text-sm font-medium">Main Admin</p>
            <p className="text-xs text-slate-500">View Profile</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;