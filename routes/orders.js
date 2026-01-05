const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/', orderController.createOrder);

// GET /api/orders/seller/:sellerId -> orders that include at least one product from this seller
router.get('/seller/:sellerId', orderController.getOrdersForSeller);

module.exports = router;