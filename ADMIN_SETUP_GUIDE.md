# Admin Dashboard - Complete Setup Guide

## 🚀 Project Overview
This is a full-stack React + Node.js e-commerce application with an admin dashboard for inventory management.

## 📋 Features

### Frontend Features:
- ✅ React 19 with Vite
- ✅ Bootstrap 5 for styling
- ✅ React Router for client-side routing
- ✅ Context API for state management
- ✅ Admin Dashboard with:
  - 📊 Dashboard with inventory statistics
  - 📦 Product Management
  - 📈 Stock Management (main focus)
  - ➕ Add new products
- ✅ Responsive design for all devices

### Backend Features:
- ✅ Express.js API
- ✅ MongoDB for data persistence
- ✅ JWT authentication
- ✅ Role-based access control (admin/user)
- ✅ Protected product endpoints
- ✅ Stock management endpoints

## 📁 Project Structure

### Frontend
```
frontend/myapp/src/
├── admin/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   └── Sidebar.css
│   └── pages/
│       ├── HomePage.jsx
│       ├── Dashboard.jsx (Dashboard.css)
│       ├── StockManagement.jsx (StockManagement.css)
│       ├── ProductManagement.jsx (ProductManagement.css)
│       └── AddProduct.jsx (AddProduct.css)
├── contextAPI/
│   ├── AuthContext.jsx
│   └── AdminContext.jsx (NEW)
├── services/
│   ├── api.js
│   └── adminApi.js (NEW)
├── pages/
│   ├── Home.jsx
│   ├── ShopPage.jsx
│   ├── LoginPage.jsx
│   └── ... other pages
└── App.jsx
```

### Backend
```
backend/
├── src/
│   ├── models/
│   │   ├── Product.js (with stock field)
│   │   └── User.js (with role field)
│   ├── controllers/
│   │   ├── productController.js
│   │   ├── authController.js
│   │   └── userController.js
│   ├── routes/
│   │   ├── product.routes.js
│   │   ├── auth.routes.js
│   │   └── user.routes.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── config/
│   │   └── DB.js
│   └── index.js
└── package.json
```

## 🛠️ Installation & Setup

### Backend Setup

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   PORT=5000
   JWT_SECRET=your_jwt_secret_key
   ```

3. **Start MongoDB:**
   Ensure MongoDB is running on your system.

4. **Run the backend:**
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend/myapp
   npm install
   ```

2. **Environment configuration:**
   The `.env` file is already configured:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`

## 🔐 Admin Authentication

### Creating an Admin User

1. Sign up as a regular user via `/login` page
2. Access MongoDB or use an admin script to update the user role:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```

### Admin Login Flow
1. Navigate to `/login`
2. Enter admin credentials
3. After successful login, you'll receive a JWT token
4. Access the admin panel at `/admin/dashboard`

## 📊 Admin Dashboard Usage

### Dashboard (`/admin/dashboard`)
- View inventory overview:
  - Total products
  - Products in stock
  - Low stock (< 10 units) alerts
  - Out of stock items
  - Total inventory value

### Stock Management (`/admin/stock`)
- **Main Feature**: Update product stock
- Search products by name or SKU
- Edit stock quantities
- Real-time status updates (In Stock/Low Stock/Out of Stock)
- Sorted view of all products

### Product Management (`/admin/products`)
- View all products in grid format
- Sort by: Name, Price, Stock
- Filter products
- Edit product details
- Delete products
- View product information (price, category, SKU, images)

### Add Product (`/admin/add-product`)
- Create new products with:
  - Basic info (title, SKU, category, brand, description)
  - Pricing (price, MRP, discount)
  - Stock information
  - Product condition (new/refurbished/used)
  - Status (active/inactive/archived)
  - Product images (up to 4 images)

## 🔌 API Endpoints

### Public Endpoints
- `GET /api/products` - Get all products (with pagination, filtering, search)
- `GET /api/products/:id` - Get single product

### Admin Protected Endpoints
- `POST /api/products` - Create product (requires admin token)
- `PUT /api/products/:id` - Update product/stock (requires admin token)
- `DELETE /api/products/:id` - Delete product (requires admin token)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Headers for Protected Routes
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

## 🎨 Styling

- **Bootstrap 5** - For responsive grid and components
- **CSS3** - Custom styling for:
  - Admin sidebar with gradient background
  - Stat cards with hover effects
  - Responsive tables
  - Form validation styling
  - Alert animations

## 📱 Responsive Design

All components are fully responsive:
- Desktop (1024px and above)
- Tablet (768px - 1023px)
- Mobile (below 768px)

### Mobile Features
- Collapsible sidebar
- Simplified navigation
- Touch-friendly buttons
- Optimized table layouts

## 🚀 Key Features Implemented

### 1. Stock Management
✅ Update individual product stock
✅ Bulk stock viewing
✅ Stock status indicators
✅ Low stock alerts
✅ Search and filter

### 2. Product Management
✅ CRUD operations
✅ Product search
✅ Sort by multiple fields
✅ Grid and list views
✅ Image support (4 images per product)

### 3. Dashboard Analytics
✅ Real-time statistics
✅ Inventory value calculation
✅ Stock status breakdown
✅ Low stock alerts
✅ Quick actions

### 4. User Experience
✅ Loading states
✅ Error handling
✅ Success notifications
✅ Form validation
✅ Responsive design

## 🔍 Testing the Application

### 1. Test Backend
```bash
curl http://localhost:5000/health
# Should return: {"status": "ok"}
```

### 2. Create Test Product
```bash
POST /api/products
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "title": "iPhone 14",
  "sku": "IP14-001",
  "category": "Mobiles",
  "brand": "Apple",
  "price": 79999,
  "stock": 50,
  "description": "Latest iPhone"
}
```

### 3. Update Stock
```bash
PUT /api/products/<product_id>
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "stock": 45
}
```

## 🐛 Troubleshooting

### Common Issues

1. **API Connection Failed**
   - Ensure backend is running on port 5000
   - Check `.env` VITE_API_URL

2. **Authentication Errors**
   - Verify JWT token is saved in localStorage
   - Check token hasn't expired
   - Ensure user role is "admin"

3. **Stock Updates Not Working**
   - Verify admin authentication
   - Check product ID is valid
   - Ensure stock value is a number

4. **Images Not Displaying**
   - Verify image URLs are accessible
   - Check image format is supported (jpg, png, gif, webp)

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.0)

## 💡 Future Enhancements

- [ ] Bulk stock import/export (CSV)
- [ ] Advanced reporting and analytics
- [ ] Stock history and audit logs
- [ ] Multi-warehouse support
- [ ] Inventory forecasting
- [ ] Automated low stock alerts
- [ ] Email notifications
- [ ] Order management integration

## 📄 License

This project is open source and available under the MIT License.

---

## ✅ Checklist - What's Implemented

- ✅ Admin Context API for state management
- ✅ Admin API service with axios
- ✅ Dashboard with statistics
- ✅ Stock Management page (main focus)
- ✅ Product Management page
- ✅ Add Product form
- ✅ Responsive sidebar navigation
- ✅ Protected admin routes
- ✅ Error handling and notifications
- ✅ Search and filter functionality
- ✅ Real-time status updates
- ✅ Form validation
- ✅ Bootstrap 5 integration

🎉 **The admin dashboard is fully functional and ready to use!**
