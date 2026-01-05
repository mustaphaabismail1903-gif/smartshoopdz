const Order = require('../models/Order');

const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');

exports.createOrder = async (req, res) => {
    try {
        console.log(req.body); // ⭐ مهم جدًا

        const { userId, products, totalAmount, customerName, phoneNumber, address, wilaya } = req.body;

        // تحقق من البيانات
        if (!products || products.length === 0 || !totalAmount || !customerName || !phoneNumber) {
            return res.status(400).json({ error: 'بيانات الطلب ناقصة' });
        }

        const newOrder = new Order({
            userId,
            products,
            totalAmount,
            customerName,
            phoneNumber,
            address,
            wilaya
        });

        await newOrder.save();

        res.status(201).json({
            message: 'تم استلام الطلب بنجاح!',
            orderId: newOrder._id
        });

    } catch (err) {
        console.error('❌ Order Error:', err);
        res.status(500).json({ error: err.message });
    }
};

// ==========================================
// جلب الطلبات المتعلقة ببائع محدد
// نُرجع عناصر الطلب التي تخص هذا البائع (flattened)
// ==========================================
exports.getOrdersForSeller = async (req, res) => {
    try {
        const sellerId = req.params.sellerId;
        if (!sellerId) return res.status(400).json({ error: 'sellerId مطلوب' });

        // Manually cast the string sellerId to ObjectId
        const sellerObjectId = new mongoose.Types.ObjectId(sellerId);

        // تجمّع: فك المصفوفة، ربط المنتج، ثم اختيار العناصر التي يملكها البائع
        const items = await Order.aggregate([
            { $unwind: '$products' },
            { $lookup: { from: 'products', localField: 'products.productId', foreignField: '_id', as: 'product' } },
            { $unwind: '$product' },
            { $match: { 'product.sellerId': sellerObjectId } },
            { $project: {
                customerName: 1,
                phoneNumber: 1,
                wilaya: 1,
                address: 1,
                productName: '$product.name',
                quantity: '$products.quantity',
                price: '$product.price',
                totalPrice: { $multiply: ['$products.quantity', '$product.price'] },
                status: 1,
                createdAt: 1
            } },
            { $sort: { createdAt: -1 } }
        ]);

        res.json(items);

    } catch (err) {
        console.error('Error fetching seller orders:', err);
        res.status(500).json({ error: 'فشل في جلب طلبات البائع' });
    }
};
