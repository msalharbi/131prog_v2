# تمرين إحماء — المحاضرة 7 (1)

## بطاقة إشعار

> **المحاضرة المرجعية:** CSS_lec 02 (نموذج الصندوق)
> **المدة:** 15 دقيقة
> **المصطلحات:** `padding` = المسافة الداخلية · `border` = الإطار · `margin` = الهامش

تمرين سريع على نموذج الصندوق: سنحوّل فقرة عادية إلى **بطاقة إشعار** أنيقة باستخدام المسافة الداخلية والإطار والهامش فقط.

---

## الملف المبدئي

أنشئ `notice.html` والصق:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>بطاقة إشعار</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <div class="notice">
    <h3>تنبيه</h3>
    <p>سيبدأ التسجيل في الدورة القادمة يوم الأحد. سارع بالحجز.</p>
  </div>

</body>
</html>
```

وأنشئ `style.css` فارغا بجانبه.

---

## المطلوب

نسّق العنصر `.notice` ليصبح بطاقة، بالخصائص التالية:

1. لون خلفية `#eaf4ff`.
2. مسافة داخلية `20px`.
3. إطار يمين فقط (border-right) سميك `6px`، نمط `solid`، لون `#2563d8` — ليظهر كشريط جانبي مميز.
   - (الإطار الكامل: `border`. وجهة واحدة: `border-right` أو `border-left`…)
4. زوايا دائرية `8px`.
5. هامش خارجي `16px`.
6. حد أقصى للعرض `max-width: 400px`.

---

<details>
<summary>تلميح</summary>

- المسافة الداخلية `padding` تبعد النص عن الحواف.
- لإطار جهة واحدة نستخدم `border-right` (أو `border-left`) بدل `border`.
- `max-width` يمنع البطاقة من أن تكون عريضة جدا.
</details>

<details>
<summary>الحل</summary>

```css
.notice {
  background-color: #eaf4ff;
  padding: 20px;
  border-right: 6px solid #2563d8;
  border-radius: 8px;
  margin: 16px;
  max-width: 400px;
}
```
</details>

---

## قائمة تحقق

- [ ] النص لم يعد ملتصقا بالحواف (بفضل `padding`).
- [ ] تظهر البطاقة بشريط جانبي ملوّن (بفضل `border-right`).
- [ ] الزوايا دائرية، وللبطاقة هامش يفصلها عن حافة الصفحة.
- [ ] كل تصريح ينتهي بـ `;`.

**بالتوفيق**
