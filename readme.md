# معرض أعمال احترافي

هذا المشروع عبارة عن موقع ويب احترافي لعرض الأعمال والمهارات والشهادات، مصمم خصيصًا ليكون مناسبًا للإضافة إلى السيرة الذاتية وحساب LinkedIn.

## المميزات

- تصميم متجاوب يعمل على جميع أحجام الشاشات (الهواتف، الأجهزة اللوحية، أجهزة الكمبيوتر)
- قسم للمعلومات الشخصية والنبذة التعريفية
- عرض المهارات التقنية بطريقة جذابة
- معرض للشهادات والدورات التدريبية
- قسم لعرض المشاريع السابقة مع وصف وروابط
- نموذج اتصال للزوار
- تأثيرات حركية وانتقالات سلسة
- تصميم عصري وجذاب

## كيفية الاستخدام

1. افتح ملف `index.html` في متصفح الويب لعرض الموقع.
2. قم بتخصيص المحتوى حسب احتياجاتك عن طريق تعديل ملف `index.html`.
3. يمكنك تعديل الألوان والتنسيقات من خلال ملف `styles.css`.
4. يمكنك إضافة المزيد من التفاعلات والوظائف من خلال ملف `script.js`.

## تخصيص الموقع

### تغيير المعلومات الشخصية

قم بتعديل القسم التالي في ملف `index.html`:

```html
<div class="header-text">
    <h1>أحمد سامح</h1>
    <p class="tagline">مطور برمجيات | محلل بيانات</p>
    <div class="social-links">
        <a href="https://www.linkedin.com/in/your-linkedin" target="_blank"><i class="fab fa-linkedin"></i></a>
        <a href="https://github.com/your-github" target="_blank"><i class="fab fa-github"></i></a>
        <a href="mailto:your-email@example.com"><i class="fas fa-envelope"></i></a>
    </div>
</div>
```

### إضافة أو تعديل المهارات

قم بتعديل قسم المهارات في ملف `index.html`:

```html
<div class="skill-item">
    <img src="path-to-skill-image.png" alt="اسم المهارة">
    <h4>اسم المهارة</h4>
</div>
```

### إضافة أو تعديل الشهادات

قم بتعديل قسم الشهادات في ملف `index.html`:

```html
<div class="certificate-item">
    <img src="path-to-certificate-image.jpg" alt="اسم الشهادة">
    <h4>اسم الشهادة</h4>
</div>
```

### إضافة أو تعديل المشاريع

قم بتعديل قسم المشاريع في ملف `index.html`:

```html
<div class="project-item">
    <div class="project-image">
        <img src="path-to-project-image.jpg" alt="اسم المشروع">
    </div>
    <div class="project-info">
        <h3>اسم المشروع</h3>
        <p>وصف المشروع</p>
        <div class="project-links">
            <a href="#" class="btn">عرض المشروع</a>
            <a href="#" class="btn">كود المصدر</a>
        </div>
    </div>
</div>
```

### تغيير معلومات الاتصال

قم بتعديل قسم الاتصال في ملف `index.html`:

```html
<div class="contact-info">
    <div class="contact-item">
        <i class="fas fa-envelope"></i>
        <p>your-email@example.com</p>
    </div>
    <div class="contact-item">
        <i class="fas fa-phone"></i>
        <p>+20 123 456 7890</p>
    </div>
    <div class="contact-item">
        <i class="fas fa-map-marker-alt"></i>
        <p>القاهرة، مصر</p>
    </div>
</div>
```

### تغيير الألوان

يمكنك تغيير الألوان الرئيسية للموقع من خلال تعديل المتغيرات في بداية ملف `styles.css`:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --accent-color: #e74c3c;
    --light-color: #ecf0f1;
    --dark-color: #2c3e50;
    --text-color: #333;
    --border-radius: 8px;
    --box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    --transition: all 0.3s ease;
}
```

## نشر الموقع

يمكنك نشر هذا الموقع على منصات استضافة المواقع المجانية مثل:

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

ببساطة قم برفع جميع الملفات (HTML, CSS, JavaScript والصور) إلى المنصة التي تختارها واتبع تعليمات النشر الخاصة بها.

## تحسين الموقع لمحركات البحث (SEO)

لتحسين ظهور موقعك في نتائج البحث، يمكنك إضافة العلامات التالية في قسم `<head>` من ملف `index.html`:

```html
<meta name="description" content="معرض أعمال [اسمك] - مطور برمجيات ومحلل بيانات">
<meta name="keywords" content="معرض أعمال، مطور، برمجيات، تطوير الويب، [اسمك]">
<meta name="author" content="[اسمك]">
<meta property="og:title" content="معرض أعمال [اسمك]">
<meta property="og:description" content="معرض أعمال [اسمك] - مطور برمجيات ومحلل بيانات">
<meta property="og:image" content="[رابط صورتك الشخصية]">
<meta property="og:url" content="[رابط موقعك]">
```

## الترخيص

هذا المشروع متاح للاستخدام الشخصي والتجاري. يمكنك تعديله وتوزيعه بحرية.

---

تم إنشاء هذا الموقع بواسطة [اسمك] © 2023