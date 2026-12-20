import React, { useState, useEffect } from 'react';
import { X, Upload, Home, Layout, Globe, Code, Image as ImageIcon, Loader2, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import { getImageUrl } from '../../utils/imageHelper';

const AddNewProperty = ({ isOpen, onClose, onSave, propertyToEdit = null }) => {
  const [activeTab, setActiveTab] = useState('basic');
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // 1. STRICT SCHEMA ALIGNMENT
  // State structure now exactly matches the Mongoose Schema
  const initialFormState = {
    title: '',
    price: '',
    showPrice: true,
    type: 'flat',
    location: '',
    description: '',
    images: [], // Top level in schema
    specs: {    // Nested in schema
      area: '',
      bhk: '',
      bathrooms: '',
      furnishing: '',
      facing: '',
      parking: '',
      balconies: '',
      floorLevel: '',
      plotLength: '',
      plotWidth: '',
      openSides: '',
      boundaryWall: '',
      amenities: []
    },
    seo: {      // Nested in schema
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      headerScripts: ''
    },
    isActive: true,
    featured: false
  };

  const [formData, setFormData] = useState(initialFormState);

  // 2. POPULATE DATA
  useEffect(() => {
    if (isOpen) {
      if (propertyToEdit) {
        setFormData({
          title: propertyToEdit.title || '',
          price: propertyToEdit.price || '',
          showPrice: propertyToEdit.showPrice ?? true,
          type: propertyToEdit.type || 'flat',
          location: propertyToEdit.location || '',
          description: propertyToEdit.description || '',
          images: propertyToEdit.images || [],
          // Safely access nested objects using optional chaining
          specs: {
            area: propertyToEdit.specs?.area || '',
            bhk: propertyToEdit.specs?.bhk || '',
            bathrooms: propertyToEdit.specs?.bathrooms || '',
            furnishing: propertyToEdit.specs?.furnishing || '',
            facing: propertyToEdit.specs?.facing || '',
            parking: propertyToEdit.specs?.parking || '',
            balconies: propertyToEdit.specs?.balconies || '',
            floorLevel: propertyToEdit.specs?.floorLevel || '',
            plotLength: propertyToEdit.specs?.plotLength || '',
            plotWidth: propertyToEdit.specs?.plotWidth || '',
            openSides: propertyToEdit.specs?.openSides || '',
            boundaryWall: propertyToEdit.specs?.boundaryWall || '',
            amenities: propertyToEdit.specs?.amenities || []
          },
          seo: {
            metaTitle: propertyToEdit.seo?.metaTitle || '',
            metaDescription: propertyToEdit.seo?.metaDescription || '',
            keywords: propertyToEdit.seo?.keywords || '',
            headerScripts: propertyToEdit.seo?.headerScripts || ''
          },
          isActive: propertyToEdit.isActive ?? true,
          featured: propertyToEdit.featured ?? false
        });
      } else {
        setFormData(initialFormState);
      }
      setActiveTab('basic');
    }
  }, [isOpen, propertyToEdit]);

  const AMENITIES_LIST = ["Garden", "Gym", "Clubhouse", "Swimming Pool", "Parking", "Security", "Power Backup", "Vastu Compliant"];

  // --- HANDLERS ---

  // Helper to update nested state specifically for 'specs' and 'seo'
  const updateNestedState = (parentKey, key, value) => {
    setFormData(prev => ({
      ...prev,
      [parentKey]: {
        ...prev[parentKey],
        [key]: value
      }
    }));
  };

  const handleFiles = async (files) => {
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      const response = await api.admin.uploadImages(files);
      if (response.success) {
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, ...response.imageUrls]
        }));
      } else {
        alert('Image upload failed: ' + (response.message || 'Unknown error'));
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert('Failed to upload images: ' + (error.message || 'Unknown error'));
    } finally {
      setIsUploading(false);
      setIsDragging(false);
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    handleFiles(files);
  };

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };

  const handleAmenityToggle = (amenity) => {
    const currentAmenities = formData.specs.amenities;
    let newAmenities;
    
    if (currentAmenities.includes(amenity)) {
      newAmenities = currentAmenities.filter(a => a !== amenity);
    } else {
      newAmenities = [...currentAmenities, amenity];
    }

    // Update nested specs.amenities
    setFormData(prev => ({
      ...prev,
      specs: {
        ...prev.specs,
        amenities: newAmenities
      }
    }));
  };

  const handleSave = () => {
    // Basic validation
    if (!formData.title || !formData.price || !formData.location) {
        alert("Please fill in required fields: Title, Price, and Location");
        return;
    }
    // Structure already matches Model, pass directly
    onSave(formData);
  };

  if (!isOpen) return null;

  // Components
  const ToggleSwitch = ({ checked, onChange, label, sublabel }) => (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm transition-all hover:border-slate-200">
      <div className="flex-1 mr-4">
        <p className="text-sm font-bold text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{sublabel}</p>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${checked ? 'bg-yellow-500' : 'bg-slate-200'}`}
      >
        <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );

  const TabButton = ({ id, label, icon: Icon }) => (
    <button
      type="button"
      onClick={() => setActiveTab(id)}
      className={`flex items-center px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === id
        ? 'border-yellow-500 text-yellow-600 bg-yellow-50/50'
        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
        }`}
    >
      <Icon className="w-4 h-4 mr-2" />
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {propertyToEdit ? 'Edit Property' : 'Add New Property'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {propertyToEdit ? 'Update details below.' : 'Fill in the details to publish a new listing.'}
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-6 border-b border-slate-100 bg-white sticky top-0 z-10 overflow-x-auto">
          <TabButton id="basic" label="Basic Details" icon={Home} />
          <TabButton id="specs" label="Specifications" icon={Layout} />
          <TabButton id="media" label="Media" icon={ImageIcon} />
          <TabButton id="seo" label="SEO & Tracking" icon={Globe} />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>

            {/* TAB: BASIC */}
            {activeTab === 'basic' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Property Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. Premium 3BHK Apartment in Baner"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Property Type *</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                    >
                      <option value="flat">Flat / Apartment</option>
                      <option value="house">Villa / Bungalow</option>
                      <option value="plot">Plot / Land</option>
                      <option value="commercial">Commercial</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Price *</label>
                    <input
                      type="text"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. ₹45 Lakhs"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <ToggleSwitch
                      label="Publicly Show Price"
                      sublabel='If disabled, "Price on Request" will be shown on the website.'
                      checked={formData.showPrice}
                      onChange={(val) => setFormData({ ...formData, showPrice: val })}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Location *</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. Near Hinjewadi IT Park, Pune"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Description</label>
                    <textarea
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="Highlight key features of the property..."
                    />
                  </div>
                  
                  {/* Featured & Active Toggles (Optional extras based on Schema) */}
                  <div>
                    <ToggleSwitch 
                      label="Featured Property"
                      sublabel="Highlight this on homepage"
                      checked={formData.featured}
                      onChange={(val) => setFormData({...formData, featured: val})}
                    />
                  </div>
                  <div>
                    <ToggleSwitch 
                      label="Active Listing"
                      sublabel="Toggle visibility"
                      checked={formData.isActive}
                      onChange={(val) => setFormData({...formData, isActive: val})}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: SPECS (Nested) */}
            {activeTab === 'specs' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* COMMON FIELDS for all types except pure Plot sometimes, but Area is needed. */}
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                      {formData.type === 'plot' ? 'Plot Area (sq.ft)' : 'Area / Super Built-up (sq.ft)'}
                    </label>
                    <input
                      type="text"
                      value={formData.specs.area}
                      onChange={(e) => updateNestedState('specs', 'area', e.target.value)}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. 1200 sq.ft"
                    />
                  </div>

                  {['flat', 'house', 'commercial', 'plot'].includes(formData.type) && (
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Facing</label>
                      <select
                        value={formData.specs.facing}
                        onChange={(e) => updateNestedState('specs', 'facing', e.target.value)}
                        className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      >
                        <option value="">Select Facing Direction</option>
                        <option value="East">East</option>
                        <option value="West">West</option>
                        <option value="North">North</option>
                        <option value="South">South</option>
                        <option value="North-East">North-East</option>
                        <option value="North-West">North-West</option>
                        <option value="South-East">South-East</option>
                        <option value="South-West">South-West</option>
                      </select>
                    </div>
                  )}

                  {/* FLAT & HOUSE SPECIFIC */}
                  {['flat', 'house'].includes(formData.type) && (
                    <>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Bedrooms (BHK)</label>
                        <input
                          type="text"
                          value={formData.specs.bhk}
                          onChange={(e) => updateNestedState('specs', 'bhk', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                          placeholder="e.g. 2 BHK or 3 BHK"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Bathrooms</label>
                        <input
                          type="text"
                          value={formData.specs.bathrooms}
                          onChange={(e) => updateNestedState('specs', 'bathrooms', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                          placeholder="e.g. 2"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Balconies</label>
                        <input
                          type="text"
                          value={formData.specs.balconies}
                          onChange={(e) => updateNestedState('specs', 'balconies', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                          placeholder="e.g. 1"
                        />
                      </div>
                    </>
                  )}

                  {/* FLAT, HOUSE & COMMERCIAL SPECIFIC */}
                  {['flat', 'house', 'commercial'].includes(formData.type) && (
                    <>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Furnishing</label>
                        <select
                          value={formData.specs.furnishing}
                          onChange={(e) => updateNestedState('specs', 'furnishing', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                        >
                          <option value="">Select Furnishing</option>
                          <option value="Unfurnished">Unfurnished</option>
                          <option value="Semi-Furnished">Semi-Furnished</option>
                          <option value="Fully Furnished">Fully Furnished</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Parking</label>
                        <select
                          value={formData.specs.parking}
                          onChange={(e) => updateNestedState('specs', 'parking', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                        >
                          <option value="">Select Parking</option>
                          <option value="No Parking">No Parking</option>
                          <option value="1 Covered">1 Covered</option>
                          <option value="2 Covered">2 Covered</option>
                          <option value="1 Open">1 Open</option>
                          <option value="Open & Covered">Open & Covered</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* COMMERCIAL CONVENIENCES added to Bathrooms field directly if it makes sense, but we can reuse Bathrooms and relabel for Commercial */}
                  {formData.type === 'commercial' && (
                    <>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Washrooms</label>
                        <input
                          type="text"
                          value={formData.specs.bathrooms}
                          onChange={(e) => updateNestedState('specs', 'bathrooms', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                          placeholder="e.g. 2 Attached, 1 Common"
                        />
                      </div>
                    </>
                  )}

                  {/* FLAT & COMMERCIAL SPECIFIC */}
                  {['flat', 'commercial'].includes(formData.type) && (
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Floor Level</label>
                      <input
                        type="text"
                        value={formData.specs.floorLevel}
                        onChange={(e) => updateNestedState('specs', 'floorLevel', e.target.value)}
                        className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                        placeholder="e.g. 3rd of 10"
                      />
                    </div>
                  )}

                  {/* PLOT SPECIFIC */}
                  {formData.type === 'plot' && (
                    <>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Plot Length (ft)</label>
                        <input
                          type="text"
                          value={formData.specs.plotLength}
                          onChange={(e) => updateNestedState('specs', 'plotLength', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                          placeholder="e.g. 40 ft"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Plot Width (ft)</label>
                        <input
                          type="text"
                          value={formData.specs.plotWidth}
                          onChange={(e) => updateNestedState('specs', 'plotWidth', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                          placeholder="e.g. 30 ft"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Open Sides</label>
                        <select
                          value={formData.specs.openSides}
                          onChange={(e) => updateNestedState('specs', 'openSides', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                        >
                          <option value="">Select Open Sides</option>
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Boundary Wall Formed</label>
                        <select
                          value={formData.specs.boundaryWall}
                          onChange={(e) => updateNestedState('specs', 'boundaryWall', e.target.value)}
                          className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                        >
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-3">Amenities</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {AMENITIES_LIST.map((item) => (
                      <label key={item} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${formData.specs.amenities.includes(item) ? 'bg-yellow-50 border-yellow-200' : 'border-slate-200 hover:bg-slate-50'}`}>
                        <input
                          type="checkbox"
                          checked={formData.specs.amenities.includes(item)}
                          onChange={() => handleAmenityToggle(item)}
                          className="h-4 w-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
                        />
                        <span className="ml-2 text-sm text-slate-700 font-medium">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: MEDIA */}
            {activeTab === 'media' && (
              <div className="space-y-6 animate-fadeIn">
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer relative ${isDragging ? 'border-yellow-500 bg-yellow-50 ring-4 ring-yellow-500/10' : 'border-slate-300 hover:border-yellow-500 hover:bg-yellow-50/30'}`}
                >
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleImageUpload}
                    disabled={isUploading}
                  />
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-transform duration-300 ${isDragging ? 'scale-110 bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-600'}`}>
                    {isUploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Upload className="w-8 h-8" />}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    {isUploading ? 'Uploading...' : isDragging ? 'Drop images here' : 'Drag & Drop Property Images'}
                  </h4>
                  <p className="text-sm text-slate-500 mt-2">JPEG, PNG, or WEBP — maximum 10MB per image (up to 10 at once)</p>
                </div>

                {formData.images.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Gallery ({formData.images.length})</h4>
                      <p className="text-xs text-slate-500">First image is the cover</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {formData.images.map((img, index) => (
                        <div key={index} className="relative aspect-video rounded-xl overflow-hidden group border border-slate-200 shadow-md bg-slate-100">
                          <img src={getImageUrl(img)} alt="Prop" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="bg-white text-red-600 p-2 rounded-full hover:bg-red-50 shadow-lg"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                          {index === 0 && (
                            <div className="absolute top-2 left-2 px-2 py-0.5 bg-yellow-500 text-slate-900 text-[10px] font-bold rounded uppercase shadow-sm">COVER</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB: SEO (Nested) */}
            {activeTab === 'seo' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start">
                  <Globe className="w-5 h-5 text-blue-600 mt-0.5 mr-3 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-blue-800">SEO Configuration</h4>
                    <p className="text-xs text-blue-600 mt-1">Optimize how this property appears on search engines.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Meta Title</label>
                    <input
                      type="text"
                      value={formData.seo.metaTitle}
                      onChange={(e) => updateNestedState('seo', 'metaTitle', e.target.value)}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. Luxury Flats in Wakad | Shri Siddhivinayak"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Meta Description</label>
                    <textarea
                      rows={3}
                      value={formData.seo.metaDescription}
                      onChange={(e) => updateNestedState('seo', 'metaDescription', e.target.value)}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. Buy premium 2 & 3 BHK homes..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Keywords</label>
                    <input
                      type="text"
                      value={formData.seo.keywords}
                      onChange={(e) => updateNestedState('seo', 'keywords', e.target.value)}
                      className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm"
                      placeholder="e.g. real estate pune, flats in wakad"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200 my-6"></div>

                <div className="bg-purple-50 border border-purple-100 rounded-lg p-4 flex items-start">
                  <Code className="w-5 h-5 text-purple-600 mt-0.5 mr-3 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-purple-800">Tracking Scripts</h4>
                    <p className="text-xs text-purple-600 mt-1">Inject custom scripts (Pixel, Analytics) for this specific page.</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Header Scripts</label>
                  <textarea
                    rows={4}
                    value={formData.seo.headerScripts}
                    onChange={(e) => updateNestedState('seo', 'headerScripts', e.target.value)}
                    className="w-full rounded-lg border-slate-300 focus:border-yellow-500 focus:ring-yellow-500 px-4 py-2.5 shadow-sm text-sm font-mono bg-slate-50 text-slate-600"
                    placeholder=""
                  />
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-4 border-t border-slate-100 bg-white shadow-inner">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 bg-white border border-slate-200 rounded-xl mr-3 hover:bg-slate-50 transition-colors"
          >
            Discard
          </button>
          <button
            onClick={handleSave}
            disabled={isUploading}
            className={`px-8 py-2.5 text-sm font-bold text-slate-900 rounded-xl shadow-lg ring-4 ring-yellow-500/10 transition-all transform hover:-translate-y-0.5 ${isUploading ? 'bg-slate-300 cursor-not-allowed text-slate-500' : 'bg-yellow-500 hover:bg-yellow-400'}`}
          >
            {isUploading ? (
              <span className="flex items-center">
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Processing...
              </span>
            ) : (propertyToEdit ? 'Save Changes' : 'Publish Property')}
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddNewProperty;