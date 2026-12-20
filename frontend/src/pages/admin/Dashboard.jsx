import React, { useState, useEffect } from 'react';
import { Users, Eye, Home, Activity, MoreHorizontal, Loader2 } from 'lucide-react';
import StatsCard from '../../components/admin/StatsCard';
import { api } from '../../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalLeads: 0,
        totalViews: 0,
        totalProperties: 0,
        conversionRate: 0
    });
    const [recentLeads, setRecentLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                setIsLoading(true);
                const [statsRes, leadsRes] = await Promise.all([
                    api.admin.dashboardStats(),
                    api.admin.leads.getAll()
                ]);

                if (statsRes.success) {
                    setStats(statsRes.data);
                }

                if (leadsRes.success) {
                    // Sort by createdAt desc and take top 5
                    const sortedLeads = leadsRes.data
                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                        .slice(0, 5);
                    setRecentLeads(sortedLeads);
                }
            } catch (error) {
                console.error("Dashboard data load error:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-fadeIn">
            {/* Modular Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="Total Leads" value={stats.totalLeads} icon={Users} color="bg-blue-600" subtext="All time" />
                <StatsCard title="Site Visits" value={stats.totalViews} icon={Eye} color="bg-purple-600" subtext="Property Views" />
                <StatsCard title="Active Listings" value={stats.totalProperties} icon={Home} color="bg-yellow-500" subtext="Published" />
                <StatsCard title="Conversion" value={`${stats.conversionRate}%`} icon={Activity} color="bg-green-600" subtext="Leads / Listings" />
            </div>

            {/* Recent Leads Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-slate-800">Recent Inquiries</h3>
                    <Link to="/admin/leads" className="text-sm text-yellow-600 font-medium hover:text-yellow-700">View All</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Name</th>
                                <th className="px-6 py-3 font-medium">Message</th>
                                <th className="px-6 py-3 font-medium">Source</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {recentLeads.length > 0 ? recentLeads.map((lead) => (
                                <tr key={lead._id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-900">{lead.name}</td>
                                    <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={lead.message}>{lead.message}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold capitalize">
                                            {lead.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500">
                                        {new Date(lead.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-slate-900"><MoreHorizontal className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-slate-500">No leads found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;