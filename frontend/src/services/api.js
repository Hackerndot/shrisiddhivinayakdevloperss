const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB per image
const MAX_IMAGES_PER_UPLOAD = 10;

const handleResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || data.error || 'Something went wrong');
    }
    return data;
};

const getAuthHeader = () => {
    const token = localStorage.getItem('adminToken');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const api = {
    admin: {
        login: async (credentials) => {
            const response = await fetch(`${BASE_URL}/secure-panel/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials),
            });
            const data = await handleResponse(response);
            if (data.token) {
                // FIX: Store only the JWT token — removed the insecure isAdminLoggedIn boolean flag
                localStorage.setItem('adminToken', data.token);
            }
            return data;
        },
        logout: async () => {
            try {
                await fetch(`${BASE_URL}/secure-panel/logout`, {
                    method: 'POST',
                    headers: {
                        ...getAuthHeader(),
                        'Content-Type': 'application/json'
                    },
                });
            } finally {
                localStorage.removeItem('adminToken');
            }
            return { message: 'Logged out' };
        },
        checkAuth: async () => {
            const response = await fetch(`${BASE_URL}/secure-panel/check-auth`, {
                headers: { ...getAuthHeader() }
            });
            return handleResponse(response);
        },
        dashboardStats: async () => {
            const response = await fetch(`${BASE_URL}/secure-panel/dashboard-stats`, {
                headers: { ...getAuthHeader() }
            });
            return handleResponse(response);
        },
        uploadImages: async (files) => {
            if (!files || files.length === 0) {
                throw new Error('No images selected');
            }
            if (files.length > MAX_IMAGES_PER_UPLOAD) {
                throw new Error(`You can upload up to ${MAX_IMAGES_PER_UPLOAD} images at a time.`);
            }

            for (const file of files) {
                if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
                    throw new Error('Invalid file type. Only JPEG, PNG and WEBP are allowed.');
                }
                if (file.size > MAX_IMAGE_SIZE_BYTES) {
                    throw new Error(`"${file.name}" exceeds the 10MB size limit.`);
                }
            }

            // Get a short-lived signed upload payload from the backend (bypasses serverless body size limits)
            const sigResponse = await fetch(`${BASE_URL}/secure-panel/upload-signature`, {
                method: 'POST',
                headers: { ...getAuthHeader() },
            });
            const sigData = await handleResponse(sigResponse);

            const { signature, timestamp, folder, cloudName, apiKey } = sigData;
            const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

            const imageUrls = await Promise.all(
                files.map(async (file) => {
                    const formData = new FormData();
                    formData.append('file', file);
                    formData.append('api_key', apiKey);
                    formData.append('timestamp', String(timestamp));
                    formData.append('signature', signature);
                    formData.append('folder', folder);

                    const cloudResponse = await fetch(uploadUrl, {
                        method: 'POST',
                        body: formData,
                    });
                    const cloudData = await cloudResponse.json();
                    if (!cloudResponse.ok || !cloudData.secure_url) {
                        throw new Error(cloudData.error?.message || 'Cloudinary upload failed');
                    }
                    return cloudData.secure_url;
                })
            );

            return { success: true, imageUrls };
        },
        properties: {
            create: async (propertyData) => {
                const response = await fetch(`${BASE_URL}/secure-panel/add-property`, {
                    method: 'POST',
                    headers: {
                        ...getAuthHeader(),
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(propertyData),
                });
                return handleResponse(response);
            },
            update: async (id, propertyData) => {
                const response = await fetch(`${BASE_URL}/secure-panel/update-property/${id}`, {
                    method: 'PUT',
                    headers: {
                        ...getAuthHeader(),
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(propertyData),
                });
                return handleResponse(response);
            },
            delete: async (id) => {
                const response = await fetch(`${BASE_URL}/secure-panel/delete-property/${id}`, {
                    method: 'DELETE',
                    headers: { ...getAuthHeader() }
                });
                return handleResponse(response);
            },
            getAll: async () => {
                const response = await fetch(`${BASE_URL}/secure-panel/properties`, {
                    headers: { ...getAuthHeader() }
                });
                return handleResponse(response);
            },
            getById: async (id) => {
                const response = await fetch(`${BASE_URL}/secure-panel/property/${id}`, {
                    headers: { ...getAuthHeader() }
                });
                return handleResponse(response);
            }
        },
        leads: {
            getAll: async () => {
                const response = await fetch(`${BASE_URL}/secure-panel/leads`, {
                    headers: { ...getAuthHeader() }
                });
                return handleResponse(response);
            },
            updateStatus: async (id, status) => {
                const response = await fetch(`${BASE_URL}/secure-panel/leads/${id}`, {
                    method: 'PUT',
                    headers: {
                        ...getAuthHeader(),
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ status }),
                });
                return handleResponse(response);
            },
            delete: async (id) => {
                const response = await fetch(`${BASE_URL}/secure-panel/leads/${id}`, {
                    method: 'DELETE',
                    headers: { ...getAuthHeader() }
                });
                return handleResponse(response);
            }
        },
        settings: {
            get: async () => {
                const response = await fetch(`${BASE_URL}/secure-panel/settings`, {
                    headers: { ...getAuthHeader() }
                });
                return handleResponse(response);
            },
            update: async (settingsData) => {
                const response = await fetch(`${BASE_URL}/secure-panel/settings`, {
                    method: 'PUT',
                    headers: {
                        ...getAuthHeader(),
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(settingsData),
                });
                return handleResponse(response);
            }
        }
    },
    client: {
        properties: {
            getAll: async (params = {}) => {
                const queryString = new URLSearchParams(params).toString();
                const url = `${BASE_URL}/clients/properties${queryString ? `?${queryString}` : ''}`;
                const response = await fetch(url);
                return handleResponse(response);
            },
            getById: async (id) => {
                const response = await fetch(`${BASE_URL}/clients/property/${id}`);
                return handleResponse(response);
            }
        },
        enquiry: {
            submit: async (enquiryData) => {
                const response = await fetch(`${BASE_URL}/clients/enquiry-submit`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(enquiryData),
                });
                return handleResponse(response);
            }
        },
        settings: {
            get: async () => {
                const response = await fetch(`${BASE_URL}/clients/settings`);
                return handleResponse(response);
            }
        }
    }
};