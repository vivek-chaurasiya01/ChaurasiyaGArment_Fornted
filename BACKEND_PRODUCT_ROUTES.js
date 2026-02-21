// ============================================
// 📦 PRODUCT ROUTES - COPY THIS TO YOUR BACKEND
// File: routes/product.js
// ============================================

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// ============================================
// 1️⃣ GET ALL PRODUCTS (with filters & pagination)
// Route: GET /api/product
// ============================================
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

    // Size filter
    if (size) {
      query['variants.sizes.size'] = size;
    }

    // Color filter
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
    else sortOption.createdAt = -1;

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

// ============================================
// 2️⃣ GET PRODUCT BY CUSTOM productId
// Route: GET /api/product/by-productId/:productId
// ⚠️ MUST BE BEFORE /:id ROUTE
// ============================================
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

// ============================================
// 3️⃣ GET PRODUCT BY MongoDB _id
// Route: GET /api/product/:id
// ============================================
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

module.exports = router;


// ============================================
// 📦 PRODUCT MODEL - COPY THIS TO YOUR BACKEND
// File: models/Product.js
// ============================================

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  name: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  },
  discountPrice: { 
    type: Number, 
    default: 0 
  },
  category: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true 
  },
  subCategory: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'SubCategory', 
    required: true 
  },
  brand: { 
    type: String 
  },
  rating: { 
    type: Number, 
    default: 0 
  },
  variants: [{
    color: { type: String },
    images: [{ type: String }],
    sizes: [{
      size: { type: String },
      stock: { type: Number, default: 0 }
    }]
  }]
}, { 
  timestamps: true 
});

// Virtual field: finalPrice
productSchema.virtual('finalPrice').get(function() {
  return this.price - (this.discountPrice || 0);
});

// Virtual field: discountPercentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.discountPrice > 0 && this.price > 0) {
    return Math.round((this.discountPrice / this.price) * 100);
  }
  return 0;
});

// Include virtuals in JSON
productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);


// ============================================
// 🧪 TESTING ENDPOINTS
// ============================================

/*

1. Get All Products:
   GET http://localhost:5000/api/product

2. Get Products with Filters:
   GET http://localhost:5000/api/product?search=nike&minPrice=500&maxPrice=2000&size=M&color=red&minRating=4&sort=price_asc&page=1&limit=12

3. Get Product by productId:
   GET http://localhost:5000/api/product/by-productId/SHoses_mt33

4. Get Product by MongoDB _id:
   GET http://localhost:5000/api/product/6991f33d932489ed188db29e

*/
