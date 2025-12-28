const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

exports.getStats = async (req, res) => {
    try {
        // حساب الأعداد
        const usersCount = await User.countDocuments({ role: 'user' });
        const sellersCount = await User.countDocuments({ role: 'seller' });
        const productsCount = await Product.countDocuments();
        const ordersCount = await Order.countDocuments();

        // حساب إجمالي الأرباح (مجموع الطلبات)
        const orders = await Order.find();
        const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

        res.json({
            users: usersCount,
            sellers: sellersCount,
            products: productsCount,
            orders: ordersCount,
            revenue: totalRevenue
        });
    } catch (err) {
        res.status(500).json({ error: 'خطأ في جلب الإحصائيات' });
    }
};