/*
  ملف السلوك لصفحة «بطاقتي التعريفية التفاعلية»
  المحاضرة: JavaScript 01
*/

// اسم الموقع ثابت لا يتغير - const
const siteName = "بطاقتي التعريفية";

// اسم الزائر قابل للتغيير - let
let visitorName = "زائري العزيز";

// طباعة في وحدة التحكم للمبرمج
console.log("تم تحميل:", siteName);

// دالة ترحيب: تعرض رسالة منبثقة تدمج اسم الزائر مع نص
function showWelcome() {
  alert("اهلا بك يا " + visitorName + " في " + siteName);
}
