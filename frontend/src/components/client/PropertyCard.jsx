import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Home, Maximize } from 'lucide-react';
import { getImageUrl } from '../../utils/imageHelper';

const PropertyCard = ({ property }) => {
    const mainImage = getImageUrl(property.images && property.images.length > 0 ? property.images[0] : (property.imageUrl || ''));
    const area = property.specs?.area || property.area;
    const bhk = property.specs?.bhk || property.bhk;

    return (
        <Link
            to={`/property/${property.slug || property._id || property.id}`}
            className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
            {/* Image */}
            <div className="relative h-60 overflow-hidden bg-slate-100">
                <img
                    src={mainImage}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                    onError={(e) => { 
                        // Using a placeholder image or a transparent 1x1 pixel string if image fails
                        e.target.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; 
                    }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                {property.featured && (
                    <div className="absolute top-4 left-4 z-10">
                        <span className="bg-yellow-500/90 backdrop-blur-md text-slate-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg border border-yellow-400">
                            Featured
                        </span>
                    </div>
                )}
                <div className="absolute top-4 right-4 z-10">
                    <span className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 uppercase shadow-lg border border-white/50">
                        {property.type}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-yellow-600 transition-colors">
                    {property.title}
                </h3>

                <div className="flex items-center text-slate-500 text-sm mb-4">
                    <MapPin className="w-4 h-4 mr-1 text-yellow-500" />
                    <span className="line-clamp-1">{property.location}</span>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-4 mb-4 text-sm text-slate-600">
                    {area && (
                        <div className="flex items-center">
                            <Maximize className="w-4 h-4 mr-1 text-slate-400" />
                            <span>{area}</span>
                        </div>
                    )}
                    {bhk && (
                        <div className="flex items-center">
                            <Home className="w-4 h-4 mr-1 text-slate-400" />
                            <span>{bhk}</span>
                        </div>
                    )}
                </div>

                {/* Price */}
                <div className="border-t border-slate-100 pt-5 mt-2">
                    {property.showPrice !== false ? (
                        <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Starting Price</span>
                            <span className="text-2xl font-extrabold text-slate-900">{property.price}</span>
                        </div>
                    ) : (
                        <button className="w-full py-3 bg-yellow-500 text-slate-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors">
                            Call for Enquiry
                        </button>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default PropertyCard;
