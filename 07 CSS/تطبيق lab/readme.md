# المعمل العملي — المحاضرة 7

## صندوق العنصر: المسافات والإطارات والتخطيط

> **المقرر:** مبادئ برمجة صفحات الويب
> **المحاضرة المرجعية:** CSS_lec 02
> **المدة المقترحة:** 100 دقيقة
> **الأدوات:** محرر أكواد (VS Code) + متصفح ويب

> **ملاحظة:** نستخدم في هذا المعمل ما درسناه في المحاضرة فقط: نموذج الصندوق (المسافة الداخلية `padding`، الإطار `border`، الهامش `margin`)، والأحجام (`width` و `max-width`)، وطريقة العرض (`display`: `block` / `inline` / `inline-block`).
> لن نستخدم `flex` و `grid` و `position` و `float` — فهذه مواضيع لاحقة.

> **المصطلحات في هذا المعمل:** `padding` = المسافة الداخلية · `border` = الإطار · `margin` = الهامش (المسافة الخارجية).

---

## أهداف المعمل

بنهاية هذا المعمل يكون المتدرب قد طبق عمليا المهارات التالية:

1. فهم نموذج الصندوق: المحتوى، المسافة الداخلية، الإطار، الهامش.
2. استخدام `padding` للتحكم في المسافة الداخلية (قيمة واحدة أو جهات محددة).
3. رسم الإطارات بـ `border` وتدوير الزوايا بـ `border-radius`.
4. التحكم في التباعد بين العناصر بـ `margin`، وتوسيط صندوق بـ `margin: auto`.
5. التمييز بين `block` و `inline`، واستخدام `inline-block`.
6. تحديد الأحجام المتجاوبة بـ `width` و `max-width`.

---

## التهيئة (قبل البدء)

سنكمل تطوير صفحة **«مقهى الكلية»**. محتوى HTML جاهز، وملف تنسيق مبدئي جاهز، وعملك هو إضافة المسافات والإطارات والتخطيط.

1. أنشئ مجلدا باسم `cafe-box`.
2. بداخله أنشئ ملفا باسم `index.html` والصق فيه:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>مقهى الكلية</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header>
    <h1 id="site-title">مقهى الكلية</h1>
    <p class="slogan">قهوتك المفضلة بين المحاضرات</p>
  </header>

  <main>
    <h2>قائمة المشروبات</h2>

    <div class="item">
      <h3>قهوة عربية</h3>
      <p class="desc">قهوة بالهيل والزعفران</p>
      <p class="price">5 ريال</p>
    </div>

    <div class="item">
      <h3>شاي</h3>
      <p class="desc">شاي أحمر بالنعناع</p>
      <p class="price">3 ريال</p>
    </div>

    <div class="item">
      <h3>عصير برتقال</h3>
      <p class="desc">عصير طازج</p>
      <p class="price">8 ريال</p>
    </div>

    <div id="offer">
      <h2>عرض اليوم</h2>
      <p>كوبان من القهوة العربية بسعر 8 ريال</p>
    </div>

    <p>
      <a class="btn" href="#">اطلب الآن</a>
      <a class="btn" href="#">عروضنا</a>
      <a class="btn" href="#">تواصل معنا</a>
    </p>
  </main>

  <footer>
    <p>ساعات العمل: من 7 صباحا إلى 2 ظهرا</p>
  </footer>

</body>
</html>
```

3. أنشئ بجانبه ملفا باسم `style.css` والصق فيه التنسيق المبدئي (من نتيجة المعمل السابق):

```css
* {
  font-family: Tahoma, sans-serif;
}

body {
  background-color: #fdf6ec;
}

header {
  background-color: rgb(111, 78, 55);
  text-align: center;
}

#site-title {
  color: white;
  font-size: 40px;
}

.slogan {
  color: white;
}

h2 {
  color: darkgreen;
}

h3 {
  font-size: 22px;
}

.desc {
  color: gray;
}

.price {
  color: #c0392b;
  font-weight: bold;
}

#offer {
  background-color: lightyellow;
}

footer {
  background-color: #333333;
  color: white;
  text-align: center;
}
```

4. افتح `index.html` في المتصفح. لاحظ أن العناصر **متلاصقة ومزدحمة** — لا توجد مسافات. سنصلح ذلك.

> بعد كل تعديل: احفظ (`Ctrl+S`) ثم **حدث المتصفح** (`F5`).

---

# التمرين 1 — نرى الصناديق — 10 دقائق

لنفهم أن كل عنصر صندوق، سنرسم إطارا مؤقتا حول **كل** العناصر.

**المطلوب:** أضف في **بداية** `style.css` قاعدة تضع إطارا رفيعا أحمر حول كل عنصر.

<details>
<summary>تلميح</summary>

استخدم المحدد العام `*` مع الخاصية `border`.
</details>

<details>
<summary>الحل</summary>

```css
* {
  font-family: Tahoma, sans-serif;
  border: 1px solid red;
}
```
</details>

> لاحظ: كل عنوان وكل فقرة وكل `div` محاط بصندوق. **بعد الملاحظة احذف `border: 1px solid red;`** من المحدد العام قبل المتابعة.

---

# التمرين 2 — المسافة الداخلية (padding) — 15 دقيقة

المحتوى ملتصق بحواف الأقسام. سنبعده عن الحواف.

**المطلوب:**
1. أعط العنصر `header` مسافة داخلية مقدارها `30px`.
2. أعط كل بطاقة `.item` مسافة داخلية مقدارها `16px`.
3. أعط صندوق العرض `#offer` مسافة داخلية مقدارها `20px`.

<details>
<summary>تلميح</summary>

قيمة واحدة في `padding` تطبق على الجهات الأربع. لا تنس الوحدة `px`.
</details>

<details>
<summary>الحل</summary>

```css
header {
  background-color: rgb(111, 78, 55);
  text-align: center;
  padding: 30px;
}

.item {
  padding: 16px;
}

#offer {
  background-color: lightyellow;
  padding: 20px;
}
```
</details>

> **سؤال تفكير:** لماذا أخذت المسافة الداخلية للعنصر `#offer` لون الخلفية الأصفر نفسه؟

---

# التمرين 3 — الإطار والزوايا الدائرية — 15 دقيقة

**المطلوب:**
1. أعط كل بطاقة `.item` إطارا: سمك `1px`، نمط `solid`، لون `#ddd`.
2. أعط صندوق العرض `#offer` إطارا: سمك `2px`، نمط `dashed`، لون `#c0392b`.
3. اجعل زوايا البطاقات `.item` وصندوق العرض `#offer` دائرية بمقدار `10px`.

<details>
<summary>تلميح</summary>

الإطار يحتاج ثلاث قيم: `border: السمك النمط اللون;`. والزوايا الدائرية بـ `border-radius`.
</details>

<details>
<summary>الحل</summary>

```css
.item {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

#offer {
  background-color: lightyellow;
  padding: 20px;
  border: 2px dashed #c0392b;
  border-radius: 10px;
}
```
</details>

---

# التمرين 4 — الهامش (margin) — 15 دقيقة

البطاقات ما زالت متلاصقة ببعضها. سنباعد بينها.

**المطلوب:**
1. أعط كل بطاقة `.item` هامشا مقداره `12px` (ليفصلها عما حولها).
2. أعط صندوق العرض `#offer` هامشا مقداره `20px`.

<details>
<summary>تلميح</summary>

الهامش `margin` هو الفراغ **خارج** الصندوق، بعكس المسافة الداخلية التي **داخله**.
</details>

<details>
<summary>الحل</summary>

```css
.item {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
  margin: 12px;
}

#offer {
  background-color: lightyellow;
  padding: 20px;
  border: 2px dashed #c0392b;
  border-radius: 10px;
  margin: 20px;
}
```
</details>

> **سؤال تفكير:** ما الفرق بين زيادة `padding` وزيادة `margin` لبطاقة؟

---

# التمرين 5 — التوسيط بـ margin: auto — 10 دقائق

**المطلوب:** اجعل صندوق العرض `#offer` بعرض `400px` وموسطا أفقيا في الصفحة.

<details>
<summary>تلميح</summary>

التوسيط الأفقي يحتاج شيئين معا: عرض محدد `width`، ثم `margin: auto`. (استبدل قيمة الهامش السابقة.)
</details>

<details>
<summary>الحل</summary>

```css
#offer {
  background-color: lightyellow;
  padding: 20px;
  border: 2px dashed #c0392b;
  border-radius: 10px;
  width: 400px;
  margin: 20px auto;
}
```
</details>

> `margin: 20px auto;` تعني: 20px أعلى وأسفل، و auto يمينا ويسارا (فيتوسط).

---

# التمرين 6 — block مقابل inline — 10 دقائق

**المطلوب:** **توقع** النتيجة أولا، ثم جرب.

1. في `index.html` عندنا ثلاثة روابط `.btn` داخل فقرة واحدة. الروابط `<a>` عناصر `inline` بطبيعتها، لذا تظهر في سطر واحد.
2. في `style.css` أعط `.btn` الخصائص التالية ولاحظ: `width: 150px;` و `padding: 10px;`.

<details>
<summary>الحل</summary>

```css
.btn {
  width: 150px;
  padding: 10px;
  background-color: darkgreen;
  color: white;
}
```
</details>

**السؤال:** هل تغير عرض الأزرار إلى `150px`؟

<details>
<summary>الإجابة</summary>

**لا.** عناصر `inline` (مثل `<a>`) **تتجاهل** `width` و `height`. المسافة الداخلية `padding` قد تؤثر لكن العرض المحدد لا يطبق. نحل هذا في التمرين التالي.
</details>

---

# التمرين 7 — inline-block — 15 دقيقة

نريد أزرارا تبقى في سطر واحد (مثل inline) لكنها تقبل عرضا وأبعادا (مثل block). الحل: `inline-block`.

**المطلوب:** أضف إلى `.btn` الخاصية `display: inline-block;`، واجعل زواياها دائرية `6px`، وأعطها هامشا `5px`.

<details>
<summary>الحل</summary>

```css
.btn {
  display: inline-block;
  width: 150px;
  padding: 10px;
  margin: 5px;
  border-radius: 6px;
  background-color: darkgreen;
  color: white;
  text-align: center;
}
```
</details>

> الآن الأزرار تصطف في سطر **وتقبل** العرض والمسافات — هذا هو `inline-block`.

---

# التمرين 8 — حجم متجاوب بـ max-width — 10 دقائق

نريد منطقة المحتوى `main` ألا تتمدد أكثر من اللازم على الشاشات الكبيرة، وتتقلص على الصغيرة.

**المطلوب:** أعط `main` عرضا `width: 100%` وحدا أقصى `max-width: 600px`، ووسطه بـ `margin: auto`.

<details>
<summary>تلميح</summary>

`width: 100%` يجعله يملأ المتاح، و `max-width` يمنعه من تجاوز حد معين. غيّر عرض نافذة المتصفح ولاحظ.
</details>

<details>
<summary>الحل</summary>

```css
main {
  width: 100%;
  max-width: 600px;
  margin: auto;
  padding: 16px;
}
```
</details>

---

## قائمة التحقق الذاتية

راجع عملك بنفسك، وتأكد من النقاط التالية:

- [ ] حذفت إطار المحدد العام الأحمر بعد تجربة التمرين 1.
- [ ] العناصر لم تعد متلاصقة: استخدمت `padding` داخل الأقسام، و `margin` بينها.
- [ ] تعرف الفرق: `padding` داخل الصندوق، و `margin` خارجه.
- [ ] البطاقات `.item` لها إطار وزوايا دائرية.
- [ ] صندوق العرض `#offer` موسط أفقيا بـ `width` + `margin: auto`.
- [ ] تعرف لماذا لم يعمل `width` على الأزرار قبل `inline-block`.
- [ ] الأزرار الآن `inline-block`: في سطر واحد ولها أبعاد.
- [ ] `main` له `max-width` ويتجاوب مع حجم النافذة.
- [ ] كل تصريح ينتهي بـ `;`، ولكل `{` قوس مغلق `}`، ولا مسافة بين الرقم والوحدة.

---

> **مرجع سريع**
>
> | الخاصية | ما تفعله |
> |--------|--------|
> | `padding` (المسافة الداخلية) | فراغ داخل الصندوق بين المحتوى والإطار |
> | `border` (الإطار) | حد حول الصندوق: `السمك النمط اللون` |
> | `border-radius` | تدوير زوايا الصندوق |
> | `margin` (الهامش) | فراغ خارج الصندوق بين العناصر |
> | `margin: auto` | توسيط عنصر له `width` أفقيا |
> | `display: block` | يبدأ سطرا جديدا ويقبل الأبعاد |
> | `display: inline` | يبقى في السطر ويتجاهل `width` و `height` |
> | `display: inline-block` | في السطر ويقبل الأبعاد |
> | `max-width` | أقصى عرض للعنصر (للتجاوب) |

**بالتوفيق**
