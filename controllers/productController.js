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

        // 1.5. فلترة حسب اسم المنتج (Name)
        if (req.query.name) {
            query.name = { $regex: req.query.name, $options: 'i' };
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
        const { name, price, category, wilaya, image } = req.body;

        // دعم عدة مفاتيح محتملة لمعرّف البائع (توافق مع frontend المختلف)
        const sellerId = req.body.sellerId || req.body.userId || req.body.user_id || req.body.seller_id || req.body.userid;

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

// ==========================================
// 3. تحديث منتج (يجب أن يكون الطلب من نفس البائع)
// ==========================================
exports.updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const userId = req.body.userId || req.query.userId;

        if (!userId) return res.status(400).json({ error: 'معرف المستخدم مطلوب للتحقق' });

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ error: 'المنتج غير موجود' });

        // تحقق أن المستخدم المرسل هو صاحب المنتج
        if (product.sellerId && product.sellerId.toString() !== userId) {
            return res.status(403).json({ error: 'ليس لديك صلاحية تعديل هذا المنتج' });
        }

        // تحديث الحقول المتاحة
        const { name, price, category, wilaya, image } = req.body;
        if (name !== undefined) product.name = name;
        if (price !== undefined) product.price = price;
        if (category !== undefined) product.category = category;
        if (wilaya !== undefined) product.wilaya = wilaya;
        if (image !== undefined) product.image = image;

        await product.save();

        res.json({ message: 'تم تحديث المنتج', product });

    } catch (err) {
        console.error('Error updating product:', err);
        res.status(500).json({ error: 'فشل في تحديث المنتج' });
    }
};

// ==========================================
// 4. حذف منتج (يجب أن يكون الطلب من نفس البائع)
// ==========================================
exports.deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const userId = req.body.userId || req.query.userId;

        if (!userId) return res.status(400).json({ error: 'معرف المستخدم مطلوب للتحقق' });

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ error: 'المنتج غير موجود' });

        if (product.sellerId && product.sellerId.toString() !== userId) {
            return res.status(403).json({ error: 'ليس لديك صلاحية حذف هذا المنتج' });
        }

        await Product.findByIdAndDelete(productId);

        res.json({ message: 'تم حذف المنتج بنجاح' });

    } catch (err) {
        console.error('Error deleting product:', err);
        res.status(500).json({ error: 'فشل في حذف المنتج' });
    }
};
