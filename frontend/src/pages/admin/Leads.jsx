import React, { useState, useEffect, useMemo } from 'react';
import { Filter, Download, Phone, MessageCircle, Loader2, Trash2, Search, X, ChevronDown } from 'lucide-react';
import { api } from '../../services/api';

const Leads = () => {
    const [leads, setLeads] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Search and filter state
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [typeFilter, setTypeFilter] = useState('All');
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);

    // Filter leads based on search and filters
    const filteredLeads = useMemo(() => {
        return leads.filter((lead) => {
            // Search filter
            const query = searchQuery.toLowerCase();
            const matchesSearch = !query || 
                lead.name?.toLowerCase().includes(query) ||
                lead.phone?.toLowerCase().includes(query) ||
                lead.message?.toLowerCase().includes(query);

            // Status filter
            const matchesStatus = statusFilter === 'All' || (lead.status || 'New') === statusFilter;

            // Type filter
            const matchesType = typeFilter === 'All' || lead.type === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }, [leads, searchQuery, statusFilter, typeFilter]);

    const clearFilters = () => {
        setSearchQuery('');
        setStatusFilter('All');
        setTypeFilter('All');
    };

    const hasActiveFilters = searchQuery || statusFilter !== 'All' || typeFilter !== 'All';

    const handleExportCSV = () => {
        const dataToExport = hasActiveFilters ? filteredLeads : leads;
        if (dataToExport.length === 0) {
            alert("No leads to export");
            return;
        }

        // Define CSV headers
        const headers = ["Name", "Phone", "Message", "Type", "Status", "Date"];

        // Convert leads to CSV rows
        const csvRows = dataToExport.map((lead) => {
            const name = (lead.name || "").replace(/"/g, '""');
            const phone = (lead.phone || "").replace(/"/g, '""');
            const message = (lead.message || "").replace(/"/g, '""').replace(/\n/g, ' ');
            const type = (lead.type || "").replace(/"/g, '""');
            const status = (lead.status || "New").replace(/"/g, '""');
            const date = lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : "";
            
            return `"${name}","${phone}","${message}","${type}","${status}","${date}"`;
        });

        // Combine headers and rows
        const csvContent = [headers.join(","), ...csvRows].join("\n");

        // Create blob and download
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `leads_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    useEffect(() => {
        const fetchLeads = async () => {
            try {
                setIsLoading(true);
                const response = await api.admin.leads.getAll();
                if (response.success) {
                    setLeads(response.data);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchLeads();
    }, []);

    const handleStatusChange = async (id, newStatus) => {
        try {
            const response = await api.admin.leads.updateStatus(id, newStatus);
            if (response.success) {
                setLeads(prev => prev.map(l => l._id === id ? { ...l, status: newStatus } : l));
            }
        } catch (error) {
            alert("Failed to update status: " + error.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this lead?")) return;
        try {
            const response = await api.admin.leads.delete(id);
            if (response.success) {
                setLeads(prev => prev.filter(l => l._id !== id));
            }
        } catch (error) {
            alert("Failed to delete lead: " + error.message);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center text-red-500 p-8">
                <p>Error loading leads: {error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header Controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                    {/* Search Input */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Search by name, phone, message..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-8 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-yellow-500 outline-none w-full sm:w-72" 
                        />
                        {searchQuery && (
                            <button 
                                onClick={() => setSearchQuery('')}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 hover:bg-slate-100 rounded"
                            >
                                <X className="w-4 h-4 text-slate-400" />
                            </button>
                        )}
                    </div>
                    
                    {/* Filter Dropdown */}
                    <div className="relative">
                        <button 
                            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                            className={`bg-white border px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center justify-center gap-2 ${
                                hasActiveFilters ? 'border-yellow-500 text-yellow-600' : 'border-slate-300'
                            }`}
                        >
                            <Filter className="w-4 h-4" /> 
                            Filter
                            {hasActiveFilters && (
                                <span className="bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                    {(statusFilter !== 'All' ? 1 : 0) + (typeFilter !== 'All' ? 1 : 0)}
                                </span>
                            )}
                            <ChevronDown className={`w-4 h-4 transition-transform ${showFilterDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {showFilterDropdown && (
                            <div className="absolute top-full left-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-lg p-4 z-20 min-w-[220px]">
                                <div className="space-y-4">
                                    {/* Status Filter */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Status</label>
                                        <select
                                            value={statusFilter}
                                            onChange={(e) => setStatusFilter(e.target.value)}
                                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none"
                                        >
                                            <option value="All">All Statuses</option>
                                            <option value="New">New</option>
                                            <option value="Contacted">Contacted</option>
                                            <option value="Closed">Closed</option>
                                            <option value="Spam">Spam</option>
                                        </select>
                                    </div>
                                    
                                    {/* Type Filter */}
                                    <div>
                                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Source Type</label>
                                        <select
                                            value={typeFilter}
                                            onChange={(e) => setTypeFilter(e.target.value)}
                                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-yellow-500 outline-none"
                                        >
                                            <option value="All">All Types</option>
                                            <option value="site">Site Visit</option>
                                            <option value="contact">Contact Form</option>
                                            <option value="listing">Property Listing</option>
                                        </select>
                                    </div>
                                    
                                    {/* Actions */}
                                    <div className="flex gap-2 pt-2 border-t border-slate-100">
                                        <button
                                            onClick={clearFilters}
                                            className="flex-1 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                        >
                                            Clear
                                        </button>
                                        <button
                                            onClick={() => setShowFilterDropdown(false)}
                                            className="flex-1 px-3 py-2 text-sm bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* Clear All Filters Button */}
                    {hasActiveFilters && (
                        <button
                            onClick={clearFilters}
                            className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1"
                        >
                            <X className="w-4 h-4" /> Clear all
                        </button>
                    )}
                </div>
                <button 
                    onClick={handleExportCSV}
                    className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 w-full md:w-auto flex items-center justify-center"
                >
                    <Download className="w-4 h-4 inline mr-2" /> Export CSV
                </button>
            </div>

            {/* Results Summary */}
            <div className="text-sm text-slate-500">
                Showing <span className="font-bold text-slate-700">{filteredLeads.length}</span> of <span className="font-bold text-slate-700">{leads.length}</span> leads
                {hasActiveFilters && <span className="ml-1">(filtered)</span>}
            </div>

            {/* Leads Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap md:whitespace-normal">
                        <thead className="bg-slate-50 text-slate-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Lead Details</th>
                                <th className="px-6 py-3 font-medium">Message</th>
                                <th className="px-6 py-3 font-medium">Source</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredLeads.length > 0 ? filteredLeads.map((lead) => (
                                <tr key={lead._id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-900">{lead.name}</p>
                                        <p className="text-slate-500 text-xs">{lead.phone}</p>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={lead.message}>{lead.message}</td>
                                    <td className="px-6 py-4">
                                        <span className="flex items-center text-xs text-blue-600 font-medium capitalize">
                                            {lead.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={lead.status || 'New'}
                                            onChange={(e) => handleStatusChange(lead._id, e.target.value)}
                                            className={`border rounded px-2 py-1 text-xs outline-none focus:ring-1 focus:ring-yellow-500 ${(lead.status || 'New') === 'New' ? 'text-blue-600 bg-blue-50 border-blue-200' :
                                                    lead.status === 'Contacted' ? 'text-yellow-600 bg-yellow-50 border-yellow-200' :
                                                        lead.status === 'Closed' ? 'text-green-600 bg-green-50 border-green-200' :
                                                            'text-red-600 bg-red-50 border-red-200'
                                                }`}
                                        >
                                            <option value="New">New</option>
                                            <option value="Contacted">Contacted</option>
                                            <option value="Closed">Closed</option>
                                            <option value="Spam">Spam</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-xs">
                                        {new Date(lead.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2 flex justify-end">
                                        <a href={`tel:${lead.phone}`} className="inline-block p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors" title="Call">
                                            <Phone className="w-4 h-4" />
                                        </a>
                                        <a href={`https://wa.me/${lead.phone}`} target="_blank" rel="noreferrer" className="inline-block p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors" title="WhatsApp">
                                            <MessageCircle className="w-4 h-4" />
                                        </a>
                                        <button
                                            onClick={() => handleDelete(lead._id)}
                                            className="inline-block p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-slate-500">
                                        {hasActiveFilters ? (
                                            <div>
                                                <p>No leads match your filters.</p>
                                                <button 
                                                    onClick={clearFilters}
                                                    className="mt-2 text-yellow-600 hover:text-yellow-700 font-medium text-sm"
                                                >
                                                    Clear filters
                                                </button>
                                            </div>
                                        ) : (
                                            'No leads found.'
                                        )}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Leads;