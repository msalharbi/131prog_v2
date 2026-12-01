# تمرين إحماء — المحاضرة 7 (2)

## شريط الوسوم (inline-block)

> **المحاضرة المرجعية:** CSS_lec 02 (طريقة العرض والمسافات)
> **المدة:** 15 دقيقة
> **المصطلحات:** `padding` = المسافة الداخلية · `border` = الإطار · `margin` = الهامش

تمرين على الفرق بين `inline` و `block` و `inline-block`: سنصنع مجموعة **وسوم (tags)** تصطف في سطر واحد ولكل منها شكل بطاقة صغيرة.

---

## الملف المبدئي

أنشئ `tags.html` والصق:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>شريط الوسوم</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <h3>المهارات</h3>
  <span class="tag">HTML</span>
  <span class="tag">CSS</span>
  <span class="tag">JavaScript</span>
  <span class="tag">تصميم</span>

</body>
</html>
```

وأنشئ `style.css` فارغا بجانبه.

---

## المطلوب

1. جرب أولا إعطاء `.tag` عرضا `width: 90px` فقط. **لاحظ:** هل تغيّر العرض؟ (العنصر `<span>` من نوع `inline`.)
2. الآن أضف `display: inline-block;` ولاحظ الفرق.
3. أكمل تنسيق `.tag` كبطاقة صغيرة:
   - عرض `90px`.
   - مسافة داخلية `8px`.
   - هامش `4px`.
   - لون خلفية `#e0e7ff`.
   - إطار `1px solid #818cf8`.
   - زوايا دائرية `20px`.
   - توسيط النص.

---

<details>
<summary>تلميح</summary>

- `<span>` عنصر `inline` بطبيعته، فيتجاهل `width` و `height`.
- `display: inline-block` يجعله يبقى في السطر **ويقبل** الأبعاد والمسافات.
</details>

<details>
<summary>الحل</summary>

```css
.tag {
  display: inline-block;
  width: 90px;
  padding: 8px;
  margin: 4px;
  background-color: #e0e7ff;
  border: 1px solid #818cf8;
  border-radius: 20px;
  text-align: center;
}
```
</details>

---

## سؤال تفكير

لو غيّرت `display` إلى `block` بدل `inline-block`، كيف ستظهر الوسوم؟ ولماذا؟

<details>
<summary>الإجابة</summary>

ستظهر كل وسم في **سطر مستقل**، لأن `block` يبدأ سطرا جديدا ويأخذ كامل العرض المتاح.
</details>

---

## قائمة تحقق

- [ ] فهمت لماذا تجاهل `<span>` قيمة `width` قبل `inline-block`.
- [ ] الوسوم تصطف في سطر واحد ولها عرض ومسافات واضحة.
- [ ] لكل وسم خلفية وإطار وزوايا دائرية.

**بالتوفيق**
