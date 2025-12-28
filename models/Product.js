const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    wilaya: { type: String, required: true },
    image: { type: String, default: 'https://via.placeholder.com/300' },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // ربط البائع
});

// التعديل هنا 👇
// نقول له: إذا كان المودل موجوداً استخدمه، وإلا قم بإنشائه من جديد
module.exports = mongoose.models.Product || mongoose.model('Product', ProductSchema);
