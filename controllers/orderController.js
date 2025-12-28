const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
    try {
        console.log(req.body); // ⭐ مهم جدًا

        const { userId, products, totalAmount } = req.body;

        // تحقق من البيانات
        if (!userId || !products || products.length === 0 || !totalAmount) {
            return res.status(400).json({ error: 'بيانات الطلب ناقصة' });
        }

        const newOrder = new Order({
            userId,
            products,
            totalAmount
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
