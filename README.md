# Respect Block — Visitor Website

هذه نسخة مستقلة لواجهة الزوار. ملفات تسجيل الدخول موجودة داخل `api/` حتى تعمل مسارات Vercel.

## الملفات
- `index.html`: الصفحة الرئيسية للزوار.
- `style.css`: التصميم.
- `app.js`: جلب اسم وصورة حساب Discord بعد تسجيل الدخول.
- `api/login.js`: بدء تسجيل الدخول.
- `api/callback.js`: استقبال رجوع Discord وإنشاء جلسة.
- `api/me.js`: قراءة بيانات الجلسة.
- `api/logout.js`: تسجيل الخروج.

## إعداد Vercel
اجعل مجلد المشروع هو Root Directory، ثم أضف متغيرات البيئة التالية في إعدادات المشروع:

- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI`
- `SESSION_SECRET`
- `ADMIN_DISCORD_ID` (اختياري حالياً)

قيمة `DISCORD_REDIRECT_URI` يجب أن تكون رابط موقع الزوار نفسه متبوعاً بـ `/api/callback`، ويجب تسجيل الرابط نفسه حرفياً في Discord Developer Portal ضمن OAuth2 Redirects.

بعد إضافة الملفات والمتغيرات، انشر المشروع على Vercel.

**تنبيه:** لا ترفع أسرار Discord أو `SESSION_SECRET` إلى GitHub، ولا تشاركها مع أحد. هذه النسخة تعرض الاسم والصورة فقط؛ جلب رتب Discord مؤجل ولا يتطلبه هذا الإصدار.
