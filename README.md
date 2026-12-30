# Respect Block — Visitor Website

هذه ملفات موقع الزوار المستقل. ارفع **محتويات هذا المجلد** إلى جذر مستودع GitHub، بحيث يظهر مجلد `api` بجانب `index.html` مباشرة.

## ملفات المشروع
- `index.html` واجهة الموقع.
- `style.css` التصميم.
- `app.js` وظائف المتجر التجريبي والتذاكر المحلية وعرض حساب Discord.
- `api/` مسارات تسجيل الدخول والجلسة في Vercel.

## إعداد Vercel
Framework Preset: Other  
Root Directory: `./`

أضف متغيرات البيئة في Vercel:
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI` = رابط الموقع الجديد متبوعاً بـ `/api/callback`
- `SESSION_SECRET` = قيمة عشوائية طويلة وسرية

سجّل نفس Redirect URI حرفياً في Discord Developer Portal.

## تنبيهات مهمة
- لا ترفع الأسرار إلى GitHub ولا ترسلها في المحادثة.
- المتجر والدفع غير مربوطين ببوابة دفع في هذه النسخة.
- التذاكر في هذه النسخة تُحفظ محلياً في متصفح الزائر فقط ولا تصل إلى لوحة الإدارة بعد.
- ربط رتب Discord مؤجل.
