const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    wilaya: { type: String, required: true },
    image: { type: String, default: 'default.png' },
    // حقل جديد: معرف البائع
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Product', ProductSchema);



const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// عرض المنتجات + البحث
router.get('/', async (req, res) => {
  try {
    const { wilaya, category, maxPrice } = req.query;
    let filter = {};

    if (wilaya) filter.wilaya = wilaya;
    if (category) filter.category = category;
    if (maxPrice) filter.price = { $lte: Number(maxPrice) };

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// إضافة منتج
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
