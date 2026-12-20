import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyCard from "../../components/client/PropertyCard";
import { api } from "../../services/api";
import { ChevronLeft, ChevronRight, Filter, Search, X } from "lucide-react";
import useSEO from "../../hooks/useSeo";

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProperties: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1");
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProperties = async () => {
      setIsLoading(true);
      try {
        const response = await api.client.properties.getAll({
          page: currentPage,
          limit: 9,
        });

        if (response.success) {
          setProperties(response.data);
          if (response.pagination) {
            setPagination(response.pagination);
          }
        }
      } catch (error) {
        console.error("Failed to fetch properties:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProperties();
  }, [currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setSearchParams({ page: newPage.toString() });
    }
  };

  // Filter properties based on search query
  const filteredProperties = useMemo(() => {
    if (!searchQuery.trim()) return properties;
    const query = searchQuery.toLowerCase();
    return properties.filter(
      (p) =>
        p.title?.toLowerCase().includes(query) ||
        p.location?.toLowerCase().includes(query) ||
        p.type?.toLowerCase().includes(query) ||
        p.price?.toLowerCase().includes(query)
    );
  }, [properties, searchQuery]);

  // Generate page numbers for pagination UI
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(
      1,
      pagination.currentPage - Math.floor(maxVisiblePages / 2),
    );
    let endPage = Math.min(
      pagination.totalPages,
      startPage + maxVisiblePages - 1,
    );

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Adjust endPage if startPage was adjusted
    endPage = Math.min(pagination.totalPages, startPage + maxVisiblePages - 1);

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const baseUrl = `${window.location.origin}/properties`;

  useSEO({
    title:
      currentPage > 1
        ? `Properties - Page ${currentPage} | Shri Siddhivinayak Developers`
        : "Premium Properties in Kolhapur | Shri Siddhivinayak Developers",

    description:
      currentPage > 1
        ? `Browse premium real estate listings in Kolhapur. Page ${currentPage} of available properties.`
        : "Explore premium flats, villas and commercial properties in Kolhapur with verified listings and expert support.",

    keywords:
      "properties in Kolhapur, buy flat Kolhapur, luxury apartments Kolhapur, real estate Kolhapur",

    image: "https://yourdomain.com/images/properties-og.jpg",

    url: currentPage > 1 ? `${baseUrl}?page=${currentPage}` : baseUrl,

    structuredData: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Premium Properties in Kolhapur",
      description:
        "Browse verified real estate listings including flats, villas and commercial spaces.",
      url: currentPage > 1 ? `${baseUrl}?page=${currentPage}` : baseUrl,
    },
  });

  return (
    <div className="bg-slate-50 flex flex-col min-h-full">
      {/* Header Section */}
      <div className="bg-slate-900 text-white py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Properties
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Explore our extensive collection of premium properties tailored to
            your needs.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, location, type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            )}
          </div>
        </div>

        {/* Info Bar */}
        <div className="flex justify-between items-center mb-8 pb-6 border-b border-slate-200">
          <p className="text-slate-600">
            Showing{" "}
            <span className="font-bold text-slate-900">
              {filteredProperties.length}
            </span>{" "}
            of{" "}
            <span className="font-bold text-slate-900">
              {pagination.totalProperties}
            </span>{" "}
            properties
            {searchQuery && (
              <span className="text-slate-500 ml-2">
                (filtered by "{searchQuery}")
              </span>
            )}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="bg-white rounded-xl h-96 animate-pulse shadow-sm"
              ></div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredProperties.length > 0 ? (
                filteredProperties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 flex flex-col items-center justify-center">
                  <div className="p-4 rounded-full bg-slate-100 mb-4">
                    <Filter className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    No properties found
                  </h3>
                  <p className="text-slate-500">Try checking back later.</p>
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-8 pb-12">
                <button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                  className={`p-2 rounded-lg border ${
                    !pagination.hasPrevPage
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                      : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                  } transition-colors`}
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {getPageNumbers().map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-10 h-10 rounded-lg border font-medium transition-colors ${
                      pageNum === pagination.currentPage
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className={`p-2 rounded-lg border ${
                    !pagination.hasNextPage
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                      : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50 hover:text-slate-900"
                  } transition-colors`}
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
