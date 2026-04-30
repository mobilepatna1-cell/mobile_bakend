# Admin API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All admin endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📦 Product Endpoints

### 1. Get All Products
**Fetch all products with filtering and pagination**

```
GET /products
```

#### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | number | 1 | Page number |
| limit | number | 20 | Items per page (max 100) |
| category | string | - | Filter by category |
| brand | string | - | Filter by brand |
| search | string | - | Search in title and description |
| minPrice | number | - | Minimum price filter |
| maxPrice | number | - | Maximum price filter |

#### Example
```bash
GET /products?page=1&limit=20&category=Mobiles&search=iPhone
```

#### Response
```json
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "iPhone 14",
      "sku": "IP14-001",
      "category": "Mobiles",
      "brand": "Apple",
      "price": 79999,
      "stock": 50,
      "status": "active",
      "condition": "new",
      "image1": "https://..."
    }
  ],
  "totalCount": 100,
  "page": 1,
  "totalPages": 5
}
```

---

### 2. Get Single Product
**Fetch details of a specific product**

```
GET /products/:id
```

#### Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | ObjectId | Yes | Product MongoDB ID |

#### Response (200)
```json
{
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "iPhone 14",
    "sku": "IP14-001",
    "category": "Mobiles",
    "brand": "Apple",
    "description": "Latest Apple iPhone",
    "highlights": ["5G", "A16 Bionic", "48MP Camera"],
    "price": 79999,
    "mrp": 89999,
    "discountPercentage": 10,
    "taxPercentage": 18,
    "stock": 50,
    "condition": "new",
    "status": "active",
    "image1": "https://...",
    "image2": "https://...",
    "image3": "https://...",
    "image4": "https://...",
    "dimensions": {
      "length": 15.8,
      "width": 7.8,
      "height": 0.86,
      "unit": "cm"
    },
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### 3. Create Product (Admin Only)
**Add a new product to inventory**

```
POST /products
Authorization: Bearer <admin_token>
Content-Type: application/json
```

#### Request Body
```json
{
  "title": "iPhone 14",
  "slug": "iphone-14",
  "category": "Mobiles",
  "brand": "Apple",
  "description": "Latest Apple iPhone with advanced features",
  "highlights": ["5G", "A16 Bionic", "48MP Camera"],
  "price": 79999,
  "mrp": 89999,
  "discountPercentage": 10,
  "taxPercentage": 18,
  "currency": "INR",
  "stock": 50,
  "sku": "IP14-001",
  "condition": "new",
  "status": "active",
  "image1": "https://example.com/image1.jpg",
  "image2": "https://example.com/image2.jpg",
  "image3": "https://example.com/image3.jpg",
  "image4": "https://example.com/image4.jpg",
  "warranty": {
    "durationMonths": 12,
    "provider": "Apple"
  }
}
```

#### Required Fields
- `title` - Product name
- `category` - Product category
- `price` - Selling price
- `sku` - Unique stock keeping unit

#### Response (201)
```json
{
  "message": "Product created",
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "iPhone 14",
    "sku": "IP14-001",
    ...
  }
}
```

#### Error Responses
```json
// 400 - Missing required fields
{
  "message": "title, category, price, and sku are required"
}

// 409 - SKU already exists
{
  "message": "SKU already exists"
}

// 401 - Unauthorized
{
  "message": "Unauthorized"
}

// 403 - Forbidden (not admin)
{
  "message": "Forbidden"
}
```

---

### 4. Update Product (Admin Only)
**Update product details including stock**

```
PUT /products/:id
Authorization: Bearer <admin_token>
Content-Type: application/json
```

#### Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | ObjectId | Yes | Product MongoDB ID |

#### Request Body (All fields optional)
```json
{
  "title": "iPhone 14 Pro",
  "description": "Updated description",
  "price": 84999,
  "stock": 45,
  "status": "active",
  "image1": "https://example.com/image1-updated.jpg"
}
```

#### Stock Update Example
```bash
curl -X PUT http://localhost:5000/api/products/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "stock": 45 }'
```

#### Response (200)
```json
{
  "message": "Product updated",
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "iPhone 14 Pro",
    "stock": 45,
    ...
  }
}
```

#### Error Responses
```json
// 400 - Invalid product ID
{
  "message": "Invalid product id"
}

// 404 - Product not found
{
  "message": "Product not found"
}

// 409 - SKU conflict
{
  "message": "Update conflict (SKU)"
}
```

---

### 5. Delete Product (Admin Only)
**Remove a product from inventory**

```
DELETE /products/:id
Authorization: Bearer <admin_token>
```

#### Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| id | ObjectId | Yes | Product MongoDB ID |

#### Response (200)
```json
{
  "message": "Product deleted",
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "iPhone 14",
    ...
  }
}
```

#### Error Responses
```json
// 400 - Invalid product ID
{
  "message": "Invalid product id"
}

// 404 - Product not found
{
  "message": "Product not found"
}
```

---

## 🔐 Authentication Endpoints

### Login
```
POST /auth/login
Content-Type: application/json
```

#### Request Body
```json
{
  "email": "admin@example.com",
  "password": "your_password"
}
```

#### Response (200)
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Admin",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

---

## 📊 Product Fields Reference

### Stock Status Calculations
- **Out of Stock**: `stock === 0`
- **Low Stock**: `0 < stock < 10`
- **Medium Stock**: `10 <= stock < 50`
- **In Stock**: `stock >= 50`

### Product Status Values
- `active` - Product is available for sale
- `inactive` - Product is hidden but not deleted
- `archived` - Product is archived/discontinued

### Product Condition Values
- `new` - Brand new product
- `refurbished` - Refurbished/renewed product
- `used` - Pre-owned product

---

## 🔄 Bulk Operations Examples

### Update Multiple Products Stock
```javascript
// Frontend example using adminAPI
const updates = [
  { id: 'prod_1', stock: 50 },
  { id: 'prod_2', stock: 25 },
  { id: 'prod_3', stock: 0 }
];

await adminAPI.bulkUpdateStock(updates);
```

---

## ⚡ Rate Limiting
- No specific rate limiting implemented
- Recommended: Implement rate limiting in production

---

## 🔒 Security Notes

1. **Authentication**: All admin endpoints require JWT token
2. **Authorization**: User must have `role: "admin"` to access admin endpoints
3. **Validation**: All inputs are validated server-side
4. **CORS**: Enabled for localhost in development

---

## 📝 Common API Use Cases

### Use Case 1: Check Low Stock Products
```bash
# Get all products and filter by stock < 10
GET /products?limit=1000

# Response will include all products
# Frontend filters for: product.stock > 0 && product.stock < 10
```

### Use Case 2: Update Stock When Order Placed
```bash
PUT /products/{productId}
{
  "stock": currentStock - quantityOrdered
}
```

### Use Case 3: Search Products
```bash
GET /products?search=iPhone&limit=20
```

### Use Case 4: Get Products by Category
```bash
GET /products?category=Mobiles&limit=50
```

---

## 🐛 Error Handling

All error responses follow this format:
```json
{
  "message": "Error description"
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found
- `409` - Conflict
- `500` - Server error

---

## 📚 Code Examples

### JavaScript/Fetch
```javascript
// Get products
const response = await fetch(
  'http://localhost:5000/api/products',
  { method: 'GET' }
);
const data = await response.json();

// Update stock
const token = localStorage.getItem('token');
await fetch(
  'http://localhost:5000/api/products/507f1f77bcf86cd799439011',
  {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ stock: 45 })
  }
);
```

### Using Frontend adminAPI Service
```javascript
import adminAPI from './services/adminApi';

// Get all products
const result = await adminAPI.getAllProducts();

// Update stock
await adminAPI.updateStock(productId, 45);

// Create product
await adminAPI.createProduct(productData);
```

---

**Last Updated:** January 2024
**API Version:** 1.0
