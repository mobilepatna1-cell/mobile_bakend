# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 1. PROFILE API (`/api/profile`)

### Get User Profile
- **Method**: `GET /profile`
- **Protected**: Yes (requires token)
- **Description**: Fetch current user's profile information
- **Response**:
```json
{
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "number": "1234567890",
    "gender": "male",
    "role": "user",
    "addresses": [],
    "createdAt": "2026-04-13T...",
    "updatedAt": "2026-04-13T..."
  }
}
```

### Update User Profile
- **Method**: `PUT /profile`
- **Protected**: Yes
- **Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "number": "9876543210",
  "gender": "female"
}
```
- **Response**: Updated user object

### Get All Addresses
- **Method**: `GET /profile/addresses`
- **Protected**: Yes
- **Response**:
```json
{
  "addresses": [
    {
      "_id": "address_id",
      "label": "Home",
      "fullAddress": "123 Main St, Apt 4B",
      "city": "New Delhi",
      "state": "Delhi",
      "postalCode": "110001",
      "country": "India",
      "isDefault": true,
      "createdAt": "2026-04-13T..."
    }
  ]
}
```

### Add New Address
- **Method**: `POST /profile/addresses`
- **Protected**: Yes
- **Body**:
```json
{
  "label": "Work",
  "fullAddress": "456 Business Park",
  "city": "Bangalore",
  "state": "Karnataka",
  "postalCode": "560001",
  "country": "India",
  "isDefault": false
}
```
- **Response**: Created address object + full user object

### Update Address
- **Method**: `PUT /profile/addresses/:addressId`
- **Protected**: Yes
- **Body**: Same as Add Address (partial updates allowed)
- **Response**: Updated address object + full user object

### Delete Address
- **Method**: `DELETE /profile/addresses/:addressId`
- **Protected**: Yes
- **Response**: Deleted address object + full user object

---

## 2. ORDERS API (`/api/orders`)

### Get User's Orders
- **Method**: `GET /orders/my-orders`
- **Protected**: Yes
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 20)
  - `status`: Filter by status (pending, confirmed, shipped, delivered, etc.)
- **Response**:
```json
{
  "data": [
    {
      "_id": "order_id",
      "orderNumber": "ORD-1712973456-1",
      "user": {...},
      "items": [
        {
          "product": {...},
          "quantity": 2,
          "price": 29999,
          "total": 59998
        }
      ],
      "shippingAddress": {...},
      "orderSummary": {
        "subtotal": 59998,
        "tax": 6000,
        "shipping": 0,
        "discount": 0,
        "total": 65998
      },
      "paymentMethod": "upi",
      "orderStatus": "pending",
      "paymentStatus": "completed",
      "createdAt": "2026-04-13T..."
    }
  ],
  "page": 1,
  "limit": 20,
  "total": 5,
  "totalPages": 1
}
```

### Get Order by ID
- **Method**: `GET /orders/:orderId`
- **Protected**: Yes (users can view own orders, admins can view any)
- **Response**: Single order object (same as above)

### Create Order
- **Method**: `POST /orders`
- **Protected**: Yes
- **Body**:
```json
{
  "items": [
    {
      "product": "product_id",
      "quantity": 2,
      "price": 29999,
      "total": 59998
    }
  ],
  "shippingAddress": {
    "label": "Home",
    "fullAddress": "123 Main St",
    "city": "Delhi",
    "state": "Delhi",
    "postalCode": "110001",
    "country": "India"
  },
  "billingAddress": {...},
  "orderSummary": {
    "subtotal": 59998,
    "tax": 6000,
    "shipping": 0,
    "discount": 0,
    "total": 65998
  },
  "paymentMethod": "credit_card"
}
```
- **Response**: Created order object

### Cancel Order
- **Method**: `PUT /orders/:orderId/cancel`
- **Protected**: Yes (users can cancel own pending orders, admins can cancel any)
- **Body**:
```json
{
  "cancelReason": "Changed my mind"
}
```
- **Response**: Updated order object with cancelled status

### Get All Orders (Admin Only)
- **Method**: `GET /orders/admin/all`
- **Protected**: Yes (admin only)
- **Query Parameters**:
  - `page`: Page number
  - `limit`: Items per page
  - `status`: Filter by order status
  - `search`: Search by order number
- **Response**: Orders list (same structure as Get User's Orders)

### Get Order Statistics (Admin Only)
- **Method**: `GET /orders/admin/stats`
- **Protected**: Yes (admin only)
- **Response**:
```json
{
  "totalOrders": 150,
  "pendingOrders": 25,
  "shippedOrders": 40,
  "deliveredOrders": 80,
  "cancelledOrders": 5,
  "totalRevenue": 5000000
}
```

### Update Order Status (Admin Only)
- **Method**: `PUT /orders/:orderId/status`
- **Protected**: Yes (admin only)
- **Body**:
```json
{
  "orderStatus": "shipped",
  "paymentStatus": "completed",
  "trackingNumber": "TRACK123456"
}
```
- **Response**: Updated order object

---

## 3. CART API (`/api/cart-wishlist`)

### Get Cart
- **Method**: `GET /cart-wishlist/cart`
- **Protected**: Yes
- **Response**:
```json
{
  "cart": {
    "_id": "cart_id",
    "user": "user_id",
    "items": [
      {
        "product": {
          "_id": "product_id",
          "title": "iPhone 15",
          "price": 79999,
          ...
        },
        "quantity": 1,
        "addedAt": "2026-04-13T..."
      }
    ],
    "createdAt": "2026-04-13T...",
    "updatedAt": "2026-04-13T..."
  }
}
```

### Add to Cart
- **Method**: `POST /cart-wishlist/cart`
- **Protected**: Yes
- **Body**:
```json
{
  "productId": "product_id",
  "quantity": 1
}
```
- **Response**: Updated cart object

### Update Cart Item Quantity
- **Method**: `PUT /cart-wishlist/cart`
- **Protected**: Yes
- **Body**:
```json
{
  "productId": "product_id",
  "quantity": 3
}
```
- **Response**: Updated cart object

### Remove from Cart
- **Method**: `DELETE /cart-wishlist/cart/:productId`
- **Protected**: Yes
- **Response**: Updated cart object (item removed)

### Clear Cart
- **Method**: `DELETE /cart-wishlist/cart`
- **Protected**: Yes
- **Response**: Empty cart object

---

## 4. WISHLIST API (`/api/cart-wishlist`)

### Get Wishlist
- **Method**: `GET /cart-wishlist/wishlist`
- **Protected**: Yes
- **Response**:
```json
{
  "wishlist": {
    "_id": "wishlist_id",
    "user": "user_id",
    "items": [
      {
        "product": {...},
        "addedAt": "2026-04-13T..."
      }
    ],
    "createdAt": "2026-04-13T...",
    "updatedAt": "2026-04-13T..."
  }
}
```

### Add to Wishlist
- **Method**: `POST /cart-wishlist/wishlist`
- **Protected**: Yes
- **Body**:
```json
{
  "productId": "product_id"
}
```
- **Response**: Updated wishlist object

### Remove from Wishlist
- **Method**: `DELETE /cart-wishlist/wishlist/:productId`
- **Protected**: Yes
- **Response**: Updated wishlist object (item removed)

### Clear Wishlist
- **Method**: `DELETE /cart-wishlist/wishlist`
- **Protected**: Yes
- **Response**: Empty wishlist object

---

## 5. PRODUCTS API (`/api/products`) - Public

### Get All Products
- **Method**: `GET /products`
- **Protected**: No
- **Query Parameters**:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 20)
  - `category`: Filter by category
  - `brand`: Filter by brand
  - `search`: Search term
  - `minPrice`: Minimum price
  - `maxPrice`: Maximum price
  - `inStock`: Filter by stock status (true/false)
- **Response**:
```json
{
  "data": [
    {
      "_id": "product_id",
      "title": "iPhone 15 Pro Max",
      "slug": "iphone-15-pro-max",
      "category": "mobiles",
      "brand": "Apple",
      "price": 134900,
      "mrp": 159900,
      "stock": 14,
      "image1": "https://...",
      "image2": "https://...",
      ...
    }
  ],
  "page": 1,
  "limit": 20,
  "total": 250,
  "totalPages": 13
}
```

### Get Product by ID
- **Method**: `GET /products/:productId`
- **Protected**: No
- **Response**: Single product object

---

## Frontend API Services

### Usage Examples

#### Profile API
```javascript
import profileAPI from '@/services/profileApi'

// Get profile
const { user } = await profileAPI.getUserProfile()

// Update profile
await profileAPI.updateUserProfile({
  name: 'Jane Doe',
  gender: 'female'
})

// Add address
await profileAPI.addAddress({
  label: 'Home',
  fullAddress: '123 Main St',
  city: 'Delhi',
  state: 'Delhi',
  postalCode: '110001'
})
```

#### Order API
```javascript
import orderAPI from '@/services/orderApi'

// Get my orders
const { data } = await orderAPI.getUserOrders({ page: 1 })

// Create order
await orderAPI.createOrder({
  items: [{...}],
  shippingAddress: {...},
  paymentMethod: 'upi'
})

// Admin: Get all orders
const allOrders = await orderAPI.getAllOrders()
```

#### Cart & Wishlist API
```javascript
import cartWishlistAPI from '@/services/cartWishlistApi'

// Add to cart
await cartWishlistAPI.addToCart(productId, 1)

// Add to wishlist
await cartWishlistAPI.addToWishlist(productId)

// Get cart
const { cart } = await cartWishlistAPI.getCart()
```

---

## Error Handling

All endpoints return errors in this format:
```json
{
  "message": "Error description",
  "details": "Additional details (if available)"
}
```

Common HTTP Status Codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `409`: Conflict
- `500`: Server Error

