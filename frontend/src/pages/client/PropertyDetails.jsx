import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import PropertyCard from "../../components/client/PropertyCard";
import {
  ArrowLeft,
  Check,
  MapPin,
  Info,
  Loader2,
  MessageSquare,
  ImageIcon,
  ChevronLeft,
  ChevronRight,
  Building,
  Home
} from "lucide-react";
import { api } from "../../services/api";
import { getImageUrl } from "../../utils/imageHelper";
import { Helmet } from "react-helmet-async";
import { useSettings } from "../../context/SettingsContext";

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const { getWhatsAppNumber } = useSettings();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // New state to handle the currently selected image in the gallery
  const [activeImage, setActiveImage] = useState(null);
  
  // State for thumbnail carousel navigation
  const [thumbStartIndex, setThumbStartIndex] = useState(0);
  const VISIBLE_THUMBS = 6;

  const [suggestedProperties, setSuggestedProperties] = useState([]);
  const [isLoadingSuggested, setIsLoadingSuggested] = useState(false);

  const [enquiry, setEnquiry] = useState({
    name: "",
    phone: "",
    message: "I want to visit the site",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setIsLoading(true);
        const response = await api.client.properties.getById(id);
        if (response.success) {
          setProperty(response.data);
        } else {
          setError("Property not found");
        }
      } catch (err) {
        setError(err.message || "Failed to fetch property details");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchProperty();
  }, [id]);

  useEffect(() => {
    const fetchSuggested = async () => {
      if (!property) return;
      try {
        setIsLoadingSuggested(true);
        const response = await api.client.properties.getAll({ type: property.type, limit: 4 });
        if (response.success) {
          const filtered = response.data.filter(p => p._id !== property._id).slice(0, 3);
          setSuggestedProperties(filtered);
        }
      } catch (err) {
        console.error("Failed to fetch suggested properties:", err);
      } finally {
        setIsLoadingSuggested(false);
      }
    };
    fetchSuggested();
  }, [property]);

  /* ================= SEO SECTION ================= */

  const baseUrl = `${window.location.origin}/properties`;
  const propertyUrl = property
    ? `${baseUrl}/${property._id}`
    : baseUrl;

  const seoTitle = property
    ? property.seo?.metaTitle ||
      `${property.title} in ${property.location} | Shri Siddhivinayak Developers`
    : "Property Details | Shri Siddhivinayak Developers";

  const seoDescription = property
    ? property.seo?.metaDescription ||
      `${property.title} located in ${property.location}. Price: ${property.price}.`
    : "Explore detailed property information, pricing and amenities.";

  const seoKeywords = property
    ? property.seo?.keywords ||
      `${property.type} in ${property.location}, buy property in ${property.location}, real estate ${property.location}`
    : "real estate, property";

  const seoImage = property?.images?.length
    ? getImageUrl(property.images[0])
    : `${window.location.origin}/default-og.jpg`;

  /* ================= END SEO CONFIG ================= */

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const payload = {
        type: "site",
        ...enquiry,
        propertyId: property._id,
      };

      const response = await api.client.enquiry.submit(payload);

      if (response.success) {
        setSubmitSuccess(true);
        setEnquiry({
          name: "",
          phone: "",
          message: "I want to visit the site",
        });
      }
    } catch (err) {
      setSubmitError(err.message || "Failed to submit enquiry");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Improved Loading State
  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <Loader2 className="w-10 h-10 animate-spin text-yellow-500" />
      </div>
    );

  // Brand new Standardized Error State
  if (error || !property)
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative overflow-hidden">
        <main className="grow flex items-center justify-center relative z-10 px-6 py-24">
          <div className="max-w-lg w-full text-center flex flex-col items-center">
            
            {/* Icon Accent */}
            <div className="w-16 h-16 bg-white border border-slate-100 shadow-sm text-yellow-500 rounded-2xl flex items-center justify-center mb-6">
                <Building className="w-8 h-8 text-slate-400" />
            </div>

            {/* Text Content */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Property Unavailable
            </h1>
            
            <p className="text-slate-500 text-base sm:text-lg mb-10 leading-relaxed">
                {error === "Property not found" 
                  ? "We can't seem to find the property you're looking for. It might have been sold, removed, or the link is incorrect." 
                  : error || "This property is currently unavailable."}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                <Link 
                    to="/properties" 
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-semibold rounded-xl transition-all duration-200 shadow-sm"
                >
                    <Building className="w-[18px] h-[18px]" />
                    Browse Properties
                </Link>
                
                <Link 
                    to="/" 
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-semibold rounded-xl transition-all duration-200 shadow-sm"
                >
                    <Home className="w-[18px] h-[18px] text-slate-400" />
                    Return Home
                </Link>
            </div>
          </div>
        </main>
      </div>
    );

  const { amenities, ...otherSpecs } = property.specs || {};
  const displayAmenities = amenities || property.amenities || [];

  // Determine the list of images to display
  const imageList =
    property.images && property.images.length > 0
      ? property.images
      : property.imageUrl
      ? [property.imageUrl]
      : [];

  // Determine the Main Image to show (default to first one if nothing selected)
  const currentMainImage = activeImage
    ? getImageUrl(activeImage)
    : imageList.length > 0
    ? getImageUrl(imageList[0])
    : "";

  return (
    <div className="bg-white min-h-screen animate-fadeIn">
      {/* Dynamic SEO Tags */}
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        {seoKeywords && <meta name="keywords" content={seoKeywords} />}
        <meta name="author" content="Shri Siddhivinayak Developers" />
        <link rel="canonical" href={propertyUrl} />
        
        {/* Open Graph */}
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:url" content={propertyUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Shri Siddhivinayak Developers" />
        {seoImage && <meta property="og:image" content={seoImage} />}
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        {seoImage && <meta name="twitter:image" content={seoImage} />}

        {/* Structured Data */}
        {property && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateListing",
              name: property.title,
              description: property.description,
              image: seoImage,
              url: propertyUrl,
              address: {
                "@type": "PostalAddress",
                addressLocality: property.location,
                addressCountry: "IN",
              },
              offers: {
                "@type": "Offer",
                price: property.price,
                priceCurrency: "INR",
                availability: "https://schema.org/InStock",
              },
            })}
          </script>
        )}
      </Helmet>
      
      {/* Header Scripts Injection */}
      {property?.seo?.headerScripts && (
        <div dangerouslySetInnerHTML={{ __html: property.seo.headerScripts }} hidden />
      )}
      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="text-sm text-slate-500 hover:text-yellow-600 flex items-center w-fit"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Properties
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* ============ UPDATED IMAGE GALLERY SECTION ============ */}
          <div className="mb-8">
            {/* Main Large Image */}
            <div className="rounded-2xl overflow-hidden shadow-lg mb-4 h-[300px] md:h-[450px] relative bg-slate-100 group">
              {currentMainImage ? (
                <img
                  src={currentMainImage}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = ""; // Fallback or handle error
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <ImageIcon className="w-12 h-12" />
                </div>
              )}
            </div>

            {/* Thumbnails List */}
            {imageList.length > 1 && (
              <div className="relative">
                {/* Left Arrow */}
                {imageList.length > VISIBLE_THUMBS && thumbStartIndex > 0 && (
                  <button
                    onClick={() => setThumbStartIndex(Math.max(0, thumbStartIndex - 1))}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:text-yellow-600 transition-all -ml-3"
                    aria-label="Previous images"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                
                <div className="flex gap-3 overflow-hidden pb-2 px-1">
                  {imageList
                    .slice(thumbStartIndex, thumbStartIndex + VISIBLE_THUMBS)
                    .map((img, index) => {
                      const actualIndex = thumbStartIndex + index;
                      const imgUrl = getImageUrl(img);
                      // Check if this specific image is currently active
                      const isActive =
                        (activeImage === img) || (!activeImage && actualIndex === 0);

                      return (
                        <button
                          key={actualIndex}
                          onClick={() => setActiveImage(img)}
                          className={`relative shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                            isActive
                              ? "border-yellow-500 ring-2 ring-yellow-500/20"
                              : "border-transparent opacity-70 hover:opacity-100 hover:border-slate-300"
                          }`}
                        >
                          <img
                            src={imgUrl}
                            alt={`View ${actualIndex + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                </div>
                
                {/* Right Arrow */}
                {imageList.length > VISIBLE_THUMBS && thumbStartIndex + VISIBLE_THUMBS < imageList.length && (
                  <button
                    onClick={() => setThumbStartIndex(Math.min(imageList.length - VISIBLE_THUMBS, thumbStartIndex + 1))}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:text-yellow-600 transition-all -mr-3"
                    aria-label="Next images"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
          </div>
          {/* ============ END IMAGE GALLERY SECTION ============ */}

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {property.title}
            </h1>
            <div className="flex flex-wrap items-center text-slate-500 text-sm gap-4">
              <span className="flex items-center">
                <MapPin className="w-4 h-4 mr-1 text-yellow-500" />{" "}
                {property.location}
              </span>
              <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-slate-700">
                {property.type}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-8">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
              <Info className="w-5 h-5 mr-2 text-yellow-500" /> Property
              Overview
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed">
              {property.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {Object.entries(otherSpecs)
                .filter(([_, value]) => value && value.trim() !== '') // Filter out empty specs
                .map(([key, value]) => {
                  // Map raw keys to user-friendly labels
                  const labels = {
                    area: property.type === 'plot' ? 'Plot Area' : 'Area',
                    bhk: property.type === 'commercial' ? 'Rooms/Cabins' : 'Bedrooms (BHK)',
                    bathrooms: property.type === 'commercial' ? 'Washrooms' : 'Bathrooms',
                    furnishing: 'Furnishing',
                    facing: 'Facing',
                    parking: 'Parking',
                    balconies: 'Balconies',
                    floorLevel: 'Floor Level',
                    plotLength: 'Plot Length (ft)',
                    plotWidth: 'Plot Width (ft)',
                    openSides: 'Open Sides',
                    boundaryWall: 'Boundary Wall Formed',
                  };
                  
                  const displayKey = labels[key] || key;

                  return (
                    <div
                      key={key}
                      className="border-b border-slate-100 py-2 flex justify-between"
                    >
                      <span className="text-slate-500 font-medium capitalize">
                        {displayKey}
                      </span>
                      <span className="text-slate-900 font-bold">{value}</span>
                    </div>
                  );
                })}
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-6">Amenities</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {displayAmenities.length > 0 ? (
              displayAmenities.map((item) => (
                <div
                  key={item}
                  className="flex items-center p-3 bg-slate-50 rounded-lg"
                >
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-yellow-500 shadow-sm mr-3 shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-700 text-sm font-medium">
                    {item}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-slate-500 text-sm italic">
                No specific amenities listed.
              </p>
            )}
          </div>
        </div>

        {/* Sidebar Form */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-2xl shadow-xl border border-slate-100 p-6">
            <div className="border-b border-slate-100 pb-6 mb-6">
              {property.showPrice !== false ? (
                <>
                  <p className="text-sm text-slate-500 font-medium uppercase mb-1">
                    Price Starts At
                  </p>
                  <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-slate-900 to-slate-700">
                    {property.price}
                  </h2>
                </>
              ) : (
                <div className="text-center py-2">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    Price On Request
                  </h2>
                  <p className="text-xs text-slate-500 mt-2">
                    Contact us for pricing details
                  </p>
                </div>
              )}
            </div>

            <form className="space-y-4" onSubmit={handleEnquirySubmit}>
              {submitSuccess ? (
                <div className="bg-green-50 text-green-700 p-4 rounded-lg text-center animate-fadeIn">
                  <Check className="w-8 h-8 mx-auto mb-2 bg-green-100 rounded-full p-1.5" />
                  <p className="font-bold">Request Sent Successfully!</p>
                  <p className="text-sm">
                    Our representative will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="text-xs font-bold text-green-800 uppercase tracking-wider mt-4 hover:underline"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">
                      Quick Contact
                    </label>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Your Full Name"
                        value={enquiry.name}
                        onChange={(e) =>
                          setEnquiry({ ...enquiry, name: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-all outline-none text-sm font-medium"
                        required
                      />
                      <input
                        type="tel"
                        placeholder="10-Digit Phone Number"
                        value={enquiry.phone}
                        onChange={(e) =>
                          setEnquiry({ ...enquiry, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-all outline-none text-sm font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
                      Your Message
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {["Site Visit", "Price Details", "Floor Plan"].map(
                        (label) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() =>
                              setEnquiry({
                                ...enquiry,
                                message: `I'm interested in ${label.toLowerCase()} for ${property.title}.`,
                              })
                            }
                            className="px-3 py-1 bg-slate-100 hover:bg-yellow-100 hover:text-yellow-700 text-slate-600 rounded-full text-[10px] font-bold transition-colors border border-slate-200"
                          >
                            {label}
                          </button>
                        ),
                      )}
                    </div>
                    <textarea
                      placeholder="Write your message here..."
                      value={enquiry.message}
                      onChange={(e) =>
                        setEnquiry({ ...enquiry, message: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:bg-white transition-all outline-none resize-none text-sm font-medium"
                      rows="3"
                      required
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        "Request Site Visit"
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const msg = encodeURIComponent(
                          `Interested in ${property.title}. Location: ${property.location}.`,
                        );
                        const whatsappPhone = getWhatsAppNumber() || "919503582424";
                        window.open(
                          `https://wa.me/${whatsappPhone}?text=${msg}`,
                          "_blank",
                        );
                      }}
                      className="w-full py-3.5 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-green-500/20 flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-5 h-5" />
                      Message on WhatsApp
                    </button>
                  </div>
                  {submitError && (
                    <p className="text-red-500 text-xs font-bold text-center mt-2">
                      {submitError}
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Suggested Properties Section */}
      {suggestedProperties.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-100">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Similar Properties</h2>
            <div className="w-16 h-1 bg-yellow-500 rounded-full"></div>
            <p className="text-slate-500 mt-4">Other properties you might be interested in</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {suggestedProperties.map((prop, index) => (
              <motion.div
                key={prop._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PropertyCard property={prop} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetails;