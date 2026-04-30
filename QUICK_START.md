# Quick Start Guide - Admin Dashboard

## 📌 5-Minute Setup

### Step 1: Copy Environment Files

#### Backend (.env)
```bash
# backend/.env
MONGODB_URI=mongodb://localhost:27017/ecommerce
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_12345
```

#### Frontend (.env) - Already configured
```
VITE_API_URL=http://localhost:5000
```

### Step 2: Start MongoDB
```bash
# On Windows
mongod

# On Mac/Linux
brew services start mongodb-community
# or
sudo systemctl start mongod
```

### Step 3: Start Backend
```bash
cd backend
npm install  # if not already done
npm run dev
```
✅ Backend running on http://localhost:5000

### Step 4: Start Frontend
```bash
cd frontend/myapp
npm install  # if not already done
npm run dev
```
✅ Frontend running on http://localhost:5173

---

## 🔐 Getting Admin Access

### Method 1: Register as User, Then Promote

1. Go to http://localhost:5173/login
2. Click "Sign Up" and create account
3. Open MongoDB Compass or mongosh
4. Find your user and update role:
   ```javascript
   db.users.updateOne(
     { email: "your@email.com" },
     { $set: { role: "admin" } }
   )
   ```

### Method 2: Use MongoDB Shell
```bash
mongo
# or
mongosh

use ecommerce
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

---

## 🚀 Testing Admin Features

### Step 1: Login as Admin
- Go to `/login`
- Enter your admin credentials
- Should receive JWT token

### Step 2: Access Admin Dashboard
- Navigate to `http://localhost:5173/admin/dashboard`
- Should see inventory statistics

### Step 3: Add a Product
1. Click "➕ Add Product" in sidebar
2. Fill in form:
   - Title: "Samsung Galaxy S23"
   - SKU: "SGS23-001"
   - Category: "Mobiles"
   - Price: 49999
   - Stock: 100
3. Click "Create Product"

### Step 4: Manage Stock
1. Go to "📈 Stock Management"
2. Search for your product
3. Click "Edit" next to the product
4. Change stock value (e.g., 95)
5. Click "Save"
6. See status update (In Stock → Medium Stock)

### Step 5: View Products
1. Go to "📦 Products"
2. See all products in grid
3. Try sorting by:
   - Name
   - Price
   - Stock

### Step 6: Check Dashboard Analytics
1. Return to "📊 Dashboard"
2. View updated statistics:
   - Total Products
   - In Stock
   - Low Stock (< 10)
   - Out of Stock
   - Total Inventory Value

---

## 🧪 API Testing with Curl

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "iPhone 14 Pro",
    "sku": "IP14P-001",
    "category": "Mobiles",
    "brand": "Apple",
    "price": 99999,
    "stock": 50,
    "description": "Latest iPhone Pro"
  }'
```

### Update Stock
```bash
curl -X PUT http://localhost:5000/api/products/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "stock": 45 }'
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

---

## 📊 Sample Test Data

Create these products to test the dashboard:

1. **Product 1:**
   - Title: iPhone 14
   - SKU: IP14-001
   - Stock: 5 (Low Stock Alert)
   - Price: 79999

2. **Product 2:**
   - Title: Samsung Galaxy S23
   - SKU: SGS23-001
   - Stock: 0 (Out of Stock)
   - Price: 49999

3. **Product 3:**
   - Title: OnePlus 11
   - SKU: OP11-001
   - Stock: 150 (In Stock)
   - Price: 39999

This will populate your dashboard with realistic data!

---

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB connected and running
- [ ] Can login with admin account
- [ ] Can view admin dashboard
- [ ] Can add products
- [ ] Can update stock
- [ ] Can view products list
- [ ] Dashboard statistics updating
- [ ] Search and filter working
- [ ] Responsive design working on mobile

---

## 🐛 If Something Doesn't Work

### Clear Cache and Restart
```bash
# Clear browser cache
# Close all terminals
# Kill MongoDB if needed: killall mongod
# Restart services
```

### Check Token in Console
```javascript
// In browser console
localStorage.getItem('token')
localStorage.getItem('user')
```

### Check Backend Logs
Look for errors in backend terminal output

### Check Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Try adding a product
4. Check API request/response

---

## 🎯 Next Steps

After verifying everything works:

1. **Add more products** to build inventory
2. **Update stocks** regularly
3. **Check dashboard** for low stock alerts
4. **Customize styling** as needed
5. **Add more features** (see ADMIN_SETUP_GUIDE.md)

---

**🎉 Admin Dashboard is Ready!**

For detailed documentation, see `ADMIN_SETUP_GUIDE.md`
