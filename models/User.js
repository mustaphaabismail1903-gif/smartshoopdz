const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // الأدوار: user (مشتري)، seller (بائع)، admin (مدير)
    role: { type: String, default: 'user', enum: ['user', 'seller', 'admin'] } 
});

// ⭐ الإصلاح هنا: التحقق مما إذا كان النموذج موجوداً قبل إنشائه
module.exports = mongoose.models.User || mongoose.model('User', UserSchema);