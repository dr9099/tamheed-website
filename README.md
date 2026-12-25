# تمهيد — TMHEED AUTO

صفحة هبوط ترحيبية وتسويقية مخصصة لـ **أصحاب مكاتب السفريات — قسم العمرة** لتعريفهم وتحميل تطبيق **تمهيد (TMHEED AUTO)** — *أتمتة قسم العمرة في مكاتب السفريات بلمسة زر* — متوفر لـ **سطح المكتب (Desktop)** و**الأندرويد (Android APK)** مع **دليل تثبيت مبسط لتفادي حظر حماية Google Play**، وبث مباشر للملفات عبر نطاق الموقع (`/download`) دون تحويل المستخدم إلى GitHub، مع **لوحة إحصائيات محمية بكلمة مرور (`/stats`)**.

## التشغيل المحلي

```bash
npm install
npm run dev
```

ثم افتح `http://localhost:3000`.

## متغيرات البيئة (Environment Variables)

انسخ ملف `.env.example` إلى `.env.local` (أو أضف المتغيرات مباشرة في لوحة تحكم Vercel):

| المتغير | الوصف | إلزامي؟ |
| --- | --- | --- |
| `ANDROID_APP_URL` | رابط تحميل ملف APK على GitHub Releases (يُبث عبر `/download`) | لنسخة الأندرويد |
| `ANDROID_APP_FILENAME` | اسم ملف التحميل الظاهر (الافتراضي: `Tamheed.apk`) | لا |
| `DESKTOP_APP_URL` | رابط تحميل تطبيق سطح المكتب (يُبث عبر `/download?platform=desktop`) | لنسخة الكمبيوتر |
| `DESKTOP_APP_FILENAME` | اسم ملف التحميل الظاهر لنسخة الكمبيوتر | لا |
| `GITHUB_TOKEN` | رمز وصول GitHub في حال كانت الإصدارات داخل مستودع خاص (Private) | لا |
| `SITE_URL` | الرابط الأساسي للموقع لتوليد رمز QR (مثال: `https://tmheed.vercel.app`) | لا |
| `STATS_PASSWORD` | كلمة مرور الدخول إلى صفحة الإحصائيات `/stats` | للوحة الإحصائيات |
| `UPSTASH_REDIS_REST_URL` | رابط Upstash Redis REST (يُضاف تلقائياً من Vercel → Storage) | لحفظ العدادات |
| `UPSTASH_REDIS_REST_TOKEN` | رمز Upstash Redis REST (يُضاف تلقائياً من Vercel → Storage) | لحفظ العدادات |
| `SOCIAL_INSTAGRAM_URL` | رابط حساب إنستغرام | لا |
| `SOCIAL_TIKTOK_URL` | رابط حساب تيك توك | لا |
| `SOCIAL_FACEBOOK_URL` | رابط حساب فيسبوك | لا |
| `SOCIAL_YOUTUBE_URL` | رابط قناة يوتيوب | لا |
| `CONTACT_EMAIL` | بريد التواصل في تذييل الصفحة | لا |

> **ملاحظة أمنية:** تُحفظ روابط GitHub على الخادم فقط ولا تظهر في كود الواجهة الأمامية أو روابط المتصفح. (يفضَّل استخدام الأسماء بدون `NEXT_PUBLIC_`.)

## مسار البث المباشر (`/download`)

- `GET /download` (أو `/download?platform=android`) يبث ملف الأندرويد (`application/vnd.android.package-archive`) مباشرة عبر نطاق الموقع مع دعم `Range` (`206 Partial Content`) لاستكمال التحميل، دون إعادة توجيه إلى GitHub.
- `GET /download?platform=desktop` يبث ملف سطح المكتب مباشرة عبر نطاق الموقع بنفس الآلية.
- `HEAD /download` يعيد ترويسات الملف (`Content-Length`، `Accept-Ranges`، `ETag`، إلخ) دون تحميل المحتوى ودون زيادة العداد.
- في حال عدم ضبط الرابط يعيد `503`، وفي حال عدم وجود الملف يعيد `404`، وفي حال فشل الاتصال بالمصدر يعيد `502` أو `504`.

## صفحة الإحصائيات (`/stats`)

1. من لوحة **Vercel** افتح مشروعك ← **Storage** ← **Create Database** ← اختر **Upstash Redis** (الخطة المجانية) ← **Connect**.
2. من **Settings** ← **Environment Variables** أضف `STATS_PASSWORD` بكلمة مرور خاصة بك ثم اضغط **Redeploy**.
3. افتح `https://tmheed.vercel.app/stats` لمتابعة **عدد الزوار** و**تحميلات الأندرويد** و**تحميلات الديسكتوب** (الإجمالي + اليوم + آخر 7 أيام).
