# 🐛 Product Not Found - Debugging Guide

## Problem
URL: `http://localhost:5174/product/T_shirt`
Error: "Product not found"

---

## 🔍 Possible Issues

### 1. Backend API Endpoint Missing ❌
**Check if this endpoint exists in your backend:**
```javascript
GET /api/product/by-productId/:productId
```

**Backend code should be:**
```javascript
router.get('/by-productId/:productId', async (req, res) => {
  try {
    const product = await Product.findOne({ productId: req.params.productId });
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
});
```

---

### 2. Database mein productId field nahi hai ❌
**Check your product document:**
```javascript
{
  "_id": "507f1f77bcf86cd799439011",
  "productId": "T_shirt",  // ⚠️ Yeh field hona chahiye
  "name": "Cotton T-Shirt",
  "price": 499,
  ...
}
```

**Agar productId field nahi hai to add karo:**
```javascript
// MongoDB Shell
db.products.updateMany(
  { productId: { $exists: false } },
  { $set: { productId: "TEMP-ID" } }
);
```

---

### 3. productId value different hai ❌
**URL mein:** `T_shirt`
**Database mein:** `T-SHIRT-001` ya kuch aur

**Solution:** Database check karo exact productId kya hai

---

## 🧪 Testing Steps

### Step 1: Check Browser Console
Open browser console (F12) and check for:
```
🔍 Fetching product with ID: T_shirt
📡 API URL: http://localhost:5000/api/product/by-productId/T_shirt
📥 Response status: 404 or 200
📦 API Response: {...}
```

### Step 2: Test API Directly
```bash
# Test in browser or Postman
GET http://localhost:5000/api/product/by-productId/T_shirt
```

**Expected Response (Success):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "productId": "T_shirt",
    "name": "Cotton T-Shirt",
    ...
  }
}
```

**Expected Response (Not Found):**
```json
{
  "success": false,
  "message": "Product not found"
}
```

### Step 3: Check Database
```javascript
// MongoDB Shell or Compass
db.products.findOne({ productId: "T_shirt" })
```

---

## 🔧 Quick Fixes

### Fix 1: Backend endpoint nahi hai
**Add this in your backend routes:**
```javascript
// routes/product.js
router.get('/by-productId/:productId', async (req, res) => {
  try {
    const product = await Product.findOne({ productId: req.params.productId })
      .populate('category')
      .populate('subCategory');
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

### Fix 2: productId field missing
**Add productId to existing products:**
```javascript
// Backend script or MongoDB
const products = await Product.find({});
for (let product of products) {
  if (!product.productId) {
    product.productId = product.name.toUpperCase().replace(/\s+/g, '_');
    await product.save();
  }
}
```

### Fix 3: Use ObjectId temporarily (Rollback)
**If you want to use ObjectId for now:**
```javascript
// ProductDetail.jsx
const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/product/${id}`);

// Products.jsx & ShopCategory.jsx
to={`/product/${product._id}`}
```

---

## 🎯 Recommended Solution

### Option A: Fix Backend (Recommended) ✅
1. Add `/api/product/by-productId/:productId` endpoint
2. Ensure all products have `productId` field
3. Test with Postman

### Option B: Use ObjectId (Temporary) ⚠️
1. Revert to using `product._id` in links
2. Use `/api/product/:id` endpoint
3. URLs will be ugly but will work

---

## 📝 Console Output Example

**Success:**
```
🔍 Fetching product with ID: T_shirt
📡 API URL: http://localhost:5000/api/product/by-productId/T_shirt
📥 Response status: 200
📦 API Response: { success: true, data: {...} }
```

**Failure:**
```
🔍 Fetching product with ID: T_shirt
📡 API URL: http://localhost:5000/api/product/by-productId/T_shirt
📥 Response status: 404
📦 API Response: { success: false, message: "Product not found" }
❌ Product not found in response
```

---

## 🚀 Next Steps

1. **Check browser console** - Dekho kya error aa raha hai
2. **Test API directly** - Postman mein test karo
3. **Check database** - productId field exist karta hai?
4. **Add backend endpoint** - Agar missing hai to add karo

**Batao console mein kya dikha raha hai!** 🔍
