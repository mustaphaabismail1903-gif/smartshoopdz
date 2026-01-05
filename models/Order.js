const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    products: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            quantity: { type: Number, default: 1 }
        }
    ],
    totalAmount: { type: Number, required: true },
    status: { type: String, default: 'Pending' },
    customerName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    address: { type: String },
    wilaya: { type: String },
    createdAt: { type: Date, default: Date.now }
});

// ⭐ الإصلاح هنا
module.exports = mongoose.models.Order || mongoose.model('Order', OrderSchema);