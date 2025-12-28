const Product = require('../models/Product');

// ==========================================
// 1. جلب المنتجات (للمتجر + لوحة البائع)
// ==========================================
exports.getProducts = async (req, res) => {
    try {
        // تجهيز كائن الفلترة (Query Object)
        let query = {};

        // 1. فلترة حسب الفئة (Category)
        if (req.query.category) {
            query.category = req.query.category;
        }

        // 2. فلترة حسب الولاية (Wilaya)
        if (req.query.wilaya) {
            query.wilaya = req.query.wilaya;
        }

        // 3. فلترة حسب السعر الأقصى (Max Price)
        if (req.query.maxPrice) {
            // $lte تعني: Less Than or Equal (أقل من أو يساوي)
            query.price = { $lte: req.query.maxPrice };
        }

        // 4. ⭐ فلترة حسب البائع (Seller ID)
        // هذا الجزء مهم جداً لصفحة seller-dashboard.html
        if (req.query.sellerId) {
            query.sellerId = req.query.sellerId;
        }

        // البحث في قاعدة البيانات
        const products = await Product.find(query);

        // إرجاع النتيجة
        res.json(products);

    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ error: 'حدث خطأ في جلب المنتجات' });
    }
};

// ==========================================
// 2. إضافة منتج جديد (خاص بالبائعين)
// ==========================================
exports.addProduct = async (req, res) => {
    try {
        // استخراج البيانات من الطلب
        const { name, price, category, wilaya, image, sellerId } = req.body;

        // التحقق من وجود البيانات الأساسية
        if (!name || !price || !category || !wilaya || !sellerId) {
            return res.status(400).json({ error: 'يرجى ملء جميع الحقول المطلوبة (بما في ذلك معرف البائع)' });
        }

        // إنشاء منتج جديد
        const newProduct = new Product({
            name,
            price,
            category,
            wilaya,
            image: image || 'https://placehold.co/400x300?text=No+Image', // صورة افتراضية إذا لم توجد
            sellerId // ⭐ ربط المنتج بالبائع
        });

        // حفظ المنتج في قاعدة البيانات
        await newProduct.save();

        res.status(201).json({ message: 'تم إضافة المنتج بنجاح', product: newProduct });

    } catch (err) {
        console.error('Error adding product:', err);
        res.status(500).json({ error: 'فشل في إضافة المنتج' });
    }
};