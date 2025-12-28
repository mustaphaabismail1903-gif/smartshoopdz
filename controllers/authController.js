const User = require('../models/User');

exports.register = async (req, res) => {
    try {
        // نستقبل البيانات بما فيها الدور (role)
        const { username, email, password, role } = req.body;
        
        // التحقق من وجود المستخدم مسبقاً
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'هذا البريد الإلكتروني مسجل بالفعل' });
        }

        // إنشاء مستخدم جديد (إذا لم يرسل role، نجعله 'user' افتراضياً)
        const newUser = new User({ 
            username, 
            email, 
            password, 
            role: role || 'user' 
        });

        await newUser.save();
        
        // إرجاع البيانات (بما فيها الـ ID والدور) ليستخدمها الفرونت-إند في التوجيه
        res.status(201).json({ 
            message: 'تم إنشاء الحساب بنجاح', 
            userId: newUser._id,
            username: newUser.username,
            role: newUser.role
        });

    } catch (err) {
        console.error("Register Error:", err);
        res.status(500).json({ error: 'حدث خطأ أثناء التسجيل' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // البحث عن المستخدم
        const user = await User.findOne({ email, password });
        
        if (!user) {
            return res.status(400).json({ error: 'بيانات الدخول خاطئة' });
        }
        
        // إرسال البيانات والـ role للفرونت-إند للتوجيه الصحيح
        res.json({ 
            message: 'تم تسجيل الدخول', 
            userId: user._id, 
            username: user.username,
            role: user.role 
        });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ error: 'حدث خطأ أثناء تسجيل الدخول' });
    }
};