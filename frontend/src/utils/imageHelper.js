// Helper function to get full image URL
export const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    
    // If it's already a full URL (e.g., from external sources or old Cloudinary URLs)
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    
    // For relative paths, prepend the configured backend URL (empty string for same-origin deployments)
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? '';
    return `${BACKEND_URL}${imagePath}`;
};
