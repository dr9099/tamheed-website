# تمهيد — TMHEED AUTO

صفحة هبوط ترحيبية وتسويقية مخصصة لـ **أصحاب مكاتب السفريات — قسم العمرة** لتعريفهم وتحميل تطبيق **تمهيد (TMHEED AUTO)** — *أتمتة قسم العمرة في مكاتب السفريات بلمسة زر* — متوفر لـ **سطح المكتب (Desktop)** و**الأندرويد (Android APK)** مع **دليل تثبيت مبسط لتفادي حظر حماية Google Play**، وروابط تحميل تُضبط عبر متغيرات البيئة دون الحاجة لإعادة تعديل الكود.

## التشغيل المحلي

```bash
npm install
npm run dev
```

ثم افتح `http://localhost:3000`.

## متغيرات البيئة (Environment Variables)

انسخ ملف `.env.example` إلى `.env.local` (أو أضف المتغيرات مباشرة في لوحة تحكم الاستضافة مثل Vercel / Railway / Netlify):

| المتغير | الوصف | إلزامي؟ |
| --- | --- | --- |
| `DESKTOP_APP_URL` | رابط تحميل تطبيق سطح المكتب (Desktop) | لنسخة الكمبيوتر |
| `ANDROID_APP_URL` | رابط تحميل تطبيق الأندرويد المباشر (Android APK) | لنسخة الأندرويد |
| `SITE_URL` | الرابط الأساسي للموقع لتوليد رمز QR للأندرويد (مثال: `https://tmheed.auto`) | لا |
| `SOCIAL_INSTAGRAM_URL` | رابط حساب إنستغرام | لا |
| `SOCIAL_TIKTOK_URL` | رابط حساب تيك توك | لا |
| `SOCIAL_FACEBOOK_URL` | رابط حساب فيسبوك | لا |
| `SOCIAL_YOUTUBE_URL` | رابط قناة يوتيوب | لا |
| `CONTACT_EMAIL` | بريد التواصل في تذييل الصفحة | لا |

> **ملاحظة:** يدعم التطبيق أيضاً الأسماء المسبوقة بـ `NEXT_PUBLIC_` (مثل `NEXT_PUBLIC_DESKTOP_APP_URL` و `NEXT_PUBLIC_ANDROID_APP_URL`) وتُقرأ ديناميكياً في وقت التشغيل (`force-dynamic`).

## مسار التحميل الذكي (`/download`)

- `?platform=android` يوجّه تلقائياً (`302`) إلى `ANDROID_APP_URL` (وهو الرابط المستخدم داخل رمز QR).
- `?platform=desktop` يوجّه تلقائياً (`302`) إلى `DESKTOP_APP_URL`.
- بدون معامل `platform`: أجهزة **Android** تُوجّه إلى `ANDROID_APP_URL`، وأجهزة سطح المكتب (**Windows / macOS / Linux**) تُوجّه إلى `DESKTOP_APP_URL`، وفي حال عدم ضبط الرابط يتم التوجيه إلى `/#download`.
