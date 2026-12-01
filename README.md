# صفحة تنزيل تطبيق عيادة السند (للمراجعين فقط)

صفحة ويب ثابتة (Static HTML/CSS/JS) جاهزة للنشر المباشر على **GitHub Pages** أو **Cloudflare Pages** أو **Netlify** مع تحميل ملف APK عبر **GitHub Releases**.

---

## 1. إنشاء المستودع ورفع ملف التطبيق على GitHub Releases
1. أنشئ مستودعاً (Repository) عاماً على حسابك في GitHub بالاسم:
   ```text
   sanadsantementale-dotcom.github.io
   ```
   *(ميزة هذا الاسم أنه يتيح لك نشر صفحة الهبوط مجاناً على الرابط `https://sanadsantementale-dotcom.github.io` واستضافة الـ APK في نفس المستودع).*
2. ارفع محتويات مجلد `landing-patient` إلى المستودع، ثم من **Settings ← Pages** اختر الفرع `main` (المجلد `/ (root)`) واضغط **Save**.
3. من تبويب **Releases** ← اختر **Create a new release** (أو **Draft a new release**).
4. أنشئ Tag للإصدار (مثلاً `v1.0`).
5. أرفق ملف التطبيق بعد تسميته:
   ```text
   sanad-patient.apk
   ```
6. اضغط **Publish release**.

## 2. رابط التنزيل المُعد تلقائياً في `script.js`
تم ضبط `githubRepo` مسبقاً في `script.js` على:
```js
githubRepo: "sanadsantementale-dotcom/sanadsantementale-dotcom.github.io",
```
وبالتالي سيعمل زر التنزيل مباشرة عبر الرابط الدائم:
```text
https://github.com/sanadsantementale-dotcom/sanadsantementale-dotcom.github.io/releases/latest/download/sanad-patient.apk
```
*(وإذا أنشأت مستودعاً باسم مختلف، غيّر الاسم بعد `/` في `githubRepo` داخل `script.js` فقط.)*

> **ميزة رابط `latest/download`:** عند إصدار نسخة جديدة مستقبلاً (`v1.1` مثلاً) بنفس اسم الملف `sanad-patient.apk`، سيتحدث رابط التنزيل في الصفحة تلقائياً دون أي تعديل في الكود.

## 3. فيديو الشرح
- الفيديو مضبوط ويعمل تلقائياً من المسار `assets/tutorial.mp4`.
- إذا رغبت لاحقاً في استبداله برابط يوتيوب، ضع الرابط داخل `video.youtubeUrl` في `script.js`.

## 4. رقم دعم واتساب (اختياري)
في أعلى `script.js` اكتب رقم العيادة داخل `supportPhone` (بصيغة دولية مثل `"213555000000"`) ليظهر زر *"تواصل مع الدعم عبر واتساب"* تلقائياً.
