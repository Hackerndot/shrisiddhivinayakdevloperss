import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Loader2 } from 'lucide-react';
import { api } from '../../services/api';
import AddNewProperty from '../../components/admin/AddNewProperty';
import { getImageUrl } from '../../utils/imageHelper';

const Properties = () => {
    const [properties, setProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [selectedProperty, setSelectedProperty] = useState(null);

    const fetchProperties = async () => {
        try {
            setIsLoading(true);
            const response = await api.admin.properties.getAll();
            if (response.success) {
                setProperties(response.data);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const handleSaveProperty = async (propertyData) => {
        try {
            if (selectedProperty) {
                await api.admin.properties.update(selectedProperty._id, propertyData);
            } else {
                await api.admin.properties.create(propertyData);
            }
            fetchProperties(); // Refresh list
            setIsAddOpen(false);
            setSelectedProperty(null);
        } catch (err) {
            console.error('Failed to save property:', err);
            alert('Failed to save property: ' + err.message);
        }
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Are you sure you want to delete this property?')) {
            try {
                await api.admin.properties.delete(id);
                fetchProperties(); // Refresh list
            } catch (err) {
                console.error('Failed to delete property:', err);
                alert('Failed to delete property: ' + err.message);
            }
        }
    };

    const handleEditClick = (property) => {
        // Map _id and first image for consistency if needed, but AddNewProperty should handle the full object
        setSelectedProperty(property);
        setIsAddOpen(true);
    };

    const handleAddClick = () => {
        setSelectedProperty(null);
        setIsAddOpen(true);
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
                <p>Error loading properties: {error}</p>
                <button
                    onClick={fetchProperties}
                    className="mt-4 px-4 py-2 bg-yellow-500 text-slate-900 rounded-lg hover:bg-yellow-400"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Manage Listings</h3>
                <button
                    onClick={handleAddClick}
                    className="bg-yellow-500 text-slate-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-400 shadow-lg shadow-yellow-500/20 flex items-center transition-all"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Add New Property</span>
                    <span className="sm:hidden">Add</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                    <div key={property._id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="relative h-48">
                            <img
                                src={getImageUrl(property.images && property.images.length > 0 ? property.images[0] : '')}
                                alt={property.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleEditClick(property)}
                                    className="p-2 bg-white/90 rounded-lg hover:text-blue-600 transition-colors shadow-sm"
                                >
                                    <Edit2 className="w-4 h-4" />
                                </button>

                                <button
                                    onClick={() => handleDeleteClick(property._id)}
                                    className="p-2 bg-white/90 rounded-lg hover:text-red-600 transition-colors shadow-sm"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-slate-900 line-clamp-1">{property.title}</h4>
                                <span className={`px-2 py-1 text-xs font-bold rounded shrink-0 ml-2 ${property.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {property.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-1">{property.location}</p>
                            <div className="mt-4 flex justify-between items-center border-t border-slate-100 pt-3">
                                <div className="flex flex-col">
                                    <span className="font-bold text-slate-900">{property.price}</span>
                                    {property.showPrice === false && (
                                        <span className="text-xs text-orange-600 font-medium mt-1">🔒 Price Hidden</span>
                                    )}
                                </div>
                                <span className="text-xs text-slate-400">{property.viewCount || 0} Views</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {properties.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                    <p>No properties found. Add your first listing!</p>
                </div>
            )}

            <AddNewProperty
                isOpen={isAddOpen}
                onClose={() => setIsAddOpen(false)}
                onSave={handleSaveProperty}
                propertyToEdit={selectedProperty}
            />
        </div>
    );
};

export default Properties;