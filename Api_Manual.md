# Backend API Routes Documentation

*Author: Rushikesh Thorat*
*Email: rushikeshthorat.me@gmail.com*

## Base URLs
- **Admin Routes:** `http://localhost:5000/api/admin`
- **Client Routes:** `http://localhost:5000/api/clients`

---

## Common Headers

All requests should include the following headers:

```
Content-Type: application/json
```

For authenticated admin requests, the JWT token is sent via cookies (automatically set after login).

---

## Admin Routes (`/api/admin`)

### 1. Admin Login
**Endpoint:** `POST /api/admin/login`

**Description:** Authenticate admin user with email and password

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "yourPassword"
}
```

**Required Fields:**
- `email` (string) - Admin email address
- `password` (string) - Admin password

**Success Response (200):**
```json
{
  "message": "Login successful"
}
```

**Error Response (400):**
```json
{
  "error": "Email and Password are required"
}
```

**Error Response (401):**
```json
{
  "error": "Invalid credentials"
}
```

**Notes:**
- Credentials are validated against `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables
- JWT token is set in HTTP-only cookie named `admin_jwt`

---

### 2. Admin Logout
**Endpoint:** `POST /api/admin/logout`

**Description:** Logout admin user and clear JWT token

**Headers:**
```
Content-Type: application/json
```

**Request Body:** None (empty)

**Success Response (200):**
```json
{
  "message": "Logged out successfully!"
}
```

---

### 3. Add Property
**Endpoint:** `POST /api/admin/add-property`

**Description:** Create a new property listing

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Modern 2BHK Apartment",
  "price": "45,00,000",
  "type": "flat",
  "location": "Bangalore, Karnataka",
  "description": "Beautiful apartment with modern amenities",
  "specs": {
    "area": "1200 sq ft",
    "bhk": "2BHK",
    "amenities": ["Swimming Pool", "Gym", "Parking", "Security"]
  },
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ],
  "seo": {
    "metaTitle": "2BHK Flat in Bangalore",
    "metaDescription": "Luxury 2BHK apartment in prime location",
    "keywords": "flat, apartment, bangalore, 2bhk"
  },
  "featured": true,
  "isActive": true
}
```

**Required Fields:**
- `title` (string) - Property name/title
- `price` (string) - Property price
- `type` (string) - Property type (`flat`, `house`, `plot`, `commercial`)
- `location` (string) - Property location

**Optional Fields:**
- `description` (string) - Property description
- `specs` (object) - Property specifications
  - `area` (string) - Property area
  - `bhk` (string) - Number of rooms (e.g., "2BHK")
  - `amenities` (array) - List of amenities
- `images` (array) - Array of image URLs
- `seo` (object) - SEO metadata
  - `metaTitle` (string) - Meta title for SEO
  - `metaDescription` (string) - Meta description
  - `keywords` (string) - Keywords for SEO
  - `headerScripts` (string) - Scripts for header
  - `bodyScripts` (string) - Scripts for body
- `featured` (boolean) - Mark as featured property (default: false)
- `isActive` (boolean) - Property active status (default: true)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Property created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Modern 2BHK Apartment",
    "price": "45,00,000",
    "type": "flat",
    "location": "Bangalore, Karnataka",
    "description": "Beautiful apartment with modern amenities",
    "specs": {...},
    "images": [...],
    "seo": {...},
    "featured": true,
    "isActive": true,
    "viewCount": 0,
    "createdAt": "2024-02-08T10:30:00Z",
    "updatedAt": "2024-02-08T10:30:00Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please provide all required fields: title, price, type, location"
}
```

---

### 4. Update Property
**Endpoint:** `PUT /api/admin/update-property/:id`

**Description:** Update an existing property

**URL Parameters:**
- `id` (string) - Property ID (MongoDB ObjectId)

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated Property Title",
  "price": "50,00,000",
  "description": "Updated description",
  "featured": false,
  "isActive": true
}
```

**Notes:**
- Only include fields you want to update
- All fields are optional in the request body

**Success Response (200):**
```json
{
  "success": true,
  "message": "Property updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Updated Property Title",
    "price": "50,00,000",
    ...
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Property not found"
}
```

---

### 5. Delete Property
**Endpoint:** `DELETE /api/admin/delete-property/:id`

**Description:** Delete a property listing

**URL Parameters:**
- `id` (string) - Property ID (MongoDB ObjectId)

**Headers:**
```
Content-Type: application/json
```

**Request Body:** None (empty)

**Success Response (200):**
```json
{
  "success": true,
  "message": "Property deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Property not found"
}
```

---

### 6. Get All Properties (Admin)
**Endpoint:** `GET /api/admin/properties`

**Description:** Retrieve all properties from the database

**Headers:**
```
Content-Type: application/json
```

**Query Parameters:** None

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Modern 2BHK Apartment",
      "price": "45,00,000",
      "type": "flat",
      "location": "Bangalore, Karnataka",
      "description": "Beautiful apartment with modern amenities",
      "specs": {...},
      "images": [...],
      "seo": {...},
      "featured": true,
      "isActive": true,
      "viewCount": 15,
      "createdAt": "2024-02-08T10:30:00Z",
      "updatedAt": "2024-02-08T10:30:00Z"
    },
    ...
  ]
}
```

---

### 7. Get Property by ID (Admin)
**Endpoint:** `GET /api/admin/property/:id`

**Description:** Retrieve a specific property by ID

**URL Parameters:**
- `id` (string) - Property ID (MongoDB ObjectId)

**Headers:**
```
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Modern 2BHK Apartment",
    "price": "45,00,000",
    "type": "flat",
    "location": "Bangalore, Karnataka",
    "description": "Beautiful apartment with modern amenities",
    "specs": {...},
    "images": [...],
    "seo": {...},
    "featured": true,
    "isActive": true,
    "viewCount": 15,
    "createdAt": "2024-02-08T10:30:00Z",
    "updatedAt": "2024-02-08T10:30:00Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Property not found"
}
```

---

### 8. Get All Leads
**Endpoint:** `GET /api/admin/leads`

**Description:** Retrieve all property enquiries/leads from the website

**Headers:**
```
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "type": "site",
      "name": "John Doe",
      "phone": "9876543210",
      "message": "I am interested in this property",
      "propertyId": "507f1f77bcf86cd799439011",
      "createdAt": "2024-02-08T11:45:00Z",
      "updatedAt": "2024-02-08T11:45:00Z"
    },
    ...
  ]
}
```

**Notes:**
- Returns only enquiries with type "site" and a valid propertyId

---

### 9. Get Dashboard Stats
**Endpoint:** `GET /api/admin/dashboard-stats`

**Description:** Retrieve dashboard statistics (total views, properties, leads, conversion rate)

**Headers:**
```
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalViews": 245,
    "totalProperties": 12,
    "totalLeads": 8,
    "conversionRate": "66.67"
  }
}
```

**Metrics Explanation:**
- `totalViews` - Sum of all property viewCounts
- `totalProperties` - Total number of properties
- `totalLeads` - Total number of enquiries
- `conversionRate` - Percentage of leads relative to properties (totalLeads / totalProperties * 100)

---

## Client Routes (`/api/clients`)

### 1. Get All Properties (Client)
**Endpoint:** `GET /api/clients/properties`

**Description:** Retrieve all active properties available for clients

**Headers:**
```
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Modern 2BHK Apartment",
      "price": "45,00,000",
      "type": "flat",
      "location": "Bangalore, Karnataka",
      "description": "Beautiful apartment with modern amenities",
      "specs": {
        "area": "1200 sq ft",
        "bhk": "2BHK",
        "amenities": ["Swimming Pool", "Gym", "Parking"]
      },
      "images": ["https://example.com/image1.jpg"],
      "featured": true,
      "isActive": true,
      "viewCount": 45,
      "createdAt": "2024-02-08T10:30:00Z",
      "updatedAt": "2024-02-08T10:30:00Z"
    },
    ...
  ]
}
```

---

### 2. Submit Enquiry
**Endpoint:** `POST /api/clients/enquiry-submit`

**Description:** Submit an enquiry for a property

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "type": "site",
  "name": "John Doe",
  "phone": "9876543210",
  "message": "I would like more information about this property",
  "propertyId": "507f1f77bcf86cd799439011"
}
```

**Required Fields (for "site" type):**
- `type` (string) - Enquiry type (`site`, `phone`, `whatsapp`, `email`)
- `name` (string) - Client name
- `phone` (string) - Client phone number
- `message` (string) - Enquiry message

**Optional Fields:**
- `propertyId` (string) - Property ID (MongoDB ObjectId)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Enquiry submitted successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Name, phone, and message are required for site enquiries"
}
```

---

### 3. Get Property Details
**Endpoint:** `GET /api/clients/property/:id`

**Description:** Retrieve detailed information about a specific property

**URL Parameters:**
- `id` (string) - Property ID (MongoDB ObjectId)

**Headers:**
```
Content-Type: application/json
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Modern 2BHK Apartment",
    "price": "45,00,000",
    "type": "flat",
    "location": "Bangalore, Karnataka",
    "description": "Beautiful apartment with modern amenities in prime location",
    "specs": {
      "area": "1200 sq ft",
      "bhk": "2BHK",
      "amenities": ["Swimming Pool", "Gym", "Parking", "Security", "24/7 Hot Water"]
    },
    "images": [
      "https://example.com/image1.jpg",
      "https://example.com/image2.jpg",
      "https://example.com/image3.jpg"
    ],
    "seo": {
      "metaTitle": "2BHK Flat in Bangalore",
      "metaDescription": "Luxury 2BHK apartment in prime location",
      "keywords": "flat, apartment, bangalore, 2bhk"
    },
    "featured": true,
    "isActive": true,
    "viewCount": 45,
    "createdAt": "2024-02-08T10:30:00Z",
    "updatedAt": "2024-02-08T10:30:00Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Property not found"
}
```

---

## Data Models

### Property Model
```javascript
{
  _id: ObjectId,
  title: String (required),
  price: String (required),
  type: String (enum: ['flat', 'house', 'plot', 'commercial']),
  location: String (required),
  description: String,
  specs: {
    area: String,
    bhk: String,
    amenities: [String]
  },
  images: [String],
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: String,
    headerScripts: String,
    bodyScripts: String
  },
  isActive: Boolean (default: true),
  featured: Boolean (default: false),
  viewCount: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

### Enquiry Model
```javascript
{
  _id: ObjectId,
  type: String (enum: ['phone', 'whatsapp', 'email', 'site']),
  name: String,
  phone: String,
  message: String,
  propertyId: ObjectId (ref: 'Property'),
  createdAt: Date,
  updatedAt: Date
}
```

---


## Environment Variables Required

```
ADMIN_EMAIL=your_admin_email@example.com
ADMIN_PASSWORD=your_admin_password
FRONTEND_URL=http://localhost:5173
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

---

## CORS Configuration

The API is configured with CORS enabled for the frontend URL specified in `FRONTEND_URL` environment variable.

---

## Testing the API

You can use tools like **Postman**, **cURL**, or **REST Client** to test these endpoints.

