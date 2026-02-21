# 🚀 Backend Routes Implementation Guide

## ✅ Required GET APIs for Products

### 1️⃣ Get All Products (with filters)
```javascript
// Route: GET /api/product
router.get('/', async (req, res) => {
  try {
    const {
      search,
      minPrice,
      maxPrice,
      size,
      color,
      minRating,
      sort,
      page = 1,
      limit = 12,
      category,
      subCategory
    } = req.query;

    let query = {};

    // Search filter
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ];
    }

    // Price filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Category filter
    if (category) query.category = category;
    if (subCategory) query.subCategory = subCategory;

    // Size filter (check in variants)
    if (size) {
      query['variants.sizes.size'] = size;
    }

    // Color filter (check in variants)
    if (color) {
      query['variants.color'] = { $regex: color, $options: 'i' };
    }

    // Rating filter
    if (minRating) {
      query.rating = { $gte: Number(minRating) };
    }

    // Sorting
    let sortOption = {};
    if (sort === 'price_asc') sortOption.price = 1;
    else if (sort === 'price_desc') sortOption.price = -1;
    else if (sort === 'rating') sortOption.rating = -1;
    else sortOption.createdAt = -1; // Default: newest first

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);
    const totalProducts = await Product.countDocuments(query);
    const totalPages = Math.ceil(totalProducts / Number(limit));

    const products = await Product.find(query)
      .populate('category', 'name')
      .populate('subCategory', 'name')
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      totalProducts,
      currentPage: Number(page),
      totalPages,
      data: products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

---

### 2️⃣ Get Product by Custom productId ⚠️ CRITICAL
```javascript
// Route: GET /api/product/by-productId/:productId
// ⚠️ MUST be placed BEFORE /:id route to avoid conflicts

router.get('/by-productId/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    
    const product = await Product.findOne({ productId })
      .populate('category', 'name')
      .populate('subCategory', 'name');
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

---

### 3️⃣ Get Product by MongoDB _id
```javascript
// Route: GET /api/product/:id

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id)
      .populate('category', 'name')
      .populate('subCategory', 'name');
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Product not found' 
      });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

---

### 4️⃣ Get All Categories
```javascript
// Route: GET /api/category

router.get('/', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

---

### 5️⃣ Get All SubCategories
```javascript
// Route: GET /api/subcategory

router.get('/', async (req, res) => {
  try {
    const subcategories = await SubCategory.find()
      .populate('category', 'name')
      .sort({ name: 1 });
    res.json({ success: true, data: subcategories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
```

---

## 📋 Product Schema (MongoDB Model)

```javascript
const productSchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number, default: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  subCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCategory', required: true },
  brand: { type: String },
  rating: { type: Number, default: 0 },
  variants: [{
    color: { type: String },
    images: [{ type: String }],
    sizes: [{
      size: { type: String },
      stock: { type: Number, default: 0 }
    }]
  }]
}, { timestamps: true });

// Virtual fields for frontend
productSchema.virtual('finalPrice').get(function() {
  return this.price - (this.discountPrice || 0);
});

productSchema.virtual('discountPercentage').get(function() {
  if (this.discountPrice > 0) {
    return Math.round((this.discountPrice / this.price) * 100);
  }
  return 0;
});

productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });
```

---

## 🔥 Route Order (IMPORTANT!)

```javascript
// routes/product.js

// ✅ Specific routes FIRST
router.get('/by-productId/:productId', getProductByProductId);

// ✅ Generic routes LAST
router.get('/:id', getProductById);
router.get('/', getAllProducts);
```

---

## 🧪 Testing with Postman

### Test 1: Get All Products
```
GET http://localhost:5000/api/product
```

### Test 2: Get Products with Filters
```
GET http://localhost:5000/api/product?search=shirt&minPrice=500&maxPrice=2000&size=M&sort=price_asc
```

### Test 3: Get Product by productId
```
GET http://localhost:5000/api/product/by-productId/SHoses_mt33
```

### Test 4: Get Product by MongoDB _id
```
GET http://localhost:5000/api/product/6991f33d932489ed188db29e
```

---

## ✅ Expected Response Format

```json
{
  "success": true,
  "totalProducts": 7,
  "currentPage": 1,
  "totalPages": 1,
  "data": [
    {
      "_id": "6991f33d932489ed188db29e",
      "productId": "SHoses_mt33",
      "name": "Nike shoes",
      "description": "Premium quality shoes",
      "price": 1000,
      "discountPrice": 100,
      "finalPrice": 900,
      "discountPercentage": 10,
      "category": {
        "_id": "6990df30e71c8c0f3842c88c",
        "name": "Men"
      },
      "subCategory": {
        "_id": "6990df42e71c8c0f3842c894",
        "name": "Shirt"
      },
      "brand": "Nike",
      "rating": 4.5,
      "variants": [
        {
          "color": "red",
          "images": [
            "https://res.cloudinary.com/..."
          ],
          "sizes": [
            { "size": "S", "stock": 10 },
            { "size": "M", "stock": 20 }
          ]
        }
      ]
    }
  ]
}
```

---

## 🎯 Frontend Integration Status

✅ **Products.jsx** - Fetches all products with filters  
✅ **ShopCategory.jsx** - Fetches products by subcategory  
✅ **ProductDetail.jsx** - Fetches single product by productId or _id  
✅ **ProductCard.jsx** - Displays product with images from variants  
✅ **ShopMegaMenu.jsx** - Fetches categories and subcategories  

---

## 🚨 Common Issues & Solutions

### Issue 1: Product not found by productId
**Solution:** Make sure `/by-productId/:productId` route is BEFORE `/:id` route

### Issue 2: Images not showing
**Solution:** Images are inside `variants[].images[]` array, not directly on product

### Issue 3: Filters not working
**Solution:** Check query parameter names match exactly (case-sensitive)

### Issue 4: Discount not calculating
**Solution:** Use virtual fields `finalPrice` and `discountPercentage` in schema

---

## 📦 Complete Backend File Structure

```
backend/
├── models/
│   ├── Product.js
│   ├── Category.js
│   ├── SubCategory.js
│   └── Admin.js
├── routes/
│   ├── product.js
│   ├── category.js
│   ├── subcategory.js
│   └── admin.js
├── middleware/
│   └── auth.js
├── uploads/
└── server.js
```

---

## 🎉 Summary

Your frontend is **100% ready** and properly integrated with the backend response structure!

**What's working:**
- ✅ Product listing with filters
- ✅ Category/SubCategory navigation
- ✅ Product detail page
- ✅ Image carousel from variants
- ✅ Price calculations with discounts

**Backend requirement:**
- ⚠️ Add `/api/product/by-productId/:productId` route
- ✅ All other routes are already working

---

**Next Steps:**
1. Add the `by-productId` route to your backend
2. Restart backend server
3. Test in browser: `http://localhost:3000/shop/men/shirt/SHoses_mt33`
4. Enjoy! 🚀
