# ⚡ دليل النشر السريع

## 🚀 3 خطوات فقط!

---

## 1️⃣ رفع على GitHub

افتح PowerShell في مجلد المشروع واكتب:

```powershell
git init
git add .
git commit -m "Hotel AZ - Initial Release"
git remote add origin https://github.com/YOUR_USERNAME/hotel-az.git
git branch -M main
git push -u origin main
```

**استبدل `YOUR_USERNAME` باسم المستخدم الخاص بك على GitHub!**

---

## 2️⃣ النشر على Netlify

1. اذهب إلى: https://netlify.com
2. انقر **"Sign up with GitHub"**
3. انقر **"Add new site"** → **"Import an existing project"**
4. اختر **"Deploy with GitHub"**
5. اختر repository **"hotel-az"**
6. إعدادات البناء:
   ```
   Build command: npm run build
   Publish directory: dist
   ```
7. انقر **"Deploy site"**

**انتظر 2-3 دقائق... ✅ جاهز!**

---

## 3️⃣ شارك الرابط!

```
https://your-site-name.netlify.app
```

---

## 🎉 تم!

موقعك الآن على الإنترنت! 🌐

---

## 🔄 للتحديث لاحقاً:

```powershell
git add .
git commit -m "وصف التحديث"
git push
```

**الموقع سيتحدث تلقائياً!** ✅

---

## 💡 نصيحة

احفظ رابط موقعك:
```
https://your-site-name.netlify.app
```

وشاركه مع الجميع! 🎊
