const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products?category=&wilaya=&maxPrice=&sellerId=
router.get('/', productController.getProducts);

// POST /api/products  (create new product)
router.post('/', productController.addProduct);

// PUT /api/products/:id  (update product) - expects userId in body or query for ownership check
router.put('/:id', productController.updateProduct);

// DELETE /api/products/:id  (delete product) - expects userId in body or query for ownership check
router.delete('/:id', productController.deleteProduct);

module.exports = router;
